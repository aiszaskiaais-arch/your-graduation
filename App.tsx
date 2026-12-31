import { useEffect, useRef, useState, type FormEvent } from "react";

const photos = [
  {
    id: 1,
    file: "foto-1",
    title: "waktu lagi explore",
    alt: "Para wisudawan melempar toga di halaman kampus",
    subPhotos: ["foto-1-1", "foto-1-2", "foto-1-3"],
  },
  {
    id: 2,
    file: "foto-2",
    title: "waktu kegiatan kuliah",
    alt: "Sahabat berpose bersama sambil membawa buket bunga",
    subPhotos: ["foto-2-1", "foto-2-2", "foto-2-3"],
  },
  {
    id: 3,
    file: "foto-3",
    title: "waktu magang",
    alt: "Seorang wisudawati memeluk ibunya",
    subPhotos: ["foto-3-1", "foto-3-2", "foto-3-3"],
  },
  {
    id: 4,
    file: "foto-4",
    title: "random aja sih ini",
    alt: "Wisudawati tersenyum di taman kampus dengan buket bunga",
    subPhotos: ["foto-4-1", "foto-4-2", "foto-4-3"],
  },
] as const;

const assetUrl = (file: string) => `${import.meta.env.BASE_URL}${file}`;

const paths = {
  cap: "M2 10l10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v6",
  gift: "M3 8h18v4H3zm2 4v9h14v-9M12 8v13m0-13H8a2.5 2.5 0 1 1 2-4c1 1 2 4 2 4Zm0 0h4a2.5 2.5 0 1 0-2-4c-1 1-2 4-2 4Z",
  camera: "M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  right: "M4 12h15m-6-6 6 6-6 6",
  down: "M12 4v15m-6-6 6 6 6-6",
  left: "M20 12H5m6-6-6 6 6 6",
  expand: "M14 4h6v6M10 20H4v-6M20 4l-6 6M4 20l6-6",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  box: "M3 7l9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10M7.5 5l9 4",
  check: "m5 12 4 4L19 6",
  close: "m6 6 12 12M18 6 6 18",
  play: "M8 5l11 7-11 7V5Z",
  pause: "M9 5v14m6-14v14",
  info: "M12 16v-4m0-4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
} as const;

