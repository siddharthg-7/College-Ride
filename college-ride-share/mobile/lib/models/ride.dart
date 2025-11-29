class Ride {
  final String rideId;
  final String driverId;
  final String startLocation;
  final Coordinates startCoords;
  final String destination;
  final Coordinates destCoords;
  final DateTime departureTime;
  final int availableSeats;
  final int totalSeats;
  final double farePerKm;
  final double totalFare;
  final double distance;
  final String status;
  final bool isRecurring;
  final String? recurrencePattern;
  final DateTime createdAt;
  final int? matchScore;
  final Driver? driver;

  Ride({
    required this.rideId,
    required this.driverId,
    required this.startLocation,
    required this.startCoords,
    required this.destination,
    required this.destCoords,
    required this.departureTime,
    required this.availableSeats,
    required this.totalSeats,
    required this.farePerKm,
    required this.totalFare,
    required this.distance,
    required this.status,
    this.isRecurring = false,
    this.recurrencePattern,
    required this.createdAt,
    this.matchScore,
    this.driver,
  });

  factory Ride.fromJson(Map<String, dynamic> json) {
    return Ride(
      rideId: json['rideId'] ?? '',
      driverId: json['driverId'] ?? '',
      startLocation: json['startLocation'] ?? '',
      startCoords: Coordinates.fromJson(json['startCoords']),
      destination: json['destination'] ?? '',
      destCoords: Coordinates.fromJson(json['destCoords']),
      departureTime: DateTime.parse(json['departureTime']),
      availableSeats: json['availableSeats'] ?? 0,
      totalSeats: json['totalSeats'] ?? 0,
      farePerKm: (json['farePerKm'] ?? 0).toDouble(),
      totalFare: (json['totalFare'] ?? 0).toDouble(),
      distance: (json['distance'] ?? 0).toDouble(),
      status: json['status'] ?? 'active',
      isRecurring: json['isRecurring'] ?? false,
      recurrencePattern: json['recurrencePattern'],
      createdAt: DateTime.parse(json['createdAt']),
      matchScore: json['matchScore'],
      driver: json['driver'] != null ? Driver.fromJson(json['driver']) : null,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'rideId': rideId,
      'driverId': driverId,
      'startLocation': startLocation,
      'startCoords': startCoords.toJson(),
      'destination': destination,
      'destCoords': destCoords.toJson(),
      'departureTime': departureTime.toIso8601String(),
      'availableSeats': availableSeats,
      'totalSeats': totalSeats,
      'farePerKm': farePerKm,
      'totalFare': totalFare,
      'distance': distance,
      'status': status,
      'isRecurring': isRecurring,
      'recurrencePattern': recurrencePattern,
      'createdAt': createdAt.toIso8601String(),
      'matchScore': matchScore,
      'driver': driver?.toJson(),
    };
  }
}

class Coordinates {
  final double latitude;
  final double longitude;

  Coordinates({required this.latitude, required this.longitude});

  factory Coordinates.fromJson(Map<String, dynamic> json) {
    return Coordinates(
      latitude: (json['latitude'] ?? 0).toDouble(),
      longitude: (json['longitude'] ?? 0).toDouble(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'latitude': latitude,
      'longitude': longitude,
    };
  }
}

class Driver {
  final String userId;
  final String name;
  final String department;
  final int year;
  final double trustScore;
  final bool isVerified;

  Driver({
    required this.userId,
    required this.name,
    required this.department,
    required this.year,
    required this.trustScore,
    required this.isVerified,
  });

  factory Driver.fromJson(Map<String, dynamic> json) {
    return Driver(
      userId: json['userId'] ?? '',
      name: json['name'] ?? '',
      department: json['department'] ?? '',
      year: json['year'] ?? 1,
      trustScore: (json['trustScore'] ?? 0).toDouble(),
      isVerified: json['isVerified'] ?? false,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'userId': userId,
      'name': name,
      'department': department,
      'year': year,
      'trustScore': trustScore,
      'isVerified': isVerified,
    };
  }
}
