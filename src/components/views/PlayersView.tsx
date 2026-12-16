import React, { useState } from 'react';
import { Player } from '../../types';
import {
  Search,
  MapPin,
  Trophy,
  Bookmark,
  CheckCircle2
} from 'lucide-react';

interface PlayersViewProps {
  players: Player[];
  onSelectPlayer: (player: Player) => void;
  currentUser: any;
  onOpenAuth: () => void;
}

// Check required profile information
const hasRequiredDetails = (player: Player): boolean => {
  const requiredFields = [
    player.fullName,
    player.dob,
    player.gender,
    player.mobile,
    player.email,
    player.address,
    player.district,
    player.state,
    player.pincode,
    player.primarySport,
    player.playingPosition,
    player.skillLevel
  ];

  const allFieldsCompleted = requiredFields.every(
    (field) =>
      typeof field === 'string' && field.trim().length > 0
  );

  const validAge =
    Number.isFinite(player.age) && player.age > 0;

  const validExperience =
    Number.isFinite(player.experienceYears) &&
    player.experienceYears >= 0;

  return allFieldsCompleted && validAge && validExperience;
};

export const PlayersView: React.FC<PlayersViewProps> = ({
  players,
  onSelectPlayer
}) => {

  const [search, setSearch] = useState('');
  const [sportFilter, setSportFilter] = useState('all');
  const [skillFilter, setSkillFilter] = useState('all');

  // Only approved players with complete required details
  const approvedPlayers = players.filter(
    (player) =>
      player.verification?.adminVerified === true &&
      hasRequiredDetails(player)
  );

  // Apply search and filters
  const filtered = approvedPlayers.filter((player) => {

    if (
      sportFilter !== 'all' &&
      player.primarySport !== sportFilter
    ) {
      return false;
    }

    if (
      skillFilter !== 'all' &&
      player.skillLevel !== skillFilter
    ) {
      return false;
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      const matchName =
        player.fullName.toLowerCase().includes(query);

      const matchDistrict =
        player.district.toLowerCase().includes(query);

      const matchSport =
        player.primarySport.toLowerCase().includes(query);

      const matchState =
        player.state.toLowerCase().includes(query);

      if (
        !matchName &&
        !matchDistrict &&
        !matchSport &&
        !matchState
      ) {
        return false;
      }
    }

    return true;
  });

  const sports = Array.from(
    new Set(
      approvedPlayers.map((player) => player.primarySport)
    )
  );

  const skillLevels = [
    'Grassroots',
    'District',
    'State',
    'National',
    'International'
  ];

  return (

    <div className="min-h-screen bg-neutral-950 text-neutral-100 pb-20">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="mb-8">

          <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">
            Discover Talent
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            Discover Players
          </h1>

          <p className="text-neutral-400 text-sm mt-3 max-w-2xl">
            Explore player profiles approved by our admin team.
            Beginners are welcome, and achievements and certificates
            are optional.
          </p>

        </div>

        {/* SEARCH AND FILTERS */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 mb-8">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* SEARCH */}
            <div className="relative">

              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />

              <input
                type="text"
                placeholder="Search name, district or sport..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-emerald-500"
              />

            </div>

            {/* SPORT FILTER */}
            <select
              value={sportFilter}
              onChange={(e) => setSportFilter(e.target.value)}
              className="bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            >

              <option value="all">
                All Sports
              </option>

              {sports.map((sport) => (

                <option key={sport} value={sport}>
                  {sport}
                </option>

              ))}

            </select>

            {/* SKILL FILTER */}
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              className="bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            >

              <option value="all">
                All Skill Levels
              </option>

              {skillLevels.map((level) => (

                <option key={level} value={level}>
                  {level}
                </option>

              ))}

            </select>

          </div>

        </div>

        {/* PLAYER COUNT */}
        <div className="flex justify-between items-center mb-5">

          <h2 className="text-lg font-bold text-white">
            Approved Athletes
          </h2>

          <span className="text-xs text-emerald-400 font-semibold">
            {filtered.length} Players Found
          </span>

        </div>

        {/* PLAYER CARDS */}
        {filtered.length === 0 ? (

          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl py-16 px-5 text-center">

            <Search className="w-10 h-10 text-neutral-600 mx-auto mb-4" />

            <h3 className="text-lg font-bold text-white">
              No Players Found
            </h3>

            <p className="text-sm text-neutral-400 mt-2">
              No approved player profiles match your search or filters.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {filtered.map((player) => (

              <div
                key={player.id}
                onClick={() => onSelectPlayer(player)}
                className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition cursor-pointer group"
              >

                {/* PLAYER IMAGE */}
                <div className="relative h-56 bg-neutral-800">

                  <img
                    src={player.photoUrl}
                    alt={player.fullName}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute top-3 right-3">

                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      APPROVED
                    </span>

                  </div>

                </div>

                {/* PLAYER DETAILS */}
                <div className="p-5">

                  <div className="flex justify-between items-start gap-2">

                    <div>

                      <h3 className="text-lg font-bold text-white">
                        {player.fullName}
                      </h3>

                      <p className="text-xs text-emerald-400 mt-1">
                        {player.primarySport} Â· {player.playingPosition}
                      </p>

                    </div>

                    <Trophy className="w-5 h-5 text-amber-400 shrink-0" />

                  </div>

                  {/* LOCATION */}
                  <div className="flex items-center gap-2 text-xs text-neutral-400 mt-4">

                    <MapPin className="w-3.5 h-3.5" />

                    {player.district}, {player.state}

                  </div>

                  {/* PLAYER INFO */}
                  <div className="grid grid-cols-2 gap-3 mt-5">

                    <div className="bg-neutral-950 rounded-lg p-3">

                      <span className="text-[10px] text-neutral-500 block">
                        Age
                      </span>

                      <span className="text-sm font-bold text-white">
                        {player.age} Years
                      </span>

                    </div>

                    <div className="bg-neutral-950 rounded-lg p-3">

                      <span className="text-[10px] text-neutral-500 block">
                        Experience
                      </span>

                      <span className="text-sm font-bold text-white">
                        {player.experienceYears} Years
                      </span>

                    </div>

                  </div>

                  {/* SKILL LEVEL */}
                  <div className="mt-4">

                    <span className="text-[10px] text-neutral-500 block mb-1">
                      Skill Level
                    </span>

                    <span className="text-xs font-semibold text-blue-400">
                      {player.skillLevel}
                    </span>

                  </div>

                  {/* ACHIEVEMENTS - OPTIONAL */}
                  {player.achievements?.length > 0 && (

                    <div className="mt-4">

                      <span className="text-[10px] text-neutral-500 block mb-1">
                        Achievement
                      </span>

                      <p className="text-xs text-neutral-300">
                        {player.achievements[0]}
                      </p>

                    </div>

                  )}

                  {/* VIEW PROFILE */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPlayer(player);
                    }}
                    className="w-full mt-5 py-3 rounded-xl bg-neutral-800 hover:bg-emerald-600 text-white text-xs font-bold transition"
                  >
                    View Player Profile â†’
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );
};
