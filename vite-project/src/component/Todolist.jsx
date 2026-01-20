export default function Todolist({ todo, fetchData }) {
  const handleDelete = (id) => {
    fetch(`http://localhost:3000/todos/${id}`, {
      method: "DELETE",
    }).then(() => {
      fetchData();
    });
  };

  return (
    <div>
      <ul>
        {todo.map((item) => (
          <li key={item.id}>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={(e) => {
                fetch(`http://localhost:3000/todos/${item.id}`, {
                  method: "PATCH",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    completed: e.target.checked,
                  }),
                }).then(() => {
                  fetchData();
                });
              }}
            />

            {item.task}

            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
