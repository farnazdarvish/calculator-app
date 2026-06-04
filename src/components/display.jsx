export default function Display({ value }) {
    return (
        <div className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-2xl p-4 mb-4">
            <div className="text-right text-xs text-gray-400">
              
            </div>
            <div className="text-right text-3xl text-cyan-300 font-bold">
              {value || "0"}
            </div>
        </div>
    );
}