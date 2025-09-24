import React from 'react';
import { Theme } from '../types';
import { Eye, Image, Trash2 } from 'lucide-react';

interface ThemeCardProps {
  theme: Theme;
  onClick: () => void;
  onDelete?: (themeId: string) => void;
  isAdmin?: boolean;
}

const ThemeCard: React.FC<ThemeCardProps> = ({ theme, onClick, onDelete, isAdmin = false }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl active:shadow-md transition-all duration-300 cursor-pointer transform hover:scale-105 active:scale-95 touch-manipulation"
    >
      {/* Cover Photo */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl bg-gray-100">
        <img
          src={theme.coverPhoto}
          alt={theme.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* View Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
            <Eye className="h-5 w-5 sm:h-6 sm:w-6 text-gray-800" />
          </div>
        </div>

        {/* Photo Count Badge */}
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs sm:text-sm flex items-center space-x-1">
          <Image className="h-3 w-3 sm:h-4 sm:w-4" />
          <span className="font-medium">{theme.photos.length}</span>
        </div>

        {/* Delete Button - Only for Admin */}
        {isAdmin && onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(theme.id);
            }}
             className="absolute top-3 left-3 bg-red-500/90 hover:bg-red-600 text-white p-2 sm:p-2.5 rounded-lg transition-all duration-200 opacity-90 hover:opacity-100 touch-manipulation shadow-lg"
            title="Delete theme"
          >
             <Trash2 className="h-4 w-4 sm:h-4 sm:w-4" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
          {theme.name}
        </h3>
       
      </div>
    </div>
  );
};

export default ThemeCard;