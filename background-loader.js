(async function () {
  const res = await fetch('./videos.json', { cache: 'no-store' });
  const data = await res.json();
  const videoUrl = data.videos?.[0]?.url;
  if (!videoUrl) return;

  const style = document.createElement('style');
  style.textContent = `
    #video-bed-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      overflow: hidden;
      background: #000;
    }
    #video-bed-bg video {
      width: 100vw;
      height: 100vh;
      object-fit: cover;
      position: absolute;
      inset: 0;
    }
    body > *:not(#video-bed-bg) {
      position: relative;
      z-index: 1;
    }
  `;
  document.head.appendChild(style);

  const wrap = document.createElement('div');
  wrap.id = 'video-bed-bg';
  const video = document.createElement('video');
  video.src = videoUrl;
  video.autoplay = true;
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  wrap.appendChild(video);
  document.body.prepend(wrap);
  video.play().catch(() => {});
})();
