import axios from 'axios';

export interface PolloAIConfig {
  apiKey: string;
  baseUrl: string;
  webhookSecret: string;
}

export interface GenerationRequest {
  image?: string;
  prompt: string;
  negativePrompt?: string;
  strength?: number;
  length?: 5 | 10;
  mode?: string;
  webhookUrl: string;
}

export interface GenerationResponse {
  taskId: string;
  status: 'waiting' | 'processing' | 'succeed' | 'failed';
  message?: string;
}

export interface CreditBalance {
  availableCredits: number;
  totalCredits: number;
}

export interface TaskStatus {
  taskId: string;
  status: 'waiting' | 'processing' | 'succeed' | 'failed';
  result?: {
    videoUrl?: string;
    thumbnailUrl?: string;
  };
  error?: string;
}

export class PolloAIClient {
  private config: PolloAIConfig;

  constructor(config: PolloAIConfig) {
    this.config = config;
  }

  private getHeaders() {
    return {
      'x-api-key': this.config.apiKey,
      'Content-Type': 'application/json',
    };
  }

  async getCreditBalance(): Promise<CreditBalance> {
    try {
      const response = await axios.get(`${this.config.baseUrl}/credit/balance`, {
        headers: this.getHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching credit balance:', error);
      throw new Error('Failed to fetch credit balance');
    }
  }

  async generateVideoKling21(request: GenerationRequest): Promise<GenerationResponse> {
    try {
      const response = await axios.post(
        `${this.config.baseUrl}/generation/kling-ai/kling-v2-1`,
        {
          input: {
            image: request.image,
            prompt: request.prompt,
            negativePrompt: request.negativePrompt,
            strength: request.strength || 50,
            length: request.length || 5,
            mode: request.mode || 'std',
          },
          webhookUrl: request.webhookUrl,
        },
        {
          headers: this.getHeaders(),
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error generating video with Kling 2.1:', error);
      throw new Error('Failed to generate video');
    }
  }

  async generateVideoKling25Turbo(request: GenerationRequest): Promise<GenerationResponse> {
    try {
      const response = await axios.post(
        `${this.config.baseUrl}/generation/kling-ai/kling-v2-5-turbo`,
        {
          input: {
            image: request.image,
            prompt: request.prompt,
            negativePrompt: request.negativePrompt,
            strength: request.strength || 50,
            length: request.length || 5,
          },
          webhookUrl: request.webhookUrl,
        },
        {
          headers: this.getHeaders(),
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error generating video with Kling 2.5 Turbo:', error);
      throw new Error('Failed to generate video');
    }
  }

  async getTaskStatus(taskId: string): Promise<TaskStatus> {
    try {
      const response = await axios.get(
        `${this.config.baseUrl}/generation/status/${taskId}`,
        {
          headers: this.getHeaders(),
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching task status:', error);
      throw new Error('Failed to fetch task status');
    }
  }

  calculateCredits(model: 'kling-21' | 'kling-25-turbo', length: 5 | 10): number {
    // Based on Pollo AI pricing table
    const pricing = {
      'kling-21': { 5: 5, 10: 7 },
      'kling-25-turbo': { 5: 6, 10: 8 },
    };
    return pricing[model][length];
  }
}

// Utility function to create webhook signature
export function createWebhookSignature(
  payload: string,
  secret: string,
  webhookId: string,
  timestamp: string
): string {
  const crypto = require('crypto');
  const message = `${webhookId}.${timestamp}.${payload}`;
  return crypto
    .createHmac('sha256', secret)
    .update(message)
    .digest('base64');
}

// Utility function to verify webhook signature
export function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string,
  webhookId: string,
  timestamp: string
): boolean {
  const expectedSignature = createWebhookSignature(payload, secret, webhookId, timestamp);
  return crypto.timingSafeEqual(
    Buffer.from(signature, 'base64'),
    Buffer.from(expectedSignature, 'base64')
  );
}
