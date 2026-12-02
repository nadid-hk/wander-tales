import {
  User,
  ExperiencePost,
  Memory,
  TravelBuddy,
  DestinationReview,
  CollectionItem,
  ReportedItem,
  DestinationEmergency
} from './types';

export const CURRENT_USER: User = {
  id: 'usr_me',
  name: 'Ayman Rahman',
  username: 'ayman_wanderer',
  email: 'ayman@example.com',
  role: 'tourist',
  roleDescription: 'Tourist • Passionate landscape photographer & backpacker exploring Bengal',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  bio: 'Seeking uncharted trails, local street food, and mountain sunsets. Exploring Sylhet and Chittagong hill tracts next!',
  location: 'Dhaka, Bangladesh',
  isEmailVerified: true,
  followersCount: 142,
  followingCount: 89,
  tripsCompleted: 14,
  badges: ['Adventurer', 'Photo Pro', 'Eco Traveler'],
  joinedDate: 'Joined March 2025'
};

export const MOCK_USERS: User[] = [
  CURRENT_USER,
  {
    id: 'usr_1',
    name: 'Tanvir Hossain',
    username: 'tanvir_sylheti',
    email: 'tanvir@sylhettrails.com',
    role: 'local',
    roleDescription: 'Local Guide • Born & raised in Jaflong, 8+ years guiding swamp & tea garden trails',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Proud Sylheti local! Showing hidden freshwater springs, Ratargul swamp forest roots, and authentic Khasi tea.',
    location: 'Sylhet, Bangladesh',
    isEmailVerified: true,
    followersCount: 1850,
    followingCount: 310,
    isFollowing: true,
    tripsCompleted: 82,
    badges: ['Verified Local Guide', 'Safety First Responder', 'Top Review 2026'],
    joinedDate: 'Joined January 2024'
  },
  {
    id: 'usr_2',
    name: 'Nusrat Jahan',
    username: 'nusrat_roams',
    email: 'nusrat@roams.org',
    role: 'tourist',
    roleDescription: 'Tourist • Solo female traveler & cultural blogger from Chittagong',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    bio: 'Documenting budget stays, coastal sunsets, and female solo travel safety in South Asia.',
    location: 'Chittagong, Bangladesh',
    isEmailVerified: true,
    followersCount: 940,
    followingCount: 420,
    isFollowing: false,
    tripsCompleted: 26,
    badges: ['Solo Explorer', 'Budget Guru'],
    joinedDate: 'Joined June 2024'
  },
  {
    id: 'usr_3',
    name: 'Kazi Farhan',
    username: 'farhan_sajek',
    email: 'farhan@sajekvalley.com',
    role: 'local',
    roleDescription: 'Local Guide • Indigenous community liaison & 4WD mountain driver in Sajek',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'Living above the clouds in Ruilui Para. I organize safe Chander Gari convoys and eco-cottage stays.',
    location: 'Sajek Valley, Rangamati',
    isEmailVerified: true,
    followersCount: 2420,
    followingCount: 155,
    isFollowing: true,
    tripsCompleted: 120,
    badges: ['Mountain Navigator', 'Indigenous Community Partner'],
    joinedDate: 'Joined February 2023'
  },
  {
    id: 'usr_4',
    name: 'Shayla Mehnaz',
    username: 'shayla_sea',
    email: 'shayla@beachlife.io',
    role: 'tourist',
    roleDescription: 'Tourist • Marine biologist & scuba diver visiting Inani and Saint Martin',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    bio: 'Obsessed with coral reefs, red crabs, and beach cleanups. Always looking for eco-conscious travel buddies!',
    location: 'Khulna, Bangladesh',
    isEmailVerified: false,
    followersCount: 680,
    followingCount: 512,
    isFollowing: false,
    tripsCompleted: 19,
    badges: ['Eco Warrior', 'Diver'],
    joinedDate: 'Joined August 2025'
  }
];

