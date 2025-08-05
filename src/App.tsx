import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TaskView from './components/TaskView';
import { Task, TaskList } from './types/Task';

function App() {
  const [taskLists, setTaskLists] = useState<TaskList[]>([]);
  const [activeListId, setActiveListId] = useState<string>('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Initialize with default data
  useEffect(() => {
    const defaultLists: TaskList[] = [
      {
        id: '1',
        name: 'Personal',
        icon: '👤',
        color: '#6366f1',
        tasks: [
          {
            id: '1',
            title: 'Morning workout routine',
            completed: false,
            priority: 'medium',
            dueDate: new Date().toISOString().split('T')[0],
            tags: ['health', 'routine'],
            createdAt: new Date().toISOString()
          },
          {
            id: '2',
            title: 'Read 30 pages of current book',
            completed: true,
            priority: 'low',
            tags: ['learning', 'books'],
            createdAt: new Date().toISOString()
          }
        ]
      },
      {
        id: '2',
        name: 'Work',
        icon: '💼',
        color: '#f59e0b',
        tasks: [
          {
            id: '3',
            title: 'Review quarterly reports',
            completed: false,
            priority: 'high',
            dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
            tags: ['urgent', 'reports'],
            createdAt: new Date().toISOString()
          },
          {
            id: '4',
            title: 'Team standup meeting',
            completed: false,
            priority: 'medium',
            tags: ['meeting', 'team'],
            createdAt: new Date().toISOString()
          }
        ]
      },
      {
        id: '3',
        name: 'Projects',
        icon: '🚀',
        color: '#10b981',
        tasks: [
          {
            id: '5',
            title: 'Design new landing page',
            completed: false,
            priority: 'high',
            description: 'Create a modern, responsive landing page with smooth animations',
            tags: ['design', 'web'],
            createdAt: new Date().toISOString()
          }
        ]
      }
    ];
    
    setTaskLists(defaultLists);
    setActiveListId(defaultLists[0].id);
  }, []);

  const addTaskList = (name: string, icon: string, color: string) => {
    const newList: TaskList = {
      id: Date.now().toString(),
      name,
      icon,
      color,
      tasks: []
    };
    setTaskLists([...taskLists, newList]);
  };

  const updateTaskList = (listId: string, updates: Partial<TaskList>) => {
    setTaskLists(taskLists.map(list => 
      list.id === listId ? { ...list, ...updates } : list
    ));
  };

  const deleteTaskList = (listId: string) => {
    setTaskLists(taskLists.filter(list => list.id !== listId));
    if (activeListId === listId && taskLists.length > 1) {
      setActiveListId(taskLists.find(list => list.id !== listId)?.id || '');
    }
  };

  const addTask = (listId: string, task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    
    setTaskLists(taskLists.map(list =>
      list.id === listId
        ? { ...list, tasks: [...list.tasks, newTask] }
        : list
    ));
  };

  const updateTask = (listId: string, taskId: string, updates: Partial<Task>) => {
    setTaskLists(taskLists.map(list =>
      list.id === listId
        ? {
            ...list,
            tasks: list.tasks.map(task =>
              task.id === taskId ? { ...task, ...updates } : task
            )
          }
        : list
    ));
  };

  const deleteTask = (listId: string, taskId: string) => {
    setTaskLists(taskLists.map(list =>
      list.id === listId
        ? { ...list, tasks: list.tasks.filter(task => task.id !== taskId) }
        : list
    ));
  };

  const activeList = taskLists.find(list => list.id === activeListId);

  return (
    <div className="h-screen bg-gray-50 flex overflow-hidden">
      <Sidebar
        taskLists={taskLists}
        activeListId={activeListId}
        onSelectList={setActiveListId}
        onAddList={addTaskList}
        onUpdateList={updateTaskList}
        onDeleteList={deleteTaskList}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        {activeList ? (
          <TaskView
            taskList={activeList}
            onAddTask={(task) => addTask(activeList.id, task)}
            onUpdateTask={(taskId, updates) => updateTask(activeList.id, taskId, updates)}
            onDeleteTask={(taskId) => deleteTask(activeList.id, taskId)}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📝</div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Welcome to Zenith</h2>
              <p className="text-gray-600">Create a task list to get started</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;