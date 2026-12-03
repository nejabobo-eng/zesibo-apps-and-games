import { Page } from "../components/SiteShell";

export default function DownloadPage() {
  return <Page eyebrow="GOOGLE PLAY ONLY" title={<>Official releases,<br /><em>one safe place.</em></>}>
    <section className="download section"><div><p className="eyebrow">ANDROID</p><h2>Zesibo apps and games<br /><em>are published through Google Play.</em></h2><p>We do not provide direct APK downloads. Each listed Zesibo title is managed through Google Play Console and will be available on Google Play when its release status permits.</p></div><div className="download-card"><span className="icon">▶</span><div><strong>Google Play distribution</strong><small>Managed releases • verified publishing status</small></div><button type="button" disabled>Check each title’s status</button></div></section>
  </Page>;
}
