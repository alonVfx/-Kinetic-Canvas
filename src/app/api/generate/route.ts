import { NextRequest, NextResponse } from 'next/server';
import { PolloAIClient } from '@/lib/pollo-ai';
import { FirebaseService } from '@/lib/firebase-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      images, 
      prompts, 
      model = 'kling-25-turbo',
      length = 5,
      strength = 50,
      negativePrompt = '',
      mode = 'std'
    } = body;

    if (!images || !Array.isArray(images) || images.length === 0) {
      return NextResponse.json(
        { error: 'Images array is required' },
        { status: 400 }
      );
    }

    if (!prompts || !Array.isArray(prompts) || prompts.length === 0) {
      return NextResponse.json(
        { error: 'Prompts array is required' },
        { status: 400 }
      );
    }

    if (images.length !== prompts.length) {
      return NextResponse.json(
        { error: 'Images and prompts arrays must have the same length' },
        { status: 400 }
      );
    }

    const apiKey = process.env.POLLO_AI_API_KEY;
    const baseUrl = process.env.POLLO_AI_BASE_URL || 'https://pollo.ai';
    const webhookSecret = process.env.POLLO_AI_WEBHOOK_SECRET || '';

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Pollo AI API key not configured' },
        { status: 500 }
      );
    }

    const client = new PolloAIClient({
      apiKey,
      baseUrl,
      webhookSecret,
    });

    // Check credit balance before processing
    const balance = await client.getCreditBalance();
    const creditsPerVideo = client.calculateCredits(model as 'kling-21' | 'kling-25-turbo', length);
    const totalCreditsNeeded = creditsPerVideo * images.length;

    if (balance.availableCredits < totalCreditsNeeded) {
      return NextResponse.json(
        { 
          error: 'Insufficient credits',
          availableCredits: balance.availableCredits,
          requiredCredits: totalCreditsNeeded
        },
        { status: 402 }
      );
    }

    // Generate webhook URL
    const baseUrl_app = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const webhookUrl = `${baseUrl_app}/api/webhook/pollo`;

    // Create a session in Firebase
    const sessionId = await FirebaseService.createSession({
      userId: 'anonymous', // In a real app, get from auth
      images,
      prompts,
      model,
      length,
      strength,
      negativePrompt,
      mode,
      tasks: [],
      status: 'pending',
      totalCreditsUsed: totalCreditsNeeded,
    });

    // Process each image
    const tasks = [];
    for (let i = 0; i < images.length; i++) {
      const imageUrl = images[i];
      const prompt = prompts[i];

      const generationRequest = {
        image: imageUrl,
        prompt,
        negativePrompt,
        strength,
        length,
        mode: model === 'kling-21' ? mode : undefined,
        webhookUrl,
      };

      let response;
      if (model === 'kling-21') {
        response = await client.generateVideoKling21(generationRequest);
      } else {
        response = await client.generateVideoKling25Turbo(generationRequest);
      }

      const taskData = {
        taskId: response.taskId,
        status: response.status,
        imageUrl,
        prompt,
        index: i,
      };

      // Save task to Firebase
      await FirebaseService.saveTask({
        ...taskData,
        sessionId,
        userId: 'anonymous',
        model,
        length,
      });

      tasks.push(taskData);
    }

    // Update session with tasks
    await FirebaseService.updateSession(sessionId, {
      tasks,
      status: 'processing',
    });

    return NextResponse.json({
      success: true,
      sessionId,
      tasks,
      totalCreditsNeeded,
      availableCredits: balance.availableCredits,
    });

  } catch (error) {
    console.error('Error generating videos:', error);
    return NextResponse.json(
      { error: 'Failed to generate videos' },
      { status: 500 }
    );
  }
}
