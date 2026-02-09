import { useFetchProjects } from "../fetchProjects";

function Projects() {
  const { loading, projects } = useFetchProjects();
  console.log(loading, projects);

  if (loading) {
    return (
      <section className="projects">
        <div className="projects-center">
          <h2>Loading...</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="projects">
      <div className="title">
        <h2>projects</h2>
        <div className="title-underline"></div>
      </div>

      <div className="projects-center">
        {projects.map((project) => {
          const { id, title, url, imageUrl } = project;
          return (
            <a
              className="project"
              key={id}
              target="_blank"
              href={url}
              rel="noreferrer"
            >
              <img src={imageUrl} alt={title} className="img" />
              <h5>{title}</h5>
            </a>
          );
        })}
      </div>
    </section>
  );
}
export default Projects;
