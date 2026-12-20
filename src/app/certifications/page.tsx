import Image from "next/image";
import { PageHeading, SiteLink } from "@/components/ui";
import { certifications } from "@/data/certifications";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata("Certifications", "Credential archive for David Alfred Gludo.", "/certifications");

export default function CertificationsPage() {
  return (
    <div className="inner-page">
      <PageHeading title="Certifications" description="Certificates and their verification details." />
      <section className="inner-panel light angle-in" aria-labelledby="credentials-list-title">
        <div className="frame section-space editorial-grid">
          <h2 id="credentials-list-title" className="section-title">Credentials</h2>
          {certifications.length ? <div className="disclosures">{certifications.map((item) => {
            const hasDetails = item.description || item.id || item.preview || item.certificate || item.verification;
            const title = <><span>{item.name}</span><span className="credential-meta">{item.issuer}{item.date && <> · <time dateTime={item.date.iso}>{item.date.label}</time></>}</span></>;
            return hasDetails ? (
              <details className="credential-detail" key={`${item.name}-${item.issuer}`}>
                <summary><span>{title}</span><span className="disclosure-icon" aria-hidden="true" /></summary>
                <div className="editorial-copy">
                  {item.description && <p>{item.description}</p>}
                  {item.id && <p>Credential ID {item.id}</p>}
                  {item.preview && <Image className="credential-preview-image" {...item.preview} alt={item.preview.alt} sizes="(min-width: 721px) 47vw, 93vw" />}
                  <div className="actions">
                    {item.certificate && <SiteLink href={item.certificate}>View certificate</SiteLink>}
                    {item.verification && <SiteLink href={item.verification}>Verify credential</SiteLink>}
                  </div>
                </div>
              </details>
            ) : <div className="credential-static" key={`${item.name}-${item.issuer}`}>{title}</div>;
          })}</div> : <p>No credentials have been published yet.</p>}
        </div>
      </section>
    </div>
  );
}
