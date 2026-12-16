import { Player, Coach, Sponsor, Team, LeagueTournament } from '../types';

export const INITIAL_PLAYERS: Player[] = [
  {
    id: 'PLY0001',
    role: 'player',
    fullName: 'Rameshwar "Ramu" Yadav',
    dob: '2005-04-12',
    age: 21,
    gender: 'Male',
    mobile: '+91 98765 43210',
    email: 'rameshwar.yadav@ruralconnect.in',
    address: 'Gram Post Kankali, Tehsil Gohana',
    district: 'Sonipat',
    state: 'Haryana',
    pincode: '131301',
    citizenshipVerified: true,
    primarySport: 'Kabaddi',
    multipleSports: ['Kabaddi', 'Wrestling', 'Athletics'],
    playingPosition: 'Right Corner Defender / Raider',
    experienceYears: 6,
    skillLevel: 'State',
    achievements: [
      'Haryana State Rural Games 2024 Gold Medalist (Kabaddi)',
      'Best Defender Award - North Zone Gramin Khel Mahotsav 2025',
      'Unbeaten in 14 village dangal kabaddi matches'
    ],
    previousTournaments: [
      'Haryana State Junior Championship 2023',
      'Sonipat District Rural Sports Festival 2024',
      'All-India Gramin Kabaddi League 2025'
    ],
    photoUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
    certificates: [
      {
        id: 'CERT-001',
        title: 'State Championship Certificate - Gold',
        sport: 'Kabaddi',
        issuedBy: 'Haryana Olympic Association',
        year: '2024',
        level: 'State',
        url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80',
        verified: true
      },
      {
        id: 'CERT-002',
        title: 'District Best Defender Citation',
        sport: 'Kabaddi',
        issuedBy: 'Sonipat Sports Council',
        year: '2025',
        level: 'District',
        url: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=400&q=80',
        verified: true
      }
    ],
    videos: [
      {
        id: 'VID-001',
        title: 'High-Impact Ankle Catch & Super Tackle Highlights',
        sport: 'Kabaddi',
        duration: '1:45',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnailUrl: '/src/assets/images/kabaddi_match_action_1793884683637.jpg',
        uploadDate: '2026-01-14',
        views: 1420,
        description: 'Demonstrating defensive stance, timing on do-or-die raids, and diving thigh holds on red soil pitch.'
      }
    ],
    verification: {
      faceVerified: true,
      aadhaarVerified: true,
      aadhaarMasked: 'XXXX-XXXX-8921',
      ageVerified: true,
      adminVerified: true,
      badge: 'Verified Rural Athlete'
    },
    profileCompletion: 95,
    shortlistCount: 8,
    invitations: [
      {
        id: 'INV-001',
        teamId: 'TEAM001',
        teamName: 'Sonipat Tigers Kabaddi Club',
        coachId: 'CCH0001',
        coachName: 'Coach Baldev Singh Hooda',
        sport: 'Kabaddi',
        position: 'Right Corner Defender',
        dateSent: '2026-02-10',
        status: 'accepted',
        message: 'Rameshwar, your ankle holds are state-caliber. We want you on our A-roster for the upcoming State Rural Cup.'
      }
    ],
    selectionRequests: [
      {
        id: 'REQ-001',
        coachId: 'CCH0001',
        coachName: 'Coach Baldev Singh Hooda',
        coachDistrict: 'Sonipat, Haryana',
        sport: 'Kabaddi',
        message: 'Please attend our trials next week at Gohana Stadium.',
        dateSent: '2026-02-05',
        contactNumber: '+91 94160 11223'
      }
    ],
    notifications: [
      {
        id: 'NOTIF-001',
        title: 'Profile Verified by Admin',
        message: 'Your sports certificates and Aadhaar credentials have been verified by the Loco Sports Expo Admin Desk.',
        date: '2026-02-01',
        read: true,
        type: 'verification'
      },
      {
        id: 'NOTIF-002',
        title: 'Team Invitation Accepted',
        message: 'You have joined the roster of Sonipat Tigers Kabaddi Club.',
        date: '2026-02-11',
        read: false,
        type: 'invitation'
      }
    ],
    createdAt: '2026-01-10'
  },
  {
    id: 'PLY0002',
    role: 'player',
    fullName: 'Pooja Laxman Patil',
    dob: '2006-08-19',
    age: 20,
    gender: 'Female',
    mobile: '+91 97654 32109',
    email: 'pooja.patil@ruralconnect.in',
    address: 'At Post Shirol, Kolhapur Sugar Belt',
    district: 'Kolhapur',
    state: 'Maharashtra',
    pincode: '416103',
    citizenshipVerified: true,
    primarySport: 'Athletics',
    multipleSports: ['Athletics', 'Kho-Kho'],
    playingPosition: 'Sprinter (100m & 200m)',
    experienceYears: 4,
    skillLevel: 'State',
    achievements: [
      '100m Sprint Gold - Maharashtra State Rural Athletics Meet (11.85s)',
      'District Record Holder 200m Under-19',
      'Selected for National Talent Search Camp'
    ],
    previousTournaments: [
      'Maharashtra Gramin Krida Mahotsav 2024',
      'Western India Inter-District Athletics 2025'
    ],
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    certificates: [
      {
        id: 'CERT-003',
        title: 'State Record Timing Certificate (11.85s)',
        sport: 'Athletics',
        issuedBy: 'Maharashtra Athletics Association',
        year: '2025',
        level: 'State',
        url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80',
        verified: true
      }
    ],
    videos: [
      {
        id: 'VID-002',
        title: '100m Sprint Block Start & Acceleration Breakdown',
        sport: 'Athletics',
        duration: '0:55',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnailUrl: '/src/assets/images/hero_rural_sports_1793884682647.jpg',
        uploadDate: '2026-02-01',
        views: 2180,
        description: 'Recorded during morning training at Kolhapur ground, barefoot transition to spike shoes.'
      }
    ],
    verification: {
      faceVerified: true,
      aadhaarVerified: true,
      aadhaarMasked: 'XXXX-XXXX-4512',
      ageVerified: true,
      adminVerified: true,
      badge: 'Verified Rural Athlete'
    },
    profileCompletion: 92,
    shortlistCount: 14,
    invitations: [],
    selectionRequests: [],
    notifications: [
      {
        id: 'NOTIF-003',
        title: 'Sponsorship Opportunity Viewed',
        message: 'Tata Rural Sports Trust viewed your sprint profile and timing certificates.',
        date: '2026-02-14',
        read: false,
        type: 'sponsorship'
      }
    ],
    createdAt: '2026-01-15'
  },
  {
    id: 'PLY0003',
    role: 'player',
    fullName: 'Mohammed Nihal K.',
    dob: '2004-11-03',
    age: 22,
    gender: 'Male',
    mobile: '+91 94470 54321',
    email: 'nihal.kottakkal@ruralconnect.in',
    address: 'Changuvetty Post, Kottakkal',
    district: 'Malappuram',
    state: 'Kerala',
    pincode: '676503',
    citizenshipVerified: true,
    primarySport: 'Football',
    multipleSports: ['Football', 'Volleyball'],
    playingPosition: 'Central Attacking Midfielder / Playmaker',
    experienceYears: 7,
    skillLevel: 'National',
    achievements: [
      'Player of the Tournament - Malabar Rural Sevens League 2024 (12 Goals, 9 Assists)',
      'Kerala State Sub-Junior Team Captain 2021',
      'Santosh Trophy Preliminary Squad Camp Call-up'
    ],
    previousTournaments: [
      'All-Kerala Sevens Football Carnival 2024',
      'Malappuram District Super League 2025',
      'South Zone Inter-University Championship 2025'
    ],
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    certificates: [
      {
        id: 'CERT-004',
        title: 'State Football Federation Certificate of Merit',
        sport: 'Football',
        issuedBy: 'Kerala Football Association',
        year: '2024',
        level: 'State',
        url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80',
        verified: true
      }
    ],
    videos: [
      {
        id: 'VID-003',
        title: 'Free-Kick Mastery & Dribbling Highlights in Sevens Pitch',
        sport: 'Football',
        duration: '2:15',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnailUrl: '/src/assets/images/football_rural_team_1793884682305.jpg',
        uploadDate: '2026-01-20',
        views: 3840,
        description: 'Match highlights from high-pressure night matches in Malappuram under floodlights.'
      }
    ],
    verification: {
      faceVerified: true,
      aadhaarVerified: true,
      aadhaarMasked: 'XXXX-XXXX-9023',
      ageVerified: true,
      adminVerified: true,
      badge: 'Verified Rural Athlete'
    },
    profileCompletion: 100,
    shortlistCount: 22,
    invitations: [],
    selectionRequests: [],
    notifications: [],
    createdAt: '2026-01-05'
  },
  {
    id: 'PLY0004',
    role: 'player',
    fullName: 'Suraj Bhanu Chauhan',
    dob: '2005-02-14',
    age: 21,
    gender: 'Male',
    mobile: '+91 98380 98765',
    email: 'suraj.chauhan@ruralconnect.in',
    address: 'Village Cholapur, Near Shiv Mandir',
    district: 'Varanasi',
    state: 'Uttar Pradesh',
    pincode: '221101',
    citizenshipVerified: true,
    primarySport: 'Cricket',
    multipleSports: ['Cricket', 'Athletics'],
    playingPosition: 'Right-Arm Fast Bowler (138+ km/h)',
    experienceYears: 5,
    skillLevel: 'District',
    achievements: [
      '6 wickets for 14 runs in Purvanchal Gramin Premier League Final 2025',
      'Fastest delivery clocked at 139 km/h in UPCA Rural Trials',
      'Man of the Series - Ganga Cup Rural Cricket Carnival'
    ],
    previousTournaments: [
      'Varanasi District Cricket Association League 2024',
      'Purvanchal Gramin League 2025'
    ],
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    certificates: [
      {
        id: 'CERT-005',
        title: 'District Championship Bowling Award',
        sport: 'Cricket',
        issuedBy: 'UPCA District Unit',
        year: '2025',
        level: 'District',
        url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80',
        verified: true
      }
    ],
    videos: [
      {
        id: 'VID-004',
        title: 'Reverse Swing & Inswinging Yorker Showcase',
        sport: 'Cricket',
        duration: '1:30',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnailUrl: '/src/assets/images/cricket_rural_talent_1793884684526.jpg',
        uploadDate: '2026-02-08',
        views: 1950,
        description: 'Bowling on unpaved village clay pitch with leather ball, demonstrating seam control and bounce.'
      }
    ],
    verification: {
      faceVerified: true,
      aadhaarVerified: true,
      aadhaarMasked: 'XXXX-XXXX-6671',
      ageVerified: true,
      adminVerified: true,
      badge: 'Verified Rural Athlete'
    },
    profileCompletion: 88,
    shortlistCount: 11,
    invitations: [],
    selectionRequests: [],
    notifications: [],
    createdAt: '2026-01-28'
  },
  {
    id: 'PLY0005',
    role: 'player',
    fullName: 'Kavitha S. Gowda',
    dob: '2006-05-30',
    age: 20,
    gender: 'Female',
    mobile: '+91 94812 34567',
    email: 'kavitha.gowda@ruralconnect.in',
    address: 'Post Pandavapura, Sugarcane Belt',
    district: 'Mandya',
    state: 'Karnataka',
    pincode: '571434',
    citizenshipVerified: true,
    primarySport: 'Volleyball',
    multipleSports: ['Volleyball', 'Kho-Kho'],
    playingPosition: 'Setter / Outside Hitter',
    experienceYears: 4,
    skillLevel: 'District',
    achievements: [
      'Mysuru Division Inter-Taluk Champion 2024',
      'Best Attacker - Karnataka Gramin Yuvajana Koota 2025'
    ],
    previousTournaments: [
      'Karnataka Rural Youth Games 2024',
      'Mandya District Open Volleyball 2025'
    ],
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    certificates: [],
    videos: [],
    verification: {
      faceVerified: true,
      aadhaarVerified: true,
      aadhaarMasked: 'XXXX-XXXX-1934',
      ageVerified: true,
      adminVerified: false,
      badge: 'Aadhaar Verified'
    },
    profileCompletion: 75,
    shortlistCount: 5,
    invitations: [],
    selectionRequests: [],
    notifications: [],
    createdAt: '2026-02-02'
  }
];

