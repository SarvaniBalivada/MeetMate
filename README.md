# MeetMate

# MeetMate – AI Meeting Notes & Action Items Extractor

MeetMate is an AI-powered web application that converts unstructured meeting notes into organized summaries, actionable tasks, important decisions, and upcoming meeting details.

It uses Large Language Models (LLMs) to understand meeting discussions and extract meaningful information, helping teams save time and stay organized.

## Features

- **AI-Powered Summarization:** Converts lengthy meeting notes into concise summaries.
- **Action Item Extraction:** Identifies tasks discussed during meetings.
- **Assignee Identification:** Extracts the person responsible for each task.
- **Deadline Detection:** Identifies task deadlines when mentioned.
- **Decision Extraction:** Highlights important decisions and proposals.
- **Next Meeting Details:** Extracts upcoming meeting dates and times.
- **Meeting History:** Stores previously processed meetings for future reference.
- **Responsive Interface:** Simple and user-friendly interface.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS / Bootstrap

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB
- Mongoose

**AI Integration**
- Groq API
- Large Language Models (LLMs)
- Prompt Engineering
- Structured JSON Responses

## Project Structure

```text
MeetMate/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   ├── .env.example
│   └── package.json
│
├── README.md
└── .gitignore
```

## Getting Started

### 1. Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB Community Server
- MongoDB Compass (optional)
- A Groq API key

### 2. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd MeetMate
```

### 3. Configure MongoDB

Start your local MongoDB server.

Use the following MongoDB connection URI:

```env
mongodb://127.0.0.1:27017/meetmate
```

### 4. Configure the Backend

Navigate to the server directory:

```bash
cd server
```

Create a `.env` file by copying `.env.example`.

Configure your environment variables using the names specified in `.env.example`.

For example:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/meetmate
GROQ_API_KEY=your_groq_api_key
```

Install dependencies and start the backend:

```bash
npm install
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 5. Configure the Frontend

Open another terminal and navigate to the client directory:

```bash
cd client
```

Create a `.env` file by copying `.env.example`.

Configure the frontend environment variables as specified in the example file.

Install dependencies and start the frontend:

```bash
npm install
npm run dev
```

### 6. Run the Application

Open your browser and visit:

`http://localhost:5173`

Enter meeting notes and click **Extract Action Items** to generate AI-powered meeting insights.

## How It Works

1. The user enters unstructured meeting notes.
2. The React frontend sends the notes to the Express backend.
3. The backend sends the meeting content to the Groq API.
4. The AI processes the notes and generates structured information.
5. The backend returns the extracted results to the frontend.
6. Meeting notes and extracted results are stored in MongoDB.
7. Users can access previously processed meetings through meeting history.

## Example Output

**Input:**

"Rahul will complete the authentication module by December 12. Priya will test the APIs by December 10. The next review meeting is scheduled for December 14 at 11 AM."

**Generated Output:**

- **Summary:** The team discussed authentication development and API testing.
- **Action Item 1:** Complete authentication module.
  - Assignee: Rahul
  - Deadline: December 12
- **Action Item 2:** Test APIs.
  - Assignee: Priya
  - Deadline: December 10
- **Next Meeting:** December 14 at 11 AM.

MeetMate is designed to avoid inventing missing information. Unspecified assignees and deadlines should be identified accordingly.

## Environment Variables & Security

- Keep API keys in backend environment variables.
- Never expose Groq API keys in frontend code.
- Do not commit `.env` files to GitHub.
- Use `.env.example` to document required environment variables without including actual secrets.

## Future Improvements

- User authentication and personalized meeting history.
- Export meeting summaries as PDF.
- Edit and update extracted action items.
- Task completion tracking.
- Email reminders for upcoming deadlines.
- Support for uploading meeting transcripts and audio recordings.

## Project Goal

The goal of MeetMate is to simplify meeting management by transforming ordinary meeting discussions into structured, trackable and actionable information using AI.

**Built with React, Node.js, MongoDB and Groq AI.**
