import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Trophy,
  MapPin,
  Calendar,
  Play,
  FileText,
  Bookmark,
  Send,
  UserPlus,
  HeartHandshake,
  Phone,
  Mail,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { Player, AuthUser, Coach } from '../../types';
import { store } from '../../services/storage';

interface PlayerDetailModalProps {
  player: Player | null;
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onOpenAuth: () => void;
  onInviteToTeam?: (player: Player) => void;
  onSponsorPlayer?: (player: Player) => void;
}

export const PlayerDetailModal: React.FC<PlayerDetailModalProps> = ({
  player,
  isOpen,
  onClose,
  currentUser,
  onOpenAuth,
  onInviteToTeam,
  onSponsorPlayer
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'certificates' | 'videos'>('overview');
  const [selectionMsg, setSelectionMsg] = useState('');
  const [showRequestBox, setShowRequestBox] = useState(false);
  const [actionNotice, setActionNotice] = useState('');
  const [playingVideoUrl, setPlayingVideoUrl] = useState<string | null>(null);

  if (!isOpen || !player) return null;

  const isCoach = currentUser?.role === 'coach';
  const isSponsor = currentUser?.role === 'sponsor';
  const coachUser = isCoach ? (currentUser as Coach) : null;
  const isShortlisted = coachUser ? coachUser.shortlistedPlayerIds.includes(player.id) : false;

  const handleToggleShortlist = () => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    if (!isCoach) return;
    store.toggleShortlist(currentUser.id, player.id);
    setActionNotice(isShortlisted ? 'Removed from shortlist' : 'Added to scouting shortlist');
    setTimeout(() => setActionNotice(''), 2000);
  };

  const handleSendSelectionRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    if (!isCoach || !selectionMsg) return;

    store.sendSelectionRequest(currentUser.id, player.id, selectionMsg);
    setShowRequestBox(false);
    setSelectionMsg('');
    setActionNotice('Selection trial invitation sent to athlete!');
    setTimeout(() => setActionNotice(''), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-6">

        {/* Header Bar */}
        <div className="relative bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 p-6 border-b border-neutral-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative">
              <img
                src={player.photoUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80'}
                alt={player.fullName}
                referrerPolicy="no-referrer"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-amber-500/40 shadow-xl"
              />
              <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded bg-emerald-500 text-neutral-950 text-[10px] font-black uppercase tracking-wider">
                {player.verification.badge}
              </span>
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  {player.id}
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

              <h1 className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight uppercase">
                {player.fullName}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  {player.district}, {player.state}
                </span>
                <span>Â·</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                  Age {player.age} ({player.gender})
                </span>
                <span>Â·</span>
                <span>{player.skillLevel} Level</span>
              </div>
            </div>

            {/* Quick Actions for Coach & Sponsor */}
            <div className="flex flex-wrap sm:flex-col gap-2 w-full sm:w-auto">
              {isCoach && (
                <>
                  <button
                    onClick={handleToggleShortlist}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                      isShortlisted
                        ? 'bg-amber-500 text-neutral-950'
                        : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
                  </button>

                  <button
                    onClick={() => setShowRequestBox(!showRequestBox)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-1.5 transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Selection Request</span>
                  </button>

                  {onInviteToTeam && (
                    <button
                      onClick={() => onInviteToTeam(player)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-1.5 transition"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Invite to Team</span>
                    </button>
                  )}
                </>
              )}

              {isSponsor && onSponsorPlayer && (
                <button
                  onClick={() => onSponsorPlayer(player)}
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-neutral-950 flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Sponsor Athlete</span>
                </button>
              )}
            </div>
          </div>

          {/* Action Notification banner */}
          {actionNotice && (
            <div className="mt-4 p-2 bg-emerald-500/20 border border-emerald-500/40 rounded-lg text-emerald-300 text-xs text-center font-medium">
              {actionNotice}
            </div>
          )}

          {/* Inline Selection Request Box */}
          {showRequestBox && (
            <form onSubmit={handleSendSelectionRequest} className="mt-4 p-3 bg-neutral-950 rounded-xl border border-blue-500/30 text-xs space-y-2">
              <span className="font-semibold text-blue-300 block">
                Send Direct Selection Trial Invitation to {player.fullName}
              </span>
              <textarea
                rows={2}
                required
                value={selectionMsg}
                onChange={(e) => setSelectionMsg(e.target.value)}
                placeholder="Include date, academy address, and requirements for trials..."
                className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-lg text-white"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRequestBox(false)}
                  className="px-3 py-1 bg-neutral-800 text-neutral-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded"
                >
                  Send Official Request
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-neutral-800 bg-neutral-950/60 px-6 text-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 font-bold uppercase tracking-wider border-b-2 transition ${
              activeTab === 'overview'
                ? 'border-amber-400 text-amber-400 bg-amber-400/5'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Overview & Stats
          </button>
          <button
            onClick={() => setActiveTab('certificates')}
            className={`py-3 px-4 font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'certificates'
                ? 'border-amber-400 text-amber-400 bg-amber-400/5'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <span>Certificates</span>
            <span className="px-1.5 py-0.2 rounded-full bg-neutral-800 text-[10px]">
              {player.certificates.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`py-3 px-4 font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
              activeTab === 'videos'
                ? 'border-amber-400 text-amber-400 bg-amber-400/5'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <span>Performance Videos</span>
            <span className="px-1.5 py-0.2 rounded-full bg-neutral-800 text-[10px]">
              {player.videos.length}
            </span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 max-h-[60vh] overflow-y-auto text-xs space-y-6">
          {activeTab === 'overview' && (
            <>
              {/* Verification & ID Trust Badge */}
              <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="text-neutral-500 block text-[11px]">Aadhaar Masked ID</span>
                  <span className="font-mono text-neutral-200 font-semibold">{player.verification.aadhaarMasked}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[11px]">Face Liveness</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[11px]">Citizenship</span>
                  <span className="text-emerald-400 font-semibold">Indian Citizen (Rural)</span>
                </div>
                <div>
                  <span className="text-neutral-500 block text-[11px]">Scouting Verification</span>
                  <span className={`font-semibold ${player.verification.adminVerified ? 'text-amber-400' : 'text-neutral-400'}`}>
                    {player.verification.adminVerified ? 'State Certified' : 'Community Verified'}
                  </span>
                </div>
              </div>

              {/* Sports Specifications */}
              <div>
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                  Sports Discipline & Role
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800">
                    <span className="text-neutral-500 block text-[11px]">Primary Sport</span>
                    <span className="text-white font-semibold text-sm">{player.primarySport}</span>
                  </div>
                  <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800">
                    <span className="text-neutral-500 block text-[11px]">Playing Position</span>
                    <span className="text-white font-semibold text-sm">{player.playingPosition}</span>
                  </div>
                  <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800">
                    <span className="text-neutral-500 block text-[11px]">Experience</span>
                    <span className="text-white font-semibold text-sm">{player.experienceYears} Years</span>
                  </div>
                  <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800">
                    <span className="text-neutral-500 block text-[11px]">Secondary Disciplines</span>
                    <span className="text-neutral-300 font-medium text-xs">
                      {player.multipleSports.join(', ')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>Key Achievements & Medals</span>
                </h3>
                <div className="space-y-2">
                  {player.achievements.map((ach, idx) => (
                    <div key={idx} className="p-3 bg-neutral-950 rounded-lg border border-neutral-800 flex items-start gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span className="text-neutral-200">{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Previous Tournaments */}
              <div>
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                  Tournament History & Leagues
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {player.previousTournaments.map((tourn, idx) => (
                    <div key={idx} className="p-2.5 bg-neutral-950 rounded-lg border border-neutral-800 text-neutral-300 flex items-center justify-between">
                      <span>{tourn}</span>
                      <span className="text-[10px] text-neutral-500">Official Entry</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Athlete */}
              <div className="p-4 bg-gradient-to-r from-neutral-950 to-neutral-900 rounded-xl border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="font-semibold text-white block">Official Contact Dossier</span>
                  <span className="text-[11px] text-neutral-400">Address: {player.address}, {player.district}, {player.state}</span>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`tel:${player.mobile}`}
                    className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-emerald-400 rounded-lg flex items-center gap-1.5 font-medium"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Athlete</span>
                  </a>
                  <a
                    href={`mailto:${player.email}`}
                    className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-blue-400 rounded-lg flex items-center gap-1.5 font-medium"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </>
          )}

          {activeTab === 'certificates' && (
            <div className="space-y-4">
              {player.certificates.length === 0 ? (
                <div className="p-8 text-center text-neutral-500">
                  No sports certificates uploaded yet for this athlete.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {player.certificates.map((cert) => (
                    <div key={cert.id} className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                          {cert.level} Level
                        </span>
                        <span className="text-neutral-500 text-[11px]">{cert.year}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                      <p className="text-[11px] text-neutral-400">Issued by: {cert.issuedBy}</p>

                      <div className="pt-2 flex items-center justify-between border-t border-neutral-800/80">
                        <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Verified Document
                        </span>
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-amber-400 hover:underline flex items-center gap-1 text-[11px]"
                        >
                          <span>View Full Certificate</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="space-y-4">
              {/* Active playing video display */}
              {playingVideoUrl && (
                <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-amber-400">Live Video Preview</span>
                    <button
                      onClick={() => setPlayingVideoUrl(null)}
                      className="text-neutral-400 hover:text-white text-xs"
                    >
                      Close Player
                    </button>
                  </div>
                  <video
                    src={playingVideoUrl}
                    controls
                    autoPlay
                    className="w-full rounded-lg max-h-72 bg-black"
                  />
                </div>
              )}

              {player.videos.length === 0 ? (
                <div className="p-8 text-center text-neutral-500">
                  No performance videos uploaded yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {player.videos.map((vid) => (
                    <div key={vid.id} className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-2 group">
                      <div className="relative rounded-lg overflow-hidden aspect-video bg-neutral-900">
                        <img
                          src={vid.thumbnailUrl || '/src/assets/images/hero_rural_sports_1793884682647.jpg'}
                          alt={vid.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <button
                          onClick={() => setPlayingVideoUrl(vid.videoUrl)}
                          className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-amber-500/90 text-neutral-950 flex items-center justify-center hover:scale-110 shadow-lg transition"
                        >
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </button>
                        <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-white font-mono text-[10px]">
                          {vid.duration}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-white text-xs">{vid.title}</h4>
                        <p className="text-[11px] text-neutral-400 mt-0.5">{vid.description}</p>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-neutral-500 pt-1 border-t border-neutral-800">
                        <span>{vid.sport} Showcase</span>
                        <span>{vid.views} Scouts Viewed</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-neutral-950 border-t border-neutral-800 flex justify-between items-center text-xs">
          <span className="text-neutral-500 font-mono">
            LOCO SPORTS EXPO VERIFIED DOSSIER Â· {player.id}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
