import React, { useState } from 'react';
import {
  X,
  HeartHandshake,
  Building2,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Info
} from 'lucide-react';
import { Team, Player, AuthUser, SponsorshipCategory, Sponsor } from '../../types';
import { store } from '../../services/storage';

interface SponsorModalProps {
  target: Team | Player | null;
  type: 'team' | 'player';
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onRequireAuth: () => void;
  onSponsorshipPledged: () => void;
}

const CATEGORIES: SponsorshipCategory[] = [
  'Sports Equipment',
  'Jerseys',
  'Training Expenses',
  'Travel Expenses',
  'Tournament Registration',
  'Financial Support'
];

export const SponsorModal: React.FC<SponsorModalProps> = ({
  target,
  type,
  isOpen,
  onClose,
  currentUser,
  onRequireAuth,
  onSponsorshipPledged
}) => {
  const [amount, setAmount] = useState<number>(25000);
  const [category, setCategory] = useState<SponsorshipCategory>('Sports Equipment');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen || !target) return null;

  const isSponsor = currentUser?.role === 'sponsor';
  const targetTitle = type === 'team' ? (target as Team).teamName : (target as Player).fullName;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!currentUser) {
      onRequireAuth();
      return;
    }

    if (!isSponsor) {
      setErrorMsg('Please sign in with a Sponsor account (SPN0001) to pledge official sponsorship.');
      return;
    }

    if (!amount || amount <= 0) {
      setErrorMsg('Please specify a valid sponsorship contribution amount.');
      return;
    }

    if (type === 'team') {
      const team = target as Team;
      store.pledgeSponsorship(currentUser.id, team.id, amount, category, note || 'Direct CSR / Local Support');
    } else {
      const player = target as Player;
      store.sponsorPlayerDirectly(currentUser.id, player.id, amount, category, note || 'Direct Athlete Support');
    }

    setSuccessMsg(`Sponsorship of â‚¹${amount.toLocaleString('en-IN')} successfully pledged and approved!`);
    setTimeout(() => {
      onSponsorshipPledged();
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-6">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white uppercase font-display tracking-tight">
                SPONSORSHIP PROPOSAL
              </h2>
              <p className="text-xs text-neutral-400">
                Backing {type === 'team' ? 'Team' : 'Athlete'}: <strong className="text-white">{targetTitle}</strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Payment & Compliance notice */}
        <div className="px-6 py-3 bg-neutral-950/70 border-b border-neutral-800 text-[11px] text-neutral-400 flex items-start gap-2">
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong>Statutory Compliance:</strong> In accordance with sports sponsorship guidelines, this platform records verified commitments and initiates direct disbursement to coach/academy bank accounts upon formal MoU execution.
          </span>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">

          {/* Target Summary */}
          <div className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 space-y-1">
            <span className="text-[10px] text-neutral-500 uppercase font-semibold">Beneficiary</span>
            <div className="text-sm font-bold text-white">{targetTitle}</div>
            <div className="text-[11px] text-amber-400">
              {type === 'team'
                ? `${(target as Team).sport} Â· ${(target as Team).district}, ${(target as Team).state}`
                : `${(target as Player).primarySport} Â· ${(target as Player).district}, ${(target as Player).state}`
              }
            </div>
          </div>

          {/* Amount Selection */}
          <div>
            <label className="block font-semibold text-neutral-300 mb-1">
              Sponsorship Contribution (â‚¹ INR) *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-neutral-400 font-bold">â‚¹</span>
              <input
                type="number"
                min={1000}
                step={1000}
                required
                value={amount}
                onChange={(e) => setAmount(parseInt(e.target.value, 10) || 0)}
                className="w-full pl-8 pr-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white font-bold font-mono text-sm focus:border-amber-400 focus:outline-none"
              />
            </div>

            {/* Quick Amount Chips */}
            <div className="flex gap-2 mt-2">
              {[15000, 25000, 50000, 100000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono border transition ${
                    amount === val
                      ? 'border-amber-400 bg-amber-400/15 text-amber-400 font-bold'
                      : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white'
                  }`}
                >
                  â‚¹{val.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block font-semibold text-neutral-300 mb-1">
              Sponsorship Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SponsorshipCategory)}
              className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Note / Deliverables */}
          <div>
            <label className="block font-semibold text-neutral-300 mb-1">
              Sponsorship Note / Branding Deliverables
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Sponsor logo placement on official jerseys, social media mentions, equipment donation..."
              className="w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-white"
            />
          </div>

          {/* Footer actions */}
          <div className="pt-2 border-t border-neutral-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-neutral-950 font-bold uppercase tracking-wider shadow-lg shadow-amber-500/20"
            >
              Confirm Sponsorship Pledge
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
