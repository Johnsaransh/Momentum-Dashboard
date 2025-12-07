import { NextResponse } from "next/server";

export async function GET() {
    try {
        // Fetch random quote from ZenQuotes
        const res = await fetch("https://zenquotes.io/api/random");
        const data = await res.json();

        // ZenQuotes returns an array: [{ q: "...", a: "Author" }]
        const quote = { content: data[0].q, author: data[0].a };

        return NextResponse.json(quote);
    } catch (error) {
        return NextResponse.json({ content: "Stay motivated!", author: "Dashboard" });
    }
}
