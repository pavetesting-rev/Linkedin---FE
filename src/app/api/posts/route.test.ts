import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, it } from 'node:test';

let collectionHandlers: typeof import('./route');
let itemHandlers: typeof import('./[id]/route');
let databaseDirectory = '';
let closeDatabase = () => {};
let previousDatabaseUrl: string | undefined;

before(async () => {
  previousDatabaseUrl = process.env.DATABASE_URL;
  databaseDirectory = mkdtempSync(join(tmpdir(), 'professional-feed-test-'));
  process.env.DATABASE_URL = `file:${join(databaseDirectory, 'test.db')}`;

  const { db } = await import('@/db');
  db.$client.exec(`
    CREATE TABLE posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      author_name TEXT NOT NULL,
      author_headline TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )
  `);
  closeDatabase = () => db.$client.close();
  collectionHandlers = await import('./route');
  itemHandlers = await import('./[id]/route');
});

after(() => {
  closeDatabase();
  rmSync(databaseDirectory, { recursive: true, force: true });
  if (previousDatabaseUrl === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = previousDatabaseUrl;
});

it('creates, reads, paginates, edits, and deletes posts through the persistent routes', async () => {
  const firstResponse = await collectionHandlers.POST(
    new Request('http://localhost/api/posts', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ content: 'A thoughtful update from the community.' }),
    })
  );
  assert.equal(firstResponse.status, 201);
  const created = (await firstResponse.json()) as { post: { id: number; content: string } };
  assert.equal(created.post.content, 'A thoughtful update from the community.');

  for (let postNumber = 1; postNumber <= 10; postNumber += 1) {
    const response = await collectionHandlers.POST(
      new Request('http://localhost/api/posts', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ content: `Post ${postNumber}` }),
      })
    );
    assert.equal(response.status, 201);
  }

  const firstPage = await collectionHandlers.GET(new Request('http://localhost/api/posts?page=1'));
  const firstPageData = (await firstPage.json()) as {
    posts: unknown[];
    total: number;
    pageSize: number;
  };
  assert.equal(firstPageData.posts.length, 10);
  assert.equal(firstPageData.total, 11);
  assert.equal(firstPageData.pageSize, 10);

  const secondPage = await collectionHandlers.GET(new Request('http://localhost/api/posts?page=2'));
  const secondPageData = (await secondPage.json()) as { posts: unknown[] };
  assert.equal(secondPageData.posts.length, 1);

  const updatedResponse = await itemHandlers.PATCH(
    new Request(`http://localhost/api/posts/${created.post.id}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ content: 'The revised update.' }),
    }),
    { params: Promise.resolve({ id: String(created.post.id) }) }
  );
  assert.equal(updatedResponse.status, 200);
  const updated = (await updatedResponse.json()) as { post: { content: string } };
  assert.equal(updated.post.content, 'The revised update.');

  const deletedResponse = await itemHandlers.DELETE(
    new Request(`http://localhost/api/posts/${created.post.id}`, { method: 'DELETE' }),
    { params: Promise.resolve({ id: String(created.post.id) }) }
  );
  assert.equal(deletedResponse.status, 204);

  const missingResponse = await itemHandlers.DELETE(
    new Request('http://localhost/api/posts/1', { method: 'DELETE' }),
    { params: Promise.resolve({ id: '1' }) }
  );
  assert.equal(missingResponse.status, 404);
});

it('rejects invalid content, malformed pages, and invalid post IDs', async () => {
  const invalidPost = await collectionHandlers.POST(
    new Request('http://localhost/api/posts', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ content: '   ' }),
    })
  );
  assert.equal(invalidPost.status, 400);

  const invalidPage = await collectionHandlers.GET(
    new Request('http://localhost/api/posts?page=0')
  );
  assert.equal(invalidPage.status, 400);

  const invalidId = await itemHandlers.PATCH(
    new Request('http://localhost/api/posts/0', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ content: 'Valid text.' }),
    }),
    { params: Promise.resolve({ id: '0' }) }
  );
  assert.equal(invalidId.status, 400);
});
