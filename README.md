
<div align="center">
  <img src="assets/genweb-ai-banner.png" alt="GenWeb.ai Banner" width="100%" />

  # GenWeb.ai — Build Websites with AI

  **Turn your ideas into stunning websites using AI.**

  Generate, edit, customize, preview, and publish websites using natural-language prompts.

  ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
  ![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)
  ![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
  ![AI](https://img.shields.io/badge/AI-OpenRouter%20%7C%20DeepSeek-7C3AED)
  ![Stripe](https://img.shields.io/badge/Payments-Stripe-635BFF?logo=stripe&logoColor=white)

</div>

---

## Overview

**GenWeb.ai** is a full-stack AI-powered website builder that transforms natural-language descriptions into responsive websites.

Instead of manually writing HTML and CSS, users can describe their ideas and generate complete websites using AI.

The platform provides an interactive development environment where users can edit generated code, preview changes in real time, request modifications through AI, and publish their websites using unique URLs.

## Features

- **AI Website Generation:** Generate complete websites from natural-language prompts using OpenRouter and DeepSeek.
- **Interactive Code Editor:** Edit generated HTML directly using Monaco Editor.
- **Live Preview:** Instantly preview website changes using iframe rendering.
- **AI-Powered Modifications:** Improve existing websites through conversational prompts.
- **User Dashboard:** Manage and access previously generated websites.
- **Website Publishing:** Publish websites using unique URLs and slugs.
- **Credit-Based System:** Manage AI generation and modification usage through credits.
- **Stripe Integration:** Purchase credit plans through Stripe Checkout.
- **Google Authentication:** Sign in using Firebase Authentication.
- **Persistent Storage:** Save websites and conversation history using MongoDB.

## Application Workflow

```mermaid
flowchart TD
    A[User] --> B[Google Authentication]
    B --> C[Dashboard]
    C --> D[Enter Website Prompt]
    D --> E[Express Backend]
    E --> F[Credit Validation]
    F --> G[OpenRouter / DeepSeek]
    G --> H[Generate HTML]
    H --> I[MongoDB]
    I --> J[Monaco Editor]
    J --> K[Live Preview]
    K --> L[AI Modifications]
    L --> E
    K --> M[Publish Website]
    M --> N[Unique Public URL]
    C --> O[Stripe Checkout]
    O --> P[Payment Webhook]
    P --> Q[Update Credits]
```

## Technology Stack

### Frontend
- React 19
- Vite
- Tailwind CSS 4
- Redux Toolkit
- React Router
- Axios
- Monaco Editor
- Motion
- Firebase Authentication

### Backend
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JWT Authentication
- HTTP-only Cookies
- OpenRouter API
- DeepSeek Chat Model
- Stripe Checkout and Webhooks

## Project Architecture

```text
GenWeb.ai/
│
├── client/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── redux/
│       ├── assets/
│       ├── App.jsx
│       └── firebase.js
│
└── server/
    ├── config/
    ├── controllers/
    ├── middlewares/
    ├── models/
    ├── routes/
    ├── utils/
    └── index.js
```

## How It Works

### 1. AI Website Generation
Users describe their desired website through a natural-language prompt. The backend sends the prompt to the AI model through OpenRouter and receives generated HTML.

### 2. Code Editing and Live Preview
Generated HTML is displayed inside Monaco Editor. Users can directly modify the code and view the updated output through a live iframe preview.

### 3. AI-Powered Modifications
Users can provide additional instructions to modify an existing website. The application sends the existing HTML and modification prompt to the AI model and saves the updated result.

### 4. Website Publishing
Users can publish their generated websites. The application creates a unique slug and provides a public URL to access the saved website.

### 5. Credit and Payment Management
The application uses a credit-based system to manage AI usage. Stripe Checkout handles paid plan purchases, while webhooks update user credits after successful payments.

## Credit Plans

| Plan | Price | Credits |
|---|---:|---:|
| Free | ₹0 | 100 |
| Pro | ₹499 | 500 |
| Enterprise | ₹1,499 | 1,000 |

- New users receive 100 free credits.
- Website generation consumes 50 credits.
- AI-powered modifications consume 25 credits.

*Prices and credit allocations reflect the current application configuration.*

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB database
- Firebase project
- OpenRouter API key
- Stripe account (for payment functionality)

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd GenWeb-AI-main
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

Start the backend:

```bash
node index.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
```

Configure the remaining Firebase settings in `client/src/firebase.js`.

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

### 4. Stripe Webhook Setup

For local payment testing, forward Stripe events to:

```text
http://localhost:5000/api/stripe/webhook
```

Configure the webhook signing secret in your backend environment variables.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/google` | Google authentication |
| GET | `/api/auth/logout` | Logout |
| GET | `/api/user/me` | Fetch current user |
| POST | `/api/website/generate` | Generate a website |
| POST | `/api/website/update/:id` | Modify an existing website |
| GET | `/api/website/get-by-id/:id` | Fetch website by ID |
| GET | `/api/website/get-all` | Fetch user websites |
| GET | `/api/website/deploy/:id` | Publish website |
| GET | `/api/website/get-by-slug/:slug` | Fetch published website |
| POST | `/api/billing` | Create Stripe Checkout session |
| POST | `/api/stripe/webhook` | Process payment events |

## Deployment

GenWeb.ai is deployed using separate frontend and backend services.

- Frontend: React application
- Backend: Node.js and Express API
- Database: MongoDB Atlas

The application uses environment variables to configure API URLs, database connections, authentication, AI services, and payment processing.

The publishing functionality uses unique slugs and serves saved website HTML through the application's public routes.

## Future Improvements

- Background job processing using Redis and BullMQ.
- Automated backend and frontend testing.
- Improved database transaction handling.
- API rate limiting and request validation.
- Advanced website templates.
- Real-time generation status updates.
- Improved logging and monitoring.

## Contributing

Suggestions and contributions are welcome. Feel free to fork the repository and submit a pull request.

## License

No license file is currently included. Add an appropriate license before allowing reuse of the project.

---

<div align="center">

  **GenWeb.ai**

  *From prompt to publishable website.*

</div>
