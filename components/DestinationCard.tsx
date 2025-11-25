import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Destination } from '../types';

interface Props {
  destination: Destination;
}

const DestinationCard: React.FC<Props> = ({ destination }) => {
  return (
    <div className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 bg-white">
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
      </div>

      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-900 shadow-sm">
        starts at {destination.price}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-2xl font-bold mb-1">{destination.name}</h3>
        <div className="flex items-center gap-1.5 text-slate-200 text-sm mb-3">
          <MapPin size={14} className="text-emerald-400" />
          <span>{destination.location}</span>
          <span className="mx-1">•</span>
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          <span>{destination.rating} ({destination.reviews})</span>
        </div>
        <p className="text-sm text-slate-300 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          Discover the breathtaking beauty of {destination.name}. Perfect for travelers seeking unique experiences.
        </p>
        <button className="w-full bg-white text-slate-900 py-2.5 rounded-lg font-semibold text-sm hover:bg-slate-100 transition-colors opacity-0 group-hover:opacity-100 duration-300 translate-y-4 group-hover:translate-y-0">
          View Details
        </button>
      </div>
    </div>
  );
};

export default DestinationCard;