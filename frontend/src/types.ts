export type UserRole = 'local' | 'tourist';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: UserRole; // Defined as Local Guide or Tourist
  roleDescription: string;
  avatar: string;
  bio: string;
  location: string;
  isEmailVerified: boolean;
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
  tripsCompleted: number;
  badges: string[];
  joinedDate: string;
}

export interface CommentItem {
  id: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    role: UserRole;
  };
  text: string;
  createdAt: string;
}

export interface ExperiencePost {
  id: string;
  author: User;
  title: string;
  destination: string;
  daysSpent: number;
  content: string;
  photos: string[];
  videos: string[];
  precautions?: string;
  emergencyNumber?: string;
  priority: 'high' | 'trending' | 'budget' | 'safety' | 'normal';
  likesCount: number;
  isLiked?: boolean;
  commentsCount: number;
  comments: CommentItem[];
  sharesCount: number;
  createdAt: string;
  type: 'experience';
}

export interface Memory {
  id: string;
  author: User;
  text: string;
  destination: string;
  date: string;
  photoUrl?: string;
  likesCount: number;
  createdAt: string;
  type: 'memory';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestions?: string[];
  itinerary?: {
    destination: string;
    duration: string;
    budget: string;
    precautions: string[];
    emergencyNumbers: { name: string; phone: string }[];
    dailyPlan: { day: number; title: string; activities: string[] }[];
  };
}

export interface TravelBuddy {
  id: string;
  user: User;
  destination: string;
  travelDates: string;
  budgetEst: string;
  preferredStyle: string;
  description: string;
  maxBuddies: number;
  currentBuddies: number;
  status: 'open' | 'filled';
}

export interface DestinationReview {
  id: string;
  destination: string;
  author: User;
  overall: number;
  transportation: number;
  accommodation: number;
  food: number;
  safety: number;
  cleanliness: number;
  reviewText: string;
  tips: string;
  visitDate: string;
  createdAt: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  postIds: string[];
  createdAt: string;
}

export interface ReportedItem {
  id: string;
  targetType: 'post' | 'user';
  targetId: string;
  targetTitle: string;
  reportedBy: string;
  reason: 'Harmful Content' | 'Misleading Information' | 'Inappropriate' | 'Abusive Account' | 'Spam/Scam';
  details: string;
  status: 'pending' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface EmergencyService {
  name: string;
  number: string;
  type: 'police' | 'medical' | 'fire' | 'helpline';
  available: string;
}

export interface DestinationEmergency {
  place: string;
  region: string;
  generalPrecaution: string;
  services: EmergencyService[];
}
