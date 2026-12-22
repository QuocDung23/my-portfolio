import { useTranslation } from "react-i18next";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import { useState } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url,
).toString();

export default function CvPreview({ file, width }: {
  file: string;
  width: number;
}) {
  const { t } = useTranslation();
  const [pages, setPages] = useState(0);
  const loading = t("cv.loading");
  const error = <a href={file} target="_blank" rel="noreferrer">
    {t("cv.error")}
  </a>;
  return (
    <Document file={file} loading={loading} error={error} externalLinkTarget="_blank"
      onLoadSuccess={({ numPages }) => setPages(numPages)}>
      {Array.from({ length: pages }, (_, i) => (
        <Page key={i} pageNumber={i + 1} width={width} loading={loading} error={error}
          devicePixelRatio={Math.min(window.devicePixelRatio, 2)} />
      ))}
    </Document>
  );
}
