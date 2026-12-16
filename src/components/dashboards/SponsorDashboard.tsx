import React, { useState } from 'react';
import {
  Sponsor,
  Team,
  Player,
  Coach,
  LeagueTournament,
  SportType,
  SponsorshipCategory
} from '../../types';
import { store } from '../../services/storage';
import {
  Building2,
  HeartHandshake,
  Trophy,
  Search,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  DollarSign,
  ExternalLink,
  Users,
  Filter,
  ArrowUpRight,
  FileText,
  ShieldCheck,
  Info
} from 'lucide-react';

interface SponsorDashboardProps {
  sponsor: Sponsor;
  teams: Team[];
  players: Player[];
  coaches: Coach[];
  leagues: LeagueTournament[];
  onLogout: () => void;
  onNavigate: (view: any) => void;
  onSelectTeam: (team: Team) => void;
  onSelectPlayer: (player: Player) => void;
  onOpenSponsorModal: (target: Team | Player, type: 'team' | 'player') => void;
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

export const SponsorDashboard: React.FC<SponsorDashboardProps> = ({
  sponsor,
  teams,
  players,
  coaches,
  leagues,
  onLogout,
  onNavigate,
  onSelectTeam,
  onSelectPlayer,
  onOpenSponsorModal
}) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'teams' | 'athletes' | 'history' | 'tournaments'>('requests');

  // Search & Filter
  const [teamSearchQuery, setTeamSearchQuery] = useState('');
  const [teamSportFilter, setTeamSportFilter] = useState('all');
  const [teamLocationFilter, setTeamLocationFilter] = useState('all');

  // Locations list
  const locations = Array.from(new Set(teams.map((t) => t.district))).filter(Boolean);

  const filteredTeams = teams.filter((t) => {
    if (teamSportFilter !== 'all' && t.sport !== teamSportFilter) return false;
    if (teamLocationFilter !== 'all' && t.district !== teamLocationFilter) return false;
    if (teamSearchQuery.trim()) {
      const q = teamSearchQuery.toLowerCase();
      const matchName = t.teamName.toLowerCase().includes(q);
      const matchCoach = t.coachName.toLowerCase().includes(q);
      const matchDist = t.district.toLowerCase().includes(q);
      if (!matchName && !matchCoach && !matchDist) return false;
    }
    return true;
  });

  const sponsorshipRequests = teams.filter((t) => t.sponsorshipRequirement?.needed);

  // Total funds contributed by this sponsor
  const totalContributed = sponsor.history.reduce((acc, h) => acc + h.amount, 0);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 pb-20">

      {/* Header Banner */}
      <div className="bg-neutral-900 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

