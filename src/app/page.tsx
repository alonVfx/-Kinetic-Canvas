'use client';

import React, { useState, useEffect } from 'react';
import { Play, CreditCard, Zap, Users, CheckCircle } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';
import PromptInput from '@/components/PromptInput';
import GenerationSettings from '@/components/GenerationSettings';
import ProgressTracker from '@/components/ProgressTracker';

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

interface CreditBalance {
  availableCredits: number;
  totalCredits: number;
}

export default function Home() {
  const [images, setImages] = useState<string[]>([]);
  const [prompts, setPrompts] = useState<string[]>([]);
  const [model, setModel] = useState<'kling-21' | 'kling-25-turbo'>('kling-25-turbo');
  const [length, setLength] = useState<5 | 10>(5);
  const [strength, setStrength] = useState(50);
  const [negativePrompt, setNegativePrompt] = useState('');
  const [mode, setMode] = useState('std');
  const [isGenerating, setIsGenerating] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [creditBalance, setCreditBalance] = useState<CreditBalance | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch credit balance on component mount
  useEffect(() => {
    fetchCreditBalance();
  }, []);

  // Poll for task updates
  useEffect(() => {
    if (tasks.length > 0 && tasks.some(task => task.status === 'waiting' || task.status === 'processing')) {
      const interval = setInterval(() => {
        pollTaskStatus();
      }, 5000); // Poll every 5 seconds

      return () => clearInterval(interval);
    }
  }, [tasks]);

  const fetchCreditBalance = async () => {
    try {
      const response = await fetch('/api/credits');
      if (response.ok) {
        const balance = await response.json();
        setCreditBalance(balance);
      }
    } catch (error) {
      console.error('Error fetching credit balance:', error);
    }
  };

  const pollTaskStatus = async () => {
    if (tasks.length === 0) return;

    const taskIds = tasks.map(task => task.taskId).join(',');
    try {
      const response = await fetch(`/api/status?taskIds=${taskIds}`);
      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks || []);
      }
    } catch (error) {
      console.error('Error polling task status:', error);
    }
  };

  const handleGenerate = async () => {
    if (images.length === 0) {
      setError('Please upload at least one image');
      return;
    }

    if (prompts.length === 0 || prompts.some(prompt => !prompt.trim())) {
      setError('Please provide prompts for all images');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          images,
          prompts,
          model,
          length,
          strength,
          negativePrompt,
          mode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate videos');
      }

      setTasks(data.tasks);
      await fetchCreditBalance(); // Refresh credit balance
    } catch (error) {
      setError(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (taskId: string, videoUrl: string) => {
    const link = document.createElement('a');
    link.href = videoUrl;
    link.download = `video-${taskId}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const canGenerate = images.length > 0 && 
    prompts.length > 0 && 
    prompts.every(prompt => prompt.trim()) && 
    !isGenerating;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Transform Images into
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}Stunning Videos
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Generate professional-quality videos from multiple images using AI-powered batch processing. 
            Perfect for content creators, marketers, and artists.
          </p>
          
          {/* Credit Balance */}
          {creditBalance && (
            <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-200 mb-8">
              <CreditCard className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-gray-700">
                <span className="font-medium">{creditBalance.availableCredits}</span> credits available
              </span>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <Zap className="w-8 h-8 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Batch Processing</h3>
              <p className="text-gray-600 text-sm">Generate multiple videos simultaneously from your image collection</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <Users className="w-8 h-8 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
              <p className="text-gray-600 text-sm">Advanced Kling AI models for director-level cinematic results</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <CheckCircle className="w-8 h-8 text-purple-500 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Real-time Progress</h3>
              <p className="text-gray-600 text-sm">Track your video generation progress with live updates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Input */}
            <div className="space-y-8">
              {/* Image Upload */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Images</h2>
                <ImageUpload
                  onImagesChange={setImages}
                  maxImages={10}
                />
              </div>

              {/* Prompt Input */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <PromptInput
                  imageCount={images.length}
                  onPromptsChange={setPrompts}
                />
              </div>

              {/* Generation Settings */}
              <GenerationSettings
                model={model}
                onModelChange={setModel}
                length={length}
                onLengthChange={setLength}
                strength={strength}
                onStrengthChange={setStrength}
                negativePrompt={negativePrompt}
                onNegativePromptChange={setNegativePrompt}
                mode={mode}
                onModeChange={setMode}
              />
            </div>

            {/* Right Column - Progress */}
            <div className="space-y-8">
              {/* Generate Button */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="text-center space-y-4">
                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <p className="text-red-700 text-sm">{error}</p>
                    </div>
                  )}
                  
                  <button
                    onClick={handleGenerate}
                    disabled={!canGenerate}
                    className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all ${
                      canGenerate
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {isGenerating ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Generating Videos...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2">
                        <Play className="w-5 h-5" />
                        <span>Generate Videos</span>
                      </div>
                    )}
                  </button>

                  {images.length > 0 && prompts.length > 0 && (
                    <div className="text-sm text-gray-600">
                      <p>Ready to generate <span className="font-medium">{images.length}</span> videos</p>
                      <p>Estimated cost: <span className="font-medium">
                        {model === 'kling-21' ? (length === 5 ? 5 : 7) : (length === 5 ? 6 : 8)} credits per video
                      </span></p>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress Tracker */}
              {tasks.length > 0 && (
                <ProgressTracker
                  tasks={tasks}
                  onDownload={handleDownload}
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
