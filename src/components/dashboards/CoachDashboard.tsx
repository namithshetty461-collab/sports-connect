import React, { useState } from 'react';
import {
  Coach,
  Player,
  Team,
  Sponsor,
  LeagueTournament,
  SportType,
  SponsorshipCategory
} from '../../types';
import { store } from '../../services/storage';
import {
  Trophy,
  Users,
  Search,
  Filter,
  MapPin,
  Calendar,
  Bookmark,
  Send,
  Plus,
  HeartHandshake,
  CheckCircle2,
  Phone,
  Mail,
  Play,
  ExternalLink,
  X,
  UserPlus,
  DollarSign,
  Sparkles,
  Award
} from 'lucide-react';

interface CoachDashboardProps {
  coach: Coach;
  players: Player[];
  teams: Team[];
  sponsors: Sponsor[];
  leagues: LeagueTournament[];
  onLogout: () => void;
  onNavigate: (view: any) => void;
  onSelectPlayer: (player: Player) => void;
  onSelectTeam: (team: Team) => void;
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

export const CoachDashboard: React.FC<CoachDashboardProps> = ({
  coach,
  players,
  teams,
  sponsors,
  leagues,
  onLogout,
  onNavigate,
  onSelectPlayer,
  onSelectTeam,
  onSelectLeague
}) => {
  const [activeTab, setActiveTab] = useState<'scout' | 'shortlist' | 'teams' | 'recommendations' | 'sponsorship' | 'sponsors' | 'tournaments'>('scout');

  // Search & Filtering state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [maxAge, setMaxAge] = useState<number>(30);

  // Modals inside coach console
  const [showCreateTeamModal, setShowCreateTeamModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [selectedPlayerForInvite, setSelectedPlayerForInvite] = useState<Player | null>(null);
  const [inviteTeamId, setInviteTeamId] = useState('');
  const [inviteMessage, setInviteMessage] = useState('');

  // Team creation form state
  const [teamName, setTeamName] = useState('');
  const [teamSport, setTeamSport] = useState<SportType>(coach.sportsSpecialization || 'Kabaddi');
  const [teamDesc, setTeamDesc] = useState('');
  const [teamDistrict, setTeamDistrict] = useState(coach.district || 'Sonipat');
  const [teamState, setTeamState] = useState(coach.state || 'Haryana');
  const [playersRequired, setPlayersRequired] = useState(12);
  const [teamAchievementsText, setTeamAchievementsText] = useState('');
  const [needSponsorship, setNeedSponsorship] = useState(true);
  const [sponsorshipBudget, setSponsorshipBudget] = useState(50000);
  const [sponsorshipTitle, setSponsorshipTitle] = useState('Match Kits, Shoes & State Travel Logistics');
  const [selectedSponsorCategories, setSelectedSponsorCategories] = useState<SponsorshipCategory[]>(['Jerseys', 'Sports Equipment', 'Travel Expenses']);
  const [teamPhotoUrl, setTeamPhotoUrl] = useState('');
  const [initialSelectedAthletes, setInitialSelectedAthletes] = useState<string[]>([]);

  // Filter players
  const myTeams = teams.filter((t) => t.coachId === coach.id);
  const shortlistedPlayers = players.filter((p) => coach.shortlistedPlayerIds.includes(p.id));

  // Explainable roster-fit heuristic. This is a recommendation aid, not a trained ML model.
  const recommendedPlayers = players
    .filter((p) => p.primarySport === coach.sportsSpecialization || p.multipleSports?.includes(coach.sportsSpecialization) || p.secondarySports?.includes(coach.sportsSpecialization))
    .map((player) => {
      const skillPoints: Record<Player['skillLevel'], number> = { Grassroots: 5, District: 10, State: 15, National: 18, International: 20 };
      const sportMatch = player.primarySport === coach.sportsSpecialization ? 50 : 40;
      const skill = skillPoints[player.skillLevel] || 5;
      const experience = Math.min(15, Math.max(0, player.experienceYears) * 1.5);
      const location = player.district?.toLowerCase() === coach.district?.toLowerCase() ? 10 : player.state?.toLowerCase() === coach.state?.toLowerCase() ? 6 : 2;
      const ageFit = player.age >= 14 && player.age <= 24 ? 5 : player.age >= 25 && player.age <= 30 ? 3 : 1;
      const score = Math.round(sportMatch + skill + experience + location + ageFit);
      const reasons = [
        player.primarySport === coach.sportsSpecialization ? 'Primary sport matches your specialization' : 'Lists your sport as a secondary sport',
        `${player.skillLevel} competition level`,
        `${player.experienceYears} years of playing experience`,
        location === 10 ? 'Same district' : location === 6 ? 'Same state' : 'Different state'
      ];
      return { player, score: Math.min(100, score), reasons };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);

  // Extract unique districts
  const districts = Array.from(new Set(players.map((p) => p.district))).filter(Boolean);

  const filteredPlayers = players.filter((p) => {
    if (selectedSport !== 'all' && p.primarySport !== selectedSport) return false;
    if (selectedSkill !== 'all' && p.skillLevel !== selectedSkill) return false;
    if (selectedDistrict !== 'all' && p.district !== selectedDistrict) return false;
    if (p.age > maxAge) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.fullName.toLowerCase().includes(q);
      const matchDist = p.district.toLowerCase().includes(q);
      const matchState = p.state.toLowerCase().includes(q);
      const matchSport = p.primarySport.toLowerCase().includes(q);
      const matchId = p.id.toLowerCase().includes(q);
      if (!matchName && !matchDist && !matchState && !matchSport && !matchId) return false;
    }
    return true;
  });

  const handleToggleShortlist = (playerId: string) => {
    store.toggleShortlist(coach.id, playerId);
  };

  const handleOpenInvite = (player: Player) => {
    setSelectedPlayerForInvite(player);
    if (myTeams.length > 0) {
      setInviteTeamId(myTeams[0].id);
    }
    setInviteMessage(`We would like you to join our squad for the upcoming tournament.`);
    setShowInviteModal(true);
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlayerForInvite || !inviteTeamId) return;
    store.invitePlayerToTeam(inviteTeamId, selectedPlayerForInvite.id, inviteMessage);
    setShowInviteModal(false);
    setSelectedPlayerForInvite(null);
  };

  const handleCreateTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName || !teamDistrict) return;

