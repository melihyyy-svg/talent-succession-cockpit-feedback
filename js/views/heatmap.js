/* heatmap.js — Ekran: Yedekleme Yönetimi (Firma × Seviye açık matrisi)
   UI migration Faz 2 — mockup #2 "Yedekleme Yönetimi" görsel diline taşındı.

   Firma × Seviye kırılımında yedekleme riski / Göreve Hazır Yedek açığı yoğunluğu.
   YALNIZCA mevcut positions/backups verisi ve mevcut hesap fonksiyonları (risk,
   aciliyet, hasBackup, positionHasReady) üzerinden AGREGASYON.

   Migration'da DEĞİŞMEYENLER: lens tanımları ve yüklemleri, _cellStat/_cellTone eşikleri,
   _criticalGapCount, öncelik listesi sıralaması ve drill-down (openInDetailContext).
   Yeni veri/skor/AI yok; gizli "health score" üretilmez; zaman bazlı hazırlık kademesi
   (1-3 yıl / 3+ yıl) kaynakta bulunmadığından ÜRETİLMEZ. N+1 / raporlama hattı gösterilmez. */

const SEVIYE_ORDER = ["Başkan / GM", "Direktör / GMY", "Müdür"];

/* Lens tanımları — her biri mevcut bir yüklemin grup içi sayımıdır. */
const HEAT_LENSES = {
  gap: {
    label:"Kritik Göreve Hazır Yedek Açığı", unit:"kritik açık", higherWorse:true,
    desc:"ACİL veya YÜKSEK olup Göreve Hazır Yedeği bulunmayan pozisyonların oranı ve sayısı.",
    metric:p => C.HIGH_RISK.includes(String(p[C.URGENCY]).trim()) && !positionHasReady(p),
  },
  coverage: {
    label:"Göreve Hazır Coverage", unit:"korunaklı", higherWorse:false,
    desc:"En az bir Göreve Hazır Yedeği bulunan pozisyonların oranı.",
    metric:p => positionHasReady(p),
  },
  nobackup: {
    label:"Tanımlı Yedek Açığı", unit:"yedeksiz", higherWorse:true,
    desc:"Tanımlı yedeği olmayan pozisyonların oranı ve sayısı.",
    metric:p => !hasBackup(p),
  },
  highrisk: {
    label:"Yüksek Risk Yoğunluğu", unit:"yüksek riskli", higherWorse:true,
    desc:"Yüksek risk (ACİL + YÜKSEK) pozisyonların oranı ve sayısı.",
    metric:p => C.HIGH_RISK.includes(String(p[C.URGENCY]).trim()),
  },
};

/* Filtre durumu — mockup #2'deki kompakt tek-seçim kontrolleri (varsayılan "Tümü").
   HEAT_ALL sentinel'i "filtre yok" anlamına gelir. */
const HEAT_ALL = "__all__";
const _heatState = { lens:"gap", firma:HEAT_ALL, seviye:HEAT_ALL, criticalOnly:false };

/* Kompakt filtre alanı (ortak filter-bar dili). */
function _heatSelect(id, label, options, value){
  const opts = [`<option value="${HEAT_ALL}"${value===HEAT_ALL?" selected":""}>Tümü</option>`]
    .concat(options.map(o => `<option value="${esc(o)}"${value===o?" selected":""}>${esc(o)}</option>`))
    .join("");
  return `<div class="fbar-field"><label for="${id}">${esc(label)}</label>
    <select id="${id}" class="fbar-select" size="1">${opts}</select></div>`;
}

/* Firma listesi (satır) ve Seviye listesi (sütun) — mevcut veriden. */
function _heatAxes(){
  const firmas = [...new Set(DATA.positions.filter(p=>!isBlank(p["Firma"]))
    .map(p=>String(p["Firma"]).trim()))].sort((a,b)=>a.localeCompare(b,"tr"));
  const present = new Set(DATA.positions.map(p=>String(p["Seviye"]).trim()));
  const seviyes = SEVIYE_ORDER.filter(s=>present.has(s))
    .concat([...present].filter(s=>s && !SEVIYE_ORDER.includes(s)).sort((a,b)=>a.localeCompare(b,"tr")));
  return {firmas, seviyes};
}

function _group(firma, seviye){
  return DATA.positions.filter(p =>
    String(p["Firma"]).trim()===firma && String(p["Seviye"]).trim()===seviye);
}

