
# StyleSculpt AI - Virtual Try-On Application

Welcome to the StyleSculpt AI project! This is a groundbreaking AI-powered application that redefines personal fashion discovery using the Google Gemini API.

## Project Overview

This application allows users to:
- **Virtually Try-On Clothes**: Upload a photo, select a product from a dynamic feed, and see a photorealistic image of themselves wearing it.
- **Harmonize Their Wardrobe**: Upload images of their existing clothes to get AI-powered outfit suggestions and identify key missing pieces.
- **Get Style Advice**: Chat with an AI fashion expert to get answers to any style question.

## Prerequisites

Before you begin, ensure you have the following installed:
1.  **VS Code**: A modern code editor. You can download it from [here](https://code.visualstudio.com/).
2.  **VS Code Live Server Extension**: This will help you run the application locally with a single click. Install it from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer).
3.  **A Google Gemini API Key**: You need an API key to power the AI features. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

## Setup & Running the Application

Follow these steps to get the project running on your computer.

### Step 1: Download the Code

Create a main folder named `stylesculpt` on your computer. Inside it, create the file structure exactly as listed below and place the content of each file you have inside it.

```
/stylesculpt
├── components/
│   ├── Header.tsx
│   ├── IconComponents.tsx
│   ├── Loader.tsx
│   ├── StyleAdvisor.tsx
│   ├── VirtualTryOn.tsx
│   └── WardrobeHarmonizer.tsx
├── services/
│   └── geminiService.ts
├── App.tsx
├── index.html
├── index.tsx
├── metadata.json
├── package.json      <-- Create this new file
├── README.md         <-- Create this new file
└── types.ts
```

### Step 2: Configure Your API Key

The application is designed to use an environment variable for the API key, but that won't work directly when running from a local file. For local testing, you need to edit one file.

1.  Open `services/geminiService.ts` in VS Code.
2.  Find this line at the top:
    ```typescript
    const API_KEY = process.env.API_KEY;
    ```
3.  **Temporarily** replace it with your actual Gemini API key, like this:
    ```typescript
    const API_KEY = "YOUR_GEMINI_API_KEY_HERE"; // Replace with your actual key
    ```

> **IMPORTANT SECURITY WARNING:**
> This change is **ONLY** for your local testing. **DO NOT** commit this file with your API key in it to GitHub or any public repository. Always revert this change before committing your code.

### Step 3: Launch the Application

1.  Open the `stylesculpt` folder in VS Code.
2.  In the VS Code file explorer, right-click on the `index.html` file.
3.  Select **"Open with Live Server"** from the context menu.

Your default web browser will automatically open, and the StyleSculpt AI application will be running! You can now start using all its features locally.

## How It Works

This project is a modern, build-less frontend application. It uses ES modules and an `importmap` in `index.html` to load React and the Gemini SDK directly from a CDN, avoiding the need for complex build tools like Webpack or Vite for this stage of development.
