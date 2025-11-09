import React, { useState } from "react";
import { Theme, Photo } from "../types";
import {
  ArrowLeft,
  Plus,
  X,
  Image as ImageIcon,
  Trash2,
  Eye,
} from "lucide-react";

interface ThemeGalleryProps {
  theme: Theme;
  onBack: () => void;
  onAddPhoto: (themeId: string, photoUrl: string, alt: string) => void;
  onDeletePhoto: (themeId: string, photoId: string) => void;
  isAdmin: boolean;
}

const ThemeGallery: React.FC<ThemeGalleryProps> = ({
  theme,
  onBack,
  onAddPhoto,
  onDeletePhoto,
  isAdmin,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadMethod, setUploadMethod] = useState<"url" | "file">("url");
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setFilePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

  const handleAddPhoto = () => {
    (async () => {
      if (uploadMethod === "url" && newPhotoUrl.trim()) {
        setIsUploading(true);
        try {
          // validate URL by loading image
          await new Promise<void>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () =>
              reject(
                new Error(
                  "Failed to load image from URL. Use a direct image link or upload the file."
                )
              );
            img.src = newPhotoUrl.trim();
          });

          await onAddPhoto(theme.id, newPhotoUrl.trim(), "Uploaded photo");
          setNewPhotoUrl("");
          setShowAddModal(false);
        } catch (err: unknown) {
          console.error("Add photo (url) failed:", err);
          const msg =
            err && typeof err === "object" && "message" in err
              ? (err as { message?: string }).message
              : "Failed to add photo.";
          window.alert(msg || "Failed to add photo.");
        } finally {
          setIsUploading(false);
        }
      } else if (uploadMethod === "file" && selectedFile) {
        if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
          window.alert("Selected image is too large. Max size is 2 MB.");
          return;
        }
        setIsUploading(true);
        const reader = new FileReader();
        reader.onload = async (e) => {
          try {
            const dataUrl = e.target?.result as string;
            await onAddPhoto(theme.id, dataUrl, "Uploaded photo");
            setSelectedFile(null);
            setFilePreview(null);
            setShowAddModal(false);
          } catch (err) {
            console.error("Add photo (file) failed:", err);
            window.alert("Failed to add photo. Please try again.");
          } finally {
            setIsUploading(false);
          }
        };
        reader.readAsDataURL(selectedFile);
      }
    })();
  };

  const resetForm = () => {
    setNewPhotoUrl("");
    setSelectedFile(null);
    setFilePreview(null);
    setUploadMethod("url");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Theme Header with proper spacing from main header */}
      <div className="bg-white border-b border-gray-200 mt-14 sm:mt-16 md:mt-18 lg:mt-20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors duration-200 touch-manipulation"
              >
                <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600" />
              </button>
              <div>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 line-clamp-1">
                  {theme.name}
                </h1>
                <p className="text-gray-500 mt-1 text-sm sm:text-base">
                  {theme.photos.length}{" "}
                  {theme.photos.length === 1 ? "photo" : "photos"}
                </p>
              </div>
            </div>
            {isAdmin && (
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center space-x-1 sm:space-x-2 bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors duration-200 touch-manipulation text-sm sm:text-base"
              >
                <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="hidden sm:inline">Add Photo</span>
                <span className="sm:hidden">Add</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Gallery Grid */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
        {theme.photos.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="h-8 w-8 text-gray-400" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {theme.photos.map((photo) => (
              <div
                key={photo.id}
                className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden touch-manipulation transform hover:scale-105 active:scale-95"
                onClick={() => setSelectedPhoto(photo)}
              >
                {/* Photo Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Delete Button - Only for Admin */}
                  {isAdmin && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const confirmed = window.confirm(
                          "Are you sure you want to delete this photo? This action cannot be undone."
                        );
                        if (confirmed) {
                          onDeletePhoto(theme.id, photo.id);
                        }
                      }}
                      className="absolute top-3 right-3 bg-red-500/90 hover:bg-red-600 text-white p-2 sm:p-2.5 rounded-lg transition-all duration-200 opacity-90 hover:opacity-100 touch-manipulation shadow-lg"
                      title="Delete photo"
                    >
                      <Trash2 className="h-4 w-4 sm:h-4 sm:w-4" />
                    </button>
                  )}

                  {/* View Icon - visible on all devices */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 sm:p-3.5 md:p-4 shadow-lg w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center">
                      <Eye className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-gray-800" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="relative w-full h-full flex items-center justify-center">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white hover:text-gray-300 active:text-gray-400 transition-colors duration-200 z-10 p-2 touch-manipulation"
            >
              <X className="h-6 w-6 sm:h-8 sm:w-8" />
            </button>
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.alt}
              className="max-w-[96vw] max-h-[80vh] sm:max-w-[94vw] sm:max-h-[86vh] md:max-w-[92vw] md:max-h-[88vh] lg:max-w-[80vw] lg:max-h-[88vh] xl:max-w-[70vw] xl:max-h-[88vh] rounded-lg shadow-2xl object-contain"
            />
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                Add New Photo
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
                className="text-gray-400 hover:text-gray-600 active:text-gray-700 transition-colors duration-200 p-1 touch-manipulation"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Upload Method Selection */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-3">
                  Choose Upload Method
                </label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setUploadMethod("url")}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      uploadMethod === "url"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    From URL
                  </button>
                  <button
                    onClick={() => setUploadMethod("file")}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      uploadMethod === "file"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Upload File
                  </button>
                </div>
              </div>

              {/* URL Input */}
              {uploadMethod === "url" && (
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Photo URL
                  </label>
                  <input
                    type="url"
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base"
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>
              )}

              {/* File Upload */}
              {uploadMethod === "file" && (
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    Select Image File
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />

                  {/* File Preview */}
                  {filePreview && (
                    <div className="mt-3">
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                        Preview
                      </label>
                      <img
                        src={filePreview}
                        alt="Preview"
                        className="w-full h-32 object-cover rounded-lg border border-gray-200"
                      />
                    </div>
                  )}
                </div>
              )}

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    resetForm();
                  }}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-colors duration-200 text-sm sm:text-base touch-manipulation"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPhoto}
                  disabled={
                    isUploading ||
                    (uploadMethod === "url" && !newPhotoUrl.trim()) ||
                    (uploadMethod === "file" && !selectedFile)
                  }
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 text-sm sm:text-base touch-manipulation"
                >
                  {isUploading ? "Uploading..." : "Add Photo"}
                </button>
              </div>
            </div>
          </div>
          {isUploading && (
            <div className="fixed inset-0 flex items-center justify-center z-50">
              <div className="bg-black/40 absolute inset-0" />
              <div className="bg-white rounded-lg p-4 shadow-lg z-10 flex items-center space-x-3">
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                <div>Uploading...</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ThemeGallery;
