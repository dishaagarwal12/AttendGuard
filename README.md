# AttendGuard – Smart Attendance Risk Predictor

A web application that helps college students track attendance and predict future shortage risk to avoid detention. The system predicts in advance if a student is likely to fall below the required attendance percentage (75%) and suggests corrective actions.

## 🎯 Features

- **User Authentication**: Secure JWT-based registration and login
- **Subject Management**: Add, edit, and delete subjects with attendance tracking
- **Attendance Calculation**: Automatic calculation of attendance percentage
- **Risk Prediction**: Predicts when attendance will fall below 75% threshold
- **Smart Suggestions**: Actionable recommendations to maintain attendance
- **Alerts & Notifications**: Visual warnings for low attendance (80% warning, 75% critical)
- **Dashboard**: Overview of all subjects with risk indicators and overall statistics

## 🛠️ Tech Stack

### Frontend
- React 18
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## 🚀 Setup Instructions

### 1. Clone or Navigate to Project

```bash
cd attendguard
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendguard
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendguard
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional, defaults to localhost:5000):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

**Local MongoDB:**
```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
# Start MongoDB service from Services panel
```

**Or use MongoDB Atlas** (cloud) - no local installation needed.

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# or for development with auto-reload
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
attendguard/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Subject.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── subjects.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── riskPrediction.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── SubjectCard.js
│   │   │   ├── AddSubjectModal.js
│   │   │   ├── EditSubjectModal.js
│   │   │   ├── OverallStats.js
│   │   │   └── PrivateRoute.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Subjects
- `GET /api/subjects` - Get all subjects (protected)
- `GET /api/subjects/:id` - Get single subject (protected)
- `POST /api/subjects` - Create subject (protected)
- `PUT /api/subjects/:id` - Update subject (protected)
- `DELETE /api/subjects/:id` - Delete subject (protected)

## 🧮 Risk Prediction Logic

The system uses logic-based calculations (no ML) to predict attendance risk:

- **Required Attendance**: 75% minimum
- **Warning Threshold**: 80%
- **Risk Levels**:
  - **Low**: ≥ 85%
  - **Medium**: 80-85%
  - **High**: 75-80%
  - **Critical**: < 75%

The system calculates:
- How many classes can be missed before falling below 75%
- Estimated days until risk (based on average classes per week)
- Smart suggestions for maintaining attendance

## 📱 Usage

1. **Register/Login**: Create an account or login
2. **Add Subjects**: Add your subjects with total and attended classes
3. **View Dashboard**: See attendance percentages and risk levels
4. **Monitor Alerts**: Get warnings when attendance is at risk
5. **Follow Suggestions**: Act on recommendations to maintain attendance

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API routes
- Input validation and sanitization

## 🎨 UI Features

- Responsive design (mobile-friendly)
- Clean and modern interface
- Color-coded risk indicators
- Progress bars for attendance visualization
- Modal dialogs for subject management

## 📝 Notes

- This is a manual attendance entry system (no college database integration)
- No machine learning - uses pure logic-based calculations
- No admin panel - student-focused application
- All data is stored locally in MongoDB

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in `.env` file
- Verify MongoDB credentials if using Atlas

**Port Already in Use:**
- Change PORT in backend `.env` file
- Update REACT_APP_API_URL in frontend `.env` accordingly

**CORS Errors:**
- Ensure backend is running before frontend
- Check API URL in frontend `.env`

## 📄 License

ISC

## 👨‍💻 Development

For development with auto-reload:
```bash
# Backend
cd backend
npm run dev  # Requires nodemon

# Frontend
cd frontend
npm start  # Auto-reloads on changes
```

---

**Built with ❤️ for college students**

