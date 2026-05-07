import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

async function createPost(newPost) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "Post",
    body: JSON.stringify(newPost),
    headers: {
      "content-type": "application/json; charset=UTF-8",
    },
  });
  return res.json();
}

const MutationExample = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const {
    mutate,
    data: newPost,
    isError,
    isPending,
    error,
  } = useMutation({ mutationFn: createPost });

  return (
    <div className="section">
      <h2>Mutations</h2>
      <p>( Used to Create, Delete or Update Data )</p>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <input
        placeholder="Description"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <br />
      <button onClick={() => mutate({ title, body, userId: 1 })}>
        Create Post
      </button>

      {isError && <p>{error.message}</p>}
      {isPending && <p>Creating Post...</p>}

      {newPost && (
        <div>
          <h4>{newPost.title}</h4>
          <p>{newPost.body}</p>
        </div>
      )}
    </div>
  );
};

export default MutationExample;
