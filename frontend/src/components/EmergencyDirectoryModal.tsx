import React, { useState } from 'react';
import { PhoneCall, ShieldAlert, AlertCircle, X, Search, MapPin, ExternalLink } from 'lucide-react';
import { MOCK_EMERGENCY_DATA } from '../mockData';

interface EmergencyDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlace?: string;
}

export const EmergencyDirectoryModal: React.FC<EmergencyDirectoryModalProps> = ({
  isOpen,
  onClose,
  defaultPlace
}) => {
  const [selectedPlace, setSelectedPlace] = useState(defaultPlace || MOCK_EMERGENCY_DATA[0].place);
  const [searchFilter, setSearchFilter] = useState('');

  if (!isOpen) return null;

  const currentEmergency = MOCK_EMERGENCY_DATA.find((e) =>
    e.place.toLowerCase().includes(selectedPlace.toLowerCase())
  ) || MOCK_EMERGENCY_DATA[0];

  const filteredServices = currentEmergency.services.filter(s =>
    s.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    s.number.includes(searchFilter) ||
    s.type.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-adventure-600 p-6 text-white relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <PhoneCall className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Destination Emergency Directory & Precautions</h3>
              <p className="text-rose-100 text-sm">
                Instant verified local emergency numbers & safety precautions across Bangladesh
              </p>
            </div>
          </div>

          {/* Destination Selector Tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-1 scrollbar-none">
            {MOCK_EMERGENCY_DATA.map((item) => (
              <button
                key={item.place}
                onClick={() => setSelectedPlace(item.place)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedPlace === item.place
                    ? 'bg-white text-rose-700 shadow-md'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 inline mr-1" />
                {item.place}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Precaution Box */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-amber-900">
            <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-amber-950">
                Official Precautions for {currentEmergency.place}
              </h4>
              <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                {currentEmergency.generalPrecaution}
              </p>
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search emergency contact (e.g. Tourist Police, Hospital, 999)..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border rounded-xl border-slate-200 text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
          </div>

          {/* Emergency Service Cards */}
          <div className="grid sm:grid-cols-2 gap-3">
            {filteredServices.map((service, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all flex items-start justify-between group"
              >
                <div>
                  <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
                    service.type === 'police'
                      ? 'bg-blue-100 text-blue-700'
                      : service.type === 'medical'
                      ? 'bg-red-100 text-red-700'
                      : service.type === 'fire'
                      ? 'bg-orange-100 text-orange-700'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {service.type}
                  </span>
                  <h5 className="text-sm font-bold text-slate-800 group-hover:text-rose-600 transition-colors">
                    {service.name}
                  </h5>
                  <p className="text-xs text-slate-500 mt-0.5">{service.available}</p>
                  <p className="font-mono text-sm font-bold text-slate-900 mt-1.5 flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-rose-500" />
                    {service.number}
                  </p>
                </div>
                <a
                  href={`tel:${service.number.replace(/[^0-9+]/g, '')}`}
                  className="px-2.5 py-1.5 bg-white border border-slate-300 hover:border-rose-500 hover:bg-rose-50 text-slate-700 hover:text-rose-600 rounded-lg text-xs font-semibold shadow-sm transition-all flex items-center gap-1"
                >
                  Call
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>

          <div className="bg-slate-100 rounded-xl p-3 text-xs text-slate-600 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <span>
              National Universal Emergency is <strong className="text-slate-900">999</strong> for Police, Ambulance, and Fire Service from any mobile in Bangladesh.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-semibold transition-colors"
          >
            Close Directory
          </button>
        </div>
      </div>
    </div>
  );
};
