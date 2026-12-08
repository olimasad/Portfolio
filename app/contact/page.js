import PageDock from "../../components/page-dock";
import { cvHref } from "../../lib/data";

export const metadata = {
  title: "Contact - Oliver Massaad",
};

const errorMessages = {
  missing_fields: "Please fill in your name, email, and message before sending.",
  invalid_email: "That email address doesn't look valid. Please double-check it and try again.",
};

const channels = [
  { label: "Email", value: "nebula@oliverms.com", href: "mailto:nebula@oliverms.com" },
  { label: "CV", value: "PDF", href: cvHref, download: true },
  { label: "GitHub", value: "olimasad", href: "https://github.com/olimasad", external: true },
  {
    label: "LinkedIn",
    value: "oliver-massaad",
    href: "https://www.linkedin.com/in/oliver-massaad-9765a0276/",
    external: true,
  },
];

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const sent = params?.sent === "1";
  const errorCode = params?.error;
  const errorMessage = errorCode ? errorMessages[errorCode] : null;

  return (
    <>
      <header className="apple-hero apple-hero-page">
        <p className="apple-eyebrow intro-item" data-reveal="top">
          Montreal, Canada
        </p>
        <h1 className="apple-hero-title intro-item intro-name" data-reveal="scale">
          Contact
        </h1>
        <p className="apple-hero-sub intro-item" data-reveal="right">
          Opportunities, collaboration, or a quick hello.
        </p>
      </header>

      <div className="page-body apple-home">
        <PageDock currentHref="/contact" />

        {sent ? (
          <div className="msg-success" role="alert">
            Thanks! Your message has been sent. I&apos;ll get back to you soon.
          </div>
        ) : null}
        {errorCode ? (
          <div className="msg-error" role="alert">
            {errorMessage ?? (
              <>
                Message could not be sent right now. Please email me directly at{" "}
                <a href="mailto:nebula@oliverms.com">nebula@oliverms.com</a>.
              </>
            )}
          </div>
        ) : null}

        <div className="bento-grid">
          <section className="bento bento-7" data-reveal="left">
            <h2 className="bento-title">Say Hello</h2>
            <p className="bento-lead">
              Collaboration, freelance builds, hackathon teams, or just a question about something on
              this site. The fastest way to reach me is email.
            </p>
            <a className="contact-mail" href="mailto:nebula@oliverms.com">
              nebula@oliverms.com
            </a>
            <div className="contact-actions">
              <button type="button" className="btn btn-secondary btn-pill" id="emailbutton">
                Copy Email
              </button>
              <a
                href="https://www.linkedin.com/in/oliver-massaad-9765a0276/"
                target="_blank"
                rel="noopener"
                className="btn btn-secondary btn-pill"
              >
                LinkedIn
              </a>
              <a href={cvHref} className="btn btn-secondary btn-pill" download>
                Download CV
              </a>
            </div>
            <div className="bento-pills">
              <span className="pill">Montreal, Canada</span>
              <span className="pill">(Co-op) AI Developer @ CGI</span>
              <span className="pill">English · French</span>
            </div>
          </section>

          <section className="bento bento-5" data-reveal="right">
            <h2 className="bento-title">Channels</h2>
            <div className="bento-rows">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  className="bento-row bento-row-inline"
                  href={channel.href}
                  data-reveal="right"
                  {...(channel.external ? { target: "_blank", rel: "noopener" } : {})}
                  {...(channel.download ? { download: true } : {})}
                >
                  <span className="bento-row-main">{channel.label}</span>
                  <span className="bento-row-meta">{channel.value}</span>
                </a>
              ))}
            </div>
          </section>

          <section className="bento bento-12" data-reveal="bottom">
            <h2 className="bento-title">Send a Message</h2>
            <form className="contact-form" action="/api/contact" method="POST">
              {/* Honeypot — hidden from people, tempting for bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-10000px", opacity: 0, height: 0, width: 0 }}
              />
              <div className="contact-fields">
                <div className="contact-field">
                  <label htmlFor="name">Full name</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="contact-field">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="contact-field contact-field-wide">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-pill">
                Send message
              </button>
            </form>
          </section>
        </div>
      </div>
    </>
  );
}
