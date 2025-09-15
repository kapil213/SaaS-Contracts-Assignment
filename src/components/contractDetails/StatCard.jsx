export default function StatCard({ icon, label, value }) {
  return (
    <div className="bg-blue-50 rounded-xl shadow-sm border p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 text-gray-700">
          {icon}
        </div>
        <div>
          <div className="text-sm text-gray-500">{label}</div>
          <div className="text-xs font-semibold text-gray-800">{value}</div>
        </div>
      </div>
    </div>
  );
}

