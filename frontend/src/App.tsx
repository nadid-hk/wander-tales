import React, { useState } from 'react';
import {
  MOCK_USERS,
  CURRENT_USER,
  MOCK_POSTS,
  MOCK_MEMORIES,
  MOCK_TRAVEL_BUDDIES,
  MOCK_DESTINATION_REVIEWS,
  MOCK_COLLECTIONS,
  MOCK_REPORTS
} from './mockData';
import {
  User,
  ExperiencePost,
  Memory,
  TravelBuddy,
  DestinationReview,
  CollectionItem,
  ReportedItem,
  UserRole
} from './types';
import { Navbar } from './components/Navbar';
import { LandingPage } from './screens/LandingPage';
import { HomePage } from './screens/HomePage';
import { TravelGuidePage } from './screens/TravelGuidePage';
import { PostPage } from './screens/PostPage';
import { ProfilePage } from './screens/ProfilePage';
import { SearchPeoplePage } from './screens/SearchPeoplePage';
import { TravelBuddiesPage } from './screens/TravelBuddiesPage';
import { DestinationReviewsPage } from './screens/DestinationReviewsPage';
import { CollectionsPage } from './screens/CollectionsPage';
import { AdminDashboardPage } from './screens/AdminDashboardPage';

// Modals
import { EmergencyDirectoryModal } from './components/EmergencyDirectoryModal';
import { EmailVerificationModal } from './components/EmailVerificationModal';
import { ReportModal } from './components/ReportModal';
import { FeaturePreviewModal } from './components/FeaturePreviewModal';

