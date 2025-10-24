export const buildPreviewUrl = (targetUrl: string) => {
    const key = import.meta.env.VITE_SCREENSHOT_API_KEY;
    const encoded = encodeURIComponent(targetUrl);
  
    console.log('🟢 Using key?', !!key, 'URL:', targetUrl);
  
    return (
        `https://api.screenshotone.com/animate?` +
        `access_key=${key}` +
        `&url=${encoded}` +
        `&format=mp4` +
        `&block_ads=true` +
        `&block_cookie_banners=true` +
        `&block_trackers=true` +
        `&delay=0` +
        `&timeout=60` +
        `&scenario=scroll` +
        `&duration=5` +
        `&scroll_delay=500` +
        `&scroll_duration=1500` +
        `&scroll_by=1000` +
        `&scroll_start_immediately=true` +
        `&scroll_back=true` +
        `&scroll_complete=true` +
        `&scroll_easing=ease_in_out_quint`
      );
    };