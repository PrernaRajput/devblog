import {Link} from "react-router-dom";
import {getReadingTime} from "../../utils/readingTime";

export default function BlogCard({blog}) {
  return (
    <article className='border p-4 rounded'>
      <Link to={`/blog/${blog.slug}`}>
        <h2 className='text-xl font-semibold'>{blog.title}</h2>
      </Link>

      <p className='text-sm text-gray-500'>
        {getReadingTime(blog.content)} min read
      </p>
    </article>
  );
}
