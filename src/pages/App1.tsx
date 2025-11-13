import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";
import InputField from "../component/form/InputField";
import Card from "../component/common/Card";

const App1: React.FC = () => {
  const {
    todos,
    addTodo,
    deleteTodo,
    toggleComplete,
    editTodo,
    currentPage,
    nextPage,
    prevPage,

    totalPages,
    paginatedTodos,
    searchQuery,
    setSearchQuery,
    setFilter,
    filter,
  } = useTodo();

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const handleAddTask = (task: string) => addTodo(task);

  const handleEditTask = (index: number, title: string) => {
    setEditIndex(index);
    setEditText(title);
  };

  const handleSaveEdit = (index: number) => {
    editTodo(index, editText);
    setEditIndex(null);
    setEditText("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-gray-50">
      <p className="text-3xl font-bold text-blue-600 mb-4">Tasktify</p>

      <InputField onAddTask={handleAddTask} />

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="border border-gray-300 rounded-lg p-2 w-full max-w-md mt-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/*  Filter Buttons */}
      <div className="flex gap-3 mt-4">
        {["all", "active", "completed"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type as "all" | "active" | "completed")}
            className={`px-3 py-1 rounded-xl capitalize ${
              filter === type
                ? "bg-blue-600 text-white"
                : "bg-blue-200 border-blue-100"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="mt-10 mb-16 w-full max-w-md space-y-3">
        {paginatedTodos.length > 0 ? (
          paginatedTodos.map((todo, index) => {
            const actualIndex = todos.indexOf(todo);
            return (
              <div
                key={actualIndex}
                className="flex items-center bg-white p-4 rounded-xl shadow-md border border-gray-200
                hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(actualIndex)}
                  className="w-5 h-5 accent-blue-600 mr-3 cursor-pointer"
                />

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

                <div className="flex gap-2 ml-3">
                  {editIndex === actualIndex ? (
                    <button
                      className="px-3 py-1 text-sm bg-green-400 text-white rounded-md hover:bg-green-500 transition"
                      onClick={() => handleSaveEdit(actualIndex)}
                    >
                      ✅
                    </button>
                  ) : (
                    <button
                      className="px-3 py-1 text-sm bg-yellow-400 text-white rounded-md hover:bg-yellow-500 transition"
                      onClick={() => handleEditTask(actualIndex, todo.title)}
                    >
                      ✏️
                    </button>
                  )}

                  <button
                    className="px-3 py-1 text-sm bg-red-400 text-white rounded-md hover:bg-red-500 transition"
                    onClick={() => deleteTodo(actualIndex)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 text-center">No tasks found.</p>
        )}
      </div>

      {/* 📄 Pagination Controls */}
      <div className="flex items-center gap-4 mt-6">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded-lg ${
            currentPage === 1
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          Previous
        </button>

        <span className="text-lg font-semibold text-gray-700">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded-lg ${
            currentPage === totalPages
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          Next
        </button>
      </div>

      {/* 🧱 Features Section */}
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
            title="Marketing"
            description="We help your brand reach its target audience effectively through creative digital marketing strategies."
          />
        </div>
      </div>
    </div>
  );
};

export default App1;
