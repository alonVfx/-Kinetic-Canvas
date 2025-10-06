'use client';

import React from 'react';
import { Settings, Info } from 'lucide-react';

interface GenerationSettingsProps {
  model: 'kling-21' | 'kling-25-turbo';
  onModelChange: (model: 'kling-21' | 'kling-25-turbo') => void;
  length: 5 | 10;
  onLengthChange: (length: 5 | 10) => void;
  strength: number;
  onStrengthChange: (strength: number) => void;
  negativePrompt: string;
  onNegativePromptChange: (prompt: string) => void;
  mode: string;
  onModeChange: (mode: string) => void;
}

export default function GenerationSettings({
  model,
  onModelChange,
  length,
  onLengthChange,
  strength,
  onStrengthChange,
  negativePrompt,
  onNegativePromptChange,
  mode,
  onModeChange,
}: GenerationSettingsProps) {
  const modelInfo = {
    'kling-21': {
      name: 'Kling 2.1',
      description: 'Standard video generation with good quality and speed',
      credits: { 5: 5, 10: 7 },
    },
    'kling-25-turbo': {
      name: 'Kling 2.5 Turbo',
      description: 'Director-level cinematics with strong emotional expression',
      credits: { 5: 6, 10: 8 },
    },
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
      <div className="flex items-center space-x-2">
        <Settings className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-medium text-gray-900">Generation Settings</h3>
      </div>

      {/* Model Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          AI Model
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.entries(modelInfo).map(([key, info]) => (
            <div
              key={key}
              className={`relative border rounded-lg p-4 cursor-pointer transition-all ${
                model === key
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onModelChange(key as 'kling-21' | 'kling-25-turbo')}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{info.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">{info.description}</p>
                  <div className="mt-2 text-xs text-gray-500">
                    Credits: {info.credits[5]} (5s) / {info.credits[10]} (10s)
                  </div>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 ${
                  model === key ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                }`}>
                  {model === key && (
                    <div className="w-full h-full rounded-full bg-white scale-50"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Length */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Video Length
        </label>
        <div className="grid grid-cols-2 gap-3">
          {[5, 10].map((duration) => (
            <button
              key={duration}
              onClick={() => onLengthChange(duration as 5 | 10)}
              className={`px-4 py-3 border rounded-lg text-center transition-all ${
                length === duration
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="font-medium">{duration} seconds</div>
              <div className="text-xs text-gray-500">
                {modelInfo[model].credits[duration as 5 | 10]} credits
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Strength (only for Kling 2.1) */}
      {model === 'kling-21' && (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Prompt Strength: {strength}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={strength}
            onChange={(e) => onStrengthChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>Low influence</span>
            <span>High influence</span>
          </div>
        </div>
      )}

      {/* Mode (only for Kling 2.1) */}
      {model === 'kling-21' && (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Generation Mode
          </label>
          <select
            value={mode}
            onChange={(e) => onModeChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="std">Standard</option>
            <option value="fast">Fast</option>
            <option value="quality">High Quality</option>
          </select>
        </div>
      )}

      {/* Negative Prompt */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Negative Prompt
        </label>
        <textarea
          value={negativePrompt}
          onChange={(e) => onNegativePromptChange(e.target.value)}
          placeholder="Things to avoid in the video (optional)..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          rows={2}
          maxLength={1500}
        />
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">
            {negativePrompt.length}/1500 characters
          </span>
          <div className="flex items-center space-x-1 text-xs text-gray-500">
            <Info className="w-3 h-3" />
            <span>Optional</span>
          </div>
        </div>
      </div>

      {/* Cost Estimation */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Info className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Cost Estimation</span>
        </div>
        <div className="text-sm text-gray-600">
          <p>Each video will cost <span className="font-medium">{modelInfo[model].credits[length]} credits</span></p>
          <p className="text-xs text-gray-500 mt-1">
            Approximate cost: ${(modelInfo[model].credits[length] * 0.08).toFixed(2)} per video
          </p>
        </div>
      </div>
    </div>
  );
}
