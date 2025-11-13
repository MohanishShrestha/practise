// src/context/TodoContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";

interface Todo {
  title: string;
  completed: boolean;
}

interface TodoContextType {
  todos: Todo[];
  addTodo: (task: string) => void;
  deleteTodo: (index: number) => void;
  toggleComplete: (index: number) => void;
  editTodo: (index: number, newText: string) => void;

  // pagination
  currentPage: number;
  // todosPerPage: number;
  paginatedTodos: Todo[];
  nextPage: () => void;
  prevPage: () => void;
  totalPages: number;

  filter: "all" | "active" | "completed";
  setFilter: React.Dispatch<React.SetStateAction<"all" | "active" | "completed">>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 4;

  const addTodo = (task: string) => {
    setTodos([{ title: task, completed: false }, ...todos]);
  };

  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index: number) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  const editTodo = (index: number, newText: string) => {
    const updated = [...todos];
    updated[index].title = newText;
    setTodos(updated);
  };

  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    })
    .filter((todo) =>
      todo.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) setTodos(JSON.parse(storedTodos));
  }, []);

  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos]);

  const totalPages = Math.ceil(todos.length / todosPerPage);
  const startIndex = (currentPage - 1) * todosPerPage;
  const endIndex = startIndex + todosPerPage;
  const paginatedTodos = filteredTodos.slice(startIndex, endIndex);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        paginatedTodos,
        addTodo,
        deleteTodo,
        toggleComplete,
        editTodo,
        currentPage,
        totalPages,
        nextPage,
        prevPage,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,

      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodo must be used inside TodoProvider");
  return context;
};
