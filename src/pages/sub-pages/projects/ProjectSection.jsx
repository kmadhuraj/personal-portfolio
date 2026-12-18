import { useState, useEffect } from "react";
import AOS from "aos";
import ProjectCard from "./ProjectCard";
import ProjectDetailModal from "./ProjectDetailModal";
import { enterpriseProjects, personalProjects } from "./projectsData";

export default function ProjectSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <div className="tw-w-full tw-mt-6 tw-flex tw-flex-col tw-gap-14 tw-text-zinc-200">
      {/* Enterprise Software Projects */}
      <div className="tw-flex tw-flex-col tw-gap-6">
        <div className="tw-flex tw-flex-col sm:tw-flex-row sm:tw-items-end tw-justify-between tw-gap-2 tw-border-b tw-border-zinc-800 tw-pb-3">
          <div>
            <span className="tw-text-xs tw-font-medium tw-uppercase tw-tracking-wider tw-text-zinc-400">
              Production &amp; Enterprise Experience
            </span>
            <h4 className="tw-m-0 tw-mt-1 tw-text-xl tw-font-semibold tw-text-zinc-100">
              Enterprise Software Projects
            </h4>
          </div>
          <p className="tw-m-0 tw-text-xs sm:tw-text-sm tw-text-zinc-400">
            Select a project to inspect architecture, contributions, and technical challenges.
          </p>
        </div>

        <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-6">
          {enterpriseProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              variant="enterprise"
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Earlier & Personal Projects (preserved from existing portfolio) */}
      <div className="tw-flex tw-flex-col tw-gap-6">
        <div className="tw-border-b tw-border-zinc-800 tw-pb-3">
          <span className="tw-text-xs tw-font-medium tw-uppercase tw-tracking-wider tw-text-zinc-500">
            Additional Work
          </span>
          <h4 className="tw-m-0 tw-mt-1 tw-text-lg tw-font-semibold tw-text-zinc-300">
            Earlier &amp; Personal Projects
          </h4>
        </div>

        <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-6">
          {personalProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              variant="personal"
            />
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
