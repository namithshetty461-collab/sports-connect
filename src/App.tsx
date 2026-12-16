import React, { useState, useEffect } from 'react';
import { store } from './services/storage';
import {
  AuthUser,
  Player,
  Coach,
  Sponsor,
  Team,
  LeagueTournament,
  UserRole
} from './types';

import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { LeagueSection } from './components/leagues/LeagueSection';
import { PlayersView } from './components/views/PlayersView';
import { CoachesView } from './components/views/CoachesView';
import { SponsorsView } from './components/views/SponsorsView';

import { PlayerDashboard } from './components/dashboards/PlayerDashboard';
import { CoachDashboard } from './components/dashboards/CoachDashboard';
import { SponsorDashboard } from './components/dashboards/SponsorDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';

// Corrected AuthModal import
import { AuthModal } from './components/auth/AuthModal_backup';

import { PlayerDetailModal } from './components/modals/PlayerDetailModal';
import { TeamDetailModal } from './components/modals/TeamDetailModal';
import { SponsorModal } from './components/modals/SponsorModal';
import { AddLeagueModal } from './components/modals/AddLeagueModal';
import { LeagueDetailModal } from './components/modals/LeagueDetailModal';

import { CricketTalentLab } from './components/CricketTalentLab';
import { VideoAnalysis } from './components/VideoAnalysis';

