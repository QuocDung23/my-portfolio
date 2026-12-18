import Image from "next/image";
import { HERO_TECHS } from "@/lib/constants";

type HeroSectionProps = {
  english: boolean;
};

/** Opening hero section with introduction, CTAs, and favorite tech icons. */
export default function HeroSection({ english }: HeroSectionProps) {
  return (
    <section className="hero" id="intro">
      <p className="hero-role" lang="en">Full-stack developer</p>
      <h1 lang="en">Hi, I’m <span>Quoc Dung</span></h1>
      <p className="hero-lead">
        {english
          ? "I build web apps with React and TypeScript, from the interface to the API."
          : "Mình xây dựng ứng dụng web với React và TypeScript, từ giao diện đến API."}
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href="#taskmgr">{english ? "View projects" : "Xem dự án"}</a>
        <a className="button" href="#contact">{english ? "Contact" : "Liên hệ"}</a>
      </div>
      <ul className="hero-stack" aria-label={english ? "Favorite tools" : "Công nghệ yêu thích"}>
        {HERO_TECHS.map((name) => (
          <li key={name} title={name}>
            <Image src={`/tech/${name.toLowerCase().replace(".", "")}.svg`} alt={name} width={30} height={30} />
          </li>
        ))}
      </ul>
    </section>
  );
}
