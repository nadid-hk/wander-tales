import React, { useState } from 'react';
import {
  MapPin,
  Calendar,
  ShieldCheck,
  Compass,
  UserCheck,
  UserPlus,
  AlertTriangle,
  Heart,
  Share2,
  Bookmark,
  CheckCircle2,
  MailCheck,
  Edit3
} from 'lucide-react';
import { User, ExperiencePost, Memory, CollectionItem } from '../types';
import { PostCard } from '../components/PostCard';

interface ProfilePageProps {
  user: User;
  currentUser: User;
  posts: ExperiencePost[];
  memories: Memory[];
  onToggleFollow: (userId: string) => void;
  onReportUser: (user: User) => void;
  onLikePost: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onReportPost: (post: ExperiencePost) => void;
  onViewProfile: (userId: string) => void;
  collections: CollectionItem[];
  onSaveToCollection: (postId: string, collectionId: string) => void;
  onCreateCollection: (name: string, postId: string) => void;
  onOpenEmergency: (destination: string) => void;
  onOpenVerifyEmail: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  currentUser,
  posts,
  memories,
  onToggleFollow,
  onReportUser,
  onLikePost,
  onAddComment,
  onReportPost,
  onViewProfile,
  collections,
  onSaveToCollection,
  onCreateCollection,
  onOpenEmergency,
  onOpenVerifyEmail
}) => {
  const isMe = user.id === currentUser.id;
  const userPosts = posts.filter((p) => p.author.id === user.id);
  const userMemories = memories.filter((m) => m.author.id === user.id);

  // Active section tab toggle: "Posts he did" vs "Memories"
  const [activeSection, setActiveSection] = useState<'posts' | 'memories'>('posts');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Profile Header Box (Wireframe Spec: Circular avatar, Short bio details, Follow button) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Circular Profile Picture */}
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-4 ring-primary-100 shadow-md"
              />
              <span
                className={`absolute bottom-1 right-1 p-1.5 rounded-full text-white shadow-sm ${
                  user.role === 'local' ? 'bg-amber-500' : 'bg-primary-500'
                }`}
              >
                {user.role === 'local' ? (
                  <ShieldCheck className="w-5 h-5" />
                ) : (
                  <Compass className="w-5 h-5" />
                )}
              </span>
            </div>

            {/* User details */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">{user.name}</h2>

                {/* Local Guide vs Tourist Definition Badge */}
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    user.role === 'local'
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : 'bg-sky-100 text-sky-800 border border-sky-300'
                  }`}
                >
                  {user.role === 'local' ? 'Verified Local Guide' : 'Tourist Traveler'}
                </span>

                {user.isEmailVerified ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Email Verified
                  </span>
                ) : isMe ? (
                  <button
                    onClick={onOpenVerifyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold transition-colors"
                  >
                    <MailCheck className="w-3.5 h-3.5 text-amber-600" />
                    Verify Email
                  </button>
                ) : null}
              </div>

              <p className="text-xs font-mono text-slate-400 mt-0.5">@{user.username}</p>

              {/* Role explanation */}
              <p className="text-xs font-medium text-slate-600 mt-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                {user.roleDescription}
              </p>

              {/* Bio (Short details about him/her) */}
              <p className="text-sm text-slate-700 mt-2.5 max-w-xl leading-relaxed">
                {user.bio}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-3">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary-500" />
                  {user.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {user.joinedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Action buttons: Follow / Report */}
          <div className="flex flex-col sm:items-end gap-3 w-full sm:w-auto">
            {!isMe ? (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                {/* Follow Button (Wireframe Spec: [Follow] button) */}
                <button
                  onClick={() => onToggleFollow(user.id)}
                  className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-sm ${
                    user.isFollowing
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      : 'bg-primary-600 hover:bg-primary-700 text-white shadow-primary-500/25'
                  }`}
                >
                  {user.isFollowing ? (
                    <>
                      <UserCheck className="w-4 h-4 text-emerald-600" />
                      <span>Following</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>Follow</span>
                    </>
                  )}
                </button>

                {/* Report User */}
                <button
                  onClick={() => onReportUser(user)}
                  className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 rounded-2xl transition-colors"
                  title="Report abusive account"
                >
                  <AlertTriangle className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <span className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold border border-slate-200">
                Viewing Own Profile
              </span>
            )}

            {/* Travel Stats */}
            <div className="flex items-center gap-4 text-center mt-1">
              <div>
                <span className="text-base font-extrabold text-slate-900 block">
                  {user.followersCount}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                  Followers
                </span>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div>
                <span className="text-base font-extrabold text-slate-900 block">
                  {user.followingCount}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                  Following
                </span>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div>
                <span className="text-base font-extrabold text-slate-900 block">
                  {user.tripsCompleted}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">Trips</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Between Wireframe Section 1 and Section 2 */}
      <div className="flex items-center gap-3 border-b border-slate-200 pb-3 mb-6">
        <button
          onClick={() => setActiveSection('posts')}
          className={`px-4 py-2 rounded-2xl text-sm font-bold transition-all ${
            activeSection === 'posts'
              ? 'bg-primary-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Posts he did ({userPosts.length})
        </button>

        <button
          onClick={() => setActiveSection('memories')}
          className={`px-4 py-2 rounded-2xl text-sm font-bold transition-all ${
            activeSection === 'memories'
              ? 'bg-adventure-500 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Memories Timeline ({userMemories.length})
        </button>
      </div>

      {/* Section 1: "Posts he did": rounded container listing that user's experience posts */}
      {activeSection === 'posts' && (
        <section className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              Posts by {user.name}
            </h3>
            <span className="text-xs text-slate-500">{userPosts.length} travel experiences</span>
          </div>

          {userPosts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-card">
              <Compass className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <h4 className="text-base font-bold text-slate-800">No experience posts yet</h4>
              <p className="text-xs text-slate-500 mt-1">
                {user.name} has not published any detailed travel stories yet.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {userPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={currentUser}
                  onLike={onLikePost}
                  onAddComment={onAddComment}
                  onReport={onReportPost}
                  onViewProfile={onViewProfile}
                  collections={collections}
                  onSaveToCollection={onSaveToCollection}
                  onCreateCollection={onCreateCollection}
                  onOpenEmergency={onOpenEmergency}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Section 2: "Memories": rounded container listing that user's memories (Travel memories timeline) */}
      {activeSection === 'memories' && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {user.name}&apos;s Travel Memories Timeline
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Quick chronological moments, campfire thoughts &amp; snapshot quotes
              </p>
            </div>
            <span className="px-3 py-1 bg-adventure-100 text-adventure-800 rounded-full text-xs font-bold">
              {userMemories.length} Memories Saved
            </span>
          </div>

          {userMemories.length === 0 ? (
            <div className="text-center py-12">
              <Bookmark className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <h4 className="text-base font-bold text-slate-800">No memories recorded yet</h4>
              <p className="text-xs text-slate-500 mt-1">
                Quick memories from trips will appear here in chronological timeline order.
              </p>
            </div>
          ) : (
            <div className="relative pl-6 sm:pl-8 border-l-2 border-adventure-200 space-y-8">
              {userMemories.map((mem) => (
                <div key={mem.id} className="relative group">
                  {/* Timeline Node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-adventure-500 ring-4 ring-adventure-100" />

                  <div className="bg-slate-50 hover:bg-slate-100/80 p-5 rounded-2xl border border-slate-200 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-adventure-700 bg-adventure-50 px-2.5 py-1 rounded-lg">
                        <MapPin className="w-3.5 h-3.5" />
                        {mem.destination}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{mem.date}</span>
                    </div>

                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-serif italic">
                      &ldquo;{mem.text}&rdquo;
                    </p>

                    {mem.photoUrl && (
                      <div className="mt-3 rounded-xl overflow-hidden max-w-sm h-48 border border-slate-200">
                        <img
                          src={mem.photoUrl}
                          alt={mem.destination}
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        />
                      </div>
                    )}

                    <div className="mt-3 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1.5 text-rose-600 font-semibold">
                        <Heart className="w-3.5 h-3.5 fill-rose-500" />
                        {mem.likesCount} appreciations
                      </span>
                      <span className="text-[11px] text-slate-400">{mem.createdAt}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
