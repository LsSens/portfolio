import CodeReader from "@/components/CodeReader";
import { LINKS } from "@/config/links";
import { MORE_PROJECTS, PROJECTS } from "@/data/projects";

const ProjectsSection = () => (
  <section id="projetos" className="section">
    <div className="wrap">
      <h2 className="title-section">Projetos, direto no código</h2>
      <p className="lead mt-5">
        Estes são os repositórios em que o código mostra melhor como eu penso. As linhas marcadas são as que eu
        leria primeiro.
      </p>

      <div className="mt-16 md:mt-24 space-y-24 md:space-y-32">
        {PROJECTS.map((project, index) => (
          <article key={project.name} className="grid lg:grid-cols-12 gap-x-12 gap-y-10">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <h3 className={index === 0 ? "title-lead-project" : "title-project"}>{project.name}</h3>
              <p className="mt-5 max-w-[52ch]">{project.summary}</p>
              <p className="mt-4 text-tinta-suave max-w-[52ch]">{project.stack}</p>
              <ul className="mt-6 space-y-2">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="link font-medium">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7 min-w-0">
              <CodeReader project={project.name} readings={project.readings} />
            </div>
          </article>
        ))}
      </div>

      <div className="mt-24 md:mt-32 grid lg:grid-cols-12 gap-x-12 gap-y-6">
        <h3 className="title-project lg:col-span-5">Mais projetos</h3>
        <ul className="lg:col-span-7 space-y-6">
          {MORE_PROJECTS.map((project) => (
            <li key={project.name}>
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="link text-lg font-medium">
                {project.name}
              </a>
              <p className="mt-1">{project.description}</p>
            </li>
          ))}
          <li className="pt-2">
            <a href={`${LINKS.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="link font-medium">
              Ver todos os repositórios
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
