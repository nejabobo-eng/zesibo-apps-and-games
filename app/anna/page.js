import { Page } from "../components/SiteShell";

export const metadata = {
  title: "Anna AI | Vercel Integration Documentation",
  description: "Documentation for connecting Anna AI with Vercel.",
};

export default function AnnaDocumentationPage() {
  return <Page eyebrow="ANNA AI" title={<>Vercel integration<br /><em>documentation.</em></>}>
    <section className="section policy-section">
      <article className="policy-card">
        <p><strong>Last updated:</strong> 14 November 2026</p>
        <h2>What Anna connects</h2>
        <p>Anna AI can connect to an authorized Vercel account or team to help you inspect projects and deployments, understand deployment status, and take supported project or deployment actions when you explicitly ask Anna to do so.</p>
        <h2>Permissions</h2>
        <p>The Anna Vercel integration requests access to projects and deployments. The permissions shown by Vercel at installation control what Anna can access. Anna uses project and deployment information only to fulfil your request.</p>
        <h2>Your control</h2>
        <p>Anna does not make a repository, deployment or project change merely because it can access a service. Before a consequential action, Anna presents the intended change and waits for your explicit approval.</p>
        <h2>Security</h2>
        <p>Connection credentials are stored in encrypted form on Anna's server. Do not share your passwords, API tokens or recovery codes with Anna. You can disconnect the integration from Anna Settings or remove it from Vercel at any time.</p>
        <h2>Support</h2>
        <p>For connection, access or privacy questions, contact <a href="mailto:support@zesibo.co.za">support@zesibo.co.za</a>.</p>
      </article>
    </section>
  </Page>;
}
