export const AspdPotionList = [
  { label: 'Concentration Potion', value: 645, bonus: 4 },
  { label: 'Awakening Potion', value: 656, bonus: 6 },
  { label: 'Berserk Potion', value: 657, bonus: 9 },
];

export const AspdPotionStackable = [{ label: 'ASPD Potion', value: 12684, bonus: 3 }];

export const AspdPotionList2 = [{ label: 'Enrich Celermine', value: 12437 }, ...AspdPotionStackable];

export const AspdPotionFixBonus = new Map([...AspdPotionList, ...AspdPotionStackable].map((a) => [a.value, a.bonus]));

export const extrabuff = [
  { label: 'Depth Specimen - Swiftness', value: 108589 },
  { label: 'Depth Specimen - Essence', value: 108590 },
  { label: 'Depth Specimen - Element', value: 108591 },
  { label: 'Depth Booster - Melee', value: 108593 },
  { label: 'Depth Booster - Range', value: 108594 },
  { label: 'Depth Booster - Magic', value: 108595 },
  { label: '[Event] Ragnarok Festa Potion', value: 108453 },
  { label: '[Event] Deep Fang Serum', value: 108684 },
  { label: '[Event] Deep Catalyst', value: 108685 },
  { label: '[Event] Deep Core Essence', value: 108686 },
  { label: 'Confidential Document', value: 103428 },
  { label: 'Symposium Rice Cake', value: 103429 },
  { label: 'Symposium Butter Cookie', value: 103430 },
  { label: 'Symposium Coffee Stick', value: 103431 },
  { label: 'Mont Blanc Cake', value: 102911 },
  { label: 'Cherry Blossom Cake', value: 102912 },
  { label: 'Abundant Spray', value: 102913 },
  { label: 'Sweet Crepe', value: 102924 },
  { label: 'Summer Festival Noodle', value: 103065 },
  { label: 'Herb Calamari Barbecue', value: 103066 },
  { label: 'Sweet Watermelon Pudding', value: 103067 },
];