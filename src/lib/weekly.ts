/**
 * "Deze week"-highlights die NIET betrouwbaar uit de Bungie API komen
 * (Nightfall-wapen, Legend Lost Sector + exotic-slot, featured dungeon/raid).
 * Dit is community-data, vul het wekelijks bij vanuit Bungie's TWID of een
 * site als blueberries.gg. Laat een veld leeg/undefined als je het niet weet.
 *
 * Tip: vraag Claude Code "ververs de weekly highlights" en ik vul dit via
 * web-research bij.
 */

export const WEEKLY_UPDATED = "2026-12-08"; // YYYY-MM-DD

export interface WeeklyHighlights {
  nightfall?: { activity: string; weapon: string };
  legendLostSector?: { name: string; exoticSlot: string };
  featuredDungeon?: string;
  featuredRaid?: string;
}

// 8-15 december 2026. Sinds The Edge of Fate is er geen wekelijkse
// Grandmaster Nightfall meer (Nightfalls roteren nu dagelijks); de wekelijkse
// premium-vanguardactiviteit is de Grandmaster Vanguard Alert.
// Featured raid/dungeon deze week weggelaten: bron noemt twee raids
// (Vault of Glass + Salvation's Edge) en twee dungeons (Ghosts of the Deep +
// The Shattered Throne) die allebei "featured and farmable" zijn, zonder
// één duidelijke rotator.
export const WEEKLY: WeeklyHighlights = {
  nightfall: {
    activity: "Grandmaster Vanguard Alert: Defiant Battleground: EDZ",
    weapon: "Adored",
  },
};
