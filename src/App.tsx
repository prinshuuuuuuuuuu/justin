import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import SliderBar from './components/SliderBar';
import LoginModal from './components/LoginModal';
import HeroSection from './components/HeroSection';
import ThemeCard from './components/ThemeCard';
import ThemeGallery from './components/ThemeGallery';
import AddThemeModal from './components/AddThemeModal';
import Footer from './components/Footer';
import { mockThemes, contactInfo } from './data/mockData';
import { saveThemesToStorage, loadThemesFromStorage } from './utils/storage';
import { Theme, Photo, User } from './types';
import { Plus } from 'lucide-react';

function App() {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [showAddThemeModal, setShowAddThemeModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState<string>('');
  const [currentView, setCurrentView] = useState<'home' | 'themes'>('home');

  // Load themes from localStorage on component mount
  useEffect(() => {
    const storedThemes = loadThemesFromStorage();
    if (storedThemes && storedThemes.length > 0) {
      setThemes(storedThemes);
    } else {
      // If no stored themes, use mock data as initial data
      setThemes(mockThemes);
      saveThemesToStorage(mockThemes);
    }

    // Check for stored user session
    const storedUser = localStorage.getItem('photostudio_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('photostudio_user');
      }
    }
  }, []);

  // Save themes to localStorage whenever themes change
  useEffect(() => {
    if (themes.length > 0) {
      saveThemesToStorage(themes);
    }
  }, [themes]);

  // Refs for sections
  const homeRef = useRef<HTMLElement>(null);
  const themesRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const handleLogin = (username: string, password: string) => {
    // Simple demo authentication - in production, this would be a secure API call
    if (username === 'admin' && password === 'admin123') {
      const newUser: User = {
        id: '1',
        username: 'admin',
        role: 'admin',
        isAuthenticated: true
      };
      setUser(newUser);
      localStorage.setItem('photostudio_user', JSON.stringify(newUser));
      setShowLoginModal(false);
      setLoginError('');
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('photostudio_user');
    setSelectedTheme(null);
    setShowAddThemeModal(false);
  };
  const handleNavigate = (section: string) => {
    setIsMenuOpen(false);
    
    switch (section) {
      case 'home':
        setCurrentView('home');
        setSelectedTheme(null);
        homeRef.current?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'themes':
        setCurrentView('themes');
        setSelectedTheme(null);
        themesRef.current?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'add-theme':
        if (user?.role === 'admin') {
          setShowAddThemeModal(true);
        }
        break;
      case 'contact':
        contactRef.current?.scrollIntoView({ behavior: 'smooth' });
        break;
    }
  };

  const handleAddTheme = (name: string, coverPhoto: string) => {
    if (user?.role !== 'admin') return;
    
    const newTheme: Theme = {
      id: Date.now().toString(),
      name,
      coverPhoto,
      photos: [],
      createdAt: new Date()
    };
    const updatedThemes = [...themes, newTheme];
    setThemes(updatedThemes);
  };

  const handleAddPhoto = (themeId: string, photoUrl: string, alt: string) => {
    if (user?.role !== 'admin') return;
    
    const newPhoto: Photo = {
      id: `${themeId}-${Date.now()}`,
      url: photoUrl,
      alt,
      themeId,
      createdAt: new Date()
    };

    const updatedThemes = themes.map(theme => 
      theme.id === themeId 
        ? { ...theme, photos: [...theme.photos, newPhoto] }
        : theme
    );
    setThemes(updatedThemes);
  };

  const handleDeleteTheme = (themeId: string) => {
    if (user?.role !== 'admin') return;
    
    // Show confirmation dialog
    const confirmed = window.confirm('Are you sure you want to delete this theme? This action cannot be undone.');
    if (confirmed) {
      const updatedThemes = themes.filter(theme => theme.id !== themeId);
      setThemes(updatedThemes);
    }
  };

  const handleDeletePhoto = (themeId: string, photoId: string) => {
    if (user?.role !== 'admin') return;
    
    const updatedThemes = themes.map(theme => 
      theme.id === themeId 
        ? { ...theme, photos: theme.photos.filter(photo => photo.id !== photoId) }
        : theme
    );
    setThemes(updatedThemes);
  };

  const handleThemeClick = (theme: Theme) => {
    setSelectedTheme(theme);
    setCurrentView('themes');
  };

  // Close menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen}
        user={user}
        onLoginClick={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
      />
      <SliderBar 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
        user={user}
        onLogout={handleLogout}
        onLoginClick={() => setShowLoginModal(true)}
      />

      {/* Main Content */}
      <main>
        {selectedTheme ? (
          <ThemeGallery
            theme={selectedTheme}
            onBack={() => setSelectedTheme(null)}
            onAddPhoto={handleAddPhoto}
            onDeletePhoto={handleDeletePhoto}
            isAdmin={user?.role === 'admin'}
          />
        ) : (
          <>
            {/* Hero Section */}
            <section ref={homeRef}>
              <HeroSection />
            </section>

            {/* Themes Section */}
            <section ref={themesRef} className="py-8 sm:py-12 md:py-16 bg-gray-50">
              <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    Photography Themes
                  </h2>
                  {/* <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                    Explore our curated collections of stunning photographs organized by themes
                  </p> */}
                </div>

                {/* Add Theme Button */}
                {user?.role === 'admin' && (
                  <div className="flex justify-center mb-6 sm:mb-8">
                    <button
                      onClick={() => setShowAddThemeModal(true)}
                      className="flex items-center space-x-2 bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:bg-blue-700 active:bg-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl active:shadow-md touch-manipulation text-sm sm:text-base"
                    >
                      <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                      <span>Add New Theme</span>
                    </button>
                  </div>
                )}

                {/* Themes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                  {themes.map((theme) => (
                    <ThemeCard
                      key={theme.id}
                      theme={theme}
                      onClick={() => handleThemeClick(theme)}
                      onDelete={handleDeleteTheme}
                      isAdmin={user?.role === 'admin'}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <section ref={contactRef}>
        <Footer contactInfo={contactInfo} />
      </section>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => {
          setShowLoginModal(false);
          setLoginError('');
        }}
        onLogin={handleLogin}
        error={loginError}
      />

      {/* Add Theme Modal */}
      {user?.role === 'admin' && (
        <AddThemeModal
          isOpen={showAddThemeModal}
          onClose={() => setShowAddThemeModal(false)}
          onAdd={handleAddTheme}
        />
      )}
    </div>
  );
}

export default App;