            <div className="flex items-center gap-5">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-amber-500/20 via-neutral-900 to-emerald-500/20 border-2 border-amber-500 flex items-center justify-center font-bold text-2xl text-amber-400 shadow-xl">
                SP
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    ID: {sponsor.id}
                  </span>
                  <span className="text-xs text-neutral-400">Â·</span>
                  <span className="text-xs font-semibold text-emerald-400">
                    {sponsor.category} Patron
                  </span>
                  <span className="text-xs text-neutral-400">Â·</span>
                  <span className="text-xs text-neutral-300">
                    {sponsor.organizationName}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display uppercase tracking-tight">
                  {sponsor.sponsorName}
                </h1>

                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {sponsor.district}, {sponsor.state}
                  </span>
                  <span>Â·</span>
                  <span className="text-neutral-300">Contact: {sponsor.contactPerson}</span>
                  <span>Â·</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified CSR Entity
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onLogout}
                className="px-3.5 py-2.5 rounded-lg bg-neutral-800 hover:bg-rose-950/40 text-neutral-300 hover:text-rose-400 text-xs font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>

          {/* CSR Impact Counters */}
          <div className="mt-6 pt-5 border-t border-neutral-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">
              <span className="text-neutral-500 block text-[11px]">Total Capital Committed</span>
              <span className="text-lg font-bold font-mono text-amber-400">
                â‚¹{totalContributed.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">
              <span className="text-neutral-500 block text-[11px]">Sponsorship Grants</span>
              <span className="text-lg font-bold font-mono text-emerald-400">
                {sponsor.history.length} Backed
              </span>
            </div>

            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">
              <span className="text-neutral-500 block text-[11px]">Active Team Requests</span>
              <span className="text-lg font-bold font-mono text-blue-400">
                {sponsorshipRequests.length} Open
              </span>
            </div>

            <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">
              <span className="text-neutral-500 block text-[11px]">Grassroots Beneficiaries</span>
              <span className="text-lg font-bold font-mono text-purple-400">
                ~{sponsor.history.length * 14} Athletes
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex overflow-x-auto border-b border-neutral-800 text-xs gap-1 pb-1">
          <button
            onClick={() => setActiveTab('requests')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'requests'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <span>Active Team Sponsorship Requests</span>
            <span className="px-1.5 py-0.5 rounded-full bg-neutral-800 text-[10px]">
              {sponsorshipRequests.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('teams')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'teams'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Discover All Teams
          </button>

          <button
            onClick={() => setActiveTab('athletes')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'athletes'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Sponsor Individual Athletes
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'history'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <span>My Sponsorship History & Status</span>
            <span className="px-1.5 py-0.5 rounded-full bg-neutral-800 text-[10px]">
              {sponsor.history.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('tournaments')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'tournaments'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Sponsor Tournaments
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-6">

          {/* TAB 1: ACTIVE SPONSORSHIP REQUESTS */}
          {activeTab === 'requests' && (
            <div className="space-y-6">

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white font-display uppercase">
                    Grassroots Team Sponsorship Proposals
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Directly fund jerseys, match boots, nutrition, and tournament travel for rural youth squads
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sponsorshipRequests.map((team) => {
                  const req = team.sponsorshipRequirement;
                  const pct = Math.min(100, Math.round((req.currentPledged / (req.estimatedBudget || 1)) * 100));

                  return (
                    <div
                      key={team.id}
                      className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 space-y-4 hover:border-amber-500/40 transition flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-mono text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                              {team.id}
                            </span>
                            <h4 className="text-xl font-bold text-white uppercase font-display mt-1">
                              {team.teamName}
                            </h4>
                            <span className="text-xs text-emerald-400 font-semibold">{team.sport}</span>
                          </div>

                          <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${
                            req.status === 'Fully Funded'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-amber-500/20 text-amber-400'
                          }`}>
                            {req.status}
                          </span>
                        </div>

                        <div className="text-xs text-neutral-300 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-400" />
                          <span>{team.district}, {team.state} Â· Coach: {team.coachName}</span>
                        </div>

                        <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 text-xs space-y-1">
                          <span className="font-semibold text-white block">{req.title}</span>
                          <p className="text-neutral-400 text-[11px]">{req.details}</p>
                          <div className="flex flex-wrap gap-1 pt-1">
                            {req.categories.map((c) => (
                              <span key={c} className="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded text-[10px] text-neutral-300">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Budget Bar */}
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between font-mono">
                            <span className="text-neutral-400">Pledged: <strong className="text-amber-400">â‚¹{req.currentPledged.toLocaleString('en-IN')}</strong></span>
                            <span className="text-neutral-400">Budget: <strong className="text-white">â‚¹{req.estimatedBudget.toLocaleString('en-IN')}</strong> ({pct}%)</span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-neutral-800 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-neutral-800 flex items-center justify-between gap-3 text-xs">
                        <button
                          onClick={() => onSelectTeam(team)}
                          className="px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-semibold"
                        >
                          View Squad Roster
                        </button>
                        <button
                          onClick={() => onOpenSponsorModal(team, 'team')}
                          className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 font-bold uppercase tracking-wider shadow-md shadow-amber-500/20 flex items-center gap-1.5"
                        >
                          <HeartHandshake className="w-4 h-4" />
                          <span>Pledge Sponsorship</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: DISCOVER TEAMS BY SPORT & LOCATION */}
          {activeTab === 'teams' && (
            <div className="space-y-6">

              {/* Search Filters */}
              <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] text-neutral-400 mb-1">Search Team</label>
                  <input
                    type="text"
                    value={teamSearchQuery}
                    onChange={(e) => setTeamSearchQuery(e.target.value)}
                    placeholder="Team name or coach..."
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-neutral-400 mb-1">Sport Category</label>
                  <select
                    value={teamSportFilter}
                    onChange={(e) => setTeamSportFilter(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                  >
                    <option value="all">All Sports</option>
                    {SPORTS_LIST.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-neutral-400 mb-1">District / Location</label>
                  <select
                    value={teamLocationFilter}
                    onChange={(e) => setTeamLocationFilter(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
                  >
                    <option value="all">All Locations</option>
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Teams List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTeams.map((team) => (
                  <div key={team.id} className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 space-y-3 text-xs flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-[10px] text-amber-400 font-bold">{team.id}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold">{team.sport}</span>
                      </div>
                      <h4 className="text-lg font-bold text-white uppercase font-display mt-1">{team.teamName}</h4>
                      <div className="text-neutral-400 flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>{team.district}, {team.state}</span>
                      </div>
                      <p className="text-neutral-300 mt-2 line-clamp-2">{team.description}</p>
                    </div>

                    <div className="pt-3 border-t border-neutral-800 flex justify-between items-center">
                      <span className="text-neutral-400">Coach: {team.coachName}</span>
                      <button
                        onClick={() => onSelectTeam(team)}
                        className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded font-medium"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SPONSOR INDIVIDUAL ATHLETES */}
          {activeTab === 'athletes' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white font-display uppercase">
                  Individual Athlete Direct Sponsorship
                </h3>
                <p className="text-xs text-neutral-400">
                  Provide equipment grants, specialized athletic shoes, or travel allowance directly to promising rural players
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {players.map((p) => (
                  <div key={p.id} className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 space-y-3 text-xs flex flex-col justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.photoUrl}
                        alt={p.fullName}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-xl object-cover border border-amber-500/30"
                      />
                      <div>
                        <span className="font-mono text-[10px] text-amber-400">{p.id}</span>
                        <h4 className="font-bold text-white text-sm">{p.fullName}</h4>
                        <span className="text-emerald-400">{p.primarySport} Â· {p.playingPosition}</span>
                      </div>
                    </div>

                    <div className="text-neutral-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      <span>{p.district}, {p.state} (Age {p.age})</span>
                    </div>

                    <div className="text-neutral-300 bg-neutral-950 p-2.5 rounded-lg border border-neutral-800/80 line-clamp-2 text-[11px]">
                      {p.achievements[0] || 'State / District Level Contender'}
                    </div>

                    <div className="pt-2 border-t border-neutral-800 flex justify-between items-center gap-2">
                      <button
                        onClick={() => onSelectPlayer(p)}
                        className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded font-medium flex-1"
                      >
                        View Dossier
                      </button>
                      <button
                        onClick={() => onOpenSponsorModal(p, 'player')}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold rounded flex-1 flex items-center justify-center gap-1"
                      >
                        <HeartHandshake className="w-3.5 h-3.5" />
                        <span>Sponsor</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SPONSORSHIP HISTORY & IMPACT TRACKER */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white font-display uppercase">
                  Sponsorship Contributions & Impact Log
                </h3>
                <p className="text-xs text-neutral-400">
                  Audit trail of all financial grants, equipment pledges, and status tracking
                </p>
              </div>

              {sponsor.history.length === 0 ? (
                <div className="p-12 text-center bg-neutral-900 rounded-2xl border border-neutral-800 text-neutral-400 text-xs">
                  No sponsorships recorded yet. Explore active team requests or sponsor individual players to build your impact history.
                </div>
              ) : (
                <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-950 text-neutral-400 border-b border-neutral-800">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Beneficiary Target</th>
                        <th className="py-3 px-4 font-semibold">Category</th>
                        <th className="py-3 px-4 font-semibold">Amount (â‚¹)</th>
                        <th className="py-3 px-4 font-semibold">Date Pledged</th>
                        <th className="py-3 px-4 font-semibold">Status</th>
                        <th className="py-3 px-4 font-semibold">Note / Deliverables</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800/80">
                      {sponsor.history.map((rec) => (
                        <tr key={rec.id} className="hover:bg-neutral-800/40">
                          <td className="py-3 px-4 font-bold text-white">
                            {rec.targetName}
                            <span className="block text-[10px] text-neutral-500 font-mono">
                              {rec.targetType.toUpperCase()}: {rec.targetId}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-neutral-300">{rec.category}</td>
                          <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                            â‚¹{rec.amount.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4 text-neutral-400">{rec.date}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px] uppercase">
                              {rec.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-neutral-400 text-[11px] max-w-xs truncate">
                            {rec.note}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SPONSOR TOURNAMENTS */}
          {activeTab === 'tournaments' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white font-display uppercase">
                  Community Sports Tournaments Seeking Title / Kit Sponsors
                </h3>
                <p className="text-xs text-neutral-400">
                  Back district cups and village leagues to gain prominent CSR brand visibility across thousands of spectators
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {leagues.map((lge) => (
                  <div key={lge.id} className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 space-y-3 text-xs flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="px-2 py-0.5 rounded bg-amber-500 text-neutral-950 font-bold text-[10px]">
                          {lge.sportCategory}
                        </span>
                        <span className="text-emerald-400 font-mono font-bold">
                          Prize Pool: â‚¹{lge.prizeMoney.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-white uppercase font-display mt-1">{lge.leagueName}</h4>
                      <p className="text-neutral-400">{lge.location}, {lge.district}, {lge.state}</p>
                      <p className="text-neutral-300 mt-2 line-clamp-2">{lge.description}</p>
                    </div>

                    <div className="pt-3 border-t border-neutral-800 flex justify-between items-center">
                      <span className="text-neutral-400">Organizer: {lge.organizerName}</span>
                      <a
                        href={`mailto:${lge.contactEmail}`}
                        className="px-3.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-amber-300 rounded font-semibold flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Sponsor Tournament</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
