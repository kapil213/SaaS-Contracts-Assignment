
import { useContext, useState } from "react";
import { UploadContext } from "../contexts/UploadContext";
import { useNavigate } from "react-router-dom";

export default function UploadModal({ onClose }) {
  const { addFiles } = useContext(UploadContext);
  const [tempFiles, setTempFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleFiles = (fileList) => {
    setErrorMsg(""); 
    const newFiles = Array.from(fileList).map((file) => ({
      file,
      name: file.name,
      status: "Uploading",
    }));
    setTempFiles((prev) => [...prev, ...newFiles]);

    newFiles.forEach((f, idx) => {
      setTimeout(() => {
        setTempFiles((prev) =>
          prev.map((item) =>
            item.file === f.file
              ? { ...item, status: Math.random() > 0.1 ? "Success" : "Error" }
              : item
          )
        );
      }, 1500 + idx * 500);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDone = () => {
    const successFiles = tempFiles.filter((f) => f.status === "Success");
    if (successFiles.length === 0) {
      setErrorMsg("Please upload at least one successful file before completing.");
      return;
    }
    addFiles(successFiles.map((f) => f.file));
    onClose();
    navigate("/uploads");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Upload Files</h2>
          <button
            onClick={() => onClose()}
            className="text-gray-500 hover:text-gray-700"
          >
            ✖
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-2 rounded bg-red-100 text-red-700 font-medium text-sm">
            {errorMsg}
          </div>
        )}

        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            isDragging ? "border-indigo-500 bg-indigo-50" : "border-gray-300"
          }`}
          onClick={() => document.getElementById("fileInput").click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
          onDrop={handleDrop}
        >
          Drag & drop files or <span className="text-indigo-600">browse</span>
          <input
            id="fileInput"
            type="file"
            multiple
            hidden
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        <div className="mt-4 space-y-2 max-h-48 overflow-y-auto">
          {tempFiles.map((f, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center border p-2 rounded hover:bg-gray-50 transition"
            >
              <span className="text-sm">{f.name}</span>
              <span
                className={`flex items-center text-xs px-2 py-1 rounded ${
                  f.status === "Uploading"
                    ? "bg-yellow-100 text-yellow-700"
                    : f.status === "Success"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {f.status}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-end space-x-2">
          <button
            onClick={() => onClose()}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleDone}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}



