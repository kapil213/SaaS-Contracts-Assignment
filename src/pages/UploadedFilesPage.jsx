
import { useContext } from "react";
import { UploadContext } from "../contexts/UploadContext";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";

export default function UploadedFilesPage() {
  const { files } = useContext(UploadContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-gray-50">
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-4 sm:p-6 flex flex-col min-h-[calc(100vh-64px)]">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Uploaded Files
          </h2>
          <div className="flex-1">
            {files.length === 0 ? (
              <div className="text-gray-500 text-sm sm:text-base">
                No files uploaded yet.
              </div>
            ) : (
              <div className="space-y-3">
                {files.map((file, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between border rounded-lg bg-white p-3 sm:p-4 shadow-sm"
                  >
                    <span className="text-sm sm:text-base font-medium text-gray-700 break-all">
                      {file.name}
                    </span>

                    <span
                      className={`mt-2 sm:mt-0 text-xs sm:text-sm px-3 py-1 rounded-full font-medium text-center w-fit sm:w-auto ${
                        file.status === "Uploading"
                          ? "bg-yellow-100 text-yellow-700"
                          : file.status === "Success"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {file.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6">
            <button
              onClick={() => navigate("/")}
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors shadow"
            >
               Back to Dashboard
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
