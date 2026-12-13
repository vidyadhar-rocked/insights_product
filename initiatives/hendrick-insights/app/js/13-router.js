/* ---------- router ---------- */
const ROUTES={overview,dealership,booster,'booster-rocked':brocked,'booster-product':bproduct,'booster-dealer':bdealer,content,people:peoplePage,folders:foldersPage,reports,'content-stats':cstats};
let cur='overview';
function render(keepScroll){const h=location.hash.slice(1).split('?')[0];/* '?…' after the route is reserved for deep links (story, scenario) */cur=ROUTES[h]?h:'overview';const m=$('#main');const y=m.scrollTop;m.innerHTML=ROUTES[cur]();side(cur);if(keepScroll)m.scrollTop=y;else m.scrollTop=0}
const rr=()=>render(true);
addEventListener('hashchange',()=>{closeAll();render()});
