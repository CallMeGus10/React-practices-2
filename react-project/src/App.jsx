import { useEffect, useState } from "react";
function App() {
  const [input, setInput] = useState("")
  const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});

  function handleAdd() {
    if (input.trim() === "") return;

    setTasks([
      ...tasks,
      {
        text: input,
        completed: false
      }
    ]);

    setInput("");
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  },[tasks])

  return (
    <div>
      <input 
      type="text"
      value={input}
      placeholder="Add a task"
      onChange={(e) => setInput(e.target.value)} 
      />
      <button onClick={handleAdd}>Add</button>
      <h1>Tasks</h1>
      {tasks.map((task, index) => (
        <p key={index}
          style={{
            textDecoration: task.completed ? "line-through" : "none"
          }}
        >
          <input 
          type="checkbox"
          checked={task.completed}
          onChange={() =>
            setTasks(
              tasks.map((task, i) => {
                if(i === index) {
                  return {
                    ...task,
                    completed: !task.completed
                  };
                }
                return task;
              })
            )
          }
          />
          {task.text}
          <button onClick={() => setTasks(
            tasks.filter((_, i) => i !== index)
          )}>Delete</button>
        </p>
      ))}
    </div>
  )
}

export default App;