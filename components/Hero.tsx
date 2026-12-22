import { profile } from "@/lib/data";
import Icon from "./Icon";
import Sculpture from "./Sculpture";

export default function Hero() {
  return (
    <section className="wrap intro">
      <div className="intro-copy">
        <div className="status">
          <i />
          {profile.status}
          <span />
          Chennai, India
        </div>
        <h1>
          {profile.name}
          <b>.</b>
        </h1>
        <p className="role">{profile.role}</p>
        <p className="bio">{profile.tagline}</p>
        <div className="flex gap-3">
          <a className="btn primary" href="#projects">
            View work <Icon name="down" />
          </a>
          <a
            className="btn"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" size={19} /> GitHub
          </a>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}
