import Link from "next/link"

const shipments = [
  { id: "ENV001", gp: "Amadou Diallo", to: "Paris", status: "En transit", date: "12 juin", weight: 3 },
  { id: "ENV002", gp: "Fatou Sow", to: "New York", status: "Accepté", date: "18 juin", weight: 1.5 },
  { id: "ENV003", gp: "Omar Ba", to: "Londres", status: "Livré", date: "5 juin", weight: 2 },
]

export default function ClientDashboard() {
  return (
    <main className="flex justify-center items-center min-h-screen bg-[#0F172A] p-4">
      <div className="relative w-full max-w-[390px] h-[844px] bg-black rounded-[50px] p-[12px] shadow-2xl border-[4px] border-[#1E293B] overflow-hidden">
        <div className="relative w-full h-full bg-[#FAFAFA] rounded-[38px] overflow-hidden flex flex-col">

          <div className="absolute top-[14px] left-1/2 -translate-x-1/2 z-50">
            <div className="w-[110px] h-[30px] bg-black rounded-full" />
          </div>
          <div className="h-[44px] px-6 flex items-center text-xs font-bold text-black">
            <span>14:47</span>
          </div>

          <div className="h-[56px] px-4 bg-white border-b border-gray-100 flex items-center gap-3">
            <Link href="/" className="text-gray-400 text-xl">←</Link>
            <span className="text-base font-black text-[#0F172A]">Mes Envois</span>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#FF4B3E] rounded-2xl p-4 text-white">
                <div className="text-2xl mb-1">📦</div>
                <div className="text-xl font-black">3</div>
                <div className="text-xs text-white/80">Envois actifs</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-gray-100">
                <div className="text-2xl mb-1">✈️</div>
                <div className="text-xl font-black text-[#0F172A]">1</div>
                <div className="text-xs text-gray-400">En transit</div>
              </div>
            </div>

            <Link href="/search" className="w-full h-11 bg-[#FF4B3E] text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 mb-4">
              + Nouvel envoi
            </Link>

            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Historique</p>
            <div className="space-y-2">
              {shipments.map((s) => (
                <div key={s.id} className="bg-white rounded-2xl p-4 border border-gray-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-[#0F172A]">→ {s.to}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      s.status === "Livré" ? "bg-green-100 text-green-700" :
                      s.status === "En transit" ? "bg-blue-100 text-blue-700" :
                      "bg-yellow-100 text-yellow-700"
                    }`}>{s.status}</span>
                  </div>
                  <div className="text-[10px] text-gray-400">GP: {s.gp} · {s.weight} kg · {s.date}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-[68px] pb-3 bg-white border-t border-gray-100 flex justify-around items-center">
            {[
              { href: "/", label: "Accueil" },
              { href: "/search", label: "Recherche" },
              { href: "/client/dashboard", label: "Mes Envois", active: true },
              { href: "/gp/dashboard", label: "Espace GP" },
            ].map(({ href, label, active }) => (
              <Link key={href} href={href} className={`flex flex-col items-center gap-1 text-[10px] font-semibold flex-1 ${active ? "text-[#FF4B3E]" : "text-gray-400"}`}>
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <div className="absolute bottom-[5px] left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-black rounded-full" />
        </div>
      </div>
    </main>
  )
}
