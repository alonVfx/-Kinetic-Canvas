# Firebase Studio

This is a NextJS starter project created in Firebase Studio. You can use natural language to chat with an AI assistant and build your application.

## Getting Started

To get started, take a look at the main page file located at `src/app/page.tsx`. You can ask the AI assistant to make changes to this file or any other file in your project.

## Development Workflow

This guide will walk you through setting up a professional development workflow using Git for version control and Cursor for AI-powered code editing.

### 1. Version Control with Git & GitHub

Storing your code in a Git repository is essential for tracking changes and collaborating with others. GitHub is a popular platform for hosting Git repositories.

**Step 1: Initialize a Local Git Repository**

First, you need to initialize Git within your project directory. This is done for you in Firebase Studio.

**Step 2: Create a Repository on GitHub**

1.  Go to [GitHub](https://github.com) and log in to your account.
2.  Click the **+** icon in the top-right corner and select **"New repository"**.
3.  Give your repository a name (e.g., `kinetic-canvas-app`).
4.  Choose whether to make it public or private.
5.  **Important**: Do **not** initialize the new repository with a README, .gitignore, or license file, as your project already contains these.
6.  Click **"Create repository"**.

**Step 3: Connect Your Project to the GitHub Repository**

On your new repository's page on GitHub, you'll see a section titled **"...or push an existing repository from the command line"**. Copy the commands provided. They will look something like this:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git branch -M main
git push -u origin main
```

Execute these commands in the terminal within your Firebase Studio environment. This will link your local project to the remote repository on GitHub and push your current code to it.

### 2. Editing with Cursor (AI-Powered Code Editor)

Cursor is a code editor built from the ground up for AI-powered development. It's a fork of VS Code with deep integration for features like code generation, editing, and debugging with AI.

**Step 1: Download and Install Cursor**

Go to the [Cursor website](https://cursor.sh/) and download the application for your operating system.

**Step 2: Open Your Project in Cursor**

Since your code is now hosted on GitHub, you can easily clone it to your local machine and open it with Cursor.

1.  Open Cursor.
2.  Go to **File > Clone Repository...** (or use the integrated source control panel).
3.  Paste the URL of your GitHub repository (e.g., `https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git`).
4.  Choose a local folder where you want to save the project.
5.  Once cloned, open the project folder in Cursor.

You can now edit your code locally using Cursor's powerful AI features. When you're ready to save your changes to the cloud, commit and push them to your GitHub repository.

### 3. Working Online & Deployment

Your Firebase Studio environment provides a live, "online" development server. Changes you make by instructing the AI are reflected in real-time.

-   **Cloud-based Editing**: Continue to use the Firebase Studio chat interface for rapid, AI-driven changes.
-   **Local Editing**: Use Cursor on your local machine for more complex tasks or when you prefer a traditional IDE experience.
-   **Synchronization**: Use `git push` to send your local changes from Cursor to GitHub, and `git pull` to get the latest changes made in Firebase Studio onto your local machine.
-   **Deployment**: This project is configured for continuous deployment with Firebase App Hosting. When you push changes to your `main` branch on GitHub, they will be automatically deployed.


System Design Document – Integrating Pollo AI API in a Firebase Studio Project
Introduction

This document summarizes the key information from the Pollo AI API documentation and proposes a design for building a stable video‑generation system. The goal is to integrate Pollo’s advanced AI models into a NextJS application created in Firebase Studio while following best practices for version control, security and scalability. Where helpful, citations to the source documentation are provided using the notation .

Overview of Pollo AI API

Pollo AI provides an API platform that gives developers access to many state‑of‑the‑art image and video generation models—including Kling AI (v1.0 through v2.5 Turbo), Runway, Hailuo AI, Vidu AI, Luma AI, Pika AI, PixVerse AI, Wanx AI, Seaweed, Veo 2 and Hunyuan. The platform aims to deliver high‑quality and scalable AI capabilities at lower cost compared with competitors such as Fal.ai and Replicate. Its comprehensive model support and budget‑friendly pricing make it a versatile choice for startups and high‑volume users alike. Credits are used to pay for generation calls; packages start at $80 for 1 000 credits ($0.08 per credit) and decrease to $0.06 per credit for bulk purchases.

API Endpoints
Generation APIs (Kling 2.1 and 2.5 Turbo)

Two example endpoints are provided for Kling AI models. Each request uses HTTP POST with JSON payload and requires an x-api-key header containing your API key.

Kling 2.1 (/generation/kling-ai/kling-v2-1) – generates a video from text or an initial image. The request body has an input object containing the following fields:

Field	Type	Description / Constraints	Defaults
image	string	URL of a starting image. Only remote URLs are accepted; base64 is not allowed and the image aspect ratio must be between 1:4 and 4:1.	–
prompt	string	Description of the desired video; up to 1 500 characters.	–
negativePrompt	string	Things to avoid in the generation; up to 1 500 characters.	–
strength	number	Controls how strongly the prompt influences the output; valid range 0–100.	 50
length	enum	Output length in seconds. Allowed values are 5 or 10.	 5
mode	string	Generation mode; e.g. "std" for standard output.	"std"

The request also includes a webhookUrl field pointing to your server’s callback endpoint. The API returns a JSON response with a taskId and a status that is initially set to waiting. Possible statuses are waiting, processing, succeed and failed.

Kling 2.5 Turbo (/generation/kling-ai/kling-v2-5-turbo) – similar to the Kling 2.1 endpoint but designed for director‑level cinematics with strong emotional expression and improved motion. Its input lacks the mode field; the supported fields are image, prompt, negativePrompt, strength and length. Response structure and statuses mirror the Kling 2.1 API.

Credits Endpoint

To monitor your remaining credits, call GET /credit/balance with your API key. The response returns availableCredits and totalCredits. Checking your balance before each generation request helps avoid failures due to insufficient credits.

Pricing and Per‑Generation Costs

Pollo’s pricing page lists packages of prepaid credits along with per‑credit cost. Beyond package pricing, there is a table showing how many credits are consumed by different models and durations. For example, generating a 5‑second video with Kling 2.5 Turbo costs 6 credits (≈$0.35), while a 10‑second Kling 2.1 standard generation costs 7 credits (≈$0.42). The system should compute credit usage from this table to estimate cost before submitting a request.

Webhook Integration

Pollo AI uses asynchronous processing—video generation begins when you post a request and finishes later. To receive completion notifications, you must supply a webhookUrl and implement a secure endpoint.

Obtain a secret key: on the Pollo AI Webhook page, generate a new secret and keep it safe.

Configure the webhook: include your webhookUrl in generation requests. When the task completes, Pollo AI will POST a message to this URL. The body contains taskId and status (succeed or failed). You can fetch the resulting video using the taskId if needed.

Verify signatures: each webhook request includes three headers—X‑Webhook‑Id, X‑Webhook‑Timestamp and X‑Webhook‑Signature. Concatenate these values with the request body, separated by dots, and compute an HMAC‑SHA‑256 signature using your base64‑encoded secret. Compare your computed signature to the provided X‑Webhook‑Signature in constant time. If they match, process the event; otherwise reject it.

Retries: if your endpoint returns a failure, Pollo AI will retry the webhook up to 10 times with increasing intervals.

Pollo’s documentation includes example implementations in Node.js and Python. Refer to these when building your handler.

Pollo MCP Server

The Model Context Protocol (MCP) server exposes Pollo AI’s generation capabilities via a local server that integrates with MCP‑compatible clients (such as the Cursor IDE). Key points:

Installation: run npm install -g pollo-mcp.

Configuration: define an entry in your MCP settings with the command npx and arguments ["-y","mcp-server-pollo"]. Set environment variables: POLLO_AI_BASE_URL (default https://pollo.ai), POLLO_AI_API_KEY (your API key), POLLO_AI_HOME_DIR (directory to store downloaded videos), POLLO_AI_VIDEO_MODEL_IMG and POLLO_AI_VIDEO_MODEL_TEXT to choose default models.

Tools: the MCP server exposes text2video and img2video actions that accept a model object (with modelBrand and modelAlias) and either a prompt or image path/url. After submission, you can use getTaskStatus with the returned taskId to poll for completion and download the video.

Using the MCP server is optional but helpful when integrating with development tools like Cursor.

System Architecture and Implementation Plan

To build a robust application that leverages Pollo AI’s capabilities within a NextJS/Firebase Studio project, follow these guidelines:

Project setup:

Use Firebase Studio’s starter project as your base and manage code with Git. Initialize a Git repository (already done in the template) and push it to a GitHub repository. Use branches for new features and create pull requests for code reviews.

Install and configure Cursor as your code editor. Clone the GitHub repo locally in Cursor for AI‑assisted editing, and sync changes with git push/pull.

API key management:

Store the Pollo AI API key securely as a server‑side environment variable (e.g. in .env.local). Never commit keys to source control.

In the MCP server (if used), configure environment variables as described earlier.

Backend service:

Implement server‑side API routes (e.g. NextJS API routes) that call the Pollo AI generation endpoints. Validate user inputs (prompt length, image URL and aspect ratio limits, strength range etc.) before forwarding them to Pollo AI.

Include a webhookUrl pointing to your own callback endpoint. Record the returned taskId and initial status in a database (e.g. Firestore).

Before each generation call, use GET /credit/balance to ensure sufficient credits. Display cost estimates using the credits‑per‑generation table.

Webhook handler:

Implement an API route (e.g. /api/pollo/webhook) that receives webhook POSTs. Retrieve the X‑Webhook‑Id, X‑Webhook‑Timestamp and X‑Webhook‑Signature headers and verify the signature using your secret.

On successful verification, parse the JSON body to extract taskId and status. Update the corresponding record in your database, trigger notifications to the user, and if status == "succeed", download the video (the Pollo API returns a URL in the final task details—check model‑specific documentation for retrieval).

Respond quickly with a 200 status to avoid retries; handle errors gracefully and log failures.

Front‑end components:

Create UI forms that let users submit prompts and optional image URLs. Provide sliders or inputs for strength, length (5 or 10 seconds) and, for Kling 2.1, mode.

Show generation progress by polling task status or listening for updates from your database when the webhook handler updates it. Display the completed video once available.

Provide credit balance and cost estimates to users before submission.

Error handling and reliability:

Validate all inputs on both client and server sides. Reject invalid aspect ratios or unsupported formats early.

Implement retry logic for network failures when calling Pollo’s API. Use exponential backoff and log errors for debugging.

Ensure that webhook secret keys are rotated periodically and stored securely. Use constant‑time comparison when verifying signatures to avoid timing attacks.

Optional MCP integration:

If you prefer to work through the MCP server, configure it as described and interact with text2video and img2video operations. This can simplify tasks within Cursor and may provide automatic downloading of results.

Conclusion

Pollo AI’s API offers a feature‑rich and cost‑effective platform for AI‑generated video content. By carefully handling asynchronous tasks, validating inputs, monitoring credit usage, securing webhooks and adhering to proper development workflows (Git + Cursor), developers can build a stable and scalable system on top of Firebase Studio. This document collates key details from the official documentation and provides a roadmap for integration, helping to ensure your application is robust, secure and ready for production.


