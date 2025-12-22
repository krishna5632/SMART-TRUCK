#### Alert- Enter valid city and contact number

# SHIPMENT - Intelligent Logistics Optimization Platform


A full-stack web application that intelligently optimizes warehouse shipments, truck utilization, and delivery outcomes. Connects warehouses (shippers) with dealers (truck owners) to enable efficient, cost-effective, and eco-friendly logistics.

---

##  Features

### Warehouse Features
- **Create & Manage Shipments**: Define shipments with weight, volume, boxes, destination, deadline, and description.
- **Smart Optimization**: Automatic truck matching using intelligent algorithms (full truck vs. pooling).
- **Booking Management**: Accept, reject, or track bookings from dealers.
- **Real-time Dashboard**: View pending shipments, active bookings, and performance metrics.
- **Analytics**: Track utilization rates, cost savings, CO₂ reduction, and more.

### Dealer Features
- **Truck Management**: Register trucks with type, capacity, service areas, and cost per km.
- **Booking Acceptance**: Accept or reject shipment bookings.
- **Trip Tracking**: Monitor active trips and completed deliveries.
- **Performance Analytics**: View earnings, utilization rates, and trip history.

### General Features
- **User Authentication**: Secure JWT-based login with role-based access control (Warehouse/Dealer).
- **Profile Management**: User registration with profile photos (Cloudinary integration).
- **Responsive UI**: Mobile-friendly design with Tailwind CSS and Framer Motion animations.
- **Real-time Validation**: Client-side and server-side form validation.
- **Distance Calculation**: Google Distance Matrix API integration with fallback to haversine algorithm.

---

##  Tech Stack

### Frontend
- **React** 18+ with Vite
- **React Router** v6 (routing)
- **Redux Toolkit** (state management)
- **Tailwind CSS** (styling)
- **GSAP** (animations)
- **Framer Motion** (page transitions)
- **Lucide React** (icons)
- **Axios** (HTTP client)

### Backend
- **Node.js** + Express.js
- **MongoDB** + Mongoose (database)
- **JWT** (authentication)
- **Multer** (file uploads)
- **Cloudinary** (image storage)
- **Google Distance Matrix API** (distance calculation)
- **Nodemailer** (email notifications, optional)

### Deployment
- **Frontend**: Vercel
- **Backend**: Railway / Render / Heroku / DigitalOcean

---

##  Prerequisites

- **Node.js** v16+ and npm
- **MongoDB Atlas** account (free tier available)
- **Google Cloud Platform** account (for Distance Matrix API key)
- **Cloudinary** account (for image uploads)
- **Git** for version control

---

##  Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/shipment.git
cd shipment
```

### 2. Install Dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd ../backend
npm install
```

### 3. Environment Variables

#### Backend (`backend/.env`)

Create a `.env` file in the `backend` directory:

```env
# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/shipment

# JWT Secrets
ACCESS_TOKEN_SECRET=your_access_token_secret_here
REFRESH_TOKEN_SECRET=your_refresh_token_secret_here
ACCESS_TOKEN_EXPIRES_IN=7d
REFRESH_TOKEN_EXPIRES_IN=30d

# Cloudinary (Image Upload)
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Google Maps
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Distance Fallback (km, used when API fails)
FALLBACK_DISTANCE_KM=10

# Node Environment
NODE_ENV=development
```

#### Frontend (`frontend/.env` - optional, Vite uses defaults)

Create a `.env` file in the `frontend` directory:

```env
VITE_API_BASE=http://localhost:4000/api
```

### 4. Run Locally

#### Backend
```bash
cd backend
npm run dev
```
Backend runs on `http://localhost:4000`

#### Frontend (in a separate terminal)
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

Visit `http://localhost:5173` in your browser.

---

##  Project Structure

