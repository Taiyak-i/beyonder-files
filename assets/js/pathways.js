/*
 * Beyonder pathways. Each sequences array runs from Sequence 9 (index 0)
 * to Sequence 0 (index 9). Edit names or colors here.
 */
window.PATHWAYS = [
  { id: "fool", name: "Fool", group: "Mysteries", color: "#8a6bbf",
    sequences: ["Seer", "Clown", "Magician", "Faceless", "Marionettist", "Bizarro Sorcerer", "Scholar of Yore", "Miracle Invoker", "Attendant of Mysteries", "Fool"] },
  { id: "error", name: "Error", group: "Mysteries", color: "#5f7fa8",
    sequences: ["Marauder", "Swindler", "Cryptologist", "Prometheus", "Dream Stealer", "Parasite", "Mentor of Deceit", "Trojan Horse of Destiny", "Worm of Time", "Error"] },
  { id: "door", name: "Door", group: "Mysteries", color: "#4f9a9a",
    sequences: ["Apprentice", "Trickmaster", "Astrologer", "Scribe", "Traveler", "Secrets Sorcerer", "Wanderer", "Planeswalker", "Key of Stars", "Door"] },
  { id: "visionary", name: "Visionary", group: "Almighty", color: "#c07ab8",
    sequences: ["Spectator", "Telepathist", "Psychiatrist", "Hypnotist", "Dreamwalker", "Manipulator", "Dream Weaver", "Discerner", "Author", "Visionary"] },
  { id: "sun", name: "Sun", group: "Almighty", color: "#e0b040",
    sequences: ["Bard", "Light Suppliant", "Solar High Priest", "Notary", "Priest of Light", "Unshadowed", "Justice Mentor", "Lightseeker", "White Angel", "Sun"] },
  { id: "tyrant", name: "Tyrant", group: "Almighty", color: "#3f88c5",
    sequences: ["Sailor", "Folk of Rage", "Seafarer", "Wind-blessed", "Ocean Songster", "Cataclysmic Interrer", "Sea King", "Calamity", "Thunder God", "Tyrant"] },
  { id: "whitetower", name: "White Tower", group: "Almighty", color: "#cfd6de",
    sequences: ["Reader", "Student of Ratiocination", "Detective", "Polymath", "Mysticism Magister", "Prophet", "Cognizer", "Wisdom Angel", "Omniscient Eye", "White Tower"] },
  { id: "hangedman", name: "Hanged Man", group: "Almighty", color: "#8c3a3a",
    sequences: ["Secrets Suppliant", "Listener", "Shadow Ascetic", "Rose Bishop", "Shepherd", "Black Knight", "Trinity Templar", "Profane Presbyter", "Dark Angel", "Hanged Man"] },
  { id: "darkness", name: "Darkness", group: "Repose", color: "#4a4f7a",
    sequences: ["Sleepless", "Midnight Poet", "Nightmare", "Soul Assurer", "Spirit Warlock", "Nightwatcher", "Horror Bishop", "Servant of Concealment", "Knight of Misfortune", "Darkness"] },
  { id: "death", name: "Death", group: "Repose", color: "#6e7f6e",
    sequences: ["Corpse Collector", "Gravedigger", "Spirit Medium", "Spirit Guide", "Gatekeeper", "Undying", "Ferryman", "Death Consul", "Pale Emperor", "Death"] },
  { id: "twilightgiant", name: "Twilight Giant", group: "Repose", color: "#c4844a",
    sequences: ["Warrior", "Pugilist", "Weapon Master", "Dawn Paladin", "Guardian", "Demon Hunter", "Silver Knight", "Glory", "Hand of God", "Twilight Giant"] },
  { id: "demoness", name: "Demoness", group: "Calamity", color: "#b04a7a",
    sequences: ["Assassin", "Instigator", "Witch", "Pleasure", "Affliction", "Despair", "Unaging", "Catastrophe", "Apocalypse", "Demoness"] },
  { id: "redpriest", name: "Red Priest", group: "Calamity", color: "#c8402f",
    sequences: ["Hunter", "Provoker", "Pyromaniac", "Conspirer", "Reaper", "Iron-blooded Knight", "War Bishop", "Weather Warlock", "Conqueror", "Red Priest"] },
  { id: "hermit", name: "Hermit", group: "Knowledge", color: "#6a5acd",
    sequences: ["Mystery Pryer", "Melee Scholar", "Warlock", "Scroll Professor", "Constellations Master", "Mysticologist", "Clairvoyant", "Sage", "Knowledge Emperor", "Hermit"] },
  { id: "paragon", name: "Paragon", group: "Knowledge", color: "#b8954a",
    sequences: ["Savant", "Archaeologist", "Appraiser", "Artisan", "Astronomer", "Alchemist", "Arcane Scholar", "Knowledge Magister", "Illuminator", "Paragon"] },
  { id: "wheeloffortune", name: "Wheel of Fortune", group: "Fate", color: "#9fb83a",
    sequences: ["Monster", "Robot", "Lucky One", "Calamity Priest", "Winner", "Misfortune Mage", "Chaoswalker", "Soothsayer", "Snake of Mercury", "Wheel of Fortune"] },
  { id: "mother", name: "Mother", group: "Earth", color: "#5a9a4a",
    sequences: ["Planter", "Doctor", "Harvest Priest", "Biologist", "Druid", "Ancient Alchemist", "Pallbearer", "Desolate Matriarch", "Naturewalker", "Mother"] },
  { id: "moon", name: "Moon", group: "Earth", color: "#a83a5a",
    sequences: ["Apothecary", "Beast Tamer", "Vampire", "Potions Professor", "Scarlet Scholar", "Shaman King", "High Summoner", "Life-Giver", "Beauty Goddess", "Moon"] },
  { id: "abyss", name: "Abyss", group: "Fallen", color: "#7a2a2a",
    sequences: ["Criminal", "Unwinged Angel", "Serial Killer", "Devil", "Desire Apostle", "Demon", "Blatherer", "Bloody Archduke", "Filthy Monarch", "Abyss"] },
  { id: "chained", name: "Chained", group: "Fallen", color: "#7a6a5a",
    sequences: ["Prisoner", "Lunatic", "Werewolf", "Zombie", "Wraith", "Puppet", "Disciple of Silence", "Ancient Bane", "Abomination", "Chained"] },
  { id: "blackemperor", name: "Black Emperor", group: "Order", color: "#5a5a6a",
    sequences: ["Lawyer", "Barbarian", "Briber", "Baron of Corruption", "Mentor of Disorder", "Earl of the Fallen", "Frenzied Mage", "Duke of Entropy", "Prince of Abolition", "Black Emperor"] },
  { id: "justiciar", name: "Justiciar", group: "Order", color: "#4a7ab0",
    sequences: ["Arbiter", "Sheriff", "Interrogator", "Judge", "Disciplinary Paladin", "Imperative Mage", "Chaos Hunter", "Balancer", "Hand of Order", "Justiciar"] }
];

