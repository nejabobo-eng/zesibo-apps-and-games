import { Page } from "../components/SiteShell";

const apps = [
  { icon: "🧾", status: "CLOSED TESTING · 11 OF 12 TESTERS", name: "QuickInvoice", text: "Create invoices and quotes with your business profile, logo, VAT, discounts, payment details and terms. Save documents on your phone, export polished PDFs, and create or restore a backup you choose." },
  { icon: "🧮", status: "CLOSED TESTING · 8 OF 12 TESTERS", name: "QuickCalc", text: "An offline calculator suite with a basic calculator and recent history, financial tools for loans, savings goals and compound growth, plus scientific functions for everyday problem-solving." },
  { icon: "🔒", status: "READY TO APPLY FOR PRODUCTION", name: "SafeDiary", text: "A personal diary for writing, searching and starring private notes. Organise entries with Notes, Favourites and Bin, protect access with a PIN, and create or restore your own backup file." },
  { icon: "🎞️", status: "LIVE ON GOOGLE PLAY", name: "Photo Reel", text: "Turn up to 16 photos into a short video reel. Add optional text, choose a writing style and transition, include music, then generate and share your video from your phone.", href: "https://play.google.com/store/apps/details?id=com.photoreel.app" },
];

export default function AppsPage() {
  return <Page eyebrow="ZESIBO APPS ON GOOGLE PLAY" title={<>Useful tools,<br /><em>one trusted store.</em></>}>
    <section className="section website-cta"><p className="eyebrow">CUSTOM APP DEVELOPMENT</p><h2>Have an app idea?<br /><em>Let’s build it together.</em></h2><p>Whether it is an app for your business, a new product or a solution to an everyday problem, share your idea with Zesibo. We can discuss your requirements and the development process.</p><a className="button" href="mailto:support@zesibo.co.za?subject=Custom%20app%20development">Tell us your app idea</a></section>
    <section className="parents section">
      <div className="section-heading">
        <p className="eyebrow">GOOGLE PLAY STATUS</p>
        <h2>Built for Android.<br /><em>Released with care.</em></h2>
        <p>Every Zesibo app listed here has a Google Play Console record. Statuses are updated to reflect the current publishing stage.</p>
      </div>
      <div className="parent-grid app-grid">
        {apps.map((app) => <article className="app-card" key={app.name}>
          <span>{app.icon}</span><p className="label">{app.status}</p><h3>{app.name}</h3><p>{app.text}</p>
          {app.href ? <a className="button small" href={app.href} target="_blank" rel="noopener noreferrer">Get Photo Reel on Google Play ↗</a> : <button type="button" disabled>{app.status.includes("PRODUCTION") ? "Google Play production request" : "Google Play closed testing"}</button>}
        </article>)}
      </div>
    </section>
  </Page>;
}
