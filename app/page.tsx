"use client";

import Image from "next/image";
import Button4 from "@/components/button4";
export default function Home() {
  return (
    <main className="min-h-svh overflow-x-clip bg-[radial-gradient(ellipse_at_82%_55%,rgb(223_171_104_/_22%),transparent_34%),linear-gradient(155deg,#fcf8f0_0%,#f6ecdc_58%,#efe0c9_100%)]">
      <section id="home" className="relative mx-auto grid min-h-svh w-[min(1120px,calc(100%-48px))] grid-cols-[minmax(0,1fr)_minmax(320px,.9fr)] items-center gap-12 pt-28 pb-18 animate-in fade-in slide-in-from-bottom-3 motion-reduce:animate-none max-[700px]:w-[calc(100%-40px)] max-[700px]:grid-cols-1 max-[700px]:gap-1.5 max-[700px]:pt-[118px] max-[700px]:pb-[70px]">
        <div className="relative z-1 max-w-145">
          <h1 className="mb-5.5 max-w-[570px] text-[64px] leading-[1.08] font-bold text-[#432719] max-[700px]:max-w-120 max-[700px]:text-[44px]">Selamat Datang di KopiCina</h1>
          <p className="mb-8.5 max-w-[490px] text-lg leading-[1.8] text-[#685442] max-[700px]:mb-6.5 max-[700px]:text-base max-[700px]:leading-[1.7]">
            Nikmati kopi terbaik dengan cita rasa yang tak terlupakan. Temukan
            berbagai pilihan kopi yang akan memanjakan lidah Anda.
          </p>
          <Button4 />
        </div>

        <div className="flex min-w-0 items-center justify-center max-[700px]:max-h-[300px]">
          <Image
            className="block h-auto w-[min(100%,420px)] object-contain drop-shadow-[0_26px_26px_rgb(83_48_24_/_14%)] max-[700px]:max-h-[300px] max-[700px]:w-[min(74vw,300px)]"
            src="/assets/cangkir_kopi.png"
            alt="Secangkir kopi hangat"
            width={420}
            height={420}
            priority
          />
        </div>
      </section>
    </main>
  );
}
