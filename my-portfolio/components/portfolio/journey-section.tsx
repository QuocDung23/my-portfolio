import { TIMELINE } from "@/lib/constants";

type JourneySectionProps = {
  english: boolean;
};

/** Chronological education and experience timeline section. */
export default function JourneySection({ english }: JourneySectionProps) {
  return (
    <section className="journey section" id="journey" aria-labelledby="journey-title">
      <h2 className="section-heading" id="journey-title">{english ? "Journey" : "Hành trình"}</h2>
      <ol className="timeline" lang="en">
        {TIMELINE.map((entry) => (
          <li key={entry.label}>
            <span className="timeline-date">{entry.date}</span>
            <article className="timeline-card">
              <span>{entry.label}</span>
              <h3>{entry.role}</h3>
              <p>{entry.organization}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
