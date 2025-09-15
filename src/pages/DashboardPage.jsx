import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import ContractTable from "../components/ContractTable";
import UploadModal from "../components/UploadModal";

export default function DashboardPage() {
  const [showUpload, setShowUpload] = useState(false);

  const handleUploadClose = () => {
    setShowUpload(false);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar onUpload={() => setShowUpload(true)} />

        <main className="p-4 sm:p-6 space-y-6">
          <div className="mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Contracts
            </h2>
            <p className="text-sm text-gray-500">
              Manage and review your contracts
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 shadow rounded-lg border flex items-center justify-between">
              <div>
                <div className="text-xl font-bold text-green-600">4</div>
                <p className="text-sm font-medium text-black">
                  Active Contracts
                </p>
              </div>
              <span className="text-green-500">✔</span>
            </div>

            <div className="p-4 bg-blue-50 shadow rounded-lg border flex items-center justify-between">
              <div>
                <div className="text-xl font-bold text-yellow-600">1</div>
                <p className="text-sm font-medium text-black">Expiring Soon</p>
              </div>
              <span className="text-yellow-500">⏰</span>
            </div>

            <div className="p-4 bg-blue-50 shadow rounded-lg border flex items-center justify-between">
              <div>
                <div className="text-xl font-bold text-red-600">2</div>
                <p className="text-sm text-black font-medium">High Risk</p>
              </div>
              <span className="text-red-500">⚠</span>
            </div>

            <div className="p-4 bg-blue-50 shadow rounded-lg border flex items-center justify-between">
              <div>
                <div className="text-xl font-bold text-gray-800">$680,000</div>
                <p className="text-sm font-medium text-gray-500">Total Value</p>
              </div>
              <span className="text-green-600">●</span>
            </div>
          </div>
          <div className="bg-white shadow rounded-lg border overflow-x-auto">
            <div className="p-4 border-b">
              <h3 className="font-semibold text-gray-800">Contracts</h3>
            </div>
            <div className="p-4 min-w-[500px]">
              <ContractTable />
            </div>
          </div>
        </main>
      </div>

      {showUpload && <UploadModal onClose={handleUploadClose} />}
    </div>
  );
}

