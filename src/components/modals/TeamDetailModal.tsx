import React, { useState } from 'react';
import {
  X,
  Trophy,
  Users,
  MapPin,
  Phone,
  DollarSign,
  HeartHandshake,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { Team, AuthUser } from '../../types';

interface TeamDetailModalProps {
  team: Team | null;
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onOpenSponsor: (team: Team) => void;
}

export const TeamDetailModal: React.FC<TeamDetailModalProps> = ({
  team,
  isOpen,
  onClose,
  currentUser,
  onOpenSponsor
}) => {
  if (!isOpen || !team) return null;

  const req = team.sponsorshipRequirement;
  const pct = Math.min(100, Math.round((req.currentPledged / (req.estimatedBudget || 1)) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-6">

        {/* Header */}
        <div className="relative h-48 sm:h-56 bg-neutral-950 overflow-hidden">
          <img
            src={team.teamPhotoUrl || '/src/assets/images/football_rural_team_1793884682305.jpg'}
            alt={team.teamName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/60 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white bg-black/50 hover:bg-black/80 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-amber-500 text-neutral-950 text-xs font-bold font-mono">
                {team.id}
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
                {team.sport}
              </span>
              <span className="text-xs text-neutral-300 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {team.district}, {team.state}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white font-display uppercase tracking-tight">
              {team.teamName}
            </h1>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[62vh] overflow-y-auto space-y-6 text-xs">

          {/* Coach Dossier Strip */}
          <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider block">Head Coach</span>
              <span className="text-base font-bold text-white">{team.coachName}</span>
              <span className="text-neutral-500 ml-2 font-mono">({team.coachId})</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${team.coachMobile}`}
                className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-emerald-400 flex items-center gap-1.5 font-medium"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Coach</span>
              </a>
              <button
                onClick={() => onOpenSponsor(team)}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold uppercase tracking-wider shadow-md shadow-amber-500/20 flex items-center gap-1.5"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Sponsor Team</span>
              </button>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              About the Team
            </h3>
            <p className="text-neutral-300 leading-relaxed text-sm">
              {team.description}
            </p>
          </div>

          {/* Sponsorship Requirement Card */}
          {req && req.needed && (
            <div className="p-4 bg-neutral-950 rounded-xl border border-amber-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                    Sponsorship Requirement
                  </span>
                  <h4 className="text-sm font-bold text-white">{req.title}</h4>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  req.status === 'Fully Funded' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {req.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {req.categories.map((c) => (
                  <span key={c} className="px-2 py-0.5 bg-neutral-800 text-neutral-300 rounded text-[11px]">
                    {c}
                  </span>
                ))}
              </div>

              <p className="text-neutral-400 text-[11px]">{req.details}</p>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-neutral-400">
                    Pledged: <strong className="text-amber-400">â‚¹{req.currentPledged.toLocaleString('en-IN')}</strong>
                  </span>
                  <span className="text-neutral-400">
                    Target: <strong className="text-white">â‚¹{req.estimatedBudget.toLocaleString('en-IN')}</strong> ({pct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-neutral-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Pledges List */}
              {req.pledges.length > 0 && (
                <div className="pt-2 border-t border-neutral-800 space-y-1.5">
                  <span className="text-[10px] text-neutral-500 uppercase font-semibold">Confirmed Backers</span>
                  {req.pledges.map((p, idx) => (
                    <div key={idx} className="flex justify-between items-center text-[11px] p-2 bg-neutral-900 rounded border border-neutral-800">
                      <div>
                        <span className="font-semibold text-white">{p.sponsorName}</span>
                        <span className="text-neutral-500 ml-2">({p.category})</span>
                      </div>
                      <span className="font-mono text-emerald-400 font-bold">
                        â‚¹{p.amount.toLocaleString('en-IN')} âœ“
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Roster Members */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>Squad Roster ({team.members.length} of {team.playersRequired} Required)</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {team.members.map((m, idx) => (
                <div key={idx} className="p-2.5 bg-neutral-950 rounded-lg border border-neutral-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-[10px] text-amber-400">
                      {idx + 1}
                    </div>
                    <div>
                      <span className="font-semibold text-white block">{m.playerName}</span>
                      <span className="text-[10px] text-neutral-400">{m.position}</span>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                    m.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                  }`}>
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Team Achievements */}
          <div>
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5" />
              <span>Honors & Track Record</span>
            </h3>
            <div className="space-y-1.5">
              {team.teamAchievements.map((ach, idx) => (
                <div key={idx} className="p-2.5 bg-neutral-950 rounded-lg border border-neutral-800 text-neutral-300">
                  {ach}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-neutral-950 border-t border-neutral-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
