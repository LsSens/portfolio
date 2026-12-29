import { EXPERIENCE } from "@/data/experience";

const ExperienceSection = () => (
  <section id="experiencia" className="section bg-nevoa">
    <div className="wrap">
      <h2 className="title-section">Onde trabalhei</h2>
      <ol className="mt-14 md:mt-20 space-y-12 md:space-y-14">
        {EXPERIENCE.map((job) => (
          <li key={job.company} className="grid lg:grid-cols-12 gap-x-12 gap-y-3">
            <div className="lg:col-span-5">
              <h3 className="title-project">{job.company}</h3>
              <p className="mt-2 text-tinta-suave">{job.period}</p>
            </div>
            <div className="lg:col-span-7">
              <p className="font-medium">{job.role}</p>
              <p className="mt-2 max-w-[62ch]">{job.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default ExperienceSection;
