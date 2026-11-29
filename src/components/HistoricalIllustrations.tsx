import React from "react";
import { Volume2, VolumeX, Loader2, X, ZoomIn, ZoomOut } from "lucide-react";
import { ASSETS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";

export function MonasSvg({ className = "w-full h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-label="Ilustrasi Monumen Nasional">
      <rect width="240" height="160" rx="12" fill="#FFF7ED" />
      <circle cx="195" cy="34" r="18" fill="#FDE68A" />
      <path d="M0 132 Q60 124 120 132 T240 132 L240 160 L0 160 Z" fill="#D1FAE5" />
      <rect x="78" y="114" width="84" height="16" rx="2" fill="#E5E7EB" stroke="#9CA3AF" />
      <rect x="94" y="102" width="52" height="12" rx="1" fill="#F3F4F6" stroke="#9CA3AF" />
      <polygon points="113,102 127,102 123,36 117,36" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="111" y="32" width="18" height="6" rx="1" fill="#D97706" />
      <path d="M120 14 C124 22 125 28 120 32 C115 28 116 22 120 14 Z" fill="#F59E0B" />
      <rect x="26" y="122" width="32" height="12" rx="2" fill="#A7F3D0" />
      <rect x="182" y="122" width="34" height="12" rx="2" fill="#A7F3D0" />
    </svg>
  );
}

export function GbkSvg({ className = "w-full h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-label="Ilustrasi Gelora Bung Karno">
      <rect width="240" height="160" rx="12" fill="#EFF6FF" />
      <path d="M0 128 L240 128 L240 160 L0 160 Z" fill="#BBF7D0" />
      <ellipse cx="120" cy="112" rx="88" ry="24" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
      <ellipse cx="120" cy="108" rx="68" ry="15" fill="#16A34A" />
      <path d="M32 96 Q120 44 208 96" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <path d="M32 96 Q120 44 208 96" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="6 4" />
      <line x1="65" y1="74" x2="65" y2="98" stroke="#94A3B8" strokeWidth="2" />
      <line x1="120" y1="68" x2="120" y2="94" stroke="#94A3B8" strokeWidth="2" />
      <line x1="175" y1="74" x2="175" y2="98" stroke="#94A3B8" strokeWidth="2" />
      <rect x="108" y="34" width="24" height="14" rx="2" fill="#DC2626" />
      <rect x="108" y="41" width="24" height="7" fill="#FFFFFF" />
      <line x1="108" y1="32" x2="108" y2="68" stroke="#475569" strokeWidth="2" />
    </svg>
  );
}

export function KaaSvg({ className = "w-full h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-label="Ilustrasi Konferensi Asia Afrika">
      <rect width="240" height="160" rx="12" fill="#FEF2F2" />
      <rect x="34" y="54" width="172" height="78" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
      <polygon points="24,56 120,26 216,56" fill="#991B1B" />
      <rect x="52" y="70" width="16" height="62" fill="#E2E8F0" />
      <rect x="86" y="70" width="16" height="62" fill="#E2E8F0" />
      <rect x="138" y="70" width="16" height="62" fill="#E2E8F0" />
      <rect x="172" y="70" width="16" height="62" fill="#E2E8F0" />
      <rect x="108" y="88" width="24" height="44" rx="2" fill="#B91C1C" />
      <circle cx="52" cy="44" r="6" fill="#F59E0B" />
      <circle cx="120" cy="42" r="7" fill="#DC2626" />
      <circle cx="188" cy="44" r="6" fill="#059669" />
      <rect x="20" y="132" width="200" height="12" rx="2" fill="#94A3B8" />
    </svg>
  );
}

export function EkonomiTerpimpinSvg({ className = "w-full h-36" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-label="Ilustrasi Konsolidasi Ekonomi">
      <rect width="240" height="160" rx="12" fill="#FEFCE8" />
      <rect x="44" y="34" width="152" height="94" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
      <line x1="64" y1="60" x2="176" y2="60" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
      <line x1="64" y1="78" x2="148" y2="78" stroke="#E5E7EB" strokeWidth="4" strokeLinecap="round" />
      <line x1="64" y1="96" x2="162" y2="96" stroke="#E5E7EB" strokeWidth="4" strokeLinecap="round" />
      <circle cx="164" cy="100" r="18" fill="#B91C1C" />
      <path d="M156 100 L162 106 L174 93" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <rect x="64" y="42" width="44" height="10" rx="2" fill="#D97706" />
    </svg>
  );
}

export function OrdeBaruSceneSvg({ className = "w-full h-44" }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 180" className={className} aria-label="Ilustrasi Sawah, Irigasi, Sekolah, dan Puskesmas">
      <rect width="440" height="180" rx="12" fill="#ECFEFF" />
      {/* Mountains & Sun */}
      <circle cx="385" cy="40" r="22" fill="#FCD34D" />
      <path d="M0 112 L90 56 L175 112 L255 62 L345 112 L440 72 L440 180 L0 180 Z" fill="#86EFAC" />
      {/* Terraced Rice Fields */}
      <path d="M0 130 Q110 118 220 132 T440 130 L440 180 L0 180 Z" fill="#4ADE80" />
      <path d="M0 150 Q120 140 240 152 T440 148 L440 180 L0 180 Z" fill="#22C55E" />
      {/* Irrigation Canal */}
      <path d="M165 112 Q180 146 196 180 L224 180 Q204 146 184 112 Z" fill="#38BDF8" />
      {/* Sekolah / Puskesmas */}
      <rect x="34" y="96" width="82" height="40" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
      <polygon points="28,96 75,74 122,96" fill="#DC2626" />
      <rect x="66" y="114" width="18" height="22" fill="#94A3B8" />
      <rect x="44" y="106" width="14" height="12" fill="#BAE6FD" />
      <rect x="92" y="106" width="14" height="12" fill="#BAE6FD" />
      {/* Puskesmas */}
      <rect x="292" y="96" width="84" height="40" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
      <polygon points="286,96 334,74 382,96" fill="#059669" />
      <rect x="328" y="82" width="12" height="4" fill="#FFFFFF" />
      <rect x="332" y="78" width="4" height="12" fill="#FFFFFF" />
      <rect x="325" y="114" width="18" height="22" fill="#CBD5E1" />
    </svg>
  );
}

