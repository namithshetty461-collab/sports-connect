import React, { useState } from 'react';
import { Coach, SportType } from '../../types';
import { Award, MapPin, Phone, Mail, CheckCircle2, Search } from 'lucide-react';

interface CoachesViewProps {
  coaches: Coach[];
  onOpenAuth: () => void;
}

export const CoachesView: React.FC<CoachesViewProps> = ({
  coaches
}) => {
  const [search, setSearch] = useState('');

  const filtered = coaches.filter((c) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = c.fullName.toLowerCase().includes(q);
      const matchSport = c.sportsSpecialization.toLowerCase().includes(q);
      const matchDist = c.district.toLowerCase().includes(q);
      if (!matchName && !matchSport && !matchDist) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-display uppercase tracking-tight">
          Certified Coaches Directory
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Connect with experienced NIS and state-certified mentors developing rural athletic powerhouses.
        </p>
      </div>

      <div className="max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search coaches by name, sport, or district..."
          className="w-full px-4 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((coach) => (
          <div key={coach.id} className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 space-y-4 flex flex-col justify-between text-xs">
            <div>
              <div className="flex items-center gap-4 mb-3">
                <img
                  src={coach.photoUrl}
                  alt={coach.fullName}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-500/40"
                />
                <div>
                  <span className="font-mono text-[10px] text-blue-400 font-bold">{coach.id}</span>
                  <h3 className="text-lg font-bold text-white uppercase font-display">{coach.fullName}</h3>
                  <span className="text-emerald-400 font-semibold">{coach.sportsSpecialization} Specialization</span>
                </div>
              </div>

              <p className="text-neutral-300 text-xs leading-relaxed">{coach.bio}</p>

              <div className="mt-3 space-y-1 text-neutral-400">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{coach.district}, {coach.state} Â· {coach.coachingExperienceYears} Years Experience</span>
                </div>
                <div className="flex items-center gap-1 text-emerald-400 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{coach.certificates[0]?.name || 'Certified Federation Coach'}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
              <a
                href={`tel:${coach.mobile}`}
                className="px-3.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-emerald-400 font-mono font-medium flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{coach.mobile}</span>
              </a>
              <a
                href={`mailto:${coach.email}`}
                className="px-3.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-blue-400 font-medium flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
