import ImageUploadDropBox from "@/components/ui/customInput/ImageDropBox";
import React, { useState, useEffect } from "react";

interface ProfilePicUploadProps {
  initialProfilePic?: string | null;
  onBack: () => void;
  onSkip: () => void;
  onNext: (file: File | null) => void;
}

const ProfilePicUpload: React.FC<ProfilePicUploadProps> = ({
  initialProfilePic = null,
  onBack,
  onSkip,
  onNext,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedPreview, setSelectedPreview] = useState<string>(initialProfilePic || "");

  // Clean up object URL to avoid memory leaks
  useEffect(() => {
    return () => {
      if (selectedPreview) URL.revokeObjectURL(selectedPreview);
    };
  }, [selectedPreview]);

  const handleFileChange = (file: File | null) => {
    if (!file) return;

    // Revoke previous preview URL if exists
    if (selectedPreview) {
      URL.revokeObjectURL(selectedPreview);
    }

    setSelectedFile(file);
    setSelectedPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(selectedFile);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-6 max-w-md mx-auto">
      <label className="block mb-2 font-semibold text-gray-700 text-center">
        Upload Profile Picture (Optional)
      </label>

      <ImageUploadDropBox
        initialImage={selectedPreview}
        onChange={handleFileChange}
      />

      <div className="flex justify-between w-full max-w-xs">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          Back
        </button>

        <button
          type="button"
          onClick={onSkip}
          className="px-4 py-2 bg-yellow-400 rounded hover:bg-yellow-500 transition"
        >
          Skip
        </button>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Finish
        </button>
      </div>
    </form>
  );
};

export default ProfilePicUpload;
