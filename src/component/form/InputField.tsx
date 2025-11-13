import React, { useState } from "react";

interface InputFieldProps {
  onAddTask: (task: string) => void;
  abc?: string;
}

const InputField = (props: InputFieldProps) => {
  const [task, setTask] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!task.trim()) return;
    props.onAddTask(task);
    setTask("");
  };

  return (
    <form
      className="flex items-center gap-2 mt-4"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTask(e.target.value)
        }
        className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Go
      </button>
    </form>
  );
};

export default InputField;
