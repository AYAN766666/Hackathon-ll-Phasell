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

  const fetchTasks = async () => {
    try {
      const tasksData = await apiService.getTasks();
      setTasks(tasksData);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await authService.getUser();
        setUser(userData);

        // Fetch tasks
        await fetchTasks();
      } catch (error) {
        console.error('Error fetching user data:', error);
        // If user data fails to load, redirect to login
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  const handleTaskCreated = async (newTask: any) => {
    if (newTask) {
      // Optimistically add the new task to the list
      setTasks(prevTasks => [newTask, ...prevTasks]);
      setShowTaskForm(false);
    } else {
      // If the new task is null, refresh the task list from the backend
      await fetchTasks();
      setShowTaskForm(false);
    }
  };

  const handleTaskUpdated = async (updatedTask: any) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  const handleTaskDeleted = async (taskId: number) => {
    try {
      // Delete from backend
      const apiService = (await import('@/src/services/api')).default;
      const success = await apiService.deleteTask(taskId);

      if (success) {
        // Remove from frontend state only after successful deletion
        setTasks(tasks.filter(task => task.id !== taskId));
      } else {
        console.error('Failed to delete task from backend');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleTaskToggled = async (taskId: number, completed: boolean) => {
    try {
      const updatedTask = await apiService.toggleTaskCompletion(taskId, completed);
      setTasks(tasks.map(task => task.id === taskId ? updatedTask : task));
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <Navbar user={user} />

        <div className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="text-center mb-10 animate-fade-in">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, <span className="text-indigo-600">{user?.email}</span> 👋
              </h1>
              <p className="text-gray-600 animate-fade-in-delay">Manage your tasks efficiently</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-slide-down">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-lg blur opacity-25"></div>
                  <h2 className="relative text-xl font-semibold text-gray-900 bg-white px-4 py-2 rounded-lg">
                    Your Tasks
                  </h2>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
                </span>
              </div>

              <button
                onClick={() => setShowTaskForm(!showTaskForm)}
                className="relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {showTaskForm ? 'Cancel' : 'Create New Task'}
              </button>
            </div>

            {showTaskForm && (
              <div className="mb-8 animate-fade-in">
                <TaskForm onTaskCreated={handleTaskCreated} />
              </div>
            )}

            <div className="bg-white shadow-xl rounded-xl overflow-hidden border border-gray-200">
              <TaskList
                tasks={tasks}
                onTaskUpdated={handleTaskUpdated}
                onTaskDeleted={handleTaskDeleted}
                onTaskToggled={handleTaskToggled}
              />
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}