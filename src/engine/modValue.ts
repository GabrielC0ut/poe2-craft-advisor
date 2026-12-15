/**
 * What buyers pay for, per item class: mod family (RePoE `type`) -> value 0..1.
 * 1 = chase mod, ~0.8 good, ~0.5 useful/secondary, 0.2 filler (nobody pays for it).
 *
 * Sourced from guides, not from trade data (the trade site blocks cloud servers, and poe.ninja's
 * builds API is not for third-party use and does not expose rare item mods). Sources (S*):
 *   S1 "What Modifiers Are Actually Good? Guide for Path of Exile 2" https://www.youtube.com/watch?v=ov8aPVAb5XA
 *      (1.0: Spirit, desecrated, Genesis mods), timestamps in the rules below.
 *   S2 "How to Determine 'Good' Items in Path of Exile 2" https://www.youtube.com/watch?v=Ei8LHjIGL9Q
 *   S3 Mobalytics, "A Pro's Guide to Gearing, Pricing & Making Mirrors" (Dec 2026)
 *      https://mobalytics.gg/poe-2/guides/pro-guide-to-gearing-pricing-and-making-mirrors
 *   S4 Maxroll, "How to Craft in Path of Exile 2" (1.0) https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2
 * Families not listed fall back to the class-group heuristics in improve.ts. Details:
 * docs/research/MOD_VALUES.md.
 */

export interface ModValueRule {
  /** Matches the mod family (`type`). */
  type: RegExp;
  value: number;
  /** Source tag(s), see header. */
  src: string;
}

const RES_ELE = /^(Fire|Cold|Lightning)Resistance$|^AllResistances$|^(Fire|Cold|Lightning)And(Fire|Cold|Lightning)/;
const RES_CHAOS = /ChaosResistance|AndChaosDamageResistance/;
const LIFE = /^IncreasedLife$|^MaximumLifeIncreasePercent$/;
const LOCAL_DEF = /^Local(Base)?(PhysicalDamageReductionRating|EvasionRating|EnergyShield|Armour|Evasion|Increased(Armour|Evasion|EnergyShield)|ArmourAnd|EvasionAnd)/;
const ATTACK_ADDED = /^(Physical|Fire|Cold|Lightning)Damage$/; // "Adds # to # <type> damage to Attacks" (non-local)
const FILLER_DEF = /^LifeRegeneration$|^Reduced(Shock|Chill|Freeze|Burn|Bleed|Poison|Ignite)Duration|StunThreshold$|^Thorns/;
const ATTRS = /^(Strength|Dexterity|Intelligence)$|^(Strength|Dexterity|Intelligence)And/;

const ARMOUR_COMMON: ModValueRule[] = [
  { type: RES_CHAOS, value: 1, src: "S2 04:02 (chaos res worth more than elemental)" },
  { type: RES_ELE, value: 0.9, src: "S1, S2 00:30, S3" },
  { type: LIFE, value: 1, src: "S2 00:30" },
  { type: FILLER_DEF, value: 0.2, src: "S1 17:30, 19:42, 22:19" },
  { type: /^LocalAttributeRequirements$/, value: 0.15, src: "S1 17:30" },
];

