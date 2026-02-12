import {api} from "./api";

export const getBlogs = (pageParam: null) => api.get("/blogs");
export const getBlogBySlug = (slug: string) => api.get(`/blogs/${slug}`);

export const createBlog = (data: {
  title: string;
  content: string;
  status: "draft" | "published";
}) => api.post("/blogs", data);

export const toggleLike = (blogId: string, userId: string) =>
  api.post(`/blogs/${blogId}/like`, {userId});

export const toggleBookmark = (blogId: string, userId: string) =>
  api.post(`/blogs/${blogId}/bookmark`, {userId});

export const fetchComments = (blogId: string) =>
  api.get(`/blogs/${blogId}/comments`);

export const addComment = (blogId: string, data: any) =>
  api.post(`/blogs/${blogId}/comments`, data);