export const INITIAL_COACHES: Coach[] = [
  {
    id: 'CCH0001',
    role: 'coach',
    fullName: 'Baldev Singh Hooda',
    dob: '1982-06-15',
    age: 44,
    gender: 'Male',
    mobile: '+91 94160 11223',
    email: 'baldev.hooda@coachmail.in',
    address: 'Near Old Akharha, Gohana Road',
    district: 'Sonipat',
    state: 'Haryana',
    sportsSpecialization: 'Kabaddi',
    coachingExperienceYears: 16,
    certificates: [
      {
        id: 'COACH-CERT-001',
        name: 'NIS Diploma in Sports Coaching (Kabaddi)',
        issuer: 'Netaji Subhas National Institute of Sports, Patiala',
        year: '2010'
      },
      {
        id: 'COACH-CERT-002',
        name: 'Level 2 Certified Coach',
        issuer: 'Amateur Kabaddi Federation of India',
        year: '2016'
      }
    ],
    previousAchievements: [
      'Mentored 4 Pro Kabaddi League drafted players from rural Haryana',
      'Head Coach of Haryana State Junior Boys (Gold 2022)',
      'Founder of Gohana Rural Sports Academy'
    ],
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    verified: true,
    aadhaarMasked: 'XXXX-XXXX-7721',
    shortlistedPlayerIds: ['PLY0001', 'PLY0004'],
    createdTeamIds: ['TEAM001'],
    notifications: [],
    bio: 'Dedicated grassroots coach passionate about scouting raw powerhouse talent from rural akhadas and villages.',
    createdAt: '2026-01-02'
  },
  {
    id: 'CCH0002',
    role: 'coach',
    fullName: 'Sebastian "Shibu" Thomas',
    dob: '1987-03-22',
    age: 39,
    gender: 'Male',
    mobile: '+91 94460 88990',
    email: 'shibu.thomas@malappuramfootball.in',
    address: 'Kottappadi Football Ground Road',
    district: 'Malappuram',
    state: 'Kerala',
    sportsSpecialization: 'Football',
    coachingExperienceYears: 12,
    certificates: [
      {
        id: 'COACH-CERT-003',
        name: 'AFC B-License Coaching Certificate',
        issuer: 'Asian Football Confederation & AIFF',
        year: '2018'
      }
    ],
    previousAchievements: [
      'Coached Malappuram District Champions 3 consecutive seasons',
      'Scouted 6 players currently in I-League youth squads'
    ],
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    verified: true,
    aadhaarMasked: 'XXXX-XXXX-3342',
    shortlistedPlayerIds: ['PLY0003'],
    createdTeamIds: ['TEAM002'],
    notifications: [],
    bio: 'Pioneering rural grassroots football training focusing on tactical intelligence, nutrition, and international standards.',
    createdAt: '2026-01-08'
  }
];

