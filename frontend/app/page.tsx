import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-indigo-50 to-white text-center">
      <header className="mb-8">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-2">
          Organize Your Life, One Task at a Time
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A simple, yet powerful task manager to help you stay on top of your goals.
        </p>
      </header>
      
      <div className="mb-10">
        {/* Placeholder for a feature image or graphic */}
        <div className="w-full max-w-4xl mx-auto bg-white p-4 rounded-lg shadow-xl border border-gray-200">
            <img src="/path-to-your-app-screenshot.png" alt="App Preview" className="rounded-md" />
        </div>
      </div>

      <Link href="/dashboard" className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors duration-300 shadow-lg text-lg">
        Get Started
      </Link>
    </div>
  );
}