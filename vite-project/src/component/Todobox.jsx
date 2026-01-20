import { useState } from "react";
export default function Todobox({ fetchData }) {
  const [todoInput, setTodoInput] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    setTodoInput("");
    if (todoInput.trim() === "") {
      return alert("Please enter a task");
    }
    
    fetch("http://localhost:3000/todos", {
      method: "POST",
        body: JSON.stringify({
        task: todoInput,
        completed: false,
      }),
      headers: {
        "Content-Type": "application/json",
      }
    })
    .then(() => {
        fetchData();
      })
  };
  return (
    <>
      <form type="submit" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your task"
          value={todoInput}
          onChange={(e) => setTodoInput(e.target.value)}
        />
        <button>Add Task</button>
      </form>
    </>
  );
}
