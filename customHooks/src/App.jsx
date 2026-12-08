// #### Custom Hook: Fetch Data

// Build a custom React hook that fetches data from an API.

// ---

// API to Use
// https://jsonplaceholder.typicode.com/posts

// ---

// Requirements
// Create a custom hook called useFetchAPI
// The hook should:
// fetch data from the API
// handle:
// loading state
// error state
// Return:
// data
// loading
// error

// ---

// In your component:
// Use the hook
// Display:
// "Loading..." while fetching
// Error message if failed
// List of posts

// ---

// Goal of the Exercise
// Custom hooks
// Data fetching
// State management
import {useState,useEffect} from "react"
 function UseFetchAPI(url){

  const [data,setData]=useState(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(null)
  useEffect(()=>{
    const fetchData=async()=>{
      try{
        const response=await fetch(url)
        if(!response.ok){
          throw new Error("Network response was not ok")
        }
        const result=await response.json()
        setData(result)
      }catch(error){
        setError(error.message)
      }finally{
        setLoading(false)
      }
    }
    fetchData()
  },[url])
  
  return {
    data,loading,error
  }
}
export default function App() {

  const { data, loading, error } = UseFetchAPI(
    "https://jsonplaceholder.typicode.com/posts"
  )

  if (loading) {
    return <h2>Loading...</h2>
  }

  if (error) {
    return <h2>Error: {error}</h2>
  }

  return (
    <div>
      <h1>Posts</h1>

      {data && data.map((post) => (
        <div key={post.id} className="border border-gray-300 rounded p-4 mb-4">
          <h3 className=" text-2xl text-blue-900 pb-4 pt-2">{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  )
}


