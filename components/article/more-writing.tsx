import { PostGrid } from '@/components/posts/post-grid';
import type { PostSummary } from '@/lib/posts/types';

export function MoreWriting({ posts }: { posts: PostSummary[] }) {
  if (!posts.length) return null;
  return (
    <section className="more-writing">
      <h2 className="eyebrow">More writing</h2>
      <PostGrid posts={posts} />
    </section>
  );
}
