import React, { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  MapPin,
  Calendar,
  AlertTriangle,
  PhoneCall,
  ShieldCheck,
  Compass,
  Send,
  Check,
  FolderPlus
} from 'lucide-react';
import { ExperiencePost, User, CollectionItem } from '../types';

interface PostCardProps {
  post: ExperiencePost;
  currentUser: User;
  onLike: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onReport: (post: ExperiencePost) => void;
  onViewProfile: (userId: string) => void;
  collections: CollectionItem[];
  onSaveToCollection: (postId: string, collectionId: string) => void;
  onCreateCollection: (name: string, postId: string) => void;
  onOpenEmergency: (destination: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  currentUser,
  onLike,
  onAddComment,
  onReport,
  onViewProfile,
  collections,
  onSaveToCollection,
  onCreateCollection,
  onOpenEmergency
}) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [showCollectionMenu, setShowCollectionMenu] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText.trim());
    setCommentText('');
  };

  const isSavedInAny = collections.some(c => c.postIds.includes(post.id));

  return (
    <article className="bg-white rounded-3xl border border-slate-200/90 shadow-card hover:shadow-soft transition-all duration-300 overflow-hidden mb-6">
      {/* Post Header */}
      <div className="p-5 sm:p-6 pb-3 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <button
            onClick={() => onViewProfile(post.author.id)}
            className="relative flex-shrink-0 group"
          >
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100 group-hover:ring-primary-400 transition-all"
            />
            <span
              className={`absolute -bottom-1 -right-1 p-0.5 rounded-full text-white ${
                post.author.role === 'local' ? 'bg-amber-500' : 'bg-primary-500'
              }`}
              title={post.author.role === 'local' ? 'Verified Local Guide' : 'Tourist Traveler'}
            >
              {post.author.role === 'local' ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : (
                <Compass className="w-3.5 h-3.5" />
              )}
            </span>
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => onViewProfile(post.author.id)}
                className="font-bold text-slate-900 hover:text-primary-600 transition-colors text-base text-left"
              >
                {post.author.name}
              </button>

              {/* Local Guide vs Tourist Badge (defined clearly) */}
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                  post.author.role === 'local'
                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                    : 'bg-sky-100 text-sky-800 border border-sky-200'
                }`}
              >
                {post.author.role === 'local' ? 'Local Guide' : 'Tourist'}
              </span>

              {post.priority && post.priority !== 'normal' && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  post.priority === 'high' ? 'bg-rose-100 text-rose-700' :
                  post.priority === 'safety' ? 'bg-amber-100 text-amber-800' :
                  post.priority === 'budget' ? 'bg-emerald-100 text-emerald-800' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {post.priority === 'high' ? 'High Priority' :
                   post.priority === 'safety' ? 'Safety Alert' :
                   post.priority === 'budget' ? 'Budget Friendly' : 'Trending'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
              <span>@{post.author.username}</span>
              <span>•</span>
              <span>{post.createdAt}</span>
            </div>
          </div>
        </div>

        {/* Post Actions Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-8 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-20 animate-fade-in">
              <button
                onClick={() => {
                  setShowMenu(false);
                  onReport(post);
                }}
                className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4" />
                Report this post
              </button>
              <button
                onClick={() => {
                  setShowMenu(false);
                  onOpenEmergency(post.destination);
                }}
                className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-slate-400" />
                Emergency for location
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Meta tags (Destination & Days spent) */}
      <div className="px-5 sm:px-6 py-2 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 rounded-xl text-xs font-semibold">
          <MapPin className="w-3.5 h-3.5 text-primary-600" />
          {post.destination}
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 rounded-xl text-xs font-semibold">
          <Calendar className="w-3.5 h-3.5 text-adventure-500" />
          {post.daysSpent} Days Spent
        </span>
      </div>

      {/* Post Content */}
      <div className="px-5 sm:px-6 py-2">
        {post.title && (
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 leading-snug">
            {post.title}
          </h3>
        )}
        <p className={`text-sm sm:text-base text-slate-700 whitespace-pre-line leading-relaxed ${
          !isExpanded && post.content.length > 280 ? 'line-clamp-3' : ''
        }`}>
          {post.content}
        </p>

        {post.content.length > 280 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-bold text-primary-600 hover:text-primary-700 mt-1.5 inline-block"
          >
            {isExpanded ? 'Show less' : 'Read full experience...'}
          </button>
        )}
      </div>

      {/* Precaution Box if available */}
      {post.precautions && (
        <div className="mx-5 sm:mx-6 my-2 bg-amber-50/80 border border-amber-200/80 rounded-2xl p-3.5 flex items-start gap-2.5 text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <strong className="font-bold text-amber-950">Precaution for this place: </strong>
            <span>{post.precautions}</span>
          </div>
        </div>
      )}

      {/* Emergency number pill */}
      {post.emergencyNumber && (
        <div className="mx-5 sm:mx-6 my-1.5 flex items-center justify-between bg-rose-50/70 border border-rose-200/70 rounded-xl px-3.5 py-2 text-xs text-rose-800">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-3.5 h-3.5 text-rose-600" />
            <span>Emergency Contact: <strong className="font-mono font-bold">{post.emergencyNumber}</strong></span>
          </div>
          <button
            onClick={() => onOpenEmergency(post.destination)}
            className="text-[11px] font-bold text-rose-700 hover:underline"
          >
            Directory
          </button>
        </div>
      )}

      {/* Media Gallery */}
      {post.photos && post.photos.length > 0 && (
        <div className="px-5 sm:px-6 py-3">
          <div className={`grid gap-2 rounded-2xl overflow-hidden ${
            post.photos.length === 1 ? 'grid-cols-1' :
            post.photos.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
          }`}>
            {post.photos.map((photo, i) => (
              <div
                key={i}
                onClick={() => setSelectedPhoto(photo)}
                className={`relative group cursor-pointer overflow-hidden bg-slate-100 ${
                  post.photos.length === 1 ? 'h-72 sm:h-96' : 'h-44 sm:h-60'
                }`}
              >
                <img
                  src={photo}
                  alt={`Photo from ${post.destination}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-white text-xs font-semibold bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-sm">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Engagement Actions Bar */}
      <div className="px-5 sm:px-6 py-3 border-t border-slate-100 flex items-center justify-between text-slate-500">
        <div className="flex items-center gap-1 sm:gap-3">
          {/* Like */}
          <button
            onClick={() => onLike(post.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              post.isLiked
                ? 'text-rose-600 bg-rose-50'
                : 'hover:text-rose-600 hover:bg-slate-100 text-slate-600'
            }`}
          >
            <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{post.likesCount}</span>
          </button>

          {/* Comment */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-primary-600 hover:bg-slate-100 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{post.comments.length}</span>
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-primary-600 hover:bg-slate-100 transition-colors"
          >
            {isCopied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-600">Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>{post.sharesCount}</span>
              </>
            )}
          </button>
        </div>

        {/* Bookmark / Collection */}
        <div className="relative">
          <button
            onClick={() => setShowCollectionMenu(!showCollectionMenu)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              isSavedInAny
                ? 'text-adventure-600 bg-adventure-50'
                : 'text-slate-600 hover:text-adventure-600 hover:bg-slate-100'
            }`}
            title="Save to Collection or Bookmarks"
          >
            <Bookmark className={`w-4 h-4 ${isSavedInAny ? 'fill-adventure-500 text-adventure-500' : ''}`} />
            <span className="hidden sm:inline">Save</span>
          </button>

          {showCollectionMenu && (
            <div className="absolute right-0 bottom-10 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-30 animate-fade-in">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Save to Collections
              </h4>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {collections.map((col) => {
                  const saved = col.postIds.includes(post.id);
                  return (
                    <button
                      key={col.id}
                      onClick={() => {
                        onSaveToCollection(post.id, col.id);
                        setShowCollectionMenu(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-xl text-xs flex items-center justify-between hover:bg-slate-50 transition-colors"
                    >
                      <span className="truncate font-medium text-slate-700">{col.name}</span>
                      {saved ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <span className="text-[10px] text-slate-400">Add</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Create new collection inline */}
              <div className="mt-3 pt-2 border-t border-slate-100">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="New collection name..."
                    value={newColName}
                    onChange={(e) => setNewColName(e.target.value)}
                    className="flex-1 px-2 py-1 text-xs border rounded-lg border-slate-200 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newColName.trim()) return;
                      onCreateCollection(newColName.trim(), post.id);
                      setNewColName('');
                      setShowCollectionMenu(false);
                    }}
                    className="p-1.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-xs"
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Expandable Comments Section */}
      {showComments && (
        <div className="bg-slate-50/80 p-5 border-t border-slate-100 space-y-4">
          <div className="space-y-3">
            {post.comments.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-2">
                No comments yet. Be the first to share thoughts or ask a question!
              </p>
            ) : (
              post.comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-2.5">
                  <img
                    src={comment.author.avatar}
                    alt={comment.author.name}
                    className="w-7 h-7 rounded-full object-cover mt-0.5"
                  />
                  <div className="flex-1 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900">{comment.author.name}</span>
                        <span className={`text-[9px] px-1 rounded uppercase font-bold ${
                          comment.author.role === 'local' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700'
                        }`}>
                          {comment.author.role}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400">{comment.createdAt}</span>
                    </div>
                    <p className="text-xs text-slate-700">{comment.text}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Add comment input */}
          <form onSubmit={handleCommentSubmit} className="flex gap-2">
            <input
              type="text"
              placeholder="Write a comment or ask for advice..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 px-3 py-2 text-xs border rounded-xl border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="submit"
              className="px-3.5 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <img
            src={selectedPhoto}
            alt="Expanded travel view"
            className="max-w-4xl max-h-[90vh] object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </article>
  );
};
