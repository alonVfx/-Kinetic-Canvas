import { adminDb } from './firebase-admin';
import { collection, addDoc, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import { db } from './firebase';

export interface VideoGenerationSession {
  id?: string;
  userId?: string;
  images: string[];
  prompts: string[];
  model: 'kling-21' | 'kling-25-turbo';
  length: 5 | 10;
  strength: number;
  negativePrompt: string;
  mode: string;
  tasks: Array<{
    taskId: string;
    status: 'waiting' | 'processing' | 'succeed' | 'failed';
    imageUrl: string;
    prompt: string;
    index: number;
  }>;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: Date;
  updatedAt: Date;
  totalCreditsUsed?: number;
}

export class FirebaseService {
  // Create a new video generation session
  static async createSession(sessionData: Omit<VideoGenerationSession, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const sessionRef = await adminDb.collection('sessions').add({
        ...sessionData,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      return sessionRef.id;
    } catch (error) {
      console.error('Error creating session:', error);
      throw new Error('Failed to create session');
    }
  }

  // Update session status
  static async updateSession(sessionId: string, updates: Partial<VideoGenerationSession>): Promise<void> {
    try {
      await adminDb.collection('sessions').doc(sessionId).update({
        ...updates,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating session:', error);
      throw new Error('Failed to update session');
    }
  }

  // Get session by ID
  static async getSession(sessionId: string): Promise<VideoGenerationSession | null> {
    try {
      const sessionDoc = await adminDb.collection('sessions').doc(sessionId).get();
      if (!sessionDoc.exists) {
        return null;
      }
      return { id: sessionDoc.id, ...sessionDoc.data() } as VideoGenerationSession;
    } catch (error) {
      console.error('Error getting session:', error);
      throw new Error('Failed to get session');
    }
  }

  // Get user sessions
  static async getUserSessions(userId: string, limitCount: number = 10): Promise<VideoGenerationSession[]> {
    try {
      const sessionsQuery = query(
        collection(db, 'sessions'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
        limit(limitCount)
      );
      
      const querySnapshot = await getDocs(sessionsQuery);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as VideoGenerationSession[];
    } catch (error) {
      console.error('Error getting user sessions:', error);
      throw new Error('Failed to get user sessions');
    }
  }

  // Save task to Firestore
  static async saveTask(taskData: {
    taskId: string;
    sessionId?: string;
    userId?: string;
    imageUrl: string;
    prompt: string;
    index: number;
    model: string;
    length: number;
    status: 'waiting' | 'processing' | 'succeed' | 'failed';
  }): Promise<void> {
    try {
      await adminDb.collection('tasks').doc(taskData.taskId).set({
        ...taskData,
        createdAt: new Date(),
        updatedAt: new Date(),
      }, { merge: true });
    } catch (error) {
      console.error('Error saving task:', error);
      throw new Error('Failed to save task');
    }
  }

  // Get task by ID
  static async getTask(taskId: string): Promise<any> {
    try {
      const taskDoc = await adminDb.collection('tasks').doc(taskId).get();
      if (!taskDoc.exists) {
        return null;
      }
      return { id: taskDoc.id, ...taskDoc.data() };
    } catch (error) {
      console.error('Error getting task:', error);
      throw new Error('Failed to get task');
    }
  }

  // Get tasks by session ID
  static async getSessionTasks(sessionId: string): Promise<any[]> {
    try {
      const tasksQuery = query(
        collection(db, 'tasks'),
        where('sessionId', '==', sessionId),
        orderBy('index', 'asc')
      );
      
      const querySnapshot = await getDocs(tasksQuery);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error getting session tasks:', error);
      throw new Error('Failed to get session tasks');
    }
  }

  // Update task status
  static async updateTaskStatus(taskId: string, status: string, result?: any, error?: string): Promise<void> {
    try {
      const updateData: any = {
        status,
        updatedAt: new Date(),
      };

      if (result) {
        updateData.result = result;
      }

      if (error) {
        updateData.error = error;
      }

      await adminDb.collection('tasks').doc(taskId).update(updateData);
    } catch (error) {
      console.error('Error updating task status:', error);
      throw new Error('Failed to update task status');
    }
  }

  // Get user's credit usage statistics
  static async getUserCreditStats(userId: string): Promise<{
    totalSessions: number;
    totalVideos: number;
    totalCreditsUsed: number;
  }> {
    try {
      const sessionsQuery = query(
        collection(db, 'sessions'),
        where('userId', '==', userId)
      );
      
      const sessionsSnapshot = await getDocs(sessionsQuery);
      let totalCreditsUsed = 0;
      let totalVideos = 0;

      sessionsSnapshot.docs.forEach(doc => {
        const session = doc.data();
        totalCreditsUsed += session.totalCreditsUsed || 0;
        totalVideos += session.tasks?.length || 0;
      });

      return {
        totalSessions: sessionsSnapshot.docs.length,
        totalVideos,
        totalCreditsUsed,
      };
    } catch (error) {
      console.error('Error getting user credit stats:', error);
      throw new Error('Failed to get user credit stats');
    }
  }
}
