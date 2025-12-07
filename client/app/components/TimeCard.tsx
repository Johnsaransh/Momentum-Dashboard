"use client";
import { useEffect, useState } from "react";

export default function TimeCard() {
    const [time, setTime] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(
                new Date().toLocaleTimeString([], {
                    hour: "numeric",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true,
                })
            );
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-black/80 shadow-[0_0_20px_rgba(255,0,255,0.7)] rounded-xl p-4 text-white border-2 border-pink-400">
            <h2 className="text-xl font-semibold mb-2">Current Time</h2>
            <p className="text-2xl">{time}</p>
        </div>
    );
}