export const MOCK_POSTS: ExperiencePost[] = [
  {
    id: 'post_1',
    author: MOCK_USERS[1], // Tanvir (Local Guide)
    title: 'Monsoon Magic: Navigating the Secret Backwaters of Ratargul Swamp Forest',
    destination: 'Ratargul & Lalakhal, Sylhet',
    daysSpent: 3,
    content: `When monsoons fill the Surma basin, Ratargul turns into an emerald maze right out of a fantasy novel. As a lifelong local guide, my biggest advice is to take the dinghy boats from the northern entrance early at 6:30 AM before motorized boats disturb the tranquility. The submerged Koroch trees and freshwater fish nurseries are pristine. We also hiked to the Lalakhal canal where the turquoise water changes shade under the rain clouds.

Safety & local etiquette: Always wear life jackets—depths vary unexpectedly up to 20 feet under thick canopy. Avoid dangling hands in swamp weeds due to harmless water snakes. Stop by Gowain River bazaar for fresh duck bamboo curry!`,
    photos: [
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80'
    ],
    videos: ['https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4'],
    precautions: 'Mandatory life jackets in dinghy boats; keep insect repellent handy; avoid venturing past the watchtower without a licensed local boatman.',
    emergencyNumber: 'Sylhet Tourist Police: +880-1320-212121 / Gowainghat Thana: 999',
    priority: 'high',
    likesCount: 184,
    isLiked: true,
    commentsCount: 28,
    comments: [
      {
        id: 'c1',
        author: {
          id: CURRENT_USER.id,
          name: CURRENT_USER.name,
          avatar: CURRENT_USER.avatar,
          role: CURRENT_USER.role
        },
        text: 'This timing tip for 6:30 AM is gold! Tanvir, are boat rentals regulated at the dock?',
        createdAt: '2 hours ago'
      },
      {
        id: 'c2',
        author: {
          id: MOCK_USERS[1].id,
          name: MOCK_USERS[1].name,
          avatar: MOCK_USERS[1].avatar,
          role: MOCK_USERS[1].role
        },
        text: 'Yes! The Forest Department fixed standard rates at 850 BDT per boat (up to 5 people). Never overpay touts outside the gate.',
        createdAt: '1 hour ago'
      }
    ],
    sharesCount: 42,
    createdAt: 'Yesterday at 4:15 PM',
    type: 'experience'
  },
  {
    id: 'post_2',
    author: MOCK_USERS[2], // Nusrat (Tourist)
    title: 'Budget-Friendly Cox’s Bazar: Surviving 4 Days on 8,500 BDT with Sea-View Sunsets',
    destination: 'Inani Beach & Marine Drive, Cox\'s Bazar',
    daysSpent: 4,
    content: `Most people think Cox’s Bazar is overpriced tourist traps, but if you skip the crowded Laboni point and head down Marine Drive toward Inani and Himchari, you unlock an entirely different vibe!

We booked a simple eco-cottage at Pechar Dwip for 1,200 BDT/night. Breakfast was hot paratha with dal and eggs at a beachside shack (80 BDT). We rented an electric TomTom with 3 friends for the entire day along the ocean road. Sunset over the red crab colony at Inani is completely free and unmissable.

Key takeaway: Ask fishermen at noon for grilled rupchanda—they will grill it right in front of you with mustard oil for half the restaurant price!`,
    photos: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b271?auto=format&fit=crop&w=900&q=80'
    ],
    videos: [],
    precautions: 'Beware of strong undertow rip currents along Laboni; swim only when green safety flags are hoisted by Tourist Lifeguards.',
    emergencyNumber: 'Cox\'s Bazar Tourist Police: +880-1320-108888 / Lifeguard Center: 999',
    priority: 'budget',
    likesCount: 312,
    isLiked: false,
    commentsCount: 45,
    comments: [
      {
        id: 'c3',
        author: {
          id: MOCK_USERS[3].id,
          name: MOCK_USERS[3].name,
          avatar: MOCK_USERS[3].avatar,
          role: MOCK_USERS[3].role
        },
        text: 'Marine Drive sunsets are unbeatable. Pechar Dwip is definitely the hidden gem right now.',
        createdAt: '5 hours ago'
      }
    ],
    sharesCount: 68,
    createdAt: '3 days ago',
    type: 'experience'
  },
  {
    id: 'post_3',
    author: MOCK_USERS[3], // Farhan (Local Guide)
    title: 'Sajek Valley Winter Protocol: Cloud Watching at Konglak & Army Convoy Timings',
    destination: 'Sajek Valley, Rangamati',
    daysSpent: 2,
    content: `Greetings from Sajek! Winter season is here and the sea of clouds (Megher Shomudro) from Konglak Para is peaking between 5:45 AM and 7:15 AM every morning.

Important local update: Baghaihat Army Camp convoy times are strictly 10:30 AM (morning convoy) and 3:30 PM (afternoon convoy). Do not be late or you will have to camp outside the checkpost for 5 hours. Please travel with certified drivers who understand steep hairpin braking on wet asphalt.

Support indigenous bamboo craft makers at Ruilui Para—the tea served in roasted bamboo cups is memorable.`,
    photos: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80'
    ],
    videos: [],
    precautions: 'Cell reception is spotty (Teletalk/Robi work best); carry sufficient cash as ATMs often run dry; strictly follow army convoy speed limits.',
    emergencyNumber: 'Baghaichhari Administration: +880-1712-445566 / Sajek Outpost: +880-1320-199999',
    priority: 'safety',
    likesCount: 420,
    isLiked: true,
    commentsCount: 63,
    comments: [],
    sharesCount: 110,
    createdAt: '5 days ago',
    type: 'experience'
  }
];