import {
  Users,
  Star,
  Bookmark,
  Shield,
  Sparkles,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

export const App: React.FC = () => {
  // Navigation State
  // Tabs: 'landing' | 'home' | 'travel-guide' | 'search-people' | 'post' | 'profile' | 'travel-buddies' | 'destination-reviews' | 'collections' | 'admin'
  const [currentTab, setCurrentTab] = useState<string>('landing');

  // Application Data States
  const [currentUser, setCurrentUser] = useState<User>(CURRENT_USER);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [posts, setPosts] = useState<ExperiencePost[]>(MOCK_POSTS);
  const [memories, setMemories] = useState<Memory[]>(MOCK_MEMORIES);
  const [travelBuddies, setTravelBuddies] = useState<TravelBuddy[]>(MOCK_TRAVEL_BUDDIES);
  const [reviews, setReviews] = useState<DestinationReview[]>(MOCK_DESTINATION_REVIEWS);
  const [collections, setCollections] = useState<CollectionItem[]>(MOCK_COLLECTIONS);
  const [reports, setReports] = useState<ReportedItem[]>(MOCK_REPORTS);

  // Profile Viewing State (for Wireframe Screen 5: Other's Profile vs Own Profile)
  const [viewingUserId, setViewingUserId] = useState<string>(CURRENT_USER.id);

  // Modal States
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [emergencyTargetPlace, setEmergencyTargetPlace] = useState<string | undefined>(undefined);
  const [isVerifyEmailOpen, setIsVerifyEmailOpen] = useState(false);

  const [reportModalData, setReportModalData] = useState<{
    isOpen: boolean;
    targetType: 'post' | 'user';
    targetId: string;
    targetTitle: string;
  }>({
    isOpen: false,
    targetType: 'post',
    targetId: '',
    targetTitle: ''
  });

  const [featurePreviewData, setFeaturePreviewData] = useState<{
    isOpen: boolean;
    initialTab: 'accommodation' | 'food';
  }>({
    isOpen: false,
    initialTab: 'accommodation'
  });

  // Global Handlers
  const handleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const isLiked = !p.isLiked;
          return {
            ...p,
            isLiked,
            likesCount: isLiked ? p.likesCount + 1 : p.likesCount - 1
          };
        }
        return p;
      })
    );
  };

  const handleAddComment = (postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const newComment = {
            id: `c_${Date.now()}`,
            author: {
              id: currentUser.id,
              name: currentUser.name,
              avatar: currentUser.avatar,
              role: currentUser.role
            },
            text,
            createdAt: 'Just now'
          };
          return {
            ...p,
            comments: [newComment, ...p.comments],
            commentsCount: p.commentsCount + 1
          };
        }
        return p;
      })
    );
  };

  const handleToggleFollow = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const isFollowing = !u.isFollowing;
          return {
            ...u,
            isFollowing,
            followersCount: isFollowing ? u.followersCount + 1 : u.followersCount - 1
          };
        }
        return u;
      })
    );

    // Also update author state in posts
    setPosts((prev) =>
      prev.map((p) => {
        if (p.author.id === userId) {
          const isFollowing = !p.author.isFollowing;
          return {
            ...p,
            author: {
              ...p.author,
              isFollowing,
              followersCount: isFollowing ? p.author.followersCount + 1 : p.author.followersCount - 1
            }
          };
        }
        return p;
      })
    );
  };

  const handleAddPost = (
    newPost: Omit<
      ExperiencePost,
      'id' | 'createdAt' | 'likesCount' | 'commentsCount' | 'comments' | 'sharesCount' | 'type'
    >
  ) => {
    const created: ExperiencePost = {
      ...newPost,
      id: `post_${Date.now()}`,
      createdAt: 'Just now',
      likesCount: 0,
      isLiked: false,
      commentsCount: 0,
      comments: [],
      sharesCount: 0,
      type: 'experience'
    };
    setPosts([created, ...posts]);
  };

  const handleAddMemory = (
    newMemory: Omit<Memory, 'id' | 'createdAt' | 'likesCount' | 'type'>
  ) => {
    const created: Memory = {
      ...newMemory,
      id: `mem_${Date.now()}`,
      createdAt: 'Just now',
      likesCount: 0,
      type: 'memory'
    };
    setMemories([created, ...memories]);
  };

  const handleAddBuddyTrip = (
    newTrip: Omit<TravelBuddy, 'id' | 'currentBuddies' | 'status'>
  ) => {
    const created: TravelBuddy = {
      ...newTrip,
      id: `tb_${Date.now()}`,
      currentBuddies: 1,
      status: 'open'
    };
    setTravelBuddies([created, ...travelBuddies]);
  };

  const handleAddReview = (newReview: Omit<DestinationReview, 'id' | 'createdAt'>) => {
    const created: DestinationReview = {
      ...newReview,
      id: `rev_${Date.now()}`,
      createdAt: 'Just now'
    };
    setReviews([created, ...reviews]);
  };

  const handleSaveToCollection = (postId: string, collectionId: string) => {
    setCollections((prev) =>
      prev.map((col) => {
        if (col.id === collectionId) {
          const exists = col.postIds.includes(postId);
          return {
            ...col,
            postIds: exists ? col.postIds.filter((id) => id !== postId) : [...col.postIds, postId]
          };
        }
        return col;
      })
    );
  };

  const handleCreateCollection = (name: string, postId?: string) => {
    const newCol: CollectionItem = {
      id: `col_${Date.now()}`,
      name,
      description: `Curated traveler collection board for ${name}`,
      coverImage:
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      postIds: postId ? [postId] : [],
      createdAt: 'Just now'
    };
    setCollections([...collections, newCol]);
  };

  const handleRemoveFromCollection = (collectionId: string, postId: string) => {
    setCollections((prev) =>
      prev.map((col) => {
        if (col.id === collectionId) {
          return {
            ...col,
            postIds: col.postIds.filter((id) => id !== postId)
          };
        }
        return col;
      })
    );
  };

  const handleSubmitReport = (report: {
    targetType: 'post' | 'user';
    targetId: string;
    targetTitle: string;
    reason: 'Harmful Content' | 'Misleading Information' | 'Inappropriate' | 'Abusive Account' | 'Spam/Scam';
    details: string;
  }) => {
    const newReport: ReportedItem = {
      ...report,
      id: `rep_${Date.now()}`,
      reportedBy: currentUser.username,
      status: 'pending',
      createdAt: 'Just now'
    };
    setReports([newReport, ...reports]);
  };

  const handleResolveReport = (reportId: string, action: 'dismiss' | 'delete' | 'suspend') => {
    setReports((prev) =>
      prev.map((r) => {
        if (r.id === reportId) {
          return {
            ...r,
            status: 'resolved'
          };
        }
        return r;
      })
    );

    // If deleted post, remove post from feed
    const target = reports.find((r) => r.id === reportId);
    if (action === 'delete' && target && target.targetType === 'post') {
      setPosts((prev) => prev.filter((p) => p.id !== target.targetId));
    }
  };

  const handleViewProfile = (userId: string) => {
    setViewingUserId(userId);
    setCurrentTab('profile');
  };

  const handleSignUpAs = (role: UserRole, email: string) => {
    setCurrentUser({
      ...currentUser,
      role,
      email,
      roleDescription:
        role === 'local'
          ? 'Local Guide • Verified community resident guide for Bangladesh tourism'
          : 'Tourist • Leisure backpacker and story teller',
      isEmailVerified: false
    });
    setCurrentTab('home');
    setIsVerifyEmailOpen(true);
  };

  // Toggle user role between Local Guide and Tourist (Live prototype demonstration)
  const handleToggleMyRole = () => {
    const nextRole: UserRole = currentUser.role === 'local' ? 'tourist' : 'local';
    setCurrentUser({
      ...currentUser,
      role: nextRole,
      roleDescription:
        nextRole === 'local'
          ? 'Local Guide • Born & raised in Sylhet, 8+ years guiding swamp & tea trails'
          : 'Tourist • Passionate landscape photographer & backpacker exploring Bengal'
    });
  };

  const targetViewingUser =
    users.find((u) => u.id === viewingUserId) ||
    (viewingUserId === currentUser.id ? currentUser : users[1]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Prototype Control Strip (Demonstrating all features & quick shortcuts) */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-bold text-white flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-primary-400" />
            Wandertales Prototype Hub
          </span>

          <span className="text-slate-600 hidden sm:inline">•</span>

          {/* Role Switcher */}
          <button
            onClick={handleToggleMyRole}
            className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg border border-slate-700 transition-colors"
            title="Click to toggle current user role between Local Guide and Tourist"
          >
            <span className="text-slate-400">Current Role:</span>
            <strong className="text-primary-400 capitalize">{currentUser.role}</strong>
            <RefreshCw className="w-3 h-3 text-slate-400 ml-1" />
          </button>

          {/* Email Verification status */}
          <button
            onClick={() => setIsVerifyEmailOpen(true)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors ${
              currentUser.isEmailVerified
                ? 'bg-emerald-950/60 border-emerald-700 text-emerald-400'
                : 'bg-amber-950/60 border-amber-700 text-amber-400 animate-pulse'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>{currentUser.isEmailVerified ? 'Email Verified' : 'Email Unverified'}</span>
          </button>
        </div>

        {/* Feature quick links */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCurrentTab('travel-buddies')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
              currentTab === 'travel-buddies'
                ? 'bg-adventure-500 text-white font-bold'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Travel Buddies</span>
          </button>

          <button
            onClick={() => setCurrentTab('destination-reviews')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
              currentTab === 'destination-reviews'
                ? 'bg-primary-600 text-white font-bold'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>Destination Reviews</span>
          </button>

          <button
            onClick={() => setCurrentTab('collections')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
              currentTab === 'collections'
                ? 'bg-purple-600 text-white font-bold'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Collections</span>
          </button>

          <button
            onClick={() => setCurrentTab('admin')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
              currentTab === 'admin'
                ? 'bg-rose-600 text-white font-bold'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
            title="Django Admin Moderation Dashboard"
          >
            <Shield className="w-3.5 h-3.5 text-rose-400" />
            <span>Django Moderation</span>
            {reports.filter((r) => r.status === 'pending').length > 0 && (
              <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-bold">
                {reports.filter((r) => r.status === 'pending').length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Global Navbar (Only when not on Landing Page, though Landing has its own top bar as per wireframe) */}
      {currentTab !== 'landing' && (
        <Navbar
          currentTab={currentTab}
          onNavigate={(tab) => {
            if (tab === 'profile') {
              setViewingUserId(currentUser.id);
            }
            setCurrentTab(tab);
          }}
          currentUser={currentUser}
          onOpenEmergency={() => {
            setEmergencyTargetPlace(undefined);
            setIsEmergencyOpen(true);
          }}
          onOpenFeaturePreview={(tab) => {
            setFeaturePreviewData({ isOpen: true, initialTab: tab });
          }}
        />
      )}

      {/* Main Screen Views */}
      <div className="flex-1">
        {currentTab === 'landing' && (
          <LandingPage
            onEnterApp={() => setCurrentTab('home')}
            onSignUpAs={handleSignUpAs}
          />
        )}

        {currentTab === 'home' && (
          <HomePage
            posts={posts}
            currentUser={currentUser}
            onNavigate={(tab) => {
              if (tab === 'profile') setViewingUserId(currentUser.id);
              setCurrentTab(tab);
            }}
            onLike={handleLikePost}
            onAddComment={handleAddComment}
            onReport={(post) =>
              setReportModalData({
                isOpen: true,
                targetType: 'post',
                targetId: post.id,
                targetTitle: post.title || `Post by ${post.author.name}`
              })
            }
            onViewProfile={handleViewProfile}
            collections={collections}
            onSaveToCollection={handleSaveToCollection}
            onCreateCollection={handleCreateCollection}
            onOpenEmergency={(dest) => {
              setEmergencyTargetPlace(dest);
              setIsEmergencyOpen(true);
            }}
            onOpenVerifyEmail={() => setIsVerifyEmailOpen(true)}
          />
        )}

        {currentTab === 'travel-guide' && (
          <TravelGuidePage
            currentUser={currentUser}
            onOpenEmergency={(dest) => {
              setEmergencyTargetPlace(dest);
              setIsEmergencyOpen(true);
            }}
          />
        )}

        {currentTab === 'post' && (
          <PostPage
            currentUser={currentUser}
            onAddPost={handleAddPost}
            onAddMemory={handleAddMemory}
            onPostSuccess={() => setCurrentTab('home')}
          />
        )}

        {currentTab === 'profile' && (
          <ProfilePage
            user={targetViewingUser}
            currentUser={currentUser}
            posts={posts}
            memories={memories}
            onToggleFollow={handleToggleFollow}
            onReportUser={(u) =>
              setReportModalData({
                isOpen: true,
                targetType: 'user',
                targetId: u.id,
                targetTitle: `User @${u.username} (${u.name})`
              })
            }
            onLikePost={handleLikePost}
            onAddComment={handleAddComment}
            onReportPost={(post) =>
              setReportModalData({
                isOpen: true,
                targetType: 'post',
                targetId: post.id,
                targetTitle: post.title || `Post by ${post.author.name}`
              })
            }
            onViewProfile={handleViewProfile}
            collections={collections}
            onSaveToCollection={handleSaveToCollection}
            onCreateCollection={handleCreateCollection}
            onOpenEmergency={(dest) => {
              setEmergencyTargetPlace(dest);
              setIsEmergencyOpen(true);
            }}
            onOpenVerifyEmail={() => setIsVerifyEmailOpen(true)}
          />
        )}

        {currentTab === 'search-people' && (
          <SearchPeoplePage
            users={users}
            currentUser={currentUser}
            onToggleFollow={handleToggleFollow}
            onViewProfile={handleViewProfile}
          />
        )}

        {currentTab === 'travel-buddies' && (
          <TravelBuddiesPage
            buddies={travelBuddies}
            currentUser={currentUser}
            onAddBuddyTrip={handleAddBuddyTrip}
            onViewProfile={handleViewProfile}
          />
        )}

        {currentTab === 'destination-reviews' && (
          <DestinationReviewsPage
            reviews={reviews}
            currentUser={currentUser}
            onAddReview={handleAddReview}
            onViewProfile={handleViewProfile}
          />
        )}

        {currentTab === 'collections' && (
          <CollectionsPage
            collections={collections}
            posts={posts}
            currentUser={currentUser}
            onCreateCollection={handleCreateCollection}
            onRemoveFromCollection={handleRemoveFromCollection}
            onLikePost={handleLikePost}
            onAddComment={handleAddComment}
            onReportPost={(post) =>
              setReportModalData({
                isOpen: true,
                targetType: 'post',
                targetId: post.id,
                targetTitle: post.title || `Post by ${post.author.name}`
              })
            }
            onViewProfile={handleViewProfile}
            onSaveToCollection={handleSaveToCollection}
            onOpenEmergency={(dest) => {
              setEmergencyTargetPlace(dest);
              setIsEmergencyOpen(true);
            }}
          />
        )}

        {currentTab === 'admin' && (
          <AdminDashboardPage
            reports={reports}
            onResolveReport={handleResolveReport}
            onExitAdmin={() => setCurrentTab('home')}
          />
        )}
      </div>

      {/* Global Modals */}
      <EmergencyDirectoryModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
        defaultPlace={emergencyTargetPlace}
      />

      <EmailVerificationModal
        isOpen={isVerifyEmailOpen}
        onClose={() => setIsVerifyEmailOpen(false)}
        email={currentUser.email}
        onVerified={() => {
          setCurrentUser({ ...currentUser, isEmailVerified: true });
        }}
      />

      <ReportModal
        isOpen={reportModalData.isOpen}
        onClose={() => setReportModalData({ ...reportModalData, isOpen: false })}
        targetType={reportModalData.targetType}
        targetId={reportModalData.targetId}
        targetTitle={reportModalData.targetTitle}
        onSubmitReport={handleSubmitReport}
      />

      <FeaturePreviewModal
        isOpen={featurePreviewData.isOpen}
        onClose={() => setFeaturePreviewData({ ...featurePreviewData, isOpen: false })}
        initialTab={featurePreviewData.initialTab}
      />
    </div>
  );
};
