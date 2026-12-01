export default function OptimizationVideo({english=false}) {
  const title=english?'SOYNET AI execution optimization video':'소이넷 AI 실행 최적화 소개 영상';
  return <div className="product-video"><div className="product-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/FTRFL4uv8wU" title={title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div><a href="https://www.youtube.com/watch?v=FTRFL4uv8wU" target="_blank" rel="noopener noreferrer">{english?'Watch on YouTube ↗':'유튜브에서 영상 보기 ↗'}</a></div>;
}
