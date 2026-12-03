import { Page } from "../components/SiteShell";

const games = [
  { icon: "🐔", status: "LIVE ON GOOGLE PLAY · AGES 5–10", name: "Chicken Rush", text: "Guide a chicken across the farm: catch good items, dodge rocks, build your score and beat your personal best as the game gets faster.", features: ["Simple drag-to-move controls", "Sound, pause and high scores", "Quick family-friendly play"], action: "Available on Google Play" },
  { icon: "🎾", status: "CLOSED TESTING · 4 OF 12 TESTERS · AGES 5–10", name: "Tennis Tots", text: "A bright, easy-to-play tennis game where players drag their racket to return the ball, build a rally and win points, games and sets.", features: ["Play against the computer", "Two-player mode on one device", "Real tennis scoring with faster rallies"], action: "Google Play closed testing" },
  { icon: "🌱", status: "PLAY SETUP IN PROGRESS · 6 OF 11 TASKS COMPLETE", name: "Star Sprout", text: "A new Zesibo game currently being prepared for its Google Play store listing and closed test.", features: ["Store setup in progress", "Closed testing to follow", "Production access after testing"], action: "Google Play setup in progress" },
];

export default function GamesPage() {
  return <Page eyebrow="ZESIBO GAMES ON GOOGLE PLAY" title={<>Choose your <em>level.</em></>}>
    <section className="section games">
      <div className="section-heading"><p className="eyebrow">GOOGLE PLAY STATUS</p><h2>Play, test,<br /><em>level up.</em></h2><p>Every game listed here has a Google Play Console record. Availability reflects its current publishing stage.</p></div>
      {games.map((game) => <article className="game-card" key={game.name}>
        <div className="game-art"><span>{game.icon}</span></div><div className="game-info"><p className="label">{game.status}</p><h3>{game.name}</h3><p>{game.text}</p><ul>{game.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><button type="button" className="button small" disabled>{game.action}</button></div>
      </article>)}
    </section>
  </Page>;
}
