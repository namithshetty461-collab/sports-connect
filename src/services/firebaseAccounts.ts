import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, runTransaction, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import type { AuthUser, UserRole } from '../types';

const COLLECTION: Record<Exclude<UserRole, 'admin'>, string> = {
  player: 'players', coach: 'coaches', sponsor: 'sponsors'
};
const PREFIX: Record<Exclude<UserRole, 'admin'>, string> = {
  player: 'PLY', coach: 'CCH', sponsor: 'SPN'
};

async function nextPublicId(role: Exclude<UserRole, 'admin'>): Promise<string> {
  return runTransaction(db, async (tx) => {
    const ref = doc(db, 'counters', role);
    const snap = await tx.get(ref);
    const next = (snap.exists() ? Number(snap.data().value || 0) : 0) + 1;
    tx.set(ref, { value: next, updatedAt: serverTimestamp() });
    return `${PREFIX[role]}${String(next).padStart(4, '0')}`;
  });
}

export async function registerFirebaseAccount(role: Exclude<UserRole, 'admin'>, email: string, password: string, profile: Record<string, unknown>): Promise<AuthUser> {
  const credential = await createUserWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
  try {
    const publicId = await nextPublicId(role);
    const record = { ...profile, id: publicId, uid: credential.user.uid, role, email: credential.user.email, createdAt: new Date().toISOString().slice(0, 10) };
    delete (record as Record<string, unknown>).password;
    await setDoc(doc(db, 'users', credential.user.uid), { uid: credential.user.uid, publicId, role, email: credential.user.email, createdAt: serverTimestamp() });
    await setDoc(doc(db, COLLECTION[role], credential.user.uid), record);
    return { ...(record as object), id: publicId, role, name: String(profile.fullName || profile.sponsorName || email), email: credential.user.email || email } as AuthUser;
  } catch (error) {
    await credential.user.delete();
    throw error;
  }
}

export async function loginFirebaseAccount(email: string, password: string, expectedRole: UserRole): Promise<AuthUser> {
  const credential = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
  const userRef = doc(db, 'users', credential.user.uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) { await signOut(auth); throw new Error('Account profile is missing. Contact support.'); }
  const metadata = userSnap.data();
  if (metadata.role !== expectedRole) { await signOut(auth); throw new Error(`This account is registered as ${metadata.role}, not ${expectedRole}.`); }
  if (expectedRole === 'admin' && metadata.adminApproved !== true) { await signOut(auth); throw new Error('This account is not authorized as an administrator.'); }
  const profileRef = doc(db, expectedRole === 'admin' ? 'admins' : COLLECTION[expectedRole as Exclude<UserRole, 'admin'>], credential.user.uid);
  const profileSnap = await getDoc(profileRef);
  if (!profileSnap.exists()) { await signOut(auth); throw new Error('Account profile is missing.'); }
  const profile = profileSnap.data();
  return { ...profile, id: String(profile.id || metadata.publicId || credential.user.uid), role: expectedRole, name: String(profile.fullName || profile.sponsorName || 'Administrator'), email: credential.user.email || '' } as AuthUser;
}

export async function logoutFirebaseAccount(): Promise<void> { await signOut(auth); }
