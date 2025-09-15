
import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Pagination from "./Pagination";

const statuses = ["All", "Active", "Expired", "Renewal Due"];
const risks = ["All", "Low", "Medium", "High"];

export default function ContractTable() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [risk, setRisk] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 10;

  useEffect(() => {
    setLoading(true);
    axios
      .get("/contracts.json")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    return data.filter((c) => {
      if (status !== "All" && c.status !== status) return false;
      if (risk !== "All" && c.risk !== risk) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.parties.toLowerCase().includes(q)
      );
    });
  }, [data, search, status, risk]);

  const total = filtered.length;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  if (loading)
    return (
      <div className="p-6 bg-white rounded-xl shadow-md text-center text-gray-600">
        Loading contracts...
      </div>
    );
  if (error)
    return (
      <div className="p-6 bg-white rounded-xl shadow-md text-center text-red-600">
        Error: {error}
      </div>
    );
  if (!data.length)
    return (
      <div className="p-6 bg-white rounded-xl shadow-md text-center text-gray-600">
        No contracts yet
      </div>
    );

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="🔍 Search contracts..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            value={risk}
            onChange={(e) => {
              setRisk(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            {risks.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="text-sm font-medium text-gray-500">{total} results</div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-xs uppercase text-gray-500 border-b">
              <th className="py-3 px-4 ">Contract Name</th>
              <th className="px-4">Parties</th>
              <th className="px-4">Expiry</th>
              <th className="px-4">Status</th>
              <th className="px-4">Risk</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((c) => (
              <tr
                key={c.id}
                className="hover:bg-gray-50 transition-colors border-b"
              >
                <td className="py-3 px-4 font-medium">
                  <Link
                    to={`/contracts/${c.id}`}
                    className="text-indigo-600 hover:underline text-sm"
                  >
                    {c.name}
                  </Link>
                </td>
                <td className="px-4 text-sm">{c.parties}</td>
                <td className="px-4 text-sm text-red-600 font-medium">{c.expiry}</td>
                <td className="px-4 text-sm">
                  <span
                    className={`inline-block text-xs px-2 py-1 rounded-full ${
                      c.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : c.status === "Expired"
                        ? "bg-red-100 text-red-700"
                        : c.status === "Renewal Due"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="px-4">
                  <span
                    className={`inline-block text-xs px-2 py-1 rounded-full ${
                      c.risk === "High"
                        ? "bg-red-100 text-red-700"
                        : c.risk === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {c.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 flex justify-center">
        <Pagination
          page={page}
          perPage={perPage}
          total={total}
          onChange={(p) => setPage(p)}
        />
      </div>
    </div>
  );
}

