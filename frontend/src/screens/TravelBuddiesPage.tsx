import React, { useState } from 'react';
import {
  Users,
  MapPin,
  Calendar,
  DollarSign,
  PlusCircle,
  Search,
  CheckCircle2,
  X,
  Compass,
  Send,
  Sparkles
} from 'lucide-react';
import { TravelBuddy, User } from '../types';
import { CaptchaWidget } from '../components/CaptchaWidget';

interface TravelBuddiesPageProps {
  buddies: TravelBuddy[];
  currentUser: User;
  onAddBuddyTrip: (trip: Omit<TravelBuddy, 'id' | 'currentBuddies' | 'status'>) => void;
  onViewProfile: (userId: string) => void;
}

export const TravelBuddiesPage: React.FC<TravelBuddiesPageProps> = ({
  buddies,
  currentUser,
  onAddBuddyTrip,
  onViewProfile
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [connectedTripIds, setConnectedTripIds] = useState<string[]>([]);

  // Form states
  const [destination, setDestination] = useState('');
  const [travelDates, setTravelDates] = useState('');
  const [budgetEst, setBudgetEst] = useState('');
  const [preferredStyle, setPreferredStyle] = useState('Backpacking & Adventure');
  const [description, setDescription] = useState('');
  const [maxBuddies, setMaxBuddies] = useState('4');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const filteredTrips = buddies.filter((b) => {
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchDest = b.destination.toLowerCase().includes(q);
      const matchStyle = b.preferredStyle.toLowerCase().includes(q);
      const matchDesc = b.description.toLowerCase().includes(q);
      if (!matchDest && !matchStyle && !matchDesc) return false;
    }
    return true;
  });

  const handleJoinTrip = (tripId: string) => {
    if (!connectedTripIds.includes(tripId)) {
      setConnectedTripIds([...connectedTripIds, tripId]);
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim() || !travelDates.trim() || !description.trim()) {
      setErrorMsg('Please fill in destination, travel dates, and description.');
      return;
    }
    if (!isCaptchaVerified) {
      setErrorMsg('Please complete human captcha verification.');
      return;
    }

    onAddBuddyTrip({
      user: currentUser,
      destination: destination.trim(),
      travelDates: travelDates.trim(),
      budgetEst: budgetEst.trim() || '8,000 - 12,000 BDT',
      preferredStyle: preferredStyle,
      description: description.trim(),
      maxBuddies: parseInt(maxBuddies, 10) || 4
    });

    setShowCreateModal(false);
    setDestination('');
    setTravelDates('');
    setDescription('');
    setIsCaptchaVerified(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-adventure-700 text-xs font-bold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Tourists Matching Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Find Your Travel Buddies
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Connect with fellow tourists traveling to the same destination around the same time.
          </p>
        </div>

        <button
          onClick={() => {
            setShowCreateModal(true);
            setErrorMsg('');
          }}
          className="px-5 py-3 bg-adventure-500 hover:bg-adventure-600 text-white rounded-2xl font-bold text-sm shadow-md shadow-adventure-500/25 transition-all flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Post a Buddy Request</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-card mb-8 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search by destination (Bandarban, Sylhet, Sajek) or travel style..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:bg-white focus:ring-2 focus:ring-adventure-500 focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Trips Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTrips.map((trip) => {
          const isConnected = connectedTripIds.includes(trip.id);
          const isMyTrip = trip.user.id === currentUser.id;

          return (
            <div
              key={trip.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Host User Info */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    onClick={() => onViewProfile(trip.user.id)}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <img
                      src={trip.user.avatar}
                      alt={trip.user.name}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100 group-hover:ring-adventure-400 transition-all"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-adventure-600 transition-colors">
                        {trip.user.name}
                      </h4>
                      <span className="text-[10px] text-slate-400 block">
                        Host • {trip.user.role === 'local' ? 'Local Guide' : 'Tourist'}
                      </span>
                    </div>
                  </div>

                  {/* Slots Badge */}
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold">
                    {trip.currentBuddies}/{trip.maxBuddies} Joined
                  </span>
                </div>

                {/* Destination */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                  {trip.destination}
                </h3>

                {/* Meta Items */}
                <div className="space-y-1.5 text-xs text-slate-600 mb-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-adventure-500" />
                    <span>Dates: <strong>{trip.travelDates}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Est. Budget: <strong>{trip.budgetEst}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Compass className="w-3.5 h-3.5 text-primary-500" />
                    <span>Style: <strong>{trip.preferredStyle}</strong></span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                  {trip.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-slate-100">
                {isMyTrip ? (
                  <span className="block text-center py-2 bg-slate-100 text-slate-500 rounded-xl text-xs font-bold">
                    Your Trip Posting
                  </span>
                ) : isConnected ? (
                  <div className="py-2.5 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold text-center border border-emerald-200 flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Request Sent to {trip.user.name.split(' ')[0]}!</span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleJoinTrip(trip.id)}
                    className="w-full py-2.5 bg-adventure-500 hover:bg-adventure-600 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5"
                  >
                    <Users className="w-4 h-4" />
                    <span>Connect with Buddy</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col">
            <div className="bg-gradient-to-r from-adventure-500 to-orange-500 p-6 text-white relative flex-shrink-0">
              <button
                onClick={() => setShowCreateModal(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-bold">Post a Travel Buddy Request</h3>
              <p className="text-orange-100 text-xs mt-1">
                Find fellow travelers to share expenses, hire guides, or explore safely together.
              </p>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Destination:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Tanguar Haor, Sunamganj or Cox's Bazar"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Planned Dates:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Jan 10 - Jan 14, 2027"
                    value={travelDates}
                    onChange={(e) => setTravelDates(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Estimated Budget:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 10,000 BDT"
                    value={budgetEst}
                    onChange={(e) => setBudgetEst(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Travel Style:
                </label>
                <select
                  value={preferredStyle}
                  onChange={(e) => setPreferredStyle(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none bg-slate-50"
                >
                  <option value="Backpacking & Adventure">Backpacking &amp; Adventure</option>
                  <option value="Eco-conscious & Camping">Eco-conscious &amp; Camping</option>
                  <option value="Relaxation & Resorts">Relaxation &amp; Resorts</option>
                  <option value="Photography & Heritage">Photography &amp; Heritage</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Trip Description &amp; Plans:
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details about guide hiring, cottage reservations, fitness level required..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
                  required
                />
              </div>

              {/* Captcha */}
              <CaptchaWidget isVerified={isCaptchaVerified} onVerify={setIsCaptchaVerified} />

              {errorMsg && (
                <p className="text-xs text-red-600 bg-red-50 p-2 rounded-lg border border-red-200">
                  {errorMsg}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-adventure-500 hover:bg-adventure-600 text-white rounded-xl text-sm font-bold shadow-md shadow-adventure-500/20"
                >
                  Publish Buddy Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
