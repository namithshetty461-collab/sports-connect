import {
  Player,
  Coach,
  Sponsor,
  Team,
  LeagueTournament,
  AuthUser,
  UserRole,
  SportCertificate,
  PerformanceVideo,
  SponsorshipCategory
} from '../types';

import {
  INITIAL_PLAYERS,
  INITIAL_COACHES,
  INITIAL_SPONSORS,
  INITIAL_TEAMS,
  INITIAL_LEAGUES
} from '../data/initialData';

const STORAGE_KEYS = {
  PLAYERS: 'sports_connect_players_v1',
  COACHES: 'sports_connect_coaches_v1',
  SPONSORS: 'sports_connect_sponsors_v1',
  TEAMS: 'sports_connect_teams_v1',
  LEAGUES: 'sports_connect_leagues_v1',
  CURRENT_USER: 'sports_connect_current_user_v1'
};

function getFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Error loading ${key} from storage:`, error);
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to storage:`, error);
  }
}

class SportsConnectStore {
  private players: Player[] = [];
  private coaches: Coach[] = [];
  private sponsors: Sponsor[] = [];
  private teams: Team[] = [];
  private leagues: LeagueTournament[] = [];
  private currentUser: AuthUser | null = null;
  private listeners: (() => void)[] = [];

  constructor() {
    this.init();
  }

  private init(): void {
    this.players = getFromStorage(STORAGE_KEYS.PLAYERS, INITIAL_PLAYERS);
    this.coaches = getFromStorage(STORAGE_KEYS.COACHES, INITIAL_COACHES);
    this.sponsors = getFromStorage(STORAGE_KEYS.SPONSORS, INITIAL_SPONSORS);
    this.teams = getFromStorage(STORAGE_KEYS.TEAMS, INITIAL_TEAMS);
    this.leagues = getFromStorage(STORAGE_KEYS.LEAGUES, INITIAL_LEAGUES);
    this.currentUser = getFromStorage(STORAGE_KEYS.CURRENT_USER, null);
  }

  private notify(): void {
    this.listeners.forEach(listener => listener());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);

    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // ==========================================
  // ID GENERATORS
  // ==========================================

