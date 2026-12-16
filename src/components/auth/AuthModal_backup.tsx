import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  ShieldCheck,
  Award,
  Building2,
  CheckCircle2,
  AlertCircle,
  Camera,
  FileText,
  Lock,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  RotateCw,
  Smartphone,
  Mail,
  Phone,
  Fingerprint,
  Clock,
  ShieldAlert
} from 'lucide-react';
import { UserRole, SportType, SponsorshipCategory, AuthUser } from '../../types';
import { store } from '../../services/storage';
import { loginFirebaseAccount, registerFirebaseAccount } from '../../services/firebaseAccounts';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: UserRole;
  initialMode?: 'login' | 'register';
  onSuccess: () => void;
}

const SPORTS_LIST: SportType[] = [
  'Cricket',
  'Football',
  'Volleyball',
  'Kabaddi',
  'Athletics',
  'Hockey',
  'Badminton',
  'Basketball',
  'Kho-Kho',
  'Wrestling',
  'Other'
];

const SPONSORSHIP_CATEGORIES: SponsorshipCategory[] = [
  'Sports Equipment',
  'Jerseys',
  'Training Expenses',
  'Travel Expenses',
  'Tournament Registration',
  'Financial Support'
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialRole = 'player',
  initialMode = 'login',
  onSuccess
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Login Method Options: 'mobile' | 'email' | 'face' | 'password'
  const [loginMethod, setLoginMethod] = useState<'mobile' | 'email' | 'face' | 'password'>('mobile');
  const [loginMobile, setLoginMobile] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // OTP flow state
  const [loginStage, setLoginStage] = useState<'credentials' | 'otp'>('credentials');
  const [otpChannel, setOtpChannel] = useState<'mobile' | 'email' | 'credentials'>('mobile');
  const [userAwaitingOtp, setUserAwaitingOtp] = useState<AuthUser | null>(null);
  const [contactMasked, setContactMasked] = useState<string>('');
  const [generatedOtp, setGeneratedOtp] = useState<string>('');
  const [enteredOtp, setEnteredOtp] = useState<string>('');
  const [otpExpiryTimer, setOtpExpiryTimer] = useState<number>(120); // 2 minutes (120s) expiration
  const [resendCooldown, setResendCooldown] = useState<number>(30); // 30s resend cooldown
  const [otpFailedAttempts, setOtpFailedAttempts] = useState<number>(0); // Brute force protection
  const [isLockedOut, setIsLockedOut] = useState<boolean>(false);
  const [lockoutTimer, setLockoutTimer] = useState<number>(0);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState<boolean>(false);

  // Biometrics & Face Login
  const [faceScanningState, setFaceScanningState] = useState<'idle' | 'scanning' | 'success' | 'failed'>('idle');
  const [showFaceEnrollPrompt, setShowFaceEnrollPrompt] = useState<boolean>(false);
  const [justLoggedInUser, setJustLoggedInUser] = useState<AuthUser | null>(null);

  // Account Recovery Modal
  const [showRecoveryModal, setShowRecoveryModal] = useState<boolean>(false);
  const [recoveryContact, setRecoveryContact] = useState<string>('');
  const [recoveryNewPassword, setRecoveryNewPassword] = useState<string>('');
  const [recoveryStep, setRecoveryStep] = useState<'contact' | 'otp' | 'done'>('contact');
  const [recoveryOtp, setRecoveryOtp] = useState<string>('');
  const [enteredRecoveryOtp, setEnteredRecoveryOtp] = useState<string>('');

  // Common Registration fields
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('2005-01-01');
  const [calculatedAge, setCalculatedAge] = useState(21);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // User must choose their own password.
  const [confirmPassword, setConfirmPassword] = useState('');
  const [registrationOtp, setRegistrationOtp] = useState('');
  const [registrationOtpInput, setRegistrationOtpInput] = useState('');
  const [registrationMobileVerified, setRegistrationMobileVerified] = useState(false);
  const [certificateUrl, setCertificateUrl] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [state, setState] = useState('Karnataka');
  const [pincode, setPincode] = useState('');
  const [citizenshipVerified, setCitizenshipVerified] = useState(true);

  // Player physical & bio fields (Optional)
  const [height, setHeight] = useState('175 cm');
  const [weight, setWeight] = useState('68 kg');
  const [shortDescription, setShortDescription] = useState('Passionate grassroots athlete seeking competitive trials.');

  // Player specific sports details
  const [primarySport, setPrimarySport] = useState<SportType>('Kabaddi');
  const [multipleSports, setMultipleSports] = useState<SportType[]>(['Kabaddi']);
  const [playingPosition, setPlayingPosition] = useState('');
  const [experienceYears, setExperienceYears] = useState(4);
  const [skillLevel, setSkillLevel] = useState<'Grassroots' | 'District' | 'State' | 'National' | 'International'>('District');
  const [achievementsText, setAchievementsText] = useState('');
  const [previousTournamentsText, setPreviousTournamentsText] = useState('');

  // Media (OPTIONAL)
  const [photoUrl, setPhotoUrl] = useState('');
  const [certificateTitle, setCertificateTitle] = useState('');
  const [certificateLevel, setCertificateLevel] = useState('District');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  // Verification simulator
  const [aadhaarInput, setAadhaarInput] = useState('');
  const [aadhaarVerified, setAadhaarVerified] = useState(false);
  const [faceConsent, setFaceConsent] = useState(false);
  const [faceVerified, setFaceVerified] = useState(false);
  const [isVerifyingFace, setIsVerifyingFace] = useState(false);

  // Coach specific
  const [coachSpecialization, setCoachSpecialization] = useState<SportType>('Kabaddi');
  const [coachExperience, setCoachExperience] = useState(8);
  const [coachCertificate, setCoachCertificate] = useState('');
  const [coachAchievements, setCoachAchievements] = useState('');

  // Sponsor specific
  const [sponsorName, setSponsorName] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [sponsorshipCategory, setSponsorshipCategory] = useState<SponsorshipCategory>('Sports Equipment');
  const [organizationDetails, setOrganizationDetails] = useState('');

  // Auto calculate age whenever DOB changes
  useEffect(() => {
    if (dob) {
      const birthDate = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setCalculatedAge(Math.max(10, age));
    }
  }, [dob]);

  useEffect(() => {
    setSelectedRole(initialRole);
    setMode(initialRole === 'admin' ? 'login' : initialMode);
    setLoginStage('credentials');
    setUserAwaitingOtp(null);
    setGeneratedOtp('');
    setEnteredOtp('');
    setOtpExpiryTimer(120);
    setResendCooldown(30);
    setOtpFailedAttempts(0);
    setIsLockedOut(false);
    setFaceScanningState('idle');
    setShowFaceEnrollPrompt(false);
    setErrorMsg('');
    setSuccessMsg('');
  }, [initialRole, initialMode, isOpen]);

  // Expiration countdown (120s / 2 minutes)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (loginStage === 'otp' && otpExpiryTimer > 0) {
      timer = setTimeout(() => {
        setOtpExpiryTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [loginStage, otpExpiryTimer]);

  // Resend cooldown timer (30s)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (loginStage === 'otp' && resendCooldown > 0) {
      timer = setTimeout(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [loginStage, resendCooldown]);

  // Brute-force lockout countdown (60s)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLockedOut && lockoutTimer > 0) {
      timer = setTimeout(() => {
        setLockoutTimer((prev) => prev - 1);
      }, 1000);
    } else if (isLockedOut && lockoutTimer === 0) {
      setIsLockedOut(false);
      setOtpFailedAttempts(0);
      setErrorMsg('');
    }
    return () => clearTimeout(timer);
  }, [isLockedOut, lockoutTimer]);


  if (!isOpen) return null;

  // Next upcoming IDs preview
  const nextPlayerId = store.generatePlayerId();
  const nextCoachId = store.generateCoachId();
  const nextSponsorId = store.generateSponsorId();

  const handleSimulateFaceVerification = () => {
    if (!faceConsent) {
      setErrorMsg('Please grant consent for biometrical face validation.');
      return;
    }
    setIsVerifyingFace(true);
    setTimeout(() => {
      setIsVerifyingFace(false);
      setFaceVerified(true);
      setErrorMsg('');
    }, 1200);
  };

  const handleSimulateAadhaarVerify = () => {
    if (aadhaarInput.replace(/\D/g, '').length !== 12) {
      setErrorMsg('Enter exactly 12 digits for the demo format check.');
      return;
    }
    setAadhaarVerified(true);
    setErrorMsg('');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Option A: Mobile OTP Login
  const handleRequestMobileOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!loginMobile.trim()) {
      setErrorMsg('Please enter your 10-digit registered mobile number.');
      return;
    }

    const res = store.requestMobileOtp(loginMobile, selectedRole);
    if (!res.success || !res.user) {
      setErrorMsg(res.message);
      return;
    }

    setGeneratedOtp(res.otp!);
    setUserAwaitingOtp(res.user);
    setContactMasked(res.contactMasked!);
    setOtpExpiryTimer(120); // 2 minutes expiry
    setResendCooldown(30);  // 30s resend cooldown
    setOtpFailedAttempts(0);
    setEnteredOtp('');
    setOtpChannel('mobile');
    setLoginStage('otp');
    setSuccessMsg(`6-digit OTP sent to registered mobile: ${res.contactMasked}`);
  };

  // Option B: Email OTP Login
  const handleRequestEmailOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!loginEmail.trim()) {
      setErrorMsg('Please enter your registered email address.');
      return;
    }

    const res = store.requestEmailOtp(loginEmail, selectedRole);
    if (!res.success || !res.user) {
      setErrorMsg(res.message);
      return;
    }

    setGeneratedOtp(res.otp!);
    setUserAwaitingOtp(res.user);
    setContactMasked(res.contactMasked!);
    setOtpExpiryTimer(120); // 2 minutes expiry
    setResendCooldown(30);  // 30s resend cooldown
    setOtpFailedAttempts(0);
    setEnteredOtp('');
    setOtpChannel('email');
    setLoginStage('otp');
    setSuccessMsg(`6-digit OTP sent to registered email: ${res.contactMasked}`);
  };

  // Option C: Face Login (Biometric Passkeys)
  const handleLoginWithFace = () => {
    setErrorMsg('');
    setSuccessMsg('');
    setFaceScanningState('scanning');

    // Simulate authenticating against device biometric enclave / WebAuthn
    setTimeout(() => {
      const targetIdentifier = loginIdentifier || loginEmail || loginMobile || undefined;
      const res = store.verifyFaceLogin(targetIdentifier, selectedRole);

      if (res.success && res.user) {
        setFaceScanningState('success');
        setSuccessMsg(res.message);
        setTimeout(() => {
          onSuccess();
          onClose();
        }, 800);
      } else {
        setFaceScanningState('failed');
        setErrorMsg(res.message || 'Face authentication was not available for this device. Please log in with Mobile or Email OTP.');
      }
    }, 1200);
  };

  // Option D: ID & Password with 2FA OTP
  const handleRequestLoginOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!loginIdentifier.trim() || !loginPassword) {
      setErrorMsg('Please enter your identifier and password.');
      return;
    }

    try {
      const user = await loginFirebaseAccount(loginIdentifier, loginPassword, selectedRole);
      store.adoptFirebaseUser(user);
      setSuccessMsg(`Welcome back, ${('fullName' in user ? user.fullName : 'sponsorName' in user ? user.sponsorName : user.name) || user.email}!`);
      setTimeout(() => { onSuccess(); onClose(); }, 500);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Unable to sign in. Check your email and password.');
    }
  };

  // OTP Verification Handler (Common across Mobile, Email, and Password OTP)
  const handleVerifyLoginOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isLockedOut) {
      setErrorMsg(`Brute-force protection: Account locked. Please wait ${lockoutTimer}s before retrying.`);
      return;
    }

    if (otpExpiryTimer <= 0) {
      setErrorMsg('This OTP has expired after 2 minutes. Please click "Resend OTP" to generate a fresh verification code.');
      return;
    }

    if (!enteredOtp || enteredOtp.trim().length !== 6) {
      setErrorMsg('Please enter the complete 6-digit OTP code.');
      return;
    }

    if (enteredOtp.trim() !== generatedOtp.trim()) {
      const nextFailures = otpFailedAttempts + 1;
      setOtpFailedAttempts(nextFailures);

      if (nextFailures >= 5) {
        setIsLockedOut(true);
        setLockoutTimer(60);
        setErrorMsg('Brute-force protection triggered: 5 consecutive failed attempts. Locked out for 60 seconds.');
      } else {
        setErrorMsg(`Incorrect OTP code. ${5 - nextFailures} attempts remaining before temporary lockout.`);
      }
      return;
    }

    if (!userAwaitingOtp) {
      setErrorMsg('Session expired. Please restart login.');
      setLoginStage('credentials');
      return;
    }

    setIsVerifyingOtp(true);
    const result = store.completeLoginWithOtp(userAwaitingOtp);
    if (result.success) {
      setSuccessMsg(result.message);
      setJustLoggedInUser(userAwaitingOtp);

      // Check if user has biometric enrolled. If not, prompt enrollment.
      const isEnrolled = store.isBiometricEnrolled(userAwaitingOtp.id);
      if (!isEnrolled && selectedRole !== 'admin') {
        setTimeout(() => {
          setIsVerifyingOtp(false);
          setShowFaceEnrollPrompt(true);
        }, 500);
      } else {
        setTimeout(() => {
          setIsVerifyingOtp(false);
          onSuccess();
          onClose();
        }, 600);
      }
    } else {
      setIsVerifyingOtp(false);
      setErrorMsg(result.message);
    }
  };

  const handleResendOtp = () => {
    if (resendCooldown > 0) return;
    setErrorMsg('');
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpExpiryTimer(120); // Reset to 2 minutes
    setResendCooldown(30);  // 30s cooldown
    setOtpFailedAttempts(0);
    setSuccessMsg(`Fresh 6-digit verification OTP dispatched to ${contactMasked}!`);
  };

  const handleBackToLoginMethod = () => {
    setLoginStage('credentials');
    setErrorMsg('');
    setSuccessMsg('');
    setEnteredOtp('');
    setOtpFailedAttempts(0);
  };

  const handleRegisterBiometricsNow = () => {
    if (justLoggedInUser) {
      store.registerBiometrics(justLoggedInUser.id);
      setSuccessMsg('Biometric credentials registered! You can now use "Login with Face" on this device.');
      setTimeout(() => {
        setShowFaceEnrollPrompt(false);
        onSuccess();
        onClose();
      }, 900);
    } else {
      setShowFaceEnrollPrompt(false);
      onSuccess();
      onClose();
    }
  };

  // Account Recovery / Forgot Password handlers
  const handleRequestRecoveryOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!recoveryContact.trim()) {
      setErrorMsg('Please enter your registered email or mobile number.');
      return;
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setRecoveryOtp(code);
    setRecoveryStep('otp');
    setSuccessMsg(`Verification OTP sent for password recovery! Code: ${code}`);
  };

  const handleVerifyRecoveryOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredRecoveryOtp.trim() !== recoveryOtp.trim()) {
      setErrorMsg('Invalid recovery OTP code.');
      return;
    }
    setRecoveryStep('done');
    setErrorMsg('');
  };

  const handleCompletePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryNewPassword || recoveryNewPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters.');
      return;
    }
    const res = store.resetPasswordWithOtp(recoveryContact, recoveryNewPassword);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        setShowRecoveryModal(false);
        setRecoveryStep('contact');
        setRecoveryContact('');
        setRecoveryNewPassword('');
        setEnteredRecoveryOtp('');
      }, 1200);
    } else {
      setErrorMsg(res.message);
    }
  };

  const fillDemoCredentials = (role: UserRole) => {
  setSelectedRole(role);
  setMode('login');
  setLoginStage('credentials');
  setEnteredOtp('');
  setUserAwaitingOtp(null);
  setErrorMsg('');
  setSuccessMsg('');

  // Do not expose hardcoded demo credentials.
  setLoginIdentifier('');
  setLoginPassword('');
  setLoginEmail('');
  setLoginMobile('');
};
  // Demo-only registration OTP. This does not send a real SMS.
  const handleGenerateRegistrationOtp = () => {
    // Accept 10-digit Indian mobile numbers, with or without +91 country code.
    const digits = mobile.replace(/\D/g, '');
    const indianMobile =
      digits.length === 12 && digits.startsWith('91')
        ? digits.slice(2)
        : digits;

    if (!/^[6-9]\d{9}$/.test(indianMobile)) {
      setErrorMsg('Enter a valid 10-digit Indian mobile number.');
      setSuccessMsg('');
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setRegistrationOtp(code);
    setRegistrationOtpInput('');
    setRegistrationMobileVerified(false);
    setErrorMsg('');
    setSuccessMsg('Demo OTP generated below. No SMS has been sent.');
  };

  const handleVerifyRegistrationOtp = () => {
    if (registrationOtp && registrationOtpInput.trim() === registrationOtp) {
      setRegistrationMobileVerified(true);
      setErrorMsg('');
      setSuccessMsg('Mobile number demo-verified.');
    } else {
      setRegistrationMobileVerified(false);
      setErrorMsg('Incorrect demo OTP. Please check the code and try again.');
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (selectedRole === 'admin') {
      setErrorMsg('Admin accounts cannot be self-registered. Please login with authorized credentials.');
      return;
    }

    if (selectedRole === 'player') {
      if (!fullName.trim() || !address.trim() || !mobile.trim() || !email.trim() || !password) {
        setErrorMsg('Please complete Full Name, Village/City, Mobile, Email and Password.');
        return;
      }
      if (password.length < 6) {
        setErrorMsg('Password must contain at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Password and Confirm Password do not match.');
        return;
      }
      if (!registrationMobileVerified) {
        setErrorMsg('Please complete the mobile demo OTP verification.');
        return;
      }
      if (!aadhaarVerified) {
        setErrorMsg('Please complete the Aadhaar number demo-check.');
        return;
      }

      const masked = `XXXX-XXXX-${aadhaarInput.replace(/\D/g, '').slice(-4)}`;

      const certs = certificateTitle ? [{
        id: `CERT-${Date.now()}`,
        title: certificateTitle,
        sport: primarySport,
        issuedBy: `${district} Sports Authority`,
        year: '2025',
        level: certificateLevel,
        url: certificateUrl.trim(),
        verified: false
      }] : [];

      const vids = videoTitle ? [{
        id: `VID-${Date.now()}`,
        title: videoTitle,
        sport: primarySport,
        duration: '1:30',
        videoUrl: videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnailUrl: '/src/assets/images/hero_rural_sports_1793884682647.jpg',
        uploadDate: new Date().toISOString().split('T')[0],
        views: 1,
        description: 'Uploaded during registration'
      }] : [];

      const newPlayer = store.registerPlayer({
        fullName,
        dob,
        age: calculatedAge,
        gender,
        mobile,
        email,
        password,
        address: address.trim(),
        district: district.trim() || address.trim(),
        state: state.trim() || 'Karnataka',
        pincode: pincode || '',
        citizenshipVerified: false,
        primarySport,
        multipleSports: [primarySport],
        secondarySports: [],
        playingPosition: 'Not specified',
        experienceYears: 0,
        skillLevel: 'Grassroots',
        height: '',
        weight: '',
        shortDescription: '',
        achievements: achievementsText ? achievementsText.split('\n').map((v) => v.trim()).filter(Boolean) : [],
        previousTournaments: previousTournamentsText ? previousTournamentsText.split('\n').map((v) => v.trim()).filter(Boolean) : [],
        photoUrl: photoUrl.trim() || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
        certificates: certs,
        videos: [],
        verification: {
          faceVerified,
          aadhaarVerified,
          aadhaarMasked: masked,
          ageVerified: true,
          adminVerified: false,
          badge: aadhaarVerified ? 'Aadhaar Demo-Checked' : 'Registered Athlete'
        },
        profileCompletion: 55
      });
      try {
        const firebaseUser = await registerFirebaseAccount('player', email, password, { ...newPlayer, password: undefined } as unknown as Record<string, unknown>);
        store.adoptFirebaseUser(firebaseUser);
        Object.assign(newPlayer, firebaseUser);
      } catch (error) {
        setErrorMsg(error instanceof Error ? error.message : 'Firebase registration failed.');
        return;
      }

      setSuccessMsg(`Welcome, ${newPlayer.fullName}! Your Player ID is ${newPlayer.id}.`);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 700);
    } else if (selectedRole === 'coach') {
      if (!fullName || !mobile || !email || !district) {
        setErrorMsg('Please complete required details: Name, Mobile, Email, District.');
        return;
      }

      const newCoach = store.registerCoach({
        fullName,
        dob,
        age: calculatedAge,
        gender,
        mobile,
        email,
        password,
        address: address || 'Sports Complex, Rural Tehsil',
        district,
        state,
        sportsSpecialization: coachSpecialization,
        coachingExperienceYears: coachExperience,
        certificates: coachCertificate ? [{
          id: `COACH-CERT-${Date.now()}`,
          name: coachCertificate,
          issuer: 'National Sports Institute',
          year: '2022'
        }] : [],
        previousAchievements: coachAchievements ? coachAchievements.split('\n').filter(Boolean) : ['Grassroots Team Mentor'],
        photoUrl: photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        // New coach accounts must remain unverified until admin review.
        verified: false,
        aadhaarMasked: '',
        bio: `Grassroots coach specialized in ${coachSpecialization} with ${coachExperience} years of mentoring rural sports talent.`
      });
      try {
        const firebaseUser = await registerFirebaseAccount('coach', email, password, { ...newCoach, password: undefined } as unknown as Record<string, unknown>);
        store.adoptFirebaseUser(firebaseUser);
        Object.assign(newCoach, firebaseUser);
      } catch (error) {
        setErrorMsg(error instanceof Error ? error.message : 'Firebase registration failed.');
        return;
      }

      setSuccessMsg(`Coach profile created! Your Coach ID is ${newCoach.id}.`);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 700);
    } else if (selectedRole === 'sponsor') {
      if (!sponsorName || !organizationName || !contactPerson || !email) {
        setErrorMsg('Please fill in Sponsor Name, Organization, Contact Person, and Email.');
        return;
      }

      const newSponsor = store.registerSponsor({
        sponsorName,
        organizationName,
        contactPerson,
        mobile,
        email,
        password,
        address: address || 'Corporate Headquarters',
        district: district || 'Metropolitan Area',
        state: state || 'Maharashtra',
        category: sponsorshipCategory,
        organizationDetails: organizationDetails || 'Dedicated to supporting grassroots rural Indian sporting talent.',
        // New sponsor accounts must remain unverified until admin review.
        verified: false
      });
      try {
        const firebaseUser = await registerFirebaseAccount('sponsor', email, password, { ...newSponsor, password: undefined } as unknown as Record<string, unknown>);
        store.adoptFirebaseUser(firebaseUser);
        Object.assign(newSponsor, firebaseUser);
      } catch (error) {
        setErrorMsg(error instanceof Error ? error.message : 'Firebase registration failed.');
        return;
      }

      setSuccessMsg(`Sponsor profile initialized! Your Sponsor ID is ${newSponsor.id}.`);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 700);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-6">

        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/0E04EC18-4379-4E11-AD48-05BEF90339B9_8b6a74c5.png"
              alt="LOCO SPORTS EXPO Logo"
              className="w-10 h-10 object-contain drop-shadow"
            />
            <div>
              <h2 className="text-lg font-bold text-white uppercase font-display tracking-tight">
                {selectedRole.toUpperCase()} PORTAL
              </h2>
              <p className="text-xs text-neutral-400">
                {mode === 'login' ? 'Access your sports management console' : 'Register for automated unique ID & verification'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Portal Selector Bar */}
        <div className="grid grid-cols-4 p-2 bg-neutral-950/70 border-b border-neutral-800 gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => { setSelectedRole('player'); setLoginStage('credentials'); setErrorMsg(''); }}
            className={`py-2 px-2 rounded-lg font-semibold transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer ${
              selectedRole === 'player'
                ? 'bg-emerald-500 text-neutral-950 shadow-md'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>PLAYER</span>
          </button>

          <button
            type="button"
            onClick={() => { setSelectedRole('coach'); setLoginStage('credentials'); setErrorMsg(''); }}
            className={`py-2 px-2 rounded-lg font-semibold transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer ${
              selectedRole === 'coach'
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>COACH</span>
          </button>

          <button
            type="button"
            onClick={() => { setSelectedRole('sponsor'); setLoginStage('credentials'); setErrorMsg(''); }}
            className={`py-2 px-2 rounded-lg font-semibold transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer ${
              selectedRole === 'sponsor'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>SPONSOR</span>
          </button>

          <button
            type="button"
            onClick={() => { setSelectedRole('admin'); setMode('login'); setLoginStage('credentials'); setErrorMsg(''); }}
            className={`py-2 px-2 rounded-lg font-semibold transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer ${
              selectedRole === 'admin'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-rose-400 hover:text-white hover:bg-rose-950/40'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ADMIN</span>
          </button>
        </div>

        {/* Login / Register Toggle (Admin is login only) */}
        {selectedRole !== 'admin' && (
          <div className="flex border-b border-neutral-800 bg-neutral-900/50">
            <button
              type="button"
              onClick={() => { setMode('login'); setLoginStage('credentials'); setErrorMsg(''); }}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider text-center border-b-2 transition cursor-pointer ${
                mode === 'login'
                  ? 'border-amber-400 text-amber-400 bg-amber-400/5'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Sign In to {selectedRole.toUpperCase()} Account
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setLoginStage('credentials'); setErrorMsg(''); }}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider text-center border-b-2 transition cursor-pointer ${
                mode === 'register'
                  ? 'border-amber-400 text-amber-400 bg-amber-400/5'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Create New {selectedRole.toUpperCase()} Profile
            </button>
          </div>
        )}

        {/* Demo Fast Fill Pill */}
        <div className="px-6 pt-3 pb-1 flex items-center justify-between text-xs bg-neutral-950/40 border-b border-neutral-800/60">
          <span className="text-neutral-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Evaluation Fast-Access:
          </span>
          <button
            type="button"
            onClick={() => fillDemoCredentials(selectedRole)}
            className="text-amber-400 hover:underline font-semibold"
          >
            Fill Demo {selectedRole.toUpperCase()} Credentials
          </button>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Body content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {mode === 'login' ? (
            loginStage === 'credentials' ? (
              /* LOGIN CREDENTIALS / METHOD SELECTION */
              <div className="space-y-4 max-w-lg mx-auto py-2">
                {selectedRole === 'admin' && (
                  <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-neutral-300 mb-2">
                    <div className="font-semibold text-rose-400 mb-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" /> Official Management Portal
                    </div>
                    Restricted to authorized platform administrators. Public self-registration is disabled.
                    Use the administrator email and password provisioned through Firebase Authentication.
                  </div>
                )}

                {/* Sub-Tabs: Login Methods */}
                <div className="grid grid-cols-4 p-1.5 bg-neutral-950 border border-neutral-800 rounded-xl text-xs gap-1">
                  <button
                    type="button"
                    onClick={() => { setLoginMethod('mobile'); setErrorMsg(''); }}
                    className={`py-2 px-1 rounded-lg font-semibold transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      loginMethod === 'mobile'
                        ? 'bg-amber-400 text-neutral-950 shadow-sm'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span className="text-[11px]">Mobile OTP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setLoginMethod('email'); setErrorMsg(''); }}
                    className={`py-2 px-1 rounded-lg font-semibold transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      loginMethod === 'email'
                        ? 'bg-amber-400 text-neutral-950 shadow-sm'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span className="text-[11px]">Email OTP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setLoginMethod('face'); setErrorMsg(''); }}
                    className={`py-2 px-1 rounded-lg font-semibold transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      loginMethod === 'face'
                        ? 'bg-emerald-500 text-neutral-950 shadow-sm'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }`}
                  >
                    <Fingerprint className="w-3.5 h-3.5" />
                    <span className="text-[11px]">Login with Face</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setLoginMethod('password'); setErrorMsg(''); }}
                    className={`py-2 px-1 rounded-lg font-semibold transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      loginMethod === 'password'
                        ? 'bg-amber-400 text-neutral-950 shadow-sm'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span className="text-[11px]">Password + 2FA</span>
                  </button>
                </div>

                {/* METHOD A: MOBILE OTP LOGIN */}
                {loginMethod === 'mobile' && (
                  <form onSubmit={handleRequestMobileOtp} className="space-y-4 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800">
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-300">
                      <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        <strong>Mobile OTP Authentication:</strong> Enter your 10-digit registered mobile number. A 6-digit OTP (valid for 2 minutes) will be sent for instant authentication.
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                          Registered Mobile Number
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            if (selectedRole === 'admin') setLoginMobile('');
                            else if (selectedRole === 'player') setLoginMobile('+91 98765 43210');
                            else if (selectedRole === 'coach') setLoginMobile('+91 98123 45678');
                            else setLoginMobile('+91 98200 11223');
                          }}
                          className="text-[10px] text-amber-400 hover:underline font-semibold"
                        >
                          Auto-Fill Demo Number
                        </button>
                      </div>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3 top-3 text-neutral-500" />
                        <input
                          type="tel"
                          required
                          value={loginMobile}
                          onChange={(e) => setLoginMobile(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-700 text-white text-sm focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 text-sm font-bold uppercase tracking-wider rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Send 6-Digit Mobile OTP</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {/* METHOD B: EMAIL OTP LOGIN */}
                {loginMethod === 'email' && (
                  <form onSubmit={handleRequestEmailOtp} className="space-y-4 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800">
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-300">
                      <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        <strong>Email OTP Authentication:</strong> Enter your registered email address to receive a secure 6-digit one-time passcode.
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                          Registered Email Address
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            if (selectedRole === 'admin') setLoginEmail('');
                            else if (selectedRole === 'player') setLoginEmail('rameshwar.yadav@ruralconnect.in');
                            else if (selectedRole === 'coach') setLoginEmail('baldev.hooda@coachmail.in');
                            else setLoginEmail('csr@grameenkhel.org');
                          }}
                          className="text-[10px] text-amber-400 hover:underline font-semibold"
                        >
                          Auto-Fill Demo Email
                        </button>
                      </div>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3 top-3 text-neutral-500" />
                        <input
                          type="email"
                          required
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="your.email@ruralconnect.in"
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-700 text-white text-sm focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 text-sm font-bold uppercase tracking-wider rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Send 6-Digit Email OTP</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {/* METHOD C: FACE LOGIN (BIOMETRIC PASSKEYS) */}
                {loginMethod === 'face' && (
                  <div className="space-y-4 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800 text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center relative overflow-hidden">
                      <Fingerprint className={`w-10 h-10 text-emerald-400 ${faceScanningState === 'scanning' ? 'animate-pulse' : ''}`} />
                      {faceScanningState === 'scanning' && (
                        <div className="absolute inset-0 bg-emerald-500/20 animate-ping rounded-full pointer-events-none" />
                      )}
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-white uppercase tracking-wide">
                        Login with Face / Biometrics
                      </h4>
                      <p className="text-xs text-neutral-400 max-w-sm mx-auto mt-1">
                        Device-supported biometric authentication and passkeys. Works seamlessly across compatible Android, iOS (Face ID) and desktop devices (Windows Hello, macOS Touch ID).
                      </p>
                    </div>

                    <div className="p-2.5 bg-neutral-950 rounded-lg border border-neutral-800 text-[11px] text-neutral-400 flex items-center justify-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Zero Raw Image Storage: Raw facial data never leaves your device hardware.</span>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={handleLoginWithFace}
                        disabled={faceScanningState === 'scanning'}
                        className="w-full py-3 text-sm font-bold uppercase tracking-wider rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-neutral-950 shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {faceScanningState === 'scanning' ? (
                          <span className="flex items-center gap-2">
                            <RotateCw className="w-4 h-4 animate-spin" />
                            Authenticating Biometric Sensor...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Fingerprint className="w-4 h-4" />
                            Login with Face
                          </span>
                        )}
                      </button>

                      <div className="text-[11px] text-neutral-500">
                        Face authentication unavailable on this device?{' '}
                        <button
                          type="button"
                          onClick={() => setLoginMethod('mobile')}
                          className="text-amber-400 hover:underline font-semibold"
                        >
                          Use Mobile OTP
                        </button>
                        {' or '}
                        <button
                          type="button"
                          onClick={() => setLoginMethod('email')}
                          className="text-amber-400 hover:underline font-semibold"
                        >
                          Email OTP
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* METHOD D: ID & PASSWORD + 2FA OTP */}
                {loginMethod === 'password' && (
                  <form onSubmit={handleRequestLoginOtp} className="space-y-4 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800">
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-300">
                      <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>
                        <strong>Credential + 2FA Login:</strong> Enter your Unique ID or registered email along with your password.
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1 uppercase tracking-wider">
                        {selectedRole === 'player' && 'Player ID, Email, or Mobile'}
                        {selectedRole === 'coach' && 'Coach ID, Email, or Mobile'}
                        {selectedRole === 'sponsor' && 'Sponsor ID, Email, or Organization'}
                        {selectedRole === 'admin' && 'Admin Official Email'}
                      </label>
                      <input
                        type="text"
                        required
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        placeholder={
                          selectedRole === 'player'
                            ? 'e.g. PLY0001 or ramu@ruralconnect.in'
                            : selectedRole === 'coach'
                            ? 'e.g. CCH0001 or baldev.hooda@coachmail.in'
                            : selectedRole === 'sponsor'
                            ? 'e.g. SPN0001 or csr@grameenkhel.org'
                            : 'authorized administrator email'
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-700 text-white text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowRecoveryModal(true)}
                          className="text-[10px] text-neutral-400 hover:text-amber-400 hover:underline"
                        >
                          Forgot Password?
                        </button>
                      </div>
                      <input
                        type="password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-700 text-white text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 mt-2 text-sm font-bold uppercase tracking-wider rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Proceed to 2FA OTP</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            ) : (
              /* STEP 2: 6-DIGIT OTP VERIFICATION WITH 2-MINUTE EXPIRY & BRUTE-FORCE PROTECTION */
              <form onSubmit={handleVerifyLoginOtp} className="space-y-4 max-w-md mx-auto py-2">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800">
                  <button
                    type="button"
                    onClick={handleBackToLoginMethod}
                    className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Change Login Option</span>
                  </button>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                    <KeyRound className="w-3.5 h-3.5" /> 6-Digit OTP Verification
                  </span>
                </div>

                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto mb-1">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-white uppercase tracking-wide">
                    Verify Your Identity
                  </h4>
                  <p className="text-xs text-neutral-400">
                    6-digit verification OTP has been dispatched to:
                  </p>
                  <div className="inline-block mt-1 px-3 py-1 bg-neutral-950 border border-neutral-700 rounded-md font-mono text-xs text-amber-300 font-semibold">
                    {contactMasked}
                  </div>
                </div>

                {/* Simulated SMS & Email Gateway with 1-Click Auto Fill */}
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-neutral-950 to-emerald-950/40 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <Smartphone className="w-3.5 h-3.5" /> Simulated {otpChannel.toUpperCase()} Gateway
                    </span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full uppercase tracking-wider font-mono font-semibold">
                      DISPATCHED
                    </span>
                  </div>
                  <div className="text-xs text-neutral-300 flex items-center justify-between gap-3">
                    <div>
                      One-Time Code: <span className="font-mono font-bold text-base text-amber-400 tracking-wider">{generatedOtp}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEnteredOtp(generatedOtp)}
                      className="px-2.5 py-1 text-[11px] font-bold bg-amber-400 hover:bg-amber-300 text-neutral-950 rounded-md shadow transition cursor-pointer"
                    >
                      Auto-fill OTP
                    </button>
                  </div>
                </div>

                {/* Expiry & Brute Force Warning Badges */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-neutral-500 block uppercase">OTP Expiration</span>
                      <span className={`font-mono font-bold text-xs ${otpExpiryTimer <= 20 ? 'text-rose-400' : 'text-amber-300'}`}>
                        {otpExpiryTimer > 0 ? formatTime(otpExpiryTimer) : 'Expired (2m)'}
                      </span>
                    </div>
                  </div>

                  <div className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 flex items-center gap-2">
                    <ShieldAlert className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-neutral-500 block uppercase">Brute-Force Guard</span>
                      <span className="font-mono text-xs text-neutral-300">
                        {isLockedOut ? `Locked (${lockoutTimer}s)` : `${5 - otpFailedAttempts} attempts left`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 6-Digit OTP Input */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wider text-center">
                    Enter 6-Digit Verification Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    autoFocus
                    required
                    disabled={isLockedOut || otpExpiryTimer <= 0}
                    value={enteredOtp}
                    onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="â€¢â€¢â€¢â€¢â€¢â€¢"
                    className="w-full text-center text-2xl font-mono tracking-[0.5em] py-3 rounded-xl bg-neutral-950 border border-neutral-700 text-amber-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 disabled:opacity-40"
                  />
                </div>

                {/* Resend and Countdown */}
                <div className="flex items-center justify-between text-xs text-neutral-400 px-1">
                  <span>Didn't receive the OTP?</span>
                  {resendCooldown > 0 ? (
                    <span className="text-neutral-500 font-mono text-[11px]">
                      Resend in <strong className="text-neutral-300">{resendCooldown}s</strong>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-amber-400 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCw className="w-3 h-3" /> Resend OTP
                    </button>
                  )}
                </div>

                {/* Verify & Enter Button */}
                <button
                  type="submit"
                  disabled={isVerifyingOtp || enteredOtp.length !== 6 || isLockedOut || otpExpiryTimer <= 0}
                  className="w-full py-3 text-sm font-bold uppercase tracking-wider rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-neutral-950 shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isVerifyingOtp ? (
                    <span>Verifying Code & Logging In...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verify OTP & Access {selectedRole.toUpperCase()} Portal</span>
                    </>
                  )}
                </button>
              </form>
            )
          ) : (
            /* REGISTRATION FORM (Role Specific) */
            <form onSubmit={handleRegister} className="space-y-6">

              {/* ID Preview Box */}
              <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <span className="text-neutral-400">Your Auto-Generated Unique Identifier:</span>
                  <div className="text-base font-bold font-mono text-amber-400">
                    {selectedRole === 'player' && nextPlayerId}
                    {selectedRole === 'coach' && nextCoachId}
                    {selectedRole === 'sponsor' && nextSponsorId}
                  </div>
                </div>
                <div className="text-[11px] text-neutral-500 text-right">
                  System guaranteed unique<br />Zero duplication protocol
                </div>
              </div>

              {/* SECTION A: SIMPLIFIED PLAYER REGISTRATION */}
              {selectedRole === 'player' && (
                <div className="space-y-5 text-xs">
                  <section className="space-y-3">
                    <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">Player Details</h3>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Place (Village / City) *</label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Enter your village or city"
                        className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Mobile Number *</label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="tel"
                          required
                          value={mobile}
                          onChange={(e) => {
                            setMobile(e.target.value);
                            setRegistrationMobileVerified(false);
                            setRegistrationOtp('');
                            setRegistrationOtpInput('');
                          }}
                          placeholder="+91 98765 43210"
                          className="flex-1 px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                        />
                        <button
                          type="button"
                          onClick={handleGenerateRegistrationOtp}
                          className="px-4 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white font-semibold"
                        >
                          Generate Demo OTP
                        </button>
                      </div>
                      {registrationOtp && (
                        <div className="mt-2 p-3 rounded-lg bg-neutral-950 border border-neutral-800 space-y-2">
                          <p className="text-amber-300">Demo OTP: <strong className="font-mono text-base">{registrationOtp}</strong></p>
                          <p className="text-neutral-500">Demo only â€” no SMS is sent.</p>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={6}
                              value={registrationOtpInput}
                              onChange={(e) => setRegistrationOtpInput(e.target.value.replace(/\D/g, ''))}
                              placeholder="Enter 6-digit OTP"
                              className="min-w-0 flex-1 px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-white"
                            />
                            <button
                              type="button"
                              onClick={handleVerifyRegistrationOtp}
                              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
                            >
                              Verify
                            </button>
                          </div>
                          {registrationMobileVerified && <p className="text-emerald-400">Mobile demo-verified âœ“</p>}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-neutral-300 mb-1">Password *</label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="At least 6 characters"
                          className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-neutral-300 mb-1">Confirm Password *</label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter password"
                          className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                        />
                      </div>
                    </div>
                  </section>

                  <section className="border-t border-neutral-800 pt-4 space-y-3">
                    <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">Aadhaar Number Check</h3>
                    <p className="text-neutral-400">
                      Demo-only format check. This does not contact UIDAI or verify Aadhaar identity. The full number is not saved in the player profile.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={12}
                        value={aadhaarInput}
                        onChange={(e) => {
                          setAadhaarInput(e.target.value.replace(/\D/g, '').slice(0, 12));
                          setAadhaarVerified(false);
                        }}
                        placeholder="Enter 12-digit Aadhaar number"
                        className="flex-1 px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                      <button
                        type="button"
                        onClick={handleSimulateAadhaarVerify}
                        disabled={aadhaarVerified}
                        className="px-4 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 disabled:opacity-60 text-white font-semibold"
                      >
                        {aadhaarVerified ? 'Format Checked âœ“' : 'Check Number'}
                      </button>
                    </div>
                  </section>

                  <section className="border-t border-neutral-800 pt-4 space-y-3">
                    <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">Sports Information</h3>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Which sport do you play? *</label>
                      <select
                        required
                        value={primarySport}
                        onChange={(e) => setPrimarySport(e.target.value as SportType)}
                        className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      >
                        {SPORTS_LIST.map((sport) => <option key={sport} value={sport}>{sport}</option>)}
                      </select>
                    </div>
                  </section>

                  <section className="border-t border-neutral-800 pt-4 space-y-3">
                    <div>
                      <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">Achievements & Awards (Optional)</h3>
                      <p className="text-neutral-500 mt-1">Add medals, awards or tournament participation. You can leave this blank and update it later.</p>
                    </div>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Achievements / Awards</label>
                      <textarea
                        rows={2}
                        value={achievementsText}
                        onChange={(e) => setAchievementsText(e.target.value)}
                        placeholder="Example: Gold medal â€” District Athletics Meet"
                        className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Tournament Participation</label>
                      <textarea
                        rows={2}
                        value={previousTournamentsText}
                        onChange={(e) => setPreviousTournamentsText(e.target.value)}
                        placeholder="List tournaments you have participated in"
                        className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Certificate Title (Optional)</label>
                      <input
                        type="text"
                        value={certificateTitle}
                        onChange={(e) => setCertificateTitle(e.target.value)}
                        placeholder="Name of your sports certificate"
                        className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>
                    {certificateTitle && (
                      <div>
                        <label className="block font-semibold text-neutral-300 mb-1">Certificate Link (Optional)</label>
                        <input
                          type="url"
                          value={certificateUrl}
                          onChange={(e) => setCertificateUrl(e.target.value)}
                          placeholder="Paste a link to your certificate"
                          className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                        />
                      </div>
                    )}
                  </section>
                </div>
              )}

              {/* SECTION B: COACH REGISTRATION */}
              {selectedRole === 'coach' && (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Coach Full Name *</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Baldev Singh Hooda"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Sports Specialization *</label>
                      <select
                        value={coachSpecialization}
                        onChange={(e) => setCoachSpecialization(e.target.value as SportType)}
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      >
                        {SPORTS_LIST.map((sport) => (
                          <option key={sport} value={sport}>{sport}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="+91 94160 11223"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="coach@ruralacademy.in"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Coaching Experience (Years) *</label>
                      <input
                        type="number"
                        min={1}
                        max={45}
                        value={coachExperience}
                        onChange={(e) => setCoachExperience(parseInt(e.target.value, 10) || 1)}
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Coaching Certificates / NIS</label>
                      <input
                        type="text"
                        value={coachCertificate}
                        onChange={(e) => setCoachCertificate(e.target.value)}
                        placeholder="e.g. NIS Patiala Diploma / AKFI Level 2"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">District *</label>
                      <input
                        type="text"
                        required
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder="e.g. Sonipat"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">State *</label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        placeholder="e.g. Haryana"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-neutral-300 mb-1">Key Achievements & Produced Athletes</label>
                      <textarea
                        rows={2}
                        value={coachAchievements}
                        onChange={(e) => setCoachAchievements(e.target.value)}
                        placeholder="e.g. Mentored 4 state level players, trained district champions"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION C: SPONSOR REGISTRATION */}
              {selectedRole === 'sponsor' && (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Sponsor Brand / Initiative Name *</label>
                      <input
                        type="text"
                        required
                        value={sponsorName}
                        onChange={(e) => setSponsorName(e.target.value)}
                        placeholder="e.g. Grameen Khel CSR Trust"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Organization / Company Name *</label>
                      <input
                        type="text"
                        required
                        value={organizationName}
                        onChange={(e) => setOrganizationName(e.target.value)}
                        placeholder="e.g. Bharat Agro Infrastructure Ltd."
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Contact Person Name *</label>
                      <input
                        type="text"
                        required
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        placeholder="e.g. Vikramaditya Singhania"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="csr@corporatesports.org"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Primary Sponsorship Category *</label>
                      <select
                        value={sponsorshipCategory}
                        onChange={(e) => setSponsorshipCategory(e.target.value as SponsorshipCategory)}
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      >
                        {SPONSORSHIP_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Mobile Contact *</label>
                      <input
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="+91 98110 55443"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-neutral-300 mb-1">Organization Mission & CSR Focus</label>
                      <textarea
                        rows={2}
                        value={organizationDetails}
                        onChange={(e) => setOrganizationDetails(e.target.value)}
                        placeholder="Tell rural coaches and players about your funding focus, grants, or equipment donations..."
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2 border-t border-neutral-800">
                <button
                  type="submit"
                  className="w-full py-3 text-sm font-bold uppercase tracking-wider rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2"
                >
                  <span>Complete {selectedRole.toUpperCase()} Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* POST-LOGIN BIOMETRIC ENROLLMENT PROMPT */}
        {showFaceEnrollPrompt && (
          <div className="absolute inset-0 z-50 bg-neutral-950/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <Fingerprint className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white uppercase tracking-wide">
                  Register Face / Biometric Login
                </h4>
                <p className="text-xs text-neutral-400 mt-1">
                  Enable fast, passwordless 1-click sign-in on this device using Android Biometrics, iOS Face ID, or Windows Hello. Raw facial data is never stored on servers.
                </p>
              </div>
              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleRegisterBiometricsNow}
                  className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-neutral-950 text-xs font-bold rounded-lg uppercase tracking-wider shadow cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Fingerprint className="w-4 h-4" />
                  <span>Register Biometric Passkey</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowFaceEnrollPrompt(false);
                    onSuccess();
                    onClose();
                  }}
                  className="w-full py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Skip for Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ACCOUNT RECOVERY / PASSWORD RESET MODAL */}
        {showRecoveryModal && (
          <div className="absolute inset-0 z-50 bg-neutral-950/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 max-w-md w-full text-xs space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <h4 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-amber-400" />
                  <span>Account Password Recovery</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setShowRecoveryModal(false)}
                  className="text-neutral-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {recoveryStep === 'contact' && (
                <form onSubmit={handleRequestRecoveryOtp} className="space-y-3">
                  <p className="text-neutral-400 text-[11px]">
                    Enter your registered email address or mobile number to receive a secure recovery OTP.
                  </p>
                  <div>
                    <label className="block font-semibold text-neutral-300 mb-1">Email or Mobile Number</label>
                    <input
                      type="text"
                      required
                      value={recoveryContact}
                      onChange={(e) => setRecoveryContact(e.target.value)}
                      placeholder="Enter your registered email or mobile number"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold rounded-lg cursor-pointer"
                  >
                    Send Recovery OTP
                  </button>
                </form>
              )}

              {recoveryStep === 'otp' && (
                <form onSubmit={handleVerifyRecoveryOtp} className="space-y-3">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px]">
                    Simulated Recovery OTP: <strong className="font-mono text-amber-300 text-sm ml-1">{recoveryOtp}</strong>
                  </div>
                  <div>
                    <label className="block font-semibold text-neutral-300 mb-1">Enter 6-Digit Code</label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={enteredRecoveryOtp}
                      onChange={(e) => setEnteredRecoveryOtp(e.target.value)}
                      placeholder="â€¢â€¢â€¢â€¢â€¢â€¢"
                      className="w-full text-center font-mono text-lg py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-amber-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-lg cursor-pointer"
                  >
                    Verify Recovery OTP
                  </button>
                </form>
              )}

              {recoveryStep === 'done' && (
                <form onSubmit={handleCompletePasswordReset} className="space-y-3">
                  <p className="text-neutral-400 text-[11px]">
                    Identity verified! Choose a new password for your account.
                  </p>
                  <div>
                    <label className="block font-semibold text-neutral-300 mb-1">New Password (Min. 6 chars)</label>
                    <input
                      type="password"
                      required
                      value={recoveryNewPassword}
                      onChange={(e) => setRecoveryNewPassword(e.target.value)}
                      placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold rounded-lg cursor-pointer"
                  >
                    Save New Password
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
