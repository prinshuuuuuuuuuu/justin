import React, { useState } from "react";
import { X, Upload } from "lucide-react";

interface AddThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, coverPhoto: string) => Promise<void> | void;
}

const AddThemeModal: React.FC<AddThemeModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [themeName, setThemeName] = useState("");
  const [coverPhoto, setCoverPhoto] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadMethod, setUploadMethod] = useState<"url" | "file">("url");
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Max file size: 2 MB
  const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024;

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file.");
      setSelectedFile(null);
      setFilePreview(null);
      event.currentTarget.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMessage("Image is too large. Max size is 2 MB.");
      setSelectedFile(null);
      setFilePreview(null);
      event.currentTarget.value = "";
      return;
    }

    setErrorMessage(null);
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setFilePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!themeName.trim()) {
      setErrorMessage("Please enter a theme name.");
      return;
    }

    if (uploadMethod === "url" && !coverPhoto.trim()) {
      setErrorMessage("Please enter a cover photo URL.");
      return;
    }

    if (uploadMethod === "file" && !selectedFile) {
      setErrorMessage("Please select a cover photo file.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      if (uploadMethod === "url" && coverPhoto.trim()) {
        // Validate the URL by attempting to load the image in-memory.
        await new Promise<void>((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () =>
            reject(
              new Error(
                "Failed to load image from URL. This may be an invalid URL or a CORS-restricted resource. Try a direct image URL or upload the file instead."
              )
            );
          img.src = coverPhoto.trim();
        });

        await onAdd(themeName.trim(), coverPhoto.trim());
        resetForm();
        onClose();
      } else if (uploadMethod === "file" && selectedFile) {
        // Re-validate file size before processing in case file changed since selection
        if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
          setErrorMessage("Image is too large. Max size is 2 MB.");
          return;
        }

        try {
          // Read file as Data URL and wait for completion so loader remains visible
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
              const result = e.target?.result;
              if (typeof result === "string") resolve(result);
              else reject(new Error("Failed to read file"));
            };
            reader.onerror = () => reject(new Error("Failed to read file"));
            reader.readAsDataURL(selectedFile);
          });

          await onAdd(themeName.trim(), dataUrl);
          resetForm();
          onClose();
        } catch (err: unknown) {
          console.error("Error adding theme (file):", err);
          const msg =
            err && typeof err === "object" && "message" in err
              ? (err as { message?: string }).message
              : "Failed to add theme. Please try again.";
          setErrorMessage(msg || "Failed to add theme. Please try again.");
        }
      }
    } catch (error: unknown) {
      console.error("Error adding theme:", error);
      const msg =
        error && typeof error === "object" && "message" in error
          ? (error as { message?: string }).message
          : "Failed to add theme. Please try again.";
      setErrorMessage(msg || "Failed to add theme. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setThemeName("");
    setCoverPhoto("");
    setSelectedFile(null);
    setFilePreview(null);
    setUploadMethod("url");
    setErrorMessage(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-4 sm:p-6 transform transition-all duration-300 scale-100 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900">
            Create New Theme
          </h3>
          <button
            onClick={() => {
              onClose();
              resetForm();
            }}
            className="text-gray-400 hover:text-gray-600 active:text-gray-700 transition-colors duration-200 p-1 touch-manipulation"
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Theme Name
            </label>
            <input
              type="text"
              value={themeName}
              onChange={(e) => setThemeName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm sm:text-base"
              placeholder="e.g., Portrait Photography"
              maxLength={50}
            />
          </div>

          {/* Upload Method Selection */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-3">
              Choose Cover Photo Upload Method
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
                Cover Photo URL
              </label>
              <input
                type="url"
                value={coverPhoto}
                onChange={(e) => setCoverPhoto(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm sm:text-base"
                placeholder="https://example.com/cover.jpg"
              />
            </div>
          )}

          {/* File Upload */}
          {uploadMethod === "file" && (
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Select Cover Image File
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm sm:text-base file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="mt-2 text-xs text-gray-500">
                Max size: 2 MB. JPG/PNG recommended.
              </p>
              {errorMessage && (
                <p className="mt-2 text-xs text-red-600">{errorMessage}</p>
              )}
            </div>
          )}

          {/* Preview */}
          {(coverPhoto || filePreview) && (
            <div className="mt-4">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Cover Photo Preview
              </label>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={filePreview || coverPhoto}
                  alt="Cover preview"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <button
              onClick={() => {
                onClose();
                resetForm();
              }}
              disabled={isLoading}
              className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-colors duration-200 text-sm sm:text-base touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={
                !themeName.trim() ||
                (uploadMethod === "url" && !coverPhoto.trim()) ||
                (uploadMethod === "file" &&
                  (!selectedFile || !!errorMessage)) ||
                isLoading
              }
              className={`flex-1 px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 text-sm sm:text-base touch-manipulation ${
                isLoading
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <Upload className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Create Theme</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddThemeModal;
