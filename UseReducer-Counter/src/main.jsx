import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";
// import Counter from './App.jsx'
import TodoApp from './App2.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Counter/> */}
    <TodoApp/>
  </StrictMode>,
)
