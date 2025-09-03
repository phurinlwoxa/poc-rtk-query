// src/features/posts/PostList.tsx
import React from "react";
import { Link } from "react-router-dom";
import {
  useGetPostsQuery,
  useDeletePostMutation,
} from "../store/services/postsApi";

const PostList: React.FC = () => {
  const { data: posts, error, isLoading, isError } = useGetPostsQuery();

  const [deletePost, { isLoading: isDeleting }] = useDeletePostMutation();

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await deletePost(id).unwrap(); // .unwrap() ใช้เพื่อจัดการ error ได้ง่ายขึ้น
        alert("Post deleted successfully!");
      } catch (err) {
        console.error("Failed to delete the post:", err);
        alert("Failed to delete post.");
      }
    }
  };

  if (isLoading) return <div className="text-center p-4">Loading posts...</div>;
  if (isError)
    return (
      <div className="text-center p-4 text-red-500">
        Error: {JSON.stringify(error)}
      </div>
    );

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-black">Post List</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts?.map((post) => (
          <div
            key={post.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold mb-2 text-indigo-700">
              {post.title}
            </h3>
            <p className="text-gray-700 mb-4">
              {post.body.substring(0, 100)}...
            </p>
            <div className="flex justify-between items-center">
              <button
                onClick={() => handleDelete(post.id)}
                disabled={isDeleting}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
              {/* ลิงก์ไปยัง PostDetail ถ้ามี */}
              <Link
                to={`/post/${post.id}`}
                className="text-blue-500 hover:underline"
              >
                View Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
