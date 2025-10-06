'use client';

import React, { useState, useEffect } from 'react';
import { Plus, X, Edit3 } from 'lucide-react';

interface PromptInputProps {
  imageCount: number;
  onPromptsChange: (prompts: string[]) => void;
}

export default function PromptInput({ imageCount, onPromptsChange }: PromptInputProps) {
  const [prompts, setPrompts] = useState<string[]>([]);

  useEffect(() => {
    // Initialize prompts array when image count changes
    if (imageCount > 0) {
      const newPrompts = Array(imageCount).fill('');
      setPrompts(newPrompts);
      onPromptsChange(newPrompts);
    } else {
      setPrompts([]);
      onPromptsChange([]);
    }
  }, [imageCount, onPromptsChange]);

  const updatePrompt = (index: number, value: string) => {
    const newPrompts = [...prompts];
    newPrompts[index] = value;
    setPrompts(newPrompts);
    onPromptsChange(newPrompts);
  };

  const addPrompt = () => {
    const newPrompts = [...prompts, ''];
    setPrompts(newPrompts);
    onPromptsChange(newPrompts);
  };

  const removePrompt = (index: number) => {
    const newPrompts = prompts.filter((_, i) => i !== index);
    setPrompts(newPrompts);
    onPromptsChange(newPrompts);
  };

  const fillAllPrompts = (value: string) => {
    const newPrompts = prompts.map(() => value);
    setPrompts(newPrompts);
    onPromptsChange(newPrompts);
  };

  if (imageCount === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <Edit3 className="w-12 h-12 mx-auto mb-4 text-gray-300" />
        <p>Upload images first to add prompts</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">
          Video Prompts ({prompts.length})
        </h3>
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Fill all prompts with..."
            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                fillAllPrompts(e.currentTarget.value);
                e.currentTarget.value = '';
              }
            }}
          />
          <button
            onClick={addPrompt}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors flex items-center space-x-1"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {prompts.map((prompt, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
              {index + 1}
            </div>
            <div className="flex-1">
              <textarea
                value={prompt}
                onChange={(e) => updatePrompt(index, e.target.value)}
                placeholder={`Describe the video for image ${index + 1}...`}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={2}
                maxLength={1500}
              />
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-gray-500">
                  {prompt.length}/1500 characters
                </span>
                {prompts.length > imageCount && (
                  <button
                    onClick={() => removePrompt(index)}
                    className="text-red-500 hover:text-red-700 text-xs flex items-center space-x-1"
                  >
                    <X className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {prompts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
          <div className="flex items-start space-x-2">
            <div className="flex-shrink-0 w-5 h-5 text-blue-500 mt-0.5">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-sm text-blue-700">
              <p className="font-medium">Prompt Tips:</p>
              <ul className="mt-1 space-y-1 text-blue-600">
                <li>• Be specific about camera movements (zoom in, pan left, etc.)</li>
                <li>• Describe lighting and mood (cinematic, dramatic, soft)</li>
                <li>• Mention style preferences (realistic, artistic, abstract)</li>
                <li>• Keep prompts under 1500 characters for best results</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
