// ---------------------------------------------------------------------------
// Kindle'da TEK BASINA calisan pano dosyasini uretir.
//
// Cikti: kindle/supanosu/pano.html — sunucu yok, ag yok, Mac yok.
// Sayaclar tarayicinin localStorage'inda (cihazda calistigi olculdu).
// Kaynak tek: kisiler config.js'te, siluetler figures.js'te.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import { PEOPLE } from './config.js';
import { FIGURES } from './figures.js';

const KISILER = PEOPLE.map(p => ({
  id: p.id, rol: p.role, isim: p.name, sise: p.bottleMl, hedef: p.goalMl, tip: p.figure,
}));

const SEKILLER = {};
for (const [k, v] of Object.entries(FIGURES)) SEKILLER[k] = { d: v.path, ust: v.topY, alt: v.botY };

const html = `<!DOCTYPE html>
<html lang="tr"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Su Panosu</title>
<style>
*{margin:0;padding:0;-webkit-box-sizing:border-box;box-sizing:border-box}
html,body{width:100%;height:100%;background:#fff;color:#000;
  font-family:Helvetica,Arial,sans-serif;-webkit-text-size-adjust:none;
  overflow:hidden;-webkit-user-select:none;user-select:none}
#g{width:100%;border-collapse:collapse}
#g td{width:50%;padding:5px;vertical-align:top}
.h{position:relative}
.k{display:block;width:100%;background:#fff;color:#000;border:4px solid #000;
   border-radius:12px;text-align:center;padding:8px 4px 10px;cursor:pointer}
.k.bitti{border-width:9px;padding:3px 0 5px}
.rol{display:block;font-weight:bold;letter-spacing:2px;line-height:1.1}
.isim{display:block;line-height:1.2}
.lt{display:block;font-weight:bold;margin-top:4px;line-height:1.15}
.ss{display:block;line-height:1.05}
.eksi{position:absolute;background:#fff;color:#000;border:3px solid #000;
      border-radius:8px;text-align:center;font-weight:bold;cursor:pointer}
svg{display:block;margin:4px auto 0}
</style></head><body>
<table id="g" cellpadding="0" cellspacing="0"><tbody></tbody></table>
<div style="height:14px"></div>
<script>
var KISILER = ${JSON.stringify(KISILER)};
var SEKILLER = ${JSON.stringify(SEKILLER)};
var ANAHTAR = 'wateraqua';

/* ---- gun anahtari: yerel tarih ---- */
function bugun(){
  var d = new Date(), p = function(n){ return (n<10?'0':'')+n; };
  return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
}

/* ---- durum: tarayici hafizasinda. Gun donunce KENDI sifirlar. ---- */
function bosDurum(){
  var s = {}; for (var i=0;i<KISILER.length;i++) s[KISILER[i].id] = 0;
  return { gun: bugun(), sayac: s };
}
function oku(){
  try {
    var h = localStorage.getItem(ANAHTAR);
    if (h) {
      var d = JSON.parse(h);
      if (d && d.gun === bugun() && d.sayac) {
        var s = bosDurum();
        for (var i=0;i<KISILER.length;i++){
          var id = KISILER[i].id;
          if (typeof d.sayac[id] === 'number') s.sayac[id] = d.sayac[id];
        }
        return { gun: d.gun, sayac: s.sayac };
      }
    }
  } catch(e){}
  return bosDurum();
}
function yaz(d){ try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch(e){} }

var durum = oku();
/* Gun dondugunde ekran sifirlaniyor ama eski kayit hafizada kaliyordu.
   Hemen ustune yaz ki depo ile ekran ayni seyi soylesin. */
(function(){
  try {
    var h = localStorage.getItem(ANAHTAR);
    if (!h || JSON.parse(h).gun !== durum.gun) yaz(durum);
  } catch(e) { yaz(durum); }
})();

/* ---- olculer ekran yuksekliginden turetilir ---- */
function olcu(){
  var h = window.innerHeight || 732;
  var rol = Math.round(h/24), isim = Math.round(h/34);
  var lt = Math.round(h/32), ss = Math.round(h/42);
  var satir = h/2;
  var cerceve = 10 + 8 + 18;
  var metin = rol*1.1 + isim*1.2 + lt*1.15 + ss*1.05 + 10;
  var fh = Math.max(120, Math.round(satir - cerceve - metin));
  return { rol:rol, isim:isim, lt:lt, ss:ss, fh:fh, fw:Math.round(fh*200/420),
           eksi:Math.round(h/17), pad:Math.round(h/168) };
}

function litre(ml){
  var v = ml/1000;
  var s = (Math.round(v*10)===v*10) ? v.toFixed(1) : v.toFixed(2);
  return s.replace('.', ',');
}

/* ---- su: dalgali ust kenar, siluete kirpilir ---- */
function suYolu(ust, alt, o){
  if (o <= 0) return '';
  if (o >= 1) return 'M -20,'+(ust-25)+' L 220,'+(ust-25)+' L 220,430 L -20,430 Z';
  var y = alt - o*(alt-ust), a = 8;
  return 'M -20,'+y+' q 27.5,'+(-a)+' 55,0 t 55,0 t 55,0 t 55,0 t 55,0 L 240,430 L -20,430 Z';
}

function siluet(tip, o, uid, w, h){
  var f = SEKILLER[tip] || SEKILLER.man;
  var sw = Math.max(5, Math.round(6.5*200/Math.max(60,w)));
  var su = suYolu(f.ust, f.alt, o);
  return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 200 420">'
    + '<defs><clipPath id="c'+uid+'"><path d="'+f.d+'"/></clipPath></defs>'
    + '<path d="'+f.d+'" fill="#fff" stroke="#000" stroke-width="'+sw+'" stroke-linejoin="round"/>'
    + (su ? '<path d="'+su+'" fill="#000" clip-path="url(#c'+uid+')"/>' : '')
    + '<path d="'+f.d+'" fill="none" stroke="#000" stroke-width="'+sw+'" stroke-linejoin="round"/>'
    + '</svg>';
}

function ciz(){
  var L = olcu(), g = document.getElementById('g').getElementsByTagName('tbody')[0];
  var h = '';
  for (var r=0; r<2; r++){
    h += '<tr>';
    for (var c=0; c<2; c++){
      var p = KISILER[r*2+c];
      if (!p) { h += '<td></td>'; continue; }
      var n = durum.sayac[p.id] || 0, ml = n*p.sise;
      var o = Math.min(1, ml/p.hedef), bitti = ml >= p.hedef;
      h += '<td><div class="h">'
        + '<div class="k'+(bitti?' bitti':'')+'" data-id="'+p.id+'" data-yon="1">'
        +   '<span class="rol" style="font-size:'+L.rol+'px">'+p.rol+'</span>'
        +   '<span class="isim" style="font-size:'+L.isim+'px">'+p.isim+'</span>'
        +   siluet(p.tip, o, p.id, L.fw, L.fh)
        +   '<span class="lt" style="font-size:'+L.lt+'px">'+litre(ml)+' / '+litre(p.hedef)+' L'+(bitti?' &nbsp;\\u2713':'')+'</span>'
        +   '<span class="ss" style="font-size:'+L.ss+'px">'+n+' \\u015fi\\u015fe</span>'
        + '</div>'
        + '<div class="eksi" data-id="'+p.id+'" data-yon="-1" style="top:'+(L.pad+5)+'px;right:'+(L.pad+5)+'px;'
        +   'width:'+L.eksi+'px;height:'+L.eksi+'px;line-height:'+(L.eksi-6)+'px;font-size:'+Math.round(L.eksi*0.62)+'px">\\u2212</div>'
        + '</div></td>';
    }
    h += '</tr>';
  }
  g.innerHTML = h;
}

/* ---- adres cubugunu gizlemeye calis ---- */
function gizle(){ try { window.scrollTo(0,2); } catch(e){} }
var tamDenendi = false;
function tamEkran(){
  if (tamDenendi) return; tamDenendi = true;
  var e = document.documentElement;
  try { if (e.requestFullscreen) e.requestFullscreen();
        else if (e.webkitRequestFullscreen) e.webkitRequestFullscreen(); } catch(x){}
}

/* ---- dokunuslar ---- */
function dokun(ev){
  var t = ev.target;
  while (t && t !== document.body && !t.getAttribute('data-id')) t = t.parentNode;
  if (!t || !t.getAttribute) return;
  var id = t.getAttribute('data-id'); if (!id) return;
  var yon = parseInt(t.getAttribute('data-yon'), 10) || 1;
  ev.preventDefault(); ev.stopPropagation();
  tamEkran();
  /* gun dondu mu — her dokunusta kontrol */
  if (durum.gun !== bugun()) durum = bosDurum();
  var v = (durum.sayac[id] || 0) + yon;
  durum.sayac[id] = v < 0 ? 0 : v;
  yaz(durum);
  ciz(); gizle();
}
document.addEventListener('click', dokun, false);

/* ---- ilk cizim + gun donumu bekcisi ---- */
ciz();
setTimeout(gizle, 60);
window.addEventListener('load', function(){ setTimeout(gizle, 150); });
window.addEventListener('resize', function(){ ciz(); });
setInterval(function(){
  if (durum.gun !== bugun()) { durum = bosDurum(); yaz(durum); ciz(); }
}, 60000);
</script></body></html>`;

fs.writeFileSync('./kindle/supanosu/pano.html', html);
console.log('kindle/supanosu/pano.html yazildi:', html.length, 'bayt');
console.log('kisiler:', KISILER.map(k => k.rol + '/' + k.isim + ' ' + k.sise + 'ml x' + (k.hedef / k.sise)).join(' | '));