export const MOD_VALUES: Record<string, ModValueRule[]> = {
  Boots: [
    { type: /^MovementVelocity$/, value: 1, src: "S1 17:48, S2 01:03, S3, S4" },
    { type: LOCAL_DEF, value: 0.9, src: "S1 17:48" },
    { type: /^IncreasedMana$/, value: 0.5, src: "S1 18:28 (ES/armour boots)" },
    { type: ATTRS, value: 0.3, src: "S1 17:39" },
    ...ARMOUR_COMMON,
  ],
  Gloves: [
    { type: ATTACK_ADDED, value: 1, src: "S1 24:28" },
    { type: /SkillGemLevel/, value: 1, src: "S1 23:37" },
    { type: /^IncreasedAttackSpeed$/, value: 0.8, src: "S1 25:02" },
    { type: /^CriticalStrike/, value: 0.8, src: "S1" },
    { type: /Leech/, value: 0.6, src: "S1 25:02" },
    { type: /^IncreasedMana$/, value: 0.5, src: "S1 24:36" },
    // Gloves are the slot players give up resistances/defences on for damage (S1 23:18).
    { type: RES_CHAOS, value: 0.6, src: "S1 23:18" },
    { type: RES_ELE, value: 0.5, src: "S1 23:18" },
    { type: LOCAL_DEF, value: 0.5, src: "S1 23:18" },
    { type: LIFE, value: 0.7, src: "S2 00:30" },
    { type: FILLER_DEF, value: 0.2, src: "S1" },
    { type: /^LocalAttributeRequirements$/, value: 0.15, src: "S1" },
  ],
  Helmet: [
    { type: /^CriticalStrikeChance$/, value: 1, src: "S1 22:01, S3 (T1 ES + T1 crit helmets)" },
    { type: /MinionSpellSkillGemLevel|MinionSkillGemLevel/, value: 1, src: "S1 22:01, S3" },
    { type: LOCAL_DEF, value: 1, src: "S1 21:33, 21:40 (ES helmets hold the most value)" },
    { type: /Accuracy/, value: 0.2, src: "S1 22:19" },
    { type: ATTRS, value: 0.5, src: "S1 21:33" },
    ...ARMOUR_COMMON,
  ],
  "Body Armour": [
    { type: /^BaseSpirit$/, value: 1, src: "S1 19:57 (T1 Spirit skyrockets the price)" },
    { type: LOCAL_DEF, value: 1, src: "S1 19:50" },
    ...ARMOUR_COMMON,
  ],
  Belt: [
    { type: LIFE, value: 1, src: "S1 16:16, S2" },
    { type: RES_CHAOS, value: 1, src: "S1 16:16, S2 04:02" },
    { type: RES_ELE, value: 1, src: "S1 16:16" },
    { type: /^IncreasedMana$/, value: 0.6, src: "S1 16:16" },
    { type: /Flask|Charm/, value: 0.45, src: "S2 (secondary)" },
    { type: /StunThreshold|^Thorns|^LifeRegeneration$/, value: 0.2, src: "S2, S1" },
    { type: /^PhysicalDamageReductionRating$/, value: 0.4, src: "[inferred]" },
  ],
  Ring: [
    { type: ATTACK_ADDED, value: 1, src: "S1 27:22 (lightning first)" },
    { type: RES_CHAOS, value: 1, src: "S2 03:41, 04:02" },
    { type: RES_ELE, value: 1, src: "S1 27:22, S2 03:41" },
    { type: LIFE, value: 1, src: "S2" },
    { type: /^IncreasedCastSpeed$/, value: 1, src: "[inferred: caster rings]" },
    { type: /Leech/, value: 0.6, src: "S1 28:27" },
    { type: /^(Strength|Dexterity|Intelligence)$/, value: 0.6, src: "S1 28:37" },
    { type: /^AllAttributes$/, value: 0.8, src: "S1 28:37" },
    { type: /^IncreasedMana$/, value: 0.4, src: "S2 05:27" },
  ],
  Amulet: [
    { type: /SkillGemLevel/, value: 1, src: "S1 31:18, S3" },
    { type: /^BaseSpirit$/, value: 1, src: "S1 31:18, S2 03:39, S3" },
    { type: LIFE, value: 1, src: "S2 03:39" },
    { type: /^SpellDamage$/, value: 1, src: "S1 32:21" },
    { type: /^IncreasedMana$|^MaximumManaIncreasePercent$/, value: 0.6, src: "S1 32:21 (spell amulets)" },
    { type: RES_CHAOS, value: 0.9, src: "S2" },
    { type: RES_ELE, value: 0.8, src: "S1 31:16" },
    { type: /^AllAttributes$/, value: 0.8, src: "S1, S2" },
    { type: /^(Strength|Dexterity|Intelligence)$/, value: 0.6, src: "S1, S2" },
  ],
  Wand: [
    { type: /SpellSkillGemLevel/, value: 1, src: "S1 09:54, S2 02:51" },
    { type: /^IncreasedCastSpeed$|^SpellCriticalStrike/, value: 1, src: "S1 10:04" },
    { type: /WandMoreSpellDamage|DamageGainedAs/, value: 1, src: "S1 10:46, S2 02:32" },
    { type: /^ManaRegeneration$/, value: 0.5, src: "S1 10:15" },
    { type: /^IncreasedMana$/, value: 0.3, src: "S1 10:29" },
  ],
  Staff: [
    { type: /SpellSkillGemLevel/, value: 1, src: "S1 09:54, S2 02:51" },
    { type: /^IncreasedCastSpeed$|^SpellCriticalStrike/, value: 1, src: "S1 10:04" },
    { type: /SpellDamage|DamageGainedAs/, value: 1, src: "S2 02:32" },
    { type: /^ManaRegeneration$/, value: 0.5, src: "S1 10:15" },
    { type: /^IncreasedMana$/, value: 0.3, src: "S1 10:29" },
  ],
  Bow: [
    { type: /^Local(Fire|Cold|Lightning)Damage$|^IncreasedWeaponElementalDamagePercent$/, value: 1, src: "S2 02:25" },
    { type: /^LocalIncreasedAttackSpeed$/, value: 1, src: "S2 02:25" },
  ],
};

