# College Ride Share Backend

Node.js backend for the College Ride Share application.

## Setup

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Firebase Setup**
   - Create a Firebase project
   - Download service account JSON
   - Add credentials to `.env`

4. **Run development server**
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/send-otp` - Send phone OTP
- `POST /api/auth/verify-otp` - Verify phone OTP
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (authenticated)
- `POST /api/auth/refresh` - Refresh token

### Rides
- `POST /api/rides` - Create ride (authenticated)
- `GET /api/rides/search` - Search rides (authenticated)
- `GET /api/rides/:id` - Get ride details (authenticated)
- `GET /api/rides/driver/:userId` - Get driver's rides (authenticated)
- `PUT /api/rides/:id` - Update ride (authenticated)
- `DELETE /api/rides/:id` - Cancel ride (authenticated)

### Wallet
- `GET /api/wallet/balance` - Get balance (authenticated)
- `POST /api/wallet/add-funds` - Add funds (authenticated)
- `POST /api/wallet/deduct` - Deduct funds (authenticated)
- `GET /api/wallet/transactions` - Get transactions (authenticated)
- `POST /api/wallet/split-fare` - Split fare (authenticated)

### Ratings
- `POST /api/ratings` - Submit rating (authenticated)
- `GET /api/ratings/user/:userId` - Get user ratings (authenticated)
- `GET /api/ratings/ride/:rideId` - Get ride ratings (authenticated)

### Users
- `GET /api/users/:userId` - Get user profile (authenticated)
- `PUT /api/users/:userId` - Update profile (authenticated)
- `POST /api/users/:userId/green-score` - Update green score (authenticated)

### WebSocket (Chat)
- Namespace: `/chat`
- Events:
  - `join_ride_chat` - Join ride chat room
  - `send_message` - Send message
  - `receive_message` - Receive message
  - `leave_ride_chat` - Leave chat room
  - `typing` - Typing indicator

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── firebase.config.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── ride.controller.js
│   │   ├── wallet.controller.js
│   │   ├── rating.controller.js
│   │   └── user.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   └── validation.middleware.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── ride.routes.js
│   │   ├── wallet.routes.js
│   │   ├── rating.routes.js
│   │   └── user.routes.js
│   ├── services/
│   │   ├── chat/
│   │   │   └── chat.service.js
│   │   └── matching/
│   │       └── matching.service.js
│   ├── utils/
│   │   ├── jwt.util.js
│   │   ├── email.util.js
│   │   └── otp.util.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## Technologies

- **Framework**: Express.js
- **Database**: Firebase Firestore
- **Authentication**: JWT
- **Real-time**: Socket.IO
- **Validation**: express-validator
- **Email**: Nodemailer
- **SMS**: Twilio

## Testing

```bash
npm test
```

## License

MIT
