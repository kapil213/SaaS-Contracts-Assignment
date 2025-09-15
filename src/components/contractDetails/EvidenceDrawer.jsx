export default function EvidenceDrawer({ evidence = [], onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative ml-auto w-full sm:w-[28rem] bg-white h-full shadow-xl overflow-y-auto">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">Contract Evidence</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 rounded-full p-1"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="p-4 space-y-4 bg-blue-50">
          {evidence.length === 0 && (
            <div className="text-sm text-gray-500">No evidence available.</div>
          )}

          {evidence.map((e, i) => (
            <div
              key={i}
              className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-md font-medium text-gray-800">{e.source}</h4>
                  <div className="text-sm text-gray-600 mt-1 line-clamp-3">
                    {e.snippet}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-gray-500">Relevance</div>
                  <div className="text-sm font-semibold text-gray-800">
                    {Math.round((e.relevance ?? 0) * 100)}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
