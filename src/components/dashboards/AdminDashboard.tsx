import React, { useState } from 'react';
import {
  AdminUser,
  Player,
  Coach,
  Sponsor,
  Team,
  LeagueTournament
} from '../../types';

import { store } from '../../services/storage';

import {
  ShieldCheck,
  RefreshCw,
  Star
} from 'lucide-react';

interface AdminDashboardProps {
  admin: AdminUser;
  players: Player[];
  coaches: Coach[];
  sponsors: Sponsor[];
  teams: Team[];
  leagues: LeagueTournament[];
  onLogout: () => void;
  onSelectPlayer: (player: Player) => void;
  onSelectLeague: (league: LeagueTournament) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  admin,
  players,
  coaches,
  sponsors,
  teams,
  leagues,
  onLogout,
  onSelectPlayer,
  onSelectLeague
}) => {
  const [activeTab, setActiveTab] = useState<
    'verifications' | 'leagues' | 'users'
  >('verifications');

  const [notice, setNotice] = useState('');

  const totalCapital = teams.reduce(
    (acc, team) =>
      acc + (team.sponsorshipRequirement?.currentPledged || 0),
    0
  );

  // PLAYER APPROVAL
  const handleVerifyPlayer = (
    playerId: string,
    approve: boolean
  ) => {
    store.adminVerifyPlayer(playerId, approve);

    setNotice(
      approve
        ? `Player ${playerId} approved successfully.`
        : `Approval revoked for player ${playerId}.`
    );

    setTimeout(() => setNotice(''), 2500);
  };

  // FEATURE LEAGUE
  const handleToggleLeagueFeatured = (leagueId: string) => {
    store.adminToggleFeatureLeague(leagueId);

    setNotice(`Updated featured status for league ${leagueId}`);

    setTimeout(() => setNotice(''), 2500);
  };

  // RESET DEMO
  const handleResetDemo = () => {
    if (
      window.confirm(
        'Reset all databases and rosters back to initial demo seeds?'
      )
    ) {
      store.resetDemoData();

      setNotice('Database reset successfully.');

      setTimeout(() => setNotice(''), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 pb-20">

      {/* ADMIN HEADER */}
      <div className="bg-neutral-900 border-b border-neutral-800">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-2xl bg-rose-500/10 border-2 border-rose-500 flex items-center justify-center text-rose-400">
                <ShieldCheck className="w-12 h-12" />
              </div>

              <div>

                <span className="font-mono text-xs font-bold text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/30">
                  ADMIN CONSOLE
                </span>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {admin.name}
                </h1>

                <div className="flex flex-wrap gap-3 text-xs text-neutral-400 mt-2">

                  <span>
                    Admin ID:{' '}
                    <strong className="text-white">
                      {admin.id}
                    </strong>
                  </span>

                  <span>
                    Email:{' '}
                    <strong className="text-white">
                      {admin.email}
                    </strong>
                  </span>

                </div>

              </div>

            </div>

            <div className="flex gap-3">

              <button
                onClick={handleResetDemo}
                className="px-4 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4 text-amber-400" />
                Reset Demo
              </button>

              <button
                onClick={onLogout}
                className="px-4 py-2.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-xs font-semibold border border-rose-800/40"
              >
                Exit Admin
              </button>

            </div>

          </div>

          {/* NOTICE */}
          {notice && (
            <div className="mt-4 p-3 bg-amber-500/20 border border-amber-500/40 rounded-xl text-amber-300 text-xs text-center font-bold">
              {notice}
            </div>
          )}

          {/* ANALYTICS */}
          <div className="mt-6 pt-5 border-t border-neutral-800 grid grid-cols-2 sm:grid-cols-6 gap-3 text-xs">

            <Metric
              label="Total Players"
              value={players.length}
              color="text-emerald-400"
            />

            <Metric
              label="Coaches"
              value={coaches.length}
              color="text-blue-400"
            />

            <Metric
              label="Sponsors"
              value={sponsors.length}
              color="text-amber-400"
            />

            <Metric
              label="Teams"
              value={teams.length}
              color="text-cyan-400"
            />

            <Metric
              label="Leagues"
              value={leagues.length}
              color="text-purple-400"
            />

            <Metric
              label="Capital Pledged"
              value={`â‚¹${totalCapital.toLocaleString('en-IN')}`}
              color="text-emerald-400"
            />

          </div>

        </div>
      </div>

      {/* TABS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">

        <div className="flex overflow-x-auto border-b border-neutral-800 text-xs gap-1 pb-1">

          <TabButton
            active={activeTab === 'verifications'}
            onClick={() => setActiveTab('verifications')}
          >
            Athlete Verification ({players.length})
          </TabButton>

          <TabButton
            active={activeTab === 'leagues'}
            onClick={() => setActiveTab('leagues')}
          >
            Community Leagues ({leagues.length})
          </TabButton>

          <TabButton
            active={activeTab === 'users'}
            onClick={() => setActiveTab('users')}
          >
            User Directory
          </TabButton>

        </div>

        <div className="mt-6">

          {/* ================================= */}
          {/* PLAYER VERIFICATION */}
          {/* ================================= */}

          {activeTab === 'verifications' && (

            <div className="space-y-4">

              <div>
                <h3 className="text-lg font-bold text-white uppercase">
                  Player Verification Queue
                </h3>

                <p className="text-xs text-neutral-400 mt-1">
                  Review registered player profiles and approve eligible
                  profiles for public visibility.
                </p>
              </div>

              <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-x-auto">

                <table className="w-full text-left text-xs">

                  <thead className="bg-neutral-950 text-neutral-400 border-b border-neutral-800 text-[11px] uppercase">

                    <tr>
                      <th className="py-3 px-4">Player</th>
                      <th className="py-3 px-4">Sport</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Certificates</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>

                  </thead>

                  <tbody className="divide-y divide-neutral-800">

                    {players.length === 0 ? (

                      <tr>
                        <td
                          colSpan={6}
                          className="py-10 text-center text-neutral-400"
                        >
                          No registered players found.
                        </td>
                      </tr>

                    ) : (

                      players.map((player) => {

                        const approved =
                          player.verification?.adminVerified === true;

                        return (

                          <tr
                            key={player.id}
                            className="hover:bg-neutral-800/40"
                          >

                            {/* PLAYER */}
                            <td className="py-3 px-4">

                              <button
                                onClick={() => onSelectPlayer(player)}
                                className="font-bold text-white hover:text-amber-400 flex items-center gap-2 text-left"
                              >

                                <img
                                  src={player.photoUrl}
                                  alt={player.fullName}
                                  className="w-9 h-9 rounded-full object-cover border border-neutral-700"
                                />

                                {player.fullName}

                              </button>

                              <span className="font-mono text-[10px] text-amber-400 ml-11 block">
                                {player.id}
                              </span>

                            </td>

                            {/* SPORT */}
                            <td className="py-3 px-4 text-neutral-300">

                              {player.primarySport}

                              <span className="block text-neutral-500 mt-1">
                                {player.playingPosition}
                              </span>

                            </td>

                            {/* LOCATION */}
                            <td className="py-3 px-4 text-neutral-400">
                              {player.district}, {player.state}
                            </td>

                            {/* CERTIFICATES */}
                            <td className="py-3 px-4 text-neutral-300">

                              {player.certificates?.length || 0} Files

                              <span className="block text-neutral-500 mt-1">
                                {player.videos?.length || 0} Videos
                              </span>

                              <span className="block text-neutral-500 text-[10px]">
                                Optional
                              </span>

                            </td>

                            {/* STATUS */}
                            <td className="py-3 px-4">

                              <span
                                className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                                  approved
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : 'bg-amber-500/20 text-amber-400'
                                }`}
                              >
                                {approved
                                  ? 'Approved'
                                  : 'Pending Review'}
                              </span>

                            </td>

                            {/* ACTION */}
                            <td className="py-3 px-4 text-right">

                              {approved ? (

                                <button
                                  onClick={() =>
                                    handleVerifyPlayer(player.id, false)
                                  }
                                  className="px-3 py-1.5 bg-neutral-800 hover:bg-rose-900 text-neutral-300 hover:text-white rounded text-[11px]"
                                >
                                  Revoke Approval
                                </button>

                              ) : (

                                <button
                                  onClick={() =>
                                    handleVerifyPlayer(player.id, true)
                                  }
                                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-[11px]"
                                >
                                  Approve Player âœ“
                                </button>

                              )}

                            </td>

                          </tr>

                        );

                      })

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}

          {/* ================================= */}
          {/* LEAGUES */}
          {/* ================================= */}

          {activeTab === 'leagues' && (

            <div className="space-y-4">

              <div>
                <h3 className="text-lg font-bold text-white uppercase">
                  Community Leagues & Tournaments
                </h3>

                <p className="text-xs text-neutral-400 mt-1">
                  Review submitted leagues and manage featured tournaments.
                </p>
              </div>

              <div className="bg-neutral-900 rounded-2xl border border-neutral-800 overflow-x-auto">

                <table className="w-full text-left text-xs">

                  <thead className="bg-neutral-950 text-neutral-400 border-b border-neutral-800">

                    <tr>
                      <th className="py-3 px-4">League</th>
                      <th className="py-3 px-4">Sport</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Dates</th>
                      <th className="py-3 px-4">Submitted By</th>
                      <th className="py-3 px-4">Prize</th>
                      <th className="py-3 px-4 text-right">Featured</th>
                    </tr>

                  </thead>

                  <tbody className="divide-y divide-neutral-800">

                    {leagues.length === 0 ? (

                      <tr>
                        <td
                          colSpan={7}
                          className="py-10 text-center text-neutral-400"
                        >
                          No leagues available.
                        </td>
                      </tr>

                    ) : (

                      leagues.map((league) => (

                        <tr
                          key={league.id}
                          className="hover:bg-neutral-800/40"
                        >

                          <td className="py-3 px-4">

                            <button
                              onClick={() => onSelectLeague(league)}
                              className="font-bold text-white hover:text-amber-400"
                            >
                              {league.leagueName}
                            </button>

                            <span className="block text-amber-400 text-[10px] font-mono">
                              {league.id}
                            </span>

                          </td>

                          <td className="py-3 px-4 text-emerald-400">
                            {league.sportCategory}
                          </td>

                          <td className="py-3 px-4 text-neutral-300">
                            {league.location}, {league.district}
                          </td>

                          <td className="py-3 px-4 text-neutral-400">
                            {league.startDate} to {league.endDate}
                          </td>

                          <td className="py-3 px-4 text-neutral-300">

                            {league.addedByUserName}

                            <span className="block text-neutral-500 text-[10px]">
                              {league.addedByUserRole}: {league.addedByUserId}
                            </span>

                          </td>

                          <td className="py-3 px-4 text-emerald-400 font-bold">
                            â‚¹{league.prizeMoney.toLocaleString('en-IN')}
                          </td>

                          <td className="py-3 px-4 text-right">

                            <button
                              onClick={() =>
                                handleToggleLeagueFeatured(league.id)
                              }
                              className={`px-3 py-1.5 rounded font-semibold flex items-center gap-2 ml-auto ${
                                league.featured
                                  ? 'bg-amber-500 text-neutral-950'
                                  : 'bg-neutral-800 text-neutral-400 hover:text-white'
                              }`}
                            >

                              <Star
                                className={`w-3.5 h-3.5 ${
                                  league.featured ? 'fill-current' : ''
                                }`}
                              />

                              {league.featured
                                ? 'Featured'
                                : 'Make Featured'}

                            </button>

                          </td>

                        </tr>

                      ))

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}

          {/* ================================= */}
          {/* USER DIRECTORY */}
          {/* ================================= */}

          {activeTab === 'users' && (

            <div className="space-y-6">

              <h3 className="text-lg font-bold text-white uppercase">
                Master User Directory
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">

                {/* COACHES */}
                <UserSection
                  title="Registered Coaches"
                  count={coaches.length}
                  color="text-blue-400"
                >

                  {coaches.map((coach) => (

                    <UserCard
                      key={coach.id}
                      name={coach.fullName}
                      id={coach.id}
                      details={`${coach.sportsSpecialization} Coach Â· ${coach.district}, ${coach.state}`}
                      contact={`${coach.mobile} Â· ${coach.email}`}
                    />

                  ))}

                </UserSection>

                {/* SPONSORS */}
                <UserSection
                  title="Registered Sponsors"
                  count={sponsors.length}
                  color="text-amber-400"
                >

                  {sponsors.map((sponsor) => (

                    <UserCard
                      key={sponsor.id}
                      name={sponsor.sponsorName}
                      id={sponsor.id}
                      details={`${sponsor.category} Â· ${sponsor.organizationName}`}
                      contact={`${sponsor.mobile} Â· ${sponsor.email}`}
                    />

                  ))}

                </UserSection>

                {/* TEAMS */}
                <UserSection
                  title="Registered Teams"
                  count={teams.length}
                  color="text-emerald-400"
                >

                  {teams.map((team) => (

                    <UserCard
                      key={team.id}
                      name={team.teamName}
                      id={team.id}
                      details={`${team.sport} Â· Coach ${team.coachName}`}
                      contact={`Pledged: â‚¹${(
                        team.sponsorshipRequirement?.currentPledged || 0
                      ).toLocaleString('en-IN')}`}
                    />

                  ))}

                </UserSection>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
};


/* ================================= */
/* REUSABLE COMPONENTS */
/* ================================= */

interface MetricProps {
  label: string;
  value: string | number;
  color: string;
}

const Metric: React.FC<MetricProps> = ({
  label,
  value,
  color
}) => (

  <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800">

    <span className="text-neutral-500 block text-[10px] uppercase">
      {label}
    </span>

    <span className={`text-lg font-bold font-mono ${color}`}>
      {value}
    </span>

  </div>

);


interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const TabButton: React.FC<TabButtonProps> = ({
  active,
  onClick,
  children
}) => (

  <button
    onClick={onClick}
    className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg whitespace-nowrap transition ${
      active
        ? 'bg-rose-600 text-white'
        : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
    }`}
  >
    {children}
  </button>

);


interface UserSectionProps {
  title: string;
  count: number;
  color: string;
  children: React.ReactNode;
}

const UserSection: React.FC<UserSectionProps> = ({
  title,
  count,
  color,
  children
}) => (

  <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 space-y-3">

    <h4 className={`font-bold uppercase tracking-wider text-sm flex justify-between ${color}`}>
      {title}
      <span className="font-mono">{count}</span>
    </h4>

    <div className="space-y-2">

      {count === 0 ? (

        <p className="text-neutral-500 text-xs">
          No records available.
        </p>

      ) : children}

    </div>

  </div>

);


interface UserCardProps {
  name: string;
  id: string;
  details: string;
  contact: string;
}

const UserCard: React.FC<UserCardProps> = ({
  name,
  id,
  details,
  contact
}) => (

  <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1">

    <div className="flex justify-between gap-2">

      <span className="font-bold text-white">
        {name}
      </span>

      <span className="font-mono text-neutral-400">
        {id}
      </span>

    </div>

    <div className="text-neutral-400">
      {details}
    </div>

    <div className="text-neutral-500 font-mono text-[10px]">
      {contact}
    </div>

  </div>

);
