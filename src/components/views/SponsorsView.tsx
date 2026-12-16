import React, { useState } from 'react';
import { Sponsor, AuthUser } from '../../types';
import { Building2, HeartHandshake, MapPin, Mail, Phone, CheckCircle2, Search } from 'lucide-react';

interface SponsorsViewProps {
  sponsors: Sponsor[];
  onOpenAuth: () => void;
}

export const SponsorsView: React.FC<SponsorsViewProps> = ({
  sponsors,
  onOpenAuth
}) => {
  const [search, setSearch] = useState('');

  const filtered = sponsors.filter((s) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = s.sponsorName.toLowerCase().includes(q);
      const matchOrg = s.organizationName.toLowerCase().includes(q);
      const matchCat = s.category.toLowerCase().includes(q);
      if (!matchName && !matchOrg && !matchCat) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-display uppercase tracking-tight">
          Sports Sponsors & CSR Directory
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Corporate CSR foundations, philanthropists, and sports equipment brands funding grassroots talent.
        </p>
      </div>

      <div className="max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search sponsors by brand, organization, or category..."
          className="w-full px-4 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs text-white"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filtered.map((sponsor) => (
          <div key={sponsor.id} className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 space-y-4 flex flex-col justify-between text-xs">
            <div>
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center text-xl border-2 border-amber-500/30">
                  SP
                </div>
                <div>
                  <span className="font-mono text-[10px] text-amber-400 font-bold">{sponsor.id}</span>
                  <h3 className="text-lg font-bold text-white uppercase font-display">{sponsor.sponsorName}</h3>
                  <span className="text-neutral-400 text-xs">{sponsor.organizationName}</span>
                </div>
              </div>

              <p className="text-neutral-300 text-xs leading-relaxed">{sponsor.organizationDetails}</p>

              <div className="mt-3 space-y-1 text-neutral-400">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{sponsor.district}, {sponsor.state}</span>
                </div>
                <div className="text-emerald-400 font-semibold">
                  Sponsorship Focus: {sponsor.category}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
              <span className="text-neutral-400">Patron: {sponsor.contactPerson}</span>
              <a
                href={`mailto:${sponsor.email}`}
                className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-amber-300 font-semibold flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Sponsor</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
