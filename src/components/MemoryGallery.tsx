import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImagePlus, Trash2, X, ZoomIn } from 'lucide-react';
import { SAKURA_ART_FRAMES } from '../data/messages';
import { audioEngine } from '../utils/audioEngine';

interface CustomMemory {
  slot: number;
  src: string;
  caption: string;
}

interface LightboxItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  note: string;
}

const STORAGE_KEY = 'jaspreet_birthday_custom_memories_v1';
const MEMORY_SLOTS = [0, 1, 2, 3];

export function MemoryGallery() {
  const [customMemories, setCustomMemories] = useState<CustomMemory[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as CustomMemory[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputs = useRef<Record<number, HTMLInputElement | null>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customMemories));
    } catch {
      setUploadError('Storage is full — please use smaller images if you want them saved.');
    }
  }, [customMemories]);

  // Combine art frames + uploaded memories for unified lightbox navigation
  const allItems: LightboxItem[] = [
    ...SAKURA_ART_FRAMES.map((f) => ({
      id: f.id,
      src: f.src,
      title: f.title,
      subtitle: f.subtitle,
      note: f.note,
    })),
    ...customMemories
      .sort((a, b) => a.slot - b.slot)
      .map((m) => ({
        id: `custom-${m.slot}`,
        src: m.src,
        title: m.caption || `Personal Memory 0${m.slot + 1}`,
        subtitle: 'Added on this device',
        note: 'A real moment added directly to Jaspreet’s keepsake gallery.',
      })),
  ];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % allItems.length));
      if (e.key === 'ArrowLeft') setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + allItems.length) % allItems.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, allItems.length]);

  const handleFileChange = (slot: number, file: File | undefined) => {
    if (!file) return;
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose an image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setUploadError('Please choose a photo under 2.5 MB so it saves smoothly in your browser.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      audioEngine.playStarReveal();
      setCustomMemories((prev) => {
        const filtered = prev.filter((m) => m.slot !== slot);
        return [...filtered, { slot, src: result, caption: file.name.replace(/\.[^.]+$/, '') }];
      });
    };
    reader.readAsDataURL(file);
  };

  const removeCustom = (slot: number) => {
    setCustomMemories((prev) => prev.filter((m) => m.slot !== slot));
    setLightboxIdx(null);
  };

  const openLightboxById = (id: string) => {
    const idx = allItems.findIndex((i) => i.id === id);
    if (idx !== -1) setLightboxIdx(idx);
  };

  const activeItem = lightboxIdx !== null ? allItems[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="relative flex w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <p className="mb-3 font-mono text-[11px] tracking-[0.28em] uppercase text-[#c4b5fd]">
          Chapter IV · Keepsake Gallery
        </p>
        <h2 className="font-display text-3xl font-normal text-[#fff7f2] sm:text-5xl">
          Sakura &amp; <span className="text-champagne italic">Memory Frames</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm font-light text-[#f4eae2]/74 sm:text-base">
          Four original sakura botanical studies curated for Jaspreet’s birthday — plus open keepsake frames below where you can add your own real photographs directly from your device.
        </p>
      </motion.div>

      {/* Sakura Botanical Studies Grid */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2">
        {SAKURA_ART_FRAMES.map((frame, idx) => (
          <motion.button
            key={frame.id}
            type="button"
            onClick={() => openLightboxById(frame.id)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.08 }}
            whileHover={{ y: -5 }}
            className="glass-panel group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl p-3 text-left transition-colors hover:border-[#f6d08a]/45"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#190c29]">
              <img
                src={frame.src}
                alt={frame.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12091d]/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60" />
              <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#12091d]/65 px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase text-[#f6d08a] backdrop-blur-md">
                {frame.stage}
              </span>
              <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#12091d]/60 text-[#fff7f2] opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
            </div>

            <div className="px-3 pt-4 pb-3">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#f6a6c1]">
                {frame.subtitle}
              </p>
              <h3 className="mt-1 font-display text-2xl text-[#fff7f2]">{frame.title}</h3>
              <p className="mt-2 font-serif text-base leading-relaxed text-[#f4eae2]/78">
                {frame.note}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Add Your Own Personal Memory Frames (Zero fake personal photos) */}
      <div className="mx-auto mt-16 w-full max-w-6xl">
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#f6d08a]">
              Personal Space · Saved Locally
            </p>
            <h3 className="mt-1 font-display text-2xl text-[#fff7f2] sm:text-3xl">
              Your Own Photo Frames
            </h3>
            <p className="mt-1 text-xs font-light text-[#f4eae2]/68 sm:text-sm">
              Optional: click any frame below to place your own real photos with Jaspreet. They stay privately in this browser.
            </p>
          </div>
          {customMemories.length > 0 && (
            <button
              type="button"
              onClick={() => setCustomMemories([])}
              className="btn-subtle inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#f9d5e3]"
            >
              <Trash2 className="h-3 w-3" />
              Clear Added Photos
            </button>
          )}
        </div>

        {uploadError && (
          <p className="mb-4 rounded-xl border border-[#f6a6c1]/35 bg-[#f6a6c1]/10 px-4 py-2.5 text-xs text-[#f9d5e3]">
            {uploadError}
          </p>
        )}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {MEMORY_SLOTS.map((slot) => {
            const item = customMemories.find((m) => m.slot === slot);
            return (
              <div key={slot} className="glass-panel group relative overflow-hidden rounded-2xl p-2.5">
                <input
                  ref={(el) => {
                    fileInputs.current[slot] = el;
                  }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileChange(slot, e.target.files?.[0])}
                />

                {item ? (
                  <div className="relative flex flex-col">
                    <button
                      type="button"
                      onClick={() => openLightboxById(`custom-${slot}`)}
                      className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-xl"
                      aria-label={`View uploaded photo ${item.caption}`}
                    >
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCustom(slot)}
                      aria-label="Remove uploaded photo"
                      className="absolute top-2 right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/60 text-[#fff7f2]/85 backdrop-blur-sm transition hover:bg-[#be4f7e]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <input
                      type="text"
                      value={item.caption}
                      maxLength={40}
                      onChange={(e) =>
                        setCustomMemories((prev) =>
                          prev.map((m) => (m.slot === slot ? { ...m, caption: e.target.value } : m)),
                        )
                      }
                      aria-label={`Caption for photo frame ${slot + 1}`}
                      placeholder="Add caption..."
                      className="mt-2.5 w-full rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-center font-serif text-sm text-[#fff7f2] placeholder:text-white/35 focus:border-[#f6d08a]/50 focus:outline-none"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputs.current[slot]?.click()}
                    className="flex aspect-[4/5] w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed border-[#f6d08a]/25 bg-[#1c0e2e]/50 px-3 text-center transition hover:border-[#f6d08a]/60 hover:bg-[#2a1641]/60"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f6a6c1]/30 bg-[#f6a6c1]/10 text-[#f9d5e3] transition group-hover:scale-110">
                      <ImagePlus className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#f6d08a]/85">
                      Frame 0{slot + 1}
                    </span>
                    <span className="font-serif text-sm italic text-[#f4eae2]/65">
                      Add a real photo
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090410]/90 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-gold relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#12091d]/75 text-[#fff7f2] backdrop-blur-md transition hover:border-[#f6d08a] hover:text-[#f6d08a]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-black/40">
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="max-h-[62vh] w-full object-contain"
                />

                {allItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx - 1 + allItems.length) % allItems.length)}
                      aria-label="Previous image"
                      className="absolute left-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#12091d]/70 text-[#fff7f2] backdrop-blur-md transition hover:border-[#f6d08a]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % allItems.length)}
                      aria-label="Next image"
                      className="absolute right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#12091d]/70 text-[#fff7f2] backdrop-blur-md transition hover:border-[#f6d08a]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-[#f6d08a]/15 px-6 py-5 sm:px-8">
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#f6d08a]">
                  {activeItem.subtitle} · {lightboxIdx + 1} / {allItems.length}
                </p>
                <h3 className="mt-1 font-display text-2xl text-[#fff7f2]">{activeItem.title}</h3>
                <p className="mt-1.5 font-serif text-base text-[#f4eae2]/85">{activeItem.note}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