export const INITIAL_SPONSORS: Sponsor[] = [
  {
    id: 'SPN0001',
    role: 'sponsor',
    sponsorName: 'Grameen Khel Foundation (CSR)',
    organizationName: 'Grameen Khel Development Trust',
    contactPerson: 'Vikramaditya Singhania',
    mobile: '+91 98110 55443',
    email: 'csr@grameenkhel.org',
    address: 'Floor 7, Express Towers, Nariman Point',
    district: 'Mumbai',
    state: 'Maharashtra',
    category: 'Sports Equipment',
    organizationDetails: 'A dedicated CSR sports philanthropic trust committed to equipping 10,000 rural athletes across India with match-grade kits, footwear, and safety equipment.',
    website: 'https://grameenkhel.org',
    logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
    verified: true,
    history: [
      {
        id: 'SPN-REC-001',
        sponsorId: 'SPN0001',
        targetType: 'team',
        targetId: 'TEAM001',
        targetName: 'Sonipat Tigers Kabaddi Club',
        category: 'Sports Equipment',
        amount: 35000,
        status: 'Approved',
        date: '2026-02-05',
        note: 'Mats, ankle guards, and protein recovery shakes for state tournament.'
      }
    ],
    notifications: [],
    createdAt: '2026-01-04'
  },
  {
    id: 'SPN0002',
    role: 'sponsor',
    sponsorName: 'Kisan Vikas Agri-Tech Sports CSR',
    organizationName: 'Kisan Vikas Agro Products Ltd.',
    contactPerson: 'Sunita Deshmukh',
    mobile: '+91 98220 77665',
    email: 'sports@kisanvikasagro.com',
    address: 'MIDC Agro Complex, Baramati',
    district: 'Pune',
    state: 'Maharashtra',
    category: 'Jerseys',
    organizationDetails: 'Agricultural technology conglomerate supporting rural athletes from farming households with jerseys, travel allowances, and tournament entry fees.',
    website: 'https://kisanvikasagro.com',
    verified: true,
    history: [],
    notifications: [],
    createdAt: '2026-01-18'
  }
];

