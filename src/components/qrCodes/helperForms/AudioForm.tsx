import { useState } from "react";
import axios from "axios";
import { baseUrl } from "../../../common/constant";
import { useAuth } from "../../../context/AuthContext";

interface AudioFormProps {
  typeData: any;
  setTypeData: (data: any) => void;
}

const AudioForm: React.FC<AudioFormProps> = ({ typeData, setTypeData }) => {
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();

  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith("audio/")) {
      alert("Please upload an audio file (MP3, WAV, etc.)");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${baseUrl}/upload/audio`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setTypeData({ ...typeData, audioUrl: res.data.url });
    } catch (err: any) {
      console.error("Audio upload failed:", err.response?.data || err.message);
      alert("Upload failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const cancelUpload = () => {
    setTypeData({ ...typeData, audioUrl: null });
  };

  return (
    <div className="my-4">
      {!typeData.audioUrl ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => document.getElementById("audio-upload")?.click()}
          className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-400 hover:border-blue-500 bg-white rounded-2xl transition cursor-pointer"
        >
          <input
            id="audio-upload"
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <p className="text-gray-600 text-sm">
            {loading ? "Uploading..." : "Click or drag an audio file here"}
          </p>
          <p className="text-xs text-gray-400 mt-1">Only MP3, WAV, etc. allowed</p>
        </div>
      ) : (
        <div className="flex items-center justify-between border p-4 rounded-lg mt-3">
          <div className="flex flex-col gap-2">
            <audio controls src={typeData.audioUrl} className="w-64" />
            <a
              href={typeData.audioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline truncate max-w-[250px]"
            >
              {typeData.audioUrl.split("/").pop()}
            </a>
          </div>

          <button
            onClick={cancelUpload}
            className="px-3 py-1 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default AudioForm;
