import { profile } from "@/lib/data";
import Icon from "./Icon";

export default function Contact() {
  return (
    <footer className="wrap section-body" id="contact">
      <h2>Get in touch</h2>
      <p className="mt-4 mb-7 text-muted">
        I’m open to roles and collaborations in AI engineering.
      </p>
      <a className="btn primary" href={"mailto:" + profile.email}>
        {profile.email} <Icon name="arrow" />
      </a>
      <div className="flex flex-wrap items-center gap-6 mt-16 border-t border-line pt-6">
        {[
          ["GitHub", profile.github],
          ["Kaggle", profile.kaggle],
          ["X", profile.x],
        ].map(([name, url]) => (
          <a
            key={name}
            className="inline-link"
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            {name} <Icon name="arrow" size={14} />
          </a>
        ))}
        <a
          className="text-muted hover:text-ink md:ml-auto text-sm"
          href="#home"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
