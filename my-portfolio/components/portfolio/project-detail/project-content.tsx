import { useTranslation } from "react-i18next";
import {
  IconArrowUpRight, IconBrandGithub, IconCode, IconDeviceDesktop,
  IconDeviceMobile, IconInfoCircle, IconRoute, IconStack2, IconUser, IconUsers,
} from "@tabler/icons-react";
import { CONTACTS } from "@/lib/constants";
import type { ProjectDetail, ProjectPlatform } from "@/lib/project-details/types";

export default function ProjectContent({ detail, platform, reduced }: {
  detail: ProjectDetail;
  platform: ProjectPlatform;
  reduced: boolean;
}) {
  const { t } = useTranslation();
  const { name, repositories, backend, architecture } = detail;
  const key = `work.${platform.id}`;
  const note = t(`${key}.text`, { defaultValue: "" });
  const emailLabel = t(`${key}.emailLabel`, { defaultValue: "" });
  const features = t(`${key}.features`, { returnObjects: true }) as string[];
  const coreTitle = t(`architecture.${detail.id}.coreTitle`, { defaultValue: "" });

  return (
    <>
      <div className="pd-showcase">
        <div className="pd-heading">
          <h4 id="pd-title">{name}</h4>
          <a href={platform.liveUrl ?? platform.video} target="_blank" rel="noreferrer"
            aria-label={`Demo ${name} ${t(`platform.${platform.category}`)}`}>
            Demo <IconArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <p>{t(`${key}.summary`)}</p>
        {note && (
          <aside className="pd-note" aria-label={t("projects.note")}>
            <IconInfoCircle size={16} aria-hidden="true" />
            <span>
              {note}{" "}
              {emailLabel && (
                <a href={`${CONTACTS[0].href}?subject=${encodeURIComponent(
                  `${name} ${t(`platform.${platform.category}`)} - ${t("projects.demoRequest")}`
                )}`}>
                  {emailLabel}
                </a>
              )}
            </span>
          </aside>
        )}
        <video key={platform.id} src={platform.video} controls muted playsInline loop
          autoPlay={!reduced} aria-label={`${name} ${t(`platform.${platform.category}`)} demo`} />
        <div className="pd-meta">
          {repositories && (
            <div>
              <strong><IconBrandGithub size={18} aria-hidden="true" /> GitHub</strong>
              <div className="pd-repos">
                {Object.entries(repositories).map(([label, repo]) => (
                  <a key={label} href={`https://github.com/${repo}`} target="_blank" rel="noreferrer">
                    {label} <IconArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          )}
          <div>
            <strong><IconUsers size={18} aria-hidden="true" />{t("projects.type")}</strong>
            {t(`projects.${detail.ownership}`)}
          </div>
          <div className="pd-role">
            <strong><IconUser size={18} aria-hidden="true" />{t("projects.role")}</strong>
            {t(`${key}.role`)}
          </div>
        </div>
        <div className="pd-context">
          <div>
            <h5>{t("projects.problem")}</h5>
            <p>{t(`${key}.problem`)}</p>
          </div>
          <div>
            <h5>{t("projects.goal")}</h5>
            <p>{t(`${key}.goal`)}</p>
          </div>
        </div>
      </div>
      <div className="pd-info">
        <h4><IconCode />{t("projects.features")}</h4>
        <ul>
          {features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
        <h4><IconStack2 />{t("skills.technology")}</h4>
        <dl>
          <dt>{t(`platform.${platform.category}`)}</dt>
          <dd>{platform.technologies.join(", ")}</dd>
          {backend && <><dt>Backend</dt><dd>{backend.join(", ")}</dd></>}
        </dl>
        {architecture && (
          <>
            <h4><IconRoute />{t("projects.architecture")}</h4>
            <div className="pd-architecture" lang="en">
              <div className="pd-clients">
                {architecture.clients.map(({ category, label }) => {
                  const Icon = category === "Mobile" ? IconDeviceMobile : IconDeviceDesktop;
                  return <span key={label}><Icon size={16} /> {label}</span>;
                })}
              </div>
              <strong>{architecture.gateway}</strong>
              <div className="pd-services">
                <b>{architecture.service}</b>
                <span>{architecture.modules.join(", ")}</span>
              </div>
            </div>
            <p>{t(`architecture.${detail.id}.overview`)}</p>
            <p>
              {coreTitle && <strong>{coreTitle} </strong>}
              {t(`architecture.${detail.id}.core`)}
            </p>
          </>
        )}
      </div>
    </>
  );
}
