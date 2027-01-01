/**
 * Animasi masuk tanpa library: skrip inline kecil + IntersectionObserver + Web Animations API.
 *
 * Elemen TIDAK disembunyikan di HTML/CSS. Skrip inilah yang menahannya di awal
 * animasi lalu memutarnya saat masuk layar, jadi bila JavaScript gagal atau
 * prefers-reduced-motion aktif, semua konten langsung tampil.
 *
 * Atribut:
 * - data-baris                 → judul hero: naik per baris dari balik mask
 * - data-muncul                → fade + naik 16px, sekali
 * - data-muncul="bergantian"   → sama, dengan jeda 60ms antar kartu yang muncul bersamaan
 * - data-muncul="huruf"        → sama, jeda 80ms dan naik 56px (huruf INTI)
 * - data-muncul="kartu"        → sama, jeda 80ms dan naik 28px (kartu model AI)
 * - data-muncul="garis"        → tanda label memanjang dari 0
 * - data-muncul="garis-tahap"  → garis atas tahap Proses Kerja, jeda 100ms antar kolom
 * - data-muncul="isi-tahap"    → teks tahap, menyusul 300ms setelah garis kolomnya
 */
const EASING = "cubic-bezier(.2,.8,.2,1)";

/** Dijalankan tepat setelah judul hero, sebelum layar pertama digambar. */
const skripBaris = `(function(){try{
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var atas=null,baris=-1;
document.querySelectorAll("[data-baris] > span").forEach(function(k){
if(k.offsetTop!==atas){atas=k.offsetTop;baris++}
k.firstElementChild.animate([{transform:"translateY(110%)"},{transform:"none"}],{duration:700,delay:baris*80,easing:"${EASING}",fill:"backwards"})
})}catch(e){}})();`;

const skripMuncul = `(function(){try{
if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var tahan=new Map(),dilihat=new WeakSet(),io=new IntersectionObserver(function(daftar){var n={};daftar.forEach(function(e){
var x=e.target,a=tahan.get(x),bawah=!e.isIntersecting&&e.boundingClientRect.top>0;
if(!dilihat.has(x)){dilihat.add(x);if(!bawah){io.unobserve(x);return}
var m=x.dataset.muncul,garis=/^garis/.test(m);
a=x.animate(garis?[{transform:"scaleX(0)"},{transform:"none"}]:[{opacity:0,transform:"translateY("+({huruf:56,kartu:28}[m]||16)+"px)"},{opacity:1,transform:"none"}],{duration:garis?800:600,easing:"${EASING}",fill:"backwards"});
a.pause();tahan.set(x,a);return}
if(!a||bawah)return;
tahan.delete(x);io.unobserve(x);
var j=x.dataset.muncul,u=n[j]=(n[j]||0)+1;
a.effect.updateTiming({delay:({"isi-tahap":300}[j]||0)+({bergantian:60,huruf:80,kartu:80,"garis-tahap":100,"isi-tahap":100}[j]||0)*(u-1)});a.play()})},{rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll("[data-muncul]").forEach(function(x){io.observe(x)});
addEventListener("beforeprint",function(){tahan.forEach(function(a){a.cancel()});tahan.clear()});
}catch(e){}})();`;

export function SkripBaris() {
  return <script dangerouslySetInnerHTML={{ __html: skripBaris }} />;
}

/** Letakkan di akhir halaman, setelah semua elemen [data-muncul]. */
export function SkripMuncul() {
  return <script dangerouslySetInnerHTML={{ __html: skripMuncul }} />;
}