export const MOCK_MEMORIES: Memory[] = [
  {
    id: 'mem_1',
    author: CURRENT_USER,
    text: 'Sipping raw seven-layer tea at Nilkantha Tea Cabin in Sreemangal while gentle rain fell on tea leaves.',
    destination: 'Sreemangal, Moulvibazar',
    date: 'November 18, 2026',
    photoUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80',
    likesCount: 38,
    createdAt: '2 weeks ago',
    type: 'memory'
  },
  {
    id: 'mem_2',
    author: CURRENT_USER,
    text: 'Stargazing by the campfire on Konglak peak—the Milky Way was visible with naked eyes above the mountain clouds!',
    destination: 'Konglak Para, Sajek',
    date: 'October 12, 2026',
    photoUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    likesCount: 52,
    createdAt: '1 month ago',
    type: 'memory'
  },
  {
    id: 'mem_3',
    author: MOCK_USERS[1], // Tanvir
    text: 'Guiding an elderly Japanese couple who had wanted to see Ratargul water lily blooms since the 1990s. Pure joy!',
    destination: 'Ratargul, Sylhet',
    date: 'September 24, 2026',
    photoUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80',
    likesCount: 89,
    createdAt: '2 months ago',
    type: 'memory'
  },
  {
    id: 'mem_4',
    author: MOCK_USERS[2], // Nusrat
    text: 'Watched glowing bioluminescent plankton wash along Saint Martin beach at 2 AM with a hot cup of lemon tea.',
    destination: 'Saint Martin Island',
    date: 'August 04, 2026',
    photoUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    likesCount: 140,
    createdAt: '3 months ago',
    type: 'memory'
  }
];

