import React, { useState } from 'react';
import {
  LeagueTournament,
  SportType,
  AuthUser
} from '../../types';
import {
  Trophy,
  MapPin,
  Calendar,
  Search,
  Filter,
  PlusCircle,
  ExternalLink,
  Phone,
  Mail,
  Share2,
  Check,
  DollarSign,
  Clock
} from 'lucide-react';

interface LeagueSectionProps {
  leagues: LeagueTournament[];
  currentUser: AuthUser | null;
  onOpenAddLeague: () => void;
  onSelectLeague: (league: LeagueTournament) => void;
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

export const LeagueSection: React.FC<LeagueSectionProps> = ({
  leagues,
  currentUser,
  onOpenAddLeague,
  onSelectLeague
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // States and Districts sets
  const states = Array.from(new Set(leagues.map((l) => l.state))).filter(Boolean);
  const districts = Array.from(new Set(leagues.map((l) => l.district))).filter(Boolean);

  const filteredLeagues = leagues.filter((l) => {
    if (selectedSport !== 'all' && l.sportCategory !== selectedSport) return false;
    if (selectedState !== 'all' && l.state !== selectedState) return false;
    if (selectedDistrict !== 'all' && l.district !== selectedDistrict) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = l.leagueName.toLowerCase().includes(q);
      const matchLoc = l.location.toLowerCase().includes(q);
      const matchDist = l.district.toLowerCase().includes(q);
      const matchCity = l.city.toLowerCase().includes(q);
      const matchState = l.state.toLowerCase().includes(q);
      const matchSport = l.sportCategory.toLowerCase().includes(q);
      if (!matchName && !matchLoc && !matchDist && !matchCity && !matchState && !matchSport) return false;
    }
    return true;
  });

  const handleShare = (league: LeagueTournament, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(window.location.origin + '#league-' + league.id);
    setCopiedId(league.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">

      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-neutral-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Trophy className="w-3.5 h-3.5" />
            <span>Community-Driven Tournament Registry</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display uppercase tracking-tight">
            Leagues & Tournaments Hub
          </h1>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            Discover local championships near you or share upcoming district matches. Open to all players, coaches, and sponsors.
          </p>
        </div>

        {/* Prominent ADD A LEAGUE Button */}
        <button
          onClick={onOpenAddLeague}
          className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-neutral-950 font-bold text-sm uppercase tracking-wider shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 flex items-center gap-2 shrink-0"
        >
          <PlusCircle className="w-5 h-5 text-neutral-950 stroke-[2.4]" />
          <span>+ ADD A LEAGUE</span>
        </button>
      </div>

      {/* Discovery Search & Multi-Filters */}
      <div className="p-5 bg-neutral-900 rounded-2xl border border-neutral-800 space-y-4 text-xs">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by league name, venue, city, or district..."
              className="w-full pl-10 pr-4 py-2.5 bg-neutral-950 border border-neutral-700 rounded-xl text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Sport Filter */}
          <div>
            <label className="block text-[11px] text-neutral-400 mb-1">Sport Discipline</label>
            <select
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
            >
              <option value="all">All Sports</option>
              {SPORTS_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* State Filter */}
          <div>
            <label className="block text-[11px] text-neutral-400 mb-1">State</label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
            >
              <option value="all">All States</option>
              {states.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* District Filter */}
          <div>
            <label className="block text-[11px] text-neutral-400 mb-1">District</label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
            >
              <option value="all">All Districts</option>
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Leagues Count */}
      <div className="flex justify-between items-center text-xs text-neutral-400">
        <span>Found <strong>{filteredLeagues.length}</strong> active community tournaments</span>
        <span>Every registered user can publish a league</span>
      </div>

      {/* Leagues Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLeagues.map((lge) => (
          <div
            key={lge.id}
            onClick={() => onSelectLeague(lge)}
            className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden flex flex-col justify-between hover:border-amber-500/50 transition cursor-pointer group shadow-lg"
          >
            <div>
              {/* Poster image */}
              <div className="relative aspect-video bg-neutral-950 overflow-hidden">
                <img
                  src={lge.posterUrl || '/src/assets/images/hero_rural_sports_1793884682647.jpg'}
                  alt={lge.leagueName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />

                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 font-mono text-[10px] text-amber-400 font-bold">
                  {lge.id}
                </span>

                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-amber-500 text-neutral-950 font-bold text-xs">
                  {lge.sportCategory}
                </span>

                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-neutral-950/90 text-emerald-400 font-mono font-bold text-xs border border-emerald-500/20">
                  Prize Money: â‚¹{lge.prizeMoney.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3 text-xs">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {lge.leagueName}
                  </h3>
                  <div className="text-neutral-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{lge.location}, {lge.district}, {lge.state}</span>
                  </div>
                  <div className="text-neutral-400 flex items-center gap-1 mt-1">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    <span>{lge.startDate} to {lge.endDate}</span>
                  </div>
                </div>

                <p className="text-neutral-300 text-[11px] line-clamp-2 bg-neutral-950/60 p-2.5 rounded-lg border border-neutral-800">
                  {lge.description}
                </p>

                <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-1">
                  <span>Entry Fee: <strong className="text-white">â‚¹{lge.entryFee}</strong></span>
                  <span className="text-amber-400 font-medium">Deadline: {lge.registrationDeadline}</span>
                </div>
              </div>
            </div>

            {/* Card Actions */}
            <div className="p-5 pt-0 border-t border-neutral-800/80 mt-2 flex items-center justify-between gap-2 text-xs">
              <a
                href={lge.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-amber-400 hover:underline flex items-center gap-1 text-[11px]"
              >
                <MapPin className="w-3 h-3" />
                <span>Map Venue</span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => handleShare(lge, e)}
                  className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition"
                  title="Share Tournament Link"
                >
                  {copiedId === lge.id ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectLeague(lge)}
                  className="px-3.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white font-semibold"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
