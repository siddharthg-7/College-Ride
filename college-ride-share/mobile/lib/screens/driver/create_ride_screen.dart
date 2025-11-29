import 'package:flutter/material.dart';

// Placeholder screens - to be fully implemented
class CreateRideScreen extends StatelessWidget {
  const CreateRideScreen({super.key});
  @override
  Widget build(BuildContext context) => const Scaffold(body: Center(child: Text('Create Ride Screen')));
}

class MyRidesScreen extends StatelessWidget {
  const MyRidesScreen({super.key});
  @override
  Widget build(BuildContext context) => const Scaffold(body: Center(child: Text('My Rides Screen')));
}

class SearchRidesScreen extends StatelessWidget {
  const SearchRidesScreen({super.key});
  @override
  Widget build(BuildContext context) => const Scaffold(body: Center(child: Text('Search Rides Screen')));
}

class RideDetailsScreen extends StatelessWidget {
  final String rideId;
  const RideDetailsScreen({super.key, required this.rideId});
  @override
  Widget build(BuildContext context) => Scaffold(body: Center(child: Text('Ride Details: $rideId')));
}
