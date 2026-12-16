import React from 'react';
import {
  X,
  MapPin,
  Calendar,
  Trophy,
  Phone,
  Mail,
  ExternalLink,
  Share2,
  CheckCircle2,
  Clock,
  FileText
} from 'lucide-react';
import { LeagueTournament } from '../../types';

interface LeagueDetailModalProps {
  league: LeagueTournament | null;
  isOpen: boolean;
  onClose: () => void;
}

export const LeagueDetailModal: React.FC<LeagueDetailModalProps> = ({
  league,
  isOpen,
  onClose
}) => {
  if (!isOpen || !league) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-6">

        {/* Header Poster */}
        <div className="relative h-48 sm:h-64 bg-neutral-950 overflow-hidden">
          <img
            src={league.posterUrl || '/src/assets/images/hero_rural_sports_1793884682647.jpg'}
            alt={league.leagueName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white bg-black/60 hover:bg-black/90 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-amber-500 text-neutral-950 text-xs font-bold font-mono">
                {league.id}
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
                {league.sportCategory}
              </span>
              <span className="text-xs text-neutral-300">
                Organized by {league.organizerName}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white font-display uppercase tracking-tight">
              {league.leagueName}
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[62vh] overflow-y-auto space-y-6 text-xs">

          {/* Key Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-neutral-950 p-4 rounded-xl border border-neutral-800">
            <div>
              <span className="text-neutral-500 block text-[11px]">Total Prize Purse</span>
              <span className="font-mono text-base font-bold text-emerald-400">
                â‚¹{league.prizeMoney.toLocaleString('en-IN')}
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[11px]">Entry Fee</span>
              <span className="font-mono text-base font-bold text-white">
                {league.entryFee === 0 ? 'Free Entry' : `â‚¹${league.entryFee}`}
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[11px]">Tournament Dates</span>
              <span className="font-semibold text-white">
                {league.startDate} to {league.endDate}
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block text-[11px]">Registration Deadline</span>
              <span className="font-semibold text-amber-400">
                {league.registrationDeadline}
              </span>
            </div>
          </div>

          {/* Location & Google Maps */}
          <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 font-bold text-amber-400 text-sm">
                <MapPin className="w-4 h-4" />
                <span>{league.location}</span>
              </div>
              <p className="text-neutral-400 mt-0.5">
                {league.city}, {league.district}, {league.state}
              </p>
            </div>
            <a
              href={league.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-amber-300 font-semibold rounded-lg flex items-center gap-1.5 whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in Google Maps</span>
            </a>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              Tournament Overview & Format
            </h3>
            <p className="text-neutral-300 leading-relaxed text-sm">
              {league.description}
            </p>
          </div>

          {/* Rules & Additional Info */}
          {league.additionalInfo && (
            <div className="p-4 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1">
              <span className="text-xs font-bold text-white uppercase tracking-wider block">
                Federation Guidelines & Accommodations
              </span>
              <p className="text-neutral-400 text-[11px]">
                {league.additionalInfo}
              </p>
            </div>
          )}

          {/* Contact Details & Registration Action */}
          <div className="p-4 bg-gradient-to-r from-neutral-950 to-neutral-900 rounded-xl border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider block">Organizer Contacts</span>
              <div className="flex flex-wrap items-center gap-4 mt-1 font-mono text-neutral-200">
                <a href={`tel:${league.contactPhone}`} className="hover:text-emerald-400 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{league.contactPhone}</span>
                </a>
                <a href={`mailto:${league.contactEmail}`} className="hover:text-blue-400 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  <span>{league.contactEmail}</span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <a
                href={league.registrationLink}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 font-bold uppercase tracking-wider rounded-lg shadow-lg shadow-amber-500/20 text-center"
              >
                Official Entry Link â†’
              </a>
            </div>
          </div>

          <div className="text-[11px] text-neutral-500 text-right">
            Community submitted by: {league.addedByUserName} ({league.addedByUserRole.toUpperCase()})
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-neutral-950 border-t border-neutral-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
