"use client";
import { useEffect, useState } from "react";

interface Quote {
    content: string;
    author: string;
}

export default function QuoteCard() {
    const [quote, setQuote] = useState<Quote | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchQuote = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/quote"); // fetch from our API route
            const data: Quote = await res.json();
            setQuote(data);
        } catch (error) {
            console.error("Failed to fetch quote:", error);
            setQuote({ content: "Stay motivated!", author: "Dashboard" });
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchQuote(); // fetch a quote on initial render
    }, []);

    return (
        <div className="bg-black/80 shadow-[0_0_20px_rgba(255,0,255,0.7)] rounded-xl p-4 text-white border-2 border-pink-400 flex flex-col justify-between">
            <div>
                <h2 className="text-xl font-semibold mb-2">Daily Quote</h2>
                <p className="italic">{quote ? `"${quote.content}"` : "Loading..."}</p>
                {quote && <p className="mt-2 text-sm text-pink-300">— {quote.author}</p>}
            </div>

            <button
                onClick={fetchQuote}
                className="mt-4 self-start bg-pink-400 hover:bg-pink-500 text-black font-semibold py-1 px-3 rounded shadow transition-colors"
                disabled={loading}
            >
                {loading ? "Loading..." : "New Quote"}
            </button>
        </div>
    );
}
