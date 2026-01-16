import { useRef, useCallback } from "react";
import { useInfinitePosts } from "../hooks/useInfinitePosts";

function NewsFeed() {
  const { posts, loading, error, hasMore, loadMore } = useInfinitePosts();
  const observerRef = useRef(null);

  const lastItemRef = useCallback(
    (node) => {
      if (loading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore, loadMore]
  );

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      {posts.map((post, i) => {
        const ref = i === posts.length - 1 ? lastItemRef : null;

        return (
          <div
            ref={ref}
            key={post.id}
            style={{ borderBottom: "1px solid #ddd", padding: 16 }}
          >
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        );
      })}

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      {!hasMore && <p style={{ textAlign: "center" }}>All data loaded ✅</p>}
    </div>
  );
}

export default NewsFeed;
