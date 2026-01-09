
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import authService from '@/src/services/auth';
import apiService from '@/src/services/api';
import TaskList from '@/src/components/TaskList';
import TaskForm from '@/src/components/TaskForm';
import Navbar from '@/src/components/Navbar';
import ProtectedRoute from '@/src/components/ProtectedRoute';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<any[]>([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await authService.getUser();
        setUser(userData);

        const tasksData = await apiService.getTasks();
        setTasks(tasksData);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  // ✅ FIXED
  const handleTaskCreated = (newTask: any) => {
    setTasks(prev => [newTask, ...prev]);
    setShowTaskForm(false);
  };

  // ✅ SAFE UPDATE
  const handleTaskUpdated = (updatedTask: any) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  };

  // ✅ SAFE DELETE
  const handleTaskDeleted = (taskId: number) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  // ✅ SAFE TOGGLE
  const handleTaskToggled = async (taskId: number, completed: boolean) => {
    try {
      const updatedTask = await apiService.toggleTaskCompletion(taskId, completed);
      setTasks(prev =>
        prev.map(task =>
          task.id === taskId ? updatedTask : task
        )
      );
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-10 w-10 border-b-2 border-blue-600 rounded-full"></div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <Navbar user={user} />

        <div className="max-w-6xl mx-auto py-8 px-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">
              Your Tasks ({tasks.length})
            </h2>

            <button
              onClick={() => setShowTaskForm(!showTaskForm)}
              className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {showTaskForm ? 'Cancel' : 'Create Task'}
            </button>
          </div>

          {showTaskForm && (
            <div className="mb-6">
              <TaskForm onTaskCreated={handleTaskCreated} />
            </div>
          )}

          <div className="bg-white rounded-lg shadow border">
            <TaskList
              tasks={tasks}
              onTaskUpdated={handleTaskUpdated}
              onTaskDeleted={handleTaskDeleted}
              onTaskToggled={handleTaskToggled}
            />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