/* Sequence 10 is an ordinary human who hasn't drunk a potion yet. */
window.HUMAN_SEQUENCE = 10;
window.potionName = function (pathway, seq) {
  seq = Number(seq);
  return seq >= 10 ? "Human" : pathway.sequences[9 - seq];
};

/* Ability modifiers can go from -10 to +10. */
window.MOD_MIN = -10;
window.MOD_MAX = 10;

/* Proficiency bonus by Sequence number (10 = human, 9 = weakest, 0 = strongest). */
window.PROFICIENCY_BY_SEQUENCE = { 10: 2, 9: 2, 8: 2, 7: 3, 6: 3, 5: 4, 4: 5, 3: 5, 2: 6, 1: 6, 0: 7 };

/* Character level for each Sequence. Max Spirituality = 5 (from Sequence 9 on) + Magic modifier × level.
   Sequence 0 has infinite Spirituality (level null); a human (Sequence 10) has none. */
window.BASE_SPIRITUALITY = 5;
window.LEVEL_BY_SEQUENCE = { 10: 0, 9: 1, 8: 3, 7: 5, 6: 7, 5: 9, 4: 13, 3: 15, 2: 17, 1: 20, 0: null };

/* Hit die per Sequence, chosen from each potion's powers (index 0 = Sequence 9 … 8 = Sequence 1).
   Humans (Sequence 10) use a d4 and every Sequence 0 uses a d20. */
