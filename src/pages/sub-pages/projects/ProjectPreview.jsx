import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLayerGroup,
  faMapLocationDot,
  faUsersGear,
  faShieldHalved,
  faArrowsRotate,
  faCube,
} from "@fortawesome/free-solid-svg-icons";

/**
 * Abstract architectural preview illustrations for enterprise projects
 * where live production screenshots cannot be shared.
 */
export default function ProjectPreview({ type }) {
  if (type === "pms") {
    return (
      <div
        aria-hidden="true"
        className="tw-relative tw-h-40 tw-w-full tw-overflow-hidden tw-rounded-lg tw-border tw-border-zinc-800 tw-bg-[#0a0a0b] tw-p-4 tw-flex tw-flex-col tw-justify-between"
      >
        <div className="tw-flex tw-items-center tw-justify-between">
          <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-[11px] tw-font-medium tw-tracking-wide tw-text-zinc-400 tw-uppercase">
            <FontAwesomeIcon icon={faLayerGroup} className="tw-text-zinc-300" />
            Architecture Preview
          </span>
          <span className="tw-rounded tw-border tw-border-zinc-700 tw-bg-zinc-900 tw-px-2 tw-py-0.5 tw-text-[10px] tw-text-zinc-300">
            Clean Architecture
          </span>
        </div>

        <div className="tw-grid tw-grid-cols-3 tw-gap-2 tw-my-auto">
          <div className="tw-rounded-md tw-border tw-border-zinc-800 tw-bg-neutral-900/90 tw-p-2">
            <div className="tw-text-[10px] tw-text-zinc-400">BOQ Control</div>
            <div className="tw-mt-1 tw-h-1.5 tw-w-4/5 tw-rounded-full tw-bg-zinc-600" />
            <div className="tw-mt-1 tw-h-1.5 tw-w-1/2 tw-rounded-full tw-bg-zinc-700" />
          </div>
          <div className="tw-rounded-md tw-border tw-border-zinc-800 tw-bg-neutral-900/90 tw-p-2">
            <div className="tw-text-[10px] tw-text-zinc-400">Execution</div>
            <div className="tw-mt-1 tw-h-1.5 tw-w-3/4 tw-rounded-full tw-bg-emerald-500/60" />
            <div className="tw-mt-1 tw-h-1.5 tw-w-2/3 tw-rounded-full tw-bg-zinc-700" />
          </div>
          <div className="tw-rounded-md tw-border tw-border-zinc-800 tw-bg-neutral-900/90 tw-p-2 tw-flex tw-flex-col tw-justify-between">
            <div className="tw-text-[10px] tw-text-zinc-400">Site Map</div>
            <FontAwesomeIcon
              icon={faMapLocationDot}
              className="tw-text-zinc-300 tw-text-sm tw-self-end"
            />
          </div>
        </div>

        <div className="tw-flex tw-items-center tw-justify-between tw-text-[10px] tw-text-zinc-500">
          <span>ASP.NET Core Web API · EF Core</span>
          <span>Docker / Linux</span>
        </div>
      </div>
    );
  }

  if (type === "gis") {
    return (
      <div
        aria-hidden="true"
        className="tw-relative tw-h-40 tw-w-full tw-overflow-hidden tw-rounded-lg tw-border tw-border-zinc-800 tw-bg-[#0a0a0b] tw-p-4 tw-flex tw-flex-col tw-justify-between"
      >
        <div className="tw-flex tw-items-center tw-justify-between">
          <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-[11px] tw-font-medium tw-tracking-wide tw-text-zinc-400 tw-uppercase">
            <FontAwesomeIcon icon={faUsersGear} className="tw-text-zinc-300" />
            Multi-Tenant Workforce
          </span>
          <span className="tw-inline-flex tw-items-center tw-gap-1 tw-rounded tw-border tw-border-zinc-700 tw-bg-zinc-900 tw-px-2 tw-py-0.5 tw-text-[10px] tw-text-zinc-300">
            <FontAwesomeIcon icon={faShieldHalved} className="tw-text-[9px]" />
            RBAC
          </span>
        </div>

        <div className="tw-grid tw-grid-cols-4 tw-gap-1.5 tw-my-auto">
          {["Tenants", "Allocation", "Schedule", "Approvals"].map((node, i) => (
            <div
              key={node}
              className="tw-rounded-md tw-border tw-border-zinc-800 tw-bg-neutral-900/90 tw-p-2 tw-flex tw-flex-col tw-gap-1.5"
            >
              <span className="tw-text-[10px] tw-text-zinc-400 tw-truncate">
                {node}
              </span>
              <div
                className={`tw-h-1.5 tw-rounded-full ${
                  i === 3 ? "tw-bg-emerald-500/60 tw-w-full" : "tw-bg-zinc-600 tw-w-3/4"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="tw-flex tw-items-center tw-justify-between tw-text-[10px] tw-text-zinc-500">
          <span>React 18 · TanStack Query</span>
          <span>SQL Server · Export</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="tw-relative tw-h-40 tw-w-full tw-overflow-hidden tw-rounded-lg tw-border tw-border-zinc-800 tw-bg-[#0a0a0b] tw-p-4 tw-flex tw-flex-col tw-justify-between"
    >
      <div className="tw-flex tw-items-center tw-justify-between">
        <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-[11px] tw-font-medium tw-tracking-wide tw-text-zinc-400 tw-uppercase">
          <FontAwesomeIcon icon={faArrowsRotate} className="tw-text-amber-300/80" />
          Modernization Roadmap
        </span>
        <span className="tw-inline-flex tw-items-center tw-gap-1 tw-rounded tw-border tw-border-zinc-700 tw-bg-zinc-900 tw-px-2 tw-py-0.5 tw-text-[10px] tw-text-zinc-300">
          <FontAwesomeIcon icon={faCube} className="tw-text-[9px]" />
          AKS
        </span>
      </div>

      <div className="tw-flex tw-items-center tw-justify-between tw-gap-2 tw-my-auto">
        <div className="tw-flex-1 tw-rounded-md tw-border tw-border-zinc-800 tw-bg-neutral-900/70 tw-p-2">
          <div className="tw-text-[10px] tw-text-zinc-500">Legacy</div>
          <div className="tw-text-[11px] tw-text-zinc-300 tw-font-medium tw-truncate">
            MVC · .NET 4.8
          </div>
        </div>
        <span className="tw-text-zinc-500 tw-text-xs">→</span>
        <div className="tw-flex-1 tw-rounded-md tw-border tw-border-amber-500/30 tw-bg-neutral-900 tw-p-2">
          <div className="tw-text-[10px] tw-text-amber-300/80">Target</div>
          <div className="tw-text-[11px] tw-text-zinc-200 tw-font-medium tw-truncate">
            .NET 8 · Angular
          </div>
        </div>
      </div>

      <div className="tw-flex tw-items-center tw-justify-between tw-text-[10px] tw-text-zinc-500">
        <span>Entra ID · Identity / JWT</span>
        <span>Power BI · .NET 10 Path</span>
      </div>
    </div>
  );
}

ProjectPreview.propTypes = {
  type: PropTypes.oneOf(["pms", "gis", "everest"]).isRequired,
};
