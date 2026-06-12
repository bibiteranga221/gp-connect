import Link from "next/link"

const GPS = [
  { id: "gp_1", name: "Amadou Diallo", from: "Dakar", to: "Paris", date: "15 juin", kg: 8, price: 6500, rating: 4.9, trips: 87 },
  { id: "gp_2", name: "Fatou Sow", from: "Dakar", to: "New York", date: "18 juin", kg: 5, price: 8000, rating: 4.8, trips: 53 },
  { id: "gp_3", name: "Omar Ba", from: "Dakar", to: "Londres", date: "20 juin", kg: 12, price: 5500, rating: 4.7, trips: 34 },
]

export default function SearchPage() {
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
            <span className="text-base font-black text-[#0F172A]">Liste des GP</span>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            <p className="text-xs text-gray-400 font-medium">{GPS.length} GP disponibles</p>
            {GPS.map((gp) => (
              <div key={gp.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-sm font-black text-[#FF4B3E]">
                      {gp.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0F172A]">{gp.name} ✅</div>
                      <div className="text-[10px] text-gray-400">{gp.trips} livraisons</div>
                    </div>
                  </div>
                  <div className="bg-red-50 px-2 py-1 rounded-lg text-[10px] font-bold text-[#FF4B3E]">
                    ⭐ {gp.rating}
                  </div>
                </div>
                <div className="text-xs text-gray-400 mb-3">
                  📍 {gp.from} → {gp.to} · {gp.date}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">📦 {gp.kg} kg dispo</span>
                  <span className="text-sm font-black text-[#FF4B3E]">{gp.price.toLocaleString()} F/kg</span>
                </div>
                <Link href="/" className="mt-3 w-full h-9 bg-[#FF4B3E] text-white font-bold rounded-xl flex items-center justify-center text-xs">
                  Contacter
                </Link>
              </div>
            ))}
          </div>

          <div className="h-[68px] pb-3 bg-white border-t border-gray-100 flex justify-around items-center">
            {[
              { href: "/", label: "Accueil" },
              { href: "/search", label: "Recherche", active: true },
              { href: "/client/dashboard", label: "Mes Envois" },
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
