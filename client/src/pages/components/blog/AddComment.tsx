import {useState} from "react";
import {addComment} from "../../../services/blogApi";
import {useQueryClient} from "@tanstack/react-query";

export default function AddComment({blogId, parentId = null}) {
  const [text, setText] = useState("");
  const queryClient = useQueryClient();

  const submit = async () => {
    if (!text) return;

    await addComment(blogId, {text, parentId});

    setText("");
    queryClient.invalidateQueries(["comments", blogId]);
  };

  return (
    <div className='mt-2'>
      <textarea
        className='w-full border p-2'
        placeholder='Write a comment…'
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={submit} className='text-sm mt-1'>
        Reply
      </button>
    </div>
  );
}
