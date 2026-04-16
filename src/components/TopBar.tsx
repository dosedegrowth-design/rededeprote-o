import { PHONE_NUMBER, PHONE_LINK } from "@/lib/constants";

export default function TopBar() {
  return (
    <div className="hidden md:block bg-primary text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={PHONE_LINK} className="flex items-center gap-2 hover:text-secondary transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Ligue Agora: {PHONE_NUMBER}
          </a>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Seg-Sáb 8h-18h
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-secondary/20 text-secondary px-3 py-0.5 rounded-full text-xs font-semibold">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            Instalação em até 24h
          </span>
        </div>
      </div>
    </div>
  );
}
