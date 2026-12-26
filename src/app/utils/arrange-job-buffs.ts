import { ActiveSkillModel } from '../jobs/_character-base.abstract';

/**
 * Group the buffs by job line and insert a header row before each group.
 * The header is an item with no options, so the buff list renders only its title.
 */
const BuffGroups: { title: string; names: string[] }[] = [
  { title: 'Cardinal / Arch Bishop / Priest', names: ['Impositio Manus', 'Cantocandidus', 'Clementia', 'Expiatio', 'Oratio', 'Competentia', '_Religio_Benedictum', '_Argutus Vita_Telum', 'Presens Acies'] },
  { title: 'Inquisitor', names: ['Oleum Sanctum'] },
  { title: 'Meister / Blacksmith / Merchant', names: ['Crazy Uproar', 'Adrenaline Rush', 'Power Thrust', 'Weapon Perfection', '_Meister_Quake'] },
  { title: 'Genetic / Alchemist', names: ['Debuff_Spore Explosion'] },
  { title: 'Swordsman', names: ['Magnum Break'] },
  { title: 'Crusader', names: ['Shield Spell'] },
  { title: 'Rogue / Assassin line', names: ['Raid', 'Venom Impression', 'Dark Claw'] },
  { title: 'High Wizard / Warlock / Arch Mage', names: ['Mystical Amplification', 'Comet Amp', 'All Bloom lv4'] },
  { title: 'Sage / Sorcerer / Elemental Master', names: ['_Land_Sage', 'Striking', '_Insignia', 'Spell Enchanting'] },
  { title: 'Bard / Dancer line', names: ['Party Rush To Windmill', 'Party Rush To Windmill Lesson', 'Bragi\'s Poem', 'Swing Dance', 'Moonlight Serenade', 'Party Dance With Wug', 'Party Unlimited Humming Voice', 'Party Prontera March', 'Party Serenade of Jawaii'] },
  { title: 'Summoner', names: ['Bunch of Shrimp'] },
  { title: 'Soul Ascetic', names: ['Soul', '_Talisman_pAtk_sMatk', 'Talisman of Five Elements', 'Soul of Heaven and Earth'] },
];

const OtherGroupTitle = 'Other / Event';

// Real skill names (and the job) for buffs whose labels are defined elsewhere
const BuffLabels: Record<string, string> = {
  "Bragi's Poem": "Poem of Bragi Lv10 (Minstrel / Wanderer)",
  "Swing Dance": "Swing Dance Lv5 (Wanderer)",
  "Moonlight Serenade": "Moonlight Serenade (Wanderer)",
  "Bunch of Shrimp": "Bunch of Shrimp (Summoner)",
  "Comet Amp": "Comet Amp (Warlock)",
  "Raid": "Raid (Rogue)",
  "Dark Claw": "Dark Claw Lv5 (Guillotine Cross / Shadow Chaser)",
  "Debuff_Spore Explosion": "Spore Explosion (Genetic)",
  "_Meister_Quake": "Quake Lv10 (Meister)",
  "Oleum Sanctum": "Oleum Sanctum Lv5 (Inquisitor)",
  "All Bloom lv4": "All Bloom Lv4 (Arch Mage)",
  "Oratio": "Oratio (Arch Bishop)",
  "_Land_Sage": "Volcano / Deluge / Violent Gale (Sage)",
  "_Insignia": "Fire / Water / Wind / Earth Insignia (Sorcerer)",
  "Venom Impression": "Venom Impression (Guillotine Cross)",
  "Ep21 Race": "Lunapoma's Blessing: Race (Ep21)",
  "Ep21 ATK MATK": "Lunapoma's Blessing: ATK/MATK (Ep21)",
  "Ep21 Speed": "Lunapoma's Blessing: Speed (Ep21)",
};

// Extra notes shown in the hover text
const BuffNotes: Record<string, string> = {
  "Party Rush To Windmill Lesson": "Use together with Rush To Windmill. ATK = Lesson Lv + Job Lv/5 (assumes the supporter is Job Lv 70, +14).",
  "Party Unlimited Humming Voice": "The extra bonus from the supporter's Lesson skill is not included (no formula available).",
};

