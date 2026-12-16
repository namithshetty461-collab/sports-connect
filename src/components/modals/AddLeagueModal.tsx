import React, { useState } from 'react';
import {
  X,
  MapPin,
  Calendar,
  Trophy,
  Phone,
  Mail,
  Link as LinkIcon,
  PlusCircle,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { SportType, AuthUser } from '../../types';
import { store } from '../../services/storage';

interface AddLeagueModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onRequireAuth: () => void;
  onLeagueAdded: () => void;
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

export const AddLeagueModal: React.FC<AddLeagueModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onRequireAuth,
  onLeagueAdded
}) => {
  const [leagueName, setLeagueName] = useState('');
  const [sportCategory, setSportCategory] = useState<SportType>('Kabaddi');
  const [organizerName, setOrganizerName] = useState('');
  const [location, setLocation] = useState('');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Haryana');
  const [googleMapsUrl, setGoogleMapsUrl] = useState('');
  const [startDate, setStartDate] = useState('2026-04-10');
  const [endDate, setEndDate] = useState('2026-04-14');
  const [registrationDeadline, setRegistrationDeadline] = useState('2026-03-31');
  const [entryFee, setEntryFee] = useState<number>(500);
  const [prizeMoney, setPrizeMoney] = useState<number>(50000);
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [description, setDescription] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [registrationLink, setRegistrationLink] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!currentUser) {
      onRequireAuth();
      return;
    }

    if (!leagueName || !organizerName || !location || !district || !startDate || !contactPhone) {
      setErrorMsg('Please complete required fields: League Name, Organizer, Location, District, Date, Contact Phone.');
      return;
    }

    const finalMapsUrl = googleMapsUrl.trim()
      ? googleMapsUrl.trim()
      : `https://maps.google.com/?q=${encodeURIComponent(location + ' ' + district + ' ' + state)}`;

    const finalPoster = posterUrl.trim()
      ? posterUrl.trim()
      : sportCategory === 'Kabaddi'
      ? '/src/assets/images/kabaddi_match_action_1793884683637.jpg'
      : sportCategory === 'Cricket'
      ? '/src/assets/images/cricket_rural_talent_1793884684526.jpg'
      : sportCategory === 'Football'
      ? '/src/assets/images/football_rural_team_1793884682305.jpg'
      : '/src/assets/images/hero_rural_sports_1793884682647.jpg';

    const authorName = 'fullName' in currentUser
      ? currentUser.fullName
      : 'sponsorName' in currentUser
      ? currentUser.sponsorName
      : currentUser.name;

    store.addLeague(
      {
        leagueName,
        sportCategory,
        organizerName,
        location,
        district,
        city: city || district,
        state,
        googleMapsUrl: finalMapsUrl,
        startDate,
        endDate,
        registrationDeadline,
        entryFee: Number(entryFee) || 0,
        prizeMoney: Number(prizeMoney) || 0,
        contactPhone,
        contactEmail: contactEmail || 'tournaments@sportsconnect.org',
        description: description || 'Local grassroots sports tournament bringing rural talent together.',
        posterUrl: finalPoster,
        registrationLink: registrationLink || 'https://sportsconnect.org/tournaments',
        additionalInfo: additionalInfo || 'Match rules follow standard national federation regulations.'
      },
      {
        id: currentUser.id,
        role: currentUser.role,
        name: authorName
      }
    );

    setSuccessMsg('Tournament league published successfully to the community network!');
    setTimeout(() => {
      onLeagueAdded();
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-6">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white uppercase font-display tracking-tight">
                ADD A COMMUNITY LEAGUE / TOURNAMENT
              </h2>
              <p className="text-xs text-neutral-400">
                Share local grassroots sports events with players, coaches, and sponsors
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

        {/* User permissions notification */}
        <div className="px-6 py-2.5 bg-neutral-950/60 border-b border-neutral-800 text-xs flex items-center justify-between">
          <span className="text-neutral-300">
            {currentUser ? (
              <>Posting as <strong className="text-amber-400 font-mono">[{currentUser.role.toUpperCase()}] {currentUser.id}</strong></>
            ) : (
              <span className="text-amber-400">Please sign in or register to publish this league to the community.</span>
            )}
          </span>
          <span className="text-[11px] text-neutral-500">Open to Players, Coaches & Sponsors</span>
        </div>

        {/* Error / Success Alerts */}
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[72vh] overflow-y-auto text-xs">

          {/* Section 1: Tournament basics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-neutral-300 mb-1">League / Tournament Name *</label>
              <input
                type="text"
                required
                value={leagueName}
                onChange={(e) => setLeagueName(e.target.value)}
                placeholder="e.g. All-India Rural Kabaddi Mahotsav 2026"
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-neutral-300 mb-1">Sport Category *</label>
              <select
                value={sportCategory}
                onChange={(e) => setSportCategory(e.target.value as SportType)}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
              >
                {SPORTS_LIST.map((sport) => (
                  <option key={sport} value={sport}>{sport}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-neutral-300 mb-1">Organizer / Federation Name *</label>
              <input
                type="text"
                required
                value={organizerName}
                onChange={(e) => setOrganizerName(e.target.value)}
                placeholder="e.g. Gramin Khel Vikas Parishad"
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
              />
            </div>
          </div>

          {/* Section 2: Venue and Location */}
          <div className="border-t border-neutral-800 pt-3">
            <div className="flex items-center gap-1.5 font-bold text-amber-400 mb-2">
              <MapPin className="w-4 h-4" />
              <span>Venue & Location Details</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-neutral-300 mb-1">Venue / Ground Name *</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Ch. Devi Lal Stadium Ground"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">City / Town</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Gohana"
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

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Google Maps Link</label>
                <input
                  type="text"
                  value={googleMapsUrl}
                  onChange={(e) => setGoogleMapsUrl(e.target.value)}
                  placeholder="https://maps.google.com/..."
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Dates and Fees */}
          <div className="border-t border-neutral-800 pt-3">
            <div className="flex items-center gap-1.5 font-bold text-amber-400 mb-2">
              <Calendar className="w-4 h-4" />
              <span>Schedule & Prize Purse</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Starting Date *</label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Ending Date *</label>
                <input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Registration Deadline *</label>
                <input
                  type="date"
                  required
                  value={registrationDeadline}
                  onChange={(e) => setRegistrationDeadline(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Entry Fee (â‚¹)</label>
                <input
                  type="number"
                  min={0}
                  value={entryFee}
                  onChange={(e) => setEntryFee(parseInt(e.target.value, 10) || 0)}
                  placeholder="0 for Free"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-neutral-300 mb-1">Total Prize Money (â‚¹)</label>
                <input
                  type="number"
                  min={0}
                  value={prizeMoney}
                  onChange={(e) => setPrizeMoney(parseInt(e.target.value, 10) || 0)}
                  placeholder="e.g. 100000"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-amber-400 font-bold font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-neutral-300 mb-1">Registration Portal / Form Link</label>
                <input
                  type="text"
                  value={registrationLink}
                  onChange={(e) => setRegistrationLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Contact & Description */}
          <div className="border-t border-neutral-800 pt-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Contact Phone *</label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Contact Email</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="organizer@league.org"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-neutral-300 mb-1">Tournament Poster URL</label>
                <input
                  type="text"
                  value={posterUrl}
                  onChange={(e) => setPosterUrl(e.target.value)}
                  placeholder="https://... or leave blank for auto sport banner"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-neutral-300 mb-1">Tournament Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Format, participating teams, schedule highlights, ground condition..."
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-neutral-300 mb-1">Rules, Accommodations & Additional Info</label>
                <textarea
                  rows={2}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  placeholder="Age categories, weight limits, free food/lodging, documents required on venue..."
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2 border-t border-neutral-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 font-bold uppercase tracking-wider shadow-lg shadow-amber-500/20"
            >
              Publish League Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