export const MOCK_TRAVEL_BUDDIES: TravelBuddy[] = [
  {
    id: 'tb_1',
    user: MOCK_USERS[2], // Nusrat (Tourist)
    destination: 'Bandarban (Nafakhum & Amiakhum trek)',
    travelDates: 'Dec 18 - Dec 22, 2026',
    budgetEst: '12,000 - 15,000 BDT',
    preferredStyle: 'Adventurous Backpacking & Camping',
    description: 'Looking for 2 female or mixed group buddies for the 4-day Amiakhum waterfall trek. We already hired a verified Marma local guide and reserved bamboo rafts. Must be comfortable hiking 5-6 hours daily.',
    maxBuddies: 4,
    currentBuddies: 2,
    status: 'open'
  },
  {
    id: 'tb_2',
    user: CURRENT_USER,
    destination: 'Sylhet & Tanguar Haor Houseboat',
    travelDates: 'Jan 05 - Jan 09, 2027',
    budgetEst: '9,000 - 11,000 BDT',
    preferredStyle: 'Nature Photography & Relaxation',
    description: 'Booking a premier wooden houseboat in Sunamganj Tanguar Haor for migratory birds season and Niladri lake swim. Looking for 3 relaxed travel companions to split boat costs and share campfire stories!',
    maxBuddies: 6,
    currentBuddies: 3,
    status: 'open'
  },
  {
    id: 'tb_3',
    user: MOCK_USERS[4], // Shayla
    destination: 'Saint Martin Island (Coral Eco Survey)',
    travelDates: 'Jan 22 - Jan 26, 2027',
    budgetEst: '14,000 BDT',
    preferredStyle: 'Eco-conscious & Snorkeling',
    description: 'Heading to Chera Dwip for snorkeling and tidal pool photography. Need buddies interested in low-impact travel, sharing beach cottages, and avoiding plastic waste.',
    maxBuddies: 3,
    currentBuddies: 1,
    status: 'open'
  }
];

export const MOCK_DESTINATION_REVIEWS: DestinationReview[] = [
  {
    id: 'rev_1',
    destination: 'Sylhet (Ratargul & Jaflong)',
    author: CURRENT_USER,
    overall: 4.8,
    transportation: 4.5,
    accommodation: 4.8,
    food: 5.0,
    safety: 4.7,
    cleanliness: 4.6,
    reviewText: 'Ratargul in monsoon is an unforgettable experience. Hotels in Zindabazar offer great amenities, and local beef Shatkora curry is world-class. Train ride on Parabat Express was smooth and scenic.',
    tips: 'Hire CNG autorickshaws with pre-fixed return rates. Always take local guides inside swamp depths.',
    visitDate: 'October 2026',
    createdAt: '3 weeks ago'
  },
  {
    id: 'rev_2',
    destination: 'Cox\'s Bazar (Marine Drive & Inani)',
    author: MOCK_USERS[2],
    overall: 4.4,
    transportation: 4.2,
    accommodation: 4.6,
    food: 4.7,
    safety: 4.9,
    cleanliness: 4.1,
    reviewText: 'The newly built Dhaka-Cox’s Bazar tourist train (Cox’s Bazar Express) has revolutionized travel! Inani is far cleaner and more peaceful than town beaches.',
    tips: 'Rent electric TomToms by the hour. Do not swim beyond red warning flags at Kolatoli.',
    visitDate: 'November 2026',
    createdAt: '1 week ago'
  },
  {
    id: 'rev_3',
    destination: 'Sajek Valley (Rangamati)',
    author: MOCK_USERS[4],
    overall: 4.9,
    transportation: 4.0,
    accommodation: 4.7,
    food: 4.5,
    safety: 4.9,
    cleanliness: 4.8,
    reviewText: 'Waking up above sea level clouds in Konglak is hypnotic. The military convoy coordination ensures total peace of mind for families and solo travelers alike.',
    tips: 'Book cottages 3 weeks in advance for weekends. Keep cash for rural checkpoints.',
    visitDate: 'September 2026',
    createdAt: '1 month ago'
  }
];

export const MOCK_COLLECTIONS: CollectionItem[] = [
  {
    id: 'col_1',
    name: 'Places to visit in Sylhet',
    description: 'Emerald swamp forests, hidden tea trails, and turquoise stone canals for the rainy season.',
    coverImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80',
    postIds: ['post_1'],
    createdAt: 'Created Nov 2026'
  },
  {
    id: 'col_2',
    name: 'Budget-friendly Cox\'s Bazar',
    description: 'Hidden beach cottages under 1500 BDT, seafood shacks, and quiet sunset points along Marine Drive.',
    coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    postIds: ['post_2'],
    createdAt: 'Created Oct 2026'
  },
  {
    id: 'col_3',
    name: 'High Altitude Cloud Retreats',
    description: 'Breathtaking peaks of Sajek, Keokradong, and Konglak above the winter cloud sea.',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
    postIds: ['post_3'],
    createdAt: 'Created Sep 2026'
  }
];