export const INITIAL_TEAMS: Team[] = [
  {
    id: 'TEAM001',
    teamName: 'Sonipat Tigers Kabaddi Club',
    sport: 'Kabaddi',
    coachId: 'CCH0001',
    coachName: 'Coach Baldev Singh Hooda',
    coachMobile: '+91 94160 11223',
    coachDistrict: 'Sonipat',
    coachState: 'Haryana',
    description: 'Premier rural kabaddi team training at Gohana. Competing in North Zone and Haryana State Championship. Focuses on explosive raids and coordinated defensive chain holds.',
    district: 'Sonipat',
    state: 'Haryana',
    playersRequired: 12,
    members: [
      {
        playerId: 'PLY0001',
        playerName: 'Rameshwar "Ramu" Yadav',
        position: 'Right Corner Defender',
        status: 'active',
        photoUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80'
      }
    ],
    teamAchievements: [
      'Quarter-Finalists - All India Rural Dangal 2025',
      'Champions - Sonipat Inter-Tehsil Cup 2024'
    ],
    sponsorshipRequirement: {
      needed: true,
      title: 'State Championship Kits & Travel Logistics',
      categories: ['Jerseys', 'Sports Equipment', 'Travel Expenses'],
      estimatedBudget: 60000,
      currentPledged: 35000,
      details: 'Requirement for 12 official match jerseys, specialized wrestling/kabaddi mat shoes, bus transportation to Rohtak for 4 days, and nutritional recovery supplements.',
      status: 'Partially Funded',
      pledges: [
        {
          sponsorId: 'SPN0001',
          sponsorName: 'Grameen Khel Foundation (CSR)',
          amount: 35000,
          category: 'Sports Equipment',
          date: '2026-02-05',
          status: 'Approved'
        }
      ]
    },
    teamPhotoUrl: '/src/assets/images/kabaddi_match_action_1793884683637.jpg',
    createdAt: '2026-01-05'
  },
  {
    id: 'TEAM002',
    teamName: 'Malabar Grassroots United FC',
    sport: 'Football',
    coachId: 'CCH0002',
    coachName: 'Sebastian "Shibu" Thomas',
    coachMobile: '+91 94460 88990',
    coachDistrict: 'Malappuram',
    coachState: 'Kerala',
    description: 'A grassroots football squad of 15 determined teenage players from rural Malappuram aiming for the Kerala State Youth League.',
    district: 'Malappuram',
    state: 'Kerala',
    playersRequired: 15,
    members: [
      {
        playerId: 'PLY0003',
        playerName: 'Mohammed Nihal K.',
        position: 'Central Attacking Midfielder',
        status: 'invited',
        photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'
      }
    ],
    teamAchievements: [
      'Winners - Malabar Sevens Grassroots Challenge 2024',
      'Runner-up - Kozhikode Rural Invitation Cup'
    ],
    sponsorshipRequirement: {
      needed: true,
      title: 'Football Boots, Match Jerseys & Tournament Travel',
      categories: ['Sports Equipment', 'Jerseys', 'Travel Expenses'],
      estimatedBudget: 50000,
      currentPledged: 0,
      details: '15 pairs of FG football studs, home and away match jerseys, team first-aid medical kit, and van travel to Cochin for state qualifiers.',
      status: 'Open',
      pledges: []
    },
    teamPhotoUrl: '/src/assets/images/football_rural_team_1793884682305.jpg',
    createdAt: '2026-01-12'
  }
];

