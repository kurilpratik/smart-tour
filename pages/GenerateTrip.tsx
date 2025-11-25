import React, { useState } from 'react';
import { Loader2, Map, Calendar, DollarSign, Users, Sparkles, CheckCircle2 } from 'lucide-react';
import { generateTripItinerary } from '../services/geminiService';
import { TripItinerary, TripPreferences } from '../types';

const GenerateTrip: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [preferences, setPreferences] = useState<TripPreferences>({
    destination: '',
    duration: '3',
    budget: 'Medium',
    travelers: 'Couple',
    interests: []
  });
  const [itinerary, setItinerary] = useState<TripItinerary | null>(null);

  const INTEREST_OPTIONS = ['Nature', 'Culture', 'Food', 'Adventure', 'Relaxation', 'Nightlife', 'History', 'Shopping'];

  const handleInterestToggle = (interest: string) => {
    setPreferences(prev => {
      const exists = prev.interests.includes(interest);
      if (exists) {
        return { ...prev, interests: prev.interests.filter(i => i !== interest) };
      }
      return { ...prev, interests: [...prev.interests, interest] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('loading');
    try {
      const result = await generateTripItinerary(preferences);
      setItinerary(result);
      setStep('result');
    } catch (error) {
      console.error(error);
      alert("Failed to generate itinerary. Please try again.");
      setStep('form');
    }
  };

  return (
    <div className="min-h-screen pt-10 pb-20 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">AI Trip Planner</h1>
          <p className="text-slate-600">Tell us your preferences, and our AI will craft the perfect itinerary for you in seconds.</p>
        </div>

        {/* Form Step */}
        {step === 'form' && (
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100 animate-in fade-in zoom-in duration-300">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Map size={18} /> Destination
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Kyoto, Japan (or leave blank for surprise)"
                    className="w-full p-4 bg-slate-50 border-transparent focus:bg-white border focus:border-slate-300 rounded-xl outline-none transition-all font-medium"
                    value={preferences.destination}
                    onChange={(e) => setPreferences({...preferences, destination: e.target.value})}
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Calendar size={18} /> Duration (Days)
                  </label>
                  <select 
                    className="w-full p-4 bg-slate-50 border-transparent focus:bg-white border focus:border-slate-300 rounded-xl outline-none transition-all font-medium appearance-none"
                    value={preferences.duration}
                    onChange={(e) => setPreferences({...preferences, duration: e.target.value})}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 10, 14].map(d => (
                      <option key={d} value={d}>{d} Days</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <DollarSign size={18} /> Budget Level
                  </label>
                  <select 
                    className="w-full p-4 bg-slate-50 border-transparent focus:bg-white border focus:border-slate-300 rounded-xl outline-none transition-all font-medium appearance-none"
                    value={preferences.budget}
                    onChange={(e) => setPreferences({...preferences, budget: e.target.value})}
                  >
                    <option value="Budget">Budget Friendly ($)</option>
                    <option value="Medium">Standard ($$)</option>
                    <option value="Luxury">Luxury ($$$)</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Users size={18} /> Travelers
                  </label>
                  <select 
                    className="w-full p-4 bg-slate-50 border-transparent focus:bg-white border focus:border-slate-300 rounded-xl outline-none transition-all font-medium appearance-none"
                    value={preferences.travelers}
                    onChange={(e) => setPreferences({...preferences, travelers: e.target.value})}
                  >
                    <option value="Solo">Solo Traveler</option>
                    <option value="Couple">Couple</option>
                    <option value="Family">Family</option>
                    <option value="Friends">Group of Friends</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Sparkles size={18} /> Interests
                </label>
                <div className="flex flex-wrap gap-3">
                  {INTEREST_OPTIONS.map(interest => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => handleInterestToggle(interest)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        preferences.interests.includes(interest)
                          ? 'bg-slate-900 text-white shadow-md transform scale-105'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:-translate-y-0.5"
              >
                Generate My Adventure
              </button>
            </form>
          </div>
        )}

        {/* Loading Step */}
        {step === 'loading' && (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-500">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-75"></div>
              <div className="relative bg-white p-6 rounded-full shadow-lg">
                 <Loader2 size={48} className="text-emerald-500 animate-spin" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Crafting your itinerary...</h2>
            <p className="text-slate-500 max-w-md">Our AI is scanning the best spots, local hidden gems, and optimal routes for your {preferences.duration}-day trip.</p>
          </div>
        )}

        {/* Result Step */}
        {step === 'result' && itinerary && (
          <div className="animate-in slide-in-from-bottom-10 fade-in duration-500 space-y-8">
            {/* Trip Header */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden relative">
              <div className="h-48 bg-slate-800 relative">
                 <img src={`https://picsum.photos/1200/400?random=${itinerary.destination.length}`} className="w-full h-full object-cover opacity-60" alt="Destination" />
                 <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <h2 className="text-4xl font-bold text-white mb-2">{itinerary.destination}</h2>
                    <p className="text-emerald-200 font-medium">{itinerary.estimatedTotalCost} • {preferences.duration} Days</p>
                 </div>
              </div>
              <div className="p-8">
                <p className="text-lg text-slate-700 leading-relaxed italic border-l-4 border-emerald-500 pl-4">
                  "{itinerary.summary}"
                </p>
              </div>
            </div>

            {/* Daily Plan */}
            <div className="space-y-6">
              {itinerary.itinerary.map((day) => (
                <div key={day.day} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 text-lg">Day {day.day}: <span className="text-slate-600 font-normal">{day.theme}</span></h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {day.activities.map((act, idx) => (
                      <div key={idx} className="p-6 flex gap-4 md:gap-8">
                        <div className="w-24 flex-shrink-0 text-sm font-bold text-emerald-600 pt-1">
                          {act.time}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-slate-800 mb-1">{act.activity}</h4>
                          <p className="text-slate-600 text-sm mb-2">{act.description}</p>
                          {act.cost && (
                             <span className="inline-block bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded font-medium">
                               Cost: {act.cost}
                             </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-col md:flex-row gap-4 pt-4">
               <button className="flex-1 py-4 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                 <CheckCircle2 size={20} />
                 Book This Itinerary
               </button>
               <button 
                onClick={() => setStep('form')}
                className="flex-1 py-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors"
               >
                 Plan Another Trip
               </button>
            </div>
            
            <p className="text-center text-xs text-slate-400 mt-4">
              *Note: This itinerary is AI-generated for planning purposes. Availability and exact costs may vary.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GenerateTrip;