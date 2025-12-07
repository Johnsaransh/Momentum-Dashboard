"use client";
import { useState, useEffect } from "react";

export default function DateCard() {
    const [currentDate, setCurrentDate] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentDate(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formattedDate = currentDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    return (
        <div className="bg-black/80 shadow-[0_0_15px_rgba(0,255,255,0.7)] rounded-xl p-4 mb-6 border-2 border-cyan-400 w-full">
            <h1 className="text-4xl font-bold text-white">Today's Date</h1>

            {/* Make date white */}
            <p className="text-lg text-white mt-2">{formattedDate}</p>
        </div>
    );
}
