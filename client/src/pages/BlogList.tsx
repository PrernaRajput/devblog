import React from "react";
import {useInfiniteQuery} from "@tanstack/react-query";
import {getBlogs} from "../services/blogApi";
import BlogCard from "./components/blog/BlogCard";

export default function BlogList() {
  const {data, fetchNextPage, hasNextPage, isFetchingNextPage} =
    useInfiniteQuery({
      queryKey: ["blogs"],
      initialPageParam: null,
      queryFn: ({pageParam}) => getBlogs(pageParam),
      getNextPageParam: (lastPage) => lastPage.data.nextCursor,
    });

  return (
    <div className='max-w-4xl mx-auto mt-10 space-y-6'>
      {data?.pages.map((page) =>
        page.data.blogs.map((blog: any) => (
          <BlogCard key={blog._id} blog={blog} />
        )),
      )}

      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className='w-full py-2 border rounded'
        >
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}
