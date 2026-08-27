export const THEME_STORAGE_KEY = "rk-theme";

/**
 * Runs before first paint. There is no server and no cookie to read under a
 * static export, so this inline script is the only thing standing between the
 * user and a flash of the wrong theme.
 *
 * It sets `data-theme` ONLY when an explicit choice is stored. With nothing
 * stored, no attribute is written and the `prefers-color-scheme` block in
 * globals.css governs — which is what makes "system" a real third state rather
 * than a relabelled light mode.
 */
const script = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
