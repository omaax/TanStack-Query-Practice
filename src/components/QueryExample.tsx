import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function fetchPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );
  return res.json();
}

const QueryExample = () => {
  const [isLoadData, setIsLoadData] = useState(false);

  const {
    data: posts,
    isError,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    enabled: isLoadData,
  });

  return (
    <div className="section">
      {isError && <p>Error</p>}
      {isLoading && <p>Loading...</p>}

      <button onClick={() => setIsLoadData(true)}>Load Data</button>
      <button onClick={() => refetch()}>refetch</button>

      {posts &&
        posts.map((post) => (
          <div className="card" key={post.id}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
  );
};

export default QueryExample;
