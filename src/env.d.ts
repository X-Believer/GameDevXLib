/// <reference path="../.astro/types.d.ts" />
interface Window {
  YT?: {
    Player: new (element: HTMLIFrameElement, options: {
      events: { onStateChange: (event: { data: number }) => void }
    }) => unknown
  };
  onYouTubeIframeAPIReady?: () => void;
}
