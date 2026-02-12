import AddComment from "./AddComment";

export default function CommentItem({comment, blogId}) {
  return (
    <div className='ml-4 mt-4 border-l pl-4'>
      <p>{comment.text}</p>

      <AddComment blogId={blogId} parentId={comment._id} />

      {comment.replies.map((reply) => (
        <CommentItem key={reply._id} comment={reply} blogId={blogId} />
      ))}
    </div>
  );
}
