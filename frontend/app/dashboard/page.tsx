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
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Tasks</h1>
      
      <div className="mb-8">
        <CreateTaskForm onSuccess={handleTaskCreated} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.length === 0 ? (
          <p className="text-gray-600">No tasks yet. Create one above!</p>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onUpdate={fetchTasks} onDelete={fetchTasks} />
          ))
        )}
      </div>
    </div>
  );
}
