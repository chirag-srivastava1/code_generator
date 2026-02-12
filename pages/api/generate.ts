import type { NextApiRequest, NextApiResponse } from 'next';
import Groq from 'groq-sdk';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt, apiKey } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  if (!apiKey) {
    return res.status(400).json({ error: 'API key is required' });
  }

  try {
    const groq = new Groq({
      apiKey: apiKey,
    });

    const systemPrompt = `You are an expert React/TypeScript UI component generator. Generate complete, functional React components based on user requests.

IMPORTANT RULES:
1. Always return ONLY valid React/TypeScript code with proper TypeScript types
2. Use the available component library: Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart
3. Import components from '@/components/ui'
4. Use modern React patterns (functional components, hooks)
5. Include proper TypeScript interfaces for props
6. Make components self-contained and ready to render
7. Use Tailwind-like inline styles or the component library's built-in styling
8. Do NOT include any markdown formatting, explanations, or backticks
9. Return ONLY the component code that can be directly executed

Available Components:
- Button: variant (primary/secondary/danger), size (small/medium/large)
- Card: title, footer, variant (default/bordered/elevated)
- Input: type, label, placeholder
- Table: headers (string[]), rows (any[][]), variant (default/striped)
- Modal: isOpen, onClose, title, footer
- Sidebar: position (left/right), width
- Navbar: title, variant (default/dark)
- Chart: data, type (line/bar/pie), xKey, yKey, title

Example structure:
import React, { useState } from 'react';
import { Button, Card, Input } from '@/components/ui';

export default function GeneratedComponent() {
  // Component logic here
  return (
    // JSX here
  );
}`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: 'llama-3.3-70b-versatile', // Free model with great performance
      temperature: 0.7,
      max_tokens: 4000,
    });

    const generatedCode = chatCompletion.choices[0]?.message?.content || '';

    // Clean up the code - remove markdown if present
    let cleanedCode = generatedCode.trim();
    if (cleanedCode.startsWith('```')) {
      cleanedCode = cleanedCode.replace(/```(?:tsx?|typescript|javascript|jsx)?\n?/g, '').replace(/```$/g, '');
    }

    res.status(200).json({ 
      code: cleanedCode,
      usage: chatCompletion.usage 
    });

  } catch (error: any) {
    console.error('Error generating UI:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to generate UI' 
    });
  }
}
