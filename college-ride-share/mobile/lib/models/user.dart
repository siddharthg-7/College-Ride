class User {
  final String userId;
  final String email;
  final String name;
  final String rollNumber;
  final String department;
  final int year;
  final String phone;
  final bool isVerified;
  final bool emailVerified;
  final bool phoneVerified;
  final double trustScore;
  final int greenScore;
  final int totalRides;
  final String? profileImageUrl;
  final double walletBalance;

  User({
    required this.userId,
    required this.email,
    required this.name,
    required this.rollNumber,
    required this.department,
    required this.year,
    required this.phone,
    required this.isVerified,
    required this.emailVerified,
    required this.phoneVerified,
    this.trustScore = 0.0,
    this.greenScore = 0,
    this.totalRides = 0,
    this.profileImageUrl,
    this.walletBalance = 0.0,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      userId: json['userId'] ?? '',
      email: json['email'] ?? '',
      name: json['name'] ?? '',
      rollNumber: json['rollNumber'] ?? '',
      department: json['department'] ?? '',
      year: json['year'] ?? 1,
      phone: json['phone'] ?? '',
      isVerified: json['isVerified'] ?? false,
      emailVerified: json['emailVerified'] ?? false,
      phoneVerified: json['phoneVerified'] ?? false,
      trustScore: (json['trustScore'] ?? 0).toDouble(),
      greenScore: json['greenScore'] ?? 0,
      totalRides: json['totalRides'] ?? 0,
      profileImageUrl: json['profileImageUrl'],
      walletBalance: (json['walletBalance'] ?? 0).toDouble(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'userId': userId,
      'email': email,
      'name': name,
      'rollNumber': rollNumber,
      'department': department,
      'year': year,
      'phone': phone,
      'isVerified': isVerified,
      'emailVerified': emailVerified,
      'phoneVerified': phoneVerified,
      'trustScore': trustScore,
      'greenScore': greenScore,
      'totalRides': totalRides,
      'profileImageUrl': profileImageUrl,
      'walletBalance': walletBalance,
    };
  }
}
