import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase-admin';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const taskIds = searchParams.get('taskIds');

  if (!taskIds) {
    return NextResponse.json(
      { error: 'Task IDs are required' },
      { status: 400 }
    );
  }

  try {
    const taskIdArray = taskIds.split(',');
    const tasks = [];

    for (const taskId of taskIdArray) {
      const taskRef = adminDb.collection('tasks').doc(taskId);
      const taskDoc = await taskRef.get();
      
      if (taskDoc.exists) {
        tasks.push(taskDoc.data());
      }
    }

    return NextResponse.json({ tasks });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tasks' },
      { status: 500 }
    );
  }
}
