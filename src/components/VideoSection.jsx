import './VideoSection.css'

// Video placeholder.
// To embed a video, pass a `src`:
//   - YouTube/Vimeo embed URL  -> renders an <iframe>
//   - Local/mp4 file path      -> set `type="file"` to render a <video>
// Example: <VideoSection src="https://www.youtube.com/embed/XXXX" />
export default function VideoSection({ src, type = 'embed', title = 'Project demo' }) {
  if (src && type === 'file') {
    return (
      <div className="video">
        <video className="video__player" src={src} controls />
      </div>
    )
  }

  if (src) {
    return (
      <div className="video">
        <iframe
          className="video__frame"
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <div className="video">
      <div className="video__placeholder" aria-hidden="true">
        <span className="video__play">▶</span>
        <span className="video__hint">Video coming soon</span>
      </div>
    </div>
  )
}
