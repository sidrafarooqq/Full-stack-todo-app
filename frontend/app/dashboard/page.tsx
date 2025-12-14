"use client";
import { useState, useEffect } from "react";
import { getTasks } from "@/lib/api";
import { TaskCard } from "@/components/TaskCard"; // Assuming TaskCard will be created soon
import { CreateTaskForm } from "@/components/CreateTaskForm"; // Assuming CreateTaskForm will be created soon

interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  owner_id: number;
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskCreated = () => {
    fetchTasks(); // Refresh tasks after creation
  };

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto p-6">
        <header className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 mb-8 shadow-lg">
          <h1 className="text-4xl font-extrabold">Welcome back</h1>
          <p className="mt-2 text-indigo-100 max-w-2xl">Manage your tasks effortlessly — create, update and track progress.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <CreateTaskForm onSuccess={handleTaskCreated} />
            </div>

            <section aria-labelledby="tasks-heading">
              <h2 id="tasks-heading" className="text-2xl font-bold mb-4 text-gray-800">Your Tasks</h2>
              {tasks.length === 0 ? (
                <div className="p-6 bg-white rounded-lg shadow"> 
                  <p className="text-gray-600">No tasks yet. Use the form to create your first task.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tasks.map((task) => (
                    <TaskCard key={task.id} task={task} onUpdate={fetchTasks} onDelete={fetchTasks} />
                  ))}
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-6">
            <div className="p-6 bg-white rounded-lg shadow">
              <h3 className="text-lg font-semibold">Quick Stats</h3>
              <p className="mt-2 text-gray-600">Total: {tasks.length}</p>
              <p className="text-gray-600">Completed: {tasks.filter(t => t.completed).length}</p>
            </div>

            <div className="p-6 bg-white rounded-lg shadow">
              <h3 className="text-lg font-semibold">Tips</h3>
              <ul className="mt-2 text-gray-600 list-disc list-inside">
                <li>Break large tasks into smaller steps.</li>
                <li>Mark tasks complete to keep momentum.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
