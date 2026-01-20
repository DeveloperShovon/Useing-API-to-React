export default function CompliatedIncompleatedTodo({ todo }) {
  const completedTodos = todo.filter(item => item.completed);
  const incompleteTodos = todo.filter(item => !item.completed);


  return (
    <>
      <div style={{
         display: "flex",
         justifyContent: "center",
         marginTop: "20px",}}>
        <div>
          <h3>ComplatedTodo</h3>
          <ul>
            {completedTodos.map((item) => (
              <li key={item.id}>{item.task}</li>
            ))}
          </ul>
        </div>
        <div
          style={{
            marginLeft: "50px",
            textAlign: "center",
          }}>
          <h3>InComplatedTodo</h3>
          <ul>
            {incompleteTodos.map((item) => (
              <li key={item.id}>{item.task}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
