import React, { useState } from 'react';
import {
  PlusCircle,
  Filter,
  Sparkles,
  Users,
  Compass,
  AlertTriangle,
  PhoneCall,
  ShieldCheck,
  Star,
  Bookmark,
  ChevronRight,
  TrendingUp,
  SlidersHorizontal,
  MailCheck
} from 'lucide-react';
import { PostCard } from '../components/PostCard';
import { ExperiencePost, User, CollectionItem } from '../types';

interface HomePageProps {
  posts: ExperiencePost[];
  currentUser: User;
  onNavigate: (tab: string) => void;
  onLike: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onReport: (post: ExperiencePost) => void;
  onViewProfile: (userId: string) => void;
  collections: CollectionItem[];
  onSaveToCollection: (postId: string, collectionId: string) => void;
  onCreateCollection: (name: string, postId: string) => void;
  onOpenEmergency: (destination?: string) => void;
  onOpenVerifyEmail: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  posts,
  currentUser,
  onNavigate,
  onLike,
  onAddComment,
  onReport,
  onViewProfile,
  collections,
  onSaveToCollection,
  onCreateCollection,
  onOpenEmergency,
  onOpenVerifyEmail
}) => {
  // Feed tab filter: "For You" / "Following" / "Local Guides" / "Tourists"
  const [feedFilter, setFeedFilter] = useState<'all' | 'following' | 'local' | 'tourist'>('all');
  // Priority based filtering: All, High, Budget, Safety, Trending
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'budget' | 'safety' | 'trending'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter posts
  const filteredPosts = posts.filter((post) => {
    // Feed filter
    if (feedFilter === 'following' && !post.author.isFollowing && post.author.id !== currentUser.id) {
      return false;
    }
    if (feedFilter === 'local' && post.author.role !== 'local') {
      return false;
    }
    if (feedFilter === 'tourist' && post.author.role !== 'tourist') {
      return false;
    }

    // Priority filter
    if (priorityFilter !== 'all' && post.priority !== priorityFilter) {
      return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchDest = post.destination.toLowerCase().includes(q);
      const matchTitle = post.title.toLowerCase().includes(q);
      const matchContent = post.content.toLowerCase().includes(q);
      const matchAuthor = post.author.name.toLowerCase().includes(q);
      if (!matchDest && !matchTitle && !matchContent && !matchAuthor) return false;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Email Verification Banner if not verified */}
      {!currentUser.isEmailVerified && (
        <div className="mb-6 p-4 bg-gradient-to-r from-amber-500 to-adventure-500 rounded-2xl text-white shadow-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <MailCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Verify your email address</h4>
              <p className="text-xs text-amber-100">
                Unlock official verified traveler badge and join travel buddy groups.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenVerifyEmail}
            className="px-4 py-2 bg-white text-slate-900 rounded-xl text-xs font-bold hover:bg-amber-50 transition-all flex-shrink-0 shadow-sm"
          >
            Verify Now
          </button>
        </div>
      )}

      {/* Grid: Feed Main column (2/3) + Sidebar widgets (1/3) */}
      <div className="grid lg:grid-cols-12 gap-8">
        <main className="lg:col-span-8">
          {/* Wireframe Item 2: Wide button/input bar: "Share your latest experience" */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-card mb-6">
            <div className="flex items-center gap-3.5">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-primary-100 flex-shrink-0"
              />
              <button
                onClick={() => onNavigate('post')}
                className="flex-1 text-left px-4 py-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-2xl text-slate-500 text-sm font-medium transition-all flex items-center justify-between group"
              >
                <span>Share your latest experience or memory...</span>
                <span className="w-8 h-8 rounded-xl bg-primary-600 group-hover:bg-primary-700 text-white flex items-center justify-center transition-colors shadow-xs">
                  <PlusCircle className="w-5 h-5" />
                </span>
              </button>
            </div>

            {/* Quick Shortcuts */}
            <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 text-xs text-slate-500 px-1">
              <button
                onClick={() => onNavigate('post')}
                className="flex items-center gap-1.5 hover:text-primary-600 font-semibold transition-colors"
              >
                <Compass className="w-4 h-4 text-primary-500" />
                <span>Post Experience</span>
              </button>
              <button
                onClick={() => onNavigate('post')}
                className="flex items-center gap-1.5 hover:text-adventure-600 font-semibold transition-colors"
              >
                <Bookmark className="w-4 h-4 text-adventure-500" />
                <span>Quick Memory</span>
              </button>
              <button
                onClick={() => onNavigate('travel-guide')}
                className="flex items-center gap-1.5 hover:text-purple-600 font-semibold transition-colors"
              >
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span>Ask AI Guide</span>
              </button>
            </div>
          </div>

          {/* Wireframe Item 3: Feed Container labelled "Profile option / following" */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-4 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              {/* Profile option / following tabs */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl">
                <button
                  onClick={() => setFeedFilter('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    feedFilter === 'all'
                      ? 'bg-white text-primary-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All Feed
                </button>
                <button
                  onClick={() => setFeedFilter('following')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    feedFilter === 'following'
                      ? 'bg-white text-primary-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Following Profiles
                </button>
                <button
                  onClick={() => setFeedFilter('local')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    feedFilter === 'local'
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Local Guides
                </button>
                <button
                  onClick={() => setFeedFilter('tourist')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    feedFilter === 'tourist'
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tourists
                </button>
              </div>

              {/* Priority Based Filtering (Feature requirement) */}
              <div className="flex items-center gap-1.5 text-xs">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-semibold text-slate-600">Priority:</span>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value as typeof priorityFilter)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-2 py-1 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-primary-500"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High Priority</option>
                  <option value="safety">Safety Alerts</option>
                  <option value="budget">Budget-Friendly</option>
                  <option value="trending">Trending</option>
                </select>
              </div>
            </div>

            {/* Quick destination search */}
            <div className="pt-3 flex gap-2">
              <input
                type="text"
                placeholder="Filter feed by destination (e.g. Sylhet, Cox's Bazar, Sajek)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-2 text-xs font-bold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Wireframe Item 4: Additional Post Cards stacked below (Repeatable list item) */}
          {filteredPosts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-card">
              <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h4 className="text-base font-bold text-slate-800">No posts match your filter</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Try switching the profile feed filter or resetting the priority dropdown to view all traveler stories.
              </p>
              <button
                onClick={() => {
                  setFeedFilter('all');
                  setPriorityFilter('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div>
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={currentUser}
                  onLike={onLike}
                  onAddComment={onAddComment}
                  onReport={onReport}
                  onViewProfile={onViewProfile}
                  collections={collections}
                  onSaveToCollection={onSaveToCollection}
                  onCreateCollection={onCreateCollection}
                  onOpenEmergency={onOpenEmergency}
                />
              ))}
            </div>
          )}
        </main>

        {/* Right Sidebar Widgets */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Ask AI Guide Card */}
          <div className="bg-gradient-to-br from-primary-600 via-sky-600 to-adventure-600 rounded-3xl p-6 text-white shadow-soft relative overflow-hidden">
            <div className="relative z-10">
              <span className="px-2.5 py-0.5 bg-white/20 backdrop-blur rounded-full text-[10px] font-bold uppercase tracking-wider">
                Interactive Assistant
              </span>
              <h3 className="text-xl font-black mt-2">Plan Tour with AI</h3>
              <p className="text-xs text-sky-100 mt-1 leading-relaxed">
                Get custom itineraries, budget calculations, and precautions for any spot in Bangladesh.
              </p>
              <button
                onClick={() => onNavigate('travel-guide')}
                className="mt-4 w-full py-2.5 bg-white text-primary-700 hover:bg-sky-50 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-adventure-500" />
                <span>Open Travel Guide Chatbot</span>
              </button>
            </div>
          </div>

          {/* Quick Travel Buddy Matcher */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-adventure-600" />
                <h4 className="text-sm font-bold text-slate-900">Travel Buddies Looking</h4>
              </div>
              <button
                onClick={() => onNavigate('travel-buddies')}
                className="text-xs font-bold text-primary-600 hover:underline"
              >
                View All
              </button>
            </div>

            <p className="text-xs text-slate-500 mb-3">
              Connect with tourists planning trips around the same time:
            </p>

            <div className="space-y-3">
              <div
                onClick={() => onNavigate('travel-buddies')}
                className="p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/70 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">Amiakhum Waterfall Trek</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    2 slots open
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Bandarban • Dec 18 - 22, 2026</p>
              </div>

              <div
                onClick={() => onNavigate('travel-buddies')}
                className="p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/70 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">Tanguar Haor Houseboat</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    3 slots open
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Sylhet Haor • Jan 05 - 09, 2027</p>
              </div>
            </div>
          </div>

          {/* Destination Reviews Hub Shortcut */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <h4 className="text-sm font-bold text-slate-900">Destination Reviews</h4>
              </div>
              <button
                onClick={() => onNavigate('destination-reviews')}
                className="text-xs font-bold text-primary-600 hover:underline"
              >
                Explore
              </button>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Rated on Transportation, Accommodation, Food, Safety, Cleanliness &amp; Overall experience.
            </p>
            <button
              onClick={() => onNavigate('destination-reviews')}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Browse 6-Criteria Reviews</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Saved Collections Widget */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-adventure-600" />
                <h4 className="text-sm font-bold text-slate-900">Your Collections</h4>
              </div>
              <button
                onClick={() => onNavigate('collections')}
                className="text-xs font-bold text-primary-600 hover:underline"
              >
                Manage
              </button>
            </div>
            <div className="space-y-2">
              {collections.slice(0, 2).map((col) => (
                <div
                  key={col.id}
                  onClick={() => onNavigate('collections')}
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span className="text-xs font-medium text-slate-800 truncate">{col.name}</span>
                  <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                    {col.postIds.length} saved
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Hotline Shortcut */}
          <div className="bg-rose-50 border border-rose-200 rounded-3xl p-5 text-rose-900">
            <div className="flex items-center gap-2 mb-2">
              <PhoneCall className="w-4 h-4 text-rose-600" />
              <h4 className="text-sm font-bold text-rose-950">Emergency Numbers &amp; Help</h4>
            </div>
            <p className="text-xs text-rose-800 leading-relaxed mb-3">
              Tourist Police, Medical Rescue, and Regional Checkpoint numbers across Bangladesh.
            </p>
            <button
              onClick={() => onOpenEmergency()}
              className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
            >
              Open Emergency Directory
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
