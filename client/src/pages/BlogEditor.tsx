import {useState} from "react";
import MDEditor from "@uiw/react-md-editor";
import {createBlog} from "../services/blogApi";
import {slugify} from "../utils/slugify";
import React from "react";

export default function BlogEditor() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");

  const handlePublish = async () => {
    const slug = slugify(title);

    if (!title || !content) {
      alert("Title and content are required");
      return;
    }

    await createBlog({title, content, status});
    alert("Blog saved");
  };
  return (
    <div className='max-w-4xl mx-auto mt-10 space-y-4'>
      <input
        className='text-3xl font-bold w-full'
        placeholder='Blog title'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <MDEditor
        value={content}
        onChange={(value) => setContent(value ?? "")}
        height={400}
      />

      <div className='flex gap-4'>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
        >
          <option value='draft'>Draft</option>
          <option value='published'>Publish</option>
        </select>

        <button onClick={handlePublish}>Save</button>
      </div>
    </div>
  );
}
