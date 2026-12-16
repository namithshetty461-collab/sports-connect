export type UserRole = 'player' | 'coach' | 'sponsor' | 'admin';

export type SportType =
  | 'Cricket'
  | 'Football'
  | 'Volleyball'
  | 'Kabaddi'
  | 'Athletics'
  | 'Hockey'
  | 'Badminton'
  | 'Basketball'
  | 'Kho-Kho'
  | 'Wrestling'
  | 'Archery'
  | 'Boxing'
  | 'Weightlifting'
  | 'Other';

export interface SportCertificate {
  id: string;
  title: string;
  sport: SportType;
  issuedBy: string;
  year: string;
  level: string;
  url: string;
  verified: boolean;
}

export interface PerformanceVideo {
  id: string;
  title: string;
  sport: SportType;
  duration: string;
  videoUrl: string;
  thumbnailUrl?: string;
  uploadDate: string;
  views: number;
  description: string;
}

export interface TeamInvitation {
  id: string;
  teamId: string;
  teamName: string;
  coachId: string;
  coachName: string;
  sport: SportType;
  position: string;
  dateSent: string;
  status: 'pending' | 'accepted' | 'rejected';
  message: string;
}

export interface CoachRequest {
  id: string;
  coachId: string;
  coachName: string;
  coachDistrict: string;
  sport: SportType;
  message: string;
  dateSent: string;
  contactNumber: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'invitation' | 'sponsorship' | 'verification' | 'league' | 'message';
}

export interface Player {
  id: string; // e.g. PLY0001
  role: 'player';
  fullName: string;
  dob: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  email: string;
  password?: string;
  address: string;
  district: string;
  state: string;
  pincode: string;
  citizenshipVerified: boolean;

  // Physical & Bio (Optional)
  height?: string; // e.g. "178 cm"
  weight?: string; // e.g. "72 kg"
  shortDescription?: string; // Bio

  // Sports details
  primarySport: SportType;
  multipleSports: SportType[];
  secondarySports?: SportType[];
  playingPosition: string;
  experienceYears: number;
  skillLevel: 'Grassroots' | 'District' | 'State' | 'National' | 'International';
  achievements: string[];
  previousTournaments: string[];

  // Documents & Media (OPTIONAL)
  photoUrl: string;
  certificates: SportCertificate[];
  videos: PerformanceVideo[];

  // Verification & Biometrics
  biometricEnrolled?: boolean; // If user registered face/biometrics for this device
  verification: {
    faceVerified: boolean;
    aadhaarVerified: boolean;
    aadhaarMasked: string; // "XXXX-XXXX-1234"
    ageVerified: boolean;
    adminVerified: boolean;
    badge: string; // e.g. "Verified Rural Athlete"
  };

  profileCompletion: number;
  shortlistCount: number;
  invitations: TeamInvitation[];
  selectionRequests: CoachRequest[];
  notifications: NotificationItem[];
  createdAt: string;
}

export interface CoachCertificate {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface Coach {
  id: string; // e.g. CCH0001
  role: 'coach';
  fullName: string;
  dob: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  email: string;
  password?: string;
  address: string;
  district: string;
  state: string;
  sportsSpecialization: SportType;
  coachingExperienceYears: number;
  certificates: CoachCertificate[];
  previousAchievements: string[];
  photoUrl: string;
  verified: boolean;
  aadhaarMasked: string;
  shortlistedPlayerIds: string[];
  createdTeamIds: string[];
  notifications: NotificationItem[];
  bio?: string;
  createdAt: string;
}

export type SponsorshipCategory =
  | 'Sports Equipment'
  | 'Jerseys'
  | 'Training Expenses'
  | 'Travel Expenses'
  | 'Tournament Registration'
  | 'Financial Support';

export interface SponsorshipRecord {
  id: string;
  sponsorId: string;
  targetType: 'team' | 'player' | 'tournament';
  targetId: string;
  targetName: string;
  category: SponsorshipCategory;
  amount: number; // in INR
  status: 'Pledged' | 'Approved' | 'Completed';
  date: string;
  note: string;
}

export interface Sponsor {
  id: string; // e.g. SPN0001
  role: 'sponsor';
  sponsorName: string;
  organizationName: string;
  contactPerson: string;
  mobile: string;
  email: string;
  password?: string;
  address: string;
  district: string;
  state: string;
  category: SponsorshipCategory;
  organizationDetails: string;
  website?: string;
  logoUrl?: string;
  verified: boolean;
  history: SponsorshipRecord[];
  notifications: NotificationItem[];
  createdAt: string;
}

export interface TeamMember {
  playerId: string;
  playerName: string;
  position: string;
  status: 'invited' | 'active' | 'declined';
  photoUrl?: string;
}

export interface TeamSponsorshipRequirement {
  needed: boolean;
  title: string;
  categories: SponsorshipCategory[];
  estimatedBudget: number; // in INR
  currentPledged: number;
  details: string;
  status: 'Open' | 'Partially Funded' | 'Fully Funded' | 'Closed';
  pledges: {
    sponsorId: string;
    sponsorName: string;
    amount: number;
    category: SponsorshipCategory;
    date: string;
    status: 'Pledged' | 'Approved' | 'Completed';
  }[];
}

export interface Team {
  id: string; // e.g. TEAM001
  teamName: string;
  sport: SportType;
  coachId: string;
  coachName: string;
  coachMobile: string;
  coachDistrict: string;
  coachState: string;
  description: string;
  district: string;
  state: string;
  playersRequired: number;
  members: TeamMember[];
  teamAchievements: string[];
  sponsorshipRequirement: TeamSponsorshipRequirement;
  teamPhotoUrl: string;
  createdAt: string;
}

export interface LeagueTournament {
  id: string; // e.g. LGE001
  leagueName: string;
  sportCategory: SportType;
  organizerName: string;
  location: string;
  district: string;
  city: string;
  state: string;
  googleMapsUrl: string;
  startDate: string;
  endDate: string;
  registrationDeadline: string;
  entryFee: number; // in INR (0 for free)
  prizeMoney: number; // in INR
  contactPhone: string;
  contactEmail: string;
  description: string;
  posterUrl: string;
  registrationLink: string;
  additionalInfo: string;
  addedByUserId: string;
  addedByUserRole: UserRole;
  addedByUserName: string;
  featured: boolean;
  verified: boolean;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  role: 'admin';
  name: string;
  email: string;
  biometricEnrolled?: boolean;
}

export type AuthUser = Player | Coach | Sponsor | AdminUser;
