import React, { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import todoAPI from "../services/todoApi"; 
import { toast } from "react-toastify";
import type { Todo } from "../interfaces/Todo"; 

const Todos: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await todoAPI.get<Todo[]>("/");
        setTodos(res.data);
      } catch (err: any) {
        if (err.response?.status === 401) {
          localStorage.clear();
          navigate("/login");
        }
        toast.error("Error fetching todos");
      }
    };

    fetchTodos();
  }, [navigate]);

  const addTodo = () => {
    if (text.trim() === "") {
      setError("Please enter something!");
      return;
    }

    todoAPI
      .post<Todo>("/", { text })
      .then((res) => {
        setTodos([...todos, res.data]);
        setText("");
        setError(null);
        toast.success("Todo added successfully!");
      })
      .catch(() => toast.error("Failed to add todo"));
  };

  const deleteTodo = (id: string) => {
    todoAPI
      .delete(`/${id}`)
      .then(() => {
        setTodos(todos.filter((todo) => todo._id !== id));
        toast.success("Todo deleted successfully!");
      })
      .catch(() => toast.error("Failed to delete todo"));
  };

  const startEdit = (todo: Todo) => {
    setEditingId(todo._id);
    setEditText(todo.text);
  };

  const saveEdit = (id: string) => {
    if (editText.trim() === "") return;

    todoAPI
      .put<Todo>(`/${id}`, { text: editText })
      .then((res) => {
        setTodos(todos.map((todo) => (todo._id === id ? res.data : todo)));
        setEditingId(null);
        setEditText("");
        toast.success("Todo updated successfully!");
      })
      .catch(() => toast.error("Failed to update todo"));
  };

  const handleAddSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addTodo();
  };

  const handleEditSubmit = (e: FormEvent<HTMLFormElement>, id: string) => {
    e.preventDefault();
    saveEdit(id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 via-purple-100 to-pink-100 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Todos</h1>

      {/* Add Todo Form */}
      <form onSubmit={handleAddSubmit} className="mb-4 flex w-full max-w-md">
        <input
          value={text}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setText(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Add something..."
          className="flex-grow px-4 py-2 rounded-l border"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-r">
          Add
        </button>
      </form>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      {/* Todos List */}
      <ul className="w-full max-w-md">
        {todos.map((todo) => (
          <li key={todo._id} className="flex justify-between items-center bg-white p-3 mb-2 rounded shadow">
            {editingId === todo._id ? (
              <form onSubmit={(e) => handleEditSubmit(e, todo._id)} className="flex-grow flex gap-2">
                <input
                  value={editText}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
                  className="flex-grow border px-2 py-1 rounded"
                />
                <button type="submit" className="bg-green-500 text-white px-3 py-1 rounded">Save</button>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
              </form>
            ) : (
              <>
                <span>{todo.text}</span>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(todo)} className="bg-blue-400 text-white px-3 py-1 rounded">
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTodo(todo._id)}
                    className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
