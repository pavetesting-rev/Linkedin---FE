import 'dotenv/config';
import { count } from 'drizzle-orm';
import { db } from './index';
import { posts } from './schema';

async function main() {
  try {
    const existingPosts = await db.select({ total: count() }).from(posts);
    if ((existingPosts[0]?.total ?? 0) > 0) {
      console.log('Feed already has posts; no sample posts were added.');
      return;
    }

    const now = Date.now();
    await db.insert(posts).values([
      {
        authorName: 'Alex Morgan',
        authorHeadline: 'Product designer at Northstar Studio',
        content:
          'A good product experience is often the result of asking one better question before opening the design tool. What question changed how you approached a recent project?',
        createdAt: new Date(now - 1000 * 60 * 24),
        updatedAt: new Date(now - 1000 * 60 * 24),
      },
      {
        authorName: 'Priya Shah',
        authorHeadline: 'Engineering lead | Building thoughtful teams',
        content:
          'We started our weekly planning with a simple prompt: what should still feel easier for our customers a month from now? It helped us focus on outcomes instead of activity.',
        createdAt: new Date(now - 1000 * 60 * 60 * 5),
        updatedAt: new Date(now - 1000 * 60 * 60 * 5),
      },
      {
        authorName: 'Daniel Kim',
        authorHeadline: 'Independent product strategist',
        content:
          'This week I learned that sharing an early draft can save more time than polishing a private first version. The useful feedback came from showing the work sooner.',
        createdAt: new Date(now - 1000 * 60 * 60 * 19),
        updatedAt: new Date(now - 1000 * 60 * 60 * 19),
      },
      {
        authorName: 'Morgan Ellis',
        authorHeadline: 'People operations | Making work work better',
        content:
          'A small reminder for team leads: clarity is a form of kindness. A good handoff explains the decision, the owner, and what happens next.',
        createdAt: new Date(now - 1000 * 60 * 60 * 38),
        updatedAt: new Date(now - 1000 * 60 * 60 * 38),
      },
    ]);
    console.log('Seeded four professional feed posts.');
  } finally {
    db.$client.close();
  }
}

main().catch((error: unknown) => {
  console.error('Failed to seed the feed.', error);
  process.exitCode = 1;
});
