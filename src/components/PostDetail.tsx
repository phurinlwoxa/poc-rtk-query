// src/features/posts/PostDetail.tsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetPostByIdQuery } from "../store/services/postsApi";

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // รับ ID จาก URL
  const navigate = useNavigate();
  const { data: post, error, isLoading, isError } = useGetPostByIdQuery(id!);

  if (isLoading)
    return <div className="text-center p-4">Loading post details...</div>;
  if (isError)
    return (
      <div className="text-center p-4 text-red-500">
        Error: {JSON.stringify(error)}
      </div>
    );
  if (!post) return <div className="text-center p-4">Post not found.</div>;

  return (
    <div className="container mx-auto p-4 bg-white shadow-lg rounded-lg max-w-2xl mt-8">
      <h2 className="text-3xl font-bold mb-4 text-indigo-800">{post.title}</h2>
      <p className="text-gray-700 text-lg mb-6">{post.body}</p>
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">User ID: {post.userId}</span>
        <button
          onClick={() => navigate("/")}
          className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded"
        >
          Back to List
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
