import React, { useState } from 'react';
import {
  Player,
  Coach,
  Team,
  LeagueTournament,
  SportCertificate,
  PerformanceVideo
} from '../../types';
import { store } from '../../services/storage';
import {
  Trophy,
  User,
  MapPin,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Play,
  Upload,
  Plus,
  Edit3,
  Mail,
  Phone,
  Bell,
  Users,
  HeartHandshake,
  Clock,
  X,
  ExternalLink
} from 'lucide-react';

interface PlayerDashboardProps {
  player: Player;
  coaches: Coach[];
  teams: Team[];
  leagues: LeagueTournament[];
  onLogout: () => void;
  onNavigate: (view: any) => void;
  onSelectCoach: (coach: Coach) => void;
  onSelectLeague: (league: LeagueTournament) => void;
}

export const PlayerDashboard: React.FC<PlayerDashboardProps> = ({
  player,
  coaches,
  teams,
  leagues,
  onLogout,
  onNavigate,
  onSelectCoach,
  onSelectLeague
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'certificates' | 'videos' | 'invitations' | 'coaches' | 'tournaments'>('overview');

  // Modals inside dashboard
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showUploadCert, setShowUploadCert] = useState(false);
  const [showUploadVideo, setShowUploadVideo] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  // Upload cert state
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certLevel, setCertLevel] = useState('District');
  const [certYear, setCertYear] = useState('2025');

  // Upload video state
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoDesc, setVideoDesc] = useState('');

  // Edit profile state
  const [editName, setEditName] = useState(player.fullName);
  const [editPosition, setEditPosition] = useState(player.playingPosition);
  const [editExperience, setEditExperience] = useState(player.experienceYears);
  const [editSkill, setEditSkill] = useState(player.skillLevel);
  const [editAchievements, setEditAchievements] = useState(player.achievements.join('\n'));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    store.updatePlayerProfile(player.id, {
      fullName: editName,
      playingPosition: editPosition,
      experienceYears: Number(editExperience),
      skillLevel: editSkill,
      achievements: editAchievements.split('\n').filter(Boolean)
    });
    setShowEditProfile(false);
  };

  const handleAddCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certTitle) return;
    store.addPlayerCertificate(player.id, {
      title: certTitle,
      sport: player.primarySport,
      issuedBy: certIssuer || 'District Sports Council',
      year: certYear,
      level: certLevel,
      url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80',
      verified: true
    });
    setCertTitle('');
    setShowUploadCert(false);
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoTitle) return;
    store.addPlayerVideo(player.id, {
      title: videoTitle,
      sport: player.primarySport,
      duration: '1:15',
      videoUrl: videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4',
      thumbnailUrl: '/src/assets/images/hero_rural_sports_1793884682647.jpg',
      description: videoDesc || 'Grassroots trial performance reel'
    });
    setVideoTitle('');
    setVideoUrl('');
    setVideoDesc('');
    setShowUploadVideo(false);
  };

  const handleInvitationResponse = (invitationId: string, accept: boolean) => {
    store.respondToTeamInvitation(player.id, invitationId, accept);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 pb-20">

      {/* Top Banner / Dossier Header */}
      <div className="bg-neutral-900 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

            <div className="flex items-center gap-5">
              <div className="relative">
                <img
                  src={player.photoUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80'}
                  alt={player.fullName}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-amber-500 shadow-xl"
                />
                <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded bg-emerald-500 text-neutral-950 text-[10px] font-black uppercase tracking-wider">
                  {player.verification.badge}
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    ID: {player.id}
                  </span>
                  <span className="text-xs text-neutral-400">Â·</span>
                  <span className="text-xs font-semibold text-emerald-400">
                    {player.primarySport}
                  </span>
                  <span className="text-xs text-neutral-400">Â·</span>
                  <span className="text-xs text-neutral-300">
                    {player.playingPosition}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display uppercase tracking-tight">
                  {player.fullName}
                </h1>

                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {player.district}, {player.state}
                  </span>
                  <span>Â·</span>
                  <span>Age {player.age}</span>
                  <span>Â·</span>
                  <span>{player.skillLevel} Athlete</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <button
                onClick={() => setShowEditProfile(true)}
                className="px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <Edit3 className="w-4 h-4 text-amber-400" />
                <span>Edit Profile</span>
              </button>

              <button
                onClick={onLogout}
                className="px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-rose-950/40 text-neutral-300 hover:text-rose-400 text-xs font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Profile Completion Bar */}
          <div className="mt-6 pt-5 border-t border-neutral-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-neutral-400">Profile Completion:</span>
              <div className="w-48 h-2 rounded-full bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full"
                  style={{ width: `${player.profileCompletion}%` }}
                />
              </div>
              <span className="font-mono font-bold text-amber-400">{player.profileCompletion}%</span>
            </div>

            <div className="flex items-center gap-4 text-neutral-400 text-[11px]">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Aadhaar: <span className="font-mono text-white">{player.verification.aadhaarMasked}</span>
              </span>
              <span>Â·</span>
              <span className="text-amber-400 font-semibold">
                {player.shortlistCount} Coaches Shortlisted You
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex overflow-x-auto border-b border-neutral-800 text-xs gap-1 pb-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Overview & Details
          </button>

          <button
            onClick={() => setActiveTab('certificates')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'certificates'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <span>Certificates</span>
            <span className="px-1.5 py-0.5 rounded-full bg-neutral-800 text-[10px]">
              {player.certificates.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('videos')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'videos'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <span>Performance Videos</span>
            <span className="px-1.5 py-0.5 rounded-full bg-neutral-800 text-[10px]">
              {player.videos.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('invitations')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'invitations'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            <span>Team Invites & Requests</span>
            {player.invitations.filter((i) => i.status === 'pending').length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500 text-neutral-950 text-[10px] font-bold">
                {player.invitations.filter((i) => i.status === 'pending').length} New
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('coaches')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'coaches'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Browse Coaches
          </button>

          <button
            onClick={() => setActiveTab('tournaments')}
            className={`py-2.5 px-4 font-bold uppercase tracking-wider rounded-lg transition whitespace-nowrap ${
              activeTab === 'tournaments'
                ? 'bg-amber-500 text-neutral-950'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            Upcoming Tournaments
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-6">

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Left Column: Personal & Sports info */}
              <div className="lg:col-span-2 space-y-6">

                {/* Personal & Sports Details Card */}
                <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 space-y-4">
                  <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
                    Athletic & Personal Record
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-neutral-500 block">Full Name</span>
                      <span className="text-white font-semibold">{player.fullName}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Date of Birth / Age</span>
                      <span className="text-white font-semibold">{player.dob} ({player.age} yrs)</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Gender</span>
                      <span className="text-white font-semibold">{player.gender}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Primary Sport</span>
                      <span className="text-emerald-400 font-bold">{player.primarySport}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Position / Role</span>
                      <span className="text-white font-semibold">{player.playingPosition}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Skill Level</span>
                      <span className="text-amber-400 font-semibold">{player.skillLevel}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Experience</span>
                      <span className="text-white font-semibold">{player.experienceYears} Years</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Mobile Contact</span>
                      <span className="text-white font-mono">{player.mobile}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Registered Email</span>
                      <span className="text-white">{player.email}</span>
                    </div>
                    <div className="col-span-2 sm:col-span-3">
                      <span className="text-neutral-500 block">Complete Address / Village</span>
                      <span className="text-neutral-300">{player.address}, {player.district}, {player.state} - {player.pincode}</span>
                    </div>
                  </div>
                </div>

                {/* Achievements List */}
                <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 space-y-3">
                  <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <span>Honors & Achievements</span>
                  </h3>
                  <div className="space-y-2 text-xs">
                    {player.achievements.map((ach, idx) => (
                      <div key={idx} className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 flex items-start gap-2.5">
                        <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                        <span className="text-neutral-200">{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tournaments Played */}
                <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 space-y-3">
                  <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider">
                    Previous Tournament Participation
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {player.previousTournaments.map((tourn, idx) => (
                      <div key={idx} className="p-2.5 bg-neutral-950 rounded-lg border border-neutral-800 text-neutral-300">
                        {tourn}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Notifications & Quick stats */}
              <div className="space-y-6">

                {/* Notifications Panel */}
                <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-400" />
                      <span>Notifications</span>
                    </h3>
                    <span className="text-[10px] text-neutral-500 font-mono">
                      {player.notifications.length} Total
                    </span>
                  </div>

                  <div className="space-y-2 text-xs max-h-72 overflow-y-auto">
                    {player.notifications.length === 0 ? (
                      <div className="text-neutral-500 text-center py-4">No notifications yet.</div>
                    ) : (
                      player.notifications.map((notif) => (
                        <div key={notif.id} className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-white">{notif.title}</span>
                            <span className="text-[10px] text-neutral-500">{notif.date}</span>
                          </div>
                          <p className="text-[11px] text-neutral-400">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Quick Upload CTA Cards */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 to-emerald-500/10 border border-amber-500/20 space-y-3">
                  <h4 className="font-bold text-white text-sm">Boost Your Scout Visibility</h4>
                  <p className="text-xs text-neutral-300">
                    Athletes with verified certificates and video clips receive 4x more selection requests from certified coaches.
                  </p>
                  <div className="flex flex-col gap-2 pt-1 text-xs">
                    <button
                      onClick={() => setShowUploadCert(true)}
                      className="w-full py-2 bg-neutral-900 hover:bg-neutral-800 text-amber-400 font-semibold rounded-lg border border-amber-500/30 flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Upload Sports Certificate</span>
                    </button>
                    <button
                      onClick={() => setShowUploadVideo(true)}
                      className="w-full py-2 bg-neutral-900 hover:bg-neutral-800 text-emerald-400 font-semibold rounded-lg border border-emerald-500/30 flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Performance Video</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CERTIFICATES */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-white font-display uppercase">
                    Sports & Achievement Certificates
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Official state, district, and federation participation documents
                  </p>
                </div>
                <button
                  onClick={() => setShowUploadCert(true)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold rounded-lg text-xs flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Upload Certificate</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {player.certificates.map((cert) => (
                  <div key={cert.id} className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                        {cert.level} Level
                      </span>
                      <span className="text-neutral-500 font-mono text-xs">{cert.year}</span>
                    </div>
                    <h4 className="font-bold text-white text-sm">{cert.title}</h4>
                    <p className="text-xs text-neutral-400">Issued by: {cert.issuedBy}</p>
                    <div className="pt-2 border-t border-neutral-800 flex justify-between items-center text-xs">
                      <span className="text-emerald-400 text-[10px] flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Verified Document
                      </span>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-amber-400 hover:underline flex items-center gap-1 text-[11px]"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: VIDEOS */}
          {activeTab === 'videos' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-white font-display uppercase">
                    Performance Videos & Highlights
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Match footage, agility tests, and technique demonstrations
                  </p>
                </div>
                <button
                  onClick={() => setShowUploadVideo(true)}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-lg text-xs flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Upload New Video</span>
                </button>
              </div>

              {playingVideo && (
                <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">Video Player</span>
                    <button onClick={() => setPlayingVideo(null)} className="text-neutral-400 hover:text-white">
                      Close
                    </button>
                  </div>
                  <video src={playingVideo} controls autoPlay className="w-full max-h-80 rounded-xl bg-black" />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {player.videos.map((vid) => (
                  <div key={vid.id} className="bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden group">
                    <div className="relative aspect-video bg-neutral-950">
                      <img
                        src={vid.thumbnailUrl || '/src/assets/images/hero_rural_sports_1793884682647.jpg'}
                        alt={vid.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <button
                        onClick={() => setPlayingVideo(vid.videoUrl)}
                        className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-amber-500 text-neutral-950 flex items-center justify-center hover:scale-110 transition shadow-lg"
                      >
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </button>
                      <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-white font-mono text-[10px]">
                        {vid.duration}
                      </span>
                    </div>

                    <div className="p-4 space-y-2 text-xs">
                      <h4 className="font-bold text-white text-sm">{vid.title}</h4>
                      <p className="text-neutral-400 text-[11px]">{vid.description}</p>
                      <div className="pt-2 border-t border-neutral-800 flex justify-between text-[10px] text-neutral-500">
                        <span>{vid.sport} Showcase</span>
                        <span>{vid.views} Views</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: TEAM INVITATIONS & COACH SELECTIONS */}
          {activeTab === 'invitations' && (
            <div className="space-y-6">

              {/* Team Invites */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-white uppercase font-display">
                  Official Team Invitations
                </h3>
                {player.invitations.length === 0 ? (
                  <div className="p-8 text-center bg-neutral-900 rounded-xl border border-neutral-800 text-neutral-400 text-xs">
                    No pending team invitations at the moment. Coaches scouting your district will send offers here.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {player.invitations.map((inv) => (
                      <div key={inv.id} className="p-5 bg-neutral-900 rounded-xl border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">{inv.teamName}</span>
                            <span className="text-emerald-400 font-semibold">({inv.sport})</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              inv.status === 'accepted'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : inv.status === 'rejected'
                                ? 'bg-rose-500/20 text-rose-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}>
                              {inv.status}
                            </span>
                          </div>
                          <p className="text-neutral-400 mt-1">Invited by: <strong>{inv.coachName}</strong> Â· Position: <strong>{inv.position}</strong></p>
                          <p className="text-neutral-300 mt-2 bg-neutral-950 p-2.5 rounded-lg border border-neutral-800 italic">
                            "{inv.message}"
                          </p>
                        </div>

                        {inv.status === 'pending' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleInvitationResponse(inv.id, true)}
                              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-lg"
                            >
                              Accept Invitation
                            </button>
                            <button
                              onClick={() => handleInvitationResponse(inv.id, false)}
                              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-semibold rounded-lg"
                            >
                              Decline
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Coach Selection Requests */}
              <div className="space-y-3 pt-4 border-t border-neutral-800">
                <h3 className="text-base font-bold text-white uppercase font-display">
                  Coach Trial Inquiries & Selection Requests
                </h3>
                {player.selectionRequests.length === 0 ? (
                  <div className="p-6 text-center bg-neutral-900 rounded-xl border border-neutral-800 text-neutral-400 text-xs">
                    No direct trial requests recorded yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {player.selectionRequests.map((req) => (
                      <div key={req.id} className="p-4 bg-neutral-900 rounded-xl border border-neutral-800 text-xs space-y-2">
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="font-bold text-white text-sm">{req.coachName}</span>
                            <span className="text-neutral-400 ml-2">({req.coachDistrict})</span>
                          </div>
                          <span className="text-[10px] text-neutral-500">{req.dateSent}</span>
                        </div>
                        <p className="text-neutral-300">{req.message}</p>
                        <div className="pt-2 flex justify-between items-center text-[11px] border-t border-neutral-800">
                          <span className="text-amber-400">Sport: {req.sport}</span>
                          <a
                            href={`tel:${req.contactNumber}`}
                            className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-emerald-400 rounded flex items-center gap-1 font-mono"
                          >
                            <Phone className="w-3 h-3" />
                            <span>{req.contactNumber}</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: BROWSE COACHES */}
          {activeTab === 'coaches' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white font-display uppercase">
                  Verified Sports Coaches in India
                </h3>
                <span className="text-xs text-neutral-400">{coaches.length} Coaches Registered</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {coaches.map((c) => (
                  <div key={c.id} className="bg-neutral-900 rounded-xl border border-neutral-800 p-5 space-y-3 flex flex-col justify-between text-xs">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <img
                          src={c.photoUrl}
                          alt={c.fullName}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-xl object-cover border border-blue-500/30"
                        />
                        <div>
                          <span className="font-mono text-[10px] text-blue-400 font-bold">{c.id}</span>
                          <h4 className="font-bold text-white text-sm">{c.fullName}</h4>
                          <span className="text-emerald-400 text-[11px] font-semibold">{c.sportsSpecialization} Coach</span>
                        </div>
                      </div>

                      <p className="text-neutral-400 text-[11px] line-clamp-2">{c.bio}</p>

                      <div className="mt-2 text-neutral-300 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>{c.district}, {c.state} Â· {c.coachingExperienceYears} Yrs Exp</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-800 flex justify-between items-center">
                      <a
                        href={`tel:${c.mobile}`}
                        className="text-emerald-400 hover:underline flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Contact Coach</span>
                      </a>
                      <button
                        onClick={() => onSelectCoach(c)}
                        className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-white rounded font-medium"
                      >
                        Full Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: UPCOMING TOURNAMENTS */}
          {activeTab === 'tournaments' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-white font-display uppercase">
                  Community Tournaments in Your Area
                </h3>
                <button
                  onClick={() => onNavigate('leagues')}
                  className="text-xs text-amber-400 hover:underline font-semibold"
                >
                  View All Leagues â†’
                </button>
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
                          Purse: â‚¹{lge.prizeMoney.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <h4 className="font-bold text-white text-sm mt-1">{lge.leagueName}</h4>
                      <p className="text-neutral-400 mt-0.5">{lge.location}, {lge.district}</p>

                      <div className="mt-2 text-neutral-300 flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                        <span>{lge.startDate} to {lge.endDate} (Deadline: {lge.registrationDeadline})</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-neutral-800 flex justify-between items-center">
                      <a
                        href={lge.googleMapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-amber-400 hover:underline flex items-center gap-1"
                      >
                        <MapPin className="w-3 h-3" />
                        <span>Map Venue</span>
                      </a>
                      <button
                        onClick={() => onSelectLeague(lge)}
                        className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-white rounded font-medium"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* EDIT PROFILE MODAL */}
      {showEditProfile && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-lg space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase font-display">Edit Athlete Profile</h3>
              <button onClick={() => setShowEditProfile(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Playing Position</label>
                <input
                  type="text"
                  value={editPosition}
                  onChange={(e) => setEditPosition(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Experience (Years)</label>
                  <input
                    type="number"
                    value={editExperience}
                    onChange={(e) => setEditExperience(parseInt(e.target.value, 10) || 1)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Skill Level</label>
                  <select
                    value={editSkill}
                    onChange={(e) => setEditSkill(e.target.value as any)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                  >
                    <option value="Grassroots">Grassroots</option>
                    <option value="District">District</option>
                    <option value="State">State</option>
                    <option value="National">National</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Achievements (One per line)</label>
                <textarea
                  rows={3}
                  value={editAchievements}
                  onChange={(e) => setEditAchievements(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowEditProfile(false)}
                  className="px-3 py-1.5 bg-neutral-800 text-neutral-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-amber-500 text-neutral-950 font-bold rounded"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* UPLOAD CERTIFICATE MODAL */}
      {showUploadCert && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-md space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase font-display">Upload Sports Certificate</h3>
              <button onClick={() => setShowUploadCert(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCert} className="space-y-3">
              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Certificate Title *</label>
                <input
                  type="text"
                  required
                  value={certTitle}
                  onChange={(e) => setCertTitle(e.target.value)}
                  placeholder="e.g. Haryana State Rural Gold Citation"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Issuing Authority / Federation</label>
                <input
                  type="text"
                  value={certIssuer}
                  onChange={(e) => setCertIssuer(e.target.value)}
                  placeholder="e.g. State Olympic Association"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Level</label>
                  <select
                    value={certLevel}
                    onChange={(e) => setCertLevel(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                  >
                    <option value="District">District</option>
                    <option value="Division">Division</option>
                    <option value="State">State</option>
                    <option value="National">National</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Year</label>
                  <input
                    type="text"
                    value={certYear}
                    onChange={(e) => setCertYear(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                  />
                </div>
              </div>

              <div className="p-3 bg-neutral-950 rounded-lg border border-dashed border-neutral-700 text-center">
                <Upload className="w-5 h-5 text-neutral-400 mx-auto mb-1" />
                <span className="text-neutral-400 block text-[11px]">PDF / Image Certificate verified by Admin</span>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUploadCert(false)}
                  className="px-3 py-1.5 bg-neutral-800 text-neutral-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-amber-500 text-neutral-950 font-bold rounded"
                >
                  Submit Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* UPLOAD PERFORMANCE VIDEO MODAL */}
      {showUploadVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-md space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase font-display">Add Performance Video</h3>
              <button onClick={() => setShowUploadVideo(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddVideo} className="space-y-3">
              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Video Title *</label>
                <input
                  type="text"
                  required
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  placeholder="e.g. Fast Bowling Speed Trial (138 km/h)"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Video MP4 / Stream URL</label>
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://... or leave blank for demo stream"
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-neutral-300 mb-1">Brief Description</label>
                <textarea
                  rows={2}
                  value={videoDesc}
                  onChange={(e) => setVideoDesc(e.target.value)}
                  placeholder="Match situation, technical skills demonstrated, ground conditions..."
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUploadVideo(false)}
                  className="px-3 py-1.5 bg-neutral-800 text-neutral-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-500 text-neutral-950 font-bold rounded"
                >
                  Publish Video Reel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