export const INITIAL_LEAGUES: LeagueTournament[] = [
  {
    id: 'LGE001',
    leagueName: 'All-India Rural Kabaddi Mahotsav 2026',
    sportCategory: 'Kabaddi',
    organizerName: 'Haryana Gramin Khel Vikas Parishad',
    location: 'Ch. Devi Lal Stadium Ground, Gohana Road',
    district: 'Sonipat',
    city: 'Gohana',
    state: 'Haryana',
    googleMapsUrl: 'https://maps.google.com/?q=Sonipat+Haryana+Sports+Stadium',
    startDate: '2026-03-15',
    endDate: '2026-03-18',
    registrationDeadline: '2026-03-05',
    entryFee: 500,
    prizeMoney: 150000,
    contactPhone: '+91 98120 44556',
    contactEmail: 'sonipat.kabaddi@ruralgames.org',
    description: 'Grand rural tournament featuring 32 village teams from across Haryana, Punjab, UP, and Rajasthan. Floodlit night matches on red clay soil.',
    posterUrl: '/src/assets/images/kabaddi_match_action_1793884683637.jpg',
    registrationLink: 'https://ruralgames.org/sonipat2026',
    additionalInfo: 'Free boarding and lodging provided for participating village teams. Matched weight category: Under 75kg.',
    addedByUserId: 'CCH0001',
    addedByUserRole: 'coach',
    addedByUserName: 'Coach Baldev Singh Hooda',
    featured: true,
    verified: true,
    createdAt: '2026-01-20'
  },
  {
    id: 'LGE002',
    leagueName: 'Malabar Monsoon Sevens Football Carnival',
    sportCategory: 'Football',
    organizerName: 'Kottappadi Sports Youth Association',
    location: 'Kottappadi Municipal Stadium Ground',
    district: 'Malappuram',
    city: 'Malappuram',
    state: 'Kerala',
    googleMapsUrl: 'https://maps.google.com/?q=Kottappadi+Stadium+Malappuram',
    startDate: '2026-04-02',
    endDate: '2026-04-10',
    registrationDeadline: '2026-03-25',
    entryFee: 1000,
    prizeMoney: 200000,
    contactPhone: '+91 94471 22334',
    contactEmail: 'sevens@malappuramfootball.org',
    description: 'Iconic Malabar 7-a-side floodlight football carnival with electrifying crowds, broadcast locally, and attended by state talent scouts.',
    posterUrl: '/src/assets/images/football_rural_team_1793884682305.jpg',
    registrationLink: 'https://malappuramfootball.org/sevens2026',
    additionalInfo: 'Maximum 10 players per squad (7 playing + 3 rolling substitutes). AIFF referee panel.',
    addedByUserId: 'PLY0003',
    addedByUserRole: 'player',
    addedByUserName: 'Mohammed Nihal K.',
    featured: true,
    verified: true,
    createdAt: '2026-01-25'
  },
  {
    id: 'LGE003',
    leagueName: 'Gram Panchayat Floodlight Rural Cricket Trophy',
    sportCategory: 'Cricket',
    organizerName: 'Purvanchal Gramin Yuva Sangathan',
    location: 'Kashi Vidyapeeth Rural Sports Ground',
    district: 'Varanasi',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    googleMapsUrl: 'https://maps.google.com/?q=Varanasi+Rural+Sports+Ground',
    startDate: '2026-03-28',
    endDate: '2026-04-04',
    registrationDeadline: '2026-03-18',
    entryFee: 1500,
    prizeMoney: 100000,
    contactPhone: '+91 98390 11998',
    contactEmail: 'kashicup@purvanchalsports.in',
    description: 'T20 red-ball and white-ball tournament under rural stadium floodlights. Attracts over 40 gram panchayat squads with live YouTube streaming.',
    posterUrl: '/src/assets/images/cricket_rural_talent_1793884684526.jpg',
    registrationLink: 'https://purvanchalsports.in/kashicup',
    additionalInfo: 'Man of the Match prizes include cricket bats, English willow gear, and direct trials with state coaching academy.',
    addedByUserId: 'PLY0004',
    addedByUserRole: 'player',
    addedByUserName: 'Suraj Bhanu Chauhan',
    featured: false,
    verified: true,
    createdAt: '2026-02-01'
  },
  {
    id: 'LGE004',
    leagueName: 'Sahyadri Open Rural Athletics Meet 2026',
    sportCategory: 'Athletics',
    organizerName: 'Western Maharashtra Krida Parishad',
    location: 'Shivaji University Ground Track',
    district: 'Kolhapur',
    city: 'Kolhapur',
    state: 'Maharashtra',
    googleMapsUrl: 'https://maps.google.com/?q=Shivaji+University+Track+Kolhapur',
    startDate: '2026-04-18',
    endDate: '2026-04-20',
    registrationDeadline: '2026-04-05',
    entryFee: 200,
    prizeMoney: 75000,
    contactPhone: '+91 98230 66778',
    contactEmail: 'sahyadri.athletics@krida.maharashtra.in',
    description: 'Track and field competition for rural youth (100m, 200m, 400m, 1500m, Long Jump, Javelin Throw). Electronic timing chips for 100m sprints.',
    posterUrl: '/src/assets/images/hero_rural_sports_1793884682647.jpg',
    registrationLink: 'https://krida.maharashtra.in/sahyadri2026',
    additionalInfo: 'Age proof mandatory. Aadhaar card verification will be conducted at venue.',
    addedByUserId: 'SPN0001',
    addedByUserRole: 'sponsor',
    addedByUserName: 'Vikramaditya Singhania',
    featured: false,
    verified: true,
    createdAt: '2026-02-05'
  }
];
