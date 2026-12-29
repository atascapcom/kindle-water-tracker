// ---------------------------------------------------------------------------
// Builds the single-file panel that runs on the Kindle by itself.
//
// Input:  config.js (people, words) and figures.js (shapes)
// Output: kindle/watertracker/panel.html (no server, no network)
//
// The page script is deliberately old-style JavaScript: it has to run in the
// Kindle's own browser.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import { PEOPLE, TEXT } from './config.js';
import { FIGURES } from './figures.js';

if (PEOPLE.length > 4) throw new Error('config.js: at most 4 people fit on the panel');

const html = `<!DOCTYPE html>
<html lang="${TEXT.lang}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TEXT.title}</title>
<style>
*{margin:0;padding:0;-webkit-box-sizing:border-box;box-sizing:border-box}
html,body{width:100%;height:100%;background:#fff;color:#000;
  font-family:Helvetica,Arial,sans-serif;-webkit-text-size-adjust:none;
  overflow:hidden;-webkit-user-select:none;user-select:none}
#g{width:100%;border-collapse:collapse}
#g td{width:50%;padding:5px;vertical-align:top}
.cell{position:relative}
.card{display:block;width:100%;background:#fff;color:#000;border:4px solid #000;
   border-radius:12px;text-align:center;padding:8px 4px 10px;cursor:pointer}
.card.done{border-width:9px;padding:3px 0 5px}
.role{display:block;font-weight:bold;letter-spacing:2px;line-height:1.1}
.name{display:block;line-height:1.2}
.liters{display:block;font-weight:bold;margin-top:4px;line-height:1.15}
.count{display:block;line-height:1.05}
.minus{position:absolute;background:#fff;color:#000;border:3px solid #000;
      border-radius:8px;text-align:center;font-weight:bold;cursor:pointer}
svg{display:block;margin:4px auto 0}
</style></head><body>
<table id="g" cellpadding="0" cellspacing="0"><tbody></tbody></table>
<div style="height:14px"></div>
<script>
var PEOPLE = ${JSON.stringify(PEOPLE)};
var FIGURES = ${JSON.stringify(FIGURES)};
var TEXT = ${JSON.stringify(TEXT)};
var KEY = 'watertracker';

/* ---- day key: local date ---- */
function today(){
  var d = new Date(), p = function(n){ return (n<10?'0':'')+n; };
  return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
}

/* ---- state lives in the browser and resets ITSELF when the day changes ---- */
function emptyState(){
  var s = {}; for (var i=0;i<PEOPLE.length;i++) s[PEOPLE[i].id] = 0;
  return { day: today(), counts: s };
}
function load(){
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      var d = JSON.parse(raw);
      if (d && d.day === today() && d.counts) {
        var s = emptyState();
        for (var i=0;i<PEOPLE.length;i++){
          var id = PEOPLE[i].id;
          if (typeof d.counts[id] === 'number') s.counts[id] = d.counts[id];
        }
        return { day: d.day, counts: s.counts };
      }
    }
  } catch(e){}
  return emptyState();
}
function save(d){ try { localStorage.setItem(KEY, JSON.stringify(d)); } catch(e){} }

var state = load();
/* After a day change the screen is reset but the old record would stay in
   storage. Overwrite it now so storage and screen say the same thing. */
(function(){
  try {
    var raw = localStorage.getItem(KEY);
    if (!raw || JSON.parse(raw).day !== state.day) save(state);
  } catch(e) { save(state); }
})();

/* ---- all sizes follow from the screen height ---- */
function sizes(){
  var h = window.innerHeight || 732;
  var role = Math.round(h/24), name = Math.round(h/34);
  var liters = Math.round(h/32), count = Math.round(h/42);
  var row = h/2;
  var frame = 10 + 8 + 18;
  var text = role*1.1 + name*1.2 + liters*1.15 + count*1.05 + 10;
  var fh = Math.max(120, Math.round(row - frame - text));
  return { role:role, name:name, liters:liters, count:count, fh:fh, fw:Math.round(fh*200/420),
           minus:Math.round(h/17), pad:Math.round(h/168) };
}

function toLiters(ml){
  var v = ml/1000;
  var s = (Math.round(v*10)===v*10) ? v.toFixed(1) : v.toFixed(2);
  return s.replace('.', TEXT.decimal);
}

/* ---- water: wavy top edge, clipped to the figure ---- */
function waterPath(top, bottom, r){
  if (r <= 0) return '';
  if (r >= 1) return 'M -20,'+(top-25)+' L 220,'+(top-25)+' L 220,430 L -20,430 Z';
  var y = bottom - r*(bottom-top), a = 8;
  return 'M -20,'+y+' q 27.5,'+(-a)+' 55,0 t 55,0 t 55,0 t 55,0 t 55,0 L 240,430 L -20,430 Z';
}

function figure(type, r, uid, w, h){
  var f = FIGURES[type] || FIGURES.man;
  var sw = Math.max(5, Math.round(6.5*200/Math.max(60,w)));
  var water = waterPath(f.topY, f.botY, r);
  return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 200 420">'
    + '<defs><clipPath id="c'+uid+'"><path d="'+f.path+'"/></clipPath></defs>'
    + '<path d="'+f.path+'" fill="#fff" stroke="#000" stroke-width="'+sw+'" stroke-linejoin="round"/>'
    + (water ? '<path d="'+water+'" fill="#000" clip-path="url(#c'+uid+')"/>' : '')
    + '<path d="'+f.path+'" fill="none" stroke="#000" stroke-width="'+sw+'" stroke-linejoin="round"/>'
    + '</svg>';
}

function draw(){
  var L = sizes(), g = document.getElementById('g').getElementsByTagName('tbody')[0];
  var h = '';
  for (var r=0; r<2; r++){
    h += '<tr>';
    for (var c=0; c<2; c++){
      var p = PEOPLE[r*2+c];
      if (!p) { h += '<td></td>'; continue; }
      var n = state.counts[p.id] || 0, ml = n*p.bottleMl;
      var ratio = Math.min(1, ml/p.goalMl), done = ml >= p.goalMl;
      h += '<td><div class="cell">'
        + '<div class="card'+(done?' done':'')+'" data-id="'+p.id+'" data-step="1">'
        +   '<span class="role" style="font-size:'+L.role+'px">'+p.role+'</span>'
        +   '<span class="name" style="font-size:'+L.name+'px">'+p.name+'</span>'
        +   figure(p.figure, ratio, p.id, L.fw, L.fh)
        +   '<span class="liters" style="font-size:'+L.liters+'px">'+toLiters(ml)+' / '+toLiters(p.goalMl)+' L'+(done?' &nbsp;\\u2713':'')+'</span>'
        +   '<span class="count" style="font-size:'+L.count+'px">'+n+' '+(n===1?TEXT.bottle:TEXT.bottles)+'</span>'
        + '</div>'
        + '<div class="minus" data-id="'+p.id+'" data-step="-1" style="top:'+(L.pad+5)+'px;right:'+(L.pad+5)+'px;'
        +   'width:'+L.minus+'px;height:'+L.minus+'px;line-height:'+(L.minus-6)+'px;font-size:'+Math.round(L.minus*0.62)+'px">\\u2212</div>'
        + '</div></td>';
    }
    h += '</tr>';
  }
  g.innerHTML = h;
}

/* ---- try to hide the address bar ---- */
function hideBar(){ try { window.scrollTo(0,2); } catch(e){} }
var triedFullscreen = false;
function fullscreen(){
  if (triedFullscreen) return; triedFullscreen = true;
  var e = document.documentElement;
  try { if (e.requestFullscreen) e.requestFullscreen();
        else if (e.webkitRequestFullscreen) e.webkitRequestFullscreen(); } catch(x){}
}

/* ---- taps ---- */
function tap(ev){
  var t = ev.target;
  while (t && t !== document.body && !t.getAttribute('data-id')) t = t.parentNode;
  if (!t || !t.getAttribute) return;
  var id = t.getAttribute('data-id'); if (!id) return;
  var step = parseInt(t.getAttribute('data-step'), 10) || 1;
  ev.preventDefault(); ev.stopPropagation();
  fullscreen();
  /* has the day changed? checked on every tap */
  if (state.day !== today()) state = emptyState();
  var v = (state.counts[id] || 0) + step;
  state.counts[id] = v < 0 ? 0 : v;
  save(state);
  draw(); hideBar();
}
document.addEventListener('click', tap, false);

/* ---- first draw + midnight watcher ---- */
draw();
setTimeout(hideBar, 60);
window.addEventListener('load', function(){ setTimeout(hideBar, 150); });
window.addEventListener('resize', function(){ draw(); });
setInterval(function(){
  if (state.day !== today()) { state = emptyState(); save(state); draw(); }
}, 60000);
</script></body></html>`;

fs.writeFileSync(new URL('./kindle/watertracker/panel.html', import.meta.url), html);
console.log('kindle/watertracker/panel.html written:', html.length, 'characters');
for (const p of PEOPLE) console.log(`  ${p.role} ${p.name}: ${p.bottleMl} ml x ${p.goalMl / p.bottleMl}`);
