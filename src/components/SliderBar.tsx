import React from 'react';
import { Camera, Home, Grid3X3, Plus, Mail, Shield, LogOut, LogIn } from 'lucide-react';
import { User } from '../types';

interface SliderBarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: string) => void;
  user: User | null;
  onLogout: () => void;
  onLoginClick: () => void;
}

const SliderBar: React.FC<SliderBarProps> = ({ isOpen, onClose, onNavigate, user, onLogout, onLoginClick }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'themes', label: 'Themes', icon: Grid3X3 },
    ...(user?.role === 'admin' ? [{ id: 'add-theme', label: 'Add Theme', icon: Plus }] : []),
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    onClose();
  };

  const handleLogout = () => {
    onLogout();
    onClose();
  };
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Slider */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-80 md:w-96 bg-white z-50 shadow-2xl transform transition-all duration-300 ease-in-out safe-area-inset ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full bg-gradient-to-b from-white to-gray-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200/60 bg-gradient-to-r from-blue-50 to-indigo-50 safe-area-inset-top pt-16 sm:pt-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-xl">
                <Camera className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              </div>
              <div>
                <span className="text-base sm:text-lg font-bold text-gray-900">Justin Photography</span>
              
              </div>
            </div>
            {user && (
              <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2 rounded-xl shadow-sm">
                <Shield className="h-4 w-4 text-white" />
                <span className="text-sm font-semibold text-white">{user.username}</span>
                <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full uppercase font-bold">
                  {user.role}
                </span>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 sm:p-6 overflow-y-auto">
            <ul className="space-y-2 sm:space-y-3">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className="group w-full flex items-center space-x-4 p-4 text-left rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 active:bg-blue-100 transition-all duration-300 touch-manipulation shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                  >
                    <div className="p-2 bg-gray-100 group-hover:bg-blue-100 rounded-lg transition-colors duration-200">
                      <item.icon className="h-5 w-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                    </div>
                    <span className="text-base font-semibold text-gray-700 group-hover:text-blue-700 transition-colors duration-200">
                      {item.label}
                    </span>
                    <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                  </button>
                </li>
              ))}
              {user ? (
                <li>
                  <button
                    onClick={handleLogout}
                    className="group w-full flex items-center space-x-4 p-4 text-left rounded-xl hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 active:bg-red-100 transition-all duration-300 touch-manipulation shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                  >
                    <div className="p-2 bg-gray-100 group-hover:bg-red-100 rounded-lg transition-colors duration-200">
                      <LogOut className="h-5 w-5 text-gray-600 group-hover:text-red-600 transition-colors duration-200" />
                    </div>
                    <span className="text-base font-semibold text-gray-700 group-hover:text-red-700 transition-colors duration-200">
                      Logout
                    </span>
                    <div className="ml-auto w-2 h-2 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                  </button>
                </li>
              ) : (
                <li>
                  <button
                    onClick={() => {
                      onLoginClick();
                      onClose();
                    }}
                    className="group w-full flex items-center space-x-4 p-4 text-left rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 active:bg-blue-100 transition-all duration-300 touch-manipulation shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                  >
                    <div className="p-2 bg-gray-100 group-hover:bg-blue-100 rounded-lg transition-colors duration-200">
                      <LogIn className="h-5 w-5 text-gray-600 group-hover:text-blue-600 transition-colors duration-200" />
                    </div>
                    <span className="text-base font-semibold text-gray-700 group-hover:text-blue-700 transition-colors duration-200">
                      Admin Login
                    </span>
                    <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                  </button>
                </li>
              )}
            </ul>
          </nav>

          {/* Footer */}
          {/*  */}
        </div>
      </div>
    </>
  );
};

export default SliderBar;