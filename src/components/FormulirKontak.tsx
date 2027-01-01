"use client";

import type { ComponentProps, FormEvent } from "react";
import { site, waLink } from "@/data/site";
import { PanahTabBaru, kelasTombol } from "./Tombol";

const kelasInput =
  "w-full min-w-0 rounded-kartu border border-garis-kuat bg-putih text-isi text-teks transition-colors duration-150 hover:border-teks-2 focus:border-biru";
const kelasLabel = "block mb-2 text-kecil font-semibold text-teks";

function Isian({ id, label, opsional, ...props }: ComponentProps<"input"> & { id: string; label: string; opsional?: string }) {
  return (
    <div className="min-w-0">
      <label className={kelasLabel} htmlFor={`form-${id}`}>
        {label} {opsional && <span className="font-normal text-teks-3">{opsional}</span>}
      </label>
      <input id={`form-${id}`} name={id} required={!opsional} className={`${kelasInput} h-12 px-4`} {...props} />
    </div>
  );
}

/** Formulir menyusun pesan lalu membukanya di WhatsApp (tab baru). Tidak ada data yang disimpan. */
export default function FormulirKontak() {
  const { kontakSection, layanan } = site;
  const { formulir } = kontakSection;

  function kirimKeWhatsapp(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const isian = (nama: string) => String(data.get(nama) ?? "").trim();
    const perusahaan = isian("perusahaan");

    const pesan = [
      `Halo ${site.namaPerusahaan}, ${formulir.pembuka}`,
      "",
      `${formulir.labelNama}: ${isian("nama")}`,
      `${formulir.labelEmail}: ${isian("email")}`,
      `${formulir.labelWhatsapp}: ${isian("whatsapp")}`,
      ...(perusahaan ? [`${formulir.labelPerusahaan}: ${perusahaan}`] : []),
      `${formulir.labelLayanan}: ${isian("layanan")}`,
      "",
      `${formulir.labelPesan}:`,
      isian("pesan"),
    ].join("\n");

    window.open(waLink(pesan), "_blank", "noopener,noreferrer");
  }

  return (
      <form className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5" onSubmit={kirimKeWhatsapp}>
        <Isian id="nama" label={formulir.labelNama} type="text" autoComplete="name" />
        <Isian id="email" label={formulir.labelEmail} type="email" autoComplete="email" />
        <Isian id="whatsapp" label={formulir.labelWhatsapp} type="tel" inputMode="tel" autoComplete="tel" />
        <Isian
          id="perusahaan"
          label={formulir.labelPerusahaan}
          opsional={formulir.opsional}
          type="text"
          autoComplete="organization"
        />
        <div className="sm:col-span-2 min-w-0">
          <label className={kelasLabel} htmlFor="form-layanan">
            {formulir.labelLayanan}
          </label>
          <select id="form-layanan" name="layanan" required defaultValue="" className={`${kelasInput} h-12 px-3.5`}>
            <option value="" disabled>
              {formulir.placeholderLayanan}
            </option>
            {layanan.daftar.map(({ judul }) => (
              <option key={judul} value={judul}>
                {judul}
              </option>
            ))}
            <optgroup label={layanan.enterprise.judul}>
              {layanan.enterprise.daftar.map(({ singkatan, nama }) => (
                // Nama kelompok ikut terkirim supaya jelas di pesan WhatsApp
                <option key={singkatan} value={`${layanan.enterprise.judul} - ${singkatan} (${nama})`}>
                  {`${singkatan} - ${nama}`}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
        <div className="sm:col-span-2 min-w-0">
          <label className={kelasLabel} htmlFor="form-pesan">
            {formulir.labelPesan}
          </label>
          <textarea
            id="form-pesan"
            name="pesan"
            required
            rows={5}
            placeholder={formulir.placeholderPesan}
            className={`${kelasInput} block p-4 resize-y`}
          />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className={kelasTombol("utama", "w-full")}>
            {formulir.tombol}
            <PanahTabBaru />
            <span className="sr-only">{site.labelTabBaru}</span>
          </button>
          <p className="mt-4 text-caption text-teks-3">{formulir.catatanPrivasi}</p>
        </div>
      </form>
  );
}
