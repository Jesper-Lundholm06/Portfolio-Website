import './ProjectVisual.css'

// Shows a project image if `src` is provided, otherwise a tasteful placeholder.
export default function ProjectVisual({ src = '', alt = '', label = 'Project image', mono = 'JL', className = '' }) {
  if (src) {
    return (
      <div className={`pvisual pvisual--image ${className}`.trim()}>
        <img src={src} alt={alt || label} />
      </div>
    )
  }

  return (
    <div className={`pvisual ${className}`.trim()} aria-hidden="true">
      <span className="pvisual__mark">{mono}</span>
      <span className="pvisual__hint">{label}</span>
    </div>
  )
}
