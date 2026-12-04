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

  async function fetchData() {
    setLoading(true);
    setError("");
    try {
      let response = await fetch(url);

      if (!response.ok) {
        throw new Error("No available data");
      }

      let data = await response.json();
      setPosts(data);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      }
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (url) {
      fetchData();
    }
  }, [url]);
  // useEffect(() => {
  //   setLoading(true);
  //   fetch(url)
  //     .then((response) => response.json())
  //     .then((data) => setPosts(data))
  //     .catch((error) => setError(error.message));
  // }, [url]);
  function refetch() {
    fetchData();
  }

  return { loading, error, posts, refetch };
}

function App() {
  const [input, setInput] = useState("");
  const [txt, setTxt] = useState("");
  const { loading, error, posts, refetch } = useFetch(txt);

  // if (loading) {
  //   return <p>loading...</p>;
  // }
  // if (error) {
  //   return <p>Error:{error}</p>;
  // }

  function handleretry() {
    refetch();
    setTxt(input);
  }
  return (
    <>
      <div className="min-h-screen bg-white px-6 py-10">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-1 text-3xl font-bold text-gray-900">
            Post Fetcher
          </h1>

          <p className="mb-8 text-sm text-gray-500">
            Enter a URL to fetch and display posts
          </p>

          <div className="mb-7 rounded-xl border border-gray-200 p-5 shadow-sm">
            <h2 className="mb-1 text-sm font-semibold text-gray-800">
              Fetch Posts
            </h2>

            <p className="mb-4 text-xs text-gray-500">
              Enter the API endpoint URL to fetch posts from
            </p>

            <div className="flex flex-col gap-2 sm:flex-row"></div>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter API URL..."
              className="min-w-0 flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500"
            />
            <button
              type="submit"
              onClick={() => setTxt(input)}
              disabled={!input.trim() || loading}
              className="rounded-md bg-gray-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Fetch
            </button>

            {!loading && txt && error && (
              <button
                type="submit"
                onClick={handleretry}
                disabled={!error}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Retry
              </button>
            )}
          </div>

          {loading ? (
            <p className="py-5 text-center text-sm text-gray-500">Loading...</p>
          ) : null}
          {error ? (
            <p className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              Error: {error}
            </p>
          ) : null}
          <ul className="space-y-4">
            {posts.map((post) => {
              return (
                <li
                  key={post.id}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <h1 className="mb-2 text-sm font-bold text-gray-900">
                    {post.title}
                  </h1>
                  <p className="mb-3 text-xs text-gray-500">
                    post Id:{post.id} post userid:{post.userId}
                  </p>
                  <p className="text-sm leading-6 text-gray-600">{post.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