export const MOCK_EMERGENCY_DATA: DestinationEmergency[] = [
  {
    place: 'Sylhet & Gowainghat',
    region: 'Northeastern Division',
    generalPrecaution: 'Flash floods can occur during heavy monsoon downpours. Always wear life vests in swamp boats and carry offline maps for remote tea hills.',
    services: [
      { name: 'Sylhet Tourist Police Hotline', number: '+880-1320-212121', type: 'police', available: '24/7 Service' },
      { name: 'National Emergency Service', number: '999', type: 'helpline', available: 'Toll-Free 24/7' },
      { name: 'Sylhet Osmani Medical College Hospital', number: '+880-821-713487', type: 'medical', available: '24/7 Emergency Wing' },
      { name: 'Gowainghat Police Station', number: '+880-1713-374351', type: 'police', available: 'Emergency response' },
      { name: 'Sylhet Fire & Civil Defense', number: '+880-1730-002233', type: 'fire', available: '24/7 Emergency' }
    ]
  },
  {
    place: 'Cox\'s Bazar & Inani',
    region: 'Chittagong Coastal Belt',
    generalPrecaution: 'Strictly avoid swimming during low tide and observe beach flag status. Do not venture into isolated beach stretches alone after 9 PM.',
    services: [
      { name: 'Cox\'s Bazar Tourist Police Command', number: '+880-1320-108888', type: 'police', available: '24/7 Beach Patrol' },
      { name: 'Sea Lifeguard & Rescue Station', number: '+880-1819-012345', type: 'police', available: '6:00 AM - 7:00 PM' },
      { name: 'Cox\'s Bazar Sadar Hospital', number: '+880-341-63412', type: 'medical', available: '24/7 Emergency Room' },
      { name: 'National Emergency Center', number: '999', type: 'helpline', available: 'Toll-free 24/7' },
      { name: 'Tourist Information & Helpline Desk', number: '+880-1977-889900', type: 'helpline', available: '8:00 AM - 10:00 PM' }
    ]
  },
  {
    place: 'Sajek Valley & Bandarban',
    region: 'Chittagong Hill Tracts',
    generalPrecaution: 'Carry personal mosquito repellent for malaria prevention. Respect indigenous customs and sign in at all army security checkposts with NID/Passport.',
    services: [
      { name: 'Baghaihat Army Camp Checkpost', number: '+880-1769-334455', type: 'police', available: 'Convoy Coordination' },
      { name: 'Sajek Police Outpost', number: '+880-1320-199999', type: 'police', available: '24/7 Outpost' },
      { name: 'Bandarban Sadar Hospital', number: '+880-361-62222', type: 'medical', available: '24/7 Ambulance' },
      { name: 'National Emergency Service', number: '999', type: 'helpline', available: '24/7' }
    ]
  }
];

export const MOCK_REPORTS: ReportedItem[] = [
  {
    id: 'rep_1',
    targetType: 'post',
    targetId: 'post_99',
    targetTitle: 'Unauthorized camping near restricted military border peak',
    reportedBy: 'tanvir_sylheti',
    reason: 'Misleading Information',
    details: 'User encouraged pitching tents on private wildlife sanctuary without forest clearance.',
    status: 'pending',
    createdAt: 'Today, 10:20 AM'
  },
  {
    id: 'rep_2',
    targetType: 'user',
    targetId: 'usr_bad_1',
    targetTitle: 'User: fake_resort_agent',
    reportedBy: 'nusrat_roams',
    reason: 'Spam/Scam',
    details: 'Impersonating genuine cottage owners and soliciting advance bKash payments.',
    status: 'pending',
    createdAt: 'Yesterday, 3:45 PM'
  },
  {
    id: 'rep_3',
    targetType: 'post',
    targetId: 'post_88',
    targetTitle: 'Dumping non-biodegradable waste in Lalakhal canal',
    reportedBy: 'ayman_wanderer',
    reason: 'Inappropriate',
    details: 'Celebrates illegal bonfire and leaving plastic bottles in sanctuary.',
    status: 'resolved',
    createdAt: '3 days ago'
  }
];
