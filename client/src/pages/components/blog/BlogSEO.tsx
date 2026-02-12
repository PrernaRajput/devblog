import {Helmet} from "react-helmet-async";

export default function BlogSEO({blog}) {
  return (
    <Helmet>
      <title>{blog.title} | DevBlog Pro</title>
      <meta name='description' content={blog.excerpt || blog.title} />

      <meta property='og:title' content={blog.title} />
      <meta property='og:type' content='article' />
      <meta property='og:url' content={window.location.href} />
    </Helmet>
  );
}
