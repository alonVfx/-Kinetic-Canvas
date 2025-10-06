#!/usr/bin/env node

/**
 * Firebase Setup Script for Kinetic Canvas
 * 
 * This script helps you set up Firebase for the Kinetic Canvas project.
 * Run this script after creating your Firebase project.
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setupFirebase() {
  console.log('🔥 Firebase Setup for Kinetic Canvas\n');
  
  console.log('This script will help you configure Firebase for your project.');
  console.log('Make sure you have:');
  console.log('1. Created a Firebase project at https://console.firebase.google.com');
  console.log('2. Enabled Firestore Database');
  console.log('3. Generated a service account key\n');

  const projectId = await question('Enter your Firebase Project ID: ');
  const apiKey = await question('Enter your Firebase API Key: ');
  const authDomain = await question('Enter your Firebase Auth Domain (or press Enter for default): ') || `${projectId}.firebaseapp.com`;
  const storageBucket = await question('Enter your Storage Bucket (or press Enter for default): ') || `${projectId}.appspot.com`;
  const messagingSenderId = await question('Enter your Messaging Sender ID: ');
  const appId = await question('Enter your Firebase App ID: ');

  console.log('\n📝 Creating .env.local file...');

  const envContent = `# Pollo AI API Configuration
POLLO_AI_API_KEY=your_pollo_ai_api_key_here
POLLO_AI_WEBHOOK_SECRET=your_webhook_secret_here
POLLO_AI_BASE_URL=https://pollo.ai

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here

# Firebase Configuration (Client-side)
NEXT_PUBLIC_FIREBASE_API_KEY=${apiKey}
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=${authDomain}
NEXT_PUBLIC_FIREBASE_PROJECT_ID=${projectId}
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=${storageBucket}
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=${messagingSenderId}
NEXT_PUBLIC_FIREBASE_APP_ID=${appId}

# Firebase Configuration (Server-side Admin)
FIREBASE_PROJECT_ID=${projectId}
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\nyour_private_key_here\\n-----END PRIVATE KEY-----\\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@${projectId}.iam.gserviceaccount.com

# Application Configuration
NODE_ENV=development
`;

  fs.writeFileSync('.env.local', envContent);
  console.log('✅ .env.local file created successfully!');

  console.log('\n🔧 Next steps:');
  console.log('1. Download your Firebase service account key from:');
  console.log('   https://console.firebase.google.com/project/' + projectId + '/settings/serviceaccounts/adminsdk');
  console.log('2. Update FIREBASE_PRIVATE_KEY and FIREBASE_CLIENT_EMAIL in .env.local');
  console.log('3. Add your Pollo AI API key and webhook secret to .env.local');
  console.log('4. Run: npm install');
  console.log('5. Run: npm run dev');

  console.log('\n📚 Firebase Security Rules:');
  console.log('Your Firestore rules have been configured in firestore.rules');
  console.log('Deploy them with: firebase deploy --only firestore:rules');

  console.log('\n🎉 Setup complete! Your Kinetic Canvas app is ready to use Firebase.');
  
  rl.close();
}

setupFirebase().catch(console.error);
