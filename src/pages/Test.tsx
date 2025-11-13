// context/TodoContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

interface Todo {
  title: string;
  completed: boolean;
}

interface TodoContextType {
  todos: Todo[];
  paginatedTodos: Todo[];
  addTodo: (title: string) => void;
  deleteTodo: (index: number) => void;
  toggleComplete: (index: number) => void;
  editTodo: (index: number, newTitle: string) => void;
  currentPage: number;
  totalPages: number;
  nextPage: () => void;
  prevPage: () => void;

  // 👇 NEW STATES
  filter: "all" | "active" | "completed";
  setFilter: React.Dispatch<
    React.SetStateAction<"all" | "active" | "completed">
  >;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 5;

  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const addTodo = (title: string) =>
    setTodos([{ title, completed: false }, ...todos]);
  const deleteTodo = (index: number) =>
    setTodos(todos.filter((_, i) => i !== index));
  const toggleComplete = (index: number) =>
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  const editTodo = (index: number, newTitle: string) =>
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, title: newTitle } : todo
      )
    );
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
  const paginatedTodos = filteredTodos.slice(
    (currentPage - 1) * todosPerPage,
    currentPage * todosPerPage
  );

  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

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
