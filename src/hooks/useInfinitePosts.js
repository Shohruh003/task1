import { useState, useCallback, useEffect, useRef } from "react";
import { fetchPostsApi } from "../services/postsApi";

const PAGE_SIZE = 20;

export function useInfinitePosts() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const didFetchRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetchPostsApi(page, PAGE_SIZE);

      if (res.data.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prev) => [...prev, ...res.data]);
        setPage((p) => p + 1);
      }
    } catch {
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore]);

  //  Faqat bir marta initial load
  useEffect(() => {
    if (didFetchRef.current) return;
    didFetchRef.current = true;
    loadMore();
  }, [loadMore]);

  return {
    posts,
    loading,
    error,
    hasMore,
    loadMore,
  };
}
