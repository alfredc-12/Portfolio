import { PageHeading, SiteLink } from "@/components/ui";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Contact", "Contact information for David Alfred Gludo.", "/contact");

export default function ContactPage() {
  const email = profile.email && { label: "Email", detail: profile.email, href: `mailto:${profile.email}` };
  const links = email ? [email, ...profile.links] : profile.links;
  return (
    <div className="inner-page">
      <PageHeading title="Contact" description="Let’s talk about software, analytics, or a project you have in mind." />
      <section className="inner-panel light angle-in" aria-labelledby="contact-options-title">
        <div className="frame section-space editorial-grid">
          <h2 id="contact-options-title" className="section-title">Get in touch</h2>
          {links.length || profile.resume ? <div className="contact-list">
            {links.map((link) => <div className="contact-row" key={link.href}><SiteLink href={link.href}>{link.label}</SiteLink>{link.detail && <p>{link.detail}</p>}</div>)}
            {profile.resume && <div className="contact-row"><SiteLink href={profile.resume}>Résumé</SiteLink></div>}
          </div> : <p>Contact details will appear here once published.</p>}
        </div>
      </section>
    </div>
  );
}
