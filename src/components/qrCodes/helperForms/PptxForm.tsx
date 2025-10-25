import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import { baseUrl } from "../../../common/constant";

interface PptxFormProps {
  typeData: any;
  setTypeData: (data: any) => void;
}

const PptxForm: React.FC<PptxFormProps> = ({ typeData, setTypeData }) => {
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();

  const handleFileUpload = async (file: File) => {
    // ✅ Only allow .pptx or .ppt files
    if (
      !(
        file.type ===
          "application/vnd.openxmlformats-officedocument.presentationml.presentation" ||
        file.type === "application/vnd.ms-powerpoint" ||
        file.name.endsWith(".pptx") ||
        file.name.endsWith(".ppt")
      )
    ) {
      alert("Please upload a valid PPTX or PPT file");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${baseUrl}/upload/pptx`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setTypeData({ ...typeData, pptxUrl: res.data.url });
    } catch (err: any) {
      console.error("Upload failed:", err.response?.data || err.message);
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
    setTypeData({ ...typeData, pptxUrl: null });
  };

  return (
    <div className="my-4">
      {!typeData.pptxUrl ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => document.getElementById("pptx-upload")?.click()}
          className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-400 hover:border-blue-500 bg-white rounded-2xl transition cursor-pointer"
        >
          <input
            id="pptx-upload"
            type="file"
            accept=".pptx,.ppt"
            onChange={handleFileChange}
            className="hidden"
          />
          <p className="text-gray-600 text-sm">
            {loading ? "Uploading..." : "Click or drag PPTX file here"}
          </p>
          <p className="text-xs text-gray-400 mt-1">Only .pptx or .ppt allowed</p>
        </div>
      ) : (
        <div className="flex items-center justify-between border-1 p-4 rounded-lg mt-3">
          <div className="flex items-center gap-3">
            <img
              src="/pptx-icon.png" // You can replace this with a PPTX icon image
              alt="PPTX Icon"
              className="w-12 h-12 object-cover rounded"
            />
            <a
              href={typeData.pptxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline truncate max-w-[200px]"
            >
              {typeData.pptxUrl.split("/").pop()}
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

export default PptxForm;
