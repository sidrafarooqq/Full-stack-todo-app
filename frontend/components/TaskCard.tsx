"use client";
import { useState } from "react";
import { deleteTask, updateTask } from "@/lib/api";
import { EditTaskForm } from "./EditTaskForm"; // Assuming EditTaskForm exists

interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  owner_id: number;
}

interface TaskCardProps {
  task: Task;
  onUpdate: () => void;
  onDelete: () => void;
}

export function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setLoading(true);
      setError(null);
      try {
        await deleteTask(task.id);
        onDelete();
      } catch (err: any) {
        setError(err.message || "Failed to delete task");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleToggleComplete = async () => {
    setLoading(true);
    setError(null);
    try {
      await updateTask(task.id, { completed: !task.completed });
      onUpdate();
    } catch (err: any) {
      setError(err.message || "Failed to update task status");
    } finally {
      setLoading(false);
    }
  };

  if (isEditing) {
    return (
      <EditTaskForm
        task={task}
        onSuccess={() => {
          setIsEditing(false);
          onUpdate();
        }}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6 flex flex-col justify-between h-full">
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div>
        <h3 className={`text-xl font-semibold ${task.completed ? "line-through text-gray-500" : "text-gray-800"}`}>
          {task.title}
        </h3>
        {task.description && (
          <p className="mt-2 text-gray-600">{task.description}</p>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={handleToggleComplete}
          disabled={loading}
          className={`px-3 py-1 text-sm rounded-md ${
            task.completed
              ? "bg-green-500 hover:bg-green-600 text-white"
              : "bg-yellow-500 hover:bg-yellow-600 text-white"
          } disabled:opacity-50`}
        >
          {loading ? "Updating..." : task.completed ? "Mark Incomplete" : "Mark Complete"}
        </button>
        <div className="space-x-2">
          <button
            onClick={() => setIsEditing(true)}
            disabled={loading}
            className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md disabled:opacity-50"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
