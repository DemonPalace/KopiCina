import Link from "next/link";

const pages = {
  about: {
    title: "Cerita di balik KopiCina",
    intro: "KopiCina adalah konsep kedai kopi yang mengajak orang berhenti sejenak, menikmati secangkir kopi, dan berbagi cerita.",
    details: [
      { title: "Kopi dan percakapan", text: "Setiap cangkir menjadi alasan sederhana untuk duduk bersama dan memulai obrolan." },
      { title: "Rasa yang akrab", text: "Pilihan minuman dirancang agar mudah dinikmati, dari kopi klasik hingga kopi susu." },
    ],
  },
  services: {
    title: "Pilihan untuk setiap suasana",
    intro: "Jelajahi konsep minuman KopiCina, lalu pilih rasa yang paling cocok dengan harimu.",
    details: [
      { title: "Kopi klasik", text: "Rasa kopi yang lugas untuk kamu yang suka karakter biji kopi." },
      { title: "Kopi susu", text: "Perpaduan kopi dan susu dengan rasa yang lebih lembut." },
      { title: "Non-kopi", text: "Pilihan minuman untuk teman yang ingin menikmati suasana tanpa kopi." },
    ],
  },
  pricing: {
    title: "Menu & harga",
    intro: "Harga berikut adalah contoh untuk tugas sekolah dan dapat berubah saat konsep KopiCina dikembangkan.",
    details: [
      { title: "Americano", text: "Rp15.000" },
      { title: "Kopi susu", text: "Rp18.000" },
      { title: "Cokelat", text: "Rp20.000" },
    ],
  },
  contact: {
    title: "Hubungi KopiCina",
    intro: "Punya pertanyaan tentang konsep KopiCina? Halaman ini disiapkan untuk informasi kontak saat tersedia.",
    details: [
      { title: "Informasi kontak", text: "Nomor telepon, email, dan alamat belum ditambahkan untuk tugas sekolah ini." },
    ],
  },
} as const;

export default function InfoPage({ section }: { section: keyof typeof pages }) {
  const page = pages[section];

  return (
    <main className="min-h-svh bg-[linear-gradient(155deg,#fcf8f0_0%,#f6ecdc_58%,#efe0c9_100%)] px-6 pt-36 pb-20 text-[#432719] max-[700px]:px-5 max-[700px]:pt-28">
      <div className="mx-auto max-w-280">
        <Link className="text-base font-semibold text-[#80512f] underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#a76632]" href="/">← Kembali ke beranda</Link>
        <h1 className="mt-12 max-w-190 text-[clamp(42px,6vw,76px)] leading-[1.05] font-bold max-[700px]:mt-9">{page.title}</h1>
        <p className="mt-6 max-w-160 text-[clamp(20px,2.3vw,27px)] leading-relaxed text-[#685442]">{page.intro}</p>
        <div className="mt-16 grid gap-5 border-t border-[#633b25]/20 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {page.details.map((detail) => (
            <section key={detail.title} className="border-l-2 border-[#a76632] pl-5">
              <h2 className="text-2xl font-bold">{detail.title}</h2>
              <p className="mt-2 text-lg leading-relaxed text-[#685442]">{detail.text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