export function ReformasiSceneSvg({ className = "w-full h-44" }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 180" className={className} aria-label="Ilustrasi Infrastruktur Modern, Tol, dan SDM Indonesia">
      <rect width="440" height="180" rx="12" fill="#EFF6FF" />
      {/* Modern Skyline & IKN silhouette */}
      <rect x="36" y="64" width="28" height="72" rx="2" fill="#93C5FD" />
      <rect x="70" y="46" width="34" height="90" rx="2" fill="#60A5FA" />
      <rect x="110" y="74" width="26" height="62" rx="2" fill="#3B82F6" />
      {/* Airplane */}
      <path d="M292 40 L330 34 L344 24 L348 35 L364 36 L346 44 L310 46 Z" fill="#1D4ED8" />
      {/* Highway / Tol Trans-Jawa */}
      <rect x="0" y="132" width="440" height="48" fill="#334155" />
      <line x1="12" y1="156" x2="428" y2="156" stroke="#FBBF24" strokeWidth="3" strokeDasharray="18 14" />
      {/* KIP & KIS Cards */}
      <rect x="206" y="72" width="96" height="54" rx="6" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
      <rect x="216" y="82" width="34" height="8" rx="2" fill="#1D4ED8" />
      <rect x="216" y="96" width="68" height="6" rx="2" fill="#CBD5E1" />
      <rect x="216" y="108" width="52" height="6" rx="2" fill="#CBD5E1" />
      <rect x="316" y="72" width="96" height="54" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
      <rect x="326" y="82" width="34" height="8" rx="2" fill="#059669" />
      <rect x="326" y="96" width="68" height="6" rx="2" fill="#CBD5E1" />
      <rect x="326" y="108" width="52" height="6" rx="2" fill="#CBD5E1" />
    </svg>
  );
}

export function TrophyMedalSvg({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-label="Piala Penghargaan Penjelajah">
      <circle cx="60" cy="60" r="54" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
      <path d="M36 32 H84 V56 C84 72 73 82 60 82 C47 82 36 72 36 56 Z" fill="#F59E0B" />
      <path d="M36 38 H24 C24 54 30 60 36 60" fill="none" stroke="#D97706" strokeWidth="4" />
      <path d="M84 38 H96 C96 54 90 60 84 60" fill="none" stroke="#D97706" strokeWidth="4" />
      <rect x="54" y="82" width="12" height="14" fill="#D97706" />
      <rect x="40" y="95" width="40" height="9" rx="3" fill="#92400E" />
      <polygon points="60,42 64,51 74,52 67,58 69,68 60,63 51,68 53,58 46,52 56,51" fill="#FEF3C7" />
    </svg>
  );
}

interface NarrationBarProps {
  text: string;
  isPlaying: boolean;
  isLoading: boolean;
  isMuted: boolean;
  onPlay: () => void;
  onStop: () => void;
}

export function NarrationBar({
  text,
  isPlaying,
  isLoading,
  isMuted,
  onPlay,
  onStop,
}: NarrationBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-white border border-[#E5D9C3] px-4 py-3 shadow-sm">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            if (isPlaying) {
              onStop();
            } else {
              onPlay();
            }
          }}
          disabled={isMuted}
          aria-label={isPlaying ? "Hentikan narasi suara" : "Putar narasi suara"}
          className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#122B40] text-white px-3.5 py-2 text-xs font-semibold hover:bg-[#1C3F5E] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : isMuted ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
          <span>
            {isMuted
              ? "Suara Nonaktif"
              : isLoading
                ? "Memuat Suara..."
                : isPlaying
                  ? "Hentikan Narasi"
                  : "Dengarkan Narasi"}
          </span>
        </button>
        <p className="text-sm text-[#2A4158] leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

export function TimelineModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [zoomed, setZoomed] = React.useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Peta Timeline Sejarah Pembangunan Indonesia"
    >
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-[#FAF5E8] border border-[#D9CBB2] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#122B40] text-white">
          <div>
            <h2 className="text-base sm:text-lg font-bold">
              Timeline Sejarah Pembangunan Indonesia
            </h2>
            <p className="text-xs text-slate-300">
              Sumber: IPS SMP/MTs Kelas IX · Orde Lama, Orde Baru, dan Reformasi
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setZoomed((z) => !z);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 hover:bg-white/25 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              <span>{zoomed ? "Perkecil" : "Perbesar"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                onClose();
              }}
              aria-label="Tutup Timeline"
              className="rounded-lg bg-white/15 hover:bg-white/25 p-1.5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="overflow-auto p-4 bg-[#FAF5E8]">
          <img
            src={ASSETS.timelineMap}
            alt="Timeline Sejarah Pembangunan Indonesia dari Masa Orde Lama, Orde Baru, hingga Reformasi"
            referrerPolicy="no-referrer"
            className={`mx-auto rounded-xl border border-[#D9CBB2] transition-transform duration-200 ${
              zoomed ? "w-[140%] max-w-none" : "w-full max-w-4xl"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
