import React, { useState } from 'react';
import {
  Compass,
  Bookmark,
  Image,
  Video,
  MapPin,
  Calendar,
  AlertTriangle,
  PhoneCall,
  SlidersHorizontal,
  Send,
  X,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { CaptchaWidget } from '../components/CaptchaWidget';
import { User, ExperiencePost, Memory } from '../types';

interface PostPageProps {
  currentUser: User;
  onAddPost: (post: Omit<ExperiencePost, 'id' | 'createdAt' | 'likesCount' | 'commentsCount' | 'comments' | 'sharesCount' | 'type'>) => void;
  onAddMemory: (memory: Omit<Memory, 'id' | 'createdAt' | 'likesCount' | 'type'>) => void;
  onPostSuccess: () => void;
}

export const PostPage: React.FC<PostPageProps> = ({
  currentUser,
  onAddPost,
  onAddMemory,
  onPostSuccess
}) => {
  // Option selector: Experience or Memories (wireframe item)
  const [postType, setPostType] = useState<'experience' | 'memories'>('experience');

  // Experience form state
  const [destination, setDestination] = useState('');
  const [daysSpent, setDaysSpent] = useState('3');
  const [title, setTitle] = useState('');
  const [experienceText, setExperienceText] = useState('');
  const [precautions, setPrecautions] = useState('');
  const [emergencyNumber, setEmergencyNumber] = useState('');
  const [priority, setPriority] = useState<'normal' | 'high' | 'budget' | 'safety' | 'trending'>('normal');
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80'
  ]);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [showPhotoInput, setShowPhotoInput] = useState(false);
  const [videoAttached, setVideoAttached] = useState(false);

  // Memories form state
  const [memoryText, setMemoryText] = useState('');
  const [memoryDestination, setMemoryDestination] = useState('');
  const [memoryDate, setMemoryDate] = useState('December 2026');
  const [memoryPhoto, setMemoryPhoto] = useState('');

  // Human Captcha & submission feedback
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleAddPhoto = () => {
    if (newPhotoUrl.trim()) {
      setPhotos([...photos, newPhotoUrl.trim()]);
      setNewPhotoUrl('');
      setShowPhotoInput(false);
    }
  };

  const handleRemovePhoto = (idx: number) => {
    setPhotos(photos.filter((_, i) => i !== idx));
  };

  const handleExperienceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) {
      setErrorMsg('Please specify the destination you visited.');
      return;
    }
    if (!experienceText.trim()) {
      setErrorMsg('Please share your travel experience story.');
      return;
    }
    if (!isCaptchaVerified) {
      setErrorMsg('Please complete the security captcha before posting.');
      return;
    }

    onAddPost({
      author: currentUser,
      title: title.trim() || `Exploring ${destination.trim()}`,
      destination: destination.trim(),
      daysSpent: parseInt(daysSpent, 10) || 1,
      content: experienceText.trim(),
      photos: photos,
      videos: videoAttached ? ['https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4'] : [],
      precautions: precautions.trim() || undefined,
      emergencyNumber: emergencyNumber.trim() || undefined,
      priority: priority
    });

    setIsSuccess(true);
    setTimeout(() => {
      onPostSuccess();
    }, 1200);
  };

  const handleMemorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memoryText.trim()) {
      setErrorMsg('Please write your quick travel memory.');
      return;
    }
    if (!isCaptchaVerified) {
      setErrorMsg('Please complete the security captcha before posting.');
      return;
    }

    onAddMemory({
      author: currentUser,
      text: memoryText.trim(),
      destination: memoryDestination.trim() || 'Bangladesh Trails',
      date: memoryDate.trim() || 'December 2026',
      photoUrl: memoryPhoto.trim() || photos[0]
    });

    setIsSuccess(true);
    setTimeout(() => {
      onPostSuccess();
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Wireframe Heading: "Write your post and post it" */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Write your post and post it
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Share detailed travel experiences or preserve a quick memorable moment
        </p>
      </div>

      {/* Wireframe Option selector: "Ask for option: Experience or Memories" */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200/90 shadow-card mb-6 flex gap-2">
        <button
          type="button"
          onClick={() => {
            setPostType('experience');
            setErrorMsg('');
          }}
          className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            postType === 'experience'
              ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Travel Experience</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setPostType('memories');
            setErrorMsg('');
          }}
          className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            postType === 'memories'
              ? 'bg-adventure-500 text-white shadow-md shadow-adventure-500/20'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Travel Memories</span>
        </button>
      </div>

      {/* Post Form Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card">
        {isSuccess ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              {postType === 'experience' ? 'Travel Experience Published!' : 'Memory Recorded!'}
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Your story has been added to the community feed. Redirecting...
            </p>
          </div>
        ) : postType === 'experience' ? (
          /* Experience Form (Wireframe Spec) */
          <form onSubmit={handleExperienceSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Destination you visited */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary-600" />
                  <span>Destination you visited:</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ratargul Swamp Forest, Sylhet"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-3.5 py-2.5 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                  required
                />
              </div>

              {/* Days you spend */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-adventure-500" />
                  <span>Days you spend:</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={daysSpent}
                  onChange={(e) => setDaysSpent(e.target.value)}
                  className="w-full px-3.5 py-2.5 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Story Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Post Title:
              </label>
              <input
                type="text"
                placeholder="Give your travel story a captivating headline..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-xl border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-primary-500 focus:outline-none"
              />
            </div>

            {/* Large text area: "Share your travel experience" with Add Photo / Add Video */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Share your travel experience:
                </label>
                <span className="text-[11px] text-slate-400">Markdown supported</span>
              </div>

              <div className="border border-slate-300 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-500 transition-all">
                <textarea
                  rows={6}
                  placeholder="Share details about the route, boat hire rates, best timings, hidden gems, and local hospitality..."
                  value={experienceText}
                  onChange={(e) => setExperienceText(e.target.value)}
                  className="w-full p-4 text-sm focus:outline-none resize-none leading-relaxed"
                  required
                />

                {/* Buttons inside text area container (Wireframe Spec: Add Photo, Add Video) */}
                <div className="p-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowPhotoInput(!showPhotoInput)}
                      className="px-3 py-1.5 bg-white border border-slate-200 hover:border-primary-400 text-slate-700 hover:text-primary-600 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
                    >
                      <Image className="w-3.5 h-3.5 text-primary-500" />
                      <span>Add Photo ({photos.length})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setVideoAttached(!videoAttached)}
                      className={`px-3 py-1.5 border rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs ${
                        videoAttached
                          ? 'bg-adventure-50 border-adventure-300 text-adventure-700'
                          : 'bg-white border-slate-200 hover:border-adventure-400 text-slate-700 hover:text-adventure-600'
                      }`}
                    >
                      <Video className="w-3.5 h-3.5 text-adventure-500" />
                      <span>{videoAttached ? 'Video Attached ✓' : 'Add Video'}</span>
                    </button>
                  </div>

                  <span className="text-[11px] text-slate-400">
                    Posting as {currentUser.role === 'local' ? 'Verified Local Guide' : 'Tourist'}
                  </span>
                </div>
              </div>
            </div>

            {/* Photo Preview & Add URL */}
            {showPhotoInput && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="Enter image URL or choose demo photo..."
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs border rounded-xl border-slate-300 bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddPhoto}
                    className="px-3 py-1.5 bg-primary-600 text-white rounded-xl text-xs font-bold"
                  >
                    Add
                  </button>
                </div>
                <div className="flex gap-2 text-xs">
                  <span className="text-slate-400 text-[11px]">Quick presets:</span>
                  <button
                    type="button"
                    onClick={() => setPhotos([...photos, 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'])}
                    className="text-primary-600 hover:underline text-[11px]"
                  >
                    + Sylhet Lake
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotos([...photos, 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'])}
                    className="text-primary-600 hover:underline text-[11px]"
                  >
                    + Beach Sunset
                  </button>
                </div>
              </div>
            )}

            {/* Photos thumbnail preview */}
            {photos.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {photos.map((url, i) => (
                  <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-slate-200 group">
                    <img src={url} alt="Uploaded preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(i)}
                      className="absolute top-1 right-1 p-0.5 bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Extra Features: Precautions & Emergency number & Priority */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                  <span>Precaution for the place:</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Life jacket compulsory; avoid night swimming"
                  value={precautions}
                  onChange={(e) => setPrecautions(e.target.value)}
                  className="w-full px-3.5 py-2 border rounded-xl border-slate-300 text-xs focus:ring-2 focus:ring-primary-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-rose-500" />
                  <span>Emergency contact for this spot:</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Tourist Police: +880-1320-212121 / 999"
                  value={emergencyNumber}
                  onChange={(e) => setEmergencyNumber(e.target.value)}
                  className="w-full px-3.5 py-2 border rounded-xl border-slate-300 text-xs focus:ring-2 focus:ring-primary-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Priority tag selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
                <span>Priority Tag for Community Feed:</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'normal', label: 'Standard Post' },
                  { id: 'high', label: 'High Priority' },
                  { id: 'safety', label: 'Safety Alert' },
                  { id: 'budget', label: 'Budget Friendly' },
                  { id: 'trending', label: 'Trending Spot' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPriority(item.id as typeof priority)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      priority === item.id
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Captcha Verification */}
            <div className="pt-2">
              <CaptchaWidget isVerified={isCaptchaVerified} onVerify={setIsCaptchaVerified} />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200">
                {errorMsg}
              </p>
            )}

            {/* Wireframe Button: Post */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary-500/25 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Post Travel Experience</span>
              </button>
            </div>
          </form>
        ) : (
          /* Memories Form (Wireframe Spec: "Write memories", single-line/short text input, Post) */
          <form onSubmit={handleMemorySubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">
                Write memories:
              </label>
              <input
                type="text"
                placeholder="A unforgettable moment (e.g. Stargazing by the campfire on Konglak peak above the cloud sea)..."
                value={memoryText}
                onChange={(e) => setMemoryText(e.target.value)}
                className="w-full px-4 py-3 border-2 rounded-2xl border-slate-200 text-base focus:border-adventure-500 focus:outline-none"
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Destination / Location:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Konglak Para, Sajek"
                  value={memoryDestination}
                  onChange={(e) => setMemoryDestination(e.target.value)}
                  className="w-full px-3.5 py-2.5 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Date / Time:
                </label>
                <input
                  type="text"
                  placeholder="e.g. November 2026"
                  value={memoryDate}
                  onChange={(e) => setMemoryDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Memory Snapshot Photo (Optional URL):
              </label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={memoryPhoto}
                onChange={(e) => setMemoryPhoto(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-adventure-500 focus:outline-none"
              />
            </div>

            {/* Captcha */}
            <div className="pt-2">
              <CaptchaWidget isVerified={isCaptchaVerified} onVerify={setIsCaptchaVerified} />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200">
                {errorMsg}
              </p>
            )}

            {/* Wireframe Button: Post */}
            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3.5 bg-adventure-500 hover:bg-adventure-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-adventure-500/25 transition-all flex items-center justify-center gap-2"
              >
                <Bookmark className="w-4 h-4" />
                <span>Post Memory</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
