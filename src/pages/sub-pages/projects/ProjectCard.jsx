import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBriefcase,
  faCircleCheck,
  faClockRotateLeft,
  faUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({ project, onViewDetails, variant = "enterprise" }) {
  const {
    title,
    shortDescription,
    description,
    category,
    status,
    role,
    previewType,
    image,
    link,
    techStack = [],
    cardTechStack,
  } = project;

  const isEnterprise = variant === "enterprise";
  const isOngoing = status === "Ongoing Modernization";
  const displayedTech = cardTechStack || techStack.slice(0, 5);
  const remainingTechCount = Math.max(0, techStack.length - displayedTech.length);
  const summaryText = shortDescription || description;

  return (
    <article
      data-aos="fade-up"
      data-aos-duration="800"
      className="tw-group tw-flex tw-h-full tw-flex-col tw-justify-between tw-rounded-xl tw-border tw-border-zinc-800 tw-bg-neutral-900 tw-p-5 tw-text-zinc-200 tw-transition-all tw-duration-300 hover:tw-border-zinc-600 hover:tw-bg-neutral-900/95 hover:tw--translate-y-1"
    >
      <div className="tw-flex tw-flex-col tw-gap-4">
        {/* Visual Header: Abstract Preview for enterprise projects, screenshot for personal projects */}
        {previewType ? (
          <ProjectPreview type={previewType} />
        ) : (
          image && (
            <div className="tw-h-40 tw-w-full tw-overflow-hidden tw-rounded-lg tw-border tw-border-zinc-800 tw-bg-[#0a0a0b]">
              <img
                src={image}
                alt={title}
                loading="lazy"
                className="tw-h-full tw-w-full tw-object-cover tw-transition-transform tw-duration-300 group-hover:tw-scale-[1.03]"
              />
            </div>
          )
        )}

        {/* Category & Status Row */}
        <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-2">
          {category && (
            <span className="tw-text-xs tw-font-medium tw-tracking-wide tw-text-zinc-400">
              {category}
            </span>
          )}
          {status && (
            <span
              className={`tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-px-2.5 tw-py-0.5 tw-text-[11px] tw-font-medium ${
                isOngoing
                  ? "tw-border-amber-500/30 tw-bg-amber-500/10 tw-text-amber-300"
                  : "tw-border-emerald-500/30 tw-bg-emerald-500/10 tw-text-emerald-400"
              }`}
            >
              <FontAwesomeIcon
                icon={isOngoing ? faClockRotateLeft : faCircleCheck}
                className="tw-text-[10px]"
              />
              {status}
            </span>
          )}
        </div>

        {/* Title & Concise Business Description */}
        <div>
          <h4 className="tw-m-0 tw-text-lg sm:tw-text-xl tw-font-semibold tw-leading-snug tw-text-zinc-100">
            {title}
          </h4>
          <p className="tw-mt-2 tw-mb-0 tw-text-sm tw-leading-relaxed tw-text-zinc-400">
            {summaryText}
          </p>
        </div>

        {/* Role */}
        {role && (
          <div className="tw-inline-flex tw-items-center tw-gap-2 tw-text-xs tw-font-medium tw-text-zinc-300">
            <FontAwesomeIcon icon={faBriefcase} className="tw-text-zinc-500" />
            <span>Role: {role}</span>
          </div>
        )}

        {/* Compact Tech Stack Badges */}
        {displayedTech.length > 0 && (
          <div className="tw-flex tw-flex-wrap tw-gap-1.5">
            {displayedTech.map((tech) => (
              <span
                key={tech}
                className="tw-rounded-md tw-border tw-border-zinc-700/70 tw-bg-zinc-800/80 tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-medium tw-text-zinc-300"
              >
                {tech}
              </span>
            ))}
            {remainingTechCount > 0 && (
              <span className="tw-rounded-md tw-border tw-border-zinc-800 tw-bg-zinc-900 tw-px-2.5 tw-py-1 tw-text-[11px] tw-font-medium tw-text-zinc-400">
                +{remainingTechCount} more
              </span>
            )}
          </div>
        )}
      </div>

      {/* Card Action Footer */}
      <div className="tw-mt-5 tw-pt-4 tw-border-t tw-border-zinc-800 tw-flex tw-items-center tw-justify-between tw-gap-3">
        {isEnterprise && onViewDetails ? (
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            aria-label={`View details for ${title}`}
            className="tw-inline-flex tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-lg tw-border tw-border-zinc-700 tw-bg-zinc-800 tw-px-4 tw-py-2.5 tw-text-sm tw-font-medium tw-text-zinc-100 tw-transition-colors hover:tw-border-zinc-300 hover:tw-bg-zinc-200 hover:tw-text-black focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-zinc-400"
          >
            <span>View Details</span>
            <FontAwesomeIcon
              icon={faArrowRight}
              className="tw-text-xs tw-transition-transform tw-duration-200 group-hover:tw-translate-x-0.5"
            />
          </button>
        ) : (
          link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub`}
              className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-lg tw-border tw-border-zinc-700 tw-bg-zinc-800/80 tw-px-4 tw-py-2 tw-text-xs tw-font-medium tw-text-zinc-200 tw-no-underline tw-transition-colors hover:tw-border-zinc-400 hover:tw-bg-zinc-200 hover:tw-text-black focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-zinc-400"
            >
              <span>GitHub</span>
              <FontAwesomeIcon icon={faUpRightFromSquare} className="tw-text-[11px]" />
            </a>
          )
        )}
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string.isRequired,
    shortDescription: PropTypes.string,
    description: PropTypes.string,
    category: PropTypes.string,
    status: PropTypes.string,
    role: PropTypes.string,
    previewType: PropTypes.oneOf(["pms", "gis", "everest"]),
    image: PropTypes.string,
    link: PropTypes.string,
    techStack: PropTypes.arrayOf(PropTypes.string),
    cardTechStack: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  onViewDetails: PropTypes.func,
  variant: PropTypes.oneOf(["enterprise", "personal"]),
};
