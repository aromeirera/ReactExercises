import { useReducer } from "react";

// function reducer(state, action) {
//   switch (action.type) {
//     case "increment":
//       return { count: state.count + 1 };
//     case "decrement":
//       return { count: state.count - 1 };
//     case "reset":
//       return { count: 0 };
//     default:
//       throw new Error(`Unknown action: ${action.type}`);
//   }
// }
function reducer(state, action) {
  if (action.type === "increment") {
    return { count: state.count + 1 };
  }
  if (action.type === "decrement") {
    return { count: state.count - 1 };
  }
  if (action.type === "reset") {
    return { count: 0 };
  }
  throw new Error(`Unknown action: ${action.type}`);
}
export default function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    < >
      <div className="flex min-h-[50vh] items-end justify-center bg-gray-100 pb-4 text-5xl font-bold">
        <h1>Count: {state.count}</h1>
      </div>

      <div className="flex min-h-[50vh] items-start justify-center gap-4 bg-gray-100 pt-4 text-2xl">
        <button
          className="h-12 w-12 rounded-lg bg-amber-200 hover:bg-amber-300"
          onClick={() => dispatch({ type: "increment" })}
        >
          +
        </button>
        <button
          className="h-12 w-12 rounded-lg bg-amber-200 hover:bg-amber-300"
          onClick={() => dispatch({ type: "decrement" })}
        >
          -
        </button>
        <button
          className="h-12 w-24 rounded-lg bg-gray-300 hover:bg-gray-400"
          onClick={() => dispatch({ type: "reset" })}
        >
          Reset
        </button>
      </div>
    </>
  );
}