    store.createTeam(coach.id, {
      teamName,
      sport: teamSport,
      description: teamDesc || 'Grassroots championship squad training under expert guidance.',
      district: teamDistrict,
      state: teamState,
      playersRequired: Number(playersRequired) || 12,
      teamAchievements: teamAchievementsText ? teamAchievementsText.split('\n').filter(Boolean) : ['District Rural Championship Contender'],
      teamPhotoUrl: teamPhotoUrl || (teamSport === 'Football' ? '/src/assets/images/football_rural_team_1793884682305.jpg' : '/src/assets/images/kabaddi_match_action_1793884683637.jpg'),
      sponsorshipRequirement: {
        needed: needSponsorship,
        title: sponsorshipTitle,
        categories: selectedSponsorCategories,
        estimatedBudget: Number(sponsorshipBudget) || 0,
        currentPledged: 0,
        details: 'Seeking sponsorship support for match uniforms, specialized gear, and travel to state qualifiers.',
        status: 'Open',
        pledges: []
      },
      initialMemberIds: initialSelectedAthletes
    });

    setShowCreateTeamModal(false);
    setTeamName('');
    setTeamDesc('');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 pb-20">

      {/* Coach Header Banner */}
      <div className="bg-neutral-900 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

            <div className="flex items-center gap-5">
              <img
                src={coach.photoUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'}
                alt={coach.fullName}
                referrerPolicy="no-referrer"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-blue-500 shadow-xl"
              />

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
                    ID: {coach.id}
                  </span>
                  <span className="text-xs text-neutral-400">Â·</span>
                  <span className="text-xs font-semibold text-emerald-400">
                    {coach.sportsSpecialization} Coach
                  </span>
                  <span className="text-xs text-neutral-400">Â·</span>
                  <span className="text-xs text-neutral-300">
                    {coach.coachingExperienceYears} Years Coaching Experience
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display uppercase tracking-tight">
                  Coach {coach.fullName}
                </h1>

                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {coach.district}, {coach.state}
                  </span>
                  <span>Â·</span>
                  <span>Aadhaar: <span className="font-mono text-white">{coach.aadhaarMasked}</span></span>
                  <span>Â·</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Certified NIS Mentor
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <button
                onClick={() => setShowCreateTeamModal(true)}
                className="px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Create Sports Team</span>
              </button>

              <button
                onClick={onLogout}
                className="px-3.5 py-2.5 rounded-lg bg-neutral-800 hover:bg-rose-950/40 text-neutral-300 hover:text-rose-400 text-xs font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Quick Coach KPI Bar */}
          <div className="mt-6 pt-5 border-t border-neutral-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">
              <span className="text-neutral-500 block text-[11px]">Shortlisted Athletes</span>
              <span className="text-lg font-bold font-mono text-amber-400">{coach.shortlistedPlayerIds.length}</span>
            </div>

            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">
              <span className="text-neutral-500 block text-[11px]">Managed Teams</span>
              <span className="text-lg font-bold font-mono text-emerald-400">{myTeams.length}</span>
            </div>

            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">
              <span className="text-neutral-500 block text-[11px]">Total Roster Spots</span>
              <span className="text-lg font-bold font-mono text-blue-400">
                {myTeams.reduce((acc, t) => acc + t.members.length, 0)}
              </span>
            </div>

            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">
              <span className="text-neutral-500 block text-[11px]">Active Sponsorships</span>
              <span className="text-lg font-bold font-mono text-purple-400">
                â‚¹{myTeams.reduce((acc, t) => acc + (t.sponsorshipRequirement?.currentPledged || 0), 0).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex overflow-x-auto border-b border-neutral-800 text-xs gap-1 pb-1">
          <button
            onClick={() => setActiveTab('scout')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'scout'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Discover & Search Players
          </button>

          <button
            onClick={() => setActiveTab('shortlist')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'shortlist'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <span>Scouting Shortlist</span>
            <span className="px-1.5 py-0.5 rounded-full bg-neutral-800 text-[10px]">
              {shortlistedPlayers.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('teams')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'teams'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <span>My Teams & Rosters</span>
            <span className="px-1.5 py-0.5 rounded-full bg-neutral-800 text-[10px]">
              {myTeams.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('recommendations')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'recommendations' ? 'bg-amber-500 text-neutral-950' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Squad Recommendations
          </button>

          <button
            onClick={() => setActiveTab('sponsorship')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'sponsorship'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Publish Sponsorship Needs
          </button>

          <button
            onClick={() => setActiveTab('sponsors')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'sponsors'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Browse Verified Sponsors
          </button>

          <button
            onClick={() => setActiveTab('tournaments')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'tournaments'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Tournaments
          </button>
        </div>

        {/* TAB CONTENT */}
        <div className="mt-6">

          {/* TAB 1: SCOUT & SEARCH PLAYERS */}
          {activeTab === 'scout' && (
            <div className="space-y-6">

              {/* Filter Bar */}
              <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 space-y-3">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative flex-1 w-full">
                    <Search className="w-4 h-4 absolute left-3.5 top-3 text-neutral-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search athletes by name, district, state, ID..."
                      className="w-full pl-10 pr-4 py-2 bg-neutral-950 border border-neutral-700 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  {/* Sport Filter */}
                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">Sport Discipline</label>
                    <select
                      value={selectedSport}
                      onChange={(e) => setSelectedSport(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                    >
                      <option value="all">All Disciplines</option>
                      {SPORTS_LIST.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Skill Level Filter */}
                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">Skill Level</label>
                    <select
                      value={selectedSkill}
                      onChange={(e) => setSelectedSkill(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                    >
                      <option value="all">All Skill Levels</option>
                      <option value="Grassroots">Grassroots</option>
                      <option value="District">District Level</option>
                      <option value="State">State Level</option>
                      <option value="National">National Level</option>
                    </select>
                  </div>

                  {/* District Filter */}
                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">District</label>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                    >
                      <option value="all">All Districts</option>
                      {districts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  {/* Max Age Slider */}
                  <div>
                    <div className="flex justify-between text-[11px] text-neutral-400 mb-1">
                      <span>Max Age:</span>
                      <strong className="text-amber-400 font-mono">{maxAge} yrs</strong>
                    </div>
                    <input
                      type="range"
                      min={12}
                      max={35}
                      value={maxAge}
                      onChange={(e) => setMaxAge(parseInt(e.target.value, 10))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Athletes Cards Grid */}
              <div className="flex justify-between items-center text-xs text-neutral-400">
                <span>Showing <strong>{filteredPlayers.length}</strong> matching athletes</span>
                <span className="text-[11px]">Click dossier to view certificates & performance videos</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlayers.map((player) => {
                  const isShort = coach.shortlistedPlayerIds.includes(player.id);
                  return (
                    <div
                      key={player.id}
                      className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden flex flex-col justify-between hover:border-amber-500/40 transition group"
                    >
                      <div>
                        <div className="relative aspect-4/3 bg-neutral-950">
                          <img
                            src={player.photoUrl}
                            alt={player.fullName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                          <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 font-mono text-[10px] text-amber-400 font-bold">
                            {player.id}
                          </span>
                          <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-emerald-500 text-neutral-950 text-[10px] font-black uppercase">
                            {player.verification.badge}
                          </span>
                          <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-neutral-900/90 text-white font-bold text-xs">
                            {player.primarySport}
                          </span>
                          <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-amber-400 font-mono text-[10px]">
                            {player.certificates.length} Certs Â· {player.videos.length} Videos
                          </span>
                        </div>

                        <div className="p-4 space-y-2">
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold text-white text-base group-hover:text-amber-400 transition-colors">
                              {player.fullName}
                            </h3>
                            <button
                              onClick={() => handleToggleShortlist(player.id)}
                              className={`p-1.5 rounded-lg border transition ${
                                isShort
                                  ? 'bg-amber-500 text-neutral-950 border-amber-500'
                                  : 'bg-neutral-800 text-neutral-400 border-neutral-700 hover:text-white'
                              }`}
                              title={isShort ? 'Shortlisted' : 'Add to Shortlist'}
                            >
                              <Bookmark className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-xs text-neutral-400 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{player.district}, {player.state}</span>
                            <span>Â·</span>
                            <span>Age {player.age}</span>
                          </div>

                          <div className="text-xs text-neutral-300 font-medium">
                            Role: {player.playingPosition}
                          </div>

                          <div className="text-[11px] text-neutral-400 bg-neutral-950 p-2.5 rounded-lg border border-neutral-800/80 line-clamp-2">
                            {player.achievements[0] || 'Grassroots candidate'}
                          </div>
                        </div>
                      </div>

                      <div className="p-4 pt-0 space-y-2">
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <button
                            onClick={() => onSelectPlayer(player)}
                            className="py-1.5 px-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-semibold text-center"
                          >
                            View Dossier
                          </button>
                          <button
                            onClick={() => handleOpenInvite(player)}
                            className="py-1.5 px-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center justify-center gap-1"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            <span>Invite Team</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: SHORTLISTED PLAYERS */}
          {activeTab === 'shortlist' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white font-display uppercase">
                  Your Scouting Shortlist ({shortlistedPlayers.length} Athletes)
                </h3>
              </div>

              {shortlistedPlayers.length === 0 ? (
                <div className="p-12 text-center bg-neutral-900 rounded-2xl border border-neutral-800 text-neutral-400 text-xs">
                  No athletes shortlisted yet. Browse players in the discovery tab and click the bookmark icon to save candidates.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {shortlistedPlayers.map((player) => (
                    <div key={player.id} className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 space-y-3 text-xs flex flex-col justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={player.photoUrl}
                          alt={player.fullName}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-xl object-cover border border-amber-500/30"
                        />
                        <div>
                          <span className="font-mono text-[10px] text-amber-400">{player.id}</span>
                          <h4 className="font-bold text-white text-sm">{player.fullName}</h4>
                          <span className="text-neutral-400">{player.primarySport} Â· {player.playingPosition}</span>
                        </div>
                      </div>

                      <div className="text-neutral-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        <span>{player.district}, {player.state} (Age {player.age})</span>
                      </div>

                      <div className="pt-2 border-t border-neutral-800 flex justify-between items-center gap-2">
                        <button
                          onClick={() => onSelectPlayer(player)}
                          className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded font-medium flex-1"
                        >
                          Dossier
                        </button>
                        <button
                          onClick={() => handleOpenInvite(player)}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold flex-1"
                        >
                          Invite
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: TEAMS & ROSTERS */}
          {activeTab === 'teams' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-white font-display uppercase">
                    My Managed Teams & Rosters
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Create squads, recruit rural athletes, and publish equipment requirements
                  </p>
                </div>

                <button
                  onClick={() => setShowCreateTeamModal(true)}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-lg text-xs flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create New Team</span>
                </button>
              </div>

              {myTeams.length === 0 ? (
                <div className="p-12 text-center bg-neutral-900 rounded-2xl border border-neutral-800 text-neutral-400 text-xs">
                  You haven't formed any teams yet. Click "Create New Team" to assemble a rural roster.
                </div>
              ) : (
                <div className="space-y-6">
                  {myTeams.map((team) => (
                    <div key={team.id} className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                              {team.id}
                            </span>
                            <span className="text-xs font-semibold text-emerald-400">{team.sport}</span>
                            <span className="text-neutral-400 text-xs">Â·</span>
                            <span className="text-neutral-400 text-xs">{team.district}, {team.state}</span>
                          </div>
                          <h4 className="text-xl font-bold text-white uppercase font-display">{team.teamName}</h4>
                          <p className="text-xs text-neutral-300 mt-1">{team.description}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onSelectTeam(team)}
                            className="px-3.5 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold rounded-lg"
                          >
                            View Public Dossier
                          </button>
                        </div>
                      </div>

                      {/* Roster & Members */}
                      <div>
                        <div className="flex justify-between items-center text-xs mb-3">
                          <span className="font-bold text-neutral-300 uppercase tracking-wider">
                            Squad Roster ({team.members.length} / {team.playersRequired} Recruited)
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                          {team.members.map((m, idx) => (
                            <div key={idx} className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 flex items-center justify-between">
                              <div className="flex items-center gap-2.5">
                                <div className="w-7 h-7 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-[10px] text-amber-400">
                                  {idx + 1}
                                </div>
                                <div>
                                  <span className="font-semibold text-white block">{m.playerName}</span>
                                  <span className="text-[11px] text-neutral-400">{m.position}</span>
                                </div>
                              </div>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                m.status === 'active'
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-amber-500/20 text-amber-400'
                              }`}>
                                {m.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sponsorship status strip */}
                      {team.sponsorshipRequirement?.needed && (
                        <div className="p-4 bg-neutral-950 rounded-xl border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                          <div>
                            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                              Sponsorship Progress ({team.sponsorshipRequirement.status})
                            </span>
                            <span className="font-semibold text-white">{team.sponsorshipRequirement.title}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-mono text-emerald-400 font-bold text-sm">
                              â‚¹{team.sponsorshipRequirement.currentPledged.toLocaleString('en-IN')} / â‚¹{team.sponsorshipRequirement.estimatedBudget.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PUBLISH SPONSORSHIP NEEDS */}
          {activeTab === 'recommendations' && (
            <section className="space-y-5">
              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-amber-300 font-bold uppercase tracking-wider text-xs"><Sparkles className="w-4 h-4" /> Explainable squad-fit suggestions</div>
                <h2 className="text-2xl font-black mt-2">Recommended athletes for {coach.sportsSpecialization}</h2>
                <p className="text-sm text-neutral-400 mt-2 max-w-3xl">Candidates are ranked using sport match, competition level, playing experience and location. Use these suggestions as a starting point and review each athlete's records before selection.</p>
                <p className="text-[11px] text-neutral-500 mt-3">Prototype scoring heuristic â€” not a trained or validated AI/ML model. Scores are not probabilities of success.</p>
              </div>
              {recommendedPlayers.length === 0 ? (
                <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-10 text-center text-neutral-400">No athlete profiles currently list {coach.sportsSpecialization}. Try another sport specialization or invite athletes to complete their profiles.</div>
              ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {recommendedPlayers.map(({ player, score, reasons }, index) => {
                    const isShort = coach.shortlistedPlayerIds.includes(player.id);
                    return (
                      <article key={player.id} className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={player.photoUrl || 'https://placehold.co/80x80?text=Player'} alt="" className="w-12 h-12 rounded-xl object-cover bg-neutral-800" />
                            <div className="min-w-0"><p className="font-bold truncate">{player.fullName}</p><p className="text-xs text-neutral-500">{player.id} Â· {player.age} years</p></div>
                          </div>
                          <span className="shrink-0 rounded-lg bg-emerald-500/10 text-emerald-300 px-2.5 py-1 text-sm font-black">{score}<span className="text-[10px] font-medium">/100</span></span>
                        </div>
                        <div className="mt-4 h-1.5 rounded-full bg-neutral-800 overflow-hidden"><div className="h-full bg-emerald-400" style={{ width: `${score}%` }} /></div>
                        <p className="text-xs text-neutral-400 mt-3">{player.primarySport} Â· {player.playingPosition || 'Position not specified'}</p>
                        <div className="mt-3 space-y-1.5">{reasons.map((reason) => <p key={reason} className="text-xs text-neutral-400 flex gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />{reason}</p>)}</div>
                        <div className="mt-4 flex gap-2">
                          <button onClick={() => onSelectPlayer(player)} className="flex-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 py-2 text-xs font-bold">View profile</button>
                          <button onClick={() => handleToggleShortlist(player.id)} className={`flex-1 rounded-lg py-2 text-xs font-bold ${isShort ? 'bg-amber-500/15 text-amber-300' : 'bg-amber-400 text-neutral-950'}`}>{isShort ? 'Shortlisted' : 'Add shortlist'}</button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {activeTab === 'sponsorship' && (
            <div className="max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4 text-xs">
              <h3 className="text-base font-bold text-white uppercase font-display">
                Publish or Update Team Sponsorship Request
              </h3>
              <p className="text-neutral-400">
                Transparent budget breakdown for jerseys, shoes, travel expenses, and tournament entry.
              </p>

              {myTeams.length === 0 ? (
                <div className="p-6 text-center text-neutral-500">
                  Please create a team first before publishing a sponsorship requirement.
                </div>
              ) : (
                <div className="space-y-4">
                  {myTeams.map((t) => (
                    <div key={t.id} className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white text-sm">{t.teamName}</span>
                        <span className="text-amber-400 font-mono font-bold">
                          Budget: â‚¹{t.sponsorshipRequirement?.estimatedBudget.toLocaleString('en-IN') || 0}
                        </span>
                      </div>
                      <p className="text-neutral-400 text-[11px]">{t.sponsorshipRequirement?.details}</p>
                      <div className="pt-2 flex justify-between items-center text-[10px] text-neutral-500">
                        <span>Pledged: â‚¹{t.sponsorshipRequirement?.currentPledged.toLocaleString('en-IN') || 0}</span>
                        <span className="text-emerald-400 font-bold">{t.sponsorshipRequirement?.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: BROWSE VERIFIED SPONSORS */}
          {activeTab === 'sponsors' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white font-display uppercase">
                  Verified Sports Sponsors & CSR Organizations
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sponsors.map((s) => (
                  <div key={s.id} className="bg-neutral-900 rounded-xl border border-neutral-800 p-5 space-y-3 text-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center text-base">
                          SP
                        </div>
                        <div>
                          <span className="font-mono text-[10px] text-amber-400 font-bold">{s.id}</span>
                          <h4 className="font-bold text-white text-sm">{s.sponsorName}</h4>
                          <span className="text-neutral-400 text-[11px]">{s.organizationName}</span>
                        </div>
                      </div>

                      <p className="text-neutral-400 line-clamp-2">{s.organizationDetails}</p>

                      <div className="mt-2 text-emerald-400 font-medium">
                        Focus: {s.category}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-800 flex justify-between items-center">
                      <span className="text-neutral-400">Contact: {s.contactPerson}</span>
                      <a
                        href={`mailto:${s.email}`}
                        className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-amber-300 rounded font-semibold flex items-center gap-1"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send Proposal</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: TOURNAMENTS */}
          {activeTab === 'tournaments' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white font-display uppercase">
                  Upcoming Tournaments & Sanctioned Leagues
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {leagues.map((lge) => (
                  <div key={lge.id} className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 space-y-3 text-xs flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="px-2 py-0.5 rounded bg-amber-500 text-neutral-950 font-bold text-[10px]">
                          {lge.sportCategory}
                        </span>
                        <span className="text-emerald-400 font-mono font-bold">
                          Prize: â‚¹{lge.prizeMoney.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <h4 className="font-bold text-white text-sm mt-1">{lge.leagueName}</h4>
                      <p className="text-neutral-400">{lge.location}, {lge.district}</p>
                    </div>

                    <div className="pt-2 border-t border-neutral-800 flex justify-between items-center">
                      <span className="text-neutral-500">Entry: â‚¹{lge.entryFee}</span>
                      <button
                        onClick={() => onSelectLeague(lge)}
                        className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-white rounded font-medium"
                      >
                        View & Register Team
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* CREATE TEAM MODAL */}
      {showCreateTeamModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-2xl space-y-4 text-xs max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <h3 className="text-base font-bold text-white uppercase font-display">Create Sports Team</h3>
              <button onClick={() => setShowCreateTeamModal(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTeamSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Team Name *</label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. Sonipat Tigers Kabaddi Club"
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Sport *</label>
                  <select
                    value={teamSport}
                    onChange={(e) => setTeamSport(e.target.value as SportType)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                  >
                    {SPORTS_LIST.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">District *</label>
                  <input
                    type="text"
                    required
                    value={teamDistrict}
                    onChange={(e) => setTeamDistrict(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Squad Capacity (Required Players)</label>
                  <input
                    type="number"
                    min={5}
                    max={30}
                    value={playersRequired}
                    onChange={(e) => setPlayersRequired(parseInt(e.target.value, 10) || 12)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-neutral-300 mb-1">Team Mission & Description</label>
                  <textarea
                    rows={2}
                    value={teamDesc}
                    onChange={(e) => setTeamDesc(e.target.value)}
                    placeholder="Describe training regimen, tournament objectives..."
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                  />
                </div>
              </div>

              {/* Sponsorship Configuration */}
              <div className="border-t border-neutral-800 pt-3 space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="spnCheck"
                    checked={needSponsorship}
                    onChange={(e) => setNeedSponsorship(e.target.checked)}
                    className="rounded text-amber-500"
                  />
                  <label htmlFor="spnCheck" className="font-bold text-amber-400">
                    Publish Sponsorship Requirement for this Team
                  </label>
                </div>

                {needSponsorship && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-neutral-950 rounded-xl border border-neutral-800">
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Requirement Title</label>
                      <input
                        type="text"
                        value={sponsorshipTitle}
                        onChange={(e) => setSponsorshipTitle(e.target.value)}
                        placeholder="e.g. Jerseys, Shoes & Travel"
                        className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-neutral-300 mb-1">Estimated Budget (â‚¹ INR)</label>
                      <input
                        type="number"
                        value={sponsorshipBudget}
                        onChange={(e) => setSponsorshipBudget(parseInt(e.target.value, 10) || 0)}
                        className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded text-amber-400 font-bold font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setShowCreateTeamModal(false)}
                  className="px-4 py-2 bg-neutral-800 text-neutral-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-500 text-neutral-950 font-bold rounded"
                >
                  Create Team & Roster
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* INVITE PLAYER TO TEAM MODAL */}
      {showInviteModal && selectedPlayerForInvite && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-md space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase font-display">
                Invite {selectedPlayerForInvite.fullName} to Squad
              </h3>
              <button onClick={() => setShowInviteModal(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSendInvite} className="space-y-3">
              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Select Target Team *</label>
                <select
                  value={inviteTeamId}
                  onChange={(e) => setInviteTeamId(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                >
                  {myTeams.map((t) => (
                    <option key={t.id} value={t.id}>{t.teamName} ({t.sport})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Invitation Message</label>
                <textarea
                  rows={3}
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-3 py-1.5 bg-neutral-800 text-neutral-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded"
                >
                  Send Official Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
