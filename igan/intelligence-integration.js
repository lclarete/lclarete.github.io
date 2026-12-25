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
  function mount(){
    const root=document.getElementById('content');if(!root)return;
    addStyles();cleanSidebarLinks();
    if(root.dataset.page==='hcp/profile'&&!root.querySelector('#igan-prescriber-frame')){
      const original=root.querySelector('.nephrology-page');if(!original)return;
      const section=document.createElement('section');section.className='igan-prescriber-embed';section.setAttribute('aria-label','Named Medicare prescriber intelligence');
      const frame=makeFrame('igan-prescriber-frame','Named Medicare prescribers','/igan/prescriber-intelligence.html?embed=1&v=20261225-observed');
      section.appendChild(frame);original.insertAdjacentElement('afterend',section);
      if(requestedView==='prescribers'){requestedView=null;frame.addEventListener('load',()=>requestAnimationFrame(()=>{if(section.isConnected)section.scrollIntoView({block:'start'})}),{once:true})}
    }
    if(root.dataset.page==='healthcare/treatment-access'&&!root.querySelector('#igan-formulary-frame')){
      const existing=root.querySelector('#public-treatment-access-frame');if(!existing)return;
      const section=document.createElement('section');section.className='igan-formulary-section';section.id='igan-formulary-section';section.setAttribute('aria-label','Formulary and payer coverage');
      const frame=makeFrame('igan-formulary-frame','Formulary and payer coverage','/igan/formulary-intelligence.html?embed=1&v=20261225-inline-blue');
      section.appendChild(frame);existing.insertAdjacentElement('afterend',section);
      if(requestedView==='formulary'){
        requestedView=null;
        const scroll=()=>requestAnimationFrame(()=>{if(section.isConnected)section.scrollIntoView({block:'start'})});
        frame.addEventListener('load',()=>{if(existing.contentDocument?.querySelector('main'))scroll();else existing.addEventListener('load',scroll,{once:true})},{once:true});
      }
    }
  }
  observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-page']});mount()
})();
