import React from 'react';
import { Menu, X, LogIn, LogOut, Shield, Home, Grid3X3, Plus, Mail } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onNavigate: (section: string) => void;
}

const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen, user, onLoginClick, onLogout, onNavigate }) => {
  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'themes', label: 'Themes', icon: Grid3X3 },
    ...(user?.role === 'admin' ? [{ id: 'add-theme', label: 'Add Theme', icon: Plus }] : []),
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm safe-area-inset-top">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 xs:h-14 sm:h-16 md:h-18 lg:h-20 xl:h-22">
          {/* Logo Section */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img 
                src="/logo4.png" 
                alt="PhotoStudio Logo" 
                className="h-8 w-auto xs:h-10 sm:h-12 md:h-14 lg:h-16 xl:h-18 2xl:h-20 object-contain transition-transform duration-200 hover:scale-105" 
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="group flex items-center space-x-2 px-4 py-2.5 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 active:bg-blue-100 transition-all duration-300 text-sm font-semibold text-gray-700 hover:text-blue-700 hover:shadow-md transform hover:-translate-y-0.5"
              >
                <item.icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                <span className="relative">
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </button>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* User Status */}
            {user ? (
              <div className="flex items-center space-x-3">
                {/* Desktop User Info */}
                <div className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-xl border border-blue-100 shadow-sm">
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-800">{user.username}</span>
                  <span className="text-xs bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-2.5 py-1 rounded-full uppercase font-bold shadow-sm">
                    {user.role}
                  </span>
                </div>
                
                {/* Logout Button */}
                <button
                  onClick={onLogout}
                  className="group relative p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 active:bg-red-100 transition-all duration-300 touch-manipulation shadow-sm hover:shadow-md"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 group-hover:text-red-600 transition-colors duration-200" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="hidden lg:flex group items-center space-x-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 active:from-blue-800 active:to-indigo-800 transition-all duration-300 touch-manipulation text-sm font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <LogIn className="h-3 w-3 sm:h-5 sm:w-5 transition-transform duration-200 group-hover:scale-110" />
                <span className="hidden sm:inline font-semibold">Admin Login</span>
                <span className="sm:hidden font-semibold">Login</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden group relative p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 active:bg-gray-200 transition-all duration-300 touch-manipulation shadow-sm hover:shadow-md"
              aria-label="Toggle navigation menu"
            >
              <div className="relative w-6 h-6">
                <Menu className={`absolute inset-0 h-5 w-5 text-gray-700 transition-all duration-300 ${isMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'}`} />
                <X className={`absolute inset-0 h-5 w-5 text-gray-700 transition-all duration-300 ${isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'}`} />
              </div>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;