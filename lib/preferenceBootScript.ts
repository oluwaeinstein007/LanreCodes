/** Runs before hydration so a saved accent / font size never flashes the defaults. */
export const preferenceBootScript = `(function(){try{
var r=document.documentElement,ls=window.localStorage;
var a=JSON.parse(ls.getItem('accent-color')||'null');var v=a&&a.state&&a.state.accent&&a.state.accent.value;
if(v&&/^#[0-9a-fA-F]{6}$/.test(v)){r.style.setProperty('--accent',v);r.style.setProperty('--accent-muted',v+'26');r.style.setProperty('--accent-glow',v+'4d');}
var f=JSON.parse(ls.getItem('font-size')||'null');var fs=f&&f.state&&f.state.fontSize;
if(fs&&/^\\d{2}px$/.test(fs))r.style.setProperty('--base-font-size',fs);
var m=JSON.parse(ls.getItem('reduce-motion')||'null');
if(m&&m.state&&m.state.reduceMotion)r.dataset.reduceMotion='true';
}catch(e){}})();`;
