import { useState, useEffect, useCallback } from "react";

function useFetch(url, request) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [posts, setPosts] = useState([]);

  const fetchData = useCallback(async () => {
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
  }, [url]);

  useEffect(() => {
    if (url) {
      fetchData();
    }
  }, [url, request, fetchData]);

  function refetch() {
    fetchData();
  }

  return { loading, error, posts, refetch };
}

function App() {
  const [input, setInput] = useState("");
  const [txt, setTxt] = useState("");
  const [request, setRequest] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const { loading, error, posts, refetch } = useFetch(txt, request);

  // Pagination
  const postsPerPage = 10;
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const lastPost = currentPage * postsPerPage;
  const firstPost = lastPost - postsPerPage;

  const currentPosts = posts.slice(firstPost, lastPost);

  function handleretry() {
    refetch();
  }

  function handleFetch() {
    setCurrentPage(1);
    setTxt(input);
    setRequest((prev) => prev + 1);
  }

  return (
    <div className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto max-w-4xl">

        <h1 className="mb-1 text-3xl font-bold text-gray-900">
          Post Fetcher
        </h1>

        <p className="mb-8 text-sm text-gray-500">
          Enter a URL to fetch and display posts
        </p>

        {/* Fetch Section */}
        <div className="mb-7 rounded-xl border border-gray-200 p-5 shadow-sm">

          <h2 className="mb-1 text-sm font-semibold text-gray-800">
            Fetch Posts
          </h2>

          <p className="mb-4 text-xs text-gray-500">
            Enter the API endpoint URL to fetch posts from
          </p>

          <div className="flex flex-col gap-2 sm:flex-row">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter API URL..."
              className="min-w-0 flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500"
            />

            <button
              type="button"
              onClick={handleFetch}
              disabled={!input.trim() || loading}
              className="rounded-md bg-gray-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Fetch
            </button>

            {!loading && txt && error && (
              <button
                type="button"
                onClick={handleretry}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                Retry
              </button>
            )}

          </div>
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-5 text-center text-sm text-gray-500">
            Loading posts...
          </p>
        )}

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            Error: {error}
          </div>
        )}

        {/* Posts */}
        {!loading && posts.length > 0 && (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

              <h2 className="text-xl font-bold text-gray-900">
                Posts ({posts.length})
              </h2>

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="rounded-md border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-xs text-gray-500">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="rounded-md border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                >
                  Next
                </button>

              </div>
            </div>

            <ul className="space-y-4">
              {currentPosts.map((post) => (
                <li
                  key={post.id}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <h3 className="mb-2 text-sm font-bold text-gray-900">
                    {post.title}
                  </h3>

                  <p className="mb-3 text-xs text-gray-500">
                    Post ID: {post.id} | User ID: {post.userId}
                  </p>

                  <p className="text-sm leading-6 text-gray-600">
                    {post.body}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}

      </div>
    </div>
  );
}

export default App;