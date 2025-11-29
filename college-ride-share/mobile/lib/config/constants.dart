class AppConstants {
  // API Configuration
  static const String baseUrl = 'http://localhost:3000/api';
  static const String socketUrl = 'http://localhost:3000';
  
  // College Configuration
  static const String collegeName = 'VNR Vignana Jyothi Institute of Engineering & Technology';
  static const String collegeEmailDomain = 'vnrvjiet.in';
  
  // Ride Configuration
  static const int minMatchPercentage = 80;
  static const double defaultFarePerKm = 5.0;
  static const int maxRideSearchRadiusKm = 10;
  
  // Map Configuration
  static const String googleMapsApiKey = 'YOUR_GOOGLE_MAPS_API_KEY';
  
  // Storage Keys
  static const String keyAuthToken = 'auth_token';
  static const String keyRefreshToken = 'refresh_token';
  static const String keyUserId = 'user_id';
  static const String keyUserData = 'user_data';
  
  // Departments
  static const List<String> departments = [
    'Computer Science & Engineering',
    'Electronics & Communication Engineering',
    'Electrical & Electronics Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Information Technology',
  ];
  
  // Years
  static const List<String> years = ['1', '2', '3', '4'];
  
  // Green Score Calculation
  static const double co2PerKmPerPerson = 0.12; // kg
  
  // Rating
  static const int maxRating = 5;
  static const int minRating = 1;
}