  public generatePlayerId(): string {
    const numbers = this.players.map(p => {
      const match = p.id.match(/PLY(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });

    const max = numbers.length > 0 ? Math.max(...numbers) : 0;
    return `PLY${(max + 1).toString().padStart(4, '0')}`;
  }

  public generateCoachId(): string {
    const numbers = this.coaches.map(c => {
      const match = c.id.match(/CCH(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });

    const max = numbers.length > 0 ? Math.max(...numbers) : 0;
    return `CCH${(max + 1).toString().padStart(4, '0')}`;
  }

  public generateSponsorId(): string {
    const numbers = this.sponsors.map(s => {
      const match = s.id.match(/SPN(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });

    const max = numbers.length > 0 ? Math.max(...numbers) : 0;
    return `SPN${(max + 1).toString().padStart(4, '0')}`;
  }

  public generateTeamId(): string {
    const numbers = this.teams.map(t => {
      const match = t.id.match(/TEAM(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });

    const max = numbers.length > 0 ? Math.max(...numbers) : 0;
    return `TEAM${(max + 1).toString().padStart(3, '0')}`;
  }

  public generateLeagueId(): string {
    const numbers = this.leagues.map(l => {
      const match = l.id.match(/LGE(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });

    const max = numbers.length > 0 ? Math.max(...numbers) : 0;
    return `LGE${(max + 1).toString().padStart(3, '0')}`;
  }

  // ==========================================
  // GETTERS
  // ==========================================

  public getPlayers(): Player[] {
    return [...this.players];
  }

  public getPlayerById(id: string): Player | undefined {
    return this.players.find(p => p.id === id);
  }

  public getCoaches(): Coach[] {
    return [...this.coaches];
  }

  public getCoachById(id: string): Coach | undefined {
    return this.coaches.find(c => c.id === id);
  }

  public getSponsors(): Sponsor[] {
    return [...this.sponsors];
  }

  public getSponsorById(id: string): Sponsor | undefined {
    return this.sponsors.find(s => s.id === id);
  }

  public getTeams(): Team[] {
    return [...this.teams];
  }

  public getTeamById(id: string): Team | undefined {
    return this.teams.find(t => t.id === id);
  }

  public getLeagues(): LeagueTournament[] {
    return [...this.leagues];
  }

  public getLeagueById(id: string): LeagueTournament | undefined {
    return this.leagues.find(l => l.id === id);
  }

  public getCurrentUser(): AuthUser | null {
    return this.currentUser;
  }

  // ==========================================
  // AUTHENTICATION & SESSION MANAGEMENT
  // ==========================================

  public login(
    role: UserRole,
    identifier: string,
    password?: string
  ): {
    success: boolean;
    message: string;
    user?: AuthUser;
  } {
    const result = this.validateCredentials(role, identifier, password);

    if (!result.valid || !result.user) {
      return {
        success: false,
        message: result.message
      };
    }

    this.currentUser = result.user;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, result.user);
    this.notify();

    return {
      success: true,
      message: `Welcome back, ${result.user.name}!`,
      user: result.user
    };
  }

  public validateCredentials(
    role: UserRole,
    identifier: string,
    password?: string
  ): {
    valid: boolean;
    message: string;
    user?: AuthUser;
    contactMasked?: string;
  } {
    const cleanId = identifier.trim().toLowerCase();

    if (!cleanId) {
      return {
        valid: false,
        message: 'Please enter your account details.'
      };
    }

    if (role === 'admin') {
      return {
        valid: false,
        message: 'Admin login must use Firebase authentication.'
      };
    }

    if (role === 'player') {
      const player = this.players.find(
        p =>
          p.id.toLowerCase() === cleanId ||
          p.email.toLowerCase() === cleanId ||
          p.mobile.replace(/\D/g, '') === cleanId.replace(/\D/g, '')
      );

      if (!player) {
        return {
          valid: false,
          message: 'Player account not found.'
        };
      }

      if (!password || !player.password || player.password !== password) {
        return {
          valid: false,
          message: 'Invalid password.'
        };
      }

      return {
        valid: true,
        message: 'Player credentials verified.',
        user: player,
        contactMasked: player.mobile || player.email
      };
    }

    if (role === 'coach') {
      const coach = this.coaches.find(
        c =>
          c.id.toLowerCase() === cleanId ||
          c.email.toLowerCase() === cleanId ||
          c.mobile.replace(/\D/g, '') === cleanId.replace(/\D/g, '')
      );

      if (!coach) {
        return {
          valid: false,
          message: 'Coach account not found.'
        };
      }

      if (!password || !coach.password || coach.password !== password) {
        return {
          valid: false,
          message: 'Invalid password.'
        };
      }

      return {
        valid: true,
        message: 'Coach credentials verified.',
        user: coach,
        contactMasked: coach.mobile || coach.email
      };
    }

    if (role === 'sponsor') {
      const sponsor = this.sponsors.find(
        s =>
          s.id.toLowerCase() === cleanId ||
          s.email.toLowerCase() === cleanId
      );

      if (!sponsor) {
        return {
          valid: false,
          message: 'Sponsor account not found.'
        };
      }

      if (!password || !sponsor.password || sponsor.password !== password) {
        return {
          valid: false,
          message: 'Invalid password.'
        };
      }

      return {
        valid: true,
        message: 'Sponsor credentials verified.',
        user: sponsor,
        contactMasked: sponsor.mobile || sponsor.email
      };
    }

    return {
      valid: false,
      message: 'Invalid role or credentials.'
    };
  }

  // ==========================================
  // COMPLETE OTP LOGIN
  // DEMO ONLY - NOT SECURE AUTHENTICATION
  // ==========================================

  public completeLoginWithOtp(user: AuthUser): {
    success: boolean;
    message: string;
  } {
    if (!user || !user.role || user.role === 'admin') {
      return {
        success: false,
        message: 'Invalid session. Please authenticate using Firebase.'
      };
    }

    this.currentUser = user;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
    this.notify();

    const displayName =
      'fullName' in user
        ? user.fullName
        : 'sponsorName' in user
          ? user.sponsorName
          : user.name;

    return {
      success: true,
      message: `Welcome back, ${displayName}!`
    };
  }

  // ==========================================
  // FIND USER BY MOBILE
  // ==========================================

  public findUserByMobile(
    mobileInput: string,
    preferredRole?: UserRole
  ): {
    user: AuthUser;
    role: UserRole;
    contactMasked: string;
  } | null {
    const rawDigits = mobileInput.replace(/\D/g, '');

    if (!rawDigits || preferredRole === 'admin') {
      return null;
    }

    const checkMobile = (mobile: string) => {
      const digits = mobile.replace(/\D/g, '');

      return (
        digits.length >= 10 &&
        rawDigits.length >= 10 &&
        digits.slice(-10) === rawDigits.slice(-10)
      );
    };

    const maskMobile = (mobile: string) =>
      mobile.replace(/(\d{2})\d{4}(\d{4})/, '$1 **** $2');

    if (!preferredRole || preferredRole === 'player') {
      const player = this.players.find(p => checkMobile(p.mobile));

      if (player) {
        return {
          user: player,
          role: 'player',
          contactMasked: maskMobile(player.mobile)
        };
      }
    }

    if (!preferredRole || preferredRole === 'coach') {
      const coach = this.coaches.find(c => checkMobile(c.mobile));

      if (coach) {
        return {
          user: coach,
          role: 'coach',
          contactMasked: maskMobile(coach.mobile)
        };
      }
    }

    if (!preferredRole || preferredRole === 'sponsor') {
      const sponsor = this.sponsors.find(s => checkMobile(s.mobile));

      if (sponsor) {
        return {
          user: sponsor,
          role: 'sponsor',
          contactMasked: maskMobile(sponsor.mobile)
        };
      }
    }

    return null;
  }

  // ==========================================
  // FIND USER BY EMAIL
  // ==========================================

  public findUserByEmail(
    emailInput: string,
    preferredRole?: UserRole
  ): {
    user: AuthUser;
    role: UserRole;
    contactMasked: string;
  } | null {
    const cleanEmail = emailInput.trim().toLowerCase();

    if (!cleanEmail || preferredRole === 'admin') {
      return null;
    }

    const maskEmail = (email: string) => {
      const [local, domain] = email.split('@');

      if (!domain) return email;

      const maskedLocal =
        local.length > 3
          ? `${local.slice(0, 3)}***${local.slice(-2)}`
          : `${local}***`;

      return `${maskedLocal}@${domain}`;
    };

    if (!preferredRole || preferredRole === 'player') {
      const player = this.players.find(
        p => p.email.toLowerCase() === cleanEmail
      );

      if (player) {
        return {
          user: player,
          role: 'player',
          contactMasked: maskEmail(player.email)
        };
      }
    }

    if (!preferredRole || preferredRole === 'coach') {
      const coach = this.coaches.find(
        c => c.email.toLowerCase() === cleanEmail
      );

      if (coach) {
        return {
          user: coach,
          role: 'coach',
          contactMasked: maskEmail(coach.email)
        };
      }
    }

    if (!preferredRole || preferredRole === 'sponsor') {
      const sponsor = this.sponsors.find(
        s => s.email.toLowerCase() === cleanEmail
      );

      if (sponsor) {
        return {
          user: sponsor,
          role: 'sponsor',
          contactMasked: maskEmail(sponsor.email)
        };
      }
    }

    return null;
  }

  // ==========================================
  // REQUEST MOBILE OTP
  // DEMO ONLY - NO SMS IS SENT
  // ==========================================

  public requestMobileOtp(
    mobile: string,
    role?: UserRole
  ): {
    success: boolean;
    message: string;
    otp?: string;
    user?: AuthUser;
    contactMasked?: string;
  } {
    const match = this.findUserByMobile(mobile, role);

    if (!match) {
      return {
        success: false,
        message: 'Account not found. Please check your mobile number and role.'
      };
    }

    const code = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    return {
      success: true,
      message: `Demo OTP generated for ${match.contactMasked}.`,
      otp: code,
      user: match.user,
      contactMasked: match.contactMasked
    };
  }

  // ==========================================
  // REQUEST EMAIL OTP
  // DEMO ONLY - NO EMAIL IS SENT
  // ==========================================

  public requestEmailOtp(
    email: string,
    role?: UserRole
  ): {
    success: boolean;
    message: string;
    otp?: string;
    user?: AuthUser;
    contactMasked?: string;
  } {
    const match = this.findUserByEmail(email, role);

    if (!match) {
      return {
        success: false,
        message: 'Account not found. Please check your email and role.'
      };
    }

    const code = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    return {
      success: true,
      message: `Demo OTP generated for ${match.contactMasked}.`,
      otp: code,
      user: match.user,
      contactMasked: match.contactMasked
    };
  }

  // ==========================================
  // BIOMETRIC ENROLLMENT
  // DEMO FLAG ONLY - NOT REAL BIOMETRICS
  // ==========================================

  public registerBiometrics(userId: string): boolean {
    if (!userId || this.currentUser?.role === 'admin') {
      return false;
    }

    const player = this.players.find(p => p.id === userId);
    const coach = this.coaches.find(c => c.id === userId);
    const sponsor = this.sponsors.find(s => s.id === userId);

    if (!player && !coach && !sponsor) {
      return false;
    }

    const BIOMETRIC_KEY = 'sports_connect_biometric_enrolled_v1';

    try {
      const enrolled: string[] = JSON.parse(
        localStorage.getItem(BIOMETRIC_KEY) || '[]'
      );

      if (!enrolled.includes(userId)) {
        enrolled.push(userId);
        localStorage.setItem(
          BIOMETRIC_KEY,
          JSON.stringify(enrolled)
        );
      }

      if (player) {
        player.biometricEnrolled = true;
        saveToStorage(STORAGE_KEYS.PLAYERS, this.players);
      }

      if (coach) {
        coach.biometricEnrolled = true;
        saveToStorage(STORAGE_KEYS.COACHES, this.coaches);
      }

      if (sponsor) {
        sponsor.biometricEnrolled = true;
        saveToStorage(STORAGE_KEYS.SPONSORS, this.sponsors);
      }

      this.notify();
      return true;
    } catch (error) {
      console.error('Biometric enrollment error:', error);
      return false;
    }
  }

  public isBiometricEnrolled(userId: string): boolean {
    if (!userId) return false;

    try {
      const enrolled: string[] = JSON.parse(
        localStorage.getItem(
          'sports_connect_biometric_enrolled_v1'
        ) || '[]'
      );

      if (enrolled.includes(userId)) return true;
    } catch {
      // Ignore local storage errors.
    }

    return !!(
      this.players.find(p => p.id === userId)?.biometricEnrolled ||
      this.coaches.find(c => c.id === userId)?.biometricEnrolled ||
      this.sponsors.find(s => s.id === userId)?.biometricEnrolled
    );
  }

  // ==========================================
  // FACE LOGIN
  // DISABLED - NOT REAL BIOMETRIC AUTHENTICATION
  // ==========================================

  public verifyFaceLogin(
    identifier?: string,
    role?: UserRole
  ): {
    success: boolean;
    user?: AuthUser;
    message: string;
  } {
    return {
      success: false,
      message: 'Face login is currently unavailable. Please use your registered account credentials.'
    };
  }

  // ==========================================
  // ACCOUNT RECOVERY
  // ==========================================

  public resetPasswordWithOtp(
    emailOrMobile: string,
    newPassword: string
  ): {
    success: boolean;
    message: string;
  } {
    return {
      success: false,
      message: 'Password reset must be completed through Firebase Authentication.'
    };
  }

  // ==========================================
  // PLAYER MEDIA
  // ==========================================

  public updatePlayerMedia(
    playerId: string,
    photoUrl?: string,
    newVideo?: Omit<PerformanceVideo, 'id' | 'views' | 'uploadDate'>
  ): boolean {
    const player = this.players.find(p => p.id === playerId);

    if (!player) return false;

    if (photoUrl !== undefined) {
      player.photoUrl = photoUrl;
    }

    if (newVideo) {
      player.videos.unshift({
        ...newVideo,
        id: `VID-${Date.now()}`,
        views: 1,
        uploadDate: new Date().toISOString().split('T')[0]
      });
    }

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === playerId) {
      this.currentUser = { ...player };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  // ==========================================
  // FIREBASE USER SESSION
  // ==========================================

  public adoptFirebaseUser(user: AuthUser): void {
    this.currentUser = user;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, user);

    if (user.role === 'player') {
      this.players = [
        user as Player,
        ...this.players.filter(
          item => item.email !== user.email && item.id !== user.id
        )
      ];
    }

    if (user.role === 'coach') {
      this.coaches = [
        user as Coach,
        ...this.coaches.filter(
          item => item.email !== user.email && item.id !== user.id
        )
      ];
    }

    if (user.role === 'sponsor') {
      this.sponsors = [
        user as Sponsor,
        ...this.sponsors.filter(
          item => item.email !== user.email && item.id !== user.id
        )
      ];
    }

    this.notify();
  }

  public logout(): void {
    this.currentUser = null;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, null);
    this.notify();
  }

  // ==========================================
  // REGISTRATION HANDLERS
  // ==========================================

  public registerPlayer(
    data: Omit<
      Player,
      'id' | 'role' | 'createdAt' | 'invitations' |
      'selectionRequests' | 'notifications' | 'shortlistCount'
    >
  ): Player {
    const newId = this.generatePlayerId();

    const newPlayer: Player = {
      ...data,
      id: newId,
      role: 'player',
      invitations: [],
      selectionRequests: [],
      shortlistCount: 0,
      notifications: [
        {
          id: `NOTIF-${Date.now()}`,
          title: 'Welcome to Loco Sports Expo!',
          message: `Your athlete profile is active with unique Player ID ${newId}. Complete your document verification to unlock coach recommendations.`,
          date: new Date().toISOString().split('T')[0],
          read: false,
          type: 'verification'
        }
      ],
      createdAt: new Date().toISOString().split('T')[0]
    };

    delete newPlayer.password;

    this.players = [newPlayer, ...this.players];
    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    this.currentUser = newPlayer;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);

    this.notify();
    return newPlayer;
  }

  public registerCoach(
    data: Omit<
      Coach,
      'id' | 'role' | 'createdAt' |
      'shortlistedPlayerIds' | 'createdTeamIds' | 'notifications'
    >
  ): Coach {
    const newId = this.generateCoachId();

    const newCoach: Coach = {
      ...data,
      id: newId,
      role: 'coach',
      shortlistedPlayerIds: [],
      createdTeamIds: [],
      notifications: [
        {
          id: `NOTIF-${Date.now()}`,
          title: 'Coach Profile Created',
          message: `Welcome, Coach! Your Coach ID is ${newId}. You can now scout rural players, form teams, and publish sponsorship needs.`,
          date: new Date().toISOString().split('T')[0],
          read: false,
          type: 'message'
        }
      ],
      createdAt: new Date().toISOString().split('T')[0]
    };

    delete newCoach.password;

    this.coaches = [newCoach, ...this.coaches];
    saveToStorage(STORAGE_KEYS.COACHES, this.coaches);

    this.currentUser = newCoach;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);

    this.notify();
    return newCoach;
  }

  public registerSponsor(
    data: Omit<
      Sponsor,
      'id' | 'role' | 'createdAt' | 'history' | 'notifications'
    >
  ): Sponsor {
    const newId = this.generateSponsorId();

    const newSponsor: Sponsor = {
      ...data,
      id: newId,
      role: 'sponsor',
      history: [],
      notifications: [
        {
          id: `NOTIF-${Date.now()}`,
          title: 'Sponsor Account Initialized',
          message: `Your Sponsor ID is ${newId}. Browse grassroots sports teams and back promising rural athletes directly.`,
          date: new Date().toISOString().split('T')[0],
          read: false,
          type: 'sponsorship'
        }
      ],
      createdAt: new Date().toISOString().split('T')[0]
    };

    delete newSponsor.password;

    this.sponsors = [newSponsor, ...this.sponsors];
    saveToStorage(STORAGE_KEYS.SPONSORS, this.sponsors);

    this.currentUser = newSponsor;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);

    this.notify();
    return newSponsor;
  }

  // ==========================================
  // PLAYER OPERATIONS
  // ==========================================

  public updatePlayerProfile(
    id: string,
    updates: Partial<Player>
  ): boolean {
    const index = this.players.findIndex(p => p.id === id);

    if (index === -1) return false;

    this.players[index] = {
      ...this.players[index],
      ...updates
    };

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === id) {
      this.currentUser = this.players[index];
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  public addPlayerCertificate(
    playerId: string,
    cert: Omit<SportCertificate, 'id'>
  ): boolean {
    const player = this.players.find(p => p.id === playerId);

    if (!player) return false;

    const newCert: SportCertificate = {
      ...cert,
      id: `CERT-${Date.now()}`
    };

    player.certificates.unshift(newCert);
    player.profileCompletion = Math.min(
      100,
      player.profileCompletion + 5
    );

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === playerId) {
      this.currentUser = { ...player };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  public addPlayerVideo(
    playerId: string,
    video: Omit<PerformanceVideo, 'id' | 'views' | 'uploadDate'>
  ): boolean {
    const player = this.players.find(p => p.id === playerId);

    if (!player) return false;

    const newVideo: PerformanceVideo = {
      ...video,
      id: `VID-${Date.now()}`,
      views: 1,
      uploadDate: new Date().toISOString().split('T')[0]
    };

    player.videos.unshift(newVideo);
    player.profileCompletion = Math.min(
      100,
      player.profileCompletion + 5
    );

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === playerId) {
      this.currentUser = { ...player };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  public verifyPlayerAadhaar(
    playerId: string,
    last4: string
  ): boolean {
    const player = this.players.find(p => p.id === playerId);

    if (!player || !/^\d{4}$/.test(last4)) return false;

    player.verification.aadhaarVerified = true;
    player.verification.aadhaarMasked = `XXXX-XXXX-${last4}`;
    player.verification.badge = player.verification.adminVerified
      ? 'Verified Rural Athlete'
      : 'Aadhaar Verified';

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === playerId) {
      this.currentUser = { ...player };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  public verifyPlayerFace(playerId: string): boolean {
    const player = this.players.find(p => p.id === playerId);

    if (!player) return false;

    player.verification.faceVerified = true;

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === playerId) {
      this.currentUser = { ...player };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  // ==========================================
  // COACH OPERATIONS
  // ==========================================

  public toggleShortlist(
    coachId: string,
    playerId: string
  ): boolean {
    const coach = this.coaches.find(c => c.id === coachId);
    const player = this.players.find(p => p.id === playerId);

    if (!coach || !player) return false;

    const exists = coach.shortlistedPlayerIds.includes(playerId);

    if (exists) {
      coach.shortlistedPlayerIds =
        coach.shortlistedPlayerIds.filter(id => id !== playerId);

      player.shortlistCount = Math.max(
        0,
        player.shortlistCount - 1
      );
    } else {
      coach.shortlistedPlayerIds.push(playerId);
      player.shortlistCount += 1;

      player.notifications.unshift({
        id: `NOTIF-${Date.now()}`,
        title: 'New Coach Interest',
        message: `Coach ${coach.fullName} shortlisted your profile for upcoming scout trials.`,
        date: new Date().toISOString().split('T')[0],
        read: false,
        type: 'message'
      });
    }

    saveToStorage(STORAGE_KEYS.COACHES, this.coaches);
    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === coachId) {
      this.currentUser = { ...coach };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  public sendSelectionRequest(
    coachId: string,
    playerId: string,
    message: string
  ): boolean {
    const coach = this.coaches.find(c => c.id === coachId);
    const player = this.players.find(p => p.id === playerId);

    if (!coach || !player) return false;

    const req = {
      id: `REQ-${Date.now()}`,
      coachId: coach.id,
      coachName: coach.fullName,
      coachDistrict: `${coach.district}, ${coach.state}`,
      sport: coach.sportsSpecialization,
      message,
      dateSent: new Date().toISOString().split('T')[0],
      contactNumber: coach.mobile
    };

    player.selectionRequests.unshift(req);

    player.notifications.unshift({
      id: `NOTIF-${Date.now()}`,
      title: 'Selection Trial Request Received!',
      message: `Coach ${coach.fullName} sent you an official selection request for ${coach.sportsSpecialization}.`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'message'
    });

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);
    this.notify();

    return true;
  }

  // ==========================================
  // TEAM OPERATIONS
  // ==========================================

  public createTeam(
    coachId: string,
    teamData: Omit<
      Team,
      'id' | 'coachId' | 'coachName' | 'coachMobile' |
      'coachDistrict' | 'coachState' | 'createdAt' | 'members'
    > & {
      initialMemberIds?: string[];
    }
  ): Team {
    const coach = this.coaches.find(c => c.id === coachId);

    if (!coach) throw new Error('Coach not found');

    const newTeamId = this.generateTeamId();

    const members = (teamData.initialMemberIds || []).map(pId => {
      const player = this.players.find(p => p.id === pId);

      return {
        playerId: pId,
        playerName: player?.fullName || 'Athlete',
        position: player?.playingPosition || 'Player',
        status: 'invited' as const,
        photoUrl: player?.photoUrl
      };
    });

    const newTeam: Team = {
      ...teamData,
      id: newTeamId,
      coachId: coach.id,
      coachName: coach.fullName,
      coachMobile: coach.mobile,
      coachDistrict: coach.district,
      coachState: coach.state,
      members,
      createdAt: new Date().toISOString().split('T')[0]
    };

    this.teams.unshift(newTeam);
    coach.createdTeamIds.push(newTeamId);

    (teamData.initialMemberIds || []).forEach(pId => {
      const player = this.players.find(p => p.id === pId);

      if (player) {
        player.invitations.unshift({
          id: `INV-${Date.now()}-${pId}`,
          teamId: newTeamId,
          teamName: newTeam.teamName,
          coachId: coach.id,
          coachName: coach.fullName,
          sport: newTeam.sport,
          position: player.playingPosition || 'Player',
          dateSent: new Date().toISOString().split('T')[0],
          status: 'pending',
          message: `You are invited to join our team: ${newTeam.teamName}`
        });
      }
    });

    saveToStorage(STORAGE_KEYS.TEAMS, this.teams);
    saveToStorage(STORAGE_KEYS.COACHES, this.coaches);
    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === coachId) {
      this.currentUser = { ...coach };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return newTeam;
  }

  public invitePlayerToTeam(
    teamId: string,
    playerId: string,
    message: string
  ): boolean {
    const team = this.teams.find(t => t.id === teamId);
    const player = this.players.find(p => p.id === playerId);

    if (!team || !player) return false;

    const existing = team.members.find(
      member => member.playerId === playerId
    );

    if (existing) return false;

    team.members.push({
      playerId,
      playerName: player.fullName,
      position: player.playingPosition || 'Squad Member',
      status: 'invited',
      photoUrl: player.photoUrl
    });

    player.invitations.unshift({
      id: `INV-${Date.now()}`,
      teamId: team.id,
      teamName: team.teamName,
      coachId: team.coachId,
      coachName: team.coachName,
      sport: team.sport,
      position: player.playingPosition || 'Squad Member',
      dateSent: new Date().toISOString().split('T')[0],
      status: 'pending',
      message: message ||
        `Coach ${team.coachName} invited you to join ${team.teamName}`
    });

    player.notifications.unshift({
      id: `NOTIF-${Date.now()}`,
      title: 'New Team Invitation!',
      message: `You received an official invitation to join ${team.teamName} for ${team.sport}.`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'invitation'
    });

    saveToStorage(STORAGE_KEYS.TEAMS, this.teams);
    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    this.notify();
    return true;
  }

  public respondToTeamInvitation(
    playerId: string,
    invitationId: string,
    accept: boolean
  ): boolean {
    const player = this.players.find(p => p.id === playerId);

    if (!player) return false;

    const invitation = player.invitations.find(
      i => i.id === invitationId
    );

    if (!invitation) return false;

    invitation.status = accept ? 'accepted' : 'rejected';

    const team = this.teams.find(t => t.id === invitation.teamId);

    if (team) {
      const member = team.members.find(
        m => m.playerId === playerId
      );

      if (member) {
        member.status = accept ? 'active' : 'declined';
      } else if (accept) {
        team.members.push({
          playerId,
          playerName: player.fullName,
          position: invitation.position,
          status: 'active',
          photoUrl: player.photoUrl
        });
      }
    }

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);
    saveToStorage(STORAGE_KEYS.TEAMS, this.teams);

    if (this.currentUser && this.currentUser.id === playerId) {
      this.currentUser = { ...player };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  // ==========================================
  // SPONSORSHIP OPERATIONS
  // ==========================================

  public updateTeamSponsorshipRequirement(
    teamId: string,
    req: Team['sponsorshipRequirement']
  ): boolean {
    const team = this.teams.find(t => t.id === teamId);

    if (!team) return false;

    team.sponsorshipRequirement = req;
    saveToStorage(STORAGE_KEYS.TEAMS, this.teams);

    this.notify();
    return true;
  }

  public pledgeSponsorship(
    sponsorId: string,
    teamId: string,
    amount: number,
    category: SponsorshipCategory,
    note: string
  ): boolean {
    const sponsor = this.sponsors.find(s => s.id === sponsorId);
    const team = this.teams.find(t => t.id === teamId);

    if (!sponsor || !team) return false;

    const pledgeRecord = {
      sponsorId: sponsor.id,
      sponsorName: sponsor.sponsorName,
      amount,
      category,
      date: new Date().toISOString().split('T')[0],
      status: 'Approved' as const
    };

    team.sponsorshipRequirement.pledges.unshift(pledgeRecord);
    team.sponsorshipRequirement.currentPledged += amount;

    if (
      team.sponsorshipRequirement.currentPledged >=
      team.sponsorshipRequirement.estimatedBudget
    ) {
      team.sponsorshipRequirement.status = 'Fully Funded';
    } else {
      team.sponsorshipRequirement.status = 'Partially Funded';
    }

    sponsor.history.unshift({
      id: `SPN-REC-${Date.now()}`,
      sponsorId: sponsor.id,
      targetType: 'team',
      targetId: team.id,
      targetName: team.teamName,
      category,
      amount,
      status: 'Approved',
      date: new Date().toISOString().split('T')[0],
      note
    });

    const coach = this.coaches.find(c => c.id === team.coachId);

    if (coach) {
      coach.notifications.unshift({
        id: `NOTIF-${Date.now()}`,
        title: 'Sponsorship Pledged!',
        message: `${sponsor.sponsorName} sponsored â‚¹${amount.toLocaleString('en-IN')} for your team ${team.teamName} (${category}).`,
        date: new Date().toISOString().split('T')[0],
        read: false,
        type: 'sponsorship'
      });

      saveToStorage(STORAGE_KEYS.COACHES, this.coaches);
    }

    saveToStorage(STORAGE_KEYS.TEAMS, this.teams);
    saveToStorage(STORAGE_KEYS.SPONSORS, this.sponsors);

    if (this.currentUser && this.currentUser.id === sponsorId) {
      this.currentUser = { ...sponsor };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  public sponsorPlayerDirectly(
    sponsorId: string,
    playerId: string,
    amount: number,
    category: SponsorshipCategory,
    note: string
  ): boolean {
    const sponsor = this.sponsors.find(s => s.id === sponsorId);
    const player = this.players.find(p => p.id === playerId);

    if (!sponsor || !player) return false;

    sponsor.history.unshift({
      id: `SPN-REC-${Date.now()}`,
      sponsorId: sponsor.id,
      targetType: 'player',
      targetId: player.id,
      targetName: player.fullName,
      category,
      amount,
      status: 'Approved',
      date: new Date().toISOString().split('T')[0],
      note
    });

    player.notifications.unshift({
      id: `NOTIF-${Date.now()}`,
      title: 'Individual Sponsorship Approved!',
      message: `${sponsor.sponsorName} sponsored â‚¹${amount.toLocaleString('en-IN')} towards your ${category}.`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'sponsorship'
    });

    saveToStorage(STORAGE_KEYS.SPONSORS, this.sponsors);
    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    if (this.currentUser && this.currentUser.id === sponsorId) {
      this.currentUser = { ...sponsor };
      saveToStorage(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }

    this.notify();
    return true;
  }

  // ==========================================
  // COMMUNITY LEAGUES & TOURNAMENTS
  // ==========================================

  public addLeague(
    leagueData: Omit<
      LeagueTournament,
      'id' | 'createdAt' | 'featured' | 'verified' |
      'addedByUserId' | 'addedByUserRole' | 'addedByUserName'
    >,
    author: {
      id: string;
      role: UserRole;
      name: string;
    }
  ): LeagueTournament {
    const newId = this.generateLeagueId();

    const newLeague: LeagueTournament = {
      ...leagueData,
      id: newId,
      addedByUserId: author.id,
      addedByUserRole: author.role,
      addedByUserName: author.name,
      featured: false,
      verified: true,
      createdAt: new Date().toISOString().split('T')[0]
    };

    this.leagues.unshift(newLeague);
    saveToStorage(STORAGE_KEYS.LEAGUES, this.leagues);

    this.notify();
    return newLeague;
  }

  // ==========================================
  // ADMIN ACTIONS
  // ==========================================

  public adminVerifyPlayer(
    playerId: string,
    approve: boolean
  ): boolean {
    const player = this.players.find(p => p.id === playerId);

    if (!player) return false;

    player.verification.adminVerified = approve;
    player.verification.badge = approve
      ? 'Verified Rural Athlete'
      : 'Aadhaar Verified';

    player.notifications.unshift({
      id: `NOTIF-${Date.now()}`,
      title: approve
        ? 'Official Athlete Badge Granted'
        : 'Verification Update',
      message: approve
        ? 'Congratulations! Your profile has been officially verified by the National Sports Scouting Desk.'
        : 'Your verification status was reviewed.',
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'verification'
    });

    saveToStorage(STORAGE_KEYS.PLAYERS, this.players);

    this.notify();
    return true;
  }

  public adminToggleFeatureLeague(leagueId: string): boolean {
    const league = this.leagues.find(l => l.id === leagueId);

    if (!league) return false;

    league.featured = !league.featured;
    saveToStorage(STORAGE_KEYS.LEAGUES, this.leagues);

    this.notify();
    return true;
  }

  // ==========================================
  // RESET DEMO DATA
  // ==========================================

  public resetDemoData(): void {
    localStorage.removeItem(STORAGE_KEYS.PLAYERS);
    localStorage.removeItem(STORAGE_KEYS.COACHES);
    localStorage.removeItem(STORAGE_KEYS.SPONSORS);
    localStorage.removeItem(STORAGE_KEYS.TEAMS);
    localStorage.removeItem(STORAGE_KEYS.LEAGUES);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);

    this.init();
    this.notify();
  }
}

export const store = new SportsConnectStore();
