export default function WorkflowVisual({ src, alt, caption, eager = false }) {
  return (
    <figure className="workflow-figure">
      <div className="workflow-frame">
        <img
          src={src}
          alt={alt}
          width="1280"
          height="720"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="workflow-img"
        />
      </div>
      {caption && <figcaption className="workflow-caption">{caption}</figcaption>}
    </figure>
  );
}
