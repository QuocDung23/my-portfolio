"use client";

import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { IconDownload, IconExternalLink, IconMinus, IconPlus, IconFileCv } from "@tabler/icons-react";
import MacWindow from "../mac-window";
import "./cv-dialog.css";

const CvPreview = dynamic(() => import("./cv-preview"), { ssr: false });

export default function CvDialog({ trigger, onClose }: {
  trigger: HTMLButtonElement;
  onClose: () => void;
}) {
  const { t, i18n } = useTranslation();
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(100);
  const code = i18n.language.toUpperCase();
  const file = `/cv/Nguyen-Quoc-Dung-CV-${code}-v2.pdf`;

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(viewport.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <MacWindow
      className="cv-dialog"
      trigger={trigger}
      titleId="cv-title"
      onDismiss={onClose}
      toolbar={
        <>
          <strong id="cv-title">
            <IconFileCv size={18} aria-hidden="true" />
            <span>Quoc Dung · </span>CV {code}
          </strong>
          <div className="cv-actions">
            <a href={file} target="_blank" rel="noopener noreferrer" aria-label={t("cv.open")}>
              <IconExternalLink size={18} />
            </a>
            <a className="cv-download" href={file} download>
              <IconDownload size={17} />{t("cv.download")}
            </a>
          </div>
        </>
      }
    >
      <div className="cv-viewport" ref={viewport} tabIndex={0} role="region" aria-labelledby="cv-title">
        {width > 0 && <CvPreview file={file} width={Math.round(width * zoom / 100)} />}
      </div>
      <footer>
        <button type="button" disabled={zoom <= 50} onClick={() => setZoom(zoom - 25)} aria-label={t("cv.zoomOut")}><IconMinus size={17} /></button>
        <button type="button" onClick={() => setZoom(100)} aria-label={t("cv.fit")}>{zoom}%</button>
        <button type="button" disabled={zoom >= 250} onClick={() => setZoom(zoom + 25)} aria-label={t("cv.zoomIn")}><IconPlus size={17} /></button>
      </footer>
    </MacWindow>
  );
}
