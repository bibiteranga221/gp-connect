import Link from "next/link"

export default function HomePage() {
  return (
    <main className="flex justify-center items-center min-h-screen bg-[#0F172A] p-4">
      <div className="relative w-full max-w-[390px] h-[844px] bg-black rounded-[50px] p-[12px] shadow-2xl border-[4px] border-[#1E293B] overflow-hidden">
        <div className="relative w-full h-full bg-[#FAFAFA] rounded-[38px] overflow-hidden flex flex-col">

          {/* Dynamic Island */}
          <div className="absolute top-[14px] left-1/2 -translate-x-1/2 z-50">
            <div className="w-[110px] h-[30px] bg-black rounded-full flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#FF4B3E] animate-pulse" />
            </div>
          </div>

          {/* Status bar */}
          <div className="h-[44px] px-6 flex justify-between items-center text-xs font-bold text-black">
            <span>14:47</span>
            <span>●●●</span>
          </div>

          {/* Header */}
          <div className="h-[56px] px-4 bg-white border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#FF4B3E] rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-black">GP</span>
              </div>
              <span className="text-base font-black text-[#0F172A]">GP Connect</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-600">LIVE</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">

            {/* Hero */}
            <div className="bg-white px-5 pt-6 pb-5 border-b border-gray-100">
              <div className="inline-flex items-center gap-1.5 bg-red-50 text-[#FF4B3E] text-[10px] font-bold px-3 py-1 rounded-full mb-3">
                <span className="w-1.5 h-1.5 bg-[#FF4B3E] rounded-full" />
                GP Connect
              </div>
              <h2 className="text-2xl font-black text-[#0F172A] leading-tight mb-1">
                Envoyez vos colis<br />par avion facilement
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Trouvez rapidement un GP fiable pour vos expéditions internationales.
              </p>

              <div className="space-y-2 mb-3">
                <select className="w-full h-11 px-4 border border-gray-200 rounded-xl text-sm bg-white text-[#0F172A]">
                  <option value="">Pays de départ</option>
                  <option>Sénégal</option>
                  <option>France</option>
                  <option>USA</option>
                </select>
                <select className="w-full h-11 px-4 border border-gray-200 rounded-xl text-sm bg-white text-[#0F172A]">
                  <option value="">Pays de destination</option>
                  <option>France</option>
                  <option>USA</option>
                  <option>Sénégal</option>
                </select>
                <select className="w-full h-11 px-4 border border-gray-200 rounded-xl text-sm bg-white text-[#0F172A]">
                  <option value="">Type de colis</option>
                  <option>Documents</option>
                  <option>Vêtements</option>
                  <option>Électronique</option>
                </select>
              </div>

              <Link href="/search" className="w-full h-12 bg-[#FF4B3E] text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm">
                🔍 Trouver un GP
              </Link>
            </div>

            {/* Mode selector */}
            <div className="px-5 py-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Je suis...</p>
              <div className="grid grid-cols-2 gap-3">
                <Link href="/search" className="bg-white border-2 border-[#FF4B3E] rounded-2xl p-4 flex flex-col items-center gap-2 text-center">
                  <span className="text-2xl">📦</span>
                  <span className="text-sm font-bold text-[#0F172A]">Client</span>
                  <span className="text-[10px] text-gray-500">J&apos;envoie un colis</span>
                </Link>
                <Link href="/gp/dashboard" className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center gap-2 text-center">
                  <span className="text-2xl">✈️</span>
                  <span className="text-sm font-bold text-[#0F172A]">GP Pro</span>
                  <span className="text-[10px] text-gray-500">Je transporte des colis</span>
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="px-5 pb-4 grid grid-cols-3 gap-2">
              {[
                { emoji: "🛡️", value: "100%", label: "GP Vérifiés" },
                { emoji: "⭐", value: "4.9/5", label: "Satisfaction" },
                { emoji: "📦", value: "2K+", label: "Colis livrés" },
              ].map(({ emoji, value, label }) => (
                <div key={label} className="bg-white rounded-2xl p-3 text-center border border-gray-100">
                  <div className="text-lg mb-1">{emoji}</div>
                  <div className="text-sm font-black text-[#0F172A]">{value}</div>
                  <div className="text-[9px] text-gray-400">{label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Bottom nav */}
          <div className="h-[68px] pb-3 bg-white border-t border-gray-100 flex justify-around items-center">
            {[
              { href: "/", label: "Accueil", active: true },
              { href: "/search", label: "Recherche", active: false },
              { href: "/client/dashboard", label: "Mes Envois", active: false },
              { href: "/gp/dashboard", label: "Espace GP", active: false },
            ].map(({ href, label, active }) => (
              <Link key={href} href={href} className={`flex flex-col items-center gap-1 text-[10px] font-semibold flex-1 ${active ? "text-[#FF4B3E]" : "text-gray-400"}`}>
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-[5px] left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-black rounded-full" />
        </div>
      </div>
    </main>
  )
}
