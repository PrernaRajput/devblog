import {fetchComments} from "../../../services/blogApi";
import {useQuery} from "@tanstack/react-query";
import CommentItem from "./CommentItem";

function buildTree(comments: any[]) {
  const map: any = {};
  const roots: any[] = [];

  comments.forEach((c) => (map[c._id] = {...c, replies: []}));
  comments.forEach((c) => {
    if (c.parentId) map[c.parentId]?.replies.push(map[c._id]);
    else roots.push(map[c._id]);
  });

  return roots;
}

export default function CommentList({blogId}: {blogId: string}) {
  const {data} = useQuery({
    queryKey: ["comments", blogId],
    queryFn: () => fetchComments(blogId),
  });

  if (!data) return null;

  const tree = buildTree(data.data);

  return (
    <div className='mt-6'>
      {tree.map((comment) => (
        <CommentItem key={comment._id} comment={comment} blogId={blogId} />
      ))}
    </div>
  );
}
