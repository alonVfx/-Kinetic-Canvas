@echo off
echo 🔥 Firebase Setup for Kinetic Canvas
echo.
echo This script will help you configure Firebase for your project.
echo Make sure you have:
echo 1. Created a Firebase project at https://console.firebase.google.com
echo 2. Enabled Firestore Database
echo 3. Generated a service account key
echo.

set /p projectId="Enter your Firebase Project ID: "
set /p apiKey="Enter your Firebase API Key: "
set /p authDomain="Enter your Firebase Auth Domain (or press Enter for default): "
if "%authDomain%"=="" set authDomain=%projectId%.firebaseapp.com
set /p storageBucket="Enter your Storage Bucket (or press Enter for default): "
if "%storageBucket%"=="" set storageBucket=%projectId%.appspot.com
set /p messagingSenderId="Enter your Messaging Sender ID: "
set /p appId="Enter your Firebase App ID: "

echo.
echo 📝 Creating .env.local file...

(
echo # Pollo AI API Configuration
echo POLLO_AI_API_KEY=your_pollo_ai_api_key_here
echo POLLO_AI_WEBHOOK_SECRET=your_webhook_secret_here
echo POLLO_AI_BASE_URL=https://pollo.ai
echo.
echo # Next.js Configuration
echo NEXTAUTH_URL=http://localhost:3000
echo NEXTAUTH_SECRET=your_nextauth_secret_here
echo.
echo # Firebase Configuration ^(Client-side^)
echo NEXT_PUBLIC_FIREBASE_API_KEY=%apiKey%
echo NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=%authDomain%
echo NEXT_PUBLIC_FIREBASE_PROJECT_ID=%projectId%
echo NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=%storageBucket%
echo NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=%messagingSenderId%
echo NEXT_PUBLIC_FIREBASE_APP_ID=%appId%
echo.
echo # Firebase Configuration ^(Server-side Admin^)
echo FIREBASE_PROJECT_ID=%projectId%
echo FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour_private_key_here\n-----END PRIVATE KEY-----\n"
echo FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@%projectId%.iam.gserviceaccount.com
echo.
echo # Application Configuration
echo NODE_ENV=development
) > .env.local

echo ✅ .env.local file created successfully!
echo.
echo 🔧 Next steps:
echo 1. Download your Firebase service account key from:
echo    https://console.firebase.google.com/project/%projectId%/settings/serviceaccounts/adminsdk
echo 2. Update FIREBASE_PRIVATE_KEY and FIREBASE_CLIENT_EMAIL in .env.local
echo 3. Add your Pollo AI API key and webhook secret to .env.local
echo 4. Run: npm install
echo 5. Run: npm run dev
echo.
echo 📚 Firebase Security Rules:
echo Your Firestore rules have been configured in firestore.rules
echo Deploy them with: firebase deploy --only firestore:rules
echo.
echo 🎉 Setup complete! Your Kinetic Canvas app is ready to use Firebase.
pause
