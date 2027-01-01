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
 * - data-muncul="pilar"        → pilar INTI: latar naik dari bawah, lalu huruf, lalu teks; jeda 80ms antar pilar
 * - data-muncul="gelombang"    → ubin muncul diagonal, jeda 35ms × (baris + kolom), lalu [data-chip]
 *                                di dalamnya satu per satu; diputar ulang saat tab teknologi diganti
 * - data-muncul="garis"        → garis label memanjang dari 0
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
var naik=function(x,y,ms,jeda){return x.animate([{opacity:0,transform:"translateY("+y+"px)"},{opacity:1,transform:"none"}],{duration:ms,delay:jeda||0,easing:"${EASING}",fill:"backwards"})};
var ubin=function(x){var d=[naik(x,12,500)];x.querySelectorAll("[data-chip]").forEach(function(c){d.push(naik(c,6,400))});return d};
var pilar=function(x){return [x.querySelector("[data-pilar]").animate([{transform:"translateY(100%)"},{transform:"none"}],{duration:800,easing:"${EASING}",fill:"backwards"}),naik(x.querySelector("[data-huruf]"),56,700),naik(x.querySelector("[data-teks]"),16,600)]};
var gelombang=function(daftar,awal){var posisi=daftar.map(function(o){var x=o[0];return [Math.round((x.offsetTop-x.parentNode.offsetTop)/(x.offsetHeight+12)),Math.round((x.offsetLeft-x.parentNode.offsetLeft)/(x.offsetWidth+12))]});
var atas=Math.min.apply(null,posisi.map(function(p){return p[0]}));
daftar.forEach(function(o,i){var jeda=awal+35*(posisi[i][0]-atas+posisi[i][1]);o[1].forEach(function(a,k){a.effect.updateTiming({delay:k?jeda+250+80*k:jeda});a.play()})})};
document.querySelectorAll(".tab-teknologi input").forEach(function(r){r.addEventListener("change",function(){
gelombang([].map.call(document.querySelectorAll('[data-panel="'+r.value+'"] [data-muncul]'),function(x){return [x,ubin(x)]}),120)})});
var tahan=new Map(),dilihat=new WeakSet(),io=new IntersectionObserver(function(daftar){var n=0,g=[];daftar.forEach(function(e){
var x=e.target,a=tahan.get(x),bawah=!e.isIntersecting&&e.boundingClientRect.top>0;
if(!dilihat.has(x)){dilihat.add(x);if(!bawah){io.unobserve(x);return}
var m=x.dataset.muncul;
a=m==="gelombang"?ubin(x):m==="pilar"?pilar(x):[m==="garis"?x.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:800,easing:"${EASING}",fill:"backwards"}):naik(x,16,600)];
a.forEach(function(s){s.pause()});tahan.set(x,a);return}
if(!a||bawah)return;
tahan.delete(x);io.unobserve(x);
if(x.dataset.muncul==="gelombang"){g.push([x,a]);return}
var jeda=({bergantian:60,pilar:80}[x.dataset.muncul]||0)*n++;
a.forEach(function(s,k){s.effect.updateTiming({delay:jeda+[0,280,400][k]});s.play()})});if(g.length)gelombang(g,0)},{rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll("[data-muncul]").forEach(function(x){io.observe(x)});
addEventListener("beforeprint",function(){tahan.forEach(function(a){a.forEach(function(s){s.cancel()})});tahan.clear()});
}catch(e){}})();`;

export function SkripBaris() {
  return <script dangerouslySetInnerHTML={{ __html: skripBaris }} />;
}

/** Letakkan di akhir halaman, setelah semua elemen [data-muncul]. */
export function SkripMuncul() {
  return <script dangerouslySetInnerHTML={{ __html: skripMuncul }} />;
}
