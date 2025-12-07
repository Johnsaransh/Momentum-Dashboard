"use client";
import { useState, useEffect } from "react";

type Task = {
    id: number;
    text: string;
    completed: boolean;
};

export default function CompletedTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/tasks");
                const data: Task[] = await res.json();
                setTasks(data.filter(t => t.completed)); // only completed tasks
            } catch (err) {
                console.error("Failed to fetch tasks:", err);
            }
        };

        fetchTasks();
    }, []);

    return (
        <main className="min-h-screen p-6 neon-bg">
            <div className="bg-black/80 shadow-[0_0_15px_rgba(255,0,255,0.7)] rounded-xl p-4 mb-6 border-2 border-purple-400">
                <h1 className="text-4xl font-bold text-white mb-2">Completed Tasks</h1>
                <a href="/" className="text-white font-bold">Back to Dashboard</a>
            </div>

            <ul className="space-y-2">
                {tasks.map(t => (
                    <li key={t.id} className="bg-gray-800 p-2 rounded text-white line-through">
                        {t.text}
                    </li>
                ))}
                {tasks.length === 0 && (
                    <li className="text-white">No completed tasks!</li>
                )}
            </ul>
        </main>
    );
}