```
shipment/
├── frontend/
│   ├── src/
│   │   ├── assets/           # Images, icons
│   │   ├── component/        # Reusable React components
│   │   │   ├── Navbar/
│   │   │   ├── common/       # ProtectedRoute, Modal, etc.
│   │   │   ├── dealer/       # Dealer-specific components
│   │   │   ├── warehouse/    # Warehouse-specific components
│   │   │   └── context/      # Redux slices
│   │   ├── pages/            # Page components
│   │   │   ├── dealer/       # Dealer dashboard, trucks, bookings
│   │   │   ├── warehouse/    # Warehouse dashboard, shipments, analytics
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── RegisterPage.jsx
│   │   ├── layout/           # Layout wrappers
│   │   ├── utils/            # Axios, Redux store, helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json           # Vercel API rewrite config
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/
│   ├── src/
│   │   ├── controllers/      # Business logic
│   │   │   ├── auth.controller.js
│   │   │   ├── shipment.controller.js
│   │   │   ├── optimization.controller.js
│   │   │   ├── booking.controller.js
│   │   │   ├── truck.controller.js
│   │   │   ├── analytics.controller.js
│   │   │   └── dashboard.controller.js
│   │   ├── models/           # Mongoose schemas
│   │   │   ├── user.model.js
│   │   │   ├── shipment.model.js
│   │   │   ├── booking.model.js
│   │   │   └── truck.model.js
│   │   ├── routes/           # API routes
│   │   │   ├── user.route.js
│   │   │   ├── shipment.route.js
│   │   │   ├── optimization.route.js
│   │   │   ├── booking.route.js
│   │   │   ├── truck.route.js
│   │   │   ├── analytics.route.js
│   │   │   └── dashboard.route.js
│   │   ├── middlewares/      # Custom middleware
│   │   │   ├── auth.middlewares.js
│   │   │   ├── authorizeRoles.middleware.js
│   │   │   └── multer.middleware.js
│   │   ├── utils/            # Helper functions
│   │   │   ├── ApiError.js
│   │   │   ├── ApiResponse.js
│   │   │   ├── asyncHandler.js
│   │   │   ├── cloudinary.js
│   │   │   └── map.js        # Distance calculation (Google/Haversine)
│   │   ├── db/
│   │   │   └── index.js      # MongoDB connection
│   │   ├── app.js            # Express app setup
│   │   └── index.js          # Server entry point
│   ├── .env
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── README.md
```

---

##  API Endpoints Overview

### Authentication
- `POST /api/user/register` - Register new user (Warehouse/Dealer)
- `POST /api/user/login` - Login and get JWT tokens
- `POST /api/user/logout` - Logout (clear cookies)
- `GET /api/user/current-user` - Fetch current authenticated user
- `GET /api/user/profile` - Fetch user profile details

### Shipments (Warehouse)
- `POST /api/shipments` - Create a new shipment
- `GET /api/shipments/my-shipments` - List user's shipments
- `GET /api/shipments/shipment/:shipmentId` - Get shipment details
- `PATCH /api/shipments/:shipmentId` - Update shipment
- `DELETE /api/shipments/:shipmentId` - Delete shipment

### Optimization
- `POST /api/optimize/:shipmentId` - Get truck matching options (full truck & pooling)

### Bookings
- `POST /api/bookings/:shipmentId` - Create a booking
- `GET /api/bookings` - Get bookings for authenticated user
- `PATCH /api/bookings/:bookingId/start` - Dealer accepts booking (starts trip)
- `PATCH /api/bookings/:bookingId/reject` - Dealer rejects booking
- `PATCH /api/bookings/:bookingId/complete` - Mark booking as completed

### Trucks (Dealer)
- `POST /api/trucks` - Register a new truck
- `GET /api/trucks` - List dealer's trucks
- `GET /api/trucks/:truckId` - Get truck details
- `PATCH /api/trucks/:truckId` - Update truck details
- `DELETE /api/trucks/:truckId` - Delete truck

