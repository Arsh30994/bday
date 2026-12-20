import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, ImagePlus, Trash2, X, ZoomIn } from 'lucide-react';
import { FEATURED_MEMORIES, SAKURA_ART_FRAMES } from '../data/messages';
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
  isCameo?: boolean;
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

  // Combine featured real photos + custom uploads + sakura art frames for unified lightbox navigation
  const allItems: LightboxItem[] = [
    ...FEATURED_MEMORIES.map((m) => ({
      id: m.id,
      src: m.src,
      title: m.title,
      subtitle: m.subtitle,
      note: m.note,
      isCameo: m.isCameo,
    })),
    ...customMemories
      .sort((a, b) => a.slot - b.slot)
      .map((m) => ({
        id: `custom-${m.slot}`,
        src: m.src,
        title: m.caption || `Added Memory 0${m.slot + 1}`,
        subtitle: 'Added on this device',
        note: 'A moment added directly to Jaspreet’s keepsake gallery.',
      })),
    ...SAKURA_ART_FRAMES.map((f) => ({
      id: f.id,
      src: f.src,
      title: f.title,
      subtitle: f.subtitle,
      note: f.note,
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[560px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,166,193,0.12)_0%,rgba(159,122,234,0.06)_48%,transparent_75%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <p className="mb-3 font-mono text-[11px] tracking-[0.28em] uppercase text-[#c4b5fd]">
          Chapter IV · Memory Gallery
        </p>
        <h2 className="font-display text-3xl font-normal text-[#fff7f2] sm:text-5xl">
          Moments of <span className="text-rose-gold italic">Jaspreet</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm font-light text-[#f4eae2]/74 sm:text-base">
          A keepsake collection framed in starlight and soft gold. Tap any portrait to view it closer in the lightbox.
        </p>
      </motion.div>

      {/* Featured Personal Photos Grid */}
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED_MEMORIES.map((mem, idx) => (
          <motion.button
            key={mem.id}
            type="button"
            onClick={() => openLightboxById(mem.id)}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: mem.tilt }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -10, rotate: 0, scale: 1.03 }}
            className="glass-panel-gold group relative flex cursor-pointer flex-col rounded-[1.6rem] p-3 pb-5 text-center transition-shadow hover:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.85),0_0_40px_-8px_rgba(246,166,193,0.4)]"
          >
            {/* Gold pin dot at top */}
            <span
              aria-hidden="true"
              className="mx-auto mb-2.5 h-2 w-2 rounded-full bg-gradient-to-br from-[#fff3cf] to-[#c98b3e] shadow-[0_0_10px_rgba(246,208,138,0.8)]"
            />

            {mem.isCameo ? (
              <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_45%,rgba(246,166,193,0.18)_0%,rgba(24,12,38,0.92)_78%)] p-3">
                <div className="relative aspect-square w-full max-w-[205px] overflow-hidden rounded-full border-2 border-[#f6d08a]/55 shadow-[0_0_32px_rgba(246,166,193,0.35),inset_0_0_18px_rgba(0,0,0,0.35)]">
                  <img
                    src={mem.src}
                    alt={mem.title}
                    loading="lazy"
                    style={{ objectPosition: mem.objectPosition }}
                    className="h-full w-full scale-[1.09] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.15]"
                  />
                </div>
                <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#12091d]/70 text-[#fff7f2] opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
              </div>
            ) : (
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#f9d5e3]/15 bg-[#190c29]">
                <img
                  src={mem.src}
                  alt={mem.title}
                  loading="lazy"
                  style={{ objectPosition: mem.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12091d]/55 via-transparent to-transparent" />
                <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#12091d]/70 text-[#fff7f2] opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
              </div>
            )}

            <div className="mt-4 px-1">
              <p className="font-mono text-[9.5px] tracking-[0.22em] uppercase text-[#f6d08a]/85">
                {mem.subtitle}
              </p>
              <h3 className="mt-1 font-script text-[1.85rem] leading-tight text-[#fff7f2]">
                {mem.title}
              </h3>
              <p className="mt-1 font-serif text-sm leading-snug text-[#f4eae2]/76">
                {mem.note}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Subtle Heart Divider */}
      <div className="my-16 flex w-full max-w-md items-center gap-4" aria-hidden="true">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#f6d08a]/40" />
        <Heart className="h-4 w-4 text-[#f6a6c1]" />
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#f6d08a]/40" />
      </div>

      {/* Companion Sakura Botanical Studies Grid */}
      <div className="mb-8 text-center">
        <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#f6a6c1]">
          Companion Art Series
        </p>
        <h3 className="mt-1 font-display text-2xl text-[#fff7f2] sm:text-3xl">
          Sakura <span className="text-champagne italic">Blooms</span>
        </h3>
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SAKURA_ART_FRAMES.map((frame, idx) => (
          <motion.button
            key={frame.id}
            type="button"
            onClick={() => openLightboxById(frame.id)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: idx * 0.07 }}
            whileHover={{ y: -5 }}
            className="glass-panel group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl p-2.5 text-left transition-colors hover:border-[#f6d08a]/45"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#190c29]">
              <img
                src={frame.src}
                alt={frame.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#12091d]/65 text-[#fff7f2] opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="px-2 pt-3 pb-2">
              <p className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#f6a6c1]">
                {frame.stage}
              </p>
              <h4 className="mt-0.5 font-display text-lg text-[#fff7f2]">{frame.title}</h4>
              <p className="mt-1 font-serif text-sm leading-relaxed text-[#f4eae2]/72">
                {frame.note}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Add More Personal Photos (Local Browser Storage) */}
      <div className="mx-auto mt-16 w-full max-w-5xl">
        <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#f6d08a]">
              Add More Anytime · Saved Locally
            </p>
            <h3 className="mt-1 font-display text-xl text-[#fff7f2] sm:text-2xl">
              Extra Memory Slots
            </h3>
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
              <div key={slot} className="glass-panel group relative overflow-hidden rounded-2xl p-2">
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
                      aria-label={`Caption for extra slot ${slot + 1}`}
                      placeholder="Add caption..."
                      className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-center font-serif text-sm text-[#fff7f2] placeholder:text-white/35 focus:border-[#f6d08a]/50 focus:outline-none"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputs.current[slot]?.click()}
                    className="flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#f6d08a]/25 bg-[#1c0e2e]/45 px-3 text-center transition hover:border-[#f6d08a]/60 hover:bg-[#2a1641]/60"
                  >
                    <ImagePlus className="h-4 w-4 text-[#f6a6c1]" />
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#f4eae2]/70">
                      Add photo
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090410]/92 p-4 backdrop-blur-xl sm:p-8"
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

              <div className="relative flex min-h-[280px] flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_50%,#211036_0%,#0c0614_100%)] p-6">
                {activeItem.isCameo ? (
                  <div className="h-[min(56vw,340px)] w-[min(56vw,340px)] overflow-hidden rounded-full border-2 border-[#f6d08a]/60 shadow-[0_0_50px_rgba(246,166,193,0.35)]">
                    <img
                      src={activeItem.src}
                      alt={activeItem.title}
                      className="h-full w-full scale-[1.09] object-cover object-[50%_56%]"
                    />
                  </div>
                ) : (
                  <img
                    src={activeItem.src}
                    alt={activeItem.title}
                    className="max-h-[60vh] w-auto rounded-xl object-contain shadow-2xl"
                  />
                )}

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
