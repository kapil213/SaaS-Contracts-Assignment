import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import StatCard from "../components/contractDetails/StatCard";
import ClauseCard from "../components/contractDetails/ClauseCard";
import EvidenceDrawer from "../components/contractDetails/EvidenceDrawer";

import { FileText, Clock, ShieldCheck, DollarSign } from "lucide-react";

export default function ContractDetailPage() {
  const { id } = useParams();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  useEffect(() => {
    setLoading(true);


    axios
      .get(`/contracts/${id}.json`)
      .then((res) => {
        setContract(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Contract not found");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!contract) return <div className="p-6">Contract not found</div>;


  const computeDaysUntilExpiry = (expiryDate) => {
    try {
      const now = new Date();
      const exp = new Date(expiryDate);
      const diff = Math.ceil((exp - now) / (1000 * 60 * 60 * 24));
      return diff;
    } catch {
      return null;
    }
  };

  const daysUntil = computeDaysUntilExpiry(contract.expiry);

  return (
    <div className="p-6 bg-white">

      <div className="flex items-start justify-between gap-6 ">
        <div className="max-w-2xl">

          <h1 className="text-xl font-bold text-gray-900">{contract.name}</h1>
          <p className="mt-1 text-sm text-gray-600">{contract.parties}</p>
        </div>

        <div className="flex items-center gap-3 mt-1">
          <button
            onClick={() => setEvidenceOpen(true)}
            className="px-3 py-2 bg-indigo-600 text-white border rounded-md shadow-sm hover:bg-indigo-700"
          >
            View Evidence
          </button>
        </div>
      </div>

     
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<FileText size={18} />} label="Status" value={contract.status} />
        <StatCard
          icon={<Clock size={18} />}
          label="Days Until Expiry"
          value={daysUntil !== null ? daysUntil : "—"}
        />
        <StatCard icon={<ShieldCheck size={18} />} label="Risk Level" value={contract.risk} />
        <StatCard
          icon={<DollarSign size={18} />}
          label="Contract Value"
          value={contract.value ? `$${contract.value}` : "—"}
        />
      </div>

      
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-blue-50 rounded-lg border p-6 shadow-md">
          <h3 className="text-lg font-semibold mb-4">Contract Details</h3>

          <div className="space-y-3 text-sm text-gray-700">
            <div className="mt-1 mb-1">
              <div className="text-xs text-gray-500">Parties</div>
              <div className="text-sm">{contract.parties}</div>
            </div>
            <hr></hr>
            <div className="mt-1 mb-1">
              <div className="text-xs text-gray-500">Start Date</div>
              <div className="text-sm">{contract.start}</div>
            </div>
             <hr></hr>

            <div className="mt-1 mb-1">
              <div className="text-xs text-gray-500">Expiry Date</div>
              <div className="text-sm">{contract.expiry}</div>
            </div>
            <hr></hr>

            <div className="mt-1 mb-1">
              <div className="text-xs text-gray-500">Status</div>
              <div className="text-sm">{contract.status}</div>
            </div>
            <hr></hr>

            <div>
              <div className="text-xs text-gray-500">Risk</div>
              <div className="text-sm">{contract.risk}</div>
            </div>
          </div>
        </div>

    
        <div className="bg-blue-50 rounded-lg border p-3 shadow-md">
          <h3 className="text-lg font-semibold mb-3">Key Clauses</h3>
          <div className="space-y-4">
            {contract.clauses && contract.clauses.length > 0 ? (
              contract.clauses.map((c) => <ClauseCard key={c.title} clause={c} />)
            ) : (
              <div className="text-sm text-gray-500">No clauses available.</div>
            )}
          </div>
        </div>
      </div>


      <div className="mt-6 bg-blue-50  rounded-lg border p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-3">AI Insights</h3>
        <div className="space-y-3">
          {contract.insights && contract.insights.length > 0 ? (
            contract.insights.map((ins, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-md border">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-gray-800">{ins.message}</div>
                  <div className="text-xs text-gray-600">{ins.risk}</div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-sm text-gray-500">No AI insights available.</div>
          )}
        </div>
      </div>

      {evidenceOpen && (
        <EvidenceDrawer evidence={contract.evidence ?? []} onClose={() => setEvidenceOpen(false)} />
      )}
    </div>
  );
}