/* Bir grubun aktif lense göre özeti. */
function _cellStat(group, lens){
  const total = group.length;
  const count = group.filter(lens.metric).length;
  const ratio = total ? count/total : 0;
  const risk = group.reduce((a,p)=>a + (Number.isNaN(num(p[C.RISK_TOTAL]))?0:num(p[C.RISK_TOTAL])), 0);
  return {total, count, ratio, risk};
}

/* Kritik gap (varsayılan kavram) — "yalnızca kritik açık" filtresi için. */
function _criticalGapCount(group){
  return group.filter(p => C.HIGH_RISK.includes(String(p[C.URGENCY]).trim()) && !positionHasReady(p)).length;
}

function _cellTone(ratio, higherWorse, total){
  if(!total) return "none";
  if(higherWorse){
    if(ratio>=0.5) return "danger";
    if(ratio>=0.25) return "warning";
    return "success";            // düşük açık = sağlıklı
  }
  if(ratio>=0.5) return "success";
  if(ratio>=0.25) return "warning";
  return "danger";               // düşük coverage = zayıf
}

/* Bir grup için drill temsil pozisyonu (en öncelikli): aciliyet→risk sıralı ilk. */
function _repIndex(group){
  if(!group.length) return null;
  const rep = sortByUrgencyThenRisk(group)[0];
  return DATA.positions.indexOf(rep);
}

/* Grup liste sıralaması: ACİL → YÜKSEK → Toplam Risk azalan → pozisyon adı alfabetik. */
function _sortGroupList(arr){
  const rank = u => { const i=["ACİL","YÜKSEK"].indexOf(String(u).trim()); return i<0?2:i; };
  return [...arr].sort((a,b)=>{
    const ra=rank(a[C.URGENCY]), rb=rank(b[C.URGENCY]);
    if(ra!==rb) return ra-rb;
    const xa=num(a[C.RISK_TOTAL]), xb=num(b[C.RISK_TOTAL]);
    const da=Number.isNaN(xa)?-Infinity:xa, db=Number.isNaN(xb)?-Infinity:xb;
    if(db!==da) return db-da;
    return String(a["Pozisyon"]).localeCompare(String(b["Pozisyon"]),"tr");
  });
}

let _heatUpdate = () => {};