### Analytics & Dashboard
- `GET /api/analytics/warehouse` - Warehouse analytics (cost saved, utilization, etc.)
- `GET /api/dashboard/warehouse` - Warehouse dashboard metrics
- `GET /api/dealer/analytics` - Dealer analytics
- `GET /api/dealer/dashboard` - Dealer dashboard metrics

---

##  Deployment

### Deploy Frontend to Vercel

1. Push your code to GitHub.
2. Go to [Vercel](https://vercel.com) and sign in with GitHub.
3. Create a new project and select your repository.
4. Set the **Root Directory** to `frontend`.
5. Add **Environment Variables**:
   - `VITE_API_BASE` = `https://your-backend-url.com/api` (replace with your deployed backend URL)
6. Click **Deploy**.

### Deploy Backend (Railway / Render / Heroku)

#### Example: Railway

1. Go to [Railway](https://railway.app) and sign up.
2. Create a new project, connect your GitHub repo.
3. Add a **MongoDB** plugin (Railway provides a free tier).
4. Set **Environment Variables** in Railway:
   - `MONGO_URI` (auto-set by Railway MongoDB plugin)
   - `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`, etc.
   - `GOOGLE_MAPS_API_KEY`, `CLOUDINARY_*`, etc.
5. Set **Build Command**: `npm install`
6. Set **Start Command**: `npm run start` (ensure your `package.json` has this script)
7. Deploy and copy the generated URL (e.g., `https://your-app.up.railway.app`).

#### Update Vercel Frontend

1. In Vercel project settings, update `VITE_API_BASE` to your deployed backend URL.
2. Redeploy the frontend.

---

##  Security Considerations

- **JWT Tokens**: Stored in httpOnly cookies, sent automatically with requests.
- **CORS**: Configured to accept requests from your deployed frontend domain.
- **Password Hashing**: Bcrypt for secure password storage.
- **Input Validation**: Both client-side and server-side validation.
- **Role-Based Access**: Middleware ensures only authorized users access endpoints.
- **Multer**: File upload validation and size limits.
- **Environment Variables**: Never commit `.env` files; use platform-specific secret management.

---

##  Testing

### Frontend
```bash
cd frontend
npm run build  # Build for production
npm run preview  # Preview production build locally
```

### Backend
```bash
cd backend
npm run dev  # Run with Nodemon (auto-restart on file changes)
npm run start  # Run production mode
```

---

##  Available Scripts

### Frontend
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint (if configured)
```

### Backend
```bash
npm run dev      # Run with Nodemon
npm run start    # Run production
```

---

##  Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`.
3. Commit your changes: `git commit -m "Add your feature"`.
4. Push to the branch: `git push origin feature/your-feature-name`.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

---

##  Troubleshooting

### Frontend
- **CORS Error**: Ensure `VITE_API_BASE` points to your backend URL.
- **Page refresh redirects to login**: The app calls `/api/user/current-user` on mount to restore session from cookies. Ensure cookies are being sent with requests.
- **Build errors**: Run `npm install` and clear node_modules if needed: `rm -rf node_modules && npm install`.

### Backend
- **MongoDB connection fails**: Verify `MONGO_URI` is correct and your IP is whitelisted in MongoDB Atlas.
- **Google Maps 400/REQUEST_DENIED**: Check API key is valid, enabled in Google Cloud, and has billing set up.
- **Port already in use**: Change `PORT` in your `.env` or kill the process on port 4000.

### Deployment
- **Cookies not persisting**: Ensure backend sets `secure: true`, `sameSite: 'none'` for cross-domain cookies.
- **CORS errors in prod**: Backend CORS origin must match frontend domain (e.g., `https://your-app.vercel.app`).

---

##  Contact & Support

For issues, feature requests, or questions:
- Open an issue on GitHub.
- Contact the development team.

---

##  Acknowledgments

- Built with React, Node.js, MongoDB, Tailwind CSS, and more.
- Inspired by modern logistics and supply chain optimization practices.
- Special thanks to the open-source community.

---

**Happy Shipping! **
