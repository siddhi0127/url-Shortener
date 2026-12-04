# 🔗 URL Shortener – Full Stack Web Application

A full-stack URL Shortener application that converts long URLs into short, shareable links. The application provides URL redirection and click tracking, with a responsive user interface.

## 🚀 Features

- Shorten long URLs into unique short links
- Generate unique identifiers using NanoID
- Redirect users to the original URL
- Track the number of clicks on shortened URLs
- Store URL mappings in MongoDB
- RESTful API for URL management
- Responsive frontend interface
- Frontend-backend communication using Axios

## 🛠️ Tech Stack

### Frontend
- React.js
- TypeScript
- Axios
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- TypeScript
- NanoID

### Database
- MongoDB
- MongoDB Atlas

## 📁 Project Structure

```text
URL-Shortener/
│
├── client-app/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── helpers/
│   │   ├── interface/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── server-app/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── model/
│   │   ├── routes/
│   │   └── server.ts
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/siddhi0127/url-Shortener.git
cd url-Shortener
```

### 2. Setup Backend

```bash
cd server-app
npm install
```

Configure your MongoDB connection string and required environment variables in a local `.env` file.

Start the backend server:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client-app
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔄 How It Works

1. User enters a long URL in the frontend.
2. The frontend sends a request to the backend API.
3. The backend generates a unique short ID using NanoID.
4. The original URL and short ID are stored in MongoDB.
5. The generated short URL is displayed to the user.
6. When the short URL is accessed, the backend redirects to the original URL and tracks clicks.

## 🔐 Environment Configuration

Configure the required environment variables locally.

Example:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
```

**Note:** Never commit real database credentials, passwords, or API keys to GitHub.

## 👩‍💻 Author

**Siddhi Potdar**

- GitHub: [@siddhi0127](https://github.com/siddhi0127)

## 📌 Future Enhancements

- User authentication
- Custom short URLs
- URL analytics dashboard
- QR code generation
- Deployment with a live demo

---

⭐ If you find this project interesting, feel free to explore the repository.