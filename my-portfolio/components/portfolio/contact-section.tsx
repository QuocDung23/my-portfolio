import { CONTACTS, KEY_ROWS } from "@/lib/constants";

type ContactSectionProps = {
  english: boolean;
};

/** Contact CTA paired with the keyboard-grid social links. */
export default function ContactSection({ english }: ContactSectionProps) {
  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h2 id="contact-title">{english ? "Let’s work together." : "Cùng làm việc nhé."}</h2>
        <p>{english ? "I’m open to new opportunities." : "Mình sẵn sàng cho cơ hội mới."}</p>
        <a className="button button-primary" href={CONTACTS[0].href}>{english ? "Email me" : "Gửi email"}</a>
      </div>
      <div className="keyboard">
        {KEY_ROWS.flatMap(({ start, keys }) => keys.map((key, index) => (
          <span
            className="key"
            key={key}
            aria-hidden="true"
            style={{ gridArea: `${Math.floor((start + index - 1) / 6) + 1} / ${(start + index - 1) % 6 + 1}` }}
          >
            {key}
          </span>
        )))}
        {CONTACTS.map((contact) => (
          <a className={`contact-card contact-${contact.position}`} href={contact.href} key={contact.name}>
            <span className="contact-mark" aria-hidden="true">{contact.mark}</span>
            <strong>{contact.name}</strong>
            <span className="contact-address">{contact.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
