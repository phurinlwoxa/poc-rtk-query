// src/features/posts/postsApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// กำหนด Type สำหรับ Post
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// สร้าง API service โดยใช้ `createApi`
export const postsApi = createApi({
  reducerPath: "postsApi", // ชื่อ reducer ที่จะใช้ใน store
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }), // URL หลักของ API
  tagTypes: ["Post"], // กำหนด tag type เพื่อใช้ในการ invalidation cache
  endpoints: (builder) => ({
    // GET: ดึง Post ทั้งหมด
    getPosts: builder.query<Post[], void>({
      query: () => "posts",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Post" as const, id })),
              { type: "Post", id: "LIST" },
            ]
          : [{ type: "Post", id: "LIST" }],
    }),

    // GET: ดึง Post โดยใช้ ID
    getPostById: builder.query<Post, string>({
      query: (id) => `posts/${id}`,
      providesTags: (result, error, id) => [{ type: "Post", id: id }],
    }),

    // POST: สร้าง Post ใหม่
    createPost: builder.mutation<Post, Omit<Post, "id" | "userId">>({
      query: (newPost) => ({
        url: "posts",
        method: "POST",
        body: newPost,
      }),
      invalidatesTags: [{ type: "Post", id: "LIST" }], // เมื่อสร้าง Post ใหม่ ให้ re-fetch รายการทั้งหมด
    }),

    // PUT: อัปเดต Post ทั้งหมด (Full Replacement)
    updatePost: builder.mutation<Post, Partial<Post> & Pick<Post, "id">>({
      query: ({ id, ...patch }) => ({
        url: `posts/${id}`,
        method: "PUT",
        body: patch,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Post", id }], // เมื่ออัปเดต Post ให้ re-fetch Post นั้นๆ
    }),

    // PATCH: อัปเดต Post บางส่วน
    patchPost: builder.mutation<Post, Partial<Post> & Pick<Post, "id">>({
      query: ({ id, ...patch }) => ({
        url: `posts/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Post", id }],
    }),

    // DELETE: ลบ Post
    deletePost: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `posts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Post", id }],
    }),
  }),
});

// Export hooks ที่ถูกสร้างขึ้นมาโดยอัตโนมัติ
export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  usePatchPostMutation,
  useDeletePostMutation,
} = postsApi;
