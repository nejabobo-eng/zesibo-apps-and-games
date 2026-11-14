import { Page } from "../components/SiteShell";

export const metadata = {
  title: "Terms of Service | Zesibo",
  description: "Terms of Service for Zesibo products and Anna AI.",
};

export default function TermsPage() {
  return <Page eyebrow="TERMS OF SERVICE" title={<>Clear terms for<br /><em>using Zesibo.</em></>}>
    <section className="section policy-section">
      <article className="policy-card">
        <p><strong>Effective date:</strong> 14 November 2026</p>
        <p>These Terms of Service govern your use of Zesibo websites, apps, games and services, including Anna AI. By using a Zesibo service, you agree to these terms.</p>
        <h2>Using our services</h2>
        <p>You may use our services only for lawful purposes and in accordance with these terms. You are responsible for the activity performed through your account and for keeping your sign-in details and devices secure.</p>
        <h2>Connected services</h2>
        <p>Anna AI may connect to third-party services you authorize, such as Vercel. You remain responsible for your third-party accounts, projects and permissions. Anna will request confirmation before consequential actions, but you should review every proposed change before approving it.</p>
        <h2>Third-party services</h2>
        <p>Third-party platforms are governed by their own terms and privacy policies. Zesibo is not responsible for the availability, content, security or conduct of third-party services.</p>
        <h2>Availability and changes</h2>
        <p>We may improve, change, suspend or discontinue a service when reasonably necessary. We will update these terms when material changes are made. Continued use after an update means you accept the revised terms.</p>
        <h2>Disclaimer and liability</h2>
        <p>Services are provided on an "as available" basis to the extent permitted by law. You should maintain backups and independently verify important output, deployment changes, financial information and legal or professional decisions.</p>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent to <a href="mailto:support@zesibo.co.za">support@zesibo.co.za</a>.</p>
      </article>
    </section>
  </Page>;
}
