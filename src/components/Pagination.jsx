
export default function Pagination({ page, perPage, total, onChange }){
  const pages = Math.max(1, Math.ceil(total / perPage));
  if(pages===1) return null;
  const arr = Array.from({length: pages}, (_,i)=>i+1);
  return (
    <div className="flex gap-2">
      {arr.map(p => (
        <button key={p} onClick={()=>onChange(p)}
          className={`px-3 py-1 rounded ${p===page?'bg-indigo-600 text-white':'bg-gray-100'}`}>
          {p}
        </button>
      ))}
    </div>
  );
}