/** Martial weapons share these (S1 02:22-05:16, S2 01:54-02:15). Class rules above win. */
export const MARTIAL_RULES: ModValueRule[] = [
  { type: /^LocalPhysicalDamage$|^LocalPhysicalDamagePercent$|^LocalIncreasedPhysicalDamagePercentAndAccuracy/, value: 1, src: "S1 02:22, S2 01:54" },
  { type: /SkillGemLevel/, value: 1, src: "S1 04:20" },
  { type: /^LocalCriticalStrike/, value: 1, src: "S1 04:37" },
  { type: /^LocalIncreasedAttackSpeed$/, value: 0.9, src: "S1 05:14, S2 01:54" },
  { type: /^Local(Fire|Cold|Lightning)Damage$|^IncreasedWeaponElementalDamagePercent$/, value: 0.85, src: "S1 03:01" },
  { type: /Leech/, value: 0.5, src: "S1 05:16" },
  { type: ATTRS, value: 0.35, src: "S2 01:54" },
  { type: /^LocalAccuracyRating$/, value: 0.4, src: "[inferred]" },
  { type: /LightRadius/, value: 0.15, src: "S1 (filler)" },
  { type: /^LocalAttributeRequirements$/, value: 0.15, src: "S2" },
];

const MARTIAL = new Set([
  "One Hand Sword", "Two Hand Sword", "One Hand Axe", "Two Hand Axe", "One Hand Mace", "Two Hand Mace",
  "Dagger", "Spear", "Claw", "Warstaff", "Flail", "Bow", "Crossbow", "Talisman",
]);

/** Sourced value of a mod family on an item class, or null when no rule covers it. */
export function sourcedValue(itemClass: string, type: string): number | null {
  for (const r of MOD_VALUES[itemClass] ?? []) if (r.type.test(type)) return r.value;
  if (MARTIAL.has(itemClass)) for (const r of MARTIAL_RULES) if (r.type.test(type)) return r.value;
  return null;
}

/**
 * Mods an item of this class needs to be worth anything; without them buyers skip it no matter
 * the rest (S2 01:03 "Boots require Movement Speed to be valuable"; S4 saves rare boots that lack it).
 */
export const KEY_MODS: Record<string, { type: RegExp; label: string }> = {
  Boots: { type: /^MovementVelocity$/, label: "Movement Speed" },
};
