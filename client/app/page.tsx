import DashboardGrid from "./components/DashboardGrid";

export default function Home() {
  return (
    <main className="min-h-screen p-6 neon-bg">
      {/* Dashboard Heading Card */}
      <div className="bg-black/80 shadow-[0_0_15px_rgba(0,255,255,0.7)] rounded-xl p-4 mb-6 border-2 border-cyan-400">
        <h1 className="text-4xl font-bold text-white">MOMENTUM</h1>
        <p className="text-lg text-white mt-2">(Prepared with Next.js, Node.js, Tailwind CSS and Express.js)

          Welcome to Momentum!

          Momentum is a simple dashboard web page designed for essential organization and daily context. This application provides users with current information, including the time and date, alongside randomly generated quotes for daily inspiration. Its core function is an intuitive task management system.

          To navigate the application, use the navigation bar. You can enter new tasks using the flashcard interface below. To manage tasks: clicking on an active task will cross it out, changing its status and automatically moving it between different pages. To permanently remove a task from the system, click the dedicated cross icon.</p>
      </div>

      {/* Updated Dashboard Grid */}
      <DashboardGrid />
    </main>
  );
}
