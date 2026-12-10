import type { PostSummary } from '@/lib/posts/types';
import type { Settings } from '@/lib/settings';
import { PostCard } from './post-card';

/** A grid of post cards: three across on a wide page, two in a narrow column, one on a phone. */
export function PostGrid({ posts, settings, headingLevel = 'h3' }: { posts: PostSummary[]; settings: Settings; headingLevel?: 'h2' | 'h3' }) {
  if (posts.length === 0) return <div className="empty"><h2>Nothing here yet.</h2><p>Try another word, or browse all writing.</p></div>;
  return (
    <div className="post-grid">
      {posts.map((p) => <PostCard key={p.id} post={p} settings={settings} headingLevel={headingLevel} />)}
    </div>
  );
}
