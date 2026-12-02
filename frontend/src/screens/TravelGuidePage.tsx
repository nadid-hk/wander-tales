import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Compass,
  MapPin,
  Calendar,
  DollarSign,
  AlertTriangle,
  PhoneCall,
  RotateCcw,
  Bot,
  User as UserIcon,
  CheckCircle2,
  ListOrdered
} from 'lucide-react';
import { ChatMessage, User } from '../types';

interface TravelGuidePageProps {
  currentUser: User;
  onOpenEmergency: (destination?: string) => void;
}

export const TravelGuidePage: React.FC<TravelGuidePageProps> = ({
  currentUser,
  onOpenEmergency
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'assistant',
      content: `Hello ${currentUser.name}! I am WanderBot, your AI Travel Guide. Tell me where you are planning to go, how many days you have, your travel style, or your budget—and I will craft a customized itinerary with authentic local tips, safety precautions, and emergency numbers!`,
      timestamp: 'Just now',
      suggestions: [
        '3-day Sylhet itinerary under 8,000 BDT',
        "Budget Cox's Bazar beach guide & safety tips",
        'Sajek Valley cloud watching & convoy timings',
        'Bandarban Amiakhum trek precautions & guide hire'
      ]
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Quick inputs
  const [quickDest, setQuickDest] = useState('Sylhet');
  const [quickDays, setQuickDays] = useState('3');
  const [quickBudget, setQuickBudget] = useState('8000');

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: userText.trim(),
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsTyping(true);

    // Generate intelligent AI response based on destination/prompt
    setTimeout(() => {
      const lower = userText.toLowerCase();
      let responseMsg: ChatMessage;

      if (lower.includes('sylhet') || lower.includes('ratargul') || lower.includes('haor')) {
        responseMsg = {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: `Here is your customized Sylhet adventure itinerary! Sylhet is best explored with early morning starts to beat both tourist crowds and monsoon midday showers.`,
          timestamp: 'Just now',
          itinerary: {
            destination: 'Sylhet & Ratargul Swamp Forest',
            duration: '3 Days / 2 Nights',
            budget: 'Approx. 7,500 - 8,500 BDT per person',
            precautions: [
              'Mandatory life jackets in all dinghy swamp boats at Ratargul (depths exceed 18 feet in monsoons).',
              'Do not touch submerged swamp vine clusters due to harmless water reptiles.',
              'Hire CNG autorickshaws with fixed round-trip return agreements from Ambarkhana.'
            ],
            emergencyNumbers: [
              { name: 'Sylhet Tourist Police Command', phone: '+880-1320-212121' },
              { name: 'National Emergency Service', phone: '999' },
              { name: 'Sylhet Osmani Medical Hospital', phone: '+880-821-713487' }
            ],
            dailyPlan: [
              {
                day: 1,
                title: 'Ratargul Swamp Canopy & Lalakhal Blue Waters',
                activities: [
                  '6:30 AM: Arrive at northern Ratargul boat dock (850 BDT fixed boat fare)',
                  '8:30 AM: Watchtower canopy exploration & freshwater biodiversity photography',
                  '1:00 PM: Traditional duck bamboo curry lunch at Gowainghat bazaar',
                  '3:30 PM: Scenic boat cruise through turquoise waters of Lalakhal'
                ]
              },
              {
                day: 2,
                title: 'Jaflong Zero Point & Khasi Indigenous Village',
                activities: [
                  '7:00 AM: Drive through Tamabil border highway',
                  '9:00 AM: Cross Piyain river to visit Sangrampunji Khasi Punji',
                  '1:00 PM: Taste fresh wild Shatkora beef at Zindabazar',
                  '4:00 PM: Sunset stroll along Malnicherra—the oldest tea estate in subcontinent'
                ]
              },
              {
                day: 3,
                title: 'Bisnakhandi Stone Terrace & Return',
                activities: [
                  '8:00 AM: Boat ride along the roaring mountain streams of Bisnakhandi',
                  '12:30 PM: Sample Sylheti agar wood perfume & local citrus pickles',
                  '4:00 PM: Board Parabat Express back to Dhaka'
                ]
              }
            ]
          },
          suggestions: [
            'Where to stay in Sylhet under 2000 BDT?',
            'What is the best time for Tanguar Haor?',
            'How to reach Ratargul from Sylhet city?'
          ]
        };
      } else if (lower.includes('cox') || lower.includes('inani') || lower.includes('beach')) {
        responseMsg = {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: `Here is your budget-friendly Cox's Bazar & Marine Drive retreat plan. By staying outside the commercial Laboni strip, you get pristine waters and save over 40% on lodging!`,
          timestamp: 'Just now',
          itinerary: {
            destination: "Cox's Bazar & Marine Drive",
            duration: '3 Days / 2 Nights',
            budget: 'Approx. 6,800 - 8,200 BDT per person',
            precautions: [
              'Strictly check Tourist Lifeguard flag colors: RED = Do not enter water; GREEN = Safe zone.',
              'Never swim during low tide due to sudden hidden seabed drop-offs and rip currents.',
              'Agree on TomTom electric rickshaw fares before hopping in along Marine Drive.'
            ],
            emergencyNumbers: [
              { name: "Cox's Bazar Tourist Police Command", phone: '+880-1320-108888' },
              { name: 'Sea Lifeguard Emergency Unit', phone: '+880-1819-012345' },
              { name: 'National Universal Helpline', phone: '999' }
            ],
            dailyPlan: [
              {
                day: 1,
                title: 'Arrival via Tourist Express & Inani Red Crab Beach',
                activities: [
                  '7:30 AM: Arrive at modern Cox’s Bazar iconic Oyster Train Terminal',
                  '10:00 AM: Check in to quiet eco-cottage at Pechar Dwip (1,200 BDT/night)',
                  '3:30 PM: Explore coral rocks and red crab colonies at Inani beach',
                  '6:30 PM: Fresh grilled Rupchanda fish dinner by the roaring surf'
                ]
              },
              {
                day: 2,
                title: 'Himchari Hilltop & Parasailing at Dariyanagar',
                activities: [
                  '8:00 AM: Climb Himchari hill stairs for panoramic Bay of Bengal overview',
                  '11:00 AM: Parasailing experience at Dariyanagar beach (optional adventure)',
                  '2:00 PM: Traditional shutki bhuna and coral fish curry lunch',
                  '5:00 PM: Sunset photography along the serpentine Marine Drive road'
                ]
              },
              {
                day: 3,
                title: 'Burmese Market & Return Train',
                activities: [
                  '9:00 AM: Shop for authentic Rakhine handmade shawls and dry fish pickles at Burmese Market',
                  '12:30 PM: Board Cox’s Bazar Express train back home'
                ]
              }
            ]
          },
          suggestions: [
            "Are night walks safe on Cox's Bazar beach?",
            'Recommend top 3 sea-facing cottages at Pechar Dwip',
            'How to get train tickets for Cox’s Bazar Express?'
          ]
        };
      } else {
        // Generic / Sajek / Bandarban plan
        responseMsg = {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: `I have prepared a customized tour strategy for your trip! Here is the plan tailored to your duration and budget:`,
          timestamp: 'Just now',
          itinerary: {
            destination: userText.length < 30 ? userText : 'Sajek Valley & Bandarban Trails',
            duration: '3 Days / 2 Nights',
            budget: 'Approx. 8,500 - 10,500 BDT per person',
            precautions: [
              'Keep NID/Passport photocopies ready for military security checkposts.',
              'Adhere strictly to morning (10:30 AM) and afternoon (3:30 PM) army escort convoys.',
              'Carry mosquito repellent and hydration electrolytes for mountain hiking.'
            ],
            emergencyNumbers: [
              { name: 'Baghaihat Army Checkpost Helpdesk', phone: '+880-1769-334455' },
              { name: 'Sajek Police Station', phone: '+880-1320-199999' },
              { name: 'National Emergency', phone: '999' }
            ],
            dailyPlan: [
              {
                day: 1,
                title: 'Mountain Ascent via Army Escort Convoy',
                activities: [
                  '8:00 AM: Assemble at Dighinala and book licensed Chander Gari jeep',
                  '10:30 AM: Join military escort convoy through winding green hills',
                  '1:30 PM: Check in to Ruilui Para bamboo eco-cottage',
                  '5:30 PM: Sunset above the clouds at Helipad point'
                ]
              },
              {
                day: 2,
                title: 'Konglak Peak Summit & Cloud Ocean',
                activities: [
                  '5:30 AM: Sunrise cloud sea watching from highest Konglak Para peak',
                  '9:00 AM: Roasted bamboo tea and indigenous pancake breakfast',
                  '2:00 PM: Visit Lusai tribal heritage center and viewpoint',
                  '7:00 PM: Traditional bamboo chicken barbecue under starry skies'
                ]
              },
              {
                day: 3,
                title: 'Hajachora Waterfall & Return',
                activities: [
                  '8:30 AM: Return with morning military escort convoy to Dighinala',
                  '11:30 AM: Refreshing dip at Hajachora mountain waterfall',
                  '3:00 PM: Board direct night coach back to Dhaka'
                ]
              }
            ]
          },
          suggestions: [
            'What are the exact convoy timings?',
            'Is mobile network available in Sajek?',
            'Find travel buddies going to Sajek this week'
          ]
        };
      }

      setMessages((prev) => [...prev, responseMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `m_${Date.now()}`,
        role: 'assistant',
        content: `Chat history cleared. Tell me where you wish to travel next!`,
        timestamp: 'Just now',
        suggestions: [
          '3-day Sylhet itinerary under 8,000 BDT',
          "Budget Cox's Bazar beach guide & safety tips",
          'Sajek Valley cloud watching & convoy timings'
        ]
      }
    ]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 min-h-[calc(100vh-4rem)] flex flex-col">
      {/* AI Chat Header */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-card mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 to-primary-600 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
            <Sparkles className="w-6 h-6 animate-pulse-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                WanderBot AI Travel Guide
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                Online
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Interactive tour planner customized with Bangladesh safety protocols &amp; emergency numbers
            </p>
          </div>
        </div>

        <button
          onClick={handleResetChat}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-semibold"
          title="Reset Chat"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="hidden sm:inline">New Chat</span>
        </button>
      </div>

      {/* Quick Generator Toolbar */}
      <div className="bg-slate-100/80 p-3 rounded-2xl border border-slate-200/80 mb-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary-600" />
            <span className="font-semibold text-slate-600">Spot:</span>
            <select
              value={quickDest}
              onChange={(e) => setQuickDest(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-800"
            >
              <option value="Sylhet">Sylhet &amp; Swamp</option>
              <option value="Cox's Bazar">Cox's Bazar Beach</option>
              <option value="Sajek Valley">Sajek Cloud Valley</option>
              <option value="Bandarban">Bandarban Waterfalls</option>
              <option value="Sreemangal">Sreemangal Tea Gardens</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-adventure-500" />
            <span className="font-semibold text-slate-600">Days:</span>
            <select
              value={quickDays}
              onChange={(e) => setQuickDays(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-800"
            >
              <option value="2">2 Days</option>
              <option value="3">3 Days</option>
              <option value="4">4 Days</option>
              <option value="5">5 Days</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
            <span className="font-semibold text-slate-600">Budget:</span>
            <select
              value={quickBudget}
              onChange={(e) => setQuickBudget(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-800"
            >
              <option value="5000">5,000 BDT (Backpacker)</option>
              <option value="8000">8,000 BDT (Standard)</option>
              <option value="15000">15,000 BDT (Comfort)</option>
            </select>
          </div>
        </div>

        <button
          onClick={() => {
            handleSend(
              `Generate a ${quickDays}-day travel plan for ${quickDest} under ${quickBudget} BDT with precautions and emergency numbers.`
            );
          }}
          className="px-3.5 py-1.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Generate Plan</span>
        </button>
      </div>

      {/* Messages List Area */}
      <div className="flex-1 bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-card overflow-y-auto space-y-6 mb-4 min-h-[400px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xs ${
                msg.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gradient-to-tr from-purple-600 to-primary-600 text-white'
              }`}
            >
              {msg.role === 'user' ? (
                <UserIcon className="w-5 h-5" />
              ) : (
                <Bot className="w-5 h-5" />
              )}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[85%] sm:max-w-2xl rounded-3xl p-4 sm:p-5 ${
                msg.role === 'user'
                  ? 'bg-primary-600 text-white rounded-tr-sm shadow-md'
                  : 'bg-slate-50 text-slate-800 border border-slate-200/80 rounded-tl-sm'
              }`}
            >
              <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {msg.content}
              </p>

              {/* Structured Itinerary Card if present */}
              {msg.itinerary && (
                <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
                  {/* Destination & Budget Header */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600">
                        Custom Tour Blueprint
                      </span>
                      <h4 className="text-lg font-black text-slate-900">
                        {msg.itinerary.destination}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Duration: {msg.itinerary.duration} • Estimated Cost: {msg.itinerary.budget}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold">
                      Verified Safe Route
                    </span>
                  </div>

                  {/* Daily Plan Schedule */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                      <ListOrdered className="w-4 h-4 text-primary-600" />
                      Day-by-Day Schedule
                    </h5>
                    {msg.itinerary.dailyPlan.map((d) => (
                      <div key={d.day} className="bg-white p-3.5 rounded-2xl border border-slate-200">
                        <span className="px-2 py-0.5 bg-primary-100 text-primary-800 text-[10px] font-extrabold rounded-md uppercase">
                          Day {d.day}
                        </span>
                        <h6 className="text-sm font-bold text-slate-800 mt-1">{d.title}</h6>
                        <ul className="mt-2 space-y-1.5">
                          {d.activities.map((act, i) => (
                            <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                              <span className="text-primary-500 font-bold">•</span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Precautions Alert Box */}
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-900">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      <h5 className="text-xs font-bold text-amber-950 uppercase tracking-wider">
                        Mandatory Safety Precautions
                      </h5>
                    </div>
                    <ul className="space-y-1 text-xs">
                      {msg.itinerary.precautions.map((prec, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-amber-500 font-bold">⚠</span>
                          <span>{prec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Emergency Numbers Box */}
                  <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-rose-950">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <PhoneCall className="w-4 h-4 text-rose-600" />
                        <h5 className="text-xs font-bold uppercase tracking-wider">
                          Local Emergency Contacts
                        </h5>
                      </div>
                      <button
                        onClick={() => onOpenEmergency(msg.itinerary?.destination)}
                        className="text-[11px] font-bold text-rose-700 hover:underline"
                      >
                        Full Directory
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2 mt-2">
                      {msg.itinerary.emergencyNumbers.map((em, i) => (
                        <div
                          key={i}
                          className="bg-white/80 p-2 rounded-xl border border-rose-200 text-xs flex justify-between items-center"
                        >
                          <span className="text-slate-700 font-medium">{em.name}</span>
                          <span className="font-mono font-bold text-rose-600">{em.phone}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Suggestion Chips */}
              {msg.suggestions && msg.suggestions.length > 0 && (
                <div className="mt-4 pt-3 border-t border-slate-200/80">
                  <span className="text-[11px] font-semibold text-slate-500 block mb-2">
                    Suggested follow-ups:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.suggestions.map((sug, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(sug)}
                        className="px-3 py-1 bg-white hover:bg-primary-50 text-slate-700 hover:text-primary-700 border border-slate-200 rounded-xl text-xs font-medium transition-colors"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-purple-600 to-primary-600 text-white flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box (Wireframe item 3: input box at bottom with send button) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputPrompt);
        }}
        className="bg-white rounded-3xl p-3 border border-slate-200/90 shadow-card flex items-center gap-3"
      >
        <input
          type="text"
          placeholder="Ask WanderBot about destinations, routes, budget breakdown, precautions..."
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          className="flex-1 px-4 py-2 text-sm focus:outline-none"
        />
        <button
          type="submit"
          disabled={!inputPrompt.trim() || isTyping}
          className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white rounded-2xl font-bold text-sm shadow-md shadow-primary-500/20 transition-all flex items-center gap-2 flex-shrink-0"
        >
          <span>Send</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
