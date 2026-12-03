import { useState, useEffect } from "react";

// # Requirements

// Create a component with an input element

// - The input will take in a URL
//     - `https://jsonplaceholder.typicode.com/posts`
//     - The user has to type in the URL manually
// - It will have a submit button called `Fetch`
// - There will be a `retry` button to manually refetch again if the request fail
// - If the user clicks the button, it will fetch the posts and display them
//     - The post has the structure of

//     ```tsx
//     type Post = {
//     	userId: number;
//     	id: number;
//     	title: string;
//     	body: string;
//     }
//     ```

// # Implementation

// - You have to fetch using a custom hook
// - The hook will return
//     - The posts to display
//     - refetch function
//     - loading state
//     - error state
// #

// type Post = {
// 	userId: number;
// 	id: number;onClick={() => useFetch(input)}
// 	title: string;
// 	body: string;
// }

function useFetch(url) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [posts, setPosts] = useState([]);
  function refetch() {
    if (error) {
      return useFetch(url);
    }
  }
  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => setError(error.message));
  }, [url]);

  return { loading, error, posts, refetch };
}

function App() {
  const [input, setInput] = useState("");
  const [txt, setTxt] = useState("");
  const { loading, error, posts, refetch } = useFetch(txt);

  if (loading) {
    <p>loading...</p>;
  }

  return (
    <>
      <h1>Post Fetcher</h1>
      <p>Enter a URL to fetch and display posts</p>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit" onClick={() => setTxt(input)}>
        Fetch
      </button>
      <button type="submit" onClick={refetch}>
        Retry
      </button>

      <ul>
        {posts.map((post) => {
          return (
            <li key={post.id}>
              <h1 className="text-green-500">{post.title}</h1>
              <p>
                post Id:{post.id} post userid:{post.userId}
              </p>
              <p>{post.body}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
export default App;
