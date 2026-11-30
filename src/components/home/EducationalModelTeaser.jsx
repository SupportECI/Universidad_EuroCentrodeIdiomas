import { useState, useRef } from "react";
import { Play, CheckCircle2, ArrowRight, Video, Sparkles, Maximize2 } from "lucide-react";

export default function EducationalModelTeaser({ onNavigate, onOpenVideo }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const points = [
    { text: "Docentes: profesores especializados en cada idioma y área.", tag: "Claustro" },
    { text: "Práctica real de traducción e interpretación.", tag: "Práctica" },
    { text: "Acompañamiento: seguimiento cercano durante toda tu carrera.", tag: "Atención" },
  ];

  return (
    <section className="w-full py-20 lg:py-24 px-4 sm:px-8 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Columna Izquierda: Reproductor de Video con Double Bezel */}
          <div className="lg:col-span-6 relative">
            <div className="p-2 sm:p-2.5 rounded-[2.5rem] bg-gradient-to-br from-slate-200/80 to-slate-100 border border-slate-200/80 shadow-2xl">
              <div
                onClick={togglePlay}
                className="relative rounded-[calc(2.5rem-0.625rem)] overflow-hidden aspect-video bg-euro-dark group cursor-pointer border border-white/20 shadow-inner"
              >
                <video
                  ref={videoRef}
                  src="/videos/institucional_universidad_euro.mp4"
                  poster="/videos/poster.jpg"
                  preload="metadata"
                  playsInline
                  controls={isPlaying}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-full object-cover"
                />

                {/* Overlay inicial / cuando esté pausado */}
                {!isPlaying && (
                  <>
                    <div className="absolute inset-0 bg-euro-dark/30 group-hover:bg-euro-dark/15 transition-colors" />

                    {/* Botón Play Frosted Glass con Ripple */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="relative">
                        <div className="absolute -inset-3 rounded-full bg-euro-gold/30 animate-pulse" />
                        <div className="w-18 h-18 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300 border border-white/60">
                          <Play className="w-8 h-8 text-euro-dark fill-current ml-1" />
                        </div>
                      </div>
                    </div>

                    {/* Badge de Video */}
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-euro-dark text-[11px] font-extrabold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-2 border border-slate-100 pointer-events-none">
                      <Video className="w-3.5 h-3.5 text-euro-gold" />
                      <span>Conoce nuestro modelo educativo</span>
                    </div>

                    {/* Botón para abrir en modal grande si lo desea */}
                    {onOpenVideo && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (videoRef.current) videoRef.current.pause();
                          onOpenVideo();
                        }}
                        className="absolute bottom-4 right-4 bg-slate-900/80 hover:bg-slate-900 backdrop-blur-md text-white text-[11px] font-medium px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 border border-white/10 transition-all cursor-pointer"
                        title="Ver en pantalla completa / modal"
                      >
                        <Maximize2 className="w-3 h-3 text-euro-gold" />
                        <span>Expandir</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Columna Derecha: Contenido y Enfoque */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-euro-gold/20 text-euro-dark text-xs font-bold uppercase tracking-wider border border-euro-gold/30 mb-3 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-euro-gold-dark" />
                <span>Modelo educativo</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-euro-dark tracking-tight mb-4 font-display leading-tight">
                Aprendes el idioma usándolo,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-euro-blue via-euro-royal to-euro-blue">
                  desde el primer día
                </span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-light">
                Nuestro modelo combina práctica real, tecnología y formación humanista desde el primer cuatrimestre. En clase conversas, traduces, presentas y practicas lo que vas a hacer en tu vida profesional, y en el laboratorio de idiomas trabajas tu pronunciación y comprensión auditiva.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {points.map((pt, i) => (
                <div
                  key={i}
                  className="bg-white p-4 rounded-2xl border border-slate-200/70 hover:border-euro-royal/30 hover:shadow-md transition-all flex items-start gap-3 group"
                >
                  <div className="w-7 h-7 rounded-xl bg-euro-gold/20 text-euro-gold-dark flex items-center justify-center shrink-0 mt-0.5 border border-euro-gold/30">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-euro-royal block mb-0.5 font-mono">
                      {pt.tag}
                    </span>
                    <span className="text-xs text-slate-700 leading-snug font-medium block">
                      {pt.text}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate("modelo-educativo")}
                className="btn-tactile inline-flex items-center gap-2.5 bg-euro-dark hover:bg-euro-navy text-white font-bold text-xs uppercase tracking-wider py-4 px-7 rounded-2xl shadow-xl transition-all cursor-pointer border border-white/10"
              >
                <span>Conoce el modelo educativo</span>
                <ArrowRight className="w-4 h-4 text-euro-gold" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
