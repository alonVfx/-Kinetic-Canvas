'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, AlertCircle, Play, Pause, Download } from 'lucide-react';

interface Task {
  taskId: string;
  status: 'waiting' | 'processing' | 'succeed' | 'failed';
  imageUrl?: string;
  prompt?: string;
  index?: number;
  result?: {
    videoUrl?: string;
    thumbnailUrl?: string;
  };
  error?: string;
  updatedAt?: string;
}

interface ProgressTrackerProps {
  tasks: Task[];
  onDownload: (taskId: string, videoUrl: string) => void;
}

export default function ProgressTracker({ tasks, onDownload }: ProgressTrackerProps) {
  const [expandedTask, setExpandedTask] = useState<string | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'succeed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'processing':
        return <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'succeed':
        return 'bg-green-50 border-green-200';
      case 'failed':
        return 'bg-red-50 border-red-200';
      case 'processing':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'succeed':
        return 'Completed';
      case 'failed':
        return 'Failed';
      case 'processing':
        return 'Processing';
      default:
        return 'Waiting';
    }
  };

  const completedTasks = tasks.filter(task => task.status === 'succeed').length;
  const failedTasks = tasks.filter(task => task.status === 'failed').length;
  const processingTasks = tasks.filter(task => task.status === 'processing').length;
  const waitingTasks = tasks.filter(task => task.status === 'waiting').length;

  if (tasks.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Generation Progress</h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>{completedTasks} completed</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span>{processingTasks} processing</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>{waitingTasks} waiting</span>
          </div>
          {failedTasks > 0 && (
            <div className="flex items-center space-x-1">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span>{failedTasks} failed</span>
            </div>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Overall Progress</span>
          <span>{completedTasks + failedTasks}/{tasks.length} completed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((completedTasks + failedTasks) / tasks.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task, index) => (
          <div
            key={task.taskId}
            className={`border rounded-lg p-4 transition-all ${getStatusColor(task.status)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {getStatusIcon(task.status)}
                <div>
                  <div className="font-medium text-gray-900">
                    Video {task.index !== undefined ? task.index + 1 : index + 1}
                  </div>
                  <div className="text-sm text-gray-600">
                    {getStatusText(task.status)}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {task.status === 'succeed' && task.result?.videoUrl && (
                  <button
                    onClick={() => onDownload(task.taskId, task.result!.videoUrl!)}
                    className="px-3 py-1 text-sm bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors flex items-center space-x-1"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                )}
                
                <button
                  onClick={() => setExpandedTask(expandedTask === task.taskId ? null : task.taskId)}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  {expandedTask === task.taskId ? 'Hide' : 'Details'}
                </button>
              </div>
            </div>

            {expandedTask === task.taskId && (
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                {task.imageUrl && (
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Source Image:</div>
                    <img
                      src={task.imageUrl}
                      alt="Source"
                      className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                    />
                  </div>
                )}
                
                {task.prompt && (
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1">Prompt:</div>
                    <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded border">
                      {task.prompt}
                    </div>
                  </div>
                )}

                {task.result?.videoUrl && (
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">Generated Video:</div>
                    <video
                      src={task.result.videoUrl}
                      controls
                      className="w-full max-w-md rounded-lg border border-gray-200"
                      poster={task.result.thumbnailUrl}
                    />
                  </div>
                )}

                {task.error && (
                  <div>
                    <div className="text-sm font-medium text-red-700 mb-1">Error:</div>
                    <div className="text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
                      {task.error}
                    </div>
                  </div>
                )}

                {task.updatedAt && (
                  <div className="text-xs text-gray-500">
                    Last updated: {new Date(task.updatedAt).toLocaleString()}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
