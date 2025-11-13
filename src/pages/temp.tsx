import { useState } from "react";
import InputField from "./component/form/InputField";

interface Todo {
  title: string;
  completed: boolean;
}

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleAddTask = (task: string) => {
    setTodos([...todos, { title: task, completed: false }]);
  };

  const handleDeleteTask = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleEditTask = (index: number) => {
    setEditIndex(index);
    setEditText(todos[index].title);
  };

  const handleSaveEdit = (index: number) => {
    const updatedTodos = [...todos];
    updatedTodos[index].title = editText;
    setTodos(updatedTodos);
    setEditIndex(null);
    setEditText("");
  };

  const toggleComplete = (index: number) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true; // all
    })
    .filter((todo) =>
      todo.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <p className="text-3xl font-bold text-blue-600 mb-4">Tasktify</p>

      <InputField onAddTask={handleAddTask} />
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="border border-gray-300 rounded-lg p-2 w-full max-w-md mt-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />

      {/* Filter Buttons */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1 rounded ${
            filter === "all" ? "bg-blue-600 text-white" : "bg-white border"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          className={`px-3 py-1 rounded ${
            filter === "active" ? "bg-blue-600 text-white" : "bg-white border"
          }`}
        >
          Active
        </button>

        <button
          onClick={() => setFilter("completed")}
          className={`px-3 py-1 rounded ${
            filter === "completed"
              ? "bg-blue-600 text-white"
              : "bg-white border"
          }`}
        >
          Completed
        </button>
      </div>

      {/* Task List */}
      <div className="mt-6 w-full max-w-md">
        {filteredTodos.map((todo, index) => {
          const actualIndex = todos.indexOf(todo); // Match real index to edit/delete

          return (
            <div
              key={actualIndex}
              className="flex justify-between items-center bg-white p-3 rounded-lg shadow mb-2 border-l-4 border-blue-600"
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(actualIndex)}
                className="mr-2"
              />

              {/* Text / Edit Box */}
              {editIndex === actualIndex ? (
                <input
                  className="border p-1 rounded w-full mr-2"
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              ) : (
                <span
                  className={`${
                    todo.completed ? "line-through text-gray-500" : ""
                  }`}
                >
                  {todo.title}
                </span>
              )}

              {/* Buttons */}
              <div className="flex gap-2">
                {editIndex === actualIndex ? (
                  <button
                    className="text-sm px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    onClick={() => handleSaveEdit(actualIndex)}
                  >
                    Save
                  </button>
                ) : (
                  <button
                    className="text-sm px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                    onClick={() => handleEditTask(actualIndex)}
                  >
                    Edit
                  </button>
                )}

                <button
                  className="text-sm px-2 py-1 bg-red-400 text-white rounded hover:bg-red-500"
                  onClick={() => handleDeleteTask(actualIndex)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
