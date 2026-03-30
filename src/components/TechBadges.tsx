import { featureFlags } from "../config/featureFlags";

const badges = [
  "TypeScript",
  "Redux Toolkit",
  "RTK Query",
  "React Router",
  "Redux Persist",
  "Feature Flags",
  "Lazy Routes",
];

function TechBadges() {
  if (!featureFlags.showTechBadges) {
    return null;
  }

  return (
    <section className="tech-badges">
      {badges.map((badge) => (
        <span key={badge} className="tech-badge">
          {badge}
        </span>
      ))}
    </section>
  );
}

export default TechBadges;
