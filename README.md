# Kinetic Canvas - AI Video Generation Platform

Transform your images into stunning videos using AI-powered batch processing with Pollo AI. Perfect for content creators, marketers, and artists who need to generate multiple videos efficiently.

## 🚀 Features

- **Batch Processing**: Generate multiple videos simultaneously from your image collection
- **AI-Powered**: Advanced Kling AI models for director-level cinematic results
- **Real-time Progress**: Track your video generation progress with live updates
- **Flexible Settings**: Customize video length, strength, and generation modes
- **Webhook Integration**: Asynchronous processing with secure webhook handling
- **Credit Management**: Real-time credit balance tracking and cost estimation

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **AI Integration**: Pollo AI API (Kling 2.1 & 2.5 Turbo)
- **Styling**: Tailwind CSS with custom animations
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Pollo AI API key
- Pollo AI webhook secret

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/alonVfx/-Kinetic-Canvas.git
cd -Kinetic-Canvas
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Copy the example environment file and configure your API keys:

```bash
cp env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Pollo AI API Configuration
POLLO_AI_API_KEY=your_pollo_ai_api_key_here
POLLO_AI_WEBHOOK_SECRET=your_webhook_secret_here
POLLO_AI_BASE_URL=https://pollo.ai

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Configuration

### Pollo AI Setup

1. **Get API Key**: Sign up at [Pollo AI](https://pollo.ai) and obtain your API key
2. **Webhook Secret**: Generate a webhook secret from the Pollo AI dashboard
3. **Configure Webhook**: Set your webhook URL to `https://yourdomain.com/api/webhook/pollo`

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `POLLO_AI_API_KEY` | Your Pollo AI API key | Yes |
| `POLLO_AI_WEBHOOK_SECRET` | Webhook secret for signature verification | Yes |
| `POLLO_AI_BASE_URL` | Pollo AI API base URL | No (defaults to https://pollo.ai) |
| `NEXTAUTH_URL` | Your application URL | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth.js | Yes |

## 📖 Usage

### 1. Upload Images
- Drag and drop or click to upload multiple images
- Supports PNG, JPG, GIF formats
- Maximum 10 images per batch

### 2. Add Prompts
- Provide descriptive prompts for each image
- Use specific camera movements and style descriptions
- Keep prompts under 1500 characters

### 3. Configure Settings
- Choose between Kling 2.1 and 2.5 Turbo models
- Set video length (5 or 10 seconds)
- Adjust prompt strength and generation mode
- Add negative prompts to avoid unwanted elements

### 4. Generate Videos
- Click "Generate Videos" to start batch processing
- Monitor progress in real-time
- Download completed videos individually

## 🏗️ Architecture

### API Routes

- `/api/credits` - Get credit balance
- `/api/generate` - Start video generation
- `/api/webhook/pollo` - Handle webhook callbacks
- `/api/status` - Get task status updates

### Components

- `ImageUpload` - Drag & drop image upload with preview
- `PromptInput` - Dynamic prompt input for each image
- `GenerationSettings` - Model and parameter configuration
- `ProgressTracker` - Real-time progress monitoring

### Key Features

- **Asynchronous Processing**: Videos are generated asynchronously with webhook callbacks
- **Secure Webhooks**: HMAC-SHA256 signature verification
- **Credit Management**: Real-time balance checking and cost estimation
- **Error Handling**: Comprehensive error handling and user feedback
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

## 🔒 Security

- Webhook signature verification using HMAC-SHA256
- Environment variable protection for API keys
- Input validation and sanitization
- Rate limiting and error handling

## 📊 Pollo AI Models

### Kling 2.1
- **Use Case**: Standard video generation
- **Credits**: 5 (5s) / 7 (10s)
- **Features**: Good quality and speed balance

### Kling 2.5 Turbo
- **Use Case**: Director-level cinematics
- **Credits**: 6 (5s) / 8 (10s)
- **Features**: Strong emotional expression, improved motion

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Pollo AI](https://pollo.ai) for providing the AI video generation API
- [Next.js](https://nextjs.org) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
- [Lucide](https://lucide.dev) for the beautiful icons

## 📞 Support

For support, email support@kineticcanvas.com or create an issue in the GitHub repository.

---

**Made with ❤️ by Alon VFX**