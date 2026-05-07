import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

function PostList() {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5",
      );
      return res.json();
    },
    staleTime: 1000 * 60, // refetch after this amount of time
    gcTime: 1000 * 5, // time till cache data gets deleted
    // refetchOnWindowFocus: false,
    // refetchOnReconnect: true,
    // refetchInterval: 1000 * 3, // refetch every 3 secs
  });

  return (
    <div className="">
      {isLoading && <p>loading...</p>}
      {isFetching && <p>Background fetching..</p>}

      {data &&
        data.map((post) => (
          <div className="" key={post.id}>
            <h4>{post.title}</h4>
          </div>
        ))}
    </div>
  );
}

const CachingExample = () => {
  const [show, setShow] = useState(true);
  const queryClient = useQueryClient();

  function invalidatePosts() {
    queryClient.invalidateQueries({
      queryKey: ["posts"],
    });
  }

  return (
    <div className="section">
      <h1>Caching</h1>
      <p>toggle off/on example to show Tanstack Query keeps data in cache</p>

      <button onClick={() => setShow(!show)}>
        {show ? "Unmount Component" : "Mount Component"}
      </button>
      <button onClick={invalidatePosts}>Invalidate Query</button>

      {show && <PostList />}
    </div>
  );
};

export default CachingExample;
