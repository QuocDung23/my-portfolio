import {
  IconArrowUpRight, IconBrandGithub, IconCode, IconDeviceDesktop,
  IconDeviceMobile, IconInfoCircle, IconRoute, IconStack2, IconUser, IconUsers,
} from "@tabler/icons-react";
import { CONTACTS, type Language } from "@/lib/constants";
import type { ProjectDetail, ProjectPlatform } from "@/lib/project-details/types";

export default function ProjectContent({ detail, platform, language, reduced }: {
  detail: ProjectDetail;
  platform: ProjectPlatform;
  language: Language;
  reduced: boolean;
}) {
  const { name, repositories, backend, architecture } = detail;
  const { note } = platform;
  const en = language === "en";

  return (
    <>
      <div className="pd-showcase">
        <div className="pd-heading">
          <h4 id="pd-title">{name}</h4>
          <a href={platform.liveUrl ?? platform.video} target="_blank" rel="noreferrer"
            aria-label={`Demo ${name} ${platform.category}`}>
            Demo <IconArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <p>{platform[language]}</p>
        {note && (
          <aside className="pd-note" aria-label={en ? "Note" : "Lưu ý"}>
            <IconInfoCircle size={16} aria-hidden="true" />
            <span>
              {note.text[language]}{" "}
              {note.emailLabel && (
                <a href={`${CONTACTS[0].href}?subject=${encodeURIComponent(
                  `${name} ${platform.category} - ${en ? "Demo request" : "Đăng ký dùng thử"}`
                )}`}>
                  {note.emailLabel[language]}
                </a>
              )}
            </span>
          </aside>
        )}
        <video key={platform.id} src={platform.video} controls muted playsInline loop
          autoPlay={!reduced} aria-label={`${name} ${platform.category} demo`} />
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
            <strong><IconUsers size={18} aria-hidden="true" />{en ? "Project type" : "Loại dự án"}</strong>
            {detail.ownership === "team" ? (en ? "Team" : "Nhóm") : (en ? "Personal" : "Cá nhân")}
          </div>
          <div className="pd-role">
            <strong><IconUser size={18} aria-hidden="true" />{en ? "My role" : "Vai trò"}</strong>
            {platform.role}
          </div>
        </div>
        <div className="pd-context">
          <div>
            <h5>{en ? "The problem" : "Vấn đề cần giải quyết"}</h5>
            <p>{platform.problem[language]}</p>
          </div>
          <div>
            <h5>{en ? "Goal" : "Mục tiêu"}</h5>
            <p>{platform.goal[language]}</p>
          </div>
        </div>
      </div>
      <div className="pd-info">
        <h4><IconCode />{en ? "How it works" : "Tính năng chính"}</h4>
        <ul>
          {platform.features[language].map(feature => <li key={feature}>{feature}</li>)}
        </ul>
        <h4><IconStack2 />{en ? "Technology" : "Công nghệ"}</h4>
        <dl>
          <dt>{platform.category}</dt>
          <dd>{platform.technologies.join(", ")}</dd>
          {backend && <><dt>Backend</dt><dd>{backend.join(", ")}</dd></>}
        </dl>
        {architecture && (
          <>
            <h4><IconRoute />{en ? "System architecture" : "Kiến trúc tổng quan"}</h4>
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
            <p>{architecture.overview[language]}</p>
            <p>
              {architecture.coreTitle && <strong>{architecture.coreTitle[language]} </strong>}
              {architecture.core[language]}
            </p>
          </>
        )}
      </div>
    </>
  );
}
