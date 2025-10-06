import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhookSignature } from '@/lib/pollo-ai';
import { adminDb } from '@/lib/firebase-admin';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-webhook-signature');
    const webhookId = request.headers.get('x-webhook-id');
    const timestamp = request.headers.get('x-webhook-timestamp');

    if (!signature || !webhookId || !timestamp) {
      console.error('Missing webhook headers');
      return NextResponse.json(
        { error: 'Missing required headers' },
        { status: 400 }
      );
    }

    const webhookSecret = process.env.POLLO_AI_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('Webhook secret not configured');
      return NextResponse.json(
        { error: 'Webhook secret not configured' },
        { status: 500 }
      );
    }

    // Verify webhook signature
    const isValid = verifyWebhookSignature(
      body,
      signature,
      webhookSecret,
      webhookId,
      timestamp
    );

    if (!isValid) {
      console.error('Invalid webhook signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    const payload = JSON.parse(body);
    const { taskId, status } = payload;

    console.log(`Webhook received for task ${taskId} with status: ${status}`);

    // Update task status in Firestore
    const taskRef = adminDb.collection('tasks').doc(taskId);
    const existingTask = await taskRef.get();
    
    const updatedTask = {
      taskId,
      status,
      updatedAt: new Date().toISOString(),
      ...(existingTask.exists ? existingTask.data() : {}),
    };

    if (status === 'succeed') {
      // Fetch the completed video details
      try {
        const apiKey = process.env.POLLO_AI_API_KEY;
        const baseUrl = process.env.POLLO_AI_BASE_URL || 'https://pollo.ai';
        
        const response = await fetch(`${baseUrl}/generation/status/${taskId}`, {
          headers: {
            'x-api-key': apiKey || '',
          },
        });

        if (response.ok) {
          const taskDetails = await response.json();
          updatedTask.result = {
            videoUrl: taskDetails.result?.videoUrl,
            thumbnailUrl: taskDetails.result?.thumbnailUrl,
          };
        }
      } catch (error) {
        console.error('Error fetching task details:', error);
      }
    } else if (status === 'failed') {
      updatedTask.error = payload.error || 'Generation failed';
    }

    await taskRef.set(updatedTask, { merge: true });

    // In a real application, you would:
    // 1. Update the database
    // 2. Send notifications to users
    // 3. Trigger any post-processing workflows

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Webhook processing error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

// GET endpoint to retrieve task status (for polling)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const taskId = searchParams.get('taskId');

  if (!taskId) {
    return NextResponse.json(
      { error: 'Task ID is required' },
      { status: 400 }
    );
  }

  try {
    const taskRef = adminDb.collection('tasks').doc(taskId);
    const taskDoc = await taskRef.get();
    
    if (!taskDoc.exists) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(taskDoc.data());
  } catch (error) {
    console.error('Error fetching task:', error);
    return NextResponse.json(
      { error: 'Failed to fetch task' },
      { status: 500 }
    );
  }
}
