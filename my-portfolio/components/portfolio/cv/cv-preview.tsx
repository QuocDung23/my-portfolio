import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import { useState } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url,
).toString();

export default function CvPreview({ file, width, english }: {
  file: string;
  width: number;
  english: boolean;
}) {
  const [pages, setPages] = useState(0);
  const loading = english ? "Loading CV…" : "Đang tải CV…";
  const error = <a href={file} target="_blank" rel="noreferrer">
    {english ? "Preview unavailable. Open PDF" : "Không thể xem trước. Mở PDF"}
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
