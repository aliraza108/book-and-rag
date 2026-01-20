# Agent Skill Integration Guide

This guide explains how to integrate and use the reusable AI agent skills.

## Overview
The AI Textbook Platform provides a set of reusable AI agent skills that can be integrated into other applications or used for educational purposes. These skills encapsulate specific functionalities such as natural language understanding, content generation, and intelligent tutoring.

## Available Skills
- **Content Summarizer**: Summarizes text content.
- **Question Answering**: Answers questions based on provided context.
- **Personalized Learning Path Generator**: Suggests learning paths based on user profiles.
- **Urdu Translator**: Translates English text to Urdu.

## Integration Steps
1.  **API Access**: Obtain an API key to access the agent skills API endpoints (once the backend is implemented).
2.  **Authentication**: Authenticate your requests using the provided API key.
3.  **Skill Invocation**: Make HTTP POST requests to the relevant skill endpoints, passing the required parameters.

## Example Usage (Conceptual)

### Content Summarizer
```json
POST /api/agents/summarize
{
  "text": "Your long text content here..."
}
```
*Response:*
```json
{
  "summary": "Concise summary of the text."
}
```

## Further Documentation
Refer to the API documentation (once available) for detailed endpoint specifications and error handling.
