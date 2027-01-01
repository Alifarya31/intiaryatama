"use client";

import type { FormEvent, ReactNode } from "react";
import { Building2, Mail, Send, Shield, Video } from "lucide-react";
import { site, waLink } from "@/data/site";
import IkonWhatsApp from "./IkonWhatsApp";
import SectionHeader from "./SectionHeader";
import Tombol, { kelasTombol } from "./Tombol";
import { Stagger, StaggerItem } from "./motion";

const kelasInput =
  "w-full min-w-0 rounded-tombol border border-garis-kuat bg-permukaan text-isi text-teks transition-[border-color,box-shadow] duration-150 focus:outline-none focus:border-biru focus:ring-3 focus:ring-biru/20";
const kelasLabel = "block mb-2 text-sm font-semibold text-teks";
const kelasKartu = "rounded-kartu border border-garis bg-permukaan shadow-kartu";

function BarisInfo({ ikon, label, children }: { ikon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
      <span className="grid place-items-center size-10 shrink-0 rounded-tombol bg-biru-lembut text-tautan">{ikon}</span>
      <div className="min-w-0">
        <p className="text-sm text-teks-3">{label}</p>
        <div className="mt-0.5 text-kecil text-teks">{children}</div>
      </div>
    </div>
  );
}

export default function Kontak() {
  const { kontak, kontakSection } = site;
  const { formulir, kartuWhatsapp } = kontakSection;

  function kirimKeWhatsapp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const isian = (nama: string) => String(data.get(nama) ?? "").trim();
    const { pesan: p } = formulir;

    const pesan = [
      `Halo ${site.namaPerusahaan}, ${p.pembuka}`,
      "",
      `${p.nama}: ${isian("nama")}`,
      `${p.jenisUsaha}: ${isian("jenisUsaha")}`,
      `${p.layanan}: ${isian("layanan")}`,
      "",
      `${p.cerita}:`,
      isian("cerita"),
    ].join("\n");

    window.open(waLink(pesan), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="kontak" aria-labelledby="judul-kontak" className="seksi bg-permukaan">
      <div className="kontainer">
        <SectionHeader
          id="judul-kontak"
          badge={kontakSection.badge}
          judul={kontakSection.judul}
          deskripsi={kontakSection.deskripsi}
        />

        <Stagger className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Kolom kiri: WhatsApp (jalur utama) + info kontak */}
          <StaggerItem className="lg:col-span-5 min-w-0 flex flex-col gap-6">
            <div className="rounded-kartu bg-navy p-6 sm:p-8 text-on-navy shadow-angkat">
              <div className="flex items-center gap-3.5">
                <span className="grid place-items-center size-12 shrink-0 rounded-pil bg-wa text-on-wa">
                  <IkonWhatsApp size={24} />
                </span>
                <div>
                  <h3 className="text-h3 text-on-navy">{kartuWhatsapp.judul}</h3>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-kecil text-on-navy-2 hover:text-on-navy underline-offset-4 hover:underline"
                  >
                    {kontak.whatsappTampil}
                  </a>
                </div>
              </div>
              <p className="mt-5 text-kecil text-on-navy-2">{kartuWhatsapp.teks}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-pil bg-on-navy/8 px-3 py-1.5 text-xs font-medium text-on-navy-2">
                <span aria-hidden className="relative flex size-2 shrink-0">
                  <span className="absolute inset-0 rounded-pil bg-wa opacity-75 motion-safe:animate-denyut" />
                  <span className="relative size-2 rounded-pil bg-wa" />
                </span>
                {kontak.jamLayanan}
              </p>
              <Tombol href={waLink(site.pesanWa.umum)} eksternal varian="wa" ukuran="lg" panah className="mt-6 w-full">
                {kartuWhatsapp.tombol}
              </Tombol>
            </div>

            <div className={`${kelasKartu} flex-1 p-6 sm:p-8 divide-y divide-garis`}>
              <BarisInfo ikon={<Mail size={18} aria-hidden />} label={kontakSection.labelEmail}>
                <a href={`mailto:${kontak.email}`} className="font-semibold hover:text-tautan break-words">
                  {/* Bila tidak muat, email patah sebelum "@", bukan di tengah kata */}
                  {kontak.email.split("@")[0]}
                  <wbr />@{kontak.email.split("@")[1]}
                </a>
              </BarisInfo>
              <BarisInfo ikon={<Building2 size={18} aria-hidden />} label={kontakSection.labelKantor}>
                <p className="font-semibold">{site.namaPerusahaan}</p>
                <p className="text-teks-2">{kontak.alamat}</p>
              </BarisInfo>
              <BarisInfo ikon={<Video size={18} aria-hidden />} label={kontakSection.labelPertemuan}>
                <p className="text-teks-2">{kontak.opsiPertemuan}</p>
              </BarisInfo>
            </div>
          </StaggerItem>

          {/* Kolom kanan: formulir → WhatsApp */}
          <StaggerItem className="lg:col-span-7 min-w-0 flex">
            <div className="flex-1 min-w-0 flex flex-col rounded-kartu border border-garis bg-latar p-5 sm:p-8 lg:p-10">
              <h3 className="text-h3 sm:text-[1.375rem] text-teks">{formulir.judul}</h3>
              <p className="mt-2 text-kecil text-teks-2">{formulir.deskripsi}</p>

              <form className="mt-8 flex-1 flex flex-col gap-5" onSubmit={kirimKeWhatsapp}>
                <div>
                  <label className={kelasLabel} htmlFor="form-nama">
                    {formulir.labelNama}
                  </label>
                  <input
                    id="form-nama"
                    name="nama"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={formulir.placeholderNama}
                    className={`${kelasInput} h-12 px-4`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 [&>div]:min-w-0">
                  <div>
                    <label className={kelasLabel} htmlFor="form-jenisUsaha">
                      {formulir.labelJenisUsaha}
                    </label>
                    <select id="form-jenisUsaha" name="jenisUsaha" required defaultValue="" className={`${kelasInput} h-12 px-3.5`}>
                      <option value="" disabled>
                        {formulir.placeholderJenisUsaha}
                      </option>
                      {formulir.jenisUsaha.map((opsi) => (
                        <option key={opsi} value={opsi}>
                          {opsi}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={kelasLabel} htmlFor="form-layanan">
                      {formulir.labelLayanan}
                    </label>
                    <select id="form-layanan" name="layanan" required defaultValue="" className={`${kelasInput} h-12 px-3.5`}>
                      <option value="" disabled>
                        {formulir.placeholderLayanan}
                      </option>
                      {[...site.layanan.daftar.map((l) => l.judul), formulir.layananBelumTahu].map((opsi) => (
                        <option key={opsi} value={opsi}>
                          {opsi}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  <label className={kelasLabel} htmlFor="form-cerita">
                    {formulir.labelCerita}
                  </label>
                  <textarea
                    id="form-cerita"
                    name="cerita"
                    required
                    rows={5}
                    placeholder={formulir.placeholderCerita}
                    className={`${kelasInput} flex-1 min-h-36 p-4 resize-y`}
                  />
                </div>

                <button type="submit" className={kelasTombol("utama", "lg", "w-full")}>
                  <span>{formulir.tombol}</span>
                  <Send size={18} aria-hidden />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-sm text-teks-3 text-center">
                  <Shield size={14} aria-hidden className="shrink-0" />
                  <span>{formulir.catatanPrivasi}</span>
                </p>
              </form>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
