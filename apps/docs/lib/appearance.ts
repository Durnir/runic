export const appearanceKey = "rushui-appearance";

/**
 * Sets the saved colours and corners before the first paint, so a reader who
 * picked another theme never sees a flash of Pine. Values are checked because
 * storage can hold anything.
 */
export const appearanceScript = `try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(
  appearanceKey,
)}))||{},r=document.documentElement,h=/^#[0-9a-f]{6}$/i;if(/^(own|(pine|ice)(-[a-z]+)?)$/.test(s.theme))r.dataset.rushTheme=s.theme;if(/^(sharp|rounded|pill)$/.test(s.corners))r.dataset.rushCorners=s.corners;if(s.theme==="own"&&h.test(s.ink)&&h.test(s.lead)){r.style.setProperty("--rush-theme-ink",s.ink);r.style.setProperty("--rush-theme-lead",s.lead)}}catch(e){}`;
