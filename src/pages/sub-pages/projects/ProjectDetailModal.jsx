import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCheck,
  faBriefcase,
  faServer,
  faTriangleExclamation,
  faUsers,
  faCircleCheck,
  faClockRotateLeft,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";

export default function ProjectDetailModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const isOngoing = project?.status === "Ongoing Modernization";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="tw-fixed tw-inset-0 tw-z-[1060] tw-flex tw-items-center tw-justify-center tw-bg-black/80 tw-backdrop-blur-sm tw-p-3 sm:tw-p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            style={{ fontFamily: "Space Grotesk, serif" }}
            className="tw-relative tw-w-full tw-max-w-4xl tw-max-h-[90vh] tw-overflow-y-auto tw-rounded-2xl tw-border tw-border-zinc-800 tw-bg-[#121214] tw-text-zinc-200 tw-shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="tw-sticky tw-top-0 tw-z-10 tw-flex tw-items-start tw-justify-between tw-gap-4 tw-border-b tw-border-zinc-800 tw-bg-[#121214]/95 tw-backdrop-blur-md tw-px-5 sm:tw-px-8 tw-py-5">
              <div className="tw-flex tw-flex-col tw-gap-2">
                <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-2">
                  {project.code && (
                    <span className="tw-text-xs tw-font-semibold tw-tracking-wider tw-text-zinc-400">
                      {project.code}
                    </span>
                  )}
                  <span className="tw-text-zinc-600">•</span>
                  <span className="tw-text-xs tw-text-zinc-400">
                    {project.category}
                  </span>
                  {project.status && (
                    <span
                      className={`tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-border tw-px-2.5 tw-py-0.5 tw-text-xs tw-font-medium ${
                        isOngoing
                          ? "tw-border-amber-500/30 tw-bg-amber-500/10 tw-text-amber-300"
                          : "tw-border-emerald-500/30 tw-bg-emerald-500/10 tw-text-emerald-400"
                      }`}
                    >
                      <FontAwesomeIcon
                        icon={isOngoing ? faClockRotateLeft : faCircleCheck}
                        className="tw-text-[10px]"
                      />
                      {project.status}
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="tw-m-0 tw-text-xl sm:tw-text-2xl tw-font-semibold tw-text-zinc-100"
                >
                  {project.title}
                </h3>

                <div className="tw-inline-flex tw-items-center tw-gap-2 tw-text-xs sm:tw-text-sm tw-text-zinc-400">
                  <FontAwesomeIcon icon={faBriefcase} className="tw-text-zinc-500" />
                  <span>Role: {project.role}</span>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="tw-flex tw-h-9 tw-w-9 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-lg tw-border tw-border-zinc-700 tw-bg-zinc-900 tw-text-zinc-300 hover:tw-border-zinc-500 hover:tw-bg-zinc-800 hover:tw-text-white focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-zinc-500 tw-transition-colors"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="tw-flex tw-flex-col tw-gap-7 tw-px-5 sm:tw-px-8 tw-py-6">
              {/* Overview */}
              <section>
                <h4 className="tw-mb-2 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                  Project Overview
                </h4>
                <p className="tw-m-0 tw-text-sm sm:tw-text-base tw-leading-relaxed tw-text-zinc-300">
                  {project.overview}
                </p>
              </section>

              {/* Business Problem & Solution */}
              <section className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-4">
                <div className="tw-rounded-xl tw-border tw-border-zinc-800 tw-bg-[#0a0a0b] tw-p-4 sm:tw-p-5">
                  <h4 className="tw-mb-2 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                    Business Problem
                  </h4>
                  <p className="tw-m-0 tw-text-sm tw-leading-relaxed tw-text-zinc-300">
                    {project.businessProblem}
                  </p>
                </div>

                <div className="tw-rounded-xl tw-border tw-border-zinc-800 tw-bg-[#0a0a0b] tw-p-4 sm:tw-p-5">
                  <h4 className="tw-mb-2 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                    {isOngoing ? "Modernization Approach" : "Solution & Architecture"}
                  </h4>
                  <p className="tw-m-0 tw-text-sm tw-leading-relaxed tw-text-zinc-300">
                    {project.solution}
                  </p>
                </div>
              </section>

              {/* Key Functionalities / Modernization Areas */}
              <section>
                <h4 className="tw-mb-3 tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                  <FontAwesomeIcon icon={faLayerGroup} className="tw-text-zinc-500" />
                  {isOngoing ? "Modernization Areas" : "Key Functionalities"}
                </h4>
                <ul className="tw-m-0 tw-p-0 tw-list-none tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 tw-gap-2.5">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="tw-flex tw-items-start tw-gap-2.5 tw-rounded-lg tw-border tw-border-zinc-800/80 tw-bg-neutral-900/60 tw-px-3.5 tw-py-2.5 tw-text-sm tw-text-zinc-300"
                    >
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="tw-mt-1 tw-shrink-0 tw-text-xs tw-text-emerald-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Supported Roles (when applicable) */}
              {project.supportedRoles && project.supportedRoles.length > 0 && (
                <section>
                  <h4 className="tw-mb-3 tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                    <FontAwesomeIcon icon={faUsers} className="tw-text-zinc-500" />
                    Supported Roles
                  </h4>
                  <div className="tw-flex tw-flex-wrap tw-gap-2">
                    {project.supportedRoles.map((role) => (
                      <span
                        key={role}
                        className="tw-rounded-md tw-border tw-border-zinc-700/80 tw-bg-zinc-900 tw-px-3 tw-py-1.5 tw-text-xs tw-font-medium tw-text-zinc-200"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* Technology Landscape (structured breakdown for modernization) */}
              {project.technologyLandscape &&
                project.technologyLandscape.length > 0 && (
                  <section>
                    <h4 className="tw-mb-3 tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                      <FontAwesomeIcon icon={faServer} className="tw-text-zinc-500" />
                      Technology Landscape
                    </h4>
                    <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 tw-gap-2.5">
                      {project.technologyLandscape.map((item) => (
                        <div
                          key={item.label}
                          className="tw-rounded-lg tw-border tw-border-zinc-800 tw-bg-[#0a0a0b] tw-px-3.5 tw-py-2.5"
                        >
                          <div className="tw-text-xs tw-font-medium tw-text-zinc-400">
                            {item.label}
                          </div>
                          <div className="tw-mt-0.5 tw-text-sm tw-text-zinc-200">
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {/* Full Technology Stack */}
              <section>
                <h4 className="tw-mb-3 tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                  <FontAwesomeIcon icon={faServer} className="tw-text-zinc-500" />
                  Technology Stack
                </h4>
                <div className="tw-flex tw-flex-wrap tw-gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="tw-rounded-md tw-border tw-border-zinc-700/70 tw-bg-zinc-800/80 tw-px-3 tw-py-1 tw-text-xs tw-font-medium tw-text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* My Responsibilities & Contributions */}
              <section className="tw-rounded-xl tw-border tw-border-zinc-800 tw-bg-[#0a0a0b] tw-p-4 sm:tw-p-5">
                <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-2 tw-mb-3">
                  <h4 className="tw-m-0 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                    My Responsibilities &amp; Contributions
                  </h4>
                  {isOngoing && (
                    <span className="tw-text-xs tw-text-amber-300/90">
                      Active ongoing initiative
                    </span>
                  )}
                </div>
                <ul className="tw-m-0 tw-pl-5 tw-space-y-2 tw-text-sm tw-text-zinc-300">
                  {project.contributions.map((item) => (
                    <li key={item} className="tw-leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Key Technical Challenges */}
              <section>
                <h4 className="tw-mb-3 tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wider tw-text-zinc-400">
                  <FontAwesomeIcon
                    icon={faTriangleExclamation}
                    className="tw-text-zinc-500"
                  />
                  Key Technical Challenges
                </h4>
                <ul className="tw-m-0 tw-pl-5 tw-space-y-2 tw-text-sm tw-text-zinc-300">
                  {project.technicalChallenges.map((challenge) => (
                    <li key={challenge} className="tw-leading-relaxed">
                      {challenge}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

ProjectDetailModal.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string,
    code: PropTypes.string,
    title: PropTypes.string,
    category: PropTypes.string,
    status: PropTypes.string,
    role: PropTypes.string,
    overview: PropTypes.string,
    businessProblem: PropTypes.string,
    solution: PropTypes.string,
    techStack: PropTypes.arrayOf(PropTypes.string),
    technologyLandscape: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      })
    ),
    keyFeatures: PropTypes.arrayOf(PropTypes.string),
    supportedRoles: PropTypes.arrayOf(PropTypes.string),
    contributions: PropTypes.arrayOf(PropTypes.string),
    technicalChallenges: PropTypes.arrayOf(PropTypes.string),
  }),
  onClose: PropTypes.func.isRequired,
};
