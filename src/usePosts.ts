import { useState, useEffect, useCallback } from "react";
import { PostData } from "./types/postType";
import { api } from "./apiClient";
export const usePosts = () => {
  const [posts, setPosts] = useState<PostData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  const [isCommentLoading, setIsCommentLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [isPostsLoading, setIsPostsLoading] = useState(true);

  // Fetch Logic
  const fetchPosts = async (pageNumber: number) => {
    if (isPaginationLoading) return;
    try {
      if (pageNumber === 1) setIsPostsLoading(true);
      setIsPaginationLoading(true);

      const result = await api.request(`/posts?limit=4&page=${pageNumber}`);
      const response = await result.json();

      if (response) {
        // If it's page 1, replace posts. If page > 1, append.
        setPosts((prev) =>
          pageNumber === 1 ? response.data : [...prev, ...response.data],
        );
      }
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setIsPaginationLoading(false);
      if (pageNumber === 1) setIsPostsLoading(false);
    }
  };

  // Use useCallback to prevent unnecessary re-renders in components
  const fetchUserPosts = useCallback(async (userId: number) => {
    setIsLoading(true);
    try {
      const result = await api.request(`/users/${userId}/posts`);
      const response = await result.json().then((res) => res.data);
      return response as PostData[];
    } catch (error) {
      console.error(error);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Infinite Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      const { scrollY, innerHeight } = window;
      const { scrollHeight } = document.documentElement;
      if (scrollY + innerHeight >= scrollHeight - 100 && !isPaginationLoading) {
        setPage((prev) => {
          const nextPage = prev + 1;
          fetchPosts(nextPage);
          return nextPage;
        });
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isPaginationLoading]);

  useEffect(() => {
    const savedId = localStorage.getItem("id");
    if (savedId) {
      fetchPosts(1);
      fetchUserPosts(Number(savedId));
    }
  }, []);

  const addPost = async (formData: FormData) => {
    setIsLoading(true);
    try {
      const result = await api.request(`/posts`, {
        method: "POST",
        body: formData,
      });
      const response = await result.json().then((res) => res.data);

      if (response) {
        // Add new post to the top of the UI
        setPosts((prev) => [response, ...prev]);
        // return the created post so callers can react
        return { success: true, post: response };
      }
    } catch (error) {
      console.error("Add Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // --- UPDATE (Edit) ---
  const editPost = async (postId: number, formData: FormData) => {
    setIsLoading(true);
    try {
      const result = await api.request(`/posts/${postId}`, {
        method: "POST",
        body: formData,
      });
      const file = formData.get("image") as File | null;

      const response = await result.json().then((res) => res.data);

      if (response) {
        // Update the specific post in the array
        const updated =
          file?.name === "deleted.jpg"
            ? { ...response, image: null }
            : response;
        setPosts((prev) => prev.map((p) => (p.id === postId ? updated : p)));
        // return the updated post for callers
        return { success: true, post: updated };
      }
    } finally {
      setIsLoading(false);
    }
  };

  // --- DELETE ---
  const deletePost = async (postId: number) => {
    try {
      // Optimistic Update: Remove from local state immediately
      setPosts((prev) => prev.filter((p) => p.id !== postId));
      await api.request(`/posts/${postId}`, { method: "DELETE" });
    } catch (error) {
      // Rollback logic would go here if needed
      console.error("Delete failed", error);
    }
  };

  const addComment = async (postId: number, commentBody: string) => {
    setIsCommentLoading(true);
    try {
      var myBody = new FormData();
      myBody.append("body", commentBody);

      const result = await api.request(`/posts/${postId}/comments`, {
        method: "POST",
        body: myBody,
      });

      if (result.ok) {
        // Update the specific post in the array with new comment count
        setPosts((prev) =>
          prev.map((p) =>
            p.id === postId
              ? { ...p, comments_count: p.comments_count + 1 }
              : p,
          ),
        );
        return { success: true };
      }
    } catch (error) {
      console.error("Add Comment Error:", error);
    } finally {
      setIsCommentLoading(false);
    }
  };

  return {
    posts,
    isLoading,
    isCommentLoading,
    isPostsLoading,
    addPost,
    editPost,
    deletePost,
    addComment,
    fetchPosts,
    fetchUserPosts,
  };
};
