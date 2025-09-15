import { useContext } from "react";
import { UploadContext } from "../contexts/UploadContext";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function UploadedFilesPage() {
  const { files } = useContext(UploadContext);

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6">
          <h2 className="text-xl font-semibold mb-4">Uploaded Files</h2>
          {files.length === 0 ? (
            <div className="text-gray-500">No files uploaded yet.</div>
          ) : (
            <div className="space-y-2">
              {files.map((file, idx) => (
                <div key={idx} className="flex justify-between border p-2 rounded">
                  <span>{file.name}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    file.status === "Uploading" ? "bg-yellow-100 text-yellow-700"
                    : file.status === "Success" ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                  }`}>
                    {file.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
