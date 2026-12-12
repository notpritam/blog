import { Sprite } from '@/components/pixel/art';
import type { PostSummary } from '@/lib/posts/types';
import { PostCard } from './post-card';

/**
 * A grid of post cards: three across on a wide page, two on a tablet, one on a phone. With `lead`, the first post is
 * set large (two columns, two rows) while the list is long enough to stand behind it.
 */
export function PostGrid({ posts, headingLevel = 'h3', lead = false }: { posts: PostSummary[]; headingLevel?: 'h2' | 'h3'; lead?: boolean }) {
  if (posts.length === 0) {
    return (
      <div className="empty">
        <Sprite name="lens" size={5} />
        <h2>Nothing here yet.</h2>
        <p>Try another word, or browse all writing.</p>
      </div>
    );
  }
  const large = lead && posts.length >= 3;
  return (
    <div className={`post-grid${large ? ' has-lead' : ''}`}>
      {posts.map((p, i) => (
        <PostCard key={p.id} post={p} headingLevel={headingLevel} lead={large && i === 0} priority={lead && i === 0} />
      ))}
    </div>
  );
}
