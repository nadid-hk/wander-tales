import React, { useState } from 'react';
import {
  Bookmark,
  PlusCircle,
  Folder,
  ArrowLeft,
  X,
  Trash2
} from 'lucide-react';
import { CollectionItem, ExperiencePost, User } from '../types';
import { PostCard } from '../components/PostCard';

interface CollectionsPageProps {
  collections: CollectionItem[];
  posts: ExperiencePost[];
  currentUser: User;
  onCreateCollection: (name: string, postId?: string) => void;
  onRemoveFromCollection: (collectionId: string, postId: string) => void;
  onLikePost: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onReportPost: (post: ExperiencePost) => void;
  onViewProfile: (userId: string) => void;
  onSaveToCollection: (postId: string, collectionId: string) => void;
  onOpenEmergency: (destination: string) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  collections,
  posts,
  currentUser,
  onCreateCollection,
  onRemoveFromCollection,
  onLikePost,
  onAddComment,
  onReportPost,
  onViewProfile,
  onSaveToCollection,
  onOpenEmergency
}) => {
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [colName, setColName] = useState('');
  const [colDesc, setColDesc] = useState('');

  const selectedCollection = collections.find((c) => c.id === selectedCollectionId);
  const savedPosts = selectedCollection
    ? posts.filter((p) => selectedCollection.postIds.includes(p.id))
    : [];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colName.trim()) return;
    onCreateCollection(colName.trim());
    setColName('');
    setColDesc('');
    setShowCreateModal(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-adventure-100 text-adventure-800 text-xs font-bold mb-2">
            <Bookmark className="w-3.5 h-3.5 fill-adventure-500" />
            <span>Saved Travel Plans &amp; Bookmarks</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Curated Travel Collections
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Organize posts and experiences into custom trip folders like &ldquo;Places to visit in Sylhet&rdquo; or &ldquo;Budget-friendly Cox&apos;s Bazar&rdquo;.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-3 bg-adventure-500 hover:bg-adventure-600 text-white rounded-2xl font-bold text-sm shadow-md shadow-adventure-500/25 transition-all flex items-center justify-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          <span>New Collection</span>
        </button>
      </div>

      {/* Selected Collection View */}
      {selectedCollection ? (
        <div>
          <button
            onClick={() => setSelectedCollectionId(null)}
            className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-primary-600 transition-colors bg-white px-3 py-2 rounded-xl border border-slate-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Collections</span>
          </button>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card mb-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-adventure-600">
                  Collection Folder
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-1">{selectedCollection.name}</h3>
                <p className="text-sm text-slate-500 mt-1">{selectedCollection.description}</p>
              </div>
              <span className="px-3.5 py-1.5 bg-slate-100 text-slate-800 font-bold rounded-xl text-xs">
                {savedPosts.length} Posts Saved
              </span>
            </div>
          </div>

          {savedPosts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-card">
              <Folder className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <h4 className="text-base font-bold text-slate-800">No posts in this collection yet</h4>
              <p className="text-xs text-slate-500 mt-1">
                Browse the home feed and click &quot;Save&quot; to bookmark posts into &quot;{selectedCollection.name}&quot;.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {savedPosts.map((post) => (
                <div key={post.id} className="relative">
                  <PostCard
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
                  <button
                    onClick={() => onRemoveFromCollection(selectedCollection.id, post.id)}
                    className="absolute top-4 right-14 text-xs font-semibold text-slate-400 hover:text-rose-600 bg-white/90 p-1.5 rounded-lg border border-slate-200 shadow-xs"
                    title="Remove from this collection"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Collections Grid */
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((col) => (
            <div
              key={col.id}
              onClick={() => setSelectedCollectionId(col.id)}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-card hover:shadow-soft transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="h-44 overflow-hidden relative bg-slate-100">
                  <img
                    src={col.coverImage}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-xl text-white text-xs font-bold">
                    {col.postIds.length} items
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                    {col.description}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-6 pt-0 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary-600">
                <span>View Saved Posts</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Collection Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-r from-adventure-500 to-orange-500 p-6 text-white relative">
              <button
                onClick={() => setShowCreateModal(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-bold">Create New Travel Collection</h3>
              <p className="text-orange-100 text-xs mt-1">
                Group interesting itineraries and experiences into a themed trip board.
              </p>
            </div>

            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Collection Name:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Places to visit in Sylhet or Monsoon Getaways"
                  value={colName}
                  onChange={(e) => setColName(e.target.value)}
                  className="w-full px-3.5 py-2.5 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Description:
                </label>
                <textarea
                  rows={3}
                  placeholder="Notes about travel goals, budget targets, or season..."
                  value={colDesc}
                  onChange={(e) => setColDesc(e.target.value)}
                  className="w-full px-3.5 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
                />
              </div>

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
                  Create Collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
