"use client";
import { useState, useEffect } from "react";

type Task = {
    id: number;
    text: string;
    completed: boolean;
};

export default function TodoCard() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState<Task[]>([]);

    // Fetch tasks safely
    const fetchTasks = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/tasks"); // backend endpoint
            const text = await res.text(); // get raw text first
            let data: Task[] = [];
            try {
                data = JSON.parse(text); // parse JSON safely
            } catch {
                console.error("Response is not valid JSON:", text);
            }
            setTasks(data);
        } catch (err) {
            console.error("Failed to fetch tasks:", err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Add a new task
    const addTask = async () => {
        if (task.trim() === "") return;
        try {
            const res = await fetch("http://localhost:5000/api/tasks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: task }),
            });
            const newTask = await res.json();
            setTasks([...tasks, newTask]);
            setTask("");
        } catch (err) {
            console.error("Failed to add task:", err);
        }
    };

    // Delete a task
    const deleteTask = async (id: number) => {
        try {
            await fetch(`http://localhost:5000/api/tasks/${id}`, { method: "DELETE" });
            setTasks(tasks.filter(t => t.id !== id));
        } catch (err) {
            console.error("Failed to delete task:", err);
        }
    };

    // Toggle task completed
    const toggleTask = async (id: number, completed: boolean) => {
        try {
            await fetch(`http://localhost:5000/api/tasks/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ completed }),
            });
            setTasks(tasks.map(t => (t.id === id ? { ...t, completed } : t)));
        } catch (err) {
            console.error("Failed to update task:", err);
        }
    };

    return (
        <div className="bg-black/80 shadow-[0_0_20px_rgba(255,0,255,0.7)] rounded-xl p-4 text-white border-2 border-pink-400 flex flex-col justify-between">
            <h2 className="text-xl font-bold mb-4">To-do List</h2>

            {/* Input */}
            <div className="flex gap-2 mb-4">
                <input
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addTask()}
                    className="w-full p-2 rounded bg-gray-900 text-white border border-purple-500"
                    placeholder="Enter a task..."
                />
                <button
                    onClick={addTask}
                    className="bg-purple-500 hover:bg-purple-600 text-black px-4 py-2 rounded font-bold"
                >
                    Add
                </button>
            </div>

            {/* Task list */}
            <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {tasks.map((t) => (
                    <li
                        key={t.id}
                        className="flex justify-between items-center bg-gray-800 p-2 rounded"
                    >
                        <span
                            className={`${t.completed ? "line-through text-gray-400" : ""} cursor-pointer`}
                            onClick={() => toggleTask(t.id, !t.completed)}
                        >
                            {t.text}
                        </span>
                        <button
                            onClick={() => deleteTask(t.id)}
                            className="text-red-400 hover:text-red-600 font-bold"
                        >
                            X
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