window.HUMAN_HIT_DIE = 4;
window.TRUE_GOD_HIT_DIE = 20;
window.HIT_DIE = {
  fool:           [6, 8, 8, 8, 8, 10, 10, 12, 12],
  error:          [6, 6, 8, 8, 8, 10, 10, 12, 12],
  door:           [6, 6, 6, 8, 8, 10, 10, 12, 12],
  visionary:      [6, 6, 8, 8, 8, 10, 10, 12, 12],
  sun:            [6, 6, 8, 8, 10, 10, 12, 12, 12],
  tyrant:         [8, 8, 8, 10, 10, 12, 12, 12, 12],
  whitetower:     [6, 6, 8, 8, 8, 10, 10, 12, 12],
  hangedman:      [6, 8, 8, 8, 10, 12, 12, 12, 12],
  darkness:       [8, 8, 8, 8, 10, 12, 12, 12, 12],
  death:          [6, 8, 8, 8, 10, 12, 12, 12, 12],
  twilightgiant:  [10, 10, 10, 10, 12, 12, 12, 12, 12],
  demoness:       [6, 6, 8, 8, 8, 10, 12, 12, 12],
  redpriest:      [8, 8, 10, 10, 10, 12, 12, 12, 12],
  hermit:         [6, 8, 8, 8, 8, 10, 10, 12, 12],
  paragon:        [6, 8, 8, 8, 8, 10, 10, 12, 12],
  wheeloffortune: [6, 8, 8, 8, 8, 10, 10, 12, 12],
  mother:         [6, 6, 8, 8, 8, 10, 12, 12, 12],
  moon:           [6, 8, 10, 8, 10, 10, 12, 12, 12],
  abyss:          [8, 8, 8, 10, 10, 12, 12, 12, 12],
  chained:        [8, 8, 10, 10, 10, 10, 12, 12, 12],
  blackemperor:   [6, 8, 8, 8, 10, 12, 12, 12, 12],
  justiciar:      [8, 8, 8, 8, 10, 10, 12, 12, 12]
};

/* Max HP (D&D rules): a human starts with the d4's max + Constitution. Each later
   hit die adds its average (half the die + 1) + Constitution, at least 1 per die.
   The number of hit dice gained at each Sequence follows the level table:
   level(sequence) − level(previous sequence). Sequence 0 adds one d20. */
window.hitDiceFor = function (pathwayId, sequence) {
  var dice = [{ die: window.HUMAN_HIT_DIE, n: 1, max: true }];
  var L = window.LEVEL_BY_SEQUENCE, row = window.HIT_DIE[pathwayId] || [];
  for (var s = 9; s >= sequence; s--) {
    var n = s === 0 ? 1 : L[s] - L[s + 1];
    var die = s === 0 ? window.TRUE_GOD_HIT_DIE : (row[9 - s] || 8);
    dice.push({ die: die, n: n });
  }
  return dice;
};

