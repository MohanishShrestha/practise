import { useEffect, useState } from "react";
import InputField from "./component/form/InputField";
import Card from "./component/common/Card";

interface Todo {
  title: string;
  completed: boolean;
}

interface cardko {
  image: string;
  title: string;
  description: string;
}

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 4;

  const handleAddTask = (task: string) => {
    setTodos([{ title: task, completed: false }, ...todos]);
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

  const totalPages = Math.ceil(filteredTodos.length / tasksPerPage);

  const paginatedTodos = filteredTodos.slice(
    (currentPage - 1) * tasksPerPage,
    currentPage * tasksPerPage
  );

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos]);

  return (
    <div className="min-h-screen bg-white-100 flex flex-col items-center p-6">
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
          className={`px-3 py-1 rounded-xl ${
            filter === "all"
              ? "bg-blue-600 text-white"
              : "bg-blue-200 border-blue-100"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          className={`px-3 py-1 rounded-xl ${
            filter === "active"
              ? "bg-blue-600 text-white"
              : "bg-blue-200 border-blue-100"
          }`}
        >
          Active
        </button>

        <button
          onClick={() => setFilter("completed")}
          className={`px-3 py-1 rounded-xl ${
            filter === "completed"
              ? "bg-blue-600 text-white"
              : "bg-blue-200 border-blue-100"
          }`}
        >
          Completed
        </button>
      </div>

      {/* Task List */}
      <div className="mt-10 mb-16 w-full max-w-md space-y-3">
        {paginatedTodos.map((todo, index) => {
          const actualIndex = todos.indexOf(todo);

          return (
            <div
              key={actualIndex}
              className="flex items-center bg-white p-4 rounded-xl shadow-md border border-gray-200
        hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(actualIndex)}
                className="w-5 h-5 accent-blue-600 mr-3 cursor-pointer"
              />

              {/* Label / Edit Input */}
              {editIndex === actualIndex ? (
                <input
                  className="border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              ) : (
                <span
                  className={`flex-1 text-lg font-medium ${
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {todo.title}
                </span>
              )}

              {/* Buttons */}
              <div className="flex gap-2 ml-3">
                {editIndex === actualIndex ? (
                  <button
                    className="px-3 py-1 text-sm bg-green-300 text-white rounded-md hover:bg-green-400 transition"
                    onClick={() => handleSaveEdit(actualIndex)}
                  >
                    ✅
                  </button>
                ) : (
                  <button
                    className="px-3 py-1 text-sm bg-yellow-300 text-white rounded-md hover:bg-yellow-500 transition"
                    onClick={() => handleEditTask(actualIndex)}
                  >
                    ✏️
                  </button>
                )}

                <button
                  className="px-3 py-1 text-sm bg-red-400 text-white rounded-md hover:bg-red-500 transition"
                  onClick={() => handleDeleteTask(actualIndex)}
                >
                  🗑️
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
          className="px-4 py-2 text-white bg-blue-600 rounded-lg disabled:opacity-50 hover:bg-blue-700"
        >
          Prev
        </button>

        <span className="font-semibold text-gray-700">
          Page {currentPage} / {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          className="px-4 py-2 text-white bg-blue-600 rounded-lg disabled:opacity-50 hover:bg-blue-700"
        >
          Next
        </button>
      </div>

      {/* Features Section */}
      <div className="mt-12 w-full max-w-4xl">
        <p className="text-purple-600 text-lg font-semibold text-center mb-4">
          FEATURE
        </p>
        <p className="text-4xl font-bold mb-6 text-center">OUR BEST FEATURES</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            image="https://cdn-icons-png.flaticon.com/512/1829/1829584.png"
            title="Design"
            description="We craft modern, responsive UI/UX designs that elevate your brand and deliver seamless digital experiences."
          />

          <Card
            image="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
            title="Development"
            description="We build scalable web applications with clean code, powerful features and superb performance."
          />

          <Card
            image="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            title="Branding"
            description="We help shape strong visual identity and digital presence for your business across all platforms."
          />

          <Card
            image="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            title="Branding"
            description="We help shape strong visual identity and digital presence for your business across all platforms."
          />
        </div>
      </div>
    </div>
  );
};

export default App;
