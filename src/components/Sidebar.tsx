import React, { useState } from 'react';
import { Plus, Settings, ChevronLeft, ChevronRight, Trash2, Edit3 } from 'lucide-react';
import { TaskList } from '../types/Task';
import CreateListModal from './CreateListModal';

interface SidebarProps {
  taskLists: TaskList[];
  activeListId: string;
  onSelectList: (listId: string) => void;
  onAddList: (name: string, icon: string, color: string) => void;
  onUpdateList: (listId: string, updates: Partial<TaskList>) => void;
  onDeleteList: (listId: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  taskLists,
  activeListId,
  onSelectList,
  onAddList,
  onUpdateList,
  onDeleteList,
  collapsed,
  onToggleCollapse
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingList, setEditingList] = useState<string | null>(null);

  const handleDeleteList = (listId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (taskLists.length > 1) {
      onDeleteList(listId);
    }
  };

  return (
    <>
      <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-80'
      }`}>
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          {!collapsed && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Zenith</h1>
              <p className="text-sm text-gray-500 mt-1">Task Management</p>
            </div>
          )}
          <button
            onClick={onToggleCollapse}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>

        {/* Task Lists */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {taskLists.map((list) => {
              const completedTasks = list.tasks.filter(task => task.completed).length;
              const totalTasks = list.tasks.length;
              
              return (
                <div
                  key={list.id}
                  className={`group relative flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                    activeListId === list.id
                      ? 'bg-blue-50 border border-blue-200'
                      : 'hover:bg-gray-50'
                  }`}
                  onClick={() => onSelectList(list.id)}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-medium mr-3 flex-shrink-0"
                    style={{ backgroundColor: list.color }}
                  >
                    {list.icon}
                  </div>
                  
                  {!collapsed && (
                    <>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 truncate">{list.name}</h3>
                        <p className="text-xs text-gray-500">
                          {completedTasks}/{totalTasks} completed
                        </p>
                      </div>
                      
                      <div className="opacity-0 group-hover:opacity-100 flex items-center space-x-1 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingList(list.id);
                          }}
                          className="p-1 hover:bg-gray-200 rounded"
                        >
                          <Edit3 className="w-3 h-3 text-gray-500" />
                        </button>
                        {taskLists.length > 1 && (
                          <button
                            onClick={(e) => handleDeleteList(list.id, e)}
                            className="p-1 hover:bg-red-100 rounded"
                          >
                            <Trash2 className="w-3 h-3 text-red-500" />
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Add List Button */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={() => setShowCreateModal(true)}
            className={`w-full flex items-center justify-center p-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors ${
              collapsed ? 'px-2' : ''
            }`}
          >
            <Plus className="w-5 h-5" />
            {!collapsed && <span className="ml-2 font-medium">Add List</span>}
          </button>
        </div>
      </div>

      {showCreateModal && (
        <CreateListModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={onAddList}
        />
      )}

      {editingList && (
        <CreateListModal
          onClose={() => setEditingList(null)}
          onSubmit={(name, icon, color) => {
            onUpdateList(editingList, { name, icon, color });
            setEditingList(null);
          }}
          initialData={taskLists.find(list => list.id === editingList)}
          isEditing
        />
      )}
    </>
  );
};

export default Sidebar;