function Icon({ name, className = "size-5" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}

function Photo({ file, alt, className }: { file: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div
      role="img"
      aria-label={alt}
      className={`${className} grid place-items-center bg-[#503c37] text-[#fff7eb]`}
    >
      <span className="flex items-center gap-2 text-sm">
        <Icon name="camera" /> Foto tidak tersedia
      </span>
    </div>
  ) : (
    <img
      className={className}
      src={assetUrl(`${file}.webp`)}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}

const methods = [
  { id: "cod", icon: "pin", title: "COD Kampus", copy: "Ambil hadiah secara langsung di kampus." },
  {
    id: "kirim",
    icon: "box",
    title: "Kirim ke Rumah",
    copy: "Kirim paket hadiah ke alamat pilihanmu.",
  },
] as const;
type Method = (typeof methods)[number]["id"];

const primary =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-wine px-5 text-sm font-semibold text-white transition-colors hover:bg-[#5b2030]";
const secondary =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#d8c6bb] bg-paper px-5 text-sm font-semibold text-wine transition-colors hover:bg-[#f0e4dc]";
const field =
  "w-full rounded-lg border border-[#cbbab0] bg-white px-3.5 py-3 text-base text-ink placeholder:text-[#73645d]";

function BackgroundMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState("");

  async function toggleMusic() {
    const song = audio.current;
    if (!song) return;
    if (!song.paused) {
      song.pause();
      return;
    }
    try {
      await song.play();
      setMessage("");
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Musik tidak dapat diputar.");
      }
    }
  }

  const action = playing ? "Jeda musik" : "Putar musik";
  return (
    <>
      <audio
        ref={audio}
        src={assetUrl("kenangan-manis.mp3")}
        autoPlay
        preload="auto"
        onPlay={() => {
          setPlaying(true);
          setMessage("");
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setMessage("Musik tidak tersedia.");
        }}
      />
      <button
        type="button"
        aria-label={`${action}: Kenangan Manis — Pamungkas`}
        title={`${action}: Kenangan Manis — Pamungkas`}
        onClick={toggleMusic}
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#d8c6bb] px-2 text-sm font-semibold text-wine hover:bg-[#f0e4dc] sm:px-3"
      >
        <Icon name={playing ? "pause" : "play"} className="size-[17px]" />
        <span aria-hidden="true" className="text-base leading-none">♫</span>
        <span className="hidden sm:inline">{action}</span>
      </button>
      {message && (
        <span role="status" className="text-sm text-wine">
          {message}
        </span>
      )}
    </>
  );
}

const WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwJx6Jr8KdikZzsepVKHnEq3inX7QNgS5ryb3Huso-FntmRdo4j-MZ4EbrC4vwCw-faeg/exec";

export default function App() {
  const [active, setActive] = useState<{ album: number; slide: number } | null>(null);
  const [method, setMethod] = useState<Method>("cod");
  const [done, setDone] = useState<Method | null>(null);
  const [details, setDetails] = useState({ name: "", phone: "", address: "" });
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const album = active ? photos[active.album] : null;

  useEffect(() => {
    if (active !== null && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [active]);

  function movePhoto(step: number) {
    setActive((current) => {
      if (!current) return current;
      const count = photos[current.album].subPhotos.length;
      return { ...current, slide: (current.slide + step + count) % count };
    });
  }

  async function confirmClaim(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    if (method === "kirim" && details.address.trim().length < 10) {
      setSubmitError("Alamat rumah minimal 10 karakter.");
      return;
    }

    setSending(true);
    try {
      await fetch(WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          nama: details.name.trim(),
          noWa: details.phone.trim(),
          pilihanMenu: "",
          metode: method === "cod" ? "COD Kampus" : "Kirim ke Rumah",
          jadwalCod: "",
          titikTemu: "",
          alamatLengkap: method === "kirim" ? details.address.trim() : "",
          catatan: "",
        }),
      });

      setDone(method);
      setDetails({ name: "", phone: "", address: "" });
    } catch {
      setSubmitError("Gagal mengirim klaim. Coba lagi beberapa saat.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div id="atas" className="min-h-screen bg-paper text-ink">
      <header className="border-b border-[#eadfd6]">
        <div className="mx-auto flex min-h-[76px] max-w-[1280px] flex-wrap items-center justify-between gap-x-5 gap-y-1 px-5 py-2 sm:px-10 lg:px-12">
          <a href="#atas" className="inline-flex min-h-11 items-center gap-3 rounded-md">
            <span className="grid size-10 place-items-center rounded-xl bg-wine text-[#fff5eb]">
              <Icon name="cap" className="size-6" />
            </span>
            <span className="font-display text-[24px] font-semibold tracking-[-0.04em] text-wine">
              Happiness Moment<span className="text-[#9b6345]">.</span>
            </span>
          </a>
          <nav aria-label="Navigasi utama" className="flex flex-wrap items-center gap-3 sm:gap-5">
            <a
              href="#album"
              className="inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-muted hover:text-wine"
            >
              Album Foto
            </a>
            <a
              href="#klaim"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-wine px-3.5 text-sm font-semibold text-white hover:bg-[#5b2030] sm:px-4"
            >
              <Icon name="gift" className="size-[17px]" /> Klaim Hadiah
            </a>
            <BackgroundMusic />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 pt-7 sm:px-10 sm:pt-9 lg:px-12">
        <section
          aria-labelledby="judul"
          className="relative isolate flex min-h-[470px] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-none bg-transparent sm:min-h-[475px] lg:min-h-[495px] lg:flex-row"
        >
          {(() => {
            const covers = ["sampul", ...photos.slice(1).map((item) => `foto-${item.id}`)];
            const position = (track: HTMLElement) =>
              Number(track.dataset.position ?? "0") % covers.length;

            return (
              <>
                <div
                  id="foto-sampul"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex"
                  ref={(track) => {
                    if (!track) return;
                    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
                    const offset = (index: number) => `translateX(${-index * 100}%)`;
                    const timer = window.setInterval(() => {
                      if (document.hidden || track.dataset.paused === "true") return;
                      const current = position(track);
                      const next = current + 1;
                      track.dataset.position = String(next);
                      track.style.transform = offset(next);
                      if (!reducedMotion.matches) {
                        track.animate(
                          [{ transform: offset(current) }, { transform: offset(next) }],
                          { duration: 650, easing: "ease-in-out" },
                        );
                      }
                    }, 5000);
                    return () => window.clearInterval(timer);
                  }}
                >
                  {[...covers, covers[0]].map((file, index) => (
                    <div
                      key={`${file}-${index}`}
                      className="relative h-full w-full shrink-0 bg-[#503c37]"
                    >
                      <span
                        hidden
                        className="absolute top-3 right-3 rounded-md bg-[#30201b] px-2.5 py-1.5 text-sm text-[#fff5eb]"
                      >
                        Foto tidak tersedia
                      </span>
                      <img
                        src={assetUrl(`${file}.webp`)}
                        alt=""
                        draggable={false}
                        className="relative size-full object-cover object-[61%_center]"
                        onLoad={(event) => {
                          event.currentTarget.hidden = false;
                          event.currentTarget.previousElementSibling?.setAttribute("hidden", "");
                        }}
                        onError={(event) => {
                          event.currentTarget.hidden = true;
                          event.currentTarget.previousElementSibling?.removeAttribute("hidden");
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#231513]/95 via-[#241614]/65 to-[#241614]/15 sm:from-[#231513]/90 sm:via-[#241614]/58 sm:to-transparent" />
                <button
                  type="button"
                  aria-label="Jeda pergantian foto sampul"
                  aria-pressed="false"
                  title="Ketuk foto untuk menjeda atau melanjutkan slide"
                  className="absolute inset-0 cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#fff5eb]"
                  onClick={(event) => {
                    const surface = event.currentTarget;
                    const track = surface
                      .closest("section")
                      ?.querySelector<HTMLElement>("#foto-sampul");
                    if (!track) return;
                    const paused = track.dataset.paused !== "true";
                    track.dataset.paused = String(paused);
                    surface.setAttribute("aria-pressed", String(paused));
                  }}
                />
                <div className="pointer-events-none relative w-full px-6 pt-9 pb-5 text-[#fff8ef] sm:px-12 sm:pt-12 lg:px-[68px] lg:pb-12">
                  <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#e7b999]/60 bg-[#34201bb8] px-3.5 py-2 text-xs font-bold tracking-[.19em] text-[#ffe0bd] uppercase">
                    <Icon name="cap" className="size-[17px]" /> Congratulations
                  </div>
                  <h1
                    id="judul"
                    className="font-display text-[clamp(3rem,6.2vw,5.8rem)] leading-[.98] font-medium tracking-[-.055em]"
                  >
                    Degree
                    <br />
                    <em className="font-normal text-[#ffd7ae]">Unlocked.</em>
                  </h1>
                  <p className="mt-6 max-w-[365px] text-[15px] leading-relaxed text-[#fff0e3] sm:text-base">
                    Sebagai bentuk apresiasi untuk kamu yang telah menyelesaikan studi dengan versi
                    terbaikmu!.
                  </p>
                  <div className="pointer-events-auto mt-7 flex w-fit flex-wrap items-center gap-3">
                    <a
                      href="#album"
                      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#fff5e9] px-4.5 text-sm font-bold text-wine hover:bg-[#ffe5c9]"
                    >
                      <Icon name="camera" className="size-[19px]" /> Lihat Album
                    </a>
                    <a
                      href="#klaim"
                      className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#f8dac3]/65 bg-[#2e1c17]/75 px-4.5 text-sm font-semibold text-[#fff5eb] hover:bg-[#452921]"
                    >
                      Klaim Hadiah <Icon name="right" className="size-[17px]" />
                    </a>
                  </div>
                </div>
              </>
            );
          })()}
        </section>

        <section
          id="album"
          aria-labelledby="judul-album"
          className="scroll-mt-5 py-14 sm:py-[66px]"
        >
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2.5 flex items-center gap-2.5 text-xs font-bold tracking-[.2em] text-wine uppercase">
                <span className="h-px w-6 bg-wine" /> Moment gallery
              </p>
              <h2
                id="judul-album"
                className="font-display text-[clamp(2.35rem,4vw,3.5rem)] leading-none font-medium tracking-[-.05em]"
              >
                Momen yang Tertinggal
              </h2>
              <p className="mt-3 text-justify text-sm leading-relaxed text-muted sm:text-base">
                Tiga tahun mungkin terasa singkat di atas kertas, tapi terlalu berharga untuk
                sekadar disebut kenangan. Terima kasih sudah menjadi bagian dari setiap tawa di sela
                lelah, setiap cerita tanpa jeda, dan setiap langkah kecil yang akhirnya membawa diri
                kita ke garis finish masing-masing. Selamat wisuda ya! babak baru ini milikmu.
              </p>
            </div>
          </div>
          <div id="foto-album" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {photos.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Buka Foto 0${item.id}, ${item.subPhotos.length} foto`}
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setActive({ album: index, slide: 0 });
                }}
                className="group overflow-hidden rounded-xl border border-[#eadcd1] bg-[#fffaf4] text-left"
              >
                <div className="relative aspect-[1.62] overflow-hidden">
                  <Photo
                    file={item.file}
                    alt={item.alt}
                    className="size-full object-cover object-[center_53%] transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-[#fff8ee] text-wine">
                    <Icon name="expand" className="size-4" />
                  </span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3">
                  <span className="text-xs font-bold tracking-widest text-wine">0{item.id}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="mx-auto mt-10 w-full max-w-xl space-y-3 text-center font-display italic text-muted">
            <p className="whitespace-nowrap font-bold not-italic text-[clamp(0.95rem,4.1vw,1.45rem)] leading-snug text-ink">
              &ldquo;Terimakasih atas segalanya sampai hari ini.&rdquo;
            </p>
            <p className="text-base leading-relaxed sm:text-lg">
              &ldquo;Di antara banyaknya momen yang terlewati, tentu ada kata yang tak sengaja
              melukai dan langkah yang kadang luput saling mengerti, juga lelah yang kadang terucap
              kasar, dan sikap yang tak selalu sejalan dengan harapan dalam hati. Untuk setiap salah
              dan kurangku selama ini, saya sampaikan maaf dengan dalam dari lubuk hati, semoga
              banyaknya doa dan hal baik selalu menyertaimu sampai kapanpun nanti.&rdquo;
            </p>
            <p className="whitespace-nowrap font-bold not-italic text-[clamp(0.95rem,4.1vw,1.45rem)] leading-snug text-ink">
              Selamat Wisuda.
            </p>
            <p className="whitespace-nowrap font-bold not-italic text-[clamp(0.95rem,7.1vw,1.45rem)] leading-snug text-ink">
              &ldquo;Velin Ayu Sabrina, A.md.P.&rdquo;
            </p>
          </div>
        </section>
        <div className="my-5 flex items-center justify-between gap-0.1 px-0.25 sm:px-6">
          <img
            src={assetUrl("stickermeme-1.webp")}
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-60 w-auto rotate-12 select-none object-contain sm:h-28"
          />
          <img
            src={assetUrl("stickermeme-2.webp")}
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-70 w-auto -rotate-12 select-none object-contain sm:h-28"
          />
        </div>
        <section
          id="klaim"
          aria-labelledby="judul-klaim"
          className="relative isolate scroll-mt-5 overflow-hidden rounded-[20px] border border-[#e6d2c6] bg-[#f4e7df] px-5 py-8 sm:px-10 sm:py-11 lg:px-12"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 320 250"
            className="pointer-events-none absolute -top-16 -right-10 -z-10 hidden w-[340px] text-[#dec2b5] sm:block"
            fill="none"
            stroke="currentColor"
          >
            <ellipse cx="220" cy="100" rx="90" ry="140" transform="rotate(48 220 100)" />
            <ellipse cx="220" cy="100" rx="104" ry="149" transform="rotate(48 220 100)" />
            <ellipse cx="220" cy="100" rx="117" ry="157" transform="rotate(48 220 100)" />
          </svg>
          <p className="mb-2.5 flex items-center gap-2.5 text-xs font-bold tracking-[.2em] text-wine uppercase">
            <span className="h-px w-6 bg-wine" /> Hadiah Wisuda
          </p>
          <h2
            id="judul-klaim"
            className="font-display text-[clamp(2.35rem,4vw,3.5rem)] leading-none font-medium tracking-[-.05em]"
          >
            Klaim Hadiahmu
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Pilih cara yang paling oke untuk terima hadiah wisudamu. Gak bayar ongkir/admin kok👍.
          </p>
          <form onSubmit={confirmClaim} className="mt-6">
            <fieldset className="grid gap-3 sm:grid-cols-2">
              <legend className="sr-only">Cara menerima hadiah</legend>
              {methods.map((option) => (
                <label
                  key={option.id}
                  className={`flex min-h-24 cursor-pointer items-center gap-3 rounded-xl border p-3.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-wine sm:gap-4 sm:p-4 ${option.id === method ? "border-wine bg-[#fff9f3]" : "border-[#d9c4b8] bg-[#fdf5ed] hover:border-wine"}`}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f1e1db] text-wine">
                    <Icon name={option.icon} />
                  </span>
                  <span className="grow">
                    <span className="block font-display text-[22px] font-semibold tracking-[-.03em]">
                      {option.title}
                    </span>
                    <span className="block text-sm text-muted">{option.copy}</span>
                  </span>
                  <input
                    type="radio"
                    name="metode"
                    className="size-5 shrink-0 accent-wine"
                    value={option.id}
                    checked={method === option.id}
                    onChange={() => {
                      setMethod(option.id);
                      setDone(null);
                    }}
                  />
                </label>
              ))}
              <div className="mt-2.5 flex items-start gap-2.5 rounded-lg border border-[#d8c6bb] bg-[#f7efe9] px-3 py-2.5 text-left text-xs leading-relaxed text-[#503c37]">
                <Icon name="info" className="mt-0.5 size-4 shrink-0 text-wine" />
                <p>Hanya penerima dan pihak seller gift yang dapat melihat data pribadi kamu.</p>
              </div>
            </fieldset>
            {method === "kirim" && (
              <div className="mt-5 grid gap-4 rounded-xl border border-[#e0cbc0] bg-[#fff9f3] p-4 sm:grid-cols-2 sm:p-5">
                <label className="grid gap-1.5 text-sm font-semibold">
                  Nama penerima
                  <input
                    className={field}
                    required
                    pattern={".*\\S.*"}
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Nama lengkap"
                    value={details.name}
                    onChange={(e) => {
                      setDetails({ ...details, name: e.target.value });
                      setDone(null);
                    }}
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">
                  Nomor HP aktif
                  <input
                    className={field}
                    type="tel"
                    required
                    pattern="(?:0|[+]62|62)[0-9]{8,13}"
                    title="Gunakan nomor Indonesia tanpa spasi, misalnya 081234567890 atau +6281234567890."
                    autoComplete="tel"
                    placeholder="Contoh: 081234567890"
                    value={details.phone}
                    onChange={(e) => {
                      setDetails({ ...details, phone: e.target.value });
                      setDone(null);
                    }}
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
                  Alamat rumah
                  <textarea
                    name="alamat"
                    className={field}
                    required
                    minLength={10}
                    maxLength={500}
                    rows={3}
                    autoComplete="street-address"
                    placeholder="Jalan, nomor rumah, kecamatan, kota, dan kode pos"
                    value={details.address}
                    onChange={(e) => {
                      e.target.setCustomValidity("");
                      setDetails({ ...details, address: e.target.value });
                      setDone(null);
                    }}
                  />
                </label>
              </div>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <button className={primary} type="submit" disabled={sending}>
                {sending
                  ? "Mengirim..."
                  : method === "cod"
                    ? "Pilih COD Kampus"
                    : "Konfirmasi Alamat"}
                <Icon name="right" className="size-[17px]" />
              </button>
              {submitError && (
                <p role="alert" className="text-sm text-wine">
                  {submitError}
                </p>
              )}
            </div>
            <div role="status">
              {done && (
                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#c9b4a8] bg-[#fff9f3] p-3.5 text-sm text-ink">
                  <Icon name="check" className="size-5 shrink-0 text-wine" />
                  <p>Klaim berhasil dikirim! Data kamu sudah tercatat.</p>
                </div>
              )}
            </div>
          </form>
        </section>
      </main>

      <footer className="mx-auto mt-12 flex max-w-[1280px] flex-wrap items-center justify-between gap-3 border-t border-[#eadfd6] px-5 py-5 text-sm text-muted sm:px-10 lg:px-12">
        <span className="font-display text-lg font-semibold text-wine">Happiness Moment.</span>
        {import.meta.env.DEV && (
          <a
            download="ruang-kenangan.zip"
            href={`${import.meta.env.BASE_URL}ruang-kenangan.zip`}
            className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-wine underline underline-offset-4"
          ></a>
        )}
        <a
          className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold hover:text-wine"
          href="#atas"
        >
          Kembali ke atas <Icon name="down" className="size-4 rotate-180" />
        </a>
      </footer>

      <dialog
        ref={dialog}
        aria-labelledby="judul-foto"
        onClose={() => {
          setActive(null);
          trigger.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            movePhoto(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        className="fixed inset-0 m-auto w-[min(92vw,710px)] overflow-auto rounded-2xl bg-paper text-ink shadow-xl backdrop:bg-[#221613]/85"
      >
        {active && album && (
          <div>
            <div className="flex items-center justify-between gap-2 px-4 py-2 sm:px-5">
              <h2 id="judul-foto" className="font-display text-base leading-snug font-semibold">
                {album.title}
              </h2>
              <button
                autoFocus
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label="Tutup foto"
                className="grid size-11 shrink-0 place-items-center rounded-lg text-wine hover:bg-[#f0e4dc]"
              >
                <Icon name="close" />
              </button>
            </div>
            <Photo
              key={album.subPhotos[active.slide]}
              file={album.subPhotos[active.slide]}
              alt={`Foto ${active.slide + 1} dari album 0${album.id}`}
              className="max-h-[65dvh] min-h-32 w-full bg-[#322320] object-contain"
            />
            <div className="flex items-center justify-between px-4 py-2 sm:px-5">
              <button
                type="button"
                aria-label="Foto sebelumnya"
                onClick={() => movePhoto(-1)}
                className="grid size-11 place-items-center rounded-lg text-wine hover:bg-[#f0e4dc]"
              >
                <Icon name="left" />
              </button>
              <span aria-live="polite" className="text-sm text-muted">
                {active.slide + 1} / {album.subPhotos.length}
              </span>
              <button
                type="button"
                aria-label="Foto berikutnya"
                onClick={() => movePhoto(1)}
                className="grid size-11 place-items-center rounded-lg text-wine hover:bg-[#f0e4dc]"
              >
                <Icon name="right" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
