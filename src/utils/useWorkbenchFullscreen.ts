import { useState, useEffect, useCallback } from 'react';

const FULLSCREEN_EVENT = 'pe-lab-workbench-fullscreen';

let globalFullscreenState = false;

export function setGlobalWorkbenchFullscreen(next: boolean) {
  globalFullscreenState = next;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(FULLSCREEN_EVENT, { detail: next }));
    try {
      if (next && !document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (!next && document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // Fallback to CSS-only fullscreen if browser blocks native fullscreen
    }
  }
}

export function useWorkbenchFullscreen() {
  const [isWorkbenchFullscreen, setIsWorkbenchFullscreen] = useState<boolean>(globalFullscreenState);

  useEffect(() => {
    const onCustom = (e: Event) => {
      const custom = e as CustomEvent<boolean>;
      setIsWorkbenchFullscreen(!!custom.detail);
    };
    const onNativeFsChange = () => {
      if (!document.fullscreenElement && globalFullscreenState) {
        globalFullscreenState = false;
        setIsWorkbenchFullscreen(false);
        window.dispatchEvent(new CustomEvent(FULLSCREEN_EVENT, { detail: false }));
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && globalFullscreenState) {
        setGlobalWorkbenchFullscreen(false);
      }
    };
    window.addEventListener(FULLSCREEN_EVENT, onCustom);
    document.addEventListener('fullscreenchange', onNativeFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(FULLSCREEN_EVENT, onCustom);
      document.removeEventListener('fullscreenchange', onNativeFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const toggleWorkbenchFullscreen = useCallback(() => {
    setGlobalWorkbenchFullscreen(!globalFullscreenState);
  }, []);

  return { isWorkbenchFullscreen, toggleWorkbenchFullscreen, setWorkbenchFullscreen: setGlobalWorkbenchFullscreen };
}
