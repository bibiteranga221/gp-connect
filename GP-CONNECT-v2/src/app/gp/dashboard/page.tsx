import Link from "next/link"

const orders = [
  { id: "CMD001", client: "Moussa Ndiaye", to: "Paris", kg: 3, status: "En transit", amount: 19500 },
  { id: "CMD002", client: "Aissatou Fall", to: "Paris", kg: 1.5, status: "Accepté", amount: 9750 },
  { id: "CMD003", client: "Ibrahima Sy", to: "Paris", kg: 2, status: "Livré", amount: 13000 },
]

export default function GpDashboard() {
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

          <div className="h-[56px] px-4 bg-white border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="text-gray-400 text-xl">←</Link>
              <span className="text-base font-black text-[#0F172A]">Dashboard GP</span>
            </div>
            <span className="text-xs font-bold text-[#FF4B3E]">✅ Vérifié</span>
          </div>

          <div className="flex-1 overflow-y-auto">

            <div className="bg-[#FF4B3E] px-5 py-4 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-lg font-black">A</div>
                <div>
                  <div className="font-black text-base">Amadou Diallo</div>
                  <div className="text-xs text-white/80">GP Pro · Dakar → Paris</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "42 250 F", label: "Ce mois" },
                  { value: "12", label: "Commandes" },
                  { value: "4.9 ⭐", label: "Note" },
                ].map(({ value, label }) => (
                  <div key={label} className="bg-white/20 rounded-xl p-2.5 text-center">
                    <div className="text-sm font-black">{value}</div>
                    <div className="text-[9px] text-white/70">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 py-3">
              <button className="w-full h-11 border-2 border-dashed border-[#FF4B3E] text-[#FF4B3E] rounded-xl text-sm font-bold">
                + Ajouter un voyage
              </button>
            </div>

            <div className="px-5 pb-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Commandes récentes</p>
              <div className="space-y-2">
                {orders.map((order) => (
                  <div key={order.id} className="bg-white rounded-2xl p-3.5 border border-gray-100">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-[#0F172A]">{order.client}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        order.status === "Livré" ? "bg-green-100 text-green-700" :
                        order.status === "En transit" ? "bg-blue-100 text-blue-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>{order.status}</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400">
                      <span>→ {order.to} · {order.kg} kg</span>
                      <span className="font-bold text-[#0F172A]">{order.amount.toLocaleString()} F</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="h-[68px] pb-3 bg-white border-t border-gray-100 flex justify-around items-center">
            {[
              { href: "/", label: "Accueil" },
              { href: "/search", label: "Recherche" },
              { href: "/client/dashboard", label: "Mes Envois" },
              { href: "/gp/dashboard", label: "Espace GP", active: true },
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
