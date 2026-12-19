import { useCallback, useEffect, useSyncExternalStore } from "react";

/** localStorage key for the visitor's explicit theme choice. */
export const THEME_STORAGE_KEY = "theme";

export type ThemePreference = "light" | "dark" | "system";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Inlined into <head> by worker/document.tsx so the `.dark` class is applied
 * before first paint (no light→dark flash on server-rendered HTML). It cannot
 * import this module, so it is kept as a self-contained string here, next to
 * the logic it mirrors.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var p=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var d=p==="dark"||(p!=="light"&&window.matchMedia(${JSON.stringify(
  DARK_QUERY,
)}).matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

// --- Preference store (localStorage + in-page subscribers) -----------------

const listeners = new Set<() => void>();

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  // Keep tabs in sync when the preference changes in another tab.
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The server cannot know the stored preference; hydration starts from "system". */
function getServerSnapshot(): ThemePreference {
  return "system";
}

function applyPreference(preference: ThemePreference): void {
  const dark =
    preference === "dark" || (preference === "system" && window.matchMedia(DARK_QUERY).matches);
  document.documentElement.classList.toggle("dark", dark);
}

/**
 * Theme preference hook. Page colours are already correct before hydration
 * thanks to THEME_INIT_SCRIPT; this hook only drives the selector and keeps
 * the `.dark` class in sync afterwards.
 */
export function useTheme(): {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
} {
  const preference = useSyncExternalStore(subscribe, readPreference, getServerSnapshot);

  // While following the system, react to OS-level theme changes live.
  useEffect(() => {
    if (preference !== "system") return;
    const media = window.matchMedia(DARK_QUERY);
    const onChange = () => applyPreference("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [preference]);

  const setPreference = useCallback((next: ThemePreference) => {
    try {
      if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode): still apply for this page view.
    }
    applyPreference(next);
    for (const listener of listeners) listener();
  }, []);

  return { preference, setPreference };
}
