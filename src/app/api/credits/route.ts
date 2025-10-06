import { NextRequest, NextResponse } from 'next/server';
import { PolloAIClient } from '@/lib/pollo-ai';

export async function GET(request: NextRequest) {
  try {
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

    const balance = await client.getCreditBalance();
    
    return NextResponse.json(balance);
  } catch (error) {
    console.error('Error fetching credits:', error);
    return NextResponse.json(
      { error: 'Failed to fetch credit balance' },
      { status: 500 }
    );
  }
}
