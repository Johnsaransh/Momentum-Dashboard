"use client";
import TimeCard from "./TimeCard";
import QuoteCard from "./QuoteCard";
import TodoCard from "./TodoCard";
import DateCard from "./DateCard";

export default function DashboardGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {/* Date Card full width */}
            <div className="col-span-full">
                <DateCard />
            </div>

            {/* Other cards */}
            <div><TimeCard /></div>
            <div><QuoteCard /></div>
            <div><TodoCard /></div>
        </div>
    );
}
