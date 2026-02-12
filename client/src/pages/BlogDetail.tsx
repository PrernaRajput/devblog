import {useParams} from "react-router-dom";
import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {getBlogBySlug, toggleLike, toggleBookmark} from "../services/blogApi";
import MarkdownRenderer from "./components/blog/MarkdownRenderer";
import BlogSEO from "./components/blog/BlogSEO";
import {useSelector} from "react-redux";
import CommentList from "./components/blog/CommentList";
import AddComment from "./components/blog/AddComment";
import React from "react";

export default function BlogDetail() {
  const {slug} = useParams();
  const queryClient = useQueryClient();
  const user = useSelector((state: any) => state.auth.user);

  const {data, isLoading} = useQuery({
    queryKey: ["blog", slug],
    queryFn: () => getBlogBySlug(slug!),
    enabled: !!slug,
  });

  if (isLoading) return <p>Loading...</p>;
  if (!data) return <p>Blog not found</p>;

  const blog = data.data.blog;

  if (!user) return;
  const likeMutation = useMutation({
    mutationFn: () => toggleLike(blog._id, user._id),
    onMutate: async () => {
      await queryClient.cancelQueries({queryKey: ["blog", slug]});

      const previousBlog = queryClient.getQueryData<any>(["blog", slug]);

      queryClient.setQueryData(["blog", slug], (old: any) => ({
        ...old,
        data: {
          ...old.data,
          blog: {
            ...old.data.blog,
            likes: old.data.blog.likes.includes(user._id)
              ? old.data.blog.likes.filter((id: string) => id !== user._id)
              : [...old.data.blog.likes, user._id],
          },
        },
      }));

      return {previousBlog};
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(["blog", slug], context?.previousBlog);
    },
  });

  const bookmarkMutation = useMutation({
    mutationFn: () => toggleBookmark(blog._id, user._id),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ["blog", slug]});
    },
  });

  return (
    <article className='max-w-3xl mx-auto mt-10'>
      <BlogSEO blog={blog} />

      <h1 className='text-3xl font-bold mb-2'>{blog.title}</h1>

      {/* Like / Bookmark */}
      <div className='flex gap-4 mt-6'>
        <button onClick={() => likeMutation.mutate()}>
          ❤️ {blog.likes.length}
        </button>

        {/* TODO : Add bookmark svg and modify using a util on click */}
        <button onClick={() => bookmarkMutation.mutate()}>🔖 Bookmark</button>
      </div>

      {/* Blog Content */}
      <MarkdownRenderer content={blog.content} />

      {/* Comments Section */}
      <section className='mt-10'>
        <h3 className='text-xl font-semibold mb-4'>Comments</h3>

        <AddComment blogId={blog._id} />
        <CommentList blogId={blog._id} />
      </section>
    </article>
  );
}
