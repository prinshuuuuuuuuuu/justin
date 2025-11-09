import React, { useState, useRef, useEffect } from "react";
import Header from "./components/Header";
import SliderBar from "./components/SliderBar";
import LoginModal from "./components/LoginModal";
import HeroSection from "./components/HeroSection";
import ThemeCard from "./components/ThemeCard";
import ThemeGallery from "./components/ThemeGallery";
import AddThemeModal from "./components/AddThemeModal";
import Footer from "./components/Footer";
import LoadingSpinner from "./components/LoadingSpinner";
import Notification from "./components/Notification";
import { mockThemes, contactInfo } from "./data/mockData";
import { saveThemesToStorage, loadThemesFromStorage } from "./utils/storage";
import { firebaseService } from "./utils/firebase";
import { Theme, User } from "./types";
import { Plus } from "lucide-react";

function App() {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [showAddThemeModal, setShowAddThemeModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loginError, setLoginError] = useState<string>("");
  const [currentView, setCurrentView] = useState<"home" | "themes">("home"); // eslint-disable-line @typescript-eslint/no-unused-vars
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    message: string;
    type?: "success" | "error" | "info";
  } | null>(null);

  // Load themes from Firebase on component mount
  const loadThemes = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const firebaseThemes = await firebaseService.getAllThemes();
      if (firebaseThemes && firebaseThemes.length > 0) {
        setThemes(firebaseThemes);
      } else {
        // If no themes in Firebase, use mock data as initial data
        setThemes(mockThemes);
        // Save mock data to Firebase (do this without blocking UI too long)
        for (const theme of mockThemes) {
          const createdTheme = await firebaseService.addTheme({
            name: theme.name,
            coverPhoto: theme.coverPhoto,
            photos: [],
            createdAt: new Date(),
          });
          // Add photos for each theme
          for (const photo of theme.photos) {
            await firebaseService.addPhoto({
              url: photo.url,
              alt: photo.alt,
              themeId: createdTheme.id,
              createdAt: photo.createdAt,
            });
          }
        }
      }
    } catch (error) {
      setError("Failed to load themes. Please refresh the page.");
      console.error("Error loading themes from Firebase:", error);
      // Fallback to localStorage if Firebase fails
      const storedThemes = loadThemesFromStorage();
      if (storedThemes && storedThemes.length > 0) {
        setThemes(storedThemes);
      } else {
        setThemes(mockThemes);
        saveThemesToStorage(mockThemes);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadThemes();

    // Check for stored user session
    const storedUser = localStorage.getItem("photostudio_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse stored user:", error);
        localStorage.removeItem("photostudio_user");
      }
    }
  }, []);

  // Themes are now automatically synced with Firebase, no need to save to localStorage

  // Refs for sections
  const homeRef = useRef<HTMLElement>(null);
  const themesRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const handleLogin = (username: string, password: string) => {
    // Simple demo authentication - in production, this would be a secure API call
    if (username === "admin" && password === "admin123") {
      const newUser: User = {
        id: "1",
        username: "admin",
        role: "admin",
        isAuthenticated: true,
      };
      setUser(newUser);
      localStorage.setItem("photostudio_user", JSON.stringify(newUser));
      setShowLoginModal(false);
      setLoginError("");
    } else {
      setLoginError("Invalid username or password");
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("photostudio_user");
    setSelectedTheme(null);
    setShowAddThemeModal(false);
  };
  const handleNavigate = (section: string) => {
    setIsMenuOpen(false);

    switch (section) {
      case "home":
        setCurrentView("home");
        setSelectedTheme(null);
        homeRef.current?.scrollIntoView({ behavior: "smooth" });
        break;
      case "themes":
        setCurrentView("themes");
        setSelectedTheme(null);
        themesRef.current?.scrollIntoView({ behavior: "smooth" });
        break;
      case "add-theme":
        if (user?.role === "admin") {
          setShowAddThemeModal(true);
        }
        break;
      case "contact":
        contactRef.current?.scrollIntoView({ behavior: "smooth" });
        break;
    }
  };

  const handleAddTheme = async (name: string, coverPhoto: string) => {
    if (user?.role !== "admin") return;

    try {
      const createdTheme = await firebaseService.addTheme({
        name,
        coverPhoto,
        photos: [],
        createdAt: new Date(),
      });

      // Update local state optimistically without refetching everything
      setThemes((prev) => [...prev, createdTheme]);
      setNotification({
        message: "Theme created successfully",
        type: "success",
      });
    } catch (error) {
      console.error("Error adding theme:", error);
      alert("Failed to add theme. Please try again.");
    }
  };

  const handleAddPhoto = async (
    themeId: string,
    photoUrl: string,
    alt: string
  ) => {
    if (user?.role !== "admin") return;

    try {
      const newPhoto = await firebaseService.addPhoto({
        url: photoUrl,
        alt,
        themeId,
        createdAt: new Date(),
      });

      const updatedThemes = themes.map((theme) =>
        theme.id === themeId
          ? { ...theme, photos: [...theme.photos, newPhoto] }
          : theme
      );
      setThemes(updatedThemes);
      setNotification({ message: "Photo added successfully", type: "success" });
    } catch (error) {
      console.error("Error adding photo:", error);
      alert("Failed to add photo. Please try again.");
    }
  };

  const handleDeleteTheme = async (themeId: string) => {
    if (user?.role !== "admin") return;

    // Show confirmation dialog
    const confirmed = window.confirm(
      "Are you sure you want to delete this theme? This action cannot be undone."
    );
    if (confirmed) {
      try {
        await firebaseService.deleteTheme(themeId);
        // Update local state to remove the theme
        setThemes((prev) => prev.filter((t) => t.id !== themeId));
        setNotification({
          message: "Theme deleted successfully",
          type: "success",
        });
      } catch (error) {
        console.error("Error deleting theme:", error);
        alert("Failed to delete theme. Please try again.");
      }
    }
  };

  const handleDeletePhoto = async (themeId: string, photoId: string) => {
    if (user?.role !== "admin") return;

    try {
      await firebaseService.deletePhoto(photoId);
      // Update local state: remove photo from the theme
      setThemes((prev) =>
        prev.map((theme) =>
          theme.id === themeId
            ? {
                ...theme,
                photos: theme.photos.filter((p) => p.id !== photoId),
              }
            : theme
        )
      );
      setNotification({
        message: "Photo deleted successfully",
        type: "success",
      });
    } catch (error) {
      console.error("Error deleting photo:", error);
      alert("Failed to delete photo. Please try again.");
    }
  };

  const handleThemeClick = (theme: Theme) => {
    setSelectedTheme(theme);
    setCurrentView("themes");
  };

  // Close menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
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
            isAdmin={user?.role === "admin"}
          />
        ) : (
          <>
            {/* Hero Section */}
            <section ref={homeRef}>
              <HeroSection />
            </section>

            {/* Themes Section */}
            <section
              ref={themesRef}
              className="py-8 sm:py-12 md:py-16 bg-gray-50"
            >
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
                {user?.role === "admin" && (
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
                {isLoading ? (
                  <LoadingSpinner size="lg" message="Loading themes..." />
                ) : error ? (
                  <div className="text-center py-12">
                    <div className="text-red-600 mb-4">
                      <svg
                        className="w-12 h-12 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      Error Loading Themes
                    </h3>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                      onClick={loadThemes}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                    >
                      Try Again
                    </button>
                  </div>
                ) : themes.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <svg
                        className="w-8 h-8 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No Themes Available
                    </h3>
                    <p className="text-gray-600">
                      No photography themes have been added yet.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                    {themes.map((theme) => (
                      <ThemeCard
                        key={theme.id}
                        theme={theme}
                        onClick={() => handleThemeClick(theme)}
                        onDelete={handleDeleteTheme}
                        isAdmin={user?.role === "admin"}
                      />
                    ))}
                  </div>
                )}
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
          setLoginError("");
        }}
        onLogin={handleLogin}
        error={loginError}
      />

      {/* Add Theme Modal */}
      {user?.role === "admin" && (
        <AddThemeModal
          isOpen={showAddThemeModal}
          onClose={() => setShowAddThemeModal(false)}
          onAdd={handleAddTheme}
        />
      )}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type as "success" | "error" | "info"}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}

export default App;
