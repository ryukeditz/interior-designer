export default function ProjectDetailTemplate({ project, onClose }) {
  if (!project) {
    return null;
  }

  const metadata = [
    { label: 'Project', value: project.name },
    { label: 'Client', value: project.client },
    { label: 'Category', value: project.category },
    { label: 'Location', value: project.location },
    { label: 'Year', value: project.year },
    { label: 'Size', value: project.size },
    { label: 'Discipline', value: project.discipline },
  ];

  return (
    <section className="project-detail">
      <div className="frame project-detail__header">
        <button className="line-link" type="button" onClick={onClose} data-cursor="link">
          Back to projects
        </button>

        <div className="project-detail__title-wrap">
          <div className="project-detail__label">{project.category}</div>
          <h1 className="project-detail__title">{project.name}</h1>
          <p className="copy-large">{project.statement}</p>
        </div>
      </div>

      <div className="frame project-detail__hero" aria-hidden="true">
        <img src={project.images?.[0] || project.image} alt="" />
        <div className="project-detail__hero-bar">
          <span>{project.location}</span>
          <span>{project.year}</span>
        </div>
      </div>

      <div className="frame project-detail__body">
        <aside className="project-detail__meta fade-up">
          {metadata.map((item) => (
            <div key={item.label} className="project-detail__meta-row">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </aside>

        <div className="project-detail__narrative fade-up">
          <section>
            <h2>Concept</h2>
            <p>{project.concept}</p>
          </section>

          <section>
            <h2>Process</h2>
            <p>{project.process}</p>
          </section>

          <section className="project-detail__materials">
            <h2>Material palette</h2>
            <ul>
              {project.materials?.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {project.images?.length > 1 && (
        <div className="frame project-detail__gallery">
          {project.images.slice(1).map((image, index) => (
            <div
              key={image}
              className={`project-detail__gallery-item ${
                index % 3 === 0 ? 'project-detail__gallery-item--wide' : ''
              }`}
            >
              <img src={image} alt="" />
            </div>
          ))}
        </div>
      )}

      <div className="frame project-detail__closing fade-up">
        <p>
          Each Nestora commission balances atmosphere, craft, and long-term ease of use through disciplined
          editing and close collaboration.
        </p>

        <div className="project-detail__closing-links">
          <a href="#contact" data-cursor="link">
            Begin a project inquiry
          </a>
          <a href="https://wa.me/916289059806" data-cursor="link">
            WhatsApp the studio
          </a>
        </div>
      </div>
    </section>
  );
}