export default function App() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(
    store.getCurrentUser()
  );

  const [players, setPlayers] = useState<Player[]>(store.getPlayers());
  const [coaches, setCoaches] = useState<Coach[]>(store.getCoaches());
  const [sponsors, setSponsors] = useState<Sponsor[]>(store.getSponsors());
  const [teams, setTeams] = useState<Team[]>(store.getTeams());
  const [leagues, setLeagues] = useState<LeagueTournament[]>(store.getLeagues());

  const [currentView, setCurrentView] = useState<
    'home' | 'players' | 'coaches' | 'sponsors' | 'leagues' |
    'about' | 'contact' | 'dashboard' | 'talent' | 'video'
  >('home');

  // Modal states
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authRole, setAuthRole] = useState<UserRole>('player');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [selectedLeague, setSelectedLeague] =
    useState<LeagueTournament | null>(null);

  const [sponsorModalTarget, setSponsorModalTarget] =
    useState<Team | Player | null>(null);

  const [sponsorModalType, setSponsorModalType] =
    useState<'team' | 'player'>('team');

  const [sponsorModalOpen, setSponsorModalOpen] = useState(false);
  const [addLeagueModalOpen, setAddLeagueModalOpen] = useState(false);

  // Subscribe to store updates
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setCurrentUser(store.getCurrentUser());
      setPlayers(store.getPlayers());
      setCoaches(store.getCoaches());
      setSponsors(store.getSponsors());
      setTeams(store.getTeams());
      setLeagues(store.getLeagues());
    });

    return unsubscribe;
  }, []);

  const handleOpenAuth = (
    role: UserRole = 'player',
    mode: 'login' | 'register' = 'login'
  ) => {
    setAuthRole(role);
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleLogout = () => {
    store.logout();
    setCurrentView('home');
  };

  const handleNavigate = (view: any) => {
    if (view === 'about' || view === 'contact') {
      setCurrentView('home');

      setTimeout(() => {
        const el = document.getElementById(view);

        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);

      return;
    }

    if (view === 'dashboard' && !currentUser) {
      handleOpenAuth('player', 'login');
      return;
    }

    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSponsorModal = (
    target: Team | Player,
    type: 'team' | 'player'
  ) => {
    if (!currentUser) {
      handleOpenAuth('sponsor', 'login');
      return;
    }

    setSponsorModalTarget(target);
    setSponsorModalType(type);
    setSponsorModalOpen(true);
  };

  const renderMainContent = () => {
    // Role-specific dashboards
    if (currentView === 'dashboard' && currentUser) {
      switch (currentUser.role) {
        case 'player':
          return (
            <PlayerDashboard
              player={currentUser as Player}
              coaches={coaches}
              teams={teams}
              leagues={leagues}
              onLogout={handleLogout}
              onNavigate={handleNavigate}
              onSelectCoach={(c) => {
                const coachAthletes = players.filter((p) =>
                  c.shortlistedPlayerIds.includes(p.id)
                );

                alert(
                  `Coach ${c.fullName} has scouted ${coachAthletes.length} athletes. Contact: ${c.mobile}`
                );
              }}
              onSelectLeague={(lge) => setSelectedLeague(lge)}
            />
          );

        case 'coach':
          return (
            <CoachDashboard
              coach={currentUser as Coach}
              players={players}
              teams={teams}
              sponsors={sponsors}
              leagues={leagues}
              onLogout={handleLogout}
              onNavigate={handleNavigate}
              onSelectPlayer={(p) => setSelectedPlayer(p)}
              onSelectTeam={(t) => setSelectedTeam(t)}
              onSelectLeague={(lge) => setSelectedLeague(lge)}
            />
          );

        case 'sponsor':
          return (
            <SponsorDashboard
              sponsor={currentUser as Sponsor}
              teams={teams}
              players={players}
              coaches={coaches}
              leagues={leagues}
              onLogout={handleLogout}
              onNavigate={handleNavigate}
              onSelectTeam={(t) => setSelectedTeam(t)}
              onSelectPlayer={(p) => setSelectedPlayer(p)}
              onOpenSponsorModal={handleOpenSponsorModal}
            />
          );

        case 'admin':
          return (
            <AdminDashboard
              admin={currentUser}
              players={players}
              coaches={coaches}
              sponsors={sponsors}
              teams={teams}
              leagues={leagues}
              onLogout={handleLogout}
              onSelectPlayer={(p) => setSelectedPlayer(p)}
              onSelectLeague={(lge) => setSelectedLeague(lge)}
            />
          );
      }
    }

    // Public views
    switch (currentView) {
      case 'talent':
        return <CricketTalentLab />;

      case 'video':
        return <VideoAnalysis />;

      case 'players':
        return (
          <PlayersView
            players={players}
            onSelectPlayer={(p) => setSelectedPlayer(p)}
            currentUser={currentUser}
            onOpenAuth={() => handleOpenAuth('coach', 'login')}
          />
        );

      case 'coaches':
        return (
          <CoachesView
            coaches={coaches}
            onOpenAuth={() => handleOpenAuth('player', 'login')}
          />
        );

      case 'sponsors':
        return (
          <SponsorsView
            sponsors={sponsors}
            onOpenAuth={() => handleOpenAuth('sponsor', 'register')}
          />
        );

      case 'leagues':
        return (
          <LeagueSection
            leagues={leagues}
            currentUser={currentUser}
            onOpenAddLeague={() => setAddLeagueModalOpen(true)}
            onSelectLeague={(l) => setSelectedLeague(l)}
          />
        );

      case 'home':
      default:
        return (
          <Home
            players={players}
            coaches={coaches}
            sponsors={sponsors}
            teams={teams}
            leagues={leagues}
            onOpenAuth={handleOpenAuth}
            onNavigate={handleNavigate}
            onSelectPlayer={(p) => setSelectedPlayer(p)}
            onSelectLeague={(l) => setSelectedLeague(l)}
            onOpenAddLeague={() => setAddLeagueModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-amber-500 selection:text-black">

      <Navbar
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        currentView={currentView}
        onOpenAddLeague={() => setAddLeagueModalOpen(true)}
      />

      <main>
        {renderMainContent()}
      </main>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialRole={authRole}
        initialMode={authMode}
        onSuccess={() => {
          setCurrentView('dashboard');
        }}
      />

      <PlayerDetailModal
        player={selectedPlayer}
        isOpen={!!selectedPlayer}
        onClose={() => setSelectedPlayer(null)}
        currentUser={currentUser}
        onOpenAuth={() => handleOpenAuth('coach', 'login')}
        onInviteToTeam={(p) => {
          if (currentUser?.role === 'coach') {
            setCurrentView('dashboard');
            setSelectedPlayer(null);
          } else {
            handleOpenAuth('coach', 'login');
          }
        }}
        onSponsorPlayer={(p) => {
          setSelectedPlayer(null);
          handleOpenSponsorModal(p, 'player');
        }}
      />

      <TeamDetailModal
        team={selectedTeam}
        isOpen={!!selectedTeam}
        onClose={() => setSelectedTeam(null)}
        currentUser={currentUser}
        onOpenSponsor={(t) => {
          setSelectedTeam(null);
          handleOpenSponsorModal(t, 'team');
        }}
      />

      <SponsorModal
        target={sponsorModalTarget}
        type={sponsorModalType}
        isOpen={sponsorModalOpen}
        onClose={() => {
          setSponsorModalOpen(false);
          setSponsorModalTarget(null);
        }}
        currentUser={currentUser}
        onRequireAuth={() => handleOpenAuth('sponsor', 'login')}
        onSponsorshipPledged={() => {
          // Success callback
        }}
      />

      <AddLeagueModal
        isOpen={addLeagueModalOpen}
        onClose={() => setAddLeagueModalOpen(false)}
        currentUser={currentUser}
        onRequireAuth={() => handleOpenAuth('player', 'login')}
        onLeagueAdded={() => {
          setCurrentView('leagues');
        }}
      />

      <LeagueDetailModal
        league={selectedLeague}
        isOpen={!!selectedLeague}
        onClose={() => setSelectedLeague(null)}
      />

    </div>
  );
}
