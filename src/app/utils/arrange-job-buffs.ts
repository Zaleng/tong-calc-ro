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
  { title: 'Bard / Dancer line', names: ["Bragi's Poem", 'Swing Dance', 'Moonlight Serenade', '_Trouvere_Troubadour_pAtk_sMatk'] },
  { title: 'Summoner / Soul Reaper', names: ['Bunch of Shrimp', 'Soul'] },
  { title: 'Soul Ascetic', names: ['_Talisman_pAtk_sMatk', 'Talisman of Five Elements', 'Soul of Heaven and Earth'] },
];

const OtherGroupTitle = 'Other / Event';

// Real skill names (and the job) for buffs whose labels are defined elsewhere
const BuffLabels: Record<string, string> = {
  "Bragi's Poem": "Poem of Bragi Lv10 (Minstrel / Wanderer)",
  "Swing Dance": "Swing Dance Lv5 (Wanderer)",
  "Moonlight Serenade": "Moonlight Serenade (Wanderer)",
  _Trouvere_Troubadour_pAtk_sMatk: "Stage Etiquette (Troubadour / Trouvère)",
  "Bunch of Shrimp": "Bunch of Shrimp (Summoner)",
  "Comet Amp": "Comet Amp (Warlock)",
  Raid: "Raid (Rogue)",
  "Dark Claw": "Dark Claw Lv5 (Guillotine Cross / Shadow Chaser)",
  "Debuff_Spore Explosion": "Spore Explosion (Genetic)",
  _Meister_Quake: "Quake Lv10 (Meister)",
  "Oleum Sanctum": "Oleum Sanctum Lv5 (Inquisitor)",
  "All Bloom lv4": "All Bloom Lv4 (Arch Mage)",
  Oratio: "Oratio (Arch Bishop)",
  _Land_Sage: "Volcano / Deluge / Violent Gale (Sage)",
  _Insignia: "Fire / Water / Wind / Earth Insignia (Sorcerer)",
  "Venom Impression": "Venom Impression (Guillotine Cross)",
};

export const arrangeJobBuffs = (buffs: ActiveSkillModel[]): ActiveSkillModel[] => {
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

  return result;
};
