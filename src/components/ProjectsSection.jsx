export default function ProjectsSection({ projects, onSelectProject }) {
  const featured = projects.slice(0, 6);

  return (
    <section id="projects" className="projects home-section">
      <div className="frame">
        <div className="projects__head fade-up">
          <div className="projects__counter">
            <span>Selected Works</span>
            <span>{String(featured.length).padStart(2, '0')}</span>
          </div>
          <p className="projects__description">
            Interiors shaped through light, proportion, and material calm, edited into a slower visual rhythm.
          </p>
          <a href="#contact" className="line-link projects__cta" data-cursor="link">
            Discuss Your Project
          </a>
        </div>

        <div className="projects__grid">
          {featured.map((project, index) => {
            const image = project.images?.[0] || project.image;
            const sizeClass = index % 2 === 0 ? 'project-card--large' : 'project-card--small';
            const offsetClass = index % 2 === 1 ? 'project-card--offset' : '';

            return (
              <article
                key={`${project.slug}-${project.year}`}
                className={`project-card ${sizeClass} ${offsetClass}`.trim()}
                onClick={() => onSelectProject?.(project)}
                onKeyDown={(event) => {
                  if (!onSelectProject) return;
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={onSelectProject ? 0 : -1}
                role={onSelectProject ? 'button' : undefined}
                data-cursor="project"
                data-cursor-label="View Project"
                data-project-card
              >
                <div className="project-card__media">
                  <img className="project-card__image" src={image} alt={`${project.name} interior view`} />
                </div>

                <div className="project-card__caption">
                  <h3 className="project-card__title">{project.name}</h3>
                  <div className="project-card__meta">
                    <span>{project.location}</span>
                    <span>{project.discipline}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
