import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdDeleteForever } from "react-icons/md";
import { addTask, deleteTask, fetchTask } from "../store";

const Todo = () => {
  const [task, setTask] = useState("");
  const tasks = useSelector((state) => state.task);
  const dispatch = useDispatch();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    dispatch(addTask(task));
    setTask("");
  };

  const handleTaskDelete = (index) => {
    dispatch(deleteTask(index));
  };

  const handleFetchTasks = () => {
    dispatch(fetchTask());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 transition hover:shadow-2xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📝 To-do List
        </h1>

        <form className="flex gap-2 mb-4" onSubmit={handleFormSubmit}>
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-5 py-2 rounded-xl hover:bg-blue-600 active:scale-95 transition"
          >
            Add
          </button>
        </form>

        <button
          onClick={handleFetchTasks}
          className="w-full mb-4 border border-blue-500 text-blue-500 py-2 rounded-xl hover:bg-blue-500 hover:text-white transition"
        >
          Fetch Tasks
        </button>

        <ul className="space-y-3">
          {tasks.length === 0 && (
            <p className="text-center text-gray-400 text-sm">
              No tasks yet. Add one 👆
            </p>
          )}

          {tasks.map((curTask, index) => (
            <li
              key={index}
              className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 shadow-sm hover:bg-gray-100 transition"
            >
              <span className="text-gray-700 font-medium">
                <span className="text-blue-500 mr-2">{index + 1}.</span>
                {curTask}
              </span>

              <MdDeleteForever
                onClick={() => handleTaskDelete(index)}
                className="text-red-500 text-2xl cursor-pointer hover:text-red-700 hover:scale-110 transition"
                title="Delete task"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
