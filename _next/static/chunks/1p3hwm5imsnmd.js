(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,10580,47681,a=>{"use strict";var b=a.i(12238),c=a.i(37654);function d(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function e(){return new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}function f(a,b=!1){return`
    @page {
      size: A4 portrait;
      margin: ${a?"8mm 9mm 9mm 9mm":"10mm 10mm 11mm 10mm"};
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: ${a?"9px":"9.6px"};
      line-height: 1.38;
    }

    .doc-shell {
      width: 100%;
    }

    /* Official IMR Letterhead */
    .letterhead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding-bottom: ${a?"7px":"9px"};
      border-bottom: 2.5px solid #0f172a;
      position: relative;
    }

    .letterhead::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -2.5px;
      width: 118px;
      height: 2.5px;
      background: #ea580c;
    }

    .brand-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-logo {
      height: ${a?"64px":"70px"};
      width: auto;
      object-fit: contain;
      display: block;
    }

    .brand-name {
      font-family: Georgia, "Times New Roman", serif;
      font-size: ${a?"17.5px":"19px"};
      font-weight: 700;
      color: #13184e;
      letter-spacing: -0.015em;
      line-height: 1.1;
    }

    .brand-sub {
      font-size: 9.2px;
      font-weight: 600;
      color: #475569;
      margin-top: 2px;
    }

    .brand-tag {
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ea580c;
      margin-top: 2px;
    }

    .brand-right {
      text-align: right;
      font-size: 8.6px;
      color: #334155;
      line-height: 1.45;
    }

    .brand-right strong {
      color: #0f172a;
      font-weight: 700;
    }

    /* Document Banner */
    .doc-banner {
      margin-top: ${a?"8px":"10px"};
      padding: ${a?"7px 10px":"9px 12px"};
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-left: 3.5px solid #ea580c;
      border-radius: 6px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }

    .doc-kicker {
      font-size: 8.4px;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: #ea580c;
    }

    .doc-title {
      font-family: Georgia, "Times New Roman", serif;
      font-size: ${a?"15.5px":"17px"};
      font-weight: 600;
      color: #0f172a;
      margin: 2px 0 3px 0;
      line-height: 1.16;
    }

    .doc-summary {
      font-size: 9px;
      color: #475569;
      margin: 0;
    }

    .doc-meta {
      text-align: right;
      white-space: nowrap;
      font-size: 8.4px;
      color: #64748b;
      font-variant-numeric: tabular-nums;
    }

    .doc-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 999px;
      background: #fff7ed;
      border: 1px solid #fed7aa;
      color: #c2410c;
      font-weight: 700;
      font-size: 8.4px;
      margin-bottom: 3px;
    }

    /* Specification Tables (A4 Portrait Safe — Never Clips) */
    .table-block {
      margin-top: ${a?"8px":"11px"};
    }

    .table-header-group {
      break-after: avoid;
      page-break-after: avoid;
    }

    .table-heading {
      font-family: Georgia, "Times New Roman", serif;
      font-size: ${a?"11.2px":"12px"};
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 1px 0;
    }

    .table-subtitle {
      font-size: 8.3px;
      color: #64748b;
      margin: 0 0 4px 0;
    }

    table.spec-table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #cbd5e1;
      font-variant-numeric: tabular-nums;
      font-size: ${b?"7.4px":a?"8px":"8.5px"};
      table-layout: auto;
    }

    table.spec-table thead {
      display: table-header-group;
    }

    table.spec-table thead th {
      background: #0f172a;
      color: #ffffff;
      font-weight: 600;
      text-align: left;
      padding: ${b?"3.5px 4px":a?"4px 5px":"5px 6px"};
      border: 1px solid #1e293b;
      line-height: 1.16;
      vertical-align: bottom;
      word-break: break-word;
    }

    table.spec-table tbody td {
      padding: ${b?"3px 4px":a?"3.5px 5px":"4px 6px"};
      border: 1px solid #e2e8f0;
      vertical-align: top;
      color: #0f172a;
      line-height: 1.24;
      word-break: break-word;
    }

    table.spec-table tbody tr:nth-child(even) td {
      background: #f8fafc;
    }

    table.spec-table tbody tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .grade-cell {
      font-weight: 700;
      color: #c2410c !important;
      background: #fff7ed !important;
      min-width: 68px;
    }

    .on-request {
      color: #94a3b8 !important;
      font-style: italic;
    }

    /* Product Sheet Hero & Highlights */
    .product-overview-grid {
      margin-top: 10px;
      display: grid;
      grid-template-columns: 1fr 150px;
      gap: 12px;
      align-items: start;
      break-inside: avoid;
    }

    .product-overview-grid.no-img {
      grid-template-columns: 1fr;
    }

    .product-thumb {
      width: 150px;
      height: 112px;
      object-fit: cover;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      display: block;
    }

    .highlights-grid {
      margin-top: 10px;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
      break-inside: avoid;
    }

    .highlight-box {
      padding: 7px 9px;
      border-radius: 6px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
    }

    .highlight-label {
      font-size: 8px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748b;
    }

    .highlight-val {
      margin-top: 2px;
      font-size: 9.5px;
      font-weight: 700;
      color: #0f172a;
    }

    .industry-chips {
      margin-top: 8px;
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }

    .ind-chip {
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 8px;
      font-weight: 600;
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      color: #334155;
    }

    .ind-chip.primary {
      background: #0f172a;
      border-color: #0f172a;
      color: #ffffff;
    }

    /* Full Catalogue Styling */
    .cat-section {
      margin-top: 12px;
    }

    .cat-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
      padding: 5px 9px;
      background: #0f172a;
      color: #ffffff;
      border-radius: 6px;
      border-left: 3.5px solid #ea580c;
      break-after: avoid;
      page-break-after: avoid;
    }

    .cat-header-title {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 11.5px;
      font-weight: 600;
    }

    .cat-header-meta {
      font-size: 8px;
      color: #fdba74;
      font-weight: 700;
      white-space: nowrap;
    }

    .cat-desc {
      margin: 4px 2px 7px 2px;
      font-size: 8.5px;
      color: #475569;
      break-after: avoid;
      page-break-after: avoid;
    }

    .cat-items {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
    }

    .cat-card {
      padding: 7px 9px;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      background: #ffffff;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .cat-card-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 6px;
    }

    .cat-card-name {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 10px;
      font-weight: 700;
      color: #0f172a;
      line-height: 1.2;
    }

    .cat-card-pill {
      flex-shrink: 0;
      padding: 1.5px 6px;
      border-radius: 999px;
      background: #fff7ed;
      border: 1px solid #fed7aa;
      color: #c2410c;
      font-size: 7.4px;
      font-weight: 700;
      white-space: nowrap;
    }

    .cat-card-desc {
      margin: 4px 0 5px 0;
      font-size: 8.1px;
      color: #475569;
      line-height: 1.32;
    }

    .cat-card-specs {
      margin: 0;
      padding: 4px 0 0 0;
      border-top: 1px solid #f1f5f9;
      list-style: none;
      font-size: 7.8px;
      color: #334155;
    }

    .cat-card-specs li {
      margin-bottom: 1.5px;
    }

    .cat-card-specs strong {
      color: #0f172a;
    }

    /* Closing Block: Glues Features, Notes & Disclaimer Together */
    .closing-block {
      margin-top: ${a?"8px":"10px"};
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .notes-grid {
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 9px;
    }

    .notes-box {
      padding: ${a?"6px 9px":"8px 10px"};
      border-radius: 6px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
    }

    .notes-box.accent {
      background: #fff7ed;
      border-color: #fed7aa;
    }

    .notes-box h4 {
      font-family: Georgia, "Times New Roman", serif;
      font-size: ${a?"10px":"10.6px"};
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 3px 0;
    }

    .notes-box ul {
      margin: 0;
      padding-left: 13px;
    }

    .notes-box li {
      margin-bottom: 1.5px;
      color: #334155;
      font-size: ${a?"8.2px":"8.6px"};
      line-height: 1.28;
    }

    .notes-box p {
      margin: 0;
      color: #334155;
      font-size: ${a?"8.2px":"8.6px"};
      line-height: 1.3;
    }

    /* Comparison Cards Grid (A4 Portrait) */
    .compare-grid {
      margin-top: 10px;
      display: grid;
      gap: 8px;
      align-items: start;
    }

    .compare-card {
      border: 1px solid #cbd5e1;
      border-radius: 7px;
      overflow: hidden;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .compare-card-head {
      background: #0f172a;
      color: #ffffff;
      padding: 6px 8px;
      border-bottom: 2.5px solid #ea580c;
    }

    .compare-card-sheet {
      font-size: 7.5px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #fdba74;
    }

    .compare-card-grade {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 11.5px;
      font-weight: 600;
      margin-top: 2px;
    }

    .compare-dl {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.9px;
      font-variant-numeric: tabular-nums;
    }

    .compare-dl td {
      padding: 4px 6px;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: top;
      word-break: break-word;
    }

    .compare-dl tr:nth-child(even) td {
      background: #f8fafc;
    }

    .compare-dl td.prop-name {
      color: #475569;
      font-weight: 600;
      width: 48%;
    }

    .compare-dl td.prop-val {
      color: #0f172a;
      font-weight: 600;
      text-align: right;
    }

    /* Official Footer Disclaimer — Glued to closing block */
    .doc-footer {
      margin-top: ${a?"6px":"8px"};
      padding-top: 5px;
      border-top: 1px solid #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 7.8px;
      color: #64748b;
      break-before: avoid;
      page-break-before: avoid;
    }

    .doc-footer strong {
      color: #0f172a;
    }
  `}function g(a){return`
    <header class="letterhead">
      <div class="brand-left">
        <img src="${d(a)}" alt="IMR Logo" class="brand-logo" />
        <div>
          <div class="brand-name">Industrial Minerals &amp; Refractories</div>
          <div class="brand-sub">Bhosari MIDC, Pune \xb7 Established ${b.L.establishedYear}</div>
          <div class="brand-tag">Symbol of Quality</div>
        </div>
      </div>
      <div class="brand-right">
        <div><strong>Head Office &amp; Works:</strong> ${d(b.L.address.line1)}, ${d(b.L.address.line2)}</div>
        <div><strong>Tel:</strong> ${d(b.L.phones.join(" / "))}</div>
        <div><strong>Email:</strong> ${d(b.L.email)} &nbsp;|&nbsp; <strong>Web:</strong> refractoryfirebricks.com</div>
      </div>
    </header>
  `}function h(a){return a.tables.map(a=>{let b=a.columns.map(a=>`<th>${d(a)}</th>`).join(""),c=a.rows.map(a=>{let b=a.cells.map((a,b)=>{let c,{text:e,isOnRequest:f}="As per grade / On request"===(c=a.trim())?{text:"On request",isOnRequest:!0}:{text:c.replace(/\(As per grade \/ On request\)/gi,"(On request)"),isOnRequest:!1},g=0===b?"grade-cell":f?"on-request":"";return`<td${g?` class="${g}"`:""}>${d(e)}</td>`}).join("");return`<tr>${b}</tr>`}).join("");return`
        <section class="table-block">
          <div class="table-header-group">
            <h3 class="table-heading">${d(a.heading)}</h3>
            ${a.subtitle?`<p class="table-subtitle">${d(a.subtitle)}</p>`:""}
          </div>
          <table class="spec-table">
            <thead><tr>${b}</tr></thead>
            <tbody>${c}</tbody>
          </table>
        </section>
      `}).join("")}function i(a,b){if("u"<typeof document)return;let c=document.title;document.title=b;let d=document.createElement("iframe");d.setAttribute("aria-hidden","true"),d.style.position="fixed",d.style.right="0",d.style.bottom="0",d.style.width="0",d.style.height="0",d.style.border="0",d.style.opacity="0",document.body.appendChild(d);let e=()=>{document.title=c,d.parentNode&&d.parentNode.removeChild(d)},f=d.contentDocument||d.contentWindow?.document;if(!f||!d.contentWindow){e(),window.print();return}f.open(),f.write(a),f.close();let g=()=>{let a=d.contentWindow;a?(a.onafterprint=e,a.focus(),a.print(),window.setTimeout(e,6e4)):e()},h=Array.from(f.images);if(0===h.length)return void window.setTimeout(g,120);let i=!1,j=()=>{i||(i=!0,window.setTimeout(g,120))},k=h.length;h.forEach(a=>{a.complete?k-=1:(a.addEventListener("load",()=>{(k-=1)<=0&&j()}),a.addEventListener("error",()=>{(k-=1)<=0&&j()}))}),k<=0?j():window.setTimeout(j,1200)}a.s(["M",0,function(a,h){let j=window.location.origin,k=`${j}/img/logo-color.png`,l=a.map(a=>{let b=h.filter(b=>b.categoryId===a.id);if(0===b.length)return"";let e=b.map(a=>{let b=a.technicalHighlights.slice(0,3).map(a=>`<li><strong>${d(a.label)}:</strong> ${d(a.value)}</li>`).join(""),e=a.industries.slice(0,4).map(a=>c.d.find(b=>b.key===a)?.label??a).join(" · ");return`
            <article class="cat-card">
              <div class="cat-card-top">
                <div class="cat-card-name">${String(a.id).padStart(2,"0")}. ${d(a.name)}</div>
                <span class="cat-card-pill">${d(a.applicationPill)}</span>
              </div>
              <p class="cat-card-desc">${d(a.shortDescription)}</p>
              <ul class="cat-card-specs">
                ${b}
                ${e?`<li><strong>Industries:</strong> ${d(e)}</li>`:""}
              </ul>
            </article>
          `}).join("");return`
        <section class="cat-section">
          <div class="cat-header">
            <span class="cat-header-title">Group ${d(a.indexLabel)} \xb7 ${d(a.title)}</span>
            <span class="cat-header-meta">${b.length} ${1===b.length?"Product Line":"Product Lines"}</span>
          </div>
          <p class="cat-desc">${d(a.description)}</p>
          <div class="cat-items">${e}</div>
        </section>
      `}).join("");i(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>IMR-Complete-Product-Catalogue</title>
  <style>${f(!0,!1)}</style>
</head>
<body>
  <div class="doc-shell">
    ${g(k)}

    <section class="doc-banner">
      <div>
        <div class="doc-kicker">Complete Industrial Product Catalogue</div>
        <h1 class="doc-title">Engineered Refractory, Insulation &amp; Foundry Solutions</h1>
        <p class="doc-summary">${h.length} specialized product lines across ${a.length} engineering category groups — manufactured, laboratory-verified, and supplied from Bhosari MIDC, Pune since ${b.L.establishedYear}.</p>
      </div>
      <div class="doc-meta">
        <div class="doc-badge">${h.length} Product Lines</div>
        <div>Issued: ${d(e())}</div>
      </div>
    </section>

    ${l}

    <div class="closing-block">
      <footer class="doc-footer">
        <div>
          <strong>Quotations &amp; Turnkey Lining Enquiries:</strong> ${d(b.L.address.line1)}, ${d(b.L.address.line2)} &nbsp;|&nbsp; Tel: ${d(b.L.phones.join(" / "))} &nbsp;|&nbsp; Email: ${d(b.L.email)}
        </div>
        <div style="white-space: nowrap;">
          <strong>IMR Pune</strong>
        </div>
      </footer>
    </div>
  </div>
</body>
</html>`,"IMR-Complete-Product-Catalogue")},"Q",0,function(a){let c=window.location.origin,j=`${c}/img/logo-color.png`,k=Math.max(...a.tables.map(a=>a.columns.length),0),l=a.tables.reduce((a,b)=>a+b.rows.length,0)>=11||a.tables.length>=2,m=a.salientFeatures.map(a=>`<li>${d(a)}</li>`).join(""),n=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>IMR-Datasheet-${d(a.number)}-${d(a.shortTitle)}</title>
  <style>${f(l,k>=8)}</style>
</head>
<body>
  <div class="doc-shell">
    ${g(j)}

    <section class="doc-banner">
      <div>
        <div class="doc-kicker">Technical Datasheet \xb7 No. ${d(a.number)} / 12</div>
        <h1 class="doc-title">${d(a.title)}</h1>
        <p class="doc-summary">${d(a.summary)}</p>
      </div>
      <div class="doc-meta">
        <div class="doc-badge">${d(a.categoryBadge)}</div>
        <div>Issued: ${d(e())}</div>
      </div>
    </section>

    ${h(a)}

    <div class="closing-block">
      <section class="notes-grid">
        <div class="notes-box">
          <h4>Salient Engineering Features</h4>
          <ul>${m}</ul>
        </div>
        <div class="notes-box accent">
          <h4>Application Notes &amp; Testing</h4>
          <p>${d(a.applicationNotes)}</p>
        </div>
      </section>

      <footer class="doc-footer">
        <div>
          <strong>Disclaimer:</strong> Values represent typical commercial production properties tested to Indian Standards (IS). Exact lot chemical/physical Manufacturer Test Certificate (MTC) is supplied with each consignment.
        </div>
        <div style="white-space: nowrap;">
          <strong>IMR Pune</strong> \xb7 ${d(b.L.email)}
        </div>
      </footer>
    </div>
  </div>
</body>
</html>`,o=a.shortTitle.replace(/[^a-zA-Z0-9]+/g,"-");i(n,`IMR-Datasheet-${a.number}-${o}`)},"m",0,function(a){if(0===a.length)return;let c=window.location.origin,h=`${c}/img/logo-color.png`,j=a.map(a=>{let b=a.pairs.slice(1).map(a=>`
          <tr>
            <td class="prop-name">${d(a.col)}</td>
            <td class="prop-val${"On request"===a.val?" on-request":""}">${d(a.val)}</td>
          </tr>
        `).join("");return`
        <div class="compare-card">
          <div class="compare-card-head">
            <div class="compare-card-sheet">Sheet ${d(a.sheetNumber)} \xb7 ${d(a.sheetTitle)}</div>
            <div class="compare-card-grade">${d(a.gradeLabel)}</div>
          </div>
          <table class="compare-dl">
            <tbody>${b}</tbody>
          </table>
        </div>
      `}).join("");i(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>IMR-Grade-Comparison</title>
  <style>${f(!0,!1)}</style>
</head>
<body>
  <div class="doc-shell">
    ${g(h)}

    <section class="doc-banner">
      <div>
        <div class="doc-kicker">Side-by-Side Technical Comparison</div>
        <h1 class="doc-title">Comparing ${a.length} Selected IMR Grades</h1>
        <p class="doc-summary">${d(a.map(a=>a.gradeLabel).join("  ·  "))}</p>
      </div>
      <div class="doc-meta">
        <div class="doc-badge">${a.length} Grades Selected</div>
        <div>Issued: ${d(e())}</div>
      </div>
    </section>

    <section class="compare-grid" style="grid-template-columns: repeat(${a.length}, minmax(0, 1fr));">
      ${j}
    </section>

    <footer class="doc-footer" style="margin-top: 10px;">
      <div>
        <strong>Note:</strong> Typical commercial production values tested to Indian Standards. Request a consolidated quote or batch MTC from our Bhosari MIDC engineering desk.
      </div>
      <div style="white-space: nowrap;">
        <strong>IMR Pune</strong> \xb7 ${d(b.L.primaryPhone)}
      </div>
    </footer>
  </div>
</body>
</html>`,`IMR-Comparison-${a.map(a=>a.gradeLabel.replace(/[^a-zA-Z0-9]+/g,"")).join("-vs-")}`)},"z",0,function(a,j,k){let l=window.location.origin,m=`${l}/img/logo-color.png`,n=a.image?`${l}${a.image}`:null,o=k?Math.max(...k.tables.map(a=>a.columns.length),0):0,p=!!(k&&k.tables.length>0),q=a.technicalHighlights.map(a=>`
      <div class="highlight-box">
        <div class="highlight-label">${d(a.label)}</div>
        <div class="highlight-val">${d(a.value)}</div>
      </div>
    `).join(""),r=a.industries.map(b=>{let e=c.d.find(a=>a.key===b)?.label??b,f="primary"===a.industryMatrix[b];return`<span class="ind-chip${f?" primary":""}">${d(e)}${f?" · Primary":""}</span>`}).join(""),s=k?k.salientFeatures.map(a=>`<li>${d(a)}</li>`).join(""):"",t=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>IMR-Product-${d(a.shortName)}</title>
  <style>${f(p,o>=8)}</style>
</head>
<body>
  <div class="doc-shell">
    ${g(m)}

    <section class="doc-banner">
      <div>
        <div class="doc-kicker">${d(j?`Group ${j.indexLabel} \xb7 ${j.title}`:"IMR Product Specification Sheet")}</div>
        <h1 class="doc-title">${d(a.name)}</h1>
        <p class="doc-summary">${d(a.shortDescription)}</p>
      </div>
      <div class="doc-meta">
        <div class="doc-badge">${d(a.applicationPill)}</div>
        <div>Issued: ${d(e())}</div>
      </div>
    </section>

    <section class="product-overview-grid${n?"":" no-img"}">
      <div>
        <p style="margin: 0; color: #334155; font-size: 9.4px; line-height: 1.48;">
          ${d(a.overview)}
        </p>
        ${r?`<div class="industry-chips">${r}</div>`:""}
      </div>
      ${n?`<img src="${d(n)}" alt="${d(a.imageAlt)}" class="product-thumb" />`:""}
    </section>

    ${q?`<section class="highlights-grid">${q}</section>`:""}

    ${p&&k?h(k):""}

    <div class="closing-block">
      ${k?`
        <section class="notes-grid">
          <div class="notes-box">
            <h4>Salient Engineering Features</h4>
            <ul>${s}</ul>
          </div>
          <div class="notes-box accent">
            <h4>Application Notes &amp; Testing</h4>
            <p>${d(k.applicationNotes)}</p>
          </div>
        </section>
      `:""}

      <footer class="doc-footer">
        <div>
          <strong>Enquiries &amp; Batch MTC:</strong> Contact our Bhosari MIDC engineering desk at <strong>${d(b.L.email)}</strong> or <strong>${d(b.L.primaryPhone)}</strong> for quotations, custom CAD shapes, and lot test certificates.
        </div>
        <div style="white-space: nowrap;">
          <strong>IMR Pune</strong>
        </div>
      </footer>
    </div>
  </div>
</body>
</html>`,u=a.shortName.replace(/[^a-zA-Z0-9]+/g,"-");i(t,`IMR-Product-Sheet-${u}`)}],10580);var j=a.i(43476),k=a.i(71645),l=a.i(88653),m=a.i(47634),n=a.i(72328);let o={Chemical:"Chemical Composition",Physical:"Physical & Mechanical",Thermal:"Thermal Performance",Application:"Application & Notes"};function p(a){let b=a.toLowerCase();return/al₂o₃|al2o3|fe₂o₃|fe2o3|mgo|cr₂o₃|cr2o3|sio₂|sio2|cao|na₂o|carbon|sic|zro₂|zro2|chemistry|chemical|acid resistance|water absorption/.test(b)?"Chemical":/p\.?c\.?e|rul|temp|plc|expansion|spalling|conductivity|sintering|thermal|use temp/.test(b)?"Thermal":/porosity|a\.?p\.?|density|b\.?d\.?|ccs|mor|strength|grading|thickness|dimensions|weight|size|water|working time|toluene|format|class|category|series|setting|grade|brand|product/.test(b)?"Physical":"Application"}function q(a){return/application|zone|benefit|advantage|detail|use|recommended|shape|parameter|factor|companion|mortar|material|working lining|safety|monolithics|target/i.test(a)}function r(a){return"As per grade / On request"===a.trim()?{display:"On request",isOnRequest:!0}:{display:a.replace(/\(As per grade \/ On request\)/gi,"(On request)"),isOnRequest:!1}}a.s(["f",0,function({table:a,sheetId:b,compareMode:c=!1,selectedCompareKeys:d,compareLimitReached:e=!1,onToggleCompare:f,searchQuery:g="",showGradeSelector:h=!1}){let i=(0,n.f)()??!1,[s,t]=(0,k.useState)("all"),u=a.rows.length>2,v="all"===s||a.rows.some(a=>a.id===s)?s:"all",w=(0,k.useMemo)(()=>"all"===v?a.rows:a.rows.filter(a=>a.id===v),[a.rows,v]),[x,y]=(0,k.useState)(a.rows[0]?.id??""),z=a.rows.find(a=>a.id===x)??a.rows[0],A=(0,k.useMemo)(()=>{if(a.columns.length<5)return[];let b=[];for(let c=1;c<a.columns.length;c++){let d=p(a.columns[c]),e=b[b.length-1];e&&e.group===d?e.span+=1:b.push({group:d,span:1})}return new Set(b.map(a=>a.group)).size>=2?b:[]},[a.columns]),B=(0,k.useMemo)(()=>a.rows.some(a=>a.cells.some(a=>a.toLowerCase().includes("on request"))),[a.rows]),C=(0,k.useMemo)(()=>{if(!z)return[];let b={Chemical:[],Physical:[],Thermal:[],Application:[]};return a.columns.slice(1).forEach((a,c)=>{let d=p(a),{display:e,isOnRequest:f}=r(z.cells[c+1]??"As per grade / On request");b[d].push({label:a,value:e,isReq:f})}),["Chemical","Physical","Thermal","Application"].map(a=>({key:a,title:o[a],items:b[a]})).filter(a=>a.items.length>0)},[z,a.columns]);return(0,j.jsxs)("div",{className:"space-y-3",children:[(0,j.jsxs)("div",{className:"flex flex-col gap-2.5",children:[(0,j.jsxs)("div",{children:[(0,j.jsx)("h3",{className:"font-display text-[19px] sm:text-[21px] font-medium tracking-tight text-[#0F172A]",children:a.heading}),a.subtitle&&(0,j.jsx)("p",{className:"font-body text-[12.5px] text-slate-500 mt-0.5",children:a.subtitle})]}),h&&u&&(0,j.jsxs)("div",{role:"tablist","aria-label":`Filter grades in ${a.heading}`,className:"hidden md:flex flex-wrap items-center gap-1.5 print:hidden",children:[(0,j.jsxs)("button",{type:"button",role:"tab","aria-selected":"all"===v,onClick:()=>t("all"),className:`h-7 px-3 rounded-full font-body text-[12px] font-semibold border transition-all cursor-pointer tabular-nums ${"all"===v?"bg-[#0F172A] text-white border-[#0F172A]":"bg-slate-50 text-slate-700 border-slate-200 hover:border-[#EA580C] hover:text-[#EA580C]"}`,children:["All Grades (",a.rows.length,")"]}),a.rows.map(c=>{let e=v===c.id,f=d?.has(`${b}:${a.id}:${c.id}`)??!1;return(0,j.jsxs)("button",{type:"button",role:"tab","aria-selected":e,onClick:()=>t(c.id),className:`h-7 px-3 rounded-full font-body text-[12px] font-semibold border transition-all cursor-pointer tabular-nums inline-flex items-center gap-1.5 ${e?"bg-[#EA580C] text-white border-[#EA580C]":f?"bg-orange-50 text-[#EA580C] border-[#EA580C]/70":"bg-white text-[#0F172A] border-slate-200 hover:border-[#EA580C] hover:text-[#EA580C]"}`,children:[f&&(0,j.jsx)("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${e?"bg-white":"bg-[#EA580C]"}`}),(0,j.jsx)("span",{children:c.gradeLabel})]},c.id)})]})]}),(0,j.jsx)("div",{className:"hidden md:block print:block relative rounded-2xl border border-slate-200/90 bg-white overflow-hidden",children:(0,j.jsx)("div",{className:"overflow-x-auto","data-lenis-prevent":!0,children:(0,j.jsxs)("table",{className:"w-full text-left border-collapse font-body tabular-nums",children:[(0,j.jsxs)("thead",{children:[A.length>0&&(0,j.jsxs)("tr",{className:"bg-slate-100/90 text-[11px] uppercase tracking-[0.06em] text-slate-600 border-b border-slate-200",children:[c&&(0,j.jsx)("th",{className:"py-1.5 px-2 w-10 text-center border-r border-slate-200/80 print:hidden"}),(0,j.jsx)("th",{className:"py-1.5 px-3 font-semibold text-[#0F172A] border-r border-slate-200/80",children:"Grade"}),A.map((a,b)=>(0,j.jsx)("th",{colSpan:a.span,className:"py-1.5 px-2.5 font-semibold text-center border-r last:border-r-0 border-slate-200/80",children:o[a.group]},`${a.group}-${b}`))]}),(0,j.jsxs)("tr",{className:"bg-[#F8FAFC] text-[#0F172A] border-b-2 border-[#0F172A] text-[12px] leading-tight",children:[c&&(0,j.jsx)("th",{className:"py-2.5 px-2 w-10 text-center font-semibold border-r border-slate-200/80 print:hidden",children:"Cmp"}),a.columns.map((a,b)=>{let c=q(a);return(0,j.jsx)("th",{className:`py-2.5 px-2.5 font-semibold align-bottom ${0===b?"sticky left-0 z-20 bg-[#F8FAFC] border-r border-slate-200/90 min-w-[132px] max-w-[175px]":c?"min-w-[165px]":"min-w-[68px]"}`,children:a},a)})]})]}),(0,j.jsx)("tbody",{className:"divide-y divide-slate-200/80 text-[13px]",children:w.map(h=>{let i=a.rows.findIndex(a=>a.id===h.id),k=`${b}:${a.id}:${h.id}`,l=d?.has(k)??!1,m=(a=>{let b=g.trim().toLowerCase();if(!b)return!1;let c=a.join(" ").toLowerCase();return c.includes(b)||c.replace(/×/g,"x").replace(/\s+/g,"").includes(b.replace(/×/g,"x").replace(/\s+/g,""))})(h.cells),n=!l&&e;return(0,j.jsxs)("tr",{className:`transition-colors ${l?"bg-orange-50/90":m?"bg-amber-50/90":"bg-white even:bg-slate-50/60 hover:bg-orange-50/45"}`,children:[c&&(0,j.jsx)("td",{className:"py-2.5 px-2 text-center align-top border-r border-slate-200/70 print:hidden",title:n?"Maximum 3 grades selected — uncheck one to add another":l?`Remove ${h.gradeLabel} from comparison`:`Add ${h.gradeLabel} to comparison`,children:(0,j.jsx)("input",{type:"checkbox",checked:l,disabled:n,onChange:()=>f?.(i),"aria-label":`Compare ${h.gradeLabel}`,className:"h-4 w-4 accent-[#EA580C] cursor-pointer disabled:cursor-not-allowed disabled:opacity-35"})}),h.cells.map((b,d)=>{let{display:e,isOnRequest:g}=r(b),k=q(a.columns[d]??"");return 0===d?(0,j.jsx)("td",{className:`sticky left-0 z-10 py-2.5 px-2.5 align-top border-r border-slate-200/80 ${l?"bg-orange-50":m?"bg-amber-50":"bg-inherit"}`,children:(0,j.jsx)("span",{onClick:c&&!n?()=>f?.(i):void 0,className:`inline-block px-2 py-0.5 rounded-md border font-semibold text-[12px] leading-snug ${l?"bg-[#EA580C] text-white border-[#EA580C]":"bg-orange-50 text-[#EA580C] border-orange-200/80"} ${c&&!n?"cursor-pointer":""}`,children:e})},`${h.id}-0`):(0,j.jsx)("td",{title:g?"Exact batch values supplied per grade / MTC on request":void 0,className:`py-2.5 px-2.5 align-top leading-snug ${g?"text-slate-400 italic text-[12px] whitespace-nowrap":k?"text-slate-600 text-[12.5px] leading-relaxed":"text-[#0F172A] font-medium tabular-nums"}`,children:e},`${h.id}-${d}`)})]},h.id)})})]})})}),(0,j.jsxs)("div",{className:"md:hidden print:hidden space-y-3",children:[(0,j.jsx)("div",{role:"tablist","aria-label":`Select grade in ${a.heading}`,className:"flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar",children:a.rows.map(c=>{let e=z?.id===c.id,f=d?.has(`${b}:${a.id}:${c.id}`)??!1;return(0,j.jsxs)("button",{type:"button",role:"tab","aria-selected":e,onClick:()=>y(c.id),className:`shrink-0 h-8 px-3 rounded-full font-body text-[12px] font-semibold border transition-all cursor-pointer tabular-nums inline-flex items-center gap-1.5 ${e?"bg-[#0F172A] text-white border-[#0F172A]":f?"bg-orange-50 text-[#EA580C] border-[#EA580C]":"bg-white text-[#0F172A] border-slate-200"}`,children:[f&&(0,j.jsx)("span",{"aria-hidden":"true",className:`w-1.5 h-1.5 rounded-full ${e?"bg-[#F97316]":"bg-[#EA580C]"}`}),(0,j.jsx)("span",{children:c.gradeLabel})]},c.id)})}),z&&(0,j.jsx)(l.f,{mode:"wait",children:(0,j.jsxs)(m.f.div,{initial:!i&&{opacity:0,y:6},animate:{opacity:1,y:0},exit:i?void 0:{opacity:0,y:-4},transition:{duration:.2},className:"rounded-2xl bg-white border border-slate-200/90 p-4 space-y-4 font-body tabular-nums",children:[(0,j.jsxs)("div",{className:"flex items-center justify-between gap-2 pb-3 border-b-2 border-[#0F172A]",children:[(0,j.jsx)("span",{className:"inline-block px-2.5 py-1 rounded-md bg-orange-50 text-[#EA580C] border border-orange-200/80 font-semibold text-[13px]",children:z.cells[0]}),c&&(0,j.jsxs)("label",{className:"inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0F172A] cursor-pointer",children:[(0,j.jsx)("input",{type:"checkbox",checked:d?.has(`${b}:${a.id}:${z.id}`)??!1,disabled:!d?.has(`${b}:${a.id}:${z.id}`)&&e,onChange:()=>{let b=a.rows.findIndex(a=>a.id===z.id);f?.(b)},className:"h-4 w-4 accent-[#EA580C]"}),"Compare"]})]}),(0,j.jsx)("div",{className:"space-y-4",children:C.map(a=>(0,j.jsxs)("div",{className:"space-y-1.5",children:[(0,j.jsx)("div",{className:"text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500",children:a.title}),(0,j.jsx)("dl",{className:"divide-y divide-slate-100 rounded-xl bg-slate-50/80 border border-slate-200/70 px-3",children:a.items.map(a=>(0,j.jsxs)("div",{className:"py-2 flex items-start justify-between gap-3 text-[13px]",children:[(0,j.jsx)("dt",{className:"text-slate-600 font-medium",children:a.label}),(0,j.jsx)("dd",{className:`text-right ${a.isReq?"text-slate-400 italic text-[12px]":"text-[#0F172A] font-semibold"}`,children:a.value})]},a.label))})]},a.key))})]},z.id)})]}),B&&(0,j.jsxs)("p",{className:"font-body text-[11.5px] text-slate-500",children:[(0,j.jsx)("em",{children:"On request"}),": Exact batch chemical/physical lab values are supplied per grade on the Manufacturer Test Certificate (MTC)."]})]})}],47681)}]);