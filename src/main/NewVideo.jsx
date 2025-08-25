import style from './NewVideo.module.css'

// src/components/VideoSection.jsx
function VideoSection({ title, description, url }) {
  return (
    <>
      <div className={style.interval}/>
      <div className={style.newVideo}>
        {/* 左側文字 */}
        <div className={style.leftBar}>
          <h2>🎬 最新影片</h2>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>

        {/* 右側影片 */}
        <div className={style.video}>
          <iframe width="560" height="315" src={url} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
      </div>
    </>
  );
}

export default VideoSection;