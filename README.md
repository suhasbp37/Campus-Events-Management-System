# CampusEvents 🎓
### The campus noticeboard—rebuilt as a full‑stack MERN platform

CampusEvents helps colleges and universities run events like a well‑oiled fest team.

- **Students** discover what’s happening, check details, and register in seconds.
- **Admins** publish events, manage capacity, view registrations, and track activity from a centralized dashboard.

Built with a focus on **secure authentication**, **clean architecture**, and a **responsive UI**.

---

## ✨ What you can do

### 👨‍🎓 Student experience
- Create an account + log in securely
- **JWT auth using httpOnly cookies**
- Browse upcoming campus events
- Open an event page for full details
- Register for events (with smart guards):
  - Duplicate registration prevention
  - Event capacity validation
- View your registrations
- Manage your profile

### 🛠️ Admin experience
- Dedicated admin authentication
- Centralized admin dashboard
- Full event lifecycle management (CRUD)
- Upload event banner images
- View registrations per event
- Analytics / statistics overview
- Monitor upcoming events + manage capacity

---

## 🧠 Tech stack

**Frontend**
- React.js + Vite
- React Router DOM
- Tailwind CSS
- Material UI
- Axios
- Context API

**Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt (password hashing)
- Multer (image uploads)
- express-validator

---

## 🔐 Authentication & security
CampusEvents follows secure authentication practices using JWT + middleware.

### Security flow
1. User registers / logs in
2. Backend validates credentials
3. JWT is generated
4. Token is stored in **secure httpOnly cookies**
5. Protected routes verify authentication
6. Admin routes additionally verify user roles

### Security features
- Password hashing with **bcrypt**
- Protected API routes
- Role‑based authorization
- Secure cookie authentication
- Backend validation via **express-validator**
- CORS protection

---

## 🏗️ Project structure (at a glance)

### Frontend
```
frontend/src
│
├── pages/              → Page-level screens
├── pages/admin/        → Admin pages
├── components/         → Reusable UI components
├── layouts/            → Layout wrappers
├── services/           → API communication
├── context/            → Authentication state
├── routes/             → Protected routing
└── utils/              → Helper functions
```

### Backend
```
backend/src
│
├── config/             → DB, CORS & upload setup
├── controllers/        → Request handling logic
├── middleware/         → Auth & error middleware
├── models/             → MongoDB schemas
├── routes/             → REST API routes
├── validators/         → Input validation
├── utils/              → Utility helpers
├── app.js              → Express configuration
└── server.js           → Server entry point
```

---

## 🔄 API endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET  /api/auth/me`

### Events
- `GET /api/events`
- `GET /api/events/:id`

### Registrations
- `POST /api/registrations`
- `GET  /api/registrations/my`

### Admin — Events
- `POST   /api/admin/events`
- `PUT    /api/admin/events/:id`
- `DELETE /api/admin/events/:id`

### Admin — Registrations
- `GET /api/admin/registrations?eventId=...`

### Admin — Dashboard
- `GET /api/admin/stats`

---

## 🖼️ Image upload system
- Event banners are uploaded using **Multer**
- Images are stored locally inside `/uploads`
- Backend serves uploaded files statically
- Frontend resolves image URLs using the API base URL

---

## 🌱 Seed data
Run this inside the `backend` folder:

```bash
npm run seed
```

Creates:
- One admin account
- Two sample events

### 👑 Default admin credentials
- **Email:** `admin@campus.com`
- **Password:** `Admin123!`

---

## ⚙️ Environment variables

### Backend (`backend/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000
```

---

## 🚀 Local setup

### 1) Clone
```bash
git clone https://github.com/yourusername/CampusEvents.git
cd CampusEvents
```

### 2) Backend
```bash
cd backend
npm install
npm run dev
```

### 3) Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 📊 Core capabilities checklist
- MERN stack architecture
- RESTful API design
- Secure JWT authentication
- Role-based access control
- CRUD operations
- File upload handling
- Responsive UI
- Dynamic routing
- State management (Context API)
- MongoDB integration

---

## 🧪 Testing scenarios
- User authentication
- Duplicate registration prevention
- Event capacity validation
- Protected route access
- Admin authorization
- File upload validation

---

## 🔮 Future ideas
- Cloud image storage (Cloudinary / AWS S3)
- Email notifications
- Event search + filters
- Pagination
- QR code event entry
- Payment gateway integration
- Dark mode
- Real-time notifications
- Mobile app version

---

## 👨‍💻 Author
- **Suhas BP**
- **Shreyas Soori**

---

## ⭐ Project highlight
CampusEvents isn’t just “CRUD + login”. It’s a realistic campus workflow: discover → register → manage → measure.
If you’re learning MERN, this repo is designed to feel like building something you’d actually ship.
