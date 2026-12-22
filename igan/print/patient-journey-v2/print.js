(() => {
  const style = document.createElement('style');
  style.id = 'igan-journey-print-style';
  style.textContent = "/* Patient Journey — approved four-sheet print edition; never shown on screen. */\n#igan-journey-print{display:none}\n@page igan-journey-overview{size:17in 11in;margin:0}\n@page igan-journey-detail{size:11in 8.5in;margin:0}\n@media print{\n  html:has(body > #igan-journey-print[data-ready]),\n  body:has(> #igan-journey-print[data-ready]){\n    margin:0!important;padding:0!important;width:auto!important;min-width:0!important;\n    height:auto!important;min-height:0!important;overflow:visible!important;\n    background:#fff!important;color:#183239!important;color-scheme:light;\n  }\n  body:has(> #igan-journey-print[data-ready]) > :not(#igan-journey-print){display:none!important}\n  #igan-journey-print[data-ready]{\n    display:block!important;margin:0!important;padding:0!important;\n    line-height:0;background:#fff!important;\n    print-color-adjust:exact;-webkit-print-color-adjust:exact;\n  }\n  #igan-journey-print > .journey-print-sheet{\n    display:block!important;box-sizing:border-box;margin:0!important;padding:0!important;\n    border:0!important;box-shadow:none!important;break-inside:avoid;page-break-inside:avoid;\n    break-after:page;page-break-after:always;page:igan-journey-detail;\n  }\n  #igan-journey-print > .journey-print-sheet:first-child{page:igan-journey-overview}\n  #igan-journey-print > .journey-print-sheet:last-child{break-after:auto;page-break-after:auto}\n  #igan-journey-print img{\n    display:block!important;width:99.98%;max-width:100%;height:auto!important;\n    margin:0 auto!important;padding:0!important;border:0!important;\n  }\n}\n";
  document.head.append(style);
  function sync() {
    const root = document.getElementById('content');
    if (!root) return;
    const existing = document.getElementById('igan-journey-print');
    if (root.dataset.page !== 'patients/journey') {
      existing?.remove();
      return;
    }
    if (existing) return;
    // Load the approved print sheets ahead of time; an immediate browser Print
    // never opens another window and never modifies the interactive iframe.
    const printHost = document.createElement('section');
    printHost.id = 'igan-journey-print';
    printHost.setAttribute('aria-label','IgAN Patient Journey print edition');
    const titles = [
      'IgAN Patient Journey — overview (Tabloid landscape)',
      'Recognition & diagnosis — stages 01–05',
      'Decision & access — stages 06–07',
      'Living with IgAN — stages 08–10'
    ];
    const images = [];
    const markPrintReady = () => {
      if (images.length === titles.length && images.every(img => img.complete && img.naturalWidth > 0)) {
        printHost.dataset.ready = '';
      }
    };
    titles.forEach((title, index) => {
      const sheet = document.createElement('section');
      sheet.className = 'journey-print-sheet';
      sheet.setAttribute('aria-label', title);
      const img = document.createElement('img');
      img.alt = title;
      img.loading = 'eager';
      img.decoding = 'sync';
      img.width = index === 0 ? 1224 : 792;
      img.height = index === 0 ? 792 : 612;
      img.addEventListener('load', markPrintReady);
      images.push(img);
      sheet.append(img);
      printHost.append(sheet);
      img.src = '/igan/print/patient-journey-v2/page-' + (index + 1) + '.svg';
    });
    document.body.append(printHost);
    markPrintReady();

  }
  const root = document.getElementById('content');
  if (root) {
    new MutationObserver(sync).observe(root, { attributes:true, attributeFilter:['data-page'] });
    sync();
  }
})();
