export default function ClauseCard({ clause }) {
  const percent = Math.round((clause.confidence ?? 0) * 100);

  return (
    <div className="bg-white rounded-lg border p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-md font-semibold text-gray-800">{clause.title}</h4>
          <p className="text-sm text-gray-600 mt-1">{clause.summary}</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-green-700 bg-green-100 px-2 py-1 rounded-full inline-block">
            {percent}% confidence
          </div>
        </div>
      </div>

      <div className="mt-3">
        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 bg-green-600 rounded-full"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
