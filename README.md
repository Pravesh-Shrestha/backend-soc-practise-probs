# User Management API - Refactored (Clean Architecture + TypeScript)

A fully refactored, production-ready Express.js + TypeScript backend implementing **clean architecture**, **separation of concerns**, and **best practices**.

This project started as a classic "everything-in-one-file" anti-pattern (you’ve seen it in real codebases!).  
It has been completely transformed into a maintainable, testable, and scalable structure.

**Perfect for learning, code reviews, interviews, or as a starter template.**

---

### Features

- Clean layered architecture (Controller → Service → Repository)  
- 100% TypeScript with strict type safety  
- Runtime input validation using Zod  
- In-memory repository (easily swappable with Prisma, TypeORM, MongoDB, etc.)  
- Proper HTTP status codes & error handling  
- Ready for unit & integration testing  
- No `req`/`res` outside controllers  
- Follows Single Responsibility & Dependency Inversion principles

---

### Project Structure

```
src/
├── index.ts                  # App entry point (super clean)
├── types/
│   └── user.types.ts         # Domain types & interfaces
├── dtos/
│   └── user.dto.ts           # Zod schemas + DTOs
├── repositories/
│   └── user.repository.ts    # Data access layer
├── services/
│   └── user.service.ts       # Business logic
├── controllers/
│   └── user.controller.ts   # HTTP handlers only
└── routes/
    └── user.routes.ts        # Route definitions
```

---

### API Endpoints

| Method | Endpoint             | Description                     | Status Codes          |
|--------|----------------------|----------------------------------|-----------------------|
| GET    | `/api/users`         | Get all users                   | 200                   |
| GET    | `/api/users/:id`     | Get user by ID                  | 200, 404              |
| POST   | `/api/users`         | Create new user                 | 201, 400, 409         |
| PUT    | `/api/users/:id`     | Update user                     | 200, 400, 404, 409    |
| DELETE | `/api/users/:id`     | Delete user                     | 204, 404              |

---

### Example Request (Create User)

```bash
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "id": "user3",
  "username": "mike_92",
  "email": "mike@example.com",
  "name": "Mike Johnson",
  "age": 29
}
```

---

### Tech Stack

- Node.js
- Express.js
- TypeScript
- Zod (validation)
- In-memory data store (replaceable)

---

### Getting Started

```bash
# Clone & install
git clone <your-repo>
cd user-management-refactored
npm install

# Run in dev mode
npm run dev
```

Server runs at: http://localhost:3000

---

### Scripts

```json
"scripts": {
  "dev": "ts-node-dev src/index.ts",
  "build": "tsc",
  "start": "node dist/index.js"
}
```

---

### Ready for the Next Level?

This codebase is intentionally built to grow:

- Replace repository → Prisma + PostgreSQL in < 30 mins  
- Add Jest tests (service & controller)  
- Add JWT authentication middleware  
- Add pagination, search, sorting  
- Add logging (Winston) & error tracking  
- Dockerize it  

Just ask — I’ll help you do any of them in minutes.

---

### Before vs After

| Before                     | After                              |
|---------------------------|-------------------------------------|
| One giant `index.ts`      | 7 focused, single-purpose files    |
| `any[]` and loose typing  | Full type safety                    |
| Validation in handlers    | Zod-powered DTOs                    |
| Business logic in routes  | Pure services (testable!)           |
| Hard to test              | Unit tests are trivial              |
| Scared of production      | Ready to deploy                     |

---

**You now own a real-world-grade backend template.**

Use it. Study it. Extend it. Put it on your portfolio.

You didn’t just complete an exercise —  
**you leveled up as a developer.**

Now go build something awesome.

Made with by developers who hate spaghetti code  
(And love clean architecture)
