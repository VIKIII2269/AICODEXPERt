
# 🤖 AI Code Review Platform

An AI-powered code review platform built with **TypeScript, GraphQL, Prisma, React, and Vite**.  
Upload pull request diffs → get AI suggestions, inline comments, and automated review checklists.  

---

## 📂 Project Structure

```

ai-code-review-platform/
├── .env.example          # Example environment variables
├── docker-compose.yml    # Runs Postgres + Redis
├── Dockerfile            # Backend container
├── package.json          # Backend dependencies
├── prisma/               # Prisma schema + migrations
├── src/                  # Backend source (GraphQL API, workers, services)
├── frontend/             # React + Vite frontend
└── tests/                # Jest tests

````

---

## 🚀 Features

- **AI Review Engine** (Gemini / LLM API integration)
- **GraphQL API** with Apollo Server
- **Prisma ORM** with Postgres
- **Job Queue + Worker** (Redis)
- **React + Vite Frontend**
- **GitHub OAuth Integration**
- **Telemetry & Error Tracking** (Sentry)

---

## ⚡️ Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/your-username/ai-code-review-platform.git
cd ai-code-review-platform
npm install
````

Also install frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

---

### 2. Setup Environment

Copy `.env.example` → `.env` and configure:

```bash
cp .env.example .env
```

Set values like:

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/codereview
REDIS_URL=redis://localhost:6379
GEMINI_API_KEY=your_gemini_api_key
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
JWT_SECRET=your_jwt_secret
SENTRY_DSN=your_sentry_dsn
NODE_ENV=development
```

---

### 3. Start Database + Redis

```bash
docker-compose up -d
```

---

### 4. Setup Database

```bash
npx prisma generate
npx prisma migrate dev
```

---

### 5. Run Backend

```bash
npm run start
```

or (dev mode with hot reload):

```bash
npx ts-node src/index.ts
```

Backend runs at: **[http://localhost:4000](http://localhost:4000)**

---

### 6. Run Frontend

```bash
cd frontend
npm run dev
```

Frontend runs at: **[http://localhost:5173](http://localhost:5173)**

---

### 7. Run Tests

```bash
npm test
```

---

## 🐳 Docker (Full App)

To build and run the backend in Docker:

```bash
docker build -t ai-code-review .
docker run -p 4000:4000 ai-code-review
```

---

## 🛠 Tech Stack

* **Backend:** Node.js, TypeScript, Apollo Server, Prisma
* **Database:** PostgreSQL
* **Queue/Cache:** Redis
* **Frontend:** React, Vite, Apollo Client
* **CI/CD:** GitHub Actions
* **Monitoring:** Sentry, Telemetry middleware

---

## 🤝 Contributing

1. Fork & clone repo
2. Create feature branch (`git checkout -b feature/foo`)
3. Commit changes (`git commit -m 'feat: add foo'`)
4. Push & open PR 🚀

---

## 📜 License

MIT License © 2025 \[Your Name]

```

---

Do you want me to also make a **shorter version of the README** (like a landing page style with badges and screenshots placeholders) for GitHub, or keep it as this detailed setup guide?
```
