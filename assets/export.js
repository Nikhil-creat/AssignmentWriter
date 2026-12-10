(() => {
  const $ = id => document.getElementById(id);
  const save = (data, type, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const png = svg => new Promise(res => { const b = svg.viewBox.baseVal, r = svg.getBoundingClientRect(), w = b?.width || r.width || 600, h = b?.height || r.height || 400, c = svg.cloneNode(true), i = new Image();
    c.setAttribute('width', w); c.setAttribute('height', h);
    i.onload = () => { const v = document.createElement('canvas'), k = Math.min(1, 600 / w); v.width = w * 2; v.height = h * 2; const g = v.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, v.width, v.height); g.drawImage(i, 0, 0, v.width, v.height);
      try { const o = new Image(); o.src = v.toDataURL(); o.width = w * k; o.height = h * k; res(o); } catch { res(null); } };
    i.onerror = () => res(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c)); });
  async function word() {
    const live = $('preview'), copy = live.cloneNode(true), from = [...live.querySelectorAll('svg')], to = [...copy.querySelectorAll('svg')];
    for (let n = 0; n < from.length; n++) { const img = await png(from[n]); if (img) to[n].replaceWith(img); }
    save('\ufeff<html><meta charset="utf-8"><style>body{font-family:Calibri}table{border-collapse:collapse}td,th{border:1px solid #000;padding:4px}</style><body>' + copy.innerHTML + '</body></html>', 'application/msword', 'answer-sheet.doc');
  }
  document.querySelector('.xp').addEventListener('click', e => { const x = e.target.dataset.x, md = $('markdown-input').value;
    if (x === 'pdf') $('b-print').click(); else if (x === 'doc') word(); else if (x === 'md') save(md, 'text/markdown', 'answer-sheet.md');
    else if (x === 'copy') navigator.clipboard.writeText(md).then(() => { e.target.textContent = 'Copied'; }); });
})();