/* Armor (D&D 5e). dex: "full" adds Dexterity, "max2" adds up to +2, "none" adds nothing. */
window.ARMOR = [
  { id: "none", name: "No Armor", group: "", base: 10, dex: "full" },
  { id: "padded", name: "Padded", group: "Light", base: 11, dex: "full", note: "Disadvantage on Stealth." },
  { id: "leather", name: "Leather", group: "Light", base: 11, dex: "full" },
  { id: "studded", name: "Studded Leather", group: "Light", base: 12, dex: "full" },
  { id: "hide", name: "Hide", group: "Medium", base: 12, dex: "max2" },
  { id: "chainshirt", name: "Chain Shirt", group: "Medium", base: 13, dex: "max2" },
  { id: "scale", name: "Scale Mail", group: "Medium", base: 14, dex: "max2", note: "Disadvantage on Stealth." },
  { id: "breastplate", name: "Breastplate", group: "Medium", base: 14, dex: "max2" },
  { id: "halfplate", name: "Half Plate", group: "Medium", base: 15, dex: "max2", note: "Disadvantage on Stealth." },
  { id: "ring", name: "Ring Mail", group: "Heavy", base: 14, dex: "none", note: "Disadvantage on Stealth." },
  { id: "chainmail", name: "Chain Mail", group: "Heavy", base: 16, dex: "none", note: "Needs Strength +1 or higher, or speed −10. Disadvantage on Stealth." },
  { id: "splint", name: "Splint", group: "Heavy", base: 17, dex: "none", note: "Needs Strength +2 or higher, or speed −10. Disadvantage on Stealth." },
  { id: "plate", name: "Plate", group: "Heavy", base: 18, dex: "none", note: "Needs Strength +2 or higher, or speed −10. Disadvantage on Stealth." },
  { id: "custom", name: "Custom Armor", group: "Other", base: 10, dex: "full" }
];

/* Conditions (D&D 5e) with short summaries. */
window.CONDITIONS = [
  { id: "blinded", name: "Blinded", desc: "Can't see; automatically fail checks that need sight. Attacks against you have advantage; your attacks have disadvantage." },
  { id: "charmed", name: "Charmed", desc: "Can't attack or harm the charmer. The charmer has advantage on social checks against you." },
  { id: "deafened", name: "Deafened", desc: "Can't hear; automatically fail checks that need hearing." },
  { id: "frightened", name: "Frightened", desc: "Disadvantage on checks and attacks while the source of fear is in sight. Can't willingly move closer to it." },
  { id: "grappled", name: "Grappled", desc: "Speed becomes 0." },
  { id: "incapacitated", name: "Incapacitated", desc: "Can't take actions or reactions." },
  { id: "invisible", name: "Invisible", desc: "Can't be seen without special senses. Your attacks have advantage; attacks against you have disadvantage." },
  { id: "paralyzed", name: "Paralyzed", desc: "Incapacitated; can't move or speak. Automatically fail STR and DEX saves. Attacks against you have advantage, and hits from within 5 ft are critical hits." },
  { id: "petrified", name: "Petrified", desc: "Turned to stone and incapacitated. Resistance to all damage; immune to poison and disease." },
  { id: "poisoned", name: "Poisoned", desc: "Disadvantage on attack rolls and ability checks." },
  { id: "prone", name: "Prone", desc: "Can only crawl. Disadvantage on attacks. Melee attacks against you have advantage; ranged attacks have disadvantage." },
  { id: "restrained", name: "Restrained", desc: "Speed 0. Disadvantage on attacks and DEX saves. Attacks against you have advantage." },
  { id: "stunned", name: "Stunned", desc: "Incapacitated; can't move and can barely speak. Automatically fail STR and DEX saves. Attacks against you have advantage." },
  { id: "unconscious", name: "Unconscious", desc: "Incapacitated, prone and unaware; drop what you hold. Automatically fail STR and DEX saves. Attacks against you have advantage, and hits from within 5 ft are critical hits." }
];

/* Exhaustion levels (D&D 5e, 2014 rules). Effects stack. */
window.EXHAUSTION = [
  "No exhaustion.",
  "Disadvantage on ability checks.",
  "Speed halved.",
  "Disadvantage on attack rolls and saving throws.",
  "Hit point maximum halved.",
  "Speed reduced to 0.",
  "Death."
];

/* Ability scores. Mind replaces Intelligence and Wisdom; Magic is new. */
window.ABILITIES = [
  { id: "str", name: "Strength" },
  { id: "dex", name: "Dexterity" },
  { id: "con", name: "Constitution" },
  { id: "mind", name: "Mind" },
  { id: "cha", name: "Social" },
  { id: "magic", name: "Magic" }
];
/* Older abilities folded into new ones (characters from earlier versions). */
window.ABILITY_MERGE = { int: "mind", wis: "mind" };
