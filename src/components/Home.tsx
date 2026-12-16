import React, { useState } from 'react';
import {
  Trophy,
  Users,
  Award,
  Building2,
  Calendar,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Play,
  ExternalLink,
  HeartHandshake,
  ChevronRight,
  Sparkles,
  Mail,
  Phone,
  MessageSquare,
  Search
} from 'lucide-react';
import { Player, Coach, Sponsor, Team, LeagueTournament, UserRole } from '../types';

interface HomeProps {
  players: Player[];
  coaches: Coach[];
  sponsors: Sponsor[];
  teams: Team[];
  leagues: LeagueTournament[];
  onOpenAuth: (role?: UserRole, mode?: 'login' | 'register') => void;
  onNavigate: (view: any) => void;
  onSelectPlayer: (player: Player) => void;
  onSelectLeague: (league: LeagueTournament) => void;
  onOpenAddLeague: () => void;
}

export const Home: React.FC<HomeProps> = ({
  players,
  coaches,
  sponsors,
  teams,
  leagues,
  onOpenAuth,
  onNavigate,
  onSelectPlayer,
  onSelectLeague,
  onOpenAddLeague
}) => {
  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
      setContactSubmitted(false);
    }, 4000);
  };

  const featuredPlayers = players.slice(0, 4);
  const recentLeagues = leagues.slice(0, 3);

  // Total funds calculated
  const totalFundsPledged = teams.reduce((acc, t) => acc + (t.sponsorshipRequirement?.currentPledged || 0), 0);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background image with measured scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_rural_sports_1793884682647.jpg"
            alt="Rural Athletes Running on Village Ground"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          {/* Measured multi-layer gradient scrim for high-contrast legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-neutral-950/50" />
          <div className="absolute inset-0 bg-neutral-950/40 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">

          {/* Official Logo Banner Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-neutral-900/80 backdrop-blur-md border border-neutral-700/60 shadow-xl mb-6">
            <img
              src="/assets/aistudio/0E04EC18-4379-4E11-AD48-05BEF90339B9_8b6a74c5.png"
              alt="LOCO SPORTS EXPO Shield"
              className="w-9 h-9 object-contain drop-shadow"
            />
            <div className="text-left">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block leading-none">
                Official National Scouting Platform
              </span>
              <span className="text-[10px] text-neutral-300">
                Discover Â· Develop Â· Support
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white font-display tracking-tight uppercase leading-[0.95] text-balance mb-6">
            DISCOVER TALENT. <br className="hidden sm:inline" />
            CREATE OPPORTUNITIES. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400">
              BUILD CHAMPIONS.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-200 font-normal leading-relaxed text-balance mb-10">
            Connecting rural sports talent with opportunities, professional coaches and sponsors. Discover raw potential from village akhadas and rural grounds.
          </p>

          {/* 4 Action Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto mb-16">
            <button
              onClick={() => onOpenAuth('player', 'register')}
              className="px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-neutral-950 shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              Register as Player
            </button>

            <button
              onClick={() => onOpenAuth('coach', 'register')}
              className="px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white shadow-lg shadow-blue-500/25 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              Join as Coach
            </button>

            <button
              onClick={() => onOpenAuth('sponsor', 'register')}
              className="px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              Become a Sponsor
            </button>

            <button
              onClick={() => onNavigate('leagues')}
              className="px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl bg-neutral-900/90 hover:bg-neutral-800 text-neutral-100 border border-neutral-700 hover:border-neutral-500 transition-all whitespace-nowrap"
            >
              Explore Leagues
            </button>
          </div>

          {/* LIVE METRICS COUNTER STRIP */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-neutral-900/80 backdrop-blur-md border border-neutral-800/80 shadow-2xl">
            <div className="text-center p-3 border-r-0 sm:border-r border-neutral-800">
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400 tabular-nums">
                {players.length}
              </div>
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mt-1">
                Registered Athletes
              </div>
            </div>

            <div className="text-center p-3 border-r-0 lg:border-r border-neutral-800">
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-blue-400 tabular-nums">
                {coaches.length}
              </div>
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mt-1">
                Professional Coaches
              </div>
            </div>

            <div className="text-center p-3 border-r-0 sm:border-r border-neutral-800">
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-amber-400 tabular-nums">
                {sponsors.length}
              </div>
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mt-1">
                Active Sponsors & CSR
              </div>
            </div>

            <div className="text-center p-3">
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-purple-400 tabular-nums">
                {leagues.length}
              </div>
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mt-1">
                Tournaments & Leagues
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TALENTED PLAYERS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-neutral-900">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              Scouting Spotlight
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display uppercase tracking-tight">
              Featured Talented Athletes
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm mt-1">
              Verified rural players ready for state selections, academy drafting and direct sponsorship
            </p>
          </div>
          <button
            onClick={() => onNavigate('players')}
            className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider transition"
          >
            <span>Browse All {players.length} Athletes</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPlayers.map((player) => (
            <div
              key={player.id}
              className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden group hover:border-amber-500/50 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-4/3 bg-neutral-950 overflow-hidden">
                <img
                  src={player.photoUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80'}
                  alt={player.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-amber-400 font-mono text-[10px] font-bold border border-amber-500/20">
                  {player.id}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-emerald-500 text-neutral-950 text-[10px] font-black uppercase">
                  {player.verification.badge}
                </span>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-neutral-900/90 text-white font-bold text-xs">
                  {player.primarySport}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {player.fullName}
                  </h3>
                  <div className="text-xs text-neutral-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{player.district}, {player.state}</span>
                  </div>
                  <div className="text-xs text-neutral-300 mt-2 font-medium">
                    Position: {player.playingPosition}
                  </div>
                </div>

                <div className="text-[11px] text-neutral-400 line-clamp-2 bg-neutral-950/60 p-2.5 rounded-lg border border-neutral-800/80">
                  {player.achievements[0] || 'Grassroots competitive player'}
                </div>

                <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-xs">
                  <span className="text-neutral-500">
                    Age <strong className="text-white">{player.age}</strong>
                  </span>
                  <button
                    onClick={() => onSelectPlayer(player)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-amber-500 hover:text-neutral-950 text-neutral-200 font-semibold transition"
                  >
                    View Dossier
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DISCIPLINE SHOWCASE WITH GENERATED VISUALS */}
      <section className="py-20 bg-neutral-900/40 border-y border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              Grassroots Sports Spectrum
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display uppercase tracking-tight">
              Traditional & Modern Disciplines
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm mt-1">
              From village soil akhadas to floodlit district turf fields, connecting every discipline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Kabaddi */}
            <div className="relative rounded-2xl overflow-hidden group aspect-4/3 border border-neutral-800">
              <img
                src="/src/assets/images/kabaddi_match_action_1793884683637.jpg"
                alt="Rural Kabaddi Match"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  Traditional Arena
                </span>
                <h3 className="text-2xl font-bold text-white font-display uppercase">
                  Kabaddi & Wrestling
                </h3>
                <p className="text-xs text-neutral-300 mt-1 line-clamp-2">
                  Mud & mat powerhouses from Haryana, Maharashtra, Punjab, and Uttar Pradesh.
                </p>
              </div>
            </div>

            {/* Cricket */}
            <div className="relative rounded-2xl overflow-hidden group aspect-4/3 border border-neutral-800">
              <img
                src="/src/assets/images/cricket_rural_talent_1793884684526.jpg"
                alt="Rural Fast Bowling Talent"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  Raw Speed & Precision
                </span>
                <h3 className="text-2xl font-bold text-white font-display uppercase">
                  Gramin Cricket
                </h3>
                <p className="text-xs text-neutral-300 mt-1 line-clamp-2">
                  Lethal fast bowlers and fearless power-hitters clocking 135+ km/h on unpaved village clay.
                </p>
              </div>
            </div>

            {/* Football */}
            <div className="relative rounded-2xl overflow-hidden group aspect-4/3 border border-neutral-800">
              <img
                src="/src/assets/images/football_rural_team_1793884682305.jpg"
                alt="Rural Youth Football Team"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  Grassroots Football
                </span>
                <h3 className="text-2xl font-bold text-white font-display uppercase">
                  Football & Athletics
                </h3>
                <p className="text-xs text-neutral-300 mt-1 line-clamp-2">
                  High-tempo sevens leagues and raw sprinters from Kerala, Bengal, Northeast, and Karnataka.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENTLY ADDED LEAGUES & TOURNAMENTS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              Community Calendar
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display uppercase tracking-tight">
              Recently Added Leagues & Tournaments
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm mt-1">
              Local competitions shared directly by registered players, coaches, and organizers
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAddLeague}
              className="px-4 py-2 text-xs font-bold uppercase rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 transition"
            >
              + Add a League
            </button>
            <button
              onClick={() => onNavigate('leagues')}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 text-neutral-200 transition"
            >
              View All Leagues
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentLeagues.map((lge) => (
            <div
              key={lge.id}
              className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden group hover:border-amber-500/40 transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-video bg-neutral-950 overflow-hidden">
                <img
                  src={lge.posterUrl || '/src/assets/images/hero_rural_sports_1793884682647.jpg'}
                  alt={lge.leagueName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 text-amber-400 font-mono text-[10px] font-bold">
                  {lge.id}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-amber-500 text-neutral-950 text-[10px] font-bold">
                  {lge.sportCategory}
                </span>
                <span className="absolute bottom-3 left-3 px-2 py-1 rounded bg-neutral-950/80 text-emerald-400 font-mono font-bold text-xs">
                  Prize: â‚¹{lge.prizeMoney.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                    {lge.leagueName}
                  </h3>
                  <div className="text-xs text-neutral-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{lge.location}, {lge.district}</span>
                  </div>
                  <div className="text-xs text-neutral-400 flex items-center gap-1 mt-1">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    <span>{lge.startDate} to {lge.endDate}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-neutral-500">
                    Deadline: <strong className="text-neutral-300">{lge.registrationDeadline}</strong>
                  </span>
                  <button
                    onClick={() => onSelectLeague(lge)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-amber-300 font-semibold"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW SPORTS CONNECT WORKS */}
      <section id="about" className="py-20 bg-neutral-900/30 border-t border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              System Architecture
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display uppercase tracking-tight">
              How Loco Sports Expo Operates
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm mt-1">
              A transparent, direct connection between rural athletes, certified coaches, and sponsors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 font-mono font-bold flex items-center justify-center text-lg">
                01
              </div>
              <h3 className="text-lg font-bold text-white uppercase font-display">
                Player Registration & Verification
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Rural athletes register with detailed athletic records, upload performance clips, and complete simulated Aadhaar identity & face consent checks to earn their Verified Rural Athlete badge.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-mono font-bold flex items-center justify-center text-lg">
                02
              </div>
              <h3 className="text-lg font-bold text-white uppercase font-display">
                Coach Discovery & Team Rosters
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Certified coaches filter players by sport, age, district, and video evidence. Coaches form competitive teams, invite rural athletes, and publish transparent sponsorship budgets.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 font-mono font-bold flex items-center justify-center text-lg">
                03
              </div>
              <h3 className="text-lg font-bold text-white uppercase font-display">
                Direct Sponsorship & Tournaments
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                CSR trusts, foundations, and local businesses fund jerseys, boots, travel, and tournament registration. The entire community shares and discovers local sports leagues.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT US SECTION */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-display uppercase tracking-tight">
            Contact Loco Sports Expo Desk
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1">
            Reach our scouting directors, CSR partnership managers, or tournament federation liaisons
          </p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xl">
          {contactSubmitted ? (
            <div className="p-6 text-center space-y-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">Message Dispatched Successfully!</h3>
              <p className="text-xs text-neutral-300">
                Thank you, {contactName}. A Loco Sports Expo regional liaison will contact you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Anand Mahindra / Coach Raman"
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Inquiry Topic *</label>
                <input
                  type="text"
                  required
                  value={contactSubject}
                  onChange={(e) => setContactSubject(e.target.value)}
                  placeholder="e.g. CSR Sponsorship Partnership / Rural Tournament Sanction"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Detailed Message *</label>
                <textarea
                  rows={4}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Share details regarding your academy, athletes, or funding requirement..."
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 font-bold uppercase tracking-wider shadow-lg shadow-amber-500/20"
                >
                  Send Inquiry Message
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-neutral-400 text-xs">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>National Helpline: 1800-SPORTS-IN</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>desk@sportsconnect.org</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Rural Khel Kendra, New Delhi</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="border-t border-neutral-800/80 bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8 text-xs text-neutral-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/aistudio/0E04EC18-4379-4E11-AD48-05BEF90339B9_8b6a74c5.png"
              alt="LOCO SPORTS EXPO Logo"
              className="w-11 h-11 object-contain drop-shadow"
            />
            <div>
              <div className="font-bold text-white uppercase font-display text-base leading-none">
                LOCO SPORTS EXPO
              </div>
              <div className="text-[11px] text-neutral-400 mt-0.5">
                Rural Sports Talent Discovery & Sponsorship Platform
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-neutral-400">
            <button onClick={() => onNavigate('home')} className="hover:text-white">Home</button>
            <button onClick={() => onNavigate('players')} className="hover:text-white">Athletes</button>
            <button onClick={() => onNavigate('coaches')} className="hover:text-white">Coaches</button>
            <button onClick={() => onNavigate('sponsors')} className="hover:text-white">Sponsors</button>
            <button onClick={() => onNavigate('leagues')} className="hover:text-white">Community Leagues</button>
            <button onClick={() => onOpenAuth('admin', 'login')} className="text-rose-400 hover:text-rose-300 font-semibold">
              Admin Portal
            </button>
          </div>

          <div className="text-neutral-500 text-[11px]">
            Â© {new Date().getFullYear()} LOCO SPORTS EXPO. Grassroots Empowerment Initiative.
          </div>
        </div>
      </footer>
    </div>
  );
};