// Readable names for the bonus keys that appear in the buff list
const BonusNames: Record<string, [string, string, number]> = {"atk": ["ATK", "", 1], "matk": ["MATK", "", 1], "atkPercent": ["ATK", "%", 1], "matkPercent": ["MATK", "%", 1], "weaponAtkPercent": ["Weapon ATK", "%", 1], "pAtk": ["P.ATK", "", 1], "sMatk": ["S.MATK", "", 1], "str": ["STR", "", 1], "agi": ["AGI", "", 1], "vit": ["VIT", "", 1], "int": ["INT", "", 1], "dex": ["DEX", "", 1], "luk": ["LUK", "", 1], "pow": ["POW", "", 1], "sta": ["STA", "", 1], "wis": ["WIS", "", 1], "spl": ["SPL", "", 1], "con": ["CON", "", 1], "crt": ["CRT", "", 1], "allStatus": ["All Stats", "", 1], "allTrait": ["All Traits", "", 1], "hit": ["HIT", "", 1], "cri": ["CRI", "", 1], "cRate": ["C.RATE", "", 1], "def": ["DEF", "", 1], "mdef": ["MDEF", "", 1], "aspd": ["ASPD", "", 1], "aspdPercent": ["ASPD", "%", 1], "skillAspd": ["Skill ASPD", "%", 1], "vct": ["Variable cast time", "%", -1], "vctBySkill": ["Variable cast time (skill)", "%", -1], "fctPercent": ["Fixed cast time", "%", -1], "acd": ["After cast delay", "%", -1], "pene_res": ["RES penetration", "", 1], "pene_mres": ["MRES penetration", "", 1], "p_pene_race_all": ["Physical DEF penetration, all races", "%", 1], "m_pene_race_all": ["Magical DEF penetration, all races", "%", 1], "monster_res": ["Monster RES", "", 1], "monster_mres": ["Monster MRES", "", 1], "hpPercent": ["Max HP", "%", 1], "melee": ["Melee damage", "%", 1], "range": ["Ranged damage", "%", 1], "flatDmg": ["Flat damage", "", 1], "perfectHit": ["Perfect Hit", "", 1], "p_race_all": ["Physical damage vs all races", "%", 1], "m_race_all": ["Magical damage vs all races", "%", 1], "ignore_size_penalty": ["Ignore size penalty", "", 0], "m_my_element_all": ["Magical damage, all elements", "%", 1], "m_my_element_water": ["Water magical damage", "%", 1], "p_element_water": ["Physical damage vs Water property", "%", 1], "m_element_water": ["Magical damage vs Water property", "%", 1], "p_element_fire": ["Physical damage vs Fire property", "%", 1], "m_element_fire": ["Magical damage vs Fire property", "%", 1], "p_element_wind": ["Physical damage vs Wind property", "%", 1], "m_element_wind": ["Magical damage vs Wind property", "%", 1], "p_element_earth": ["Physical damage vs Earth property", "%", 1], "m_element_earth": ["Magical damage vs Earth property", "%", 1], "p_element_neutral": ["Physical damage vs Neutral property", "%", 1], "m_element_neutral": ["Magical damage vs Neutral property", "%", 1]};

const SpecialBonusNames: Record<string, string> = {"comet": "Comet damage", "raid": "Raid debuff", "sporeExplosion": "Spore Explosion debuff", "quake": "Quake debuff", "bloom": "All Bloom debuff", "oratio": "Oratio debuff", "oleumSanctum": "Oleum Sanctum debuff", "vi": "Venom Impression debuff", "insignia": "Insignia", "land_sage": "Sage ground skill", "darkClaw": "Dark Claw damage", "mysticAmp": "Mystical Amplification", "magnumBreakPsedoBonus": "Magnum Break bonus", "magnumBreakClearEDP": "Magnum Break (clear EDP)", "skillLv": "Skill level", "ts": "Time stamp"};

const formatBonus = (key: string, value: number) => {
  const name = BonusNames[key];
  if (!name) {
    const text = SpecialBonusNames[key] || key;
    return typeof value === 'number' ? `${text} ${value > 0 ? '+' : ''}${value}` : text;
  }
  const [label, unit, sign] = name;
  if (sign === 0) return label;
  const v = sign < 0 ? -Math.abs(value) : value;
  return `${label} ${v > 0 ? '+' : ''}${v}${unit}`;
};

const bonusText = (bonus: Record<string, number>) =>
  Object.entries(bonus || {})
    .map(([key, value]) => formatBonus(key, value))
    .join(', ');

/** Text shown when hovering (or tapping) a buff name. buff-tooltip.js reads it. */
const publishBuffInfo = (buffs: ActiveSkillModel[]) => {
  const info: Record<string, { debuff: boolean; lines: string[] }> = {};
  for (const buff of buffs as any[]) {
    if (buff.isGroupHeader) continue;
    const options = (buff.dropdown || []).filter((a: any) => a.bonus);
    if (!options.length) continue;
    const lines = options.length === 1 ? [bonusText(options[0].bonus)] : options.map((a: any) => `${a.label}: ${bonusText(a.bonus)}`);
    if (BuffNotes[buff.name]) lines.push(BuffNotes[buff.name]);
    info[buff.label] = { debuff: !!buff.isDebuff, lines };
  }
  (globalThis as any).__jobBuffInfo = info;
};

// ปิดไว้เพราะยังไม่ได้ใช้งาน (ลบชื่อออกจากรายการนี้เพื่อเปิดกลับ)
const HiddenBuffs = ["Odin's Power","Ep21 Race","Ep21 ATK MATK","Ep21 Speed"];

export const arrangeJobBuffs = (buffs: ActiveSkillModel[]): ActiveSkillModel[] => {
  buffs = buffs.filter((a) => !HiddenBuffs.includes(a.name));
  const byName = new Map(buffs.map((a) => [a.name, a]));
  for (const [name, label] of Object.entries(BuffLabels)) {
    const buff = byName.get(name);
    if (buff) buff.label = label;
  }

  const used = new Set<ActiveSkillModel>();
  const result: ActiveSkillModel[] = [];
  const header = (index: number, title: string) =>
    ({ name: `__group_${index}`, label: title, inputType: 'selectButton', isGroupHeader: true, dropdown: [] }) as unknown as ActiveSkillModel;

  BuffGroups.forEach((group, i) => {
    const items = group.names.map((name) => byName.get(name)).filter(Boolean);
    if (!items.length) return;
    result.push(header(i, group.title));
    items.forEach((item) => {
      used.add(item);
      result.push(item);
    });
  });

  const others = buffs.filter((a) => !used.has(a));
  if (others.length) {
    result.push(header(99, OtherGroupTitle));
    result.push(...others);
  }

  publishBuffInfo(result);

  return result;
};
