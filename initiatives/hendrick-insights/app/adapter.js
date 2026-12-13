/* Adapter — the only contract between this prototype (Layer 1) and the shared story player (Layer 2).
   Every prototype that wants walkthroughs defines window.PROTO with these members.
   The player never reaches into prototype code directly; if a screen is rebuilt, only this file changes. */
window.PROTO={
  name:'Insights – Hendrick VP',
  routes:()=>ROUTES,                     // route name -> screen
  route:()=>cur,                         // current route
  state:()=>S,                           // UI state object; story steps may set keys on it
  data:()=>({DEALERS,GROUPS,MAVPS,REPS}),// sample data scenarios may adjust
  refresh(){closeAll();render(true)},    // re-draw the current screen after state/data changes
  close:()=>closeAll(),                  // close drawers, modals and popovers
  dock:['#drawer','#cpTab','#cp'],      // fixed right-edge elements the player panel should push aside
  /* Named data setups that story scenarios refer to by id (story file: scenario.setup).
     Each runs once after page load, before the scenario's first step. Keep them small and named after the state they create. */
  setups:{
    /* B1: two newly onboarded rooftops that nobody has mapped to a group yet */
    'unmapped-stores'(){['Hendrick Kia Cary','Hendrick Nissan Southpoint'].forEach(n=>{const d=DEALERS.find(x=>x.name===n);if(d)d.grp=''})},
    /* B1: a dashboard whose stores cover no Admin rooftops (Admin group is empty) */
    'empty-group'(){DEALERS.forEach(d=>{if(d.grp==='Admin')d.grp='Import'})},
    /* B1: every store in the Highline group below 10% active users */
    'group-all-below'(){DEALERS.filter(d=>d.grp==='Highline').forEach(d=>{d.act=Math.floor(d.en*.04);d.pct=d.en?+(d.act/d.en*100).toFixed(1):0;d.h=health(d.pct)})}
  }
};
