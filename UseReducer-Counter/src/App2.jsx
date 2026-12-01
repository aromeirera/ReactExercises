import { useReducer } from "react";
// 1.Typing in the input updates state.input through the reducer (SET_INPUT).
// 2.Submitting the form (click Add or press Enter) adds a todo with a unique id, then clears the input (ADD_TODO).
// 3.Empty or whitespace-only text should not be added.
// 4.Clicking a todo's text toggles completed (TOGGLE_TODO).
// 5Clicking ✕ removes that todo (DELETE_TODO).
// 6.The filter buttons change state.filter (SET_FILTER), and the list shows only the matching todos.
// 7."Clear completed" removes all completed todos (CLEAR_COMPLETED) and only appears when at least one is completed.
// 8.remainingCount is the number of not completed todos.

const initialState = {
  todos: [
    // id: 
    // text:
    // complete:
  ], // { id: number, text: string, completed: boolean }
  input: "",
  filter: "all", // "all" | "active" | "completed"
};

function reducer(state, action) {
  // TODO: handle the actions below
  switch (action.type) {
    case "SET_INPUT":
        return {...state, input:action.inputs}
    case "ADD_TODO":{
        const text = state.input.trim();
        if (!text) return state;

        const newTodo = { id: Date.now(), text, completed: false };

        return {
            ...state,
            todos: [...state.todos, newTodo],
             input: "",
        }; 
    }  
    default:
      return state;
  }
}

const TodoApp = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // TODO: derive these from state (don't store them in state)
  const visibleTodos = state.todos;
  const remainingCount = 0;
  const hasCompleted = false;

  const handleInputChange = (e) => {
    dispatch({type:"SET_INPUT",inputs:e.target.value})
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({type:"ADD_TODO"})
    // TODO
  };

  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Todo App
      </h1>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={state.input}
          onChange={handleInputChange}
          placeholder="What needs to be done?"
          className="flex-1 p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Add
        </button>
      </form>
      <p>You typed: {state.input}</p>

      {/* Filter buttons */}
      <div className="flex justify-center gap-2 mb-4">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => {
              /* TODO */
            }}
            className={`px-3 py-1 rounded-lg capitalize ${
              state.filter === f
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Todo list */}
      <ul className="mb-4">
        {visibleTodos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between p-3 mb-2 bg-gray-100 rounded-lg"
          >
            <span
              onClick={() => {
                /* TODO: toggle */
              }}
              className={`cursor-pointer ${
                todo.completed ? "line-through text-gray-400" : "text-gray-800"
              }`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => {
                /* TODO: delete */
              }}
              className="text-red-500 hover:text-red-700"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      {/* Empty state */}
      {visibleTodos.length === 0 && (
        <p className="text-center text-gray-500 mb-4">Nothing here yet.</p>
      )}

      {/* Footer */}
      <div className="flex justify-between items-center text-sm text-gray-600">
        <span>{remainingCount} items left</span>
        {hasCompleted && (
          <button
            onClick={() => {
              /* TODO: clear completed */
            }}
            className="text-gray-600 underline hover:text-gray-800"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoApp;