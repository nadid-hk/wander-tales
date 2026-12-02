import React, { useState } from 'react';
import { Sparkles, Utensils, Home, DollarSign, X, Check, ArrowRight } from 'lucide-react';

interface FeaturePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'accommodation' | 'food';
}

export const FeaturePreviewModal: React.FC<FeaturePreviewModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'accommodation'
}) => {
  const [activeTab, setActiveTab] = useState<'accommodation' | 'food'>(initialTab);
  const [selectedPlace, setSelectedPlace] = useState('Sylhet');
  const [nightCount, setNightCount] = useState(3);
  const [hotelTier, setHotelTier] = useState<'budget' | 'mid' | 'luxury'>('mid');

  if (!isOpen) return null;

  const costRates = {
    budget: { name: 'Eco Cottage / Backpacker Hostel', rate: 1200 },
    mid: { name: 'Standard 3-Star Resort / Hotel', rate: 3500 },
    luxury: { name: 'Premium Tea Garden Retreat / 5-Star', rate: 8500 }
  };

  const estimatedTotal = costRates[hotelTier].rate * nightCount;

  const foodRecommendations: Record<string, { name: string; type: string; price: string; desc: string }[]> = {
    Sylhet: [
      { name: 'Shatkora Beef Curry', type: 'Signature Local Dish', price: '280 - 450 BDT', desc: 'Aromatic wild citrus cooked with tender slow-braised beef, iconic to Sylhet.' },
      { name: 'Nilkantha 7-Layer Rainbow Tea', type: 'Specialty Beverage', price: '90 - 150 BDT', desc: 'Distinct layers of varying density teas invented in Sreemangal.' },
      { name: 'Duck Bhuna with Chitoi Pitha', type: 'Winter Breakfast', price: '220 BDT', desc: 'Spicy duck meat paired with steaming clay-baked rice cakes.' }
    ],
    "Cox's Bazar": [
      { name: 'Fresh Wood-Fired Rupchanda Grill', type: 'Seafood', price: '450 - 700 BDT', desc: 'Silver pomfret seasoned with green chili paste & mustard oil on the beach.' },
      { name: 'Loitta Fry (Crispy Bombay Duck)', type: 'Coastal Snack', price: '180 BDT', desc: 'Ultra-crispy outside with melt-in-mouth tender fish meat.' },
      { name: 'Dried Fish (Shutki) Bhuna', type: 'Local Delicacy', price: '160 BDT', desc: 'Intensely flavorful mashed spicy shutki served with hot rice.' }
    ],
    Sajek: [
      { name: 'Bamboo Chicken & Pork Kebab', type: 'Indigenous Cuisine', price: '320 - 500 BDT', desc: 'Marinated with mountain herbs and sealed inside fresh green bamboo stalks over charcoal.' },
      { name: 'Sticky Hill-Rice with Forest Ferns', type: 'Organic Traditional', price: '140 BDT', desc: 'Fragrant jhum rice paired with fresh Dheki Shaak picked from hill streams.' }
    ]
  };

  const currentFoods = foodRecommendations[selectedPlace] || foodRecommendations['Sylhet'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 bg-white/20 backdrop-blur text-white text-xs font-bold rounded-full flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Interactive Feature Preview
            </span>
            <span className="text-emerald-100 text-xs font-medium">Django API Integration Ready</span>
          </div>
          <h3 className="text-xl font-bold">Accommodation Costing & Food Guides</h3>
          <p className="text-emerald-100 text-sm mt-0.5">
            Smart budgeting insights & verified regional cuisine recommendations
          </p>

          {/* Tab Selector */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setActiveTab('accommodation')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'accommodation'
                  ? 'bg-white text-emerald-800 shadow-md'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <Home className="w-4 h-4" />
              Accommodation Cost Estimator
            </button>
            <button
              onClick={() => setActiveTab('food')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'food'
                  ? 'bg-white text-emerald-800 shadow-md'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <Utensils className="w-4 h-4" />
              Food Recommendations
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Destination Selector */}
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-sm font-semibold text-slate-700">Select Target Destination:</span>
            <div className="flex gap-2">
              {['Sylhet', "Cox's Bazar", 'Sajek'].map((place) => (
                <button
                  key={place}
                  onClick={() => setSelectedPlace(place)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedPlace === place
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {place}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'accommodation' ? (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-3">
                {(['budget', 'mid', 'luxury'] as const).map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setHotelTier(tier)}
                    className={`p-4 rounded-xl border text-left transition-all relative ${
                      hotelTier === tier
                        ? 'border-emerald-500 bg-emerald-50/40 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    {hotelTier === tier && (
                      <span className="absolute top-2.5 right-2.5 w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {tier}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800 mt-1">
                      {costRates[tier].name}
                    </h4>
                    <p className="text-base font-extrabold text-emerald-600 mt-2">
                      ৳{costRates[tier].rate.toLocaleString()}{' '}
                      <span className="text-xs font-normal text-slate-500">/ night</span>
                    </p>
                  </button>
                ))}
              </div>

              {/* Nights Slider */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-slate-700">Trip Length:</span>
                  <span className="text-sm font-bold text-primary-600">{nightCount} Nights</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="14"
                  value={nightCount}
                  onChange={(e) => setNightCount(parseInt(e.target.value, 10))}
                  className="w-full accent-primary-600 cursor-pointer"
                />
              </div>

              {/* Total Calculation Card */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                    Estimated Lodging Cost for {selectedPlace}
                  </span>
                  <h3 className="text-2xl font-black text-emerald-400 mt-0.5">
                    ৳{estimatedTotal.toLocaleString()}{' '}
                    <span className="text-xs text-slate-400 font-normal">BDT (approx.)</span>
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Based on verified crowd-sourced rates in {selectedPlace}.
                  </p>
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-700">
                Top Rated Local Dishes & Stalls in {selectedPlace}:
              </h4>
              <div className="space-y-3">
                {currentFoods.map((dish, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl border border-slate-200 bg-white hover:shadow-sm transition-shadow flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-adventure-100 text-adventure-700 text-[10px] font-bold rounded">
                          {dish.type}
                        </span>
                        <h5 className="text-sm font-bold text-slate-800">{dish.name}</h5>
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{dish.desc}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                        {dish.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Backend Note */}
          <div className="p-3 bg-sky-50 rounded-xl border border-sky-200 text-xs text-sky-800 flex items-center justify-between">
            <span>
              <strong>Note:</strong> Connects to Django backend REST endpoints (e.g., <code>/api/v1/accommodations/estimate/</code> &amp; <code>/api/v1/destinations/foods/</code>).
            </span>
            <span className="flex items-center gap-1 font-semibold text-sky-700">
              Mock API Ready <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-semibold transition-colors"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};
