import React from 'react';
import { Sport } from '../types';
import { ArrowRight, Activity, Shield, Trophy } from 'lucide-react';

interface SportCardProps {
  sport: Sport;
  onClick: (sport: Sport) => void;
}

const SportCard: React.FC<SportCardProps> = ({ sport, onClick }) => {
  const getIcon = () => {
    switch (sport.category) {
      case 'Martial Arts': return <Shield className="w-5 h-5 text-red-500" />;
      case 'Team Sports': return <Trophy className="w-5 h-5 text-yellow-500" />;
      default: return <Activity className="w-5 h-5 text-green-500" />;
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group border border-slate-100"
      onClick={() => onClick(sport)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={sport.imageUrl} 
          alt={sport.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wider">
          {sport.difficulty}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
            {getIcon()}
            {sport.category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
          {sport.name}
        </h3>
        <p className="text-slate-600 text-sm line-clamp-2 mb-4">
          {sport.description}
        </p>
        <div className="flex items-center text-blue-600 font-semibold text-sm group/btn">
          Start Training 
          <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

export default SportCard;