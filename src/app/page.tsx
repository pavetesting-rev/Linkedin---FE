import { Feed } from '@/components/feed';
import { listPosts } from '@/lib/posts';

export default async function Home() {
  const initialPage = await listPosts(1);
  return <Feed initialPage={initialPage} />;
}
