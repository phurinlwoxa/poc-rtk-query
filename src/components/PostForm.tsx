// src/features/posts/PostForm.tsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useCreatePostMutation,
  useGetPostByIdQuery,
  useUpdatePostMutation,
  usePatchPostMutation,
} from "../store/services/postsApi";

interface PostFormProps {
  mode: "create" | "edit-put" | "edit-patch";
}

const PostForm: React.FC<PostFormProps> = ({ mode }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>(); // สำหรับโหมดแก้ไข
  const isEditMode = mode !== "create" && !!id;

  const { data: existingPost, isLoading: isLoadingExistingPost } =
    useGetPostByIdQuery(id!, {
      skip: !isEditMode, // ข้ามการ fetch ถ้าไม่ใช่โหมดแก้ไข
    });

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const [createPost, { isLoading: isCreating }] = useCreatePostMutation();
  const [updatePost, { isLoading: isUpdating }] = useUpdatePostMutation();
  const [patchPost, { isLoading: isPatching }] = usePatchPostMutation();

  const isLoading =
    isCreating || isUpdating || isPatching || isLoadingExistingPost;

  useEffect(() => {
    if (isEditMode && existingPost) {
      setTitle(existingPost.title);
      setBody(existingPost.body);
    }
  }, [isEditMode, existingPost]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) {
      alert("Title and body cannot be empty.");
      return;
    }

    const postData = { title, body, userId: 1 }; // userId สมมติ
    let successMessage = "";
    const errorMessage = "Failed to save post.";

    try {
      if (mode === "create") {
        await createPost(postData).unwrap();
        successMessage = "Post created successfully!";
      } else if (isEditMode && id) {
        if (mode === "edit-put") {
          // PUT method: ส่งข้อมูลทั้งหมดไปแทนที่
          await updatePost({ id: parseInt(id), ...postData }).unwrap();
          successMessage = "Post (PUT) updated successfully!";
        } else if (mode === "edit-patch") {
          // PATCH method: ส่งข้อมูลที่ต้องการแก้ไขเท่านั้น
          // ในตัวอย่างนี้ เราส่ง title และ body ซึ่งเป็นทั้งหมดที่เรามีในฟอร์ม
          // แต่ในสถานการณ์จริง PATCH จะใช้สำหรับส่งแค่บางฟิลด์
          await patchPost({ id: parseInt(id), ...postData }).unwrap();
          successMessage = "Post (PATCH) updated successfully!";
        }
      }
      alert(successMessage);
      navigate("/"); // กลับไปหน้ารายการ
    } catch (err) {
      console.error(errorMessage, err);
      alert(errorMessage);
    }
  };

  const formTitle =
    mode === "create"
      ? "Create New Post"
      : mode === "edit-put"
      ? `Edit Post (PUT) - ID: ${id}`
      : `Edit Post (PATCH) - ID: ${id}`;

  return (
    <div className="container mx-auto p-4 max-w-md bg-white shadow-lg rounded-lg mt-8">
      <h2 className="text-2xl font-bold mb-4 text-center text-indigo-700">
        {formTitle}
      </h2>
      {isLoadingExistingPost && isEditMode ? (
        <div className="text-center">Loading existing post...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block text-gray-700 font-semibold mb-1"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label
              htmlFor="body"
              className="block text-gray-700 font-semibold mb-1"
            >
              Body
            </label>
            <textarea
              id="body"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            ></textarea>
          </div>
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save Post"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default PostForm;
