# SPORTS CONNECT – Firebase setup

## 1. Install dependencies

```bash
npm install
```

## 2. Enable Firebase services

In Firebase Console for `sports-connect-platform`:
- Authentication → Sign-in method → enable **Email/Password**.
- Firestore Database → create database.
- Storage → get started.

## 3. Publish security rules

In Firebase Console → Firestore Database → Rules, paste `firestore.rules`.
In Storage → Rules, paste `storage.rules`.

The app creates `users`, `players`, `coaches`, `sponsors`, and `counters` documents. Public profile collections are readable; account metadata and edits are restricted. Do not store Aadhaar numbers, passwords, or sensitive identity documents in public profile documents.

## 4. Admin provisioning

Admin self-registration is disabled. Create the administrator account in Firebase Authentication, then create `users/{AUTH_UID}` with fields:

```json
{
  "uid": "AUTH_UID",
  "role": "admin",
  "adminApproved": true,
  "email": "admin@example.com"
}
```

Also create `admins/{AUTH_UID}` with `id`, `role: "admin"`, `name`, and `email`. Only a trusted project owner should do this. Do not place admin credentials in frontend code.

## 5. Run

```bash
npm run dev
```

Registration and email/password login now use Firebase Authentication. Profile documents are stored in Firestore and public IDs are allocated with a Firestore transaction. Existing sample content remains local demo content; it is not automatically migrated to Firestore.
