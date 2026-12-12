import { BadgeImage, formatSerial } from "./badgeUtils";

// Insignias conmemorativas del autor junto a su nick en el chat general (el back las manda en
// cada mensaje como badges: [{ key, serial }], Fundador primero).
const BADGE_META = {
  founder: { title: "Fundador" },
  first_christmas_2026: { title: "Primera Navidad" },
};

export default function ChatBadges({ badges }) {
  if (!Array.isArray(badges) || badges.length === 0) return null;
  return (
    <>
      {badges.map((b) => {
        const meta = BADGE_META[b.key] || BADGE_META.first_christmas_2026;
        const title = `${meta.title} ${formatSerial(b.serial)}`;
        return (
          <span key={b.key} title={title} className="inline-flex shrink-0">
            <BadgeImage
              badgeKey={b.key}
              src={`/assets/xmas/${b.key === "founder" ? "badge_founder" : "badge_first_christmas_2026"}.png`}
              alt={title}
              className="w-4 h-4 inline-block object-contain"
            />
          </span>
        );
      })}
    </>
  );
}
