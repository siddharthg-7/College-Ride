import 'package:flutter/material.dart';
import '../screens/auth/login_screen.dart';
import '../screens/auth/register_screen.dart';
import '../screens/auth/verify_email_screen.dart';
import '../screens/auth/verify_phone_screen.dart';
import '../screens/home/home_screen.dart';
import '../screens/driver/create_ride_screen.dart';
import '../screens/driver/my_rides_screen.dart';
import '../screens/rider/search_rides_screen.dart';
import '../screens/rider/ride_details_screen.dart';
import '../screens/profile/profile_screen.dart';
import '../screens/wallet/wallet_screen.dart';

class AppRoutes {
  static const String splash = '/';
  static const String login = '/login';
  static const String register = '/register';
  static const String verifyEmail = '/verify-email';
  static const String verifyPhone = '/verify-phone';
  static const String home = '/home';
  static const String createRide = '/create-ride';
  static const String myRides = '/my-rides';
  static const String searchRides = '/search-rides';
  static const String rideDetails = '/ride-details';
  static const String profile = '/profile';
  static const String wallet = '/wallet';

  static Route<dynamic> generateRoute(RouteSettings settings) {
    switch (settings.name) {
      case login:
        return MaterialPageRoute(builder: (_) => const LoginScreen());
      case register:
        return MaterialPageRoute(builder: (_) => const RegisterScreen());
      case verifyEmail:
        return MaterialPageRoute(builder: (_) => const VerifyEmailScreen());
      case verifyPhone:
        return MaterialPageRoute(builder: (_) => const VerifyPhoneScreen());
      case home:
        return MaterialPageRoute(builder: (_) => const HomeScreen());
      case createRide:
        return MaterialPageRoute(builder: (_) => const CreateRideScreen());
      case myRides:
        return MaterialPageRoute(builder: (_) => const MyRidesScreen());
      case searchRides:
        return MaterialPageRoute(builder: (_) => const SearchRidesScreen());
      case rideDetails:
        final rideId = settings.arguments as String;
        return MaterialPageRoute(builder: (_) => RideDetailsScreen(rideId: rideId));
      case profile:
        return MaterialPageRoute(builder: (_) => const ProfileScreen());
      case wallet:
        return MaterialPageRoute(builder: (_) => const WalletScreen());
      default:
        return MaterialPageRoute(
          builder: (_) => Scaffold(
            body: Center(
              child: Text('No route defined for ${settings.name}'),
            ),
          ),
        );
    }
  }
}
