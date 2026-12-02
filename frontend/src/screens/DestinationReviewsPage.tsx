import React, { useState } from 'react';
import {
  Star,
  PlusCircle,
  MapPin,
  Sparkles,
  X
} from 'lucide-react';
import { DestinationReview, User } from '../types';
import { CaptchaWidget } from '../components/CaptchaWidget';

interface DestinationReviewsPageProps {
  reviews: DestinationReview[];
  currentUser: User;
  onAddReview: (review: Omit<DestinationReview, 'id' | 'createdAt'>) => void;
  onViewProfile: (userId: string) => void;
}

export const DestinationReviewsPage: React.FC<DestinationReviewsPageProps> = ({
  reviews,
  currentUser,
  onAddReview,
  onViewProfile
}) => {
  const [selectedDestFilter, setSelectedDestFilter] = useState('All');
  const [showReviewModal, setShowReviewModal] = useState(false);

  // Form states
  const [destination, setDestination] = useState('Sylhet (Ratargul & Jaflong)');
  const [overall, setOverall] = useState(5);
  const [transportation, setTransportation] = useState(5);
  const [accommodation, setAccommodation] = useState(5);
  const [food, setFood] = useState(5);
  const [safety, setSafety] = useState(5);
  const [cleanliness, setCleanliness] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [tips, setTips] = useState('');
  const [visitDate, setVisitDate] = useState('November 2026');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const filteredReviews = reviews.filter((r) => {
    if (selectedDestFilter === 'All') return true;
    return r.destination.toLowerCase().includes(selectedDestFilter.toLowerCase());
  });

  const renderStars = (score: number, max = 5) => {
    return (
      <div className="flex items-center gap-0.5 text-amber-500">
        {[...Array(max)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < Math.round(score) ? 'fill-amber-400 text-amber-500' : 'text-slate-200'
            }`}
          />
        ))}
        <span className="ml-1 text-xs font-bold text-slate-700">{score.toFixed(1)}</span>
      </div>
    );
  };

  const InteractiveStarPicker = ({
    value,
    onChange,
    label
  }: {
    value: number;
    onChange: (val: number) => void;
    label: string;
  }) => {
    return (
      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200">
        <span className="text-xs font-semibold text-slate-700">{label}:</span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChange(s)}
              className="p-1 text-amber-400 hover:scale-110 transition-transform"
            >
              <Star
                className={`w-4 h-4 ${
                  s <= value ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                }`}
              />
            </button>
          ))}
          <span className="w-5 text-right font-bold text-xs text-slate-800">{value}</span>
        </div>
      </div>
    );
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim() || !reviewText.trim()) {
      setErrorMsg('Please specify the destination and your review experience.');
      return;
    }
    if (!isCaptchaVerified) {
      setErrorMsg('Please complete human captcha verification.');
      return;
    }

    onAddReview({
      destination: destination.trim(),
      author: currentUser,
      overall,
      transportation,
      accommodation,
      food,
      safety,
      cleanliness,
      reviewText: reviewText.trim(),
      tips: tips.trim() || 'Book in advance and consult verified local guides.',
      visitDate: visitDate.trim() || 'Recent trip'
    });

    setShowReviewModal(false);
    setReviewText('');
    setTips('');
    setIsCaptchaVerified(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-2">
            <Star className="w-3.5 h-3.5 fill-amber-500" />
            <span>6-Factor Multi-Criteria Ratings</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Destination Reviews &amp; Scores
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Crowd-sourced scores on Transportation, Accommodation, Food, Safety, Cleanliness &amp; Overall Experience.
          </p>
        </div>

        <button
          onClick={() => {
            setShowReviewModal(true);
            setErrorMsg('');
          }}
          className="px-5 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-bold text-sm shadow-md shadow-primary-500/25 transition-all flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Write a Destination Review</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {['All', 'Sylhet', "Cox's Bazar", 'Sajek', 'Bandarban'].map((dest) => (
          <button
            key={dest}
            onClick={() => setSelectedDestFilter(dest)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedDestFilter === dest
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {dest}
          </button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {filteredReviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card hover:shadow-soft transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <img
                  src={rev.author.avatar}
                  alt={rev.author.name}
                  onClick={() => onViewProfile(rev.author.id)}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-slate-100 cursor-pointer"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onViewProfile(rev.author.id)}
                      className="font-bold text-slate-900 hover:text-primary-600 transition-colors text-sm"
                    >
                      {rev.author.name}
                    </button>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      rev.author.role === 'local' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800'
                    }`}>
                      {rev.author.role}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">Visited {rev.visitDate}</span>
                </div>
              </div>

              {/* Destination & Overall Rating */}
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-slate-100 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary-600" />
                  {rev.destination}
                </span>
                <div className="px-3 py-1 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                  <span className="text-sm font-extrabold text-amber-900">{rev.overall.toFixed(1)}</span>
                  <span className="text-[10px] text-amber-700 font-semibold uppercase">Overall</span>
                </div>
              </div>
            </div>

            {/* 6-Factor Criteria Score Breakdown Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 my-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Transport
                </span>
                {renderStars(rev.transportation)}
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Lodging
                </span>
                {renderStars(rev.accommodation)}
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Food &amp; Dining
                </span>
                {renderStars(rev.food)}
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Safety
                </span>
                {renderStars(rev.safety)}
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Cleanliness
                </span>
                {renderStars(rev.cleanliness)}
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Overall Score
                </span>
                {renderStars(rev.overall)}
              </div>
            </div>

            {/* Review text */}
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-3">
              {rev.reviewText}
            </p>

            {/* Pro Tips Box */}
            {rev.tips && (
              <div className="bg-sky-50/70 border border-sky-200/70 p-3 rounded-xl text-xs text-sky-900 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold text-sky-950">Traveler Tips: </strong>
                  <span>{rev.tips}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Review Modal Form */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col">
            <div className="bg-gradient-to-r from-primary-600 via-sky-600 to-adventure-500 p-6 text-white relative flex-shrink-0">
              <button
                onClick={() => setShowReviewModal(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-bold">Write a Multi-Factor Destination Review</h3>
              <p className="text-sky-100 text-xs mt-1">
                Help fellow tourists make informed choices with honest scores across all 6 categories.
              </p>
            </div>

            <form onSubmit={handleReviewSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Destination Name:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sreemangal Tea Country"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Visit Date / Season:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. November 2026"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* 6 Category Rating Pickers */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Rate the 6 Dimensions (1 - 5 Stars):
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  <InteractiveStarPicker
                    label="1. Transportation"
                    value={transportation}
                    onChange={setTransportation}
                  />
                  <InteractiveStarPicker
                    label="2. Accommodation"
                    value={accommodation}
                    onChange={setAccommodation}
                  />
                  <InteractiveStarPicker
                    label="3. Food & Dining"
                    value={food}
                    onChange={setFood}
                  />
                  <InteractiveStarPicker
                    label="4. Safety & Security"
                    value={safety}
                    onChange={setSafety}
                  />
                  <InteractiveStarPicker
                    label="5. Cleanliness"
                    value={cleanliness}
                    onChange={setCleanliness}
                  />
                  <InteractiveStarPicker
                    label="6. Overall Experience"
                    value={overall}
                    onChange={setOverall}
                  />
                </div>
              </div>

              {/* Review Text */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Detailed Destination Review:
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details on road conditions, safety, local people attitude, hidden gems..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Advice / Tips for Future Tourists:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Arrive early at 6 AM; negotiate boat rent beforehand..."
                  value={tips}
                  onChange={(e) => setTips(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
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
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-bold shadow-md shadow-primary-500/20"
                >
                  Submit 6-Factor Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
