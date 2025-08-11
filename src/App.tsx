import React, { useState } from "react";

//task structure definition
interface Task {
  id: number;
  text: string;
  completed: boolean;
}

const App = () => {
  //will store task in array format
  const [tasks, setTasks] = useState<Task[]>([]);

  // control input value
  const [input, setInput] = useState<string>("");

  // edit task data
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // control edit input value
  const [editingText, setEditingText] = useState<string>("");

  // add task
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "") return;

    const newTask: Task = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  const handleToggleComplete = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleStartEdit = (task: Task) => {
    setEditingTask(task);
    setEditingText(task.text);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask || editingText.trim() === "") return;

    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id ? { ...task, text: editingText } : task
      )
    );

    setEditingTask(null);
    setEditingText("");
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setEditingText("");
  };

  return (
    <div className="bg-slate-900 min-h-screen flex items-center justify-center font-sans p-4">
      <div className="w-full max-w-2xl bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-cyan-400 mb-8">
          Todo List
        </h1>

        {/* Add Task Form */}
        <form onSubmit={handleAddTask} className="flex gap-3 mb-8">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="add new task..."
            className="flex-grow bg-slate-700 text-white placeholder-slate-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
          />
          <button
            type="submit"
            className="bg-cyan-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <ul className="space-y-4">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="bg-slate-700 rounded-lg p-4 flex items-center justify-between transition-all duration-300"
            >
              {editingTask?.id === task.id ? (
                <form
                  onSubmit={handleSaveEdit}
                  className="flex-grow flex items-center gap-3"
                >
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="flex-grow bg-slate-600 text-white rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="text-green-400 hover:text-green-300 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="text-slate-400 hover:text-slate-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="flex items-center gap-4 flex-grow">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleComplete(task.id)}
                      className="w-6 h-6 rounded-md bg-slate-600 border-slate-500 text-cyan-500 focus:ring-cyan-500 cursor-pointer"
                    />
                    <span
                      className={`text-lg ${
                        task.completed
                          ? "line-through text-slate-500"
                          : "text-white"
                      } transition-colors duration-300`}
                    >
                      {task.text}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleStartEdit(task)}
                      className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300"
                      disabled={task.completed} // Completed task edit nahi ho sakta
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-red-500 hover:text-red-400 transition-colors duration-300"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>

        {/* Empty State Message */}
        {tasks.length === 0 && (
          <div className="text-center text-slate-500 mt-10 p-5 border-2 border-dashed border-slate-700 rounded-lg">
            <p className="text-lg">no task...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
