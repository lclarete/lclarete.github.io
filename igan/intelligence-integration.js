/* IgAN US additions: preserve original dashboard and route, add named prescribers and inline formulary coverage. */
(() => {
  const observer = new MutationObserver(mount);
  let requestedView = new URLSearchParams(location.search).get('view');
  function cleanSidebarLinks(){
    if(!new URLSearchParams(location.search).has('view'))return;
    document.querySelectorAll('#nav a[href]').forEach(link=>{const u=new URL(link.href,location.href);if(u.origin===location.origin&&u.searchParams.has('view')){u.searchParams.delete('view');link.setAttribute('href',u.pathname+u.search+u.hash)}});
  }
  function addStyles(){
    if(document.getElementById('igan-analytics-integration-style'))return;
    const style=document.createElement('style');style.id='igan-analytics-integration-style';style.textContent=`
      .igan-integrated-frame{width:100%;display:block;border:0;background:transparent;min-height:240px;margin:0}
      .igan-formulary-section{border-top:1px solid var(--line);margin:0;padding:0;scroll-margin-top:82px;min-width:0}
      .igan-prescriber-embed{margin-top:14px;border-top:1px solid var(--line);padding-top:7px;scroll-margin-top:82px}
      .igan-embed-link{display:flex;justify-content:end;margin:0 0 3px;font-size:11px}
      .igan-embed-link a{color:var(--accent)}
    `;document.head.appendChild(style)
  }
  function fit(frame){
    let ro,mo,themeObserver;
    const attach=()=>{
      ro?.disconnect();mo?.disconnect();themeObserver?.disconnect();
      if(!frame.isConnected)return;
      let doc;try{doc=frame.contentDocument}catch{return}
      if(!doc?.querySelector('main'))return;
      const theme=()=>{try{doc.documentElement.dataset.theme=document.documentElement.dataset.theme}catch{}};
      const resize=()=>{if(!frame.isConnected){ro?.disconnect();mo?.disconnect();themeObserver?.disconnect();return}
        const main=doc.querySelector('main');if(!main||frame.style.display==='none')return;
        const height=Math.max(240,Math.ceil(main.getBoundingClientRect().height)+3);
        if(Math.abs((parseInt(frame.style.height)||0)-height)>1)frame.style.height=height+'px'
      };
      theme();resize();ro=new ResizeObserver(resize);ro.observe(doc.querySelector('main'));mo=new MutationObserver(resize);mo.observe(doc.querySelector('main'),{childList:true,subtree:true});themeObserver=new MutationObserver(theme);themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});frame._iganResize=resize;
    };
    frame.addEventListener('load',attach);
  }
  function makeFrame(id,title,src){const f=document.createElement('iframe');f.id=id;f.className='igan-integrated-frame';f.title=title;fit(f);if(src)f.src=src;return f}
  /* One typographic hierarchy for every IgAN page. Epidemiology is the reference. */
  const headingFrames = new WeakSet();
  const primaryFrames = '#igan-epidemiology,#patient-journey2-frame,.igan-market-overview-frame,.commercial-dashboard,#public-treatment-access-frame';
  const sectionFrames = '#igan-prescriber-frame,#igan-formulary-frame';
  const inlineFramePages = ['igan-epidemiology','us-epidemiology','industry/market-overview','healthcare/access','healthcare/treatment-access'];
  function headingStyles(doc, scope, kind){
    if(!doc?.head || doc.getElementById('igan-heading-system'))return;
    const style=doc.createElement('style');style.id='igan-heading-system';
    const isParent=kind==='parent', section=kind==='section'||kind==='panel';
    const pageSize=section?'clamp(22px,2.7vw,30px)':'clamp(28px,4vw,43px)';
    style.textContent=`
      :root{--igan-heading-color:var(--ink,#0f172a);--igan-heading-font:var(--ed-sans,"IBM Plex Sans",system-ui,sans-serif)}
      :root[data-theme=dark]{--igan-heading-color:var(--ink,#f5f5f5)}
      ${scope} :is(h1,#rwe-heading){
        font-family:var(--igan-heading-font)!important;font-weight:700!important;font-size:var(--igan-primary-heading-size,34px)!important;
        line-height:1.18!important;letter-spacing:-.035em!important;color:var(--igan-heading-color)!important;
        margin:0 0 12px!important;
      }
      ${scope} h2{
        font-family:var(--ed-sans, "IBM Plex Sans", system-ui, sans-serif)!important;font-size:19px!important;font-weight:650!important;
        line-height:1.25!important;letter-spacing:-.025em!important;color:var(--igan-heading-color)!important;
      }
      ${scope} h3{
        font-family:var(--igan-heading-font)!important;font-size:15px!important;font-weight:650!important;
        line-height:1.3!important;letter-spacing:-.015em!important;color:var(--igan-heading-color)!important;
      }
      ${scope} :is(.card,.chart,.d-card,.panel,.comparison-chart,.drug-brief,.org-card,.rx-name,.rate-card,.cohort-guide) h2{
        font-size:15px!important;line-height:1.3!important;letter-spacing:-.015em!important;
      }
      ${isParent?`
        #content[data-page]{width:auto!important;max-width:none!important;margin-inline:clamp(12px,2vw,32px)!important}
        #content.igan-inline-heading{padding-top:18px!important}
        #content.igan-frame-heading{padding-top:0!important}
        #content[data-page="intro"] .d-header>div>p:first-child{display:none}
        #content :is(.stage-picker b,.stage-list summary b,.mechanism-chapter dt,.biopsy-steps strong){
          font-family:var(--igan-heading-font)!important;color:var(--igan-heading-color)!important;
          font-size:15px!important;font-weight:650!important;line-height:1.3!important;letter-spacing:-.015em!important
        }
        #content[data-page="healthcare/policy"]>.igan-page-heading{margin-bottom:14px!important}
      `:kind==='page'?`
        body>main{max-width:none!important;margin-inline:0!important;padding-inline:0!important;padding-top:18px!important}
        body>.page-header{padding-top:18px!important;padding-inline:0!important}
        body :is(.col-head-title,.lane-title,.nc-title,.phase-banner){font-family:var(--igan-heading-font)!important}
      `:kind==='section'?`
        body>main{max-width:none!important;margin-inline:0!important;padding-inline:0!important}
      `:''}
    `;
    doc.head.appendChild(style);
  }
  function mountHeadingSystem(root){
    headingStyles(document,'#content','parent');
    const framePage=inlineFramePages.includes(root.dataset.page);
    root.classList.toggle('igan-frame-heading',framePage);
    root.classList.toggle('igan-inline-heading',!framePage);
    for(const frame of root.querySelectorAll(primaryFrames+','+sectionFrames+',iframe[data-prescribing-frame]')){
      if(headingFrames.has(frame))continue;
      headingFrames.add(frame);
      const apply=()=>{
        if(!frame.isConnected)return;
        try{
          const doc=frame.contentDocument;
          if(!doc?.body || !doc.body.querySelector('h1,h2,h3'))return;
          headingStyles(doc,'body',frame.matches(primaryFrames)?'page':frame.matches(sectionFrames)?'section':'panel');
        }catch{}
      };
      frame.addEventListener('load',apply);
      apply();
    }
  }
  function mount(){
    const root=document.getElementById('content');if(!root)return;
    addStyles();cleanSidebarLinks();
    mountHeadingSystem(root);
    if(root.dataset.page==='hcp/profile'&&!root.querySelector('#igan-prescriber-frame')){
      const original=root.querySelector('.nephrology-page');if(!original)return;
      const section=document.createElement('section');section.className='igan-prescriber-embed';section.setAttribute('aria-label','Named Medicare prescriber intelligence');
      const frame=makeFrame('igan-prescriber-frame','Named Medicare prescribers','/igan/prescriber-intelligence.html?embed=1&v=20261226-hcp-narrative');
      section.appendChild(frame);original.insertAdjacentElement('afterend',section);
      if(requestedView==='prescribers'){requestedView=null;frame.addEventListener('load',()=>requestAnimationFrame(()=>{if(section.isConnected)section.scrollIntoView({block:'start'})}),{once:true})}
    }
    if(root.dataset.page==='healthcare/treatment-access'&&!root.querySelector('#igan-formulary-frame')){
      const existing=root.querySelector('#public-treatment-access-frame');if(!existing)return;
      const section=document.createElement('section');section.className='igan-formulary-section';section.id='igan-formulary-section';section.setAttribute('aria-label','Formulary and payer coverage');
      const frame=makeFrame('igan-formulary-frame','Formulary and payer coverage','/igan/formulary-intelligence.html?embed=1&v=20261231-polish-v8');
      section.appendChild(frame);existing.insertAdjacentElement('afterend',section);
      if(requestedView==='formulary'){
        requestedView=null;
        const scroll=()=>requestAnimationFrame(()=>{if(section.isConnected)section.scrollIntoView({block:'start'})});
        frame.addEventListener('load',()=>{if(existing.contentDocument?.querySelector('main'))scroll();else existing.addEventListener('load',scroll,{once:true})},{once:true});
      }
    }
    mountHeadingSystem(root);
  }
  observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-page']});mount()
})();
