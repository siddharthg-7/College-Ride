# College Ride Share

A secure, student-only ride-sharing mobile application for VNR Vignana Jyothi Institute of Engineering & Technology, Hyderabad.

## 🎯 Project Overview

**College Ride Share** is a closed-loop, campus-based ride-sharing platform designed to:
- ✅ Reduce student commuting costs
- 🔒 Improve safety through verified identity
- 🚗 Decrease campus traffic congestion
- 🌱 Promote eco-friendly shared travel

## 🏗️ Architecture

This MVP follows clean architecture principles with:
- **Frontend**: Flutter/React Native (mobile-first)
- **Backend**: Node.js/Spring Boot (microservices)
- **Database**: Firebase/PostgreSQL
- **Maps**: Google Maps/Mapbox API
- **Authentication**: JWT + OTP verification

## 📋 Core Features

### 1. Authentication & Trust Layer
- College email verification (@vnrvjiet.in)
- OTP-based phone verification
- One account per verified student
- Verified badge system

### 2. Driver Module
- Post ride details (route, time, seats)
- Recurring ride scheduling
- Manage ride requests
- Accept/reject riders

### 3. Rider Module
- Search rides by location, time, route
- View driver profiles with trust scores
- Send ride requests
- Real-time ride tracking

### 4. Matching Engine
- ≥80% route overlap algorithm
- Time compatibility checking
- Proximity-based matching
- Verified-only matching

### 5. Payment System
- In-app wallet (credit-based MVP)
- Automated fare splitting
- Transparent per-km pricing
- Transaction history

### 6. Safety Features
- In-app secure chat
- Live GPS tracking
- Emergency panic button
- Share ride status with contacts

### 7. Gamification
- Two-way 5-star rating system
- Trust score calculation
- Green score (CO₂ savings)
- Achievement badges

## 📁 Project Structure

```
college-ride-share/
├── mobile/                 # Flutter/React Native app
│   ├── lib/
│   │   ├── config/        # Theme, routes, constants
│   │   ├── models/        # Data models
│   │   ├── services/      # API services
│   │   ├── screens/       # UI screens
│   │   ├── widgets/       # Reusable components
│   │   └── utils/         # Helper functions
│   └── pubspec.yaml
├── backend/               # Node.js/Spring Boot
│   ├── services/
│   │   ├── auth/          # Authentication service
│   │   ├── rides/         # Ride management
│   │   ├── matching/      # Matching engine
│   │   ├── payment/       # Wallet service
│   │   ├── chat/          # WebSocket chat
│   │   └── notifications/ # Push notifications
│   └── package.json
├── database/              # Database schemas
│   ├── schema.sql         # PostgreSQL schema
│   └── firestore-rules.js # Firebase rules
└── docs/                  # Documentation
    ├── api-spec.md
    ├── architecture.md
    └── ui-design-guide.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ / Java 17+
- Flutter 3.0+ / React Native 0.72+
- PostgreSQL 14+ / Firebase account
- Google Maps API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-org/college-ride-share.git
cd college-ride-share
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Configure environment variables
npm run dev
```

3. **Mobile App Setup**
```bash
cd mobile
flutter pub get
# or for React Native: npm install
flutter run
# or: npx react-native run-android
```

## 🎨 Design System

- **Color Palette**: Modern dark mode with vibrant accents
- **Typography**: Inter font family
- **Components**: Glassmorphism effects, gradient buttons
- **Accessibility**: WCAG 2.1 AA compliant

See [UI Design Guide](docs/ui-design-guide.md) for complete specifications.

## 🔐 Security

- Email domain verification
- JWT token authentication
- Encrypted chat messages
- Secure payment processing
- GDPR-compliant data handling

## 📊 Database Schema

Key entities:
- **Users**: Student profiles with verification
- **Rides**: Ride details and scheduling
- **Ride Requests**: Booking requests
- **Ratings**: Two-way rating system
- **Wallet Transactions**: Payment history

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Mobile tests
cd mobile
flutter test
```

## 📱 Screenshots

See [UI Design Guide](docs/ui-design-guide.md) for mockups.

## 🗺️ Roadmap

### MVP (6 weeks)
- ✅ Authentication & verification
- ✅ Driver & rider modules
- ✅ Matching engine
- ✅ Basic wallet system
- ✅ Safety features
- ✅ Rating system

### Future Enhancements
- Real-time dynamic pooling
- Multi-stop routing
- Timetable integration
- Faculty/staff expansion
- Analytics dashboard
- AI fraud detection

## 👥 Team

VNR Vignana Jyothi Institute of Engineering & Technology

## 📄 License

MIT License - see LICENSE file

## 🤝 Contributing

This is a college project. For contributions, please contact the development team.

## 📞 Support

For issues or questions:
- Email: support@collegerideshare.com
- Campus: IT Department, VNRVJIET

---

**Built with ❤️ for sustainable campus transportation**
