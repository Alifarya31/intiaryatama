/**
 * Fade-in halus untuk elemen [data-muncul] saat masuk layar, tanpa library.
 *
 * Elemen TIDAK disembunyikan di HTML/CSS. Skrip inilah yang menahannya di awal
 * animasi, jadi bila JavaScript gagal atau prefers-reduced-motion aktif, semua
 * konten langsung tampil.
 */
const skrip = `(function(){try{
if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var tahan=new Map(),dilihat=new WeakSet(),io=new IntersectionObserver(function(daftar){daftar.forEach(function(e){
var x=e.target,a=tahan.get(x),bawah=!e.isIntersecting&&e.boundingClientRect.top>0;
if(!dilihat.has(x)){dilihat.add(x);if(!bawah){io.unobserve(x);return}
a=x.animate([{opacity:0},{opacity:1}],{duration:500,easing:"ease-out",fill:"backwards"});
a.pause();tahan.set(x,a);return}
if(!a||bawah)return;
tahan.delete(x);io.unobserve(x);a.play()})},{rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll("[data-muncul]").forEach(function(x){io.observe(x)});
addEventListener("beforeprint",function(){tahan.forEach(function(a){a.cancel()});tahan.clear()});
}catch(e){}})();`;

/** Letakkan di akhir halaman, setelah semua elemen [data-muncul]. */
export function SkripMuncul() {
  return <script dangerouslySetInnerHTML={{ __html: skrip }} />;
}