function renderHeatmap(el){
  const axes = _heatAxes();
  const firmaOpts = axes.firmas, seviyeOpts = axes.seviyes;

  el.innerHTML = `
    <header class="pg-head">
      <div class="pg-head-main">
        <h2 class="pg-title">Yedekleme Yönetimi</h2>
        <p class="pg-lede">Risk ve Göreve Hazır Yedek açığının şirket ve seviye bazında
          yoğunlaştığı alanları inceleyin.</p>
      </div>
      <div class="pg-meta">
        <span class="pg-pill">${DATA.positions.length} pozisyon</span>
        ${isBlank(DATA.meta.generated_at) ? ""
          : `<span class="pg-pill">Veri tarihi: ${esc(DATA.meta.generated_at)}</span>`}
      </div>
    </header>

    <div class="fbar" id="heat_controls">
      <div class="fbar-field"><label for="heat_lens">Görünüm</label>
        <select id="heat_lens" class="fbar-select" size="1">
          ${Object.entries(HEAT_LENSES).map(([k,l])=>
            `<option value="${k}"${k===_heatState.lens?" selected":""}>${esc(l.label)}</option>`).join("")}
        </select></div>
      ${_heatSelect("heat_firma","Firma", firmaOpts, _heatState.firma)}
      ${_heatSelect("heat_seviye","Seviye", seviyeOpts, _heatState.seviye)}
      <div class="fbar-actions">
        <label class="fbar-toggle" title="Yalnızca kritik açık taşıyan grupları göster">
          <input type="checkbox" id="heat_crit" ${_heatState.criticalOnly?"checked":""}>
          Yalnızca kritik açık</label>
        <button class="fbar-clear" id="heat_reset">Filtreleri temizle</button>
      </div>
    </div>

    ${note("info", `Bu görünüm mevcut risk, aciliyet, tanımlı yedek ve Göreve Hazır verilerinin
      şirket/seviye bazında gruplanmış özetidir. Gizli bileşik skor üretilmez; gerçek N+1 /
      raporlama hattı gösterilmez. Nihai değerlendirme yönetici ve İK kalibrasyonunda yapılır.`)}

    <section class="card hm-card">
      <div class="card-head">
        <h3 class="card-title" id="heat_lens_title"></h3>
        <span class="card-hint" id="heat_scope"></span>
      </div>
      <div class="hm-lens-desc caption" id="heat_lens_desc"></div>
      <div id="heat_legend" class="hm-legend"></div>
      <div id="heat_grid"></div>
    </section>

    <section class="card">
      <div class="card-head">
        <h3 class="card-title">Öncelikli İncelenecek Alanlar</h3>
        <span class="card-hint">Açık sayısı ve oranına göre; önceliklendirme kalibrasyonda değerlendirilir</span>
      </div>
      <div id="heat_priority"></div>
    </section>
  `;

  const gridEl = document.getElementById("heat_grid");
  const legendEl = document.getElementById("heat_legend");
  const prioEl = document.getElementById("heat_priority");
  const lensTitleEl = document.getElementById("heat_lens_title");
  const lensDescEl = document.getElementById("heat_lens_desc");
  const scopeEl = document.getElementById("heat_scope");

  _heatUpdate = function(){
    const lens = HEAT_LENSES[_heatState.lens];
    let firmas = axes.firmas.filter(f => _heatState.firma === HEAT_ALL || f === _heatState.firma);
    let seviyes = axes.seviyes.filter(s => _heatState.seviye === HEAT_ALL || s === _heatState.seviye);

    // Yalnızca kritik açık taşıyan gruplar -> ilgili firma satırlarını sınırla
    if(_heatState.criticalOnly){
      firmas = firmas.filter(f => seviyes.some(s => _criticalGapCount(_group(f,s))>0));
    }

    // --- Bölüm başlığı + kapsam + lens açıklaması ---
    const hw = lens.higherWorse;
    lensTitleEl.textContent = lens.label;
    lensDescEl.textContent = lens.desc;
    scopeEl.textContent = `${firmas.length} firma × ${seviyes.length} seviye`;

    // --- Legend: eşikler mevcut _cellTone kurallarıyla birebir (yeni eşik üretilmez) ---
    legendEl.innerHTML = (hw
      ? `<span class="chip t-danger">Yüksek oran · %50 ve üzeri açık</span>
         <span class="chip t-warning">Orta · %25–50 açık</span>
         <span class="chip t-success">Düşük · %25 altı</span>`
      : `<span class="chip t-success">Yüksek oran · %50 ve üzeri korunaklı</span>
         <span class="chip t-warning">Orta · %25–50</span>
         <span class="chip t-danger">Düşük · %25 altı</span>`)
      + `<span class="chip t-neutral">Kayıt yok</span>`;

    // --- Matris (Firma satırı × Seviye sütunu) ---
    if(!firmas.length || !seviyes.length){
      gridEl.innerHTML = emptyState("Seçili filtrelerle gösterilecek grup yok. Filtreleri temizleyip yeniden deneyin.");
    } else {
      let html = `<div class="hm-wrap"><table class="hm-table">
        <thead><tr><th scope="col" class="hm-corner">Firma / Seviye</th>`;
      seviyes.forEach(s => html += `<th scope="col">${esc(s)}</th>`);
      html += `</tr></thead><tbody>`;
      firmas.forEach(f => {
        html += `<tr><th scope="row" class="hm-rowhead">${esc(f)}</th>`;
        seviyes.forEach(s => {
          const g = _group(f,s);
          const st = _cellStat(g, lens);
          const tone = _cellTone(st.ratio, hw, st.total);
          if(!st.total){
            html += `<td class="hm-cell t-none" data-label="${esc(s)}">
              <span class="hm-empty">Kayıt yok</span></td>`;
          } else {
            const idx = _repIndex(g);
            html += `<td class="hm-cell t-${tone}" data-label="${esc(s)}">
              <button class="hm-cell-btn" data-firma="${esc(f)}" data-seviye="${esc(s)}" data-rep="${idx}"
                  aria-label="${esc(f)} · ${esc(s)}: ${st.count} ${esc(lens.unit)}, ${st.total} pozisyon içinde — pozisyonları incele">
                <span class="hm-num">${st.count}</span>
                <span class="hm-unit">${esc(lens.unit)}</span>
                <span class="hm-ratio">%${trPct(100*st.ratio)}</span>
                <span class="hm-total">${st.total} pozisyonu içerir</span>
              </button></td>`;
          }
        });
        html += `</tr>`;
      });
      html += `</tbody></table></div>
        <div class="caption">Renk tek başına anlam taşımaz; her hücrede sayı, oran ve kapsam görünür.</div>`;
      gridEl.innerHTML = html;
    }

    // --- Öncelik listesi (aktif lense göre) ---
    const groups = [];
    firmas.forEach(f => seviyes.forEach(s => {
      const g = _group(f,s);
      if(!g.length) return;
      const st = _cellStat(g, lens);
      const gap = _criticalGapCount(g);
      const ready = g.filter(positionHasReady).length;
      const nb = g.filter(p=>!hasBackup(p)).length;
      groups.push({f, s, g, st, gap, ready, nb});
    }));
    // higherWorse: dikkat = count desc; coverage: dikkat = açık (total-count) desc
    const attn = o => HEAT_LENSES[_heatState.lens].higherWorse ? o.st.count : (o.st.total - o.st.count);
    groups.sort((a,b)=> attn(b)-attn(a) || b.st.ratio-a.st.ratio || b.st.risk-a.st.risk);
    const shown = groups.filter(o => (_heatState.criticalOnly ? o.gap>0 : true)).slice(0,12);

    if(!shown.length){
      prioEl.innerHTML = emptyState("Seçili kapsam/filtre ile öncelikli alan yok.");
    } else {
      const cols = [
        {key:"f",label:"Firma",fmt:v=>v},
        {key:"s",label:"Seviye",fmt:v=>v},
        {key:"gap",label:"Kritik açık / toplam",rawFmt:(v,r)=>`${r.gap} / ${r.st.total}`},
        {key:"cov",label:"Göreve Hazır coverage",rawFmt:(v,r)=>`${r.ready}/${r.st.total} · %${trPct(100*(r.st.total?r.ready/r.st.total:0))}`},
        {key:"nb",label:"Tanımlı yedek açığı",rawFmt:(v,r)=>`${r.nb}`},
        {key:"act",label:"",rawFmt:(v,r)=>`<button class="btn secondary small" data-firma="${esc(r.f)}" data-seviye="${esc(r.s)}" data-rep="${_repIndex(r.g)}">Pozisyonları incele →</button>`},
      ];
      prioEl.innerHTML = buildTable(cols, shown, {mobileCard:true});
    }

    // Drill bağlama (hücre + öncelik listesi) — davranış migration'da değişmedi.
    gridEl.querySelectorAll(".hm-cell-btn[data-rep]").forEach(_wireHeatDrill);
    prioEl.querySelectorAll("[data-rep]").forEach(_wireHeatDrill);
  };

  function _wireHeatDrill(btn){
    btn.onclick = () => {
      const firma = btn.getAttribute("data-firma");
      const seviye = btn.getAttribute("data-seviye");
      const lens = HEAT_LENSES[_heatState.lens];
      const group = _group(firma, seviye);
      // Seçili Firma+Seviye+aktif lens koşuluna uyan TÜM pozisyonlar (mevcut yüklem).
      const matching = _sortGroupList(group.filter(lens.metric));
      const matchIndices = matching.map(p => DATA.positions.indexOf(p));
      const primary = matchIndices.length ? matchIndices[0] : _repIndex(group);
      if(primary == null || primary < 0) return;
      openInDetailContext({
        firma, seviye, lensLabel: lens.label,
        matchIndices, groupTotal: group.length, positionIndex: primary,
      });
    };
  }

  const $ = id => el.querySelector("#"+id);
  $("heat_lens").onchange   = e => { _heatState.lens = e.target.value; _heatUpdate(); };
  $("heat_firma").onchange  = e => { _heatState.firma = e.target.value; _heatUpdate(); };
  $("heat_seviye").onchange = e => { _heatState.seviye = e.target.value; _heatUpdate(); };
  $("heat_crit").onchange   = e => { _heatState.criticalOnly = e.target.checked; _heatUpdate(); };
  $("heat_reset").onclick = () => {
    _heatState.lens = "gap"; _heatState.criticalOnly = false;
    _heatState.firma = HEAT_ALL; _heatState.seviye = HEAT_ALL;
    $("heat_lens").value = "gap";
    $("heat_firma").value = HEAT_ALL;
    $("heat_seviye").value = HEAT_ALL;
    $("heat_crit").checked = false;
    _heatUpdate();
  };
  _heatUpdate();
}
