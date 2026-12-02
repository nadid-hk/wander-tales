import React, { useState } from 'react';
import {
  Search,
  Users,
  ShieldCheck,
  Compass,
  MapPin,
  UserCheck,
  UserPlus,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { User } from '../types';

interface SearchPeoplePageProps {
  users: User[];
  currentUser: User;
  onToggleFollow: (userId: string) => void;
  onViewProfile: (userId: string) => void;
}

export const SearchPeoplePage: React.FC<SearchPeoplePageProps> = ({
  users,
  currentUser,
  onToggleFollow,
  onViewProfile
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'local' | 'tourist'>('all');

  const filteredUsers = users.filter((u) => {
    if (u.id === currentUser.id) return false; // Don't show myself in search

    if (roleFilter !== 'all' && u.role !== roleFilter) {
      return false;
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchName = u.name.toLowerCase().includes(q);
      const matchUsername = u.username.toLowerCase().includes(q);
      const matchBio = u.bio.toLowerCase().includes(q);
      const matchLoc = u.location.toLowerCase().includes(q);
      if (!matchName && !matchUsername && !matchBio && !matchLoc) return false;
    }

    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Search People &amp; Travel Guides
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Discover verified local guides and fellow backpackers exploring Bangladesh
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-card mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search by name, location (Sylhet, Cox's Bazar), or bio keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-all"
            />
          </div>

          {/* Role Filter Tabs (Local Guide vs Tourist) */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl">
            <button
              onClick={() => setRoleFilter('all')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                roleFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Travelers
            </button>
            <button
              onClick={() => setRoleFilter('local')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                roleFilter === 'local'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Local Guides</span>
            </button>
            <button
              onClick={() => setRoleFilter('tourist')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                roleFilter === 'tourist'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Tourists</span>
            </button>
          </div>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid sm:grid-cols-2 gap-5">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div
                  onClick={() => onViewProfile(user.id)}
                  className="flex items-center gap-3.5 cursor-pointer group"
                >
                  <div className="relative">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-100 group-hover:ring-primary-400 transition-all"
                    />
                    <span
                      className={`absolute bottom-0 right-0 p-1 rounded-full text-white shadow-xs ${
                        user.role === 'local' ? 'bg-amber-500' : 'bg-primary-500'
                      }`}
                    >
                      {user.role === 'local' ? (
                        <ShieldCheck className="w-3 h-3" />
                      ) : (
                        <Compass className="w-3 h-3" />
                      )}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-base group-hover:text-primary-600 transition-colors">
                      {user.name}
                    </h3>
                    <p className="text-xs text-slate-400">@{user.username}</p>
                    <span className="flex items-center gap-1 text-[11px] text-slate-500 mt-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {user.location}
                    </span>
                  </div>
                </div>

                {/* Role badge */}
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                    user.role === 'local'
                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                      : 'bg-sky-100 text-sky-800 border border-sky-200'
                  }`}
                >
                  {user.role === 'local' ? 'Local Guide' : 'Tourist'}
                </span>
              </div>

              {/* Bio summary */}
              <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                {user.bio}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {user.badges.map((b, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-semibold"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions: View Profile & Follow */}
            <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => onViewProfile(user.id)}
                className="flex-1 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-colors border border-slate-200"
              >
                View Profile
              </button>

              <button
                onClick={() => onToggleFollow(user.id)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  user.isFollowing
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-primary-600 hover:bg-primary-700 text-white shadow-xs'
                }`}
              >
                {user.isFollowing ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Follow</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
