/* Beyonder abilities by pathway and Sequence, written from the Lord of the Mysteries wiki
   (https://lordofthemysteries.fandom.com/wiki/Pathways) with game rules added.
   Each entry: n name, a action, sp Spirituality cost, d duration, u uses, up upgrade of an earlier power, f Sequence it came from, fn name of the original power, t description. */
window.SEQUENCE_ABILITIES = {
 "fool": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Mind modifiers each increase by 1."
   },
   {
    "n": "Fooling",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Blind a creature's mind, even a god's. It makes a Mind save with disadvantage. On a failure it misjudges reality: it forgets a fact, attacks the wrong target, or loses its next turn. Careful thought later reveals the trick."
   },
   {
    "n": "Fool History and Time",
    "a": "Action",
    "sp": 0,
    "d": "GM's call",
    "t": "Swap your past and present states, scramble the order of events, or move through frozen time. The GM decides the limits."
   },
   {
    "n": "Grafting",
    "up": true,
    "a": "Action",
    "sp": 0,
    "d": "Concentration, 1 hour",
    "t": "Graft anything, even divine authorities and yourself, anywhere on your world.",
    "f": 1
   },
   {
    "n": "Controller of the Spirit World",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You command the Spirit World and its creatures. While there, you have advantage on every roll and your enemies have disadvantage."
   },
   {
    "n": "Historical Projection",
    "up": true,
    "a": "Action",
    "sp": 0,
    "d": "10 minutes",
    "t": "Summon any historical projection you can name.",
    "f": 3
   },
   {
    "n": "Miracles",
    "up": true,
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "u": "World-changing miracles 1/day",
    "t": "Work miracles at will without Miracle points.",
    "f": 2
   },
   {
    "n": "Divine Kingdom",
    "a": "Action",
    "sp": 0,
    "d": "Until dismissed",
    "t": "Open your Realm of Mysteries around a 1-mile area, full of grafted traps that you control."
   },
   {
    "n": "Anchor of Destiny",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "u": "1/day",
    "t": "Speak one sentence about the future, and it comes true. The GM decides exactly how."
   },
   {
    "n": "Fragile Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Weakness: your physical body is fragile for a god. Attacks against it have advantage."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Spirit-Body Fusion",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your body and spirit become one. You can't be grappled or restrained, you can pass through objects, and you can split into a body and a spirit that each act on your turn."
   },
   {
    "n": "Regenerate",
    "a": "Action",
    "sp": 15,
    "d": "Permanent",
    "t": "Turn anything made from once-living material (wood, food, plants) into a Marionette. A creature that eats food you've changed makes a Mind save or becomes your Marionette."
   },
   {
    "n": "Grafting",
    "a": "Action",
    "sp": 15,
    "d": "Concentration, 1 hour",
    "t": "Join two places, things or ideas within 100 miles that have no real link. Examples: link two places as a portal, make an area loop so leaving brings you back to the start, or redirect an attack, prayer or anchor to a new target."
   },
   {
    "n": "Realm of Mysteries",
    "a": "Passive",
    "sp": 0,
    "d": "While you think on secrets",
    "t": "When you think about important secrets, a hidden 100-ft barrier forms around you. Nothing inside can be spied on, overheard or escape."
   },
   {
    "n": "Miracles",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "A miracle now costs only 2 Miracle points.",
    "f": 2
   },
   {
    "n": "Marionettes",
    "up": true,
    "a": "Bonus Action",
    "sp": 4,
    "d": "Permanent",
    "t": "Turning a creature into a Marionette takes a single Bonus Action and one failed Mind save, and your Marionettes can use your powers without needing worms.",
    "f": 5
   },
   {
    "n": "Spirit Body Threads",
    "up": true,
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "You can grab and control threads up to 100 miles away, anywhere you can perceive. One failed save is enough to make a Marionette.",
    "f": 5
   },
   {
    "n": "Resurrection",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "4 uses",
    "t": "Your resurrection uses reset to 4.",
    "f": 2
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social and Magic modifiers each increase by 1."
   },
   {
    "n": "Miracles",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Grant another creature's wish using your own powers or items to earn 1 Miracle point. Spend 3 points to make a wish of your own come true, up to your level of power; the GM decides the result, and big wishes twist. You can't grant a similar wish to the same person twice in one week."
   },
   {
    "n": "Resurrection",
    "a": "Passive",
    "sp": 0,
    "d": "4 uses",
    "t": "When you die, you reform near your body within 3 days with full HP. This works 4 times. Dying of old age uses one and makes you young again."
   },
   {
    "n": "Jamming in Fate",
    "a": "Reaction",
    "sp": 10,
    "d": "Instant",
    "t": "Nudge fate: give one d20 roll you can see, made by any creature, advantage or disadvantage."
   },
   {
    "n": "Historical Projection",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "10 minutes",
    "t": "Summon up to 9 projections at once, 3 of which can be Angel level. You can also project whole scenes from history over a 300-ft area, creating difficult terrain or hazards.",
    "f": 3
   },
   {
    "n": "Historical Void Hiding",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 minute, +2 SP per extra minute",
    "t": "While hiding in the Historical Void you're also immune to curses.",
    "f": 3
   },
   {
    "n": "Marionettes",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Control up to 5,000 Marionettes, animals included, within 10 miles.",
    "f": 5
   },
   {
    "n": "Spirit Body Threads",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "Concentration, up to 2 rounds",
    "t": "You can grab and control threads up to 10 miles away, anywhere you can perceive. Making a Marionette takes 2 failed saves in a row.",
    "f": 5
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Your form is complete, so it no longer costs Sanity. While in it, regain 10d10 HP as a Bonus Action once per turn, and split off worms to create up to 10 Marionette seeds.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Historical Borrowing",
    "a": "Free",
    "sp": 8,
    "d": "Instant",
    "u": "Once per turn",
    "t": "Borrow strength from a moment in your own past: regain hit points equal to half your maximum, or end one condition on yourself."
   },
   {
    "n": "Historical Projection",
    "a": "Action",
    "sp": 8,
    "d": "10 minutes",
    "t": "Summon up to 3 people or objects from the past that you know well. A projected person fights with its own abilities, but at one Sequence lower than it was (and never higher than you), and it has no memories. The GM may rule that a projection you barely know fails."
   },
   {
    "n": "Historical Void Hiding",
    "a": "Action",
    "sp": 8,
    "d": "1 minute, +2 SP per extra minute",
    "t": "Step into a gap in history. While inside you can't be targeted or sensed, and you can still command your projections. You must come out where you went in."
   },
   {
    "n": "Paper Figurine Substitute",
    "up": true,
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "Your substitutes now also block divination, tracking and gaze attacks aimed at you.",
    "f": 7
   },
   {
    "n": "Damage Transfer",
    "up": true,
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "You can also move curses, prophecies and gaze attacks onto paper.",
    "f": 7
   },
   {
    "n": "Flaming Jump",
    "up": true,
    "a": "Bonus Action",
    "sp": 1,
    "d": "Instant",
    "t": "Your Flaming Jump now reaches 3 miles, and you can bring objects you're holding.",
    "f": 7
   },
   {
    "n": "Air Cannon",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Your Air Cannon now hits like coastal artillery: 8d10 force damage.",
    "f": 7,
    "fn": "Air Bullet"
   },
   {
    "n": "Shapeshifting",
    "up": true,
    "a": "Action",
    "sp": 2,
    "d": "Up to 8 hours",
    "t": "You can turn into any creature, or into a small object as tiny as a bookmark.",
    "f": 6
   },
   {
    "n": "Spirit Body Threads",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Concentration, up to 3 rounds",
    "t": "You can grab and control threads up to 1,500 ft away (and see them out to 1 mile). Making a Marionette takes 3 failed saves in a row. You control Marionettes within 3 miles and can swap places with them at that range.",
    "f": 5
   },
   {
    "n": "Cold Fog",
    "a": "Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "Fill a 60-ft radius around you with cold fog. The area is heavily obscured."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Your worm form is far tougher: the first time each day you would drop to 0 HP in this form, you drop to 1 HP instead. When it ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Bestowal",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Until taken back",
    "t": "Give a Marionette within 1 mile some of your Worms of Spirit so it can use any of your Sequence 9–4 powers, exactly as well as you can. If a Marionette carrying your worms is destroyed, you lose 1d6 Sanity."
   },
   {
    "n": "Concealment",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Divination, scrying and truth-sensing powers of your Sequence or lower can't learn your Sequence (they can still tell you're a Beyonder)."
   },
   {
    "n": "Quick Divination",
    "a": "Free",
    "sp": 1,
    "d": "Instant",
    "t": "Divine with a coin flip or similar quick method and get a clear answer to one question. You can do this as often as your Spirituality allows."
   },
   {
    "n": "Spirit Vision",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Spirit Vision is always on at no cost.",
    "f": 9
   },
   {
    "n": "Damage Transfer",
    "up": true,
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "Move a wound, disease or curse onto a paper figure. You take no damage from one hit, or end one disease or curse on yourself.",
    "f": 7
   },
   {
    "n": "Air Cannon",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Your Air Bullet becomes an Air Cannon: a blast at a point within 120 ft deals 6d10 force damage in a 10-ft radius (Dexterity save for half).",
    "f": 7,
    "fn": "Air Bullet"
   },
   {
    "n": "Flaming Jump",
    "up": true,
    "a": "Bonus Action",
    "sp": 1,
    "d": "Instant",
    "t": "Your Flaming Jump now reaches flames up to 1 mile away.",
    "f": 7
   },
   {
    "n": "Illusions",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "Your illusions can now cover up to a 100-ft cube, enough to hide a ship or fake a monster's roar.",
    "f": 7
   },
   {
    "n": "Shapeshifting",
    "up": true,
    "a": "Action",
    "sp": 2,
    "d": "Up to 8 hours",
    "t": "You can also turn into an animal about your size.",
    "f": 6
   },
   {
    "n": "Spirit Body Threads",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Concentration, up to 5 rounds",
    "t": "You can now grab and control threads up to 300 ft away (and see them out to 1,500 ft). Making a Marionette takes 5 failed saves in a row instead of a full minute.",
    "f": 5
   },
   {
    "n": "Marionettes",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Control up to 50 Marionettes within 1 mile and read their surface thoughts. A Marionette that leaves your range stays yours if it returns within 10 minutes.",
    "f": 5
   },
   {
    "n": "Marionette Swap",
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "Swap places with any of your Marionettes within 1 mile."
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Become a mass of transparent, symbol-covered worms. You resist all damage and can't be charmed or frightened. Creatures within 30 ft that see you make a Mind save or lose 1d6 Sanity. When the form ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Spirit Body Threads",
    "a": "Action",
    "sp": 4,
    "d": "Concentration, up to 1 minute",
    "t": "You see the invisible Spirit Body Threads of every creature within 300 ft, which also reveals invisible creatures and parasites in that range. You can only grab and control threads within 30 ft. A creature you hold makes a Mind save at the start of each of its turns; on a failure its speed is halved and it has disadvantage on attacks. Taking 10 or more damage in one hit breaks your hold."
   },
   {
    "n": "Marionettes",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "A creature that fails every save against your Spirit Body Threads for one full minute (10 rounds in a row, held within 30 ft the whole time) becomes your Marionette: it keeps its powers but obeys you completely within 300 ft (600 ft once digested). A single success resets the count. You can have 1 Marionette, rising to 3 as you digest the potion."
   },
   {
    "n": "Marionette Senses",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Until you stop",
    "t": "See and hear through one of your Marionettes."
   },
   {
    "n": "Air Bullet",
    "up": true,
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Your Air Bullet now hits like a steam rifle: 4d8 force damage.",
    "f": 7
   },
   {
    "n": "Illusions",
    "up": true,
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Your illusions can now be created up to 120 ft away.",
    "f": 7
   },
   {
    "n": "Flaming Jump",
    "up": true,
    "a": "Bonus Action",
    "sp": 1,
    "d": "Instant",
    "t": "Your Flaming Jump now reaches flames up to 200 ft away.",
    "f": 7
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Shapeshifting",
    "a": "Action",
    "sp": 2,
    "d": "Up to 8 hours",
    "t": "Copy any humanoid's face, build, voice and scent. You can't change your sex or your height by more than about a foot. Checks to see through the disguise have disadvantage; only Spirit Vision or truth-sensing powers can reveal you."
   },
   {
    "n": "Actor's Memory",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You remember how everyone you've met looks and moves, so you recognize them through any disguise. You also gain +2 on tracking, divination and initiative."
   },
   {
    "n": "Air Bullet",
    "up": true,
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Your Air Bullet now hits like a rifle shot: 3d8 force damage.",
    "f": 7
   },
   {
    "n": "Damage Transfer",
    "up": true,
    "a": "Reaction",
    "sp": 1,
    "d": "Instant",
    "u": "Proficiency bonus/long rest",
    "t": "You can now use Damage Transfer twice in the same round.",
    "f": 7
   },
   {
    "n": "Paper Figurine Substitute",
    "up": true,
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "Your paper doubles are cheaper: the substitute now costs 2 SP.",
    "f": 7
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Silent Casting",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Magician powers need no words or chanting, so you can use them while bound or gagged. Your hands become nimble enough for real stage magic: +2 on sleight-of-hand checks."
   },
   {
    "n": "Damage Transfer",
    "a": "Reaction",
    "sp": 1,
    "d": "Instant",
    "u": "Proficiency bonus/long rest",
    "t": "When you or a creature you're touching takes damage, move the wound to an arm or leg: the damage is halved, and a critical hit counts as a normal hit."
   },
   {
    "n": "Flaming Jump",
    "a": "Bonus Action",
    "sp": 1,
    "d": "Instant",
    "t": "Step into a flame and out of another flame within 100 ft, even a single spark you left behind. You're immune to fire during the jump. It works even where the Spirit World has been sealed off."
   },
   {
    "n": "Air Bullet",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Snap your fingers to fire compressed air like a revolver shot. Make a Beyonder Attack against a creature within 60 ft for 2d8 force damage (3d8 once your potion is at least half digested)."
   },
   {
    "n": "Paper Figurine Substitute",
    "a": "Reaction",
    "sp": 3,
    "d": "Instant",
    "t": "When you would take damage or fail a save against a curse, swap places with a paper double of yourself and appear 30 ft away. The paper takes the hit or the curse instead of you. Using this four times without a long rest drains your Spirituality to 0."
   },
   {
    "n": "Flame Control",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Ignite or move a fire within 100 ft. A burst of flame hits a creature for 2d6 fire damage (Dexterity save for half). Once the potion is fully digested, you can create the flame from nothing."
   },
   {
    "n": "Underwater Breathing",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 hour",
    "t": "An invisible air pipe lets you breathe normally underwater."
   },
   {
    "n": "Bone Softening",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Soften your bones to slip out of handcuffs, ropes, a grapple or a tight box. This automatically works unless you're held by a Beyonder power."
   },
   {
    "n": "Paper Weapons",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Turn paper into a club (1d6 bludgeoning) or a brick you can throw 20 ft (1d4 bludgeoning)."
   },
   {
    "n": "Illusions",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Create an illusion of sight, sound and smell, up to a 10-ft cube, within 60 ft. A creature that studies it can make a Mind save against your Beyonder DC to see through it."
   },
   {
    "n": "Stage Tricks",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Throw your voice, change how your clothes look, fake a gunshot sound, or walk silently for a round."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Body Control",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your face and body show only what you allow. Checks to read your emotions or tell if you're lying automatically fail, unless you take 10 or more damage from a single hit."
   },
   {
    "n": "Acrobatics",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +2 on Dexterity checks and saves, climb at full speed, keep your balance on ropes and ledges, and take half damage from falling."
   },
   {
    "n": "Backflip Dodge",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "When a melee attack would hit you, flip away and add +2 to your AC against that attack."
   },
   {
    "n": "Danger Intuition",
    "up": true,
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "u": "3/short rest",
    "t": "A brief premonition warns you of a lethal blow. When an attack would hit you, the attacker must reroll with disadvantage.",
    "f": 9
   },
   {
    "n": "Glimpse Beyond the Door",
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "u": "1/day",
    "t": "Before opening a door, ask the GM who or what is waiting on the other side. You get a short, vague answer."
   },
   {
    "n": "Paper Daggers",
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Turn up to 3 sheets of paper steel-hard and sharp. Throw them as ranged weapons (Dexterity, range 30/60 ft) for 1d6 piercing each. They ignore the AC bonus of non-magical armor."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Seer's Intuition",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your potion sharpens spirituality, intuition and interpretation instead of your body. You add your proficiency bonus to any check that relies on sensing the spiritual or on divination."
   },
   {
    "n": "Enhanced Memory",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You remember the long steps of rituals and divinations without effort. Recalling something you read or saw takes a DC 10 Mind check (DC 15 if you only glanced at it)."
   },
   {
    "n": "Spirit Vision",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "You see spirits, ghosts, auras and invisible spiritual beings within 30 ft, and you can read a creature's health and mood. You have advantage on Mind checks to read the emotions of a creature you can see this way. Your normal eyesight doesn't improve."
   },
   {
    "n": "Divination",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Instant",
    "t": "Ask one question using a method such as a pendulum, cards or dream divination. Make a Magic check: DC 12 for ordinary questions, DC 18 for well-hidden matters. On a success the GM answers yes, no, or with a short vague image."
   },
   {
    "n": "Ritual Magic",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Varies",
    "t": "Perform a basic ritual you have studied, such as a protective circle, a cleansing, or a request to a spirit. The GM decides what's possible from your knowledge."
   },
   {
    "n": "Spirit Spark",
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "t": "Light a candle wick or set a scrap of paper burning with a touch of spirituality."
   },
   {
    "n": "Danger Intuition",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your spirituality warns you of danger. You can't be surprised while conscious, and you have advantage on initiative rolls."
   }
  ]
 },
 "error": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Error",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Plant or fix an error in anything that has a weakness, contradiction or incomplete rule. Targets have disadvantage on saves against it."
   },
   {
    "n": "Evasion",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Avoid one attack or effect completely: step out of reality, let your shadow take it, or turn it on another attacker."
   },
   {
    "n": "Bug in Reality",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Attacks you make on a target's substitute or projection hit its real body. A lie a creature admits to becomes true. You can travel through others' dreams."
   },
   {
    "n": "Deceive the Gods",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Even a True God makes a Mind save or believes you."
   },
   {
    "n": "Concept Theft",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Steal a whole authority or a very specific concept, such as one year of a creature's life."
   },
   {
    "n": "Lord of Time",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can keep two Sequence 1 Avatars, decode any secret from a single clue, and use your Sequence 1 time and distance powers at will."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Lifespan Theft",
    "a": "Action",
    "sp": 15,
    "d": "Permanent",
    "t": "A creature within 100 miles makes a Constitution save. On a failure it ages 2d10 years, and you gain that many years of life."
   },
   {
    "n": "Time Theft",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Steal time from a creature or process: it moves at half speed and gets only one action or bonus action per turn. Return the time later to undo a change."
   },
   {
    "n": "Greater Theft",
    "a": "Action",
    "sp": 15,
    "d": "Varies",
    "t": "Steal an anchor, an authority with all its powers, a Uniqueness, or any distance you can perceive. Creatures below Sequence 1 make the Magic save with disadvantage."
   },
   {
    "n": "Stone Clock",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "u": "1/long rest",
    "t": "A phantom clock appears. Choose one: slow time in a 1-mile area (enemies act only every third round), speed it up so timed effects end, or rewind the last round."
   },
   {
    "n": "History Curtain",
    "a": "Action",
    "sp": 15,
    "d": "10 minutes",
    "t": "Show everything that happened in a 1-mile area during the last day as a visible curtain of images."
   },
   {
    "n": "Perfect Decryption",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your decryption checks succeed automatically, even from tiny clues.",
    "f": 7,
    "fn": "Decryption"
   },
   {
    "n": "Avatar Succession",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "If your main body dies, one Sequence 2 Avatar can take your identity and become you.",
    "f": 4,
    "fn": "Avatars"
   },
   {
    "n": "Endless Loopholes",
    "up": true,
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "u": "1/day",
    "t": "Ignore one time limit or requirement placed on you.",
    "f": 2,
    "fn": "Loophole"
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Loophole",
    "a": "Reaction",
    "sp": 10,
    "d": "Instant",
    "u": "Proficiency bonus/long rest",
    "t": "When a power, prophecy or rule would affect you, find the loophole in it: you automatically succeed on the save or avoid the effect."
   },
   {
    "n": "Fate Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense plans made against you and can't be surprised."
   },
   {
    "n": "Plant an Error",
    "a": "Action",
    "sp": 10,
    "d": "1 day",
    "t": "Plant an error in a creature's fate: one specific thing fails to happen to it, such as being noticed or being helped. You can also push a prophecy back by a day."
   },
   {
    "n": "Identity Theft",
    "a": "Ritual (1 hour)",
    "sp": 10,
    "d": "Permanent",
    "t": "Steal the identity, memories and fate of a willing or helpless creature. Attacks and curses aimed at your old identity fail. Stealing from a higher Sequence: DC 18 Mind save or lose 3d10 Sanity."
   },
   {
    "n": "Fate Siphoning",
    "a": "Action",
    "sp": 10,
    "d": "Until triggered",
    "t": "Two creatures within 10 miles make Magic saves. If either fails, the next effect aimed at one of them hits the other instead."
   },
   {
    "n": "Power Theft",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "1 week",
    "t": "Steal up to 6 powers in one try.",
    "f": 6
   },
   {
    "n": "Sever Power Source",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Cut a creature off from an outside source of power, such as a god's blessing or a borrowed authority (Magic save)."
   },
   {
    "n": "Thread Theft",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You've stolen spare Spirit Body Threads, so attempts to control you as a Marionette grab the decoys and fail."
   },
   {
    "n": "Deep Parasitism",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Until you leave",
    "t": "Hide your worms in a creature through its Spirit Body Threads, or parasitize a living Sealed Artifact to tame it.",
    "f": 4,
    "fn": "Parasitism"
   },
   {
    "n": "Deceit",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "Angels don't get their higher-Sequence advantage on saves against your Deceit.",
    "f": 3
   },
   {
    "n": "Avatars",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Until reabsorbed",
    "t": "Avatars can reach Sequence 2, merge to grow stronger, and shatter an enemy's characteristics (+4d10 damage on a killing blow).",
    "f": 4
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Your Worm of Time form is complete and costs no Sanity. You resist all damage, and once per form you can undo all the damage you took last turn.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Deceit",
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "A creature within 1,000 ft makes a Mind save with disadvantage. On a failure, it believes everything you say and has disadvantage on checks to notice your tricks."
   },
   {
    "n": "Deceiving Rules",
    "a": "Action",
    "sp": 8,
    "d": "Varies",
    "t": "Trick a natural law or a power's rules. Examples: redirect someone's teleport, keep a lantern burning for a week without fuel, slip past a Sealed Artifact's condition, or extend a killing blow to a target's doubles. The GM sets a Magic check DC."
   },
   {
    "n": "Weakness Sight",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "When you see a creature, you learn its weakest save and one weakness. You also sense when rules or order shift within 1,000 ft."
   },
   {
    "n": "Power Theft",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "2 hours",
    "t": "Steal 3 powers in one try: the last 3 the target used. Stealing from a Marionette or Avatar takes the power from its master.",
    "f": 6
   },
   {
    "n": "Steal Blessing",
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "A creature blessed by a god makes a Magic save. On a failure, you take its blessing and gain the benefits instead."
   },
   {
    "n": "Avatars",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Until reabsorbed",
    "t": "Making Avatars no longer risks your sanity.",
    "f": 4
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Your worms swirl with time. On your first turn in this form you take two turns in a row. When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Worm Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Much of your body is made of Worms of Time. You take half damage from attacks, except critical hits, which strike something vital."
   },
   {
    "n": "Parasitism",
    "a": "Action",
    "sp": 6,
    "d": "Until you leave",
    "t": "Latch onto a creature you touch (Magic save). While inside it you can't be targeted, regain 2d8 HP per hour, see what it sees, and divination aimed at you hits it instead. After 1 hour you hear its thoughts; after 1 day you can take over its body. When you leave, steal one item, memory or power from it."
   },
   {
    "n": "Avatars",
    "a": "Action",
    "sp": 6,
    "d": "Until reabsorbed",
    "t": "Split off up to 3 Avatars. Each has half your maximum HP. An Avatar is built from a Beyonder characteristic you have already consumed below your current Sequence, and it has the powers of that Sequence; you can't make more Avatars of a Sequence than characteristics of it you've consumed (one Sequence 5 characteristic means at most one Sequence 5 Avatar). They act on their own but share senses and stolen powers with you. Feeding them Error characteristics makes them stronger."
   },
   {
    "n": "Power Theft",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "2 hours",
    "t": "Choose which power to steal from 3 options, hold up to 3 powers from one target, and target up to 3 creatures at once.",
    "f": 6
   },
   {
    "n": "Distance Theft",
    "a": "Bonus Action",
    "sp": 6,
    "d": "Instant",
    "t": "Steal the distance between you and a creature within 1,500 ft: appear next to it, or swap places with it."
   },
   {
    "n": "Tracker",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on all tracking, and you always know if a creature you've tracked before passed through an area."
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Become a swarm of ringed worms and resist all damage. When the form ends, make a DC 15 Mind save or lose 2d10 Sanity."
   },
   {
    "n": "Worm Charms and Bullets",
    "a": "Action",
    "sp": 6,
    "d": "Until used",
    "t": "Painfully split off worms to make a charm (store one of your powers for an ally to use) or a bullet (+4d8 necrotic on a hit)."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Theft of Heavenly Secrets",
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Pose as a follower of a god you know. You can perform its rituals, make its charms and slip past protections tuned to its faithful. Make a Social check: DC 15, or DC 20 against wise gods."
   },
   {
    "n": "Prepared Theft",
    "a": "Bonus Action",
    "sp": 4,
    "d": "Until end of turn",
    "t": "Spend extra time on an incantation or preparation during combat to gain one extra stolen power for this round."
   },
   {
    "n": "Dream Theft",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Steal the last dream of a sleeping creature within 300 ft and store it, or plant a scene in its next dream. The creature has disadvantage on its next decision related to that scene. This also disrupts dream divination."
   },
   {
    "n": "Thought Usurpation",
    "a": "Reaction",
    "sp": 4,
    "d": "Instant",
    "t": "When a creature within 300 ft starts an action, it makes a Mind save or loses that action as its mind goes blank. On your next turn you must perform that same kind of action."
   },
   {
    "n": "Steal Attack",
    "a": "Reaction",
    "sp": 4,
    "d": "Instant",
    "t": "When an attack targets you, steal it: the attack misses."
   },
   {
    "n": "Steal Ability",
    "a": "Action",
    "sp": 4,
    "d": "30 minutes once used, or held up to 1 week",
    "t": "A creature within 250 ft makes a Magic save. On a failure, steal a thought, memory, skill, language, or a general ability such as walking or flying. The victim can't use it until you're done with it."
   },
   {
    "n": "Organ Theft",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A creature within 250 ft makes a Magic save or loses an organ: it takes 6d6 necrotic damage."
   },
   {
    "n": "Power Theft",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "10 minutes",
    "t": "Power Theft now reaches 250 ft.",
    "f": 6
   },
   {
    "n": "See Through Illusions",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You automatically see through illusions created by Sequence 5 or lower."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Thief's Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on saves against mental corruption."
   },
   {
    "n": "Power Theft",
    "a": "Action",
    "sp": 3,
    "d": "10 minutes",
    "t": "A creature within 150 ft makes a Magic save. On a failure, you steal one of its Beyonder powers and can use it skillfully. You pick the power if you know its abilities; otherwise it's random. The victim can't use that power for 12 hours. Targets above Sequence 6 have advantage on the save."
   },
   {
    "n": "Sleight of Distance",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Steal an object from, or plant one on, a creature within 150 ft (you can even steal a flame). Make a Dexterity check against 10 + its Mind modifier. Objects nobody owns need no check."
   },
   {
    "n": "Treasure Sense",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You now sense valuables within 150 ft, along with their rough value and type. Only concealment powers can hide treasure from you.",
    "f": 9
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Decryption",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "From clues you actually have, work out the truth behind a mystery or predict what will happen next. Make a Mind check against a DC the GM sets (usually 12–18). It isn't divination: without real evidence it fails."
   },
   {
    "n": "Crack the Code",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Decrypt one illusion, dream, code, enemy hiding place, or the activation words of a charm or Sealed Artifact. Make a Mind check against its DC. If you roll 25 or higher, something powerful may notice you."
   },
   {
    "n": "Clue Finder",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on checks to find traps, hidden doors, clues and tracks."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Swindler's Charm",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "People tend to like and believe you. You gain +2 on Social checks and +5 ft speed."
   },
   {
    "n": "Slippery",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "When a ranged attack targets you, dodge aside and add +2 to your AC against it."
   },
   {
    "n": "Eloquence",
    "a": "Action",
    "sp": 1,
    "d": "1 hour",
    "t": "A creature that can hear you makes a Mind save against your Beyonder DC. On a failure, it believes one plausible statement you make."
   },
   {
    "n": "Thought Misdirection",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "When you set up a deception in advance (staging a scene, planting clues), targets have disadvantage on checks to see through it."
   },
   {
    "n": "Hallucination",
    "a": "Action",
    "sp": 1,
    "d": "Until the end of its next turn",
    "t": "A creature within 30 ft makes a Mind save or sees a hallucination of your choice. It may waste its turn reacting to it."
   },
   {
    "n": "Read Intentions",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You read small movements and expressions: advantage on Mind checks to judge a creature's mood or intentions."
   },
   {
    "n": "Spiritual Theft",
    "up": true,
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Steal a mystical or spiritual object within 15 ft that nobody is wearing, even one buried in dirt or locked in a box.",
    "f": 9,
    "fn": "Pickpocket"
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Mind modifiers each increase by 1."
   },
   {
    "n": "Quick Hands",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain proficiency with daggers and short swords (they deal +1 damage in your hands), and advantage on sleight-of-hand checks."
   },
   {
    "n": "Treasure Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense valuable items within 30 ft, even inside drawers or boxes, though not their exact spot. Because you sense what people carry, a hidden creature carrying valuables can't hide from you."
   },
   {
    "n": "Pickpocket",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Steal a small item from a creature within 5 ft. Make a Dexterity check against 10 + the target's Mind modifier. On a success, it doesn't notice."
   }
  ]
 },
 "door": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social and Magic modifiers each increase by 1."
   },
   {
    "n": "Door",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Open or close anything that counts as a door, anywhere in the world: space, seals, even alternate worlds."
   },
   {
    "n": "Instant Travel",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Teleport yourself and others anywhere in any world. You move so fast you can act on any battlefield."
   },
   {
    "n": "Space Collapse",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Collapse space around a target: 20d12 force damage (Dexterity save for half)."
   },
   {
    "n": "Alternate Worlds",
    "a": "Ritual (1 day)",
    "sp": 0,
    "d": "Permanent",
    "t": "Create an alternate world with rules you choose."
   },
   {
    "n": "Seal of the Gods",
    "a": "Action",
    "sp": 0,
    "d": "Until released",
    "t": "Seal anything up to a True God (Magic save). A Great Old One can be sealed only if it doesn't resist. You can also close every door in the world for 1 hour."
   },
   {
    "n": "Conceptualization",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Become a creature of pure concepts, immune to physical damage. Or freeze a creature into a concept: it makes a Magic save or is petrified."
   },
   {
    "n": "Divine Replication",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Copy a True God's authority, or fix coordinates in space, time, fate and the mind."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Space Fragmentation",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Bend space and light with the gravity of stars over a 1-mile area: 15d10 force damage (Constitution save for half), and enemies' teleports fail until your next turn."
   },
   {
    "n": "Nine Figures",
    "a": "Bonus Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Split into 9 figures, each pulling with a different planet's gravity. Each figure takes one turn per round."
   },
   {
    "n": "Hidden Position",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Nothing below Sequence 0 can locate you."
   },
   {
    "n": "Locate",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Find anything anywhere through a mystical link, then use one of your powers on it at that distance."
   },
   {
    "n": "Lose Position",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "A creature loses track of its own position (Magic save): it can't teleport or find its way."
   },
   {
    "n": "Starlight Seal",
    "a": "Action",
    "sp": 15,
    "d": "Until released",
    "t": "Seal a creature in starlight doors (Magic save): it's restrained and its powers stop working. You can also seal a whole region, or a concept such as a power, a connection or a battlefield rule."
   },
   {
    "n": "Space-Time Labyrinth",
    "a": "Action",
    "sp": 15,
    "d": "Until escaped",
    "t": "Twist a short distance into a looping maze. Creatures inside must succeed on 3 Mind saves (one per turn) to get out."
   },
   {
    "n": "Higher Dimensions",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Open a door into a higher dimension, or tether a fleeing creature to reality so it can't teleport or leave the plane."
   },
   {
    "n": "Overall Power",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "All your earlier powers deal 50% more damage, and Dimension Sight can follow targets between dimensions."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Magic modifiers each increase by 1."
   },
   {
    "n": "Symbolization",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Turn into symbols and travel to another planet or world."
   },
   {
    "n": "Dimension Sight",
    "a": "Action",
    "sp": 10,
    "d": "10 minutes",
    "t": "Open a round veil that shows any place you know within 1,000 miles."
   },
   {
    "n": "Miniaturization",
    "a": "Action",
    "sp": 10,
    "d": "Until released (24 hours max)",
    "t": "Shrink a creature (Constitution save) or an area as big as a city into toys. Shrunken creatures are incapacitated, and those of Sequence 5 or lower don't notice. If you don't release them within 24 hours, they stay toys forever. You can hold one shrunk area at a time."
   },
   {
    "n": "Door to Anywhere",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Open a door to anywhere: the Mirror World, the Underworld, a dream or deep space."
   },
   {
    "n": "Many Places at Once",
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Blink back and forth so fast you're in up to 3 places. Each round, take one extra turn at a second location."
   },
   {
    "n": "Replication",
    "a": "Action",
    "sp": 10,
    "d": "Varies",
    "t": "Copy a power you deeply understand without recording it, even an authority (at half strength), or recreate a scene to move yourself, ships and crews anywhere you know. You can't copy a Uniqueness."
   },
   {
    "n": "Space Tearing",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Shatter the space around a single target into pieces: 12d10 force damage (Dexterity save for half).",
    "f": 3
   },
   {
    "n": "Concept Sealing",
    "a": "Action",
    "sp": 10,
    "d": "Until released",
    "t": "Seal one concept of a creature with starlight, such as its hearing, flight or one power (Magic save)."
   },
   {
    "n": "Starry Divination",
    "a": "Ritual (10 min)",
    "sp": 10,
    "d": "Instant",
    "t": "Turn the sky into stars to read the answer to one question clearly."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Your form of star worms and layered doors is complete and costs no Sanity. You resist all damage, and you can craft doors that permanently link to one place.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Wandering",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "The Spirit World can't hold you. You can travel the Astral World to other planets (the trip takes hours)."
   },
   {
    "n": "Space Tearing",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Touch a creature or point and tear space apart in a 20-ft sphere: 10d8 force damage (Dexterity save for half). Objects inside shatter."
   },
   {
    "n": "Space Integration",
    "a": "Bonus Action",
    "sp": 8,
    "d": "Until you attack",
    "t": "Blend into space itself. You're invisible and can't be targeted, and you can survive any environment, even open space."
   },
   {
    "n": "Spatial Cage",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "Until you open it",
    "t": "Trap one creature within 1,000 ft in a hidden space. If it can't see you, there's no save; otherwise it makes a Dexterity save with disadvantage.",
    "f": 4,
    "fn": "Space Concealment"
   },
   {
    "n": "Door Opening",
    "up": true,
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Your doors pass through almost any barrier. The GM may rule that a few special powers still block you.",
    "f": 9
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "While in your star-worm form, teleporting costs no SP. When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Social modifiers each increase by 1."
   },
   {
    "n": "Space Concealment",
    "a": "Action",
    "sp": 6,
    "d": "Until you open it",
    "t": "Cut a 30-ft cube out of the world into a hidden space with one door. Creatures inside make a Dexterity save or are trapped until you open the door or they break out (Magic check against your Beyonder DC)."
   },
   {
    "n": "Pocket Space",
    "a": "Ritual (1 hour)",
    "sp": 6,
    "d": "1 week, then recharge",
    "t": "Make a hand-sized item holding a space as big as a large apartment. If you don't recharge it each week, its contents are lost in the Spirit World."
   },
   {
    "n": "Transfiguration",
    "a": "Reaction",
    "sp": 6,
    "d": "Until your next turn",
    "t": "Turn into layer upon layer of illusory doors. Attackers must roll twice and both rolls must hit you."
   },
   {
    "n": "Secret Keeping",
    "a": "Action",
    "sp": 6,
    "d": "1 day",
    "t": "Hide a secret or conversation so divination can't find it, or shatter a crystal ball to become a secret yourself: you can't be tracked or divined."
   },
   {
    "n": "Exile",
    "a": "Action",
    "sp": 6,
    "d": "3 rounds",
    "t": "Throw a creature within 300 ft through an illusory door into chaotic space-time. It must be under one of your control effects or below half its HP, and it makes a Magic save. On a failure it vanishes, then returns to the same spot taking 4d10 force damage."
   },
   {
    "n": "Illusion Breaking",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Starlight swirls in your eyes and ends any illusion on you from Sequence 4 or lower. You sense stronger illusions after a round."
   },
   {
    "n": "Record",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can record Angel powers (at quarter strength) and creatures' states, such as resistances or forms. Your recording slots double.",
    "f": 6
   },
   {
    "n": "Unblockable Doors",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Door Opening and teleporting now work through teleport bans and sealed Spirit Worlds.",
    "f": 9,
    "fn": "Door Opening"
   },
   {
    "n": "Blink Casting",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "On a turn you Blink, you can use one other power as a Bonus Action, and you have advantage on saves against mental attacks until your next turn.",
    "f": 5,
    "fn": "Blink"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Become a swarm of starlight worms. You resist all damage, and mental attacks deal half damage to you. When the form ends, make a DC 15 Mind save or lose 2d10 Sanity."
   },
   {
    "n": "Star Worm Charms",
    "a": "Action",
    "sp": 6,
    "d": "Until used",
    "t": "Painfully split off worms to make a charm (store one power for an ally) or a bullet (+4d8 force on a hit)."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Traveler's Door",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Open a door into the Spirit World and step out at a place you know up to 10 miles away. Anyone touching you comes along. Longer trips take a few minutes."
   },
   {
    "n": "Spirit World Invisibility",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "If the Spirit World is sealed and you can't travel, half-step into it instead to become invisible."
   },
   {
    "n": "Positioning",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You always know where you are and which way is north. You can't get lost, and you never arrive somewhere dangerous by accident."
   },
   {
    "n": "Blink",
    "a": "Bonus Action",
    "sp": 2,
    "d": "Until your next turn",
    "t": "Teleport up to 60 ft, leaving afterimages. Attacks against you have disadvantage until your next turn. Even when teleportation is blocked, you can still blink up to 30 ft."
   },
   {
    "n": "Invisible Hand",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Grab or move an object of up to 50 lb within 60 ft."
   },
   {
    "n": "Record",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can hold up to 4 demigod powers, and they now work at three-quarters strength.",
    "f": 6
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Record",
    "a": "Reaction",
    "sp": 3,
    "d": "Until used",
    "t": "When you see a Beyonder power used within 60 ft, try to copy it into your soul. Make a Magic check: DC 10 + 2 × (10 − the power's Sequence). On a success you can cast it once later with its original DC and damage."
   },
   {
    "n": "Recording Limits",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can hold 1 demigod (Sequence 4–3) power, 8 Sequence 6–5 powers and 20 Sequence 9–7 powers (2 demigod powers once digested). Recorded demigod powers deal half damage and Sequence 6–5 powers three-quarters. Passive powers can't be recorded."
   },
   {
    "n": "Backed Scribe",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "If an ally of Sequence 4 or higher willingly shows you its powers, you record them without a check."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 2."
   },
   {
    "n": "Spiritual Intuition",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't be surprised. Once per day you can ask the GM one yes-or-no question and get a straight answer."
   },
   {
    "n": "Crystal Ball Memory",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "Instant",
    "t": "Use a crystal ball to relive one of your own memories in perfect detail."
   },
   {
    "n": "Silhouette Overlay",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "Instant",
    "t": "Compare two people you've seen. You learn for certain whether they're the same person, even through a disguise."
   },
   {
    "n": "Interference",
    "a": "Action",
    "sp": 2,
    "d": "1 hour",
    "t": "A creature within 60 ft makes a Magic save. On a failure, its divination and danger sense don't work, so it can be surprised."
   },
   {
    "n": "Door Opening",
    "up": true,
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Bring up to 2 willing creatures through walls with you, or open a tiny door just to peek into a room.",
    "f": 9
   },
   {
    "n": "Escape Trick",
    "up": true,
    "a": "Bonus Action",
    "sp": 1,
    "d": "Instant",
    "t": "Escape Trick now teleports you up to 40 ft.",
    "f": 8
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Flash",
    "a": "Action",
    "sp": 1,
    "d": "Until your next turn",
    "t": "A blinding burst of light. Creatures in a 15-ft cone make a Constitution save or are blinded."
   },
   {
    "n": "Black Screen",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "A dark curtain, up to 10 ft wide, appears from thin air. Nothing can be seen through it."
   },
   {
    "n": "Loud Noise",
    "a": "Action",
    "sp": 1,
    "d": "1 round",
    "t": "A deafening bang at a point within 30 ft. Creatures nearby are deafened, and other sounds are covered up."
   },
   {
    "n": "Freezing Ray",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "A fast ray of frost hits a creature within 30 ft for 1d8 cold damage, and its speed drops by 10 ft until your next turn. You can also frost a surface by touch."
   },
   {
    "n": "Electric Shock",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Shock a creature by touch or through metal it's touching: 1d8 lightning damage, and it can't take reactions until your next turn."
   },
   {
    "n": "Ignition",
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "t": "Snap your fingers to set something flammable within 10 ft alight."
   },
   {
    "n": "Fog",
    "a": "Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Fill a 50-ft-wide area with fog. The area is heavily obscured."
   },
   {
    "n": "Gale",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "A strong wind in a 30-ft line. Creatures in it make a Strength save or are pushed 15 ft away. You can also blow a gas cloud up to 50 ft away."
   },
   {
    "n": "Tumble",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Make a 15-ft square as slick as grease. Creatures that enter it or start their turn there make a Dexterity save or fall prone."
   },
   {
    "n": "Object Manipulation",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Move or bounce an object of up to 20 lb within 15 ft. Your control isn't precise."
   },
   {
    "n": "Escape Trick",
    "a": "Bonus Action",
    "sp": 1,
    "d": "Instant",
    "t": "After you distract someone this turn (with Flash, Black Screen, Loud Noise or a prop), teleport up to 15 ft to a spot you can see."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Door Opening",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Open a ghostly door and walk through a wall, floor or door up to 5 ft thick. It fails against barriers protected by a Beyonder power. It works even if the Spirit World is sealed off. You bring what you carry, but not other people."
   },
   {
    "n": "Lockpicking",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Open any ordinary lock automatically. A lock protected by a Beyonder power needs a Dexterity check against its DC."
   },
   {
    "n": "Body Door",
    "a": "Reaction",
    "sp": 1,
    "d": "Instant",
    "t": "Open a door in your own body so one attack passes straight through you. You take no damage from the attack, but the strain deals 1d6 force damage to you."
   },
   {
    "n": "Ritual Magic",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Varies",
    "t": "Perform a basic ritual you've studied, such as protection, cleansing or calling a spirit."
   },
   {
    "n": "Free Spirit",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're notoriously hard to hold. You have advantage on checks and saves to escape grapples, bonds and cells."
   }
  ]
 },
 "visionary": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social and Magic modifiers each increase by 1."
   },
   {
    "n": "Envisioning",
    "up": true,
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "What you imagine becomes real, and the futures you declare come true.",
    "f": 1
   },
   {
    "n": "Author Backups",
    "a": "Ritual (1 day)",
    "sp": 0,
    "d": "Permanent",
    "t": "Split off Sequence 1 'Authors' from your characteristics. If you're destroyed, you return through one of them."
   },
   {
    "n": "Half Great Old One",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 round",
    "u": "1/day",
    "t": "Imagine yourself at the power of a Half Great Old One and become it."
   },
   {
    "n": "Lord of Minds",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Reset a mind to a newborn state or awaken its full depth (no save below Sequence 1), plant a fatal emotion during someone's advancement ritual so it fails, or bind a promise that can't be broken."
   },
   {
    "n": "No Secrets",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "No one can keep a secret from you, and you know whenever anyone in the world mentions you."
   },
   {
    "n": "Loss of Control",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Cause or stop loss of control in any creature you know of."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Dream of Reality",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your illusions can be made real: they deal real damage and block real movement."
   },
   {
    "n": "Coincidence",
    "a": "Reaction",
    "sp": 15,
    "d": "Instant",
    "t": "Make a 'chance' event happen, such as an enemy missing, a weapon breaking, or help arriving. The GM must agree it's possible."
   },
   {
    "n": "Envisioning",
    "a": "Action",
    "sp": 15,
    "d": "Varies",
    "t": "Tell or write a short story, and it happens within a 10-mile area. Illogical stories cost double SP and are easier to detect. The GM sets the limits."
   },
   {
    "n": "Name Awareness",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Whenever someone talks about you, you know it, along with their location and what they know about you."
   },
   {
    "n": "Master of Minds",
    "a": "Action",
    "sp": 15,
    "d": "1 day",
    "t": "Every creature in a 1-mile area makes a Mind save with disadvantage. Those that fail act on your will while believing it was their own idea."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Discernment",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Learn a creature's weaknesses, deepest fear and one key event of its past. Normal anti-divination doesn't stop it; concealment powers make it a Magic contest. Your next attack or power against that creature has advantage."
   },
   {
    "n": "Dream Maze",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Link the minds of up to 20 creatures within 10 miles into a labyrinth (Mind save). Each round inside, they're confused and must answer one question truthfully. Corruption inside spreads to everyone in it."
   },
   {
    "n": "Pure Belief",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "While you believe in your own strength, conditions and curses can't lower your abilities."
   },
   {
    "n": "Borrowed Greatness",
    "a": "Free",
    "sp": 10,
    "d": "1 round",
    "u": "1/long rest",
    "t": "If you truly understand a Sequence 1 or Sequence 0 being, act at its level for one round. Afterward, make a DC 20 Mind save or lose 4d10 Sanity."
   },
   {
    "n": "Dream Weaving",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Your woven dreams can break minds (4d10 Sanity loss), turn victims into monsters, permanently change their personality, or step out into reality as solid illusions that deal 12d10 damage.",
    "f": 3
   },
   {
    "n": "Subconscious Tracking",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Sense the traces any creature has left in the collective subconscious, letting you track it anywhere.",
    "f": 4,
    "fn": "Subconscious Stroll"
   },
   {
    "n": "Persona Overload",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Flood a creature's mind with personas (Mind save). On a failure it's stunned; it repeats the save at the end of each turn.",
    "f": 4,
    "fn": "Virtual Persona"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Your Giant Mind Dragon is complete and costs no Sanity. It can take the shape of any Mythical Creature and use its powers; against creatures that believe it (Mind save to disbelieve), those powers deal full damage.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Dream Weaving",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Pull up to 5 creatures within 1,000 ft into a dream you control (Mind save). You can weave any scene, object or person into it, and whatever a victim believes is real, is real to them: a woven blade cuts and a woven fall breaks bones. Woven things don't become physical if attacked, but they can still kill a victim through terror or shock. Each round they take 6d8 psychic damage, until one succeeds on a Mind save to realize it's a dream and escape."
   },
   {
    "n": "Plague Storm",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "A storm of thoughts and desires covers a 300-ft radius. Creatures make a Mind save or lose 3d10 Sanity and are confused. Angels make this save with disadvantage."
   },
   {
    "n": "Unreadable Mind",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Divination and intuition can't predict your actions, so enemies never gain advantage from foresight. Your invisibility fools even demigods who see through illusions.",
    "f": 6,
    "fn": "Psychological Invisibility"
   },
   {
    "n": "Subconscious Travel",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Carry yourself and up to 10 others through the collective subconscious to anywhere within 100 miles.",
    "f": 4,
    "fn": "Subconscious Stroll"
   },
   {
    "n": "Thought Currents",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You read the surface thoughts of every creature within 60 ft.",
    "f": 8,
    "fn": "Mind Reading"
   },
   {
    "n": "Battle Hypnotism",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "Its next turn",
    "t": "Battle Hypnotism now travels through Spirit Body Threads, so you don't need to see a creature you know.",
    "f": 6
   },
   {
    "n": "Living Persona",
    "up": true,
    "a": "Ritual (1 hour)",
    "sp": 8,
    "d": "Permanent",
    "t": "Turn a persona or past identity into a real person with your abilities at one Sequence lower. It acts on its own and can advance; its death doesn't hurt you.",
    "f": 4,
    "fn": "Virtual Persona"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Your dragon form grows stronger: Mind Dragon Breath recharges every round. When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Social modifiers each increase by 1."
   },
   {
    "n": "Demigod Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +10 ft speed."
   },
   {
    "n": "Dragon Scales",
    "up": true,
    "a": "Reaction",
    "sp": 1,
    "d": "Until the start of your next turn",
    "t": "Your scales now give +7 AC.",
    "f": 6
   },
   {
    "n": "Manipulation",
    "a": "Action",
    "sp": 6,
    "d": "Permanent",
    "t": "Travel through the collective subconscious into the mind of a creature you know, at any distance (Mind save with disadvantage). Read its thoughts and plant a deep command that it carries out exactly. You can affect up to 10 creatures in a crowd at once. Most victims never realize."
   },
   {
    "n": "Mental Plague",
    "a": "Action",
    "sp": 6,
    "d": "Until cured",
    "t": "Plant a seed of madness in a creature within 300 ft (Mind save). It loses 2d10 Sanity each day. Each day the madness also spreads to every creature the infected person talks with for more than 10 minutes, and those creatures pass it on in the same way. Healing only delays it."
   },
   {
    "n": "Mind Storm",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A storm of corrupting voices fills a 60-ft radius: 8d8 psychic damage (Mind save for half). Mental protections and barriers in the area end."
   },
   {
    "n": "Virtual Persona",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Until used",
    "t": "Create a separate persona with its own mind (up to 13 at a time). A persona can absorb one mental attack on you and is destroyed, or slip into a mind without a trace to use Manipulation for free."
   },
   {
    "n": "Mind Dragon Breath",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Breathe a 60-ft cone that strikes minds: 8d8 psychic damage and 3d10 Sanity loss. A successful Mind save halves both the damage and the Sanity loss."
   },
   {
    "n": "Mind Deprivation",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "A multicolored wind sweeps a 60-ft radius. Creatures make a Mind save; on a failure roll 1d4: 1 falls unconscious, 2 crowds around you like a devoted servant, 3 stands dazed (incapacitated), 4 flees.",
    "f": 7,
    "fn": "Awe"
   },
   {
    "n": "Psychological Invisibility",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Demigods can't perceive you unless they're looking straight at you.",
    "f": 6
   },
   {
    "n": "Subconscious Stroll",
    "a": "Free",
    "sp": 0,
    "d": "10 minutes",
    "t": "Wander the Sea of Collective Subconscious to scout the minds of creatures within 1 mile. You can always tell whether a body is a puppet."
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Become an incomplete Mind Dragon: +5 AC, flying speed 80 ft, and you can make two claw attacks per turn for 2d10 slashing each. Creatures that see you make a Mind save or lose 3d10 Sanity. When the form ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Dream Alteration",
    "a": "Action",
    "sp": 4,
    "d": "1 week",
    "t": "Change the dream of a sleeping creature within 300 ft (Mind save with disadvantage). For the next week it acts on one influence you planted, without realizing it. This even works on creatures one Sequence above you. You learn the dreamer's Sequence when you enter."
   },
   {
    "n": "Dream Guidance",
    "a": "Action",
    "sp": 4,
    "d": "Varies",
    "t": "Inside a creature's dream, do one of the following: coax out one deep secret (Mind save), nest dreams so it can't wake for 1 hour, or cure one mental condition. You can't put someone to sleep yourself."
   },
   {
    "n": "Dream Traversal",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Slip bodily into the dream of a sleeping creature within 1,500 ft. You can't be targeted from the real world, and you can jump to another dreamer in range each turn."
   },
   {
    "n": "Placate",
    "up": true,
    "a": "Ritual (10 min)",
    "sp": 4,
    "d": "Instant",
    "t": "Bring a demigod back after it used an incomplete Mythical Creature Form: it regains 3d10 Sanity. If you rush it as an Action instead, you also make a DC 15 Mind save or lose 2d6 Sanity.",
    "f": 7
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Emotional Mastery",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't be frightened by Low or Mid Sequences."
   },
   {
    "n": "Dragon Scales",
    "a": "Reaction",
    "sp": 1,
    "d": "Until the start of your next turn",
    "t": "When you're attacked, dragon scales spread over your skin. You gain +5 AC."
   },
   {
    "n": "Psychological Invisibility",
    "a": "Action",
    "sp": 3,
    "d": "Concentration, 10 minutes",
    "t": "Hide in the blind spot of the minds of any creatures you choose that you can see. They don't notice you, even standing in front of them; Spirit Vision and danger senses don't help. While you're blinded it still works, but only on minds within 60 ft: you can sense that a mind is there, though not read its thoughts. It ends if you attack or noticeably affect their surroundings."
   },
   {
    "n": "Hypnosis",
    "a": "Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Get a creature to focus on you for one round, then it makes a Mind save. On a failure, it follows a plan you set without noticing. An order that threatens its life or what it values most breaks the hypnosis."
   },
   {
    "n": "Battle Hypnotism",
    "a": "Action",
    "sp": 3,
    "d": "Its next turn",
    "t": "A creature within 60 ft makes a Mind save. On a failure, on its next turn it either attacks a target you choose or moves away from you. You can't make it harm itself."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Physical Enhancement",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain darkvision out to 60 ft. You can smell a creature's true emotion within 10 ft."
   },
   {
    "n": "Frenzy",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "A creature within 60 ft makes a Mind save. On a failure it takes 4d6 psychic damage, loses 3d6 Sanity, and must attack the nearest creature on its next turn. On a success it takes half damage and loses half as much Sanity."
   },
   {
    "n": "Telepathy",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "10 minutes",
    "t": "Using a candle or similar focus, speak directly with the mind of a willing or sleeping creature, or travel to the bottom of its dreams to learn one secret. An unwilling creature can make a Mind save to resist."
   },
   {
    "n": "Psychological Cue",
    "a": "Action",
    "sp": 2,
    "d": "Until triggered",
    "t": "After a minute of conversation, plant a hidden instruction (Mind save). When a trigger you choose happens, the creature follows one reasonable instruction without realizing why."
   },
   {
    "n": "Binding Promise",
    "a": "Action",
    "sp": 2,
    "d": "Until kept",
    "t": "Seal a promise a creature sincerely makes to you. It has disadvantage on any check or save to break that promise."
   },
   {
    "n": "Awe",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Creatures you choose within 30 ft make a Mind save or are frightened of you, as if facing a dragon. Their speed drops to 0 until the end of their next turn even if they succeed. Frightened creatures repeat the save at the end of each of their turns. Forewarned creatures have advantage."
   },
   {
    "n": "Placate",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Calm a creature within 30 ft: it regains 3d10 Sanity and stops being charmed or frightened. This works even on a Beyonder on the brink of losing control."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Mind Reading",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Read the surface thoughts of a creature within 30 ft. It can only make a Mind save to block you if it knows you can read minds, or if it's a Beyonder of your Sequence or higher; otherwise it gets no save. While you read it, you know what it plans to do next: once per turn, give it disadvantage on an attack against you."
   },
   {
    "n": "Aura Sight",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see auras, so you can tell a creature's mood and whether it's a Beyonder. You have advantage on Social checks to deceive or persuade a creature you've studied.",
    "f": 9,
    "fn": "Body Language Reading"
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Sharp Mind",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on Mind checks to notice details, deduce and remember. You can spot small movements from across a room."
   },
   {
    "n": "Body Language Reading",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Watch a creature (or a group) you can see for one round and learn its current emotion, and whether it's lying (Mind check against its Social). After a full minute of watching, you have advantage on the check."
   },
   {
    "n": "Enhanced Vision",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your eyes grow keen enough to read people at a distance. You can study the posture, gestures and expressions of creatures up to 300 ft away as if you stood beside them, such as picking out one nervous guest across a crowded ballroom, and use Body Language Reading on them at that range."
   }
  ]
 },
 "sun": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Inextinguishable Light",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "If you're destroyed, you revive within a day anywhere light shines."
   },
   {
    "n": "Wherever Light Shines",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can act at any place where there is light."
   },
   {
    "n": "Light of Destruction",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Deal 20d12 radiant damage to everything you choose in a lit area you can perceive."
   },
   {
    "n": "Absolute Contracts",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your contracts bind even Great Old Ones, and your words take effect without saying 'God says'."
   },
   {
    "n": "Unshakable Faith",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on saves against charm, and your powers deal double damage to Death-pathway beings."
   },
   {
    "n": "True Sun",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Turn night into day across a region and create suns that deal 20d12 fire damage per round in 1-mile areas anywhere in the world, purifying all filth. Creatures facing you have disadvantage on Mind checks and saves."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Sustained by Faith",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "While your church or order stands, you regain 20 HP at the start of each of your turns."
   },
   {
    "n": "Holy Kingdom",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Create a 10-mile domain of sunlight. Darkness and undead, even friendly ones, take 15d10 radiant damage each round inside it, and Darkness-pathway revivals fail."
   },
   {
    "n": "Religious Fervor",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Up to 100 followers become immune to darkness, filth and death effects."
   },
   {
    "n": "Conversion",
    "a": "Ritual (1 week)",
    "sp": 15,
    "d": "Permanent",
    "t": "Slowly fill a creature with holiness until it becomes a worshipper of the Sun (it makes a Mind save each day to resist)."
   },
   {
    "n": "Pure White Light",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "A beam of pure white light in a 100-mile line: 15d10 radiant damage. Objects that aren't white or tied to the Sun fall apart."
   },
   {
    "n": "Radiant Majesty",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Lower-Sequence holy warriors of the Sun bow before you, and your light ignores resistance and immunity to radiant damage."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Lord of Light",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're immune to fire and radiant damage."
   },
   {
    "n": "Shape Light",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Shape any light within 10 miles into one of your powers, using it from there."
   },
   {
    "n": "Solar Envoy",
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Become a small sun. Creatures within 60 ft take 6d10 fire + radiant damage at the start of their turns (Constitution save for half). You resist necrotic, cold and poison damage, can't be corrupted, and burn away fog and other cover within 10 miles."
   },
   {
    "n": "Praise the Sun",
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Become pure light. You can fly at any speed and pass through gaps. The next attack that hits you deals no damage as you dissolve and reform. Mazes and space-time traps can't hold you."
   },
   {
    "n": "Spear of Light",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Throw a white, feathered spear at a creature within 10 miles: 12d10 radiant damage, and it can't teleport until your next turn."
   },
   {
    "n": "Sea of Light",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "A tidal wave of light washes over a 300-ft area: 12d10 radiant damage (Dexterity save for half)."
   },
   {
    "n": "Justice Trial",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "A creature that broke your code of justice takes 15d10 radiant damage (Magic save for half)."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete Sunbird of golden flame (no Sanity cost). You have a flying speed of 120 ft and resist all damage, and creatures that touch you take 4d10 fire damage.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Code of Justice",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Write your personal code of justice in three sentences. Your powers deal two extra damage dice against creatures that break it. If you break it yourself, you lose 2d10 Sanity."
   },
   {
    "n": "Justice Halo",
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "A halo spreads up to 6 miles. Powers and items that follow your justice deal two extra damage dice; those that violate it deal half damage, or stop working on a failed Magic save. You can let friendly spirits through."
   },
   {
    "n": "Judgment of Justice",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Focus on one creature within 1,000 ft. Its powers that violate your justice stop working (Magic save). Angels don't get their higher-Sequence advantage on this save."
   },
   {
    "n": "Holy Contract",
    "a": "Ritual (10 min)",
    "sp": 8,
    "d": "Until fulfilled",
    "t": "Witness a contract enforced by the Sun itself. Anyone who breaks it, even an Angel, takes 10d8 fire damage and loses one power for a week."
   },
   {
    "n": "Faith Appraisal",
    "a": "Ritual (10 min)",
    "sp": 8,
    "d": "Instant",
    "t": "Pray at your church's altar to learn how many faithful there are in the region and roughly where they are."
   },
   {
    "n": "Unshadowed Domain",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "10 minutes",
    "t": "Your domain also ends death and desolation effects, kills most diseases (even Demoness plagues), and lights up the Mirror World.",
    "f": 4
   },
   {
    "n": "Distant Holy Armor",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "Form armor of light on an ally within 1 mile: +3 AC, and it can't be charmed.",
    "f": 4,
    "fn": "Holy Equipment"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Your light form gains a flying speed of 60 ft and sheds bright light for 300 ft. When it ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Constitution modifiers each increase by 1."
   },
   {
    "n": "Sun Warrior",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +10 ft speed, and you can't be surprised."
   },
   {
    "n": "Purification",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Purify a creature or a 30-ft area within 300 ft: corruption, disease, curses, darkness and possession end. Undead and corrupted creatures take 8d8 radiant damage (Constitution save for half)."
   },
   {
    "n": "Pure Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Nothing can take you over as a parasite or possess you."
   },
   {
    "n": "Purify Characteristics",
    "a": "Ritual (1 hour)",
    "sp": 6,
    "d": "Permanent",
    "t": "Cleanse a Sealed Artifact's mental pollution, split one characteristic from a set, or lower a willing or restrained Beyonder by one Sequence per hour."
   },
   {
    "n": "Unshadowed Domain",
    "a": "Action",
    "sp": 6,
    "d": "10 minutes",
    "t": "Flood a 300-ft radius with blazing light. There's no darkness, invisibility and concealment end (even light-based ones), and darkness or corruption powers in it deal half damage. It isn't a wall: people can come and go."
   },
   {
    "n": "Flaring Sun",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A sphere of sacred flame bursts 60 ft around you: 8d8 radiant damage, doubled against corrupted, degenerate and undying creatures (Dexterity save for half). It hits allies too."
   },
   {
    "n": "Holy Eye",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see evil creatures through walls within 300 ft, and you can look through any sunlight within 1 mile."
   },
   {
    "n": "Eye Beam",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Fire purifying light from your eyes: a Beyonder Attack against a creature within 300 ft for 8d8 radiant damage."
   },
   {
    "n": "Holy Equipment",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Form armor of light (+3 AC) and a holy weapon such as a giant mace; your hits with it deal an extra 2d8 radiant damage."
   },
   {
    "n": "Unshadowed Spear",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Throw a spear of sunlight up to 300 ft. It bursts into a small sun in a 20-ft radius: 8d8 radiant damage, plus 8d8 more to undead (Dexterity save for half)."
   },
   {
    "n": "Solar Oath",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Allies within 60 ft gain +2 to attack rolls, damage rolls and saves."
   },
   {
    "n": "Pure White Ray",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "A dazzling ray hits a creature within 120 ft for 6d8 radiant damage, and it makes a Constitution save or is blinded until your next turn."
   },
   {
    "n": "Precise Notarization",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Notary words can now target just one function of a power (for example 'entering dreams is ineffective' rather than 'sleep is ineffective'), and they cost 2 SP.",
    "f": 6,
    "fn": "Amplification"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form of light. You resist all damage, and your radiant damage ignores resistance. When the form ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Light of Holiness",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Open your arms to the sky and call down a pillar of light, 10 ft in radius, within 120 ft: 8d6 radiant damage, or 16d6 to undead (Constitution save for half)."
   },
   {
    "n": "Constant Sun Eyes",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Sun Eyes are always on, and your darkvision reaches 120 ft.",
    "f": 8,
    "fn": "Sun Eyes"
   },
   {
    "n": "Purification Halo",
    "a": "Bonus Action",
    "sp": 4,
    "d": "Concentration, 1 minute",
    "t": "A golden halo spreads 30 ft around you. Undead and evil creatures that start their turn in it take 3d6 radiant damage. Allies in it can't be frightened and gain 1d6 temporary HP at the start of each of their turns."
   },
   {
    "n": "Bane of the Undead",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "All your Sun spells deal one extra damage die."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Authentication",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Declare a document, formula or statement genuine or not. You learn the truth automatically."
   },
   {
    "n": "Notarized Contract",
    "a": "Ritual (10 min)",
    "sp": 3,
    "d": "Until fulfilled",
    "t": "Witness a contract before the gods. Anyone who breaks it or lies about it bursts into golden flame for 6d6 fire damage (Constitution save for half). A signer of Sequence 5 or lower gets no save and takes the full damage, and if it still means to break the contract after that, the flames return for 12d6 fire damage."
   },
   {
    "n": "Amplification",
    "a": "Reaction",
    "sp": 3,
    "d": "Instant",
    "t": "Declare 'God says it's effective!' An ally's power or attack deals 50% more damage, or its target makes the save with disadvantage."
   },
   {
    "n": "Nullification",
    "a": "Reaction",
    "sp": 3,
    "d": "Instant",
    "t": "Declare 'God says it's ineffective!' An enemy power within 60 ft deals half damage, or ends if you succeed on a Magic check against its DC."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Hardy Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on saves against disease, poison and extreme heat or cold."
   },
   {
    "n": "Sun Halo",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "A golden halo shines around you. Allies within 60 ft can't be frightened, and any evil spirit possessing them is driven out."
   },
   {
    "n": "Holy Oath",
    "a": "Free",
    "sp": 2,
    "d": "Until your next turn",
    "t": "Silently recite ancient words. You gain +2 to attack and damage rolls, and your hits deal an extra 1d6 fire or radiant damage."
   },
   {
    "n": "Holy Light Summoning",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "A beam of holy light strikes a 10-ft radius within 60 ft: 3d6 radiant damage, or 6d6 to undead (Dexterity save for half)."
   },
   {
    "n": "Sun Holy Water",
    "up": true,
    "a": "Ritual (10 min)",
    "sp": 0,
    "d": "Until used",
    "t": "Making Holy Water no longer costs SP.",
    "f": 8,
    "fn": "Holy Water"
   },
   {
    "n": "Cleave of Purification",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Your weapons and bullets deal an extra 1d8 radiant damage, or 2d8 against wraiths and spirits."
   },
   {
    "n": "Horror Immunity",
    "a": "Action",
    "sp": 2,
    "d": "1 hour",
    "t": "Fill a creature you touch with warmth. It can't be frightened and has advantage on saves against mental attacks."
   },
   {
    "n": "Fire of Light",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Fill a 15-ft radius within 60 ft with golden holy fire: 3d6 fire + 3d6 radiant damage (Dexterity save for half). A creature that enters the fire or starts its turn there takes 2d6."
   },
   {
    "n": "Righteous Limits",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your purification only gets its bonus damage against creatures that are actually evil; undead that aren't evil take normal damage. Sacrificial rituals you lead give double their usual benefit."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Sunshine",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Burst noon sunlight in a 15-ft radius within 30 ft. Undead and spirits take 4d8 radiant damage (Constitution save for half). Other creatures make a Constitution save or are blinded until your next turn."
   },
   {
    "n": "Blessing",
    "a": "Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Bless up to 3 creatures within 30 ft. They have advantage on saves against fear, cold, darkness and death effects, and deal +1d4 radiant damage to undead."
   },
   {
    "n": "Daylight",
    "a": "Free",
    "sp": 1,
    "d": "1 hour",
    "t": "You shed bright light in a 30-ft radius."
   },
   {
    "n": "Sun Eyes",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Two tiny suns light up in your eyes, giving you darkvision out to 60 ft."
   },
   {
    "n": "Holy Water",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Until used",
    "t": "Bless a vial of water. Thrown at undead or evil creatures (range 20 ft), it deals 2d6 radiant damage."
   },
   {
    "n": "Sun Rituals",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Varies",
    "t": "Perform a Sun ritual that can reach effects normally found at higher Sequences, such as a beam of fiery light. The GM approves the effect."
   },
   {
    "n": "Sense Evil",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense undead and evil creatures within 60 ft."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Singing",
    "a": "Bonus Action",
    "sp": 1,
    "d": "Concentration, 1 minute",
    "t": "Sing a hymn. Allies within 30 ft who can hear you can't be frightened and gain +1 to attack rolls and +5 ft speed. Followers of the Sun also gain +1 to saves. When the song ends, you regain 1 SP."
   }
  ]
 },
 "tyrant": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Matter to Energy",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Turn matter into energy and back: move anywhere at light speed, fall as a mass of ball lightning (20d12 lightning damage in a 1-mile area anywhere in the world), or launch a wave that could crack a planet."
   },
   {
    "n": "Thunder",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Lightning covers a city: 20d12 lightning damage (Dexterity save for half). Darkness, invisibility and concealment end."
   },
   {
    "n": "King of Kings",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Angels have disadvantage on saves against being frightened by you, and your presence ends possession and invisibility anywhere you turn your attention in the world."
   },
   {
    "n": "Lord of Waters",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Control anything that counts as water, including the seas, the Sea of Collective Subconscious and the River of Fate."
   },
   {
    "n": "Endless Storm",
    "a": "Action",
    "sp": 0,
    "d": "Until released",
    "t": "Banish a creature into an endless storm (Magic save). It's sealed there until you let it out."
   },
   {
    "n": "World-Shaking Quake",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Trigger an earthquake that can shatter a continent."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Incarnation of Light",
    "a": "Bonus Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Become pure energy. You're immune to physical damage, fly at nearly the speed of light, and creatures can't take reactions to your attacks."
   },
   {
    "n": "Heavenly Punishment",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "A colossal bolt from the sky hits a creature: 15d10 lightning + 15d10 radiant damage with no save, doubled against darkness, death and corrupted beings. It even hits creatures that have turned into information or symbols."
   },
   {
    "n": "Storm Hell",
    "a": "Action",
    "sp": 15,
    "d": "Until you end it",
    "t": "Trap a sea region, island or group of cities in an endless storm. Creatures inside take 4d10 damage each hour, and flying or sailing is impossible."
   },
   {
    "n": "Dance of Thunder",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Invisible thunder tears apart information-based creatures and electronics: 15d10 thunder damage."
   },
   {
    "n": "Ocean of Lightning",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "A sea of lightning covers an island: 15d10 lightning damage (Dexterity save for half)."
   },
   {
    "n": "Thunder Lord",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "While you're in a thunderstorm, you count as Sequence 0 for the higher-Sequence rule."
   },
   {
    "n": "Wrath",
    "up": true,
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Your rage now adds four extra damage dice.",
    "f": 8
   },
   {
    "n": "Roar of Terror",
    "up": true,
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Your roar reaches 100 miles. Creatures make a Mind save or are frightened; darkness, death and corrupted creatures make the save with disadvantage.",
    "f": 4,
    "fn": "Roar"
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Dexterity modifiers each increase by 1."
   },
   {
    "n": "Sound of Horror",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "A terrifying sound rolls out up to 100 miles. Creatures (and Sealed Artifacts) make a Mind save or are frightened and obey a one-word command from you."
   },
   {
    "n": "Calamity",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Summon a thunderstorm, blizzard, tsunami or flash-freeze over a 1-mile area, with a face forming in the clouds. Creatures inside take 12d10 damage each round (save for half)."
   },
   {
    "n": "Source of Wrath",
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Your rage lifts you, or an ally you choose, to the next Sequence's power: act as one Sequence higher and deal two extra damage dice. The raging creature must attack the nearest enemy each turn."
   },
   {
    "n": "Magnetism",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Push, pull or spin metal objects or creatures within 10 miles (Strength save)."
   },
   {
    "n": "Lightning Cage",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Cage a creature in lightning (Dexterity save). On a failure it's restrained and takes 6d10 lightning damage each round."
   },
   {
    "n": "Blackout",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Shut down telegraphs, radios and other communication across a region."
   },
   {
    "n": "Missile Flight",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You fly 600 ft per turn, and your Lightning Strike reaches miles away.",
    "f": 6,
    "fn": "Flight"
   },
   {
    "n": "Song of Grief",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Force painful memories on creatures you choose within 10 miles (Mind save). On a failure they're incapacitated by grief.",
    "f": 5,
    "fn": "Ocean Song"
   },
   {
    "n": "Song of Torment",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Phantom arms tear at the spirits of creatures you choose within 10 miles: 8d10 psychic damage and 2d10 Sanity loss (Mind save for half damage and no Sanity loss).",
    "f": 5,
    "fn": "Ocean Song"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete giant octopus wreathed in silver lightning (no Sanity cost). Each turn you make 8 tentacle attacks with 60-ft reach, each dealing 4d10 bludgeoning + 4d10 lightning damage.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Wrath of the Sea",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Water you control turns on a creature: it can't swim or breathe in the water and takes 10d8 bludgeoning damage each round. While you fight in your water, demigods of your Sequence have disadvantage against you."
   },
   {
    "n": "Sea Master",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You walk the seabed freely and command sea creatures."
   },
   {
    "n": "Sea Shape",
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "Turn into any sea creature."
   },
   {
    "n": "Sea Watch",
    "a": "Ritual (10 min)",
    "sp": 8,
    "d": "1 hour",
    "t": "Scan the waters within 10 miles for anything unusual, block scrying there, or make still water show past events."
   },
   {
    "n": "Lightning Hurricane",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Your hurricanes can split into lightning storms, adding 6d8 lightning damage each round.",
    "f": 4,
    "fn": "Hurricane"
   },
   {
    "n": "Storm Eyes",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see through every cloud and raindrop within 10 miles. Your tsunamis can reach 150 ft high.",
    "f": 4,
    "fn": "Tsunami"
   },
   {
    "n": "Destructive Droplets",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Split water into its atoms: an explosion in a 30-ft radius deals 10d8 force damage (Dexterity save for half)."
   },
   {
    "n": "Desiccate",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Pull the water from a creature within 300 ft: 10d8 necrotic damage (Constitution save for half)."
   },
   {
    "n": "Lightning Storm",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Branching lightning fills a 300-ft radius: 10d8 lightning damage to everyone inside, allies included (Dexterity save for half), and creatures make a Constitution save or are stunned until your next turn."
   },
   {
    "n": "Thunderclap",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "A thunderclap that frightens spirits within 300 ft (Mind save)."
   },
   {
    "n": "Supersonic Flight",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You fly 300 ft per turn and can never get lost.",
    "f": 6,
    "fn": "Flight"
   },
   {
    "n": "Sonic Boom",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "A boom strikes a creature within 1 mile: 6d8 thunder damage (Constitution save for half)."
   },
   {
    "n": "Cloud Sword",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Weave clouds into a giant sword and strike a creature within 300 ft for 10d8 slashing damage (Beyonder Attack)."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "In your form, sea creatures within 10 miles report what they see to you. When it ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them. Sea creatures can pray to you to show you what they've seen."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Deep Senses",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see in any darkness out to 300 ft and can sense a creature's rough Sequence."
   },
   {
    "n": "Illusory Scales",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your scales give an extra +2 AC.",
    "f": 9
   },
   {
    "n": "Hurricane",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "A hurricane forms in a 60-ft radius within 300 ft. Creatures inside take 8d8 bludgeoning damage each round (Strength save for half) and are lifted off the ground. It blocks sight and scrying. You can steer it each turn."
   },
   {
    "n": "Tsunami",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A 30-ft-tall wave crashes along a 100-ft line: 8d8 bludgeoning damage, and creatures are pushed 60 ft and knocked prone (Strength save for half and no push)."
   },
   {
    "n": "Earthquake",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Shake a 60-ft radius within 300 ft: 6d8 bludgeoning damage and creatures are knocked prone (Dexterity save for half). The ground becomes difficult terrain, and lava vents deal 3d10 fire damage to creatures that end their turn next to them."
   },
   {
    "n": "Torrential Downpour",
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Rain, a blizzard or a storm covers a 1-mile radius. The area is heavily obscured, perception checks have disadvantage, and it may flood or freeze."
   },
   {
    "n": "Lightning Strike",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Your Lightning Strike deals 8d8 lightning damage and jumps to up to 3 more creatures within 30 ft of the first.",
    "f": 5
   },
   {
    "n": "Seawater Wall",
    "up": true,
    "a": "Reaction",
    "sp": 4,
    "d": "Instant",
    "t": "Raise a long wall of seawater: every ally along a 60-ft line gains +5 AC against one attack.",
    "f": 5,
    "fn": "Water Curtain"
   },
   {
    "n": "Death Song",
    "a": "Action",
    "sp": 6,
    "d": "1 round",
    "t": "Sealed Artifacts within 300 ft stop working until your next turn."
   },
   {
    "n": "Roar",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Roar in a 60-ft cone: 6d8 thunder damage, and creatures are deafened (Constitution save for half and not deafened)."
   },
   {
    "n": "Wind Blade Swarm",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Hundreds of wind blades fill a 60-ft cube: 8d8 slashing damage (Dexterity save for half).",
    "f": 6,
    "fn": "Wind Blade"
   },
   {
    "n": "Flight",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have a flying speed of 120 ft.",
    "f": 6
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage, and your powers deal two extra damage dice. When the form ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Ocean Master",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You breathe water, speak with sea creatures and ignore deep-water pressure. You have advantage on saves while you're below half your HP."
   },
   {
    "n": "Lightning Strike",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Silver lightning hits a creature within 300 ft for 6d6 lightning damage. It needs no attack roll and allows no save; only a power used before your turn can avoid it. Undead and evil spirits take an extra 3d6 radiant damage and make a Constitution save or are paralyzed until your next turn."
   },
   {
    "n": "Charged Weapons",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Charge your weapons or bullets with lightning. Your hits deal an extra 2d6 lightning damage."
   },
   {
    "n": "Thunder Voice",
    "a": "Free",
    "sp": 1,
    "d": "Instant",
    "t": "Send a short message as crackling lightning through walls and obstacles to someone far away whom you know."
   },
   {
    "n": "Lightning Bolt Arrow",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "u": "1/short rest",
    "t": "Clouds gather as you bind a lightning bolt to an arrow and fire it at a creature within 1 mile: 10d6 lightning + 5d6 thunder damage with no attack roll, and it makes a Constitution save or is stunned until your next turn."
   },
   {
    "n": "Ocean Song",
    "a": "Action",
    "sp": 4,
    "d": "Concentration, 1 minute",
    "t": "Sing within a 60-ft radius. Choose one effect: spirits are dazed (incapacitated), you gain +2 to attacks, enemies fly into a rage (Mind save or attack the nearest creature), or enemies are awed (Mind save or frightened). Even the deaf hear it."
   },
   {
    "n": "Water Curtain",
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "Raise a curtain of water in front of a creature you can see: it gains +5 AC against one attack."
   },
   {
    "n": "Corrosive Rain",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Acid rain falls in a 20-ft radius within 120 ft: 6d6 acid damage (Dexterity save for half)."
   },
   {
    "n": "Binding Whirlwind",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "A whirlwind wraps a creature within 120 ft (Strength save). On a failure it's restrained; it repeats the save at the end of each turn."
   },
   {
    "n": "Flight",
    "up": true,
    "a": "Bonus Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "Fly at 60 ft per turn, or launch an ally 60 ft into the air.",
    "f": 6
   },
   {
    "n": "Wind Blade",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Your wind blades now deal 6d6 slashing damage.",
    "f": 6
   },
   {
    "n": "Wrath",
    "up": true,
    "a": "Free",
    "sp": 1,
    "d": "1 minute",
    "t": "You can now fly into a rage without using your Bonus Action.",
    "f": 8
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Gale",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "A blast of wind bursts 15 ft around you: 5d6 bludgeoning damage, and creatures are pushed 15 ft (Strength save for half and no push)."
   },
   {
    "n": "Wind Blade",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Throw three invisible blades of wind at once: make a Beyonder Attack with each against creatures within 120 ft (the same target or different ones), 4d6 slashing damage per hit."
   },
   {
    "n": "Spiral Strike",
    "a": "Bonus Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Spiraling wind wraps your hands. Your melee hits deal an extra 2d6 piercing damage."
   },
   {
    "n": "Tailwind",
    "a": "Bonus Action",
    "sp": 1,
    "d": "Until end of turn",
    "t": "Double your speed this turn, pull a small object to your hand, or listen in on a conversation within 300 ft."
   },
   {
    "n": "Air Cushion",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "When you fall, the wind catches you: take half damage."
   },
   {
    "n": "Flight",
    "a": "Bonus Action",
    "sp": 1,
    "d": "Until end of turn",
    "t": "Fly up to 60 ft this turn; you fall if you don't land. This works even where flight has been forbidden."
   },
   {
    "n": "Water Control",
    "a": "Action",
    "sp": 1,
    "d": "Concentration, 1 minute",
    "t": "Move or shape up to a 10-ft cube of water."
   },
   {
    "n": "Deep Diver",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can dive to 300 ft, float without effort, and see in the dark out to 60 ft."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Sea's Favor",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "At sea or in water, you gain +1 to attack rolls, saves and AC. You can breathe underwater for 30 minutes, and you have advantage on Mind checks to calculate or remember."
   },
   {
    "n": "Navigation",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't get lost and always know which way is north. Your thrown weapons have +30 ft range and ignore disadvantage from darkness or being blinded."
   },
   {
    "n": "Water Film",
    "a": "Action",
    "sp": 2,
    "d": "Until removed",
    "t": "A creature within 30 ft makes a Constitution save or is wrapped in water and starts to suffocate. It can make a Strength save at the end of each turn to tear it off."
   },
   {
    "n": "Azure Wave",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "A wave of blue light in a 15-ft cone: 3d6 bludgeoning damage, and creatures are pushed 10 ft (Strength save for half and no push)."
   },
   {
    "n": "Weak Healing",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "A creature you touch regains 2d6 HP."
   },
   {
    "n": "Cleansing Light",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Wash a creature clean of dirt and end one poison affecting it."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Physical Enhancement",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your unarmed strikes deal 1d10 + Strength bludgeoning damage."
   },
   {
    "n": "Wrath",
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Fly into a rage. You deal +2 damage with melee attacks, resist bludgeoning, piercing and slashing damage, and can make one extra unarmed strike each turn. You can't perform rituals while raging."
   },
   {
    "n": "Raging Blow",
    "a": "Free",
    "sp": 1,
    "d": "Instant",
    "u": "Once per turn",
    "t": "After you've landed 2 hits in this fight (or while you're drunk), your next hit deals an extra 3d6 damage."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Dexterity modifiers each increase by 1."
   },
   {
    "n": "Aquatic Affinity",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You swim as fast as you walk, can hold your breath for 10 minutes, and dive to 50 ft without equipment."
   },
   {
    "n": "Illusory Scales",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Hidden scales under your skin give you +1 AC and advantage on checks to escape a grapple. The bonus rises to +2 at Sequence 7, +3 at Sequence 5 and +4 at Sequence 3."
   },
   {
    "n": "Sea Legs",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You never fall prone from unsteady ground such as a rolling deck or a quake, and have advantage on saves against fear."
   }
  ]
 },
 "whitetower": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Mind modifiers each increase by 1."
   },
   {
    "n": "Omniscience",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You know all knowledge: the GM answers any question, though the futures of very powerful beings stay vague. You can copy any ability at full strength.",
    "f": 1
   },
   {
    "n": "Hidden Region",
    "a": "Action",
    "sp": 0,
    "d": "Until released",
    "t": "Hide a region in the Astral World. Nothing can teleport or be summoned in or out."
   },
   {
    "n": "Open-Source Spell",
    "a": "Ritual (1 day)",
    "sp": 0,
    "d": "Permanent",
    "t": "Create a weaker spell that ordinary people can cast with the right materials and incantation."
   },
   {
    "n": "Creation",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Create almost anything within your authorities."
   },
   {
    "n": "Astral World Ladder",
    "a": "Action",
    "sp": 0,
    "d": "1 minute",
    "t": "From the top of the Astral World you see the whole ladder of the Sequences and every link that climbs it. Choose a creature anywhere in the world. For 1 minute, with no save, its links to higher powers are cut: an Angel's Proxy (a stand-in body or servant) stops working, sacrifices and offerings stop reaching their recipient, and prayers and allegiances to a god go unanswered. Powers the creature borrows through such links (granted blessings, a patron's gifts, a Sefirah's backing) stop working too. Against another True God the cut lasts only 1 round."
   },
   {
    "n": "Calamity of Knowledge",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Speak forbidden knowledge to a creature: 20d12 psychic damage and 4d10 Sanity loss (Mind save for half)."
   },
   {
    "n": "Wisest Choice",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You always know the wisest choice. Your Divine Kingdom is the Tower of Omniscience."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Omniscience",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Learn anything about a creature or thing anywhere, past, present or future. You also see the best way to exploit its weakness: your next attack against it is a critical hit, or it automatically fails the save against your next power."
   },
   {
    "n": "Perfect Imitation",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your copied powers are now identical to the originals (authorities still can't be copied).",
    "f": 6,
    "fn": "Imitation"
   },
   {
    "n": "Astral World Mentor",
    "a": "Reaction",
    "sp": 15,
    "d": "1 round",
    "t": "Redefine one concept for a moment so a creature's action fails, goes wrong, or deals double damage."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Wisdom",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You always know the right moment. You can't be surprised, you have advantage on initiative and all saves, and enemies never have advantage on attacks against you."
   },
   {
    "n": "Insight",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Learn all of a creature's weaknesses, or the flaw in any object or plan."
   },
   {
    "n": "Seal of Foolishness",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "A creature makes a Mind save. On a failure, its Mind modifier becomes −5."
   },
   {
    "n": "Imitation",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "Permanent (learned)",
    "t": "Your copies now work at 90% strength.",
    "f": 6
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete phantom tower of books, each with a brass eye (no Sanity cost). You can cast three arts per turn, and creatures that look up at you take 6d10 psychic damage.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Principles",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on all Mind and Magic checks and saves."
   },
   {
    "n": "Cognizing",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "See the true nature of a creature: learn its AC, current HP, saves, resistances and weaknesses. Your attacks against it ignore its resistances."
   },
   {
    "n": "Symbol Study",
    "a": "Ritual (1 hour)",
    "sp": 8,
    "d": "Permanent",
    "t": "Study a symbol, even in a dream, and create a new mystic art from it."
   },
   {
    "n": "Leverage",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Exploit a rule: cause a huge effect from a tiny cause (topple a building by removing the right stone), or turn a creature's own action against it (Magic save, or its next power targets itself). The GM sets the limits."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "In your first round in form, your two arts cost no SP. When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Constitution modifiers each increase by 1."
   },
   {
    "n": "Demigod Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +2 AC and +10 ft speed."
   },
   {
    "n": "Prophecy",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "See the most likely way the next minute will unfold. You and each ally get advantage on their next roll."
   },
   {
    "n": "Plan Prophecy",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "Instant",
    "t": "See the most likely outcome of a plan you describe."
   },
   {
    "n": "Astral Art: Worm Killer",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A burst in a 30-ft radius deals 8d8 force damage (Constitution save for half). Creatures made of Worms (of Spirit, Time or Star) make the save with disadvantage and take double damage."
   },
   {
    "n": "Sequence Sight",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "At a glance you know whether a creature is a Beyonder and what its Sequence is.",
    "f": 6,
    "fn": "Analysis"
   },
   {
    "n": "Art: Golden Armor",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Wrap yourself in golden armor as strong as a Guardian's: +5 AC."
   },
   {
    "n": "Art: Self-Seal",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "Instant",
    "t": "Seal yourself to hold back loss of control: regain 3d10 Sanity."
   },
   {
    "n": "Imitation",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "Permanent (learned)",
    "t": "Your copies now work at 80% strength.",
    "f": 6
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Become towering illusory bookshelves with shadows that open like eyes. Creatures within 30 ft that look at you make a Mind save or lose 1d10 Sanity, and you can cast two arts per turn. When the form ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Mystic Arts",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You know 6 mystic arts (choose from the arts below or invent them with the GM), and learn 1 more for each week you spend in study. Casting an art takes an Action and 4 SP. If you prepare it as a 10-minute ritual instead, its effect doubles."
   },
   {
    "n": "Art: Dark Impulse Curse",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Drag out a creature's darkest urges (Mind save). On a failure it takes 6d6 psychic damage and must attack one of its allies on its next turn."
   },
   {
    "n": "Art: Mirror Curse",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Curse a creature through its reflection, which you must see. Every hit against it deals an extra 2d6 damage."
   },
   {
    "n": "Art: Freezing Ray",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A precise ray of cold hits a creature within 120 ft for 6d6 cold damage, and its speed drops to 0 until its next turn (Constitution save for half and no slow)."
   },
   {
    "n": "Art: Elemental Fusion",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Rearrange matter into a burst of fire or acid in a 15-ft radius: 6d6 damage (Dexterity save for half)."
   },
   {
    "n": "Art: Steady Mind",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A Beyonder you touch regains 2d10 Sanity, delaying loss of control."
   },
   {
    "n": "Art: Body Strengthening",
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Gain +2 Strength and +2 Constitution."
   },
   {
    "n": "Specialty",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Choose when you advance. Specialist: arts based on one pathway you pick deal one extra damage die. Generalist: +1 to your Beyonder DC."
   },
   {
    "n": "Imitation",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "Permanent (learned)",
    "t": "Your copies now work at 60% strength (round damage dice up).",
    "f": 6
   },
   {
    "n": "New Arts from Copies",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Permanent",
    "t": "Turn a copied power into a new mystic art, or try to craft a mystical item (DC 18 Mind check).",
    "f": 6,
    "fn": "Imitation"
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Analysis",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Study a power you've seen a creature use. Make a Mind check: DC 10 + 2 × (10 − the power's Sequence), with advantage if you know its pathway. On a success, learn how it works and one weakness; your next save against it has advantage. If you fail by 5 or more, you lose 1d6 Sanity."
   },
   {
    "n": "Imitation",
    "a": "Action",
    "sp": 3,
    "d": "Permanent (learned)",
    "t": "Copy a power you've analyzed. Your copy works at about 20–50% strength (the GM decides; usually no more than half the damage dice). You can know any number of copied powers. Passive powers need anatomical study first, and authorities can't be copied."
   },
   {
    "n": "Jack of All Trades",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You learn any ordinary skill ten times faster than normal."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Master Deduction",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Deduce one hidden fact from what you've seen with a Mind check against a DC the GM sets."
   },
   {
    "n": "Effortless Rituals",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your rituals no longer cost SP.",
    "f": 9,
    "fn": "Ritual Magic"
   },
   {
    "n": "Weapon Training",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain proficiency with all simple and martial weapons. Your body stays weaker than true fighting pathways."
   },
   {
    "n": "Reconstruction",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "Instant",
    "t": "Replay what happened in a 30-ft area during the last 24 hours as a vague vision."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Ratiocination",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on checks to notice clues and solve puzzles. Once per scene, you can ask the GM one question about a clue you've found."
   },
   {
    "n": "Ritual Expert",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your rituals take 1 minute instead of 10, and you add your proficiency bonus to their checks.",
    "f": 9,
    "fn": "Ritual Magic"
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Sharp Mind",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on Mind checks to remember or learn information. You also crave knowledge."
   },
   {
    "n": "Speed Reading",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "After an hour with a book or document, you remember it perfectly and gain proficiency in one related knowledge check for the next day."
   },
   {
    "n": "Ritual Magic",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Varies",
    "t": "Perform a basic ritual: protection, cleansing, a simple divination, or calling a weak spirit to answer one question."
   }
  ]
 },
 "hangedman": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Sin-Bearing",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Take an attack, damage or death meant for another creature."
   },
   {
    "n": "Shield of the Faithful",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your believers can't be found guilty by judgment-type powers."
   },
   {
    "n": "Sacrifice",
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "u": "Once ever",
    "t": "Sacrifice yourself to guarantee that one hope comes true."
   },
   {
    "n": "Devouring Darkness",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Spread a darkness over 1 mile or more, anywhere in the world. Unprotected creatures inside become corrupted monsters, and you can create monsters that keep reviving."
   },
   {
    "n": "Lord of Shadows",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You rule the Shadow World, your Divine Kingdom. Your shadows hide you from every sense below Sequence 0."
   },
   {
    "n": "Seed of Depravity",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Plant corruption that can't be purified in a creature's spirit (no save below Sequence 1)."
   },
   {
    "n": "Word of Splitting",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Speak a profane word that splits listeners' bodies open: 20d12 necrotic damage (Constitution save for half)."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Shadow Ruler",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're immune to shadow-based powers and resist radiant damage."
   },
   {
    "n": "Seize Shadow Spell",
    "a": "Reaction",
    "sp": 15,
    "d": "Instant",
    "t": "Take control of a shadow-based power someone else uses within sight."
   },
   {
    "n": "Degeneration",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Make a creature, Sealed Artifact, projection or power rot and turn against its owner (Magic save)."
   },
   {
    "n": "Voice of Depravity",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Your voice fills a 1-mile radius. Demigods make a Mind save or take 15d10 necrotic damage and lose 4d10 Sanity. Incomplete Mythical Creature Forms in range go wild."
   },
   {
    "n": "Depraved Dependents",
    "a": "Ritual (1 hour)",
    "sp": 15,
    "d": "Permanent",
    "t": "Turn up to 22 released souls into utterly loyal followers with all their original powers."
   },
   {
    "n": "Black Ocean",
    "a": "Reaction",
    "sp": 15,
    "d": "Instant",
    "t": "Raise a black ocean that swallows one attack or power, even a Silver Rapier or Flaring Sun."
   },
   {
    "n": "Coat in Corruption",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Corruption covers enemies in a 300-ft area: 15d10 necrotic damage (Constitution save for half)."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Profane Language",
    "a": "Reaction",
    "sp": 10,
    "d": "1 minute",
    "t": "Twist what a creature just said (even in sign language) into an effect (Magic save). Choose one: imprison it (paralyzed), split off one of its personas or powers, or corrupt it (4d10 Sanity loss)."
   },
   {
    "n": "Named Power",
    "a": "Passive",
    "sp": 0,
    "d": "Until combat ends",
    "t": "After you reveal who you are, each time someone names or refers to you during the fight, gain +1 to attacks and to your Beyonder DC (max +5)."
   },
   {
    "n": "Spiritual Cull",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Drag a creature's soul down into its own depravity (Mind save; creatures with depraved thoughts automatically fail). It's restrained and loses 2d10 Sanity each round."
   },
   {
    "n": "Profane Curse",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Spread corruption through a 300-ft area: 12d10 necrotic damage (Constitution save for half). The corruption spreads to anyone who touches an affected creature."
   },
   {
    "n": "Grazing",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Hold 18 souls, and keep 3 souls active at once.",
    "f": 5
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete mass of black shadow and writhing flesh (no Sanity cost). Regain 4d10 HP at the start of each turn, and your attacks deal an extra 4d10 necrotic damage.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Shadow Substitute",
    "a": "Reaction",
    "sp": 8,
    "d": "Instant",
    "t": "Your shadow takes all the damage from one attack instead of you. The shadow can absorb a total of a quarter of your maximum HP before it breaks, and it recovers after a long rest."
   },
   {
    "n": "Trinity",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Sprout two shadowed heads, one young and one old. You get 2 extra Bonus Actions each turn for using grazed souls."
   },
   {
    "n": "Trinity Recovery",
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "u": "1/long rest",
    "t": "When you drop to half your HP or lower, regain HP up to half your maximum."
   },
   {
    "n": "Flesh and Blood Immortality",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "As long as one of your cells survives near flesh to absorb and your spirit is intact, you can't die: you rebuild your body in 1 hour."
   },
   {
    "n": "Grazing",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Hold 13 souls and release 3 at once, one from each head.",
    "f": 5
   },
   {
    "n": "Cull of Spiritual Flesh",
    "up": true,
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Your greatsword deals an extra 2d8 necrotic damage.",
    "f": 4
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Constitution modifiers each increase by 1."
   },
   {
    "n": "Cull of Spiritual Flesh",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Summon a black greatsword born of depravity. Hits deal 2d12 slashing + 4d8 necrotic damage. Against creatures with depraved thoughts (most villains) it ignores armor and resistance. It also destroys spirits and cuts through physical barriers."
   },
   {
    "n": "Black Armor",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Grow to Large size in cold black armor with red eyes: +4 AC and +4 Strength."
   },
   {
    "n": "Shatter Armor",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "While wearing Black Armor, shatter it to take no damage from one attack. The armor ends."
   },
   {
    "n": "Shadow of Depravation",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Peel your depraved thoughts off into a shadow creature (AC 15, 60 HP, 3d8 necrotic touch). It can purge a foreign mind from yours, explode in corroding darkness (8d8 necrotic in 20 ft), or wrap around you as armor (+3 AC)."
   },
   {
    "n": "Shadow Binding",
    "a": "Action",
    "sp": 6,
    "d": "Until it escapes",
    "t": "A creature's own shadow rises to bind it: restrained, with a Strength save at the end of each turn. Cutting its shadow deals 4d8 psychic damage to it."
   },
   {
    "n": "Flesh Carpet",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Spread yourself into a carpet of flesh 60 ft across. Enemies on it can't move toward each other and take 4d8 acid damage each turn.",
    "f": 6,
    "fn": "Flesh Fusion"
   },
   {
    "n": "Grazing",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Hold 9 souls, use 4 powers from an active soul, and release any of them with all its powers.",
    "f": 5
   },
   {
    "n": "Black Cage",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Until broken",
    "t": "Flood a 60-ft area with black liquid that hardens into a cage (walls AC 18, 100 HP). Creatures inside are trapped.",
    "f": 5,
    "fn": "Deep Shadows"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage, and creatures that see you make a Mind save or lose 1d10 Sanity. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Grazing",
    "a": "Action",
    "sp": 4,
    "d": "Permanent",
    "t": "Devour the soul of a creature at 0 HP, or a spirit, and store it. You can hold up to 7 souls."
   },
   {
    "n": "Use Grazed Soul",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Until switched",
    "t": "Activate one stored soul and use up to 3 of its powers while keeping your own. Each Saint-level soul costs 1d10 Sanity when you graze it. Its passive powers only work while it's active."
   },
   {
    "n": "Release Soul",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Release one demigod-level grazed soul into the real world to fight for you."
   },
   {
    "n": "Total Devouring",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Devour a creature at 0 HP completely, flesh, blood and soul, leaving no trace."
   },
   {
    "n": "Deep Shadows",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Command a deep shadow within 120 ft that belongs to no one. Choose one: bind a creature (Strength save or restrained), crush an object, or corrode (6d6 necrotic damage, Constitution save for half)."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Flesh and Blood Magic",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You regain 1d6 HP at the start of each turn while above 0 HP, regrow lost limbs in a minute, and critical hits count as normal hits against you. You must eat flesh once a day, or you lose this power and 1d6 Sanity."
   },
   {
    "n": "Flesh Cloak",
    "a": "Bonus Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Wrap yourself in sticky flesh. You resist bludgeoning, piercing and slashing damage and have advantage on saves against spells."
   },
   {
    "n": "Flesh Fusion",
    "a": "Action",
    "sp": 3,
    "d": "10 minutes",
    "t": "Melt into a mass of flesh and slip through the ground, or into the stomach of a helpless or grappled creature to secretly watch it (it dies when you leave). You can also absorb a small creature."
   },
   {
    "n": "Flesh Bomb",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Tear off flesh and throw it up to 60 ft. It bursts in a 15-ft radius: 8d6 acid damage (Dexterity save for half)."
   },
   {
    "n": "Planted Bomb",
    "a": "Action",
    "sp": 3,
    "d": "Until detonated",
    "t": "Plant a flesh bomb inside a creature you touch. Detonate it later as a Bonus Action for 6d6 acid damage."
   },
   {
    "n": "Flesh Bullets",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Fire flesh bullets from your body: a Beyonder Attack against a creature within 60 ft for 4d8 piercing damage."
   },
   {
    "n": "Flesh Puppet",
    "a": "Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Build a puppet of flesh (AC 14, 30 HP, slam 2d6, immune to psychic damage). It can explode for 4d6 acid damage in a 10-ft radius."
   },
   {
    "n": "Engulf",
    "a": "Action",
    "sp": 3,
    "d": "Until it escapes",
    "t": "Engulf a creature you're grappling. It takes 4d6 acid damage at the start of each of its turns."
   },
   {
    "n": "Body Shaping",
    "a": "Action",
    "sp": 0,
    "d": "Until changed",
    "t": "Change your build, skin, features and sex (a Social check against observers to pass as a specific person), grow an extra arm (one extra attack per turn), or form bone weapons (1d10 piercing)."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Shadow Lurking",
    "a": "Action",
    "sp": 2,
    "d": "10 minutes",
    "t": "Melt into a shadow at least your size. You're invisible and can move through connected shadows. A creature you follow may feel watched (Mind check against your Beyonder DC to notice something)."
   },
   {
    "n": "Summon Shadows",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Call 1d4 shadow creatures to fight for you (each AC 12, 10 HP, touch attack for 1d8 cold). Roll a d20: on a 1, something worse answers instead (GM's choice)."
   },
   {
    "n": "Shadow Grab",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "While lurking, seize the shadow of a creature within 30 ft. It makes a Strength save or is restrained."
   },
   {
    "n": "Shadow Chrysalis",
    "a": "Action",
    "sp": 2,
    "d": "Until escaped",
    "t": "Wrap a creature within 30 ft in a cocoon of shadow (Strength save). On a failure it's restrained until it escapes with a Strength check against your Beyonder DC."
   },
   {
    "n": "Shadow Shaping",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Shape a shadow into a weapon (1d10 cold damage) or an animal. A creature it damages makes a Mind save or has disadvantage on its next save against corruption or charm."
   },
   {
    "n": "Shadow Curse",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "1 day",
    "t": "Curse a creature using its blood, hair or a piece of its shadow (Magic save). On a failure it takes 3d6 necrotic damage and has disadvantage on one roll every hour."
   },
   {
    "n": "Listen",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can finally switch the whispers off. While they're off, you don't make Sanity saves from Listen.",
    "f": 8
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Listen",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear the whispers of secret entities. Once per session the GM tells you one true but twisted secret. After each long rest, make a DC 10 Mind save or lose 1d4 Sanity (the DC rises near the source of the whispers)."
   },
   {
    "n": "Quiet Madness",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't be frightened. But if you go a month without advancing, you lose 1d6 Sanity (2d6 after five years)."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "High Spirituality",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense hidden horrors and powerful Beyonders who haven't hidden their aura within 60 ft, and spirits can't surprise you. The GM may sometimes tell you that something unseen is watching you."
   },
   {
    "n": "Divination",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Instant",
    "t": "Ask one question with a DC 14 Magic check. Your answers tend to be vaguer than a Seer's."
   },
   {
    "n": "Ritual Magic",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Varies",
    "t": "Perform a basic ritual or sacrifice you know."
   },
   {
    "n": "Forbidden Knowledge",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on knowledge checks about rituals, sacrifices and secret entities. That knowledge warps you: your maximum Sanity is 5 lower."
   }
  ]
 },
 "darkness": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Total Concealment",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Hide or reveal anything. Divination about you always fails, and you can silence anyone who knows your secrets."
   },
   {
    "n": "Concealed Worlds",
    "a": "Action",
    "sp": 0,
    "d": "Until released",
    "t": "Drag creatures into a hidden world cut off from fate."
   },
   {
    "n": "Dissolve into Darkness",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "A creature dissolves into darkness: 20d12 necrotic damage (Constitution save for half)."
   },
   {
    "n": "Eternal Sleep",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Bring a sleep strong enough to pull even a Half Great Old One into a dream (Mind save)."
   },
   {
    "n": "Darkness Eternal",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "In darkness you can't die and you revive through it. You're immune to corruption and mental attacks."
   },
   {
    "n": "Lord of Spirits",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You command all spirits, especially natural ones."
   },
   {
    "n": "Catastrophe and Horror",
    "a": "Action",
    "sp": 0,
    "d": "1 round",
    "t": "Bring catastrophe through misfortune. Creatures that perceive you make a Mind save or are frightened and can't act."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Knight's Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +4 AC and +20 ft speed."
   },
   {
    "n": "Misfortune Curse",
    "a": "Action",
    "sp": 15,
    "d": "1 day",
    "t": "A creature makes a Magic save or has disadvantage on all rolls. This works even on luck-based Beyonders of your Sequence."
   },
   {
    "n": "National Misfortune",
    "a": "Ritual (1 day)",
    "sp": 15,
    "d": "One season",
    "t": "Curse a whole nation with declining fortune, natural disasters and bad luck for every citizen."
   },
   {
    "n": "Servant of Darkness",
    "a": "Passive",
    "sp": 0,
    "d": "At night",
    "t": "At night, when you die you return a minute later from the nearest darkness. Each return lowers your maximum Sanity by 5. You resist necrotic damage."
   },
   {
    "n": "Commander of Spirits",
    "up": true,
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Put natural and undead spirits in a 1-mile area to sleep (no save below Sequence 4), or take command of them.",
    "f": 5,
    "fn": "Release Spirit"
   },
   {
    "n": "Sword of Darkness",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Your Tide of Darkness now also brings despair (Mind save or incapacitated for 1 minute) and destruction (+5d10 necrotic damage).",
    "f": 3,
    "fn": "Tide of Darkness"
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Dexterity modifiers each increase by 1."
   },
   {
    "n": "Concealment",
    "a": "Action",
    "sp": 10,
    "d": "1 hour or until you end it",
    "t": "Erase a creature within 10 miles from the world (Magic save if unwilling). It can't be sensed, it can barely affect the world, and the world can barely affect it."
   },
   {
    "n": "Unspeakable Secret",
    "a": "Action",
    "sp": 10,
    "d": "Permanent",
    "t": "Hide a secret so that no one can say it aloud, even if they work it out."
   },
   {
    "n": "Veiled Area",
    "a": "Action",
    "sp": 10,
    "d": "1 day",
    "t": "Enclose a 1-mile area so nothing inside can be seen or divined, even by Sequence 1 Angels."
   },
   {
    "n": "Reveal",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "End the concealment on a creature or area."
   },
   {
    "n": "Extract Characteristics",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Conceal and then reveal a creature in quick succession (Magic save) to pull its Beyonder Characteristics out cleanly."
   },
   {
    "n": "Concealed World",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Create a hidden area up to 1 mile across. Fighting inside doesn't harm the real world, you can seal a creature inside, and your side gets a surprise round. You sense Angels gathering near your protected zones."
   },
   {
    "n": "Hidden History",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You know when someone summons a Historical Projection of you, and you can hide from it or take control of it."
   },
   {
    "n": "Deep Peace",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures within 30 ft of you can't shout or raise an alarm unless they succeed on a Mind save with disadvantage.",
    "f": 8,
    "fn": "Tranquilize"
   },
   {
    "n": "Nightmare World",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "10 minutes",
    "t": "Your Nightmare World now covers a large city (10 miles).",
    "f": 3
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete eight-legged demon wolf with six hands (no Sanity cost). You make 6 attacks per turn (2d10 slashing + 2d10 necrotic each) and have 80 ft speed.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Bone Sword",
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Summon a bone sword carved with patterns of darkness. Melee hits deal 2d10 slashing + 6d8 necrotic damage."
   },
   {
    "n": "Tide of Darkness",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Swing the Bone Sword to release a 60-ft line of darkness: 10d8 necrotic damage with no attack roll or save, unless a creature countered it before your turn. Objects it touches melt."
   },
   {
    "n": "Nightmare World",
    "a": "Action",
    "sp": 8,
    "d": "10 minutes",
    "t": "Pull everyone in a 1-mile area into your dream world. You move freely there, and their souls are shielded from corruption and madness."
   },
   {
    "n": "Horror Aura",
    "a": "Passive",
    "sp": 8,
    "d": "Always (8 SP per hour to suppress)",
    "t": "Creatures that look at you or are targeted by you make a Mind save or are frightened and lose 1d10 Sanity; weak creatures (Sequence 7 or lower) may die of fright. You can hold the aura back only by spending 8 SP per hour."
   },
   {
    "n": "City Lullaby",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "Your poem puts everyone in a 1-mile area to sleep (Mind save) and dims the daylight.",
    "f": 8,
    "fn": "Lullaby"
   },
   {
    "n": "Intangible Spirit",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A huge spirit wraps around you and carries you and up to 3 allies into the Mirror World.",
    "f": 5,
    "fn": "Release Spirit"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Constitution modifiers each increase by 1."
   },
   {
    "n": "Bloodline Power",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "The divine bloodline used in your ritual grants one power for dealing with spirits, chosen with the GM. Example: spirits you command deal an extra 2d8 damage, or you can't be possessed."
   },
   {
    "n": "Night Domain",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Darkness pours out 60 ft around you. Enemies inside take 4d8 necrotic damage each turn and have disadvantage on attacks and saves. You and your spirits gain +2 to attacks and AC, and negative effects on you end when it forms. It can swallow half the damage of a lightning storm."
   },
   {
    "n": "Hair Entanglement",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Countless cold hairs bind up to 3 creatures within 120 ft (Strength save or restrained). A restrained creature makes a Mind save each turn or falls asleep."
   },
   {
    "n": "Hide Connections",
    "a": "Action",
    "sp": 6,
    "d": "1 day",
    "t": "Hide a creature's mystical links in darkness. It can't be divined or tracked."
   },
   {
    "n": "Dark Mist",
    "a": "Action",
    "sp": 6,
    "d": "10 minutes",
    "t": "Wrap a creature in a dreamy dark mist. It's invisible."
   },
   {
    "n": "Misfortune",
    "a": "Action",
    "sp": 6,
    "d": "Its next 3 rolls",
    "t": "A creature within 300 ft makes a Magic save or has disadvantage on its next 3 rolls."
   },
   {
    "n": "Luck Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You know when someone has tampered with your luck."
   },
   {
    "n": "Spirit Teeth",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Hold one spirit per tooth (32). You have advantage on attacks and saves against spirit creatures.",
    "f": 5
   },
   {
    "n": "Snuffed Light",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Snuff out a light and fill a 60-ft area with darkness and peaceful chanting. Creatures make a Mind save or fall asleep, and spirits and undead won't attack.",
    "f": 8,
    "fn": "Lullaby"
   },
   {
    "n": "Nocturnality",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "In any darkness, you regain 2d8 HP each turn and gain +2 to all rolls. In bright midday sun you take −2 to all rolls, unless you're inside your Night Domain.",
    "f": 9
   },
   {
    "n": "Dream Invasion",
    "up": true,
    "a": "Action",
    "sp": 2,
    "d": "Until you leave",
    "t": "Reach 3,000 ft and pull several creatures into one shared dream. Even Soul Assurers don't notice.",
    "f": 7
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage, and creatures that see you make a Mind save or are frightened and lose 1d10 Sanity. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Spirit Teeth",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Seal spirits you've defeated inside your teeth. You can hold up to 5, and only one of them can be at your own Sequence (none higher)."
   },
   {
    "n": "Release Spirit",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Tap a tooth to release a sealed spirit. It acts on your turn. You can direct 2 spirits at once."
   },
   {
    "n": "Spirit: Terror Banshee",
    "a": "Bonus Action",
    "sp": 4,
    "d": "Instant",
    "t": "A rotting, eagle-winged spirit screams in a 60-ft radius: 6d6 psychic damage, and creatures are frightened (Mind save for half and not frightened)."
   },
   {
    "n": "Spirit: Mud Spirit",
    "a": "Bonus Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "Sink into the ground and travel through soil at 300 ft per turn."
   },
   {
    "n": "Spirit: Shapeshifter",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Release a decoy that looks like you. The next attack aimed at you hits it instead, and it fades."
   },
   {
    "n": "Spirit: Severed Hands",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Ghostly hands exert force anywhere within 120 ft with Strength 20, enough to hold a door shut or pin a creature."
   },
   {
    "n": "Spirit: Flying Wraith",
    "a": "Bonus Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "A spirit carries you through the air at 60 ft per turn."
   },
   {
    "n": "Dream Invasion",
    "up": true,
    "a": "Action",
    "sp": 2,
    "d": "Until you leave",
    "t": "Your slow Dream Invasion now reaches 600 ft.",
    "f": 7
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Spirit Sight",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see spirits without using Spirit Vision, and your rituals take half the usual time.",
    "f": 9,
    "fn": "Spirit Vision"
   },
   {
    "n": "Requiem",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Put a creature's spirit to sleep within 60 ft (Mind save; spirits and undead have disadvantage). On a failure it moves at half speed and can't take reactions; if it fails by 5 or more, it's paralyzed instead."
   },
   {
    "n": "Soothing Requiem",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Ease an ally's emotional wounds: it regains 2d10 Sanity."
   },
   {
    "n": "Agitate",
    "a": "Action",
    "sp": 3,
    "d": "Its next turn",
    "t": "Inflame a creature's urge to destroy (Mind save). On a failure, it must attack something on its next turn, and you learn one hidden mental problem it has."
   },
   {
    "n": "Dream Invasion",
    "up": true,
    "a": "Action",
    "sp": 2,
    "d": "Until you leave",
    "t": "You can now slowly pull in creatures up to 500 ft away.",
    "f": 7
   },
   {
    "n": "Sung Poems",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Sung Midnight Poems reach 30 ft farther. You only need 2 hours of rest a day.",
    "f": 8,
    "fn": "Midnight Poems"
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Silent Poems",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can recite Midnight Poems by vibrating the air with spirituality, so they work even while you're gagged or silenced."
   },
   {
    "n": "Nightmare State",
    "a": "Passive",
    "sp": 0,
    "d": "While asleep",
    "t": "When you sleep, your soul roams a 1-mile area and sees nearby dreams as glowing ovals. You're unaware of your body while roaming."
   },
   {
    "n": "Dream Entry",
    "a": "Action",
    "sp": 2,
    "d": "Until you leave",
    "t": "While roaming, enter a dream you can see."
   },
   {
    "n": "Dream Interrogation",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Inside a dream, make the dreamer answer one question truthfully (Mind save, made with disadvantage)."
   },
   {
    "n": "Dream Urge",
    "a": "Action",
    "sp": 2,
    "d": "1 day",
    "t": "Inside a dream, plant an urge the dreamer will feel when it wakes (Mind save)."
   },
   {
    "n": "Dream Terror",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Inside a dream, terrify the dreamer: 3d6 psychic damage and 1d6 Sanity loss (a Mind save prevents both)."
   },
   {
    "n": "Dream Invasion",
    "a": "Action",
    "sp": 2,
    "d": "Until you leave",
    "t": "Pull a creature within 30 ft into a dream (Mind save; it falls unconscious). Taking a full minute instead, you can pull in up to 10 creatures within 300 ft. You go into the dream too, and your body is helpless."
   },
   {
    "n": "Nightmare Limbs",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Grow tentacle-like limbs from your back. You get two extra attacks each turn with 10-ft reach (1d8 bludgeoning each). The limbs are your flesh, so damage to them damages you."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Dexterity modifiers each increase by 1."
   },
   {
    "n": "Midnight Poems",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You cast the poems below by reciting verses about the night. A creature covering its ears has advantage on the save, but each time you repeat a poem on the same creature, it loses that advantage."
   },
   {
    "n": "Tranquilize",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Calm a creature within 30 ft: it stops being charmed, frightened or enraged and regains 1d6 Sanity. A Beyonder who has lost control reacts violently instead, revealing itself."
   },
   {
    "n": "Lullaby",
    "a": "Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Up to 4 creatures within 30 ft make a Mind save or fall asleep; they wake if they take damage. Those who succeed can't take reactions until your next turn."
   },
   {
    "n": "Pacify",
    "a": "Action",
    "sp": 1,
    "d": "Until the end of its next turn",
    "t": "Drain a creature's will (Mind save). On a failure, it's incapacitated, limp and unresponsive."
   },
   {
    "n": "Fear",
    "a": "Action",
    "sp": 1,
    "d": "Until the end of its next turn",
    "t": "Fill a creature within 30 ft with horror (Mind save). On a failure, it's frightened of you."
   },
   {
    "n": "Night Watch Training",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain proficiency with firearms and Athletics, and you climb at full speed."
   },
   {
    "n": "Nocturnality",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "At night or in darkness, you also deal +1 damage on melee hits.",
    "f": 9
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Spirit Vision",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "See spirits and auras within 30 ft. Unlike a Seer's, it can't read health or injuries."
   },
   {
    "n": "High Spirituality",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on checks to sense spiritual things."
   },
   {
    "n": "Divination",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Instant",
    "t": "Ask one question with a DC 15 Magic check. Your divination is weaker than a Seer's."
   },
   {
    "n": "Ritual Magic",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Varies",
    "t": "Perform a basic ritual you know."
   },
   {
    "n": "Nocturnality",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have darkvision out to 120 ft (it works even in magical darkness) and need only 4 hours of rest a day. At night or in darkness, you gain +1 to attack rolls and Mind saves and can't be surprised."
   }
  ]
 },
 "death": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Magic modifiers each increase by 1."
   },
   {
    "n": "Conceptual Death",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Kill a concept: a creature's life, memories, connections or characteristics, or a Fool's link to history. Killing a substitute or Marionette kills the real body."
   },
   {
    "n": "Pallor",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Freeze a creature's mind, will and powers into deathly stillness (no save below Sequence 0). Sun purification counters it."
   },
   {
    "n": "Endpoint",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You are the final destination of all life and rule the Underworld and the Styx."
   },
   {
    "n": "Master of the Undead",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You command any undead or Death-pathway being anywhere, through barriers and seals."
   },
   {
    "n": "Enslave the Living",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Enslave any creature with a soul (Mind save)."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Pale World",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Drain all color from a 1-mile area. Beyonder powers inside deal half damage (color-based powers fail completely), objects and effects wither, and enemies take 6d10 necrotic damage each turn."
   },
   {
    "n": "Soul Pull",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Pull a creature's spirit out of its body (Magic save). On a failure it dies; on a success it takes 15d10 necrotic damage and is confused for 1 minute."
   },
   {
    "n": "Sovereign of Spirits",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures with souls within 60 ft have disadvantage on saves against your powers."
   },
   {
    "n": "Slow Enslavement",
    "a": "Ritual (1 week)",
    "sp": 15,
    "d": "Permanent",
    "t": "A living creature slowly dies in mind and body and becomes your undead servant."
   },
   {
    "n": "Death Decree",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Look at or point to a creature within 100 miles: it dies. True Gods take 15d10 necrotic damage instead. The only defenses are not being seen or pointed at, or a protection the GM allows."
   },
   {
    "n": "Feathered Seal",
    "a": "Action",
    "sp": 15,
    "d": "Until released",
    "t": "A feathered serpent symbol flies at a creature with no attack roll (Magic save). On a failure it's sealed: petrified and powerless."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Absolute Death",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Strip life from a 300-ft area: 12d10 necrotic damage (Constitution save for half). Creatures killed can't be resurrected or saved by substitutes (History-based resurrection still works)."
   },
   {
    "n": "Nation of the Dead",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "A pale domain of death spreads 10 miles. Creatures with 30 HP or fewer die and rise as your undead; others take 4d10 necrotic damage each hour (godlike beings 2d10)."
   },
   {
    "n": "Death Consul",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "When you die, you keep acting at 0 HP until destroyed by special means. For each day you stay dead, you lose 1d10 Sanity."
   },
   {
    "n": "Styx Relic",
    "a": "Ritual (1 hour)",
    "sp": 10,
    "d": "Until used",
    "t": "Draw a relic from the source of the Styx, such as spring water that heals a soul (regain 4d10 Sanity), brings sleep, true death or a true dream."
   },
   {
    "n": "Enslavement",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Command a Death-pathway creature below Sequence 2 (Mind save with disadvantage)."
   },
   {
    "n": "Bane of the Undead",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your damage against undead is doubled."
   },
   {
    "n": "Underworld Host",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Summon up to 5 Sequence 4 undead straight from the Underworld.",
    "f": 4,
    "fn": "Styx Servant"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete Feathered Serpent (no Sanity cost). Creatures that see it make a Constitution save or take 6d10 necrotic damage, rising as zombies if it kills them.",
    "f": 4
   },
   {
    "n": "Pale Fire Breath",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "In Feathered Serpent form, breathe pale fire in a 120-ft cone: 12d10 necrotic + fire damage (Dexterity save for half)."
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "The Dead Can't Die",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're immune to all damage except radiant, force and purifying powers (such as Sun or Tyrant powers)."
   },
   {
    "n": "Death Gaze",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "A creature that meets your eyes within 300 ft makes a Constitution save. On a failure it drops to 0 HP if it has 100 HP or fewer; otherwise it takes 10d8 necrotic damage. Godlike beings take half. Creatures you look at without meeting your eyes take 2d8 necrotic damage each turn."
   },
   {
    "n": "River Styx",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Near the Styx you can float on it and draw on its power: your necrotic damage gains an extra 2d8."
   },
   {
    "n": "Ferry",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Ferry up to 10 creatures across into the Underworld or back."
   },
   {
    "n": "Left Hand of Death",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Touch a creature: 10d8 necrotic damage, and it can't regain HP for a day (Constitution save for half damage; it still can't heal)."
   },
   {
    "n": "Right Hand of Life",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Touch a creature: it regains 10d8 HP, or a creature that died less than a minute ago returns at 1 HP."
   },
   {
    "n": "Undying",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You won't die of old age, and entering the Underworld doesn't kill you.",
    "f": 4
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Undying",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Bludgeoning, piercing and slashing damage can't take you below 1 HP unless your body is completely destroyed. You resist necrotic damage."
   },
   {
    "n": "Reincarnation",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You don't age. Every 60 years you die and revive, losing all memories; your Sanity resets to full, but your maximum Sanity drops by 5 each time."
   },
   {
    "n": "Underworld Seal",
    "a": "Action",
    "sp": 6,
    "d": "Until retrieved",
    "t": "Seal an object, even a Sealed Artifact, in the Underworld. Its side effects stop while it's stored there."
   },
   {
    "n": "Underworld Path",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "Instant",
    "t": "Travel through the Underworld to any place you know within 100 miles."
   },
   {
    "n": "Underworld Battlefield",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Turn a 300-ft area into the Underworld's battlefield. Each turn, enemies make a Strength save or are pulled 20 ft toward the Door, and they take 4d8 psychic damage from the ravings of the dead.",
    "f": 5,
    "fn": "Door to the Underworld"
   },
   {
    "n": "Styx Servant",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "u": "1/long rest",
    "t": "With luck or the right connections, summon a dangerous undead from the Styx to fight for you (a Sequence 3 ally)."
   },
   {
    "n": "Withering Wind",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A silent cold gust in a 60-ft cone: 8d8 necrotic damage (Constitution save for half). Glass and wood crumble like snow.",
    "f": 6,
    "fn": "Language of the Dead"
   },
   {
    "n": "Enslave Undead",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "An undead creature of a lower Sequence than you obeys you (Mind save).",
    "f": 6,
    "fn": "Language of the Dead"
   },
   {
    "n": "Mass Raise Dead",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Raise up to 10 corpses as your undead.",
    "f": 6,
    "fn": "Raise Dead"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage, and creatures within 30 ft lose 1d10 HP at the start of their turns, which heals you. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Physical Enhancement",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +10 ft speed. Once per turn you can move 30 ft as part of an attack. You sense creatures moving through the Spirit World within 1 mile."
   },
   {
    "n": "Door to the Underworld",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Summon the door within 120 ft. Its target makes a Strength save or is dragged through: it dies if it has 60 HP or fewer, otherwise it takes 6d6 necrotic damage. Creatures within 30 ft of the door move at half speed and make a Strength save or are grabbed (restrained). The door can also swallow poison gas or fog."
   },
   {
    "n": "Internal Underworld",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your body holds an army of up to 20 spirits. Evil spirits have advantage when they try to possess you."
   },
   {
    "n": "Death Envoy",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A spirit stretches out of your brow and rips at a creature's spirit: 6d6 necrotic damage (Constitution save for half)."
   },
   {
    "n": "Spirit Channeling",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can command 2 more spirits at once.",
    "f": 7
   },
   {
    "n": "Spirit: Pale Girl",
    "a": "Passive",
    "sp": 0,
    "d": "While commanded",
    "t": "A pale girl's spirit joins you as a guardian. While she is one of your commanded spirits, you have advantage on saves against nightmares and powers that work through dreams."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Language of the Dead",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Speak a word of the dead at a creature within 60 ft (Magic save): 4d6 psychic damage to its spirit, ignoring armor and physical resistance, and it obeys one command on its next turn. Marionettes automatically fail, since they count as dead."
   },
   {
    "n": "Raise Dead",
    "a": "Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Raise up to 3 corpses within 30 ft as mindless skeletons or zombies that obey you."
   },
   {
    "n": "Command the Masterless",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can take control of masterless undead of your Sequence or lower within 300 ft, up to 10 × your proficiency bonus.",
    "f": 7,
    "fn": "Spirit Channeling"
   },
   {
    "n": "Prepared Spirits",
    "a": "Ritual (10 min)",
    "sp": 3,
    "d": "1 day",
    "t": "Prepare spirits to fight. When summoned, they arrive with 10 temporary HP."
   },
   {
    "n": "Soul Swap",
    "a": "Reaction",
    "sp": 3,
    "d": "1 round",
    "t": "Swap your spirit into an undead servant. Attacks on your soul hit it instead."
   },
   {
    "n": "Servant: Shadow-Swallowing Python",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "A spirit python that devours enemy shadows and shadow creatures (4d6 damage to them each turn)."
   },
   {
    "n": "Servant: Death Knight",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "An armored undead knight that fights at your level beside you."
   },
   {
    "n": "Servant: Living Shadow",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "A shadow that slowly possesses a creature. It must fail a Mind save on 3 rounds in a row; then you control it."
   },
   {
    "n": "Servant: Goddess of the Lake",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "A beautiful, horrifying spirit. Creatures within 30 ft of it make a Mind save or are frightened."
   },
   {
    "n": "Undead Help",
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 hour",
    "t": "Your undead carry you (even while you're unconscious), fly you through the air, hold a creature, or carry messages between cities."
   },
   {
    "n": "Spirit World Knowledge",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on checks about the Spirit World."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Spirit Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense hidden spirits within 60 ft, even with your eyes closed. Friendly spirits warn you of danger, so you can't be surprised."
   },
   {
    "n": "Spirit Channeling",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You use spirits for the effects below. Each costs 2 SP plus any listed materials. You can command 2 spirits at once, plus 1 more for each Sequence you advance."
   },
   {
    "n": "Spirit: Illusory Eye",
    "a": "Action",
    "sp": 2,
    "d": "10 minutes",
    "t": "An unblinking spirit eye scouts a spot up to 1 mile away. You see what it sees."
   },
   {
    "n": "Spirit: Frost Shadow",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Choose one: freeze a 30-ft area (3d6 cold damage per turn and difficult terrain), wear ice armor (+2 AC), or wield a frost scythe (2d10 cold damage)."
   },
   {
    "n": "Spirit: Earth Spirit",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Costs a few drops of your blood. Stone hands turn the ground to swamp and drag a creature within 60 ft under (Strength save or restrained)."
   },
   {
    "n": "Question the Dead",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "Instant",
    "t": "Call up the spirit of a creature that died within the last day. It answers 3 questions."
   },
   {
    "n": "Channel the Living",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "Instant",
    "t": "Question a helpless or drugged living creature through its spirit (Mind save to resist)."
   },
   {
    "n": "Zombie Disguise",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Disguise yourself as a zombie. You resist necrotic and cold damage, and undead treat you as one of their own."
   },
   {
    "n": "Eye of Death",
    "up": true,
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Against undead, your Eye of Death now gives critical hits on an 18–20.",
    "f": 8
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Lasting Spirit Vision",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Spirit Vision lasts 1 hour."
   },
   {
    "n": "Spirit Communication",
    "a": "Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Talk with spirits within 60 ft."
   },
   {
    "n": "Spirit Grab",
    "a": "Action",
    "sp": 1,
    "d": "Until the end of its next turn",
    "t": "A helpful spirit grabs a creature within 60 ft (Strength save). On a failure, it's restrained."
   },
   {
    "n": "Eye of Death",
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Your eyes turn gray, then colorless, as you find the weak point of an undead creature, a spirit or a Beyonder who has lost control. Your attacks against it are critical hits on a 19 or 20."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Corpse-Hardened Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You resist cold and necrotic damage from corpses and decay, and mindless undead and spirits ignore you unless you attack them. Radiant damage and purification deal 2 extra damage to you."
   },
   {
    "n": "Spirit Vision",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "See spirits, auras and a creature's health within 30 ft."
   },
   {
    "n": "Restless Dead Sight",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You always see evil spirits and wraiths within 30 ft, even without Spirit Vision."
   },
   {
    "n": "Undead Knowledge",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on checks about undead and corpses. An autopsy tells you the cause and time of death automatically."
   }
  ]
 },
 "twilightgiant": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Dexterity modifiers each increase by 1."
   },
   {
    "n": "Twilight",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Choose any area in the world, up to a whole region: everything in it ages and decays, and non-allies take 4d12 necrotic damage each turn. Your powers ignore Sun-pathway protections."
   },
   {
    "n": "Frozen Time",
    "a": "Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Slow time in an area so enemies act only every other round."
   },
   {
    "n": "Frozen Strike",
    "a": "Action",
    "sp": 0,
    "d": "1 minute",
    "t": "A Twilight Sword strike freezes a creature's thoughts (Magic save or stunned)."
   },
   {
    "n": "Age to Dust",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "A creature ages to dust: 20d12 necrotic damage, and no mortal resurrection works. True Gods are weakened instead (disadvantage on attacks for 1 hour)."
   },
   {
    "n": "God of Combat",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Opponents lose their skill: their proficiency bonus counts as 0 against you."
   },
   {
    "n": "Twilight Purification",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can purify any corruption you can see."
   },
   {
    "n": "Strongest Half Great Old One",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 round",
    "u": "Once ever",
    "t": "Through your Proxy over the River of Eternal Darkness, become the strongest Half Great Old One for one round."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Proxy",
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "u": "1/day",
    "t": "Act on behalf of the god you serve: use one of its powers at its level (the GM chooses which)."
   },
   {
    "n": "Proxy Burst",
    "a": "Bonus Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Act as one Sequence higher. Using this more than 3 times in a week costs 2d10 Sanity each time."
   },
   {
    "n": "Half Great Old One",
    "a": "Bonus Action",
    "sp": 15,
    "d": "1 round",
    "u": "Once ever",
    "t": "Harm yourself to become a Half Great Old One for one round. The backlash costs you 7d10 Sanity."
   },
   {
    "n": "Mark of Power",
    "a": "Action",
    "sp": 15,
    "d": "1 day",
    "t": "Lend your power to an ally as a mark: it gains +2 to attack rolls."
   },
   {
    "n": "Layered Cages",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "Concentration",
    "t": "Layer your cages so even Observers and Dimensional Shadows can't cross. Stabbing a cage with your Twilight Sword repairs it. A cage can cover a whole region.",
    "f": 2,
    "fn": "Twilight Cage"
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Twilight Strikes",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Every hit ages the target: it takes an extra 3d10 necrotic damage, and if it dies, most resurrection can't bring it back."
   },
   {
    "n": "Evaporate",
    "a": "Reaction",
    "sp": 10,
    "d": "Instant",
    "u": "1/long rest",
    "t": "When you'd be hit or killed, evaporate into the Spirit World and reform anywhere within 10 miles."
   },
   {
    "n": "Twilight Cage",
    "a": "Action",
    "sp": 10,
    "d": "Concentration",
    "t": "Raise a cage of twilight as big as a city. Powers below Sequence 2 can't pass through it, it locks away corrupting artifacts and rituals, and enemies inside can't leave, blink or teleport."
   },
   {
    "n": "Twilight Sword",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "A great orange-red sword appears right at a target within 10 miles: 12d10 slashing + necrotic damage with no attack roll (Dexterity save for half)."
   },
   {
    "n": "Twilight Storm",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Your Hurricane of Light becomes an orange-red storm over a 300-ft area: 12d10 radiant + 12d10 necrotic damage (Constitution save for half). Objects rust and crumble.",
    "f": 6,
    "fn": "Hurricane of Light"
   },
   {
    "n": "Gigantism",
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Grow to Gargantuan size: +6 Strength and 30-ft reach. Your damage counts as radiant or necrotic, whichever hurts the target more."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete 40-ft Cyclops with gray-blue skin and one vertical eye (no Sanity cost): Gargantuan, +6 Strength, 4 attacks per turn, and resistance to all damage.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Mercury Liquefaction",
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Melt into silvery liquid metal. You resist all damage, your speed doubles, and you can slip through gaps."
   },
   {
    "n": "Mercury Wrap",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "While liquid, wrap around an ally as armor (+4 AC), or around an enemy (Strength save): it's restrained, suffocating, and takes 4d8 bludgeoning damage each turn."
   },
   {
    "n": "Silver Rapier",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Conjure 3 nearly invisible silver beams. Each is a Beyonder Attack against a creature within 1,000 ft, dealing 4d10 force damage. They teleport past barriers, cover and armor, so treat the target's AC as 10."
   },
   {
    "n": "Light Concealment",
    "a": "Bonus Action",
    "sp": 8,
    "d": "Until you attack",
    "t": "Travel through any light source within 1,000 ft, bringing up to 3 creatures, or hide in light and become invisible. An Unshadowed's domain cancels it."
   },
   {
    "n": "Silver Armor",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Protection becomes permanent silver armor (AC 22) with no SP cost, and you're immune to critical hits."
   },
   {
    "n": "Dragon-Hard Armor",
    "a": "Reaction",
    "sp": 8,
    "d": "Instant",
    "u": "3/long rest",
    "t": "Your silver armor takes the full damage of one Angel-level attack, so you take none."
   },
   {
    "n": "Sword of Dawn",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Sword of Dawn never fades and deals 2d6 + 4d8 radiant damage, sharp enough to split a hill.",
    "f": 6
   },
   {
    "n": "Dawn Bow",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Form a great bow of dawn and fire 4 arrows (Beyonder Attack each, 6d8 radiant)."
   },
   {
    "n": "Burning Body",
    "a": "Bonus Action",
    "sp": 8,
    "d": "Until your next Hurricane",
    "t": "Ignite your body in transparent flame. Your next Hurricane of Light deals 10d8 slashing + 10d8 radiant damage."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Your Cyclops grows to 20 ft. Creatures that see it, you included, make a Mind save or must attack the nearest creature. When it ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Dexterity modifiers each increase by 1."
   },
   {
    "n": "Body and Mind",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +20 ft speed, and you can't be surprised."
   },
   {
    "n": "Eye of Demon Hunting",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Dark green symbols fill your eyes as you study a creature. Learn what it is, its weaknesses and condition, and whether it's corrupted, possessed or lying."
   },
   {
    "n": "Hunter's Instinct",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense evil and corruption within 300 ft."
   },
   {
    "n": "Teleport Guard",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "When a teleporting attack targets you, block or dodge it: the attacker must reroll and use the lower result."
   },
   {
    "n": "Hunter's Ointment",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "1 hour",
    "t": "In a special Cogitation state, brew an oil tailored to a foe and coat a weapon. Hits deal an extra 3d8 of a type you choose (lightning, cold, radiant, fire or necrotic), or spirits have disadvantage on saves against you. Two weapons can carry two oils."
   },
   {
    "n": "Mind Concealment",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Divination and prophecy can't detect your actions or intentions, so foresight-based reactions against you fail."
   },
   {
    "n": "Protection",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Concentration, 1 minute",
    "t": "Your wall now surrounds you on all sides and can't be moved. It blocks teleporting attacks, Spirit World travel and curses.",
    "f": 5
   },
   {
    "n": "Dawn Coating",
    "up": true,
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 hour",
    "t": "Coat any weapon in dawn light (+1d8 radiant), or shape dawn light into any simple object.",
    "f": 6,
    "fn": "Sword of Dawn"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Become an incomplete 13-ft bluish-black Cyclops: Huge size, +4 Strength, and your weapon damage dice are doubled. Creatures below Sequence 4 that see you take 4d8 psychic damage. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Strength of Giants",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You resist bludgeoning, piercing and slashing damage from non-magical weapons, rifles included.",
    "f": 6
   },
   {
    "n": "Protection",
    "a": "Action",
    "sp": 4,
    "d": "Concentration, 1 minute",
    "t": "Kneel and plant your sword to raise two invisible walls of dawn, each 30 ft long. Attacks and powers from Sequence 5 or lower can't pass through. You can take hits meant for allies within 30 ft. If you attack while holding it, the walls only stop Sequence 6 or lower."
   },
   {
    "n": "Illusion Immunity",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Illusions can't fool you."
   },
   {
    "n": "Sword of Dawn",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Sword of Dawn and Hurricane of Light now deal full radiant damage to every creature, not just spirits.",
    "f": 6
   },
   {
    "n": "Supernatural Resistance",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on all saves against powers of your Sequence or lower, and taking control of your Spirit Body Threads takes twice as long.",
    "f": 8
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Strength of Giants",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +5 ft speed and count as Large for carrying and pushing. If you move at least 20 ft straight toward a creature before hitting it, the hit deals an extra 2d6 damage."
   },
   {
    "n": "Giant Growth",
    "a": "Bonus Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Grow to Large size. Your weapon attacks deal an extra 1d6 damage and your reach grows by 5 ft."
   },
   {
    "n": "Light of Dawn",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Dawn light fills a 120-ft radius. Illusions and invisibility end, diseases are cured, wraiths and shadows take 4d6 radiant damage each turn, and evil or corruption powers used inside have disadvantage."
   },
   {
    "n": "Dawn Armor",
    "a": "Bonus Action",
    "sp": 3,
    "d": "Until dismissed",
    "t": "Summon weightless silver armor that repairs itself and has no Stealth penalty. When you activate it, you gain +5 AC for the next hour. At the end of each further hour you keep it on, spend 1 hit die to maintain it or gain a level of exhaustion."
   },
   {
    "n": "Sword of Dawn",
    "a": "Bonus Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Condense dawn light into a two-handed sword (2d6 + Strength slashing + 1d8 radiant), or a throwable spear or axe. Wraiths and shadows take double radiant damage."
   },
   {
    "n": "Hurricane of Light",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "u": "1/short rest",
    "t": "Plant and shatter your Sword of Dawn: light shards burst out in a 30-ft radius around you, dealing 4d6 slashing + 4d6 radiant damage (Dexterity save for half; wraiths and evil spirits save with disadvantage). You can't form the sword again for 1 minute."
   },
   {
    "n": "Combat Mastery",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You make three attacks when you take the Attack action, and gain +1 to attack rolls with all weapons.",
    "f": 9
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Extra Attack",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You make two attacks when you take the Attack action."
   },
   {
    "n": "Weapon Mastery",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You use every weapon at master level, including Beyonder weapons and weapon-shaped Sealed Artifacts: +1 to hit with them, and advantage on saves against their side effects."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Supernatural Resistance",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on Strength, Dexterity and Constitution saves against Beyonder powers from creatures of your Sequence or lower."
   },
   {
    "n": "Close Combat",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your unarmed strikes deal 1d8 + Strength damage, and you have advantage on grapple checks."
   },
   {
    "n": "Flurry",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Make one extra unarmed strike."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Dexterity modifiers each increase by 1."
   },
   {
    "n": "Combat Mastery",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're proficient with all weapons and armor. Pick a D&D fighting style now, and another at Sequences 7 and 5."
   }
  ]
 },
 "demoness": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social and Magic modifiers each increase by 1."
   },
   {
    "n": "Chaos Vortex",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "After causing a collapse, open a vortex of every color and possibility that shreds whatever it pulls in: 20d12 force damage (Magic save for half). You can blink through mirrors to surround a target with vortices."
   },
   {
    "n": "Vortex Shield",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Use a chaos vortex to swallow one attack or voice."
   },
   {
    "n": "Disease Incarnate",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Attach a disease to anything at any range. Your pathogens can infect True Gods."
   },
   {
    "n": "Primordial Gaze",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Your gaze turns a creature completely to stone, spirituality included (Constitution save with disadvantage)."
   },
   {
    "n": "Queen of Dark Magic",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You command all magic tied to darkness, curses or evil, and can give weak versions of it to ordinary people."
   },
   {
    "n": "Conceptual Charm",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Everything, even rules, is reluctant to oppose you: enemies have disadvantage on all rolls against you. Great Old Ones may try to devour you instead."
   },
   {
    "n": "Mirror Immortality",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't truly die while any Mirror World exists, and you can appear anywhere through mirrors."
   },
   {
    "n": "Femininity",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Turn any creature or object you perceive female."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Apocalypse",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Bring an end to an area up to a city: 15d10 damage each round, and fate collapses so no rerolls or luck powers work inside."
   },
   {
    "n": "National Disaster",
    "a": "Ritual (1 hour)",
    "sp": 15,
    "d": "Varies",
    "t": "Trigger a disaster across a whole nation."
   },
   {
    "n": "Inner Collapse",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "A corrupted Beyonder's inner conflict explodes, and it loses control."
   },
   {
    "n": "Mirror Swap",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Swap reality with its reflection, repositioning everything in a 1-mile area."
   },
   {
    "n": "Mirror Entities",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Bring mirror entities into reality under your control, even ones as strong as a King of Angels."
   },
   {
    "n": "Supreme Pleasure",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures below Sequence 1 can't resist your charm (no save). When it ends, they're incapacitated by emptiness for one round."
   },
   {
    "n": "Lord of Disease",
    "a": "Action",
    "sp": 15,
    "d": "Varies",
    "t": "Cause any disease, mystical or natural, in creatures within 100 miles."
   },
   {
    "n": "Archangel Witchcraft",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your spells deal two extra damage dice, and your curses work through any connection, however faint."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Magic modifiers each increase by 1."
   },
   {
    "n": "Dreaded Name",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures that hear your name make a Mind save or are frightened of you."
   },
   {
    "n": "Catastrophe",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Command a disaster over a 1-mile area: blizzard, hurricane, flood, earthquake, meteor, building collapse or stampede. Creatures take 12d10 damage (save for half)."
   },
   {
    "n": "Collapse from Within",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Destabilize a creature's body or powers (Magic save): 12d10 force damage and its powers fail until its next turn. A Beyonder below half its Sanity loses control on the spot."
   },
   {
    "n": "Mirror Collapse",
    "a": "Reaction",
    "sp": 10,
    "d": "Instant",
    "t": "Collapse the nearby Mirror World to block an enemy's escape, or to swallow you away from an attack."
   },
   {
    "n": "Curse of Destiny",
    "a": "Ritual (10 min)",
    "sp": 10,
    "d": "1 week",
    "t": "Curse an object or a sentence. Whoever touches or hears it suffers one disaster each day (4d10 damage or a setback chosen by the GM)."
   },
   {
    "n": "Plague",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your diseases can infect even complete Mythical Creatures.",
    "f": 4
   },
   {
    "n": "Five Mirror Persons",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You keep 5 Mirror Persons, and only a few rare powers can stop you reviving through them.",
    "f": 3,
    "fn": "Hidden Mirror Person"
   },
   {
    "n": "Feather Fall",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You take no damage from falls of up to 300 ft.",
    "f": 9
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete Gorgon (no Sanity cost) and summon a forest of venomous black snakes over 300 ft: 6d10 poison damage each round. You can survive a god descending for 1d2 minutes.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Mirror Self",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You exist both inside and outside mirrors."
   },
   {
    "n": "Fixed State",
    "a": "Ritual (1 hour)",
    "sp": 8,
    "d": "Permanent",
    "t": "Fix your body in a Mirror Person so you stop aging."
   },
   {
    "n": "Hold the Line",
    "a": "Action",
    "sp": 8,
    "d": "30 minutes",
    "t": "Fix an ally's state: its HP can't drop below its current value."
   },
   {
    "n": "Mirror Revival",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "When you die, a Mirror Person splits off and revives you within a minute at half HP. In a room full of mirrors, you can't truly die while one survives."
   },
   {
    "n": "Hidden Mirror Person",
    "a": "Ritual (1 hour)",
    "sp": 8,
    "d": "Permanent",
    "t": "Make a sleeping Mirror Person hidden in a mirror (1 now, 2 once digested). It revives you in about an hour, even after death in the Underworld. Loss of control, Seeds of Malice or a Mental Plague can still reach it."
   },
   {
    "n": "Spreading Stone",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Petrification spreads across a 60-ft area or through your threads. Creatures make a Constitution save each turn and turn to stone after 3 failures. You can even petrify fire or moonlight.",
    "f": 5,
    "fn": "Living Hair"
   },
   {
    "n": "Charm of Every Age",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 round",
    "t": "Stop the thoughts of a strong-willed creature (Social save or stunned). Creatures whose emotions are shaken save with disadvantage. Over months, even Angels may fall for you.",
    "f": 7,
    "fn": "Charm"
   },
   {
    "n": "Greater Curses",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "With preparation your curses can harm Angels, reach a target's close relatives through a physical medium, and strike anything you see through mirror eyes or projections.",
    "f": 7,
    "fn": "Burning Curse"
   },
   {
    "n": "Regional Mirrors",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "Project yourself across a region (projections up to Sequence 4). Pull people, houses or streets into the Mirror World (lower Sequences don't notice), and watch and control every mirror within 10 miles.",
    "f": 4,
    "fn": "Mirror Projection"
   },
   {
    "n": "Plague",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Your plagues reach 6 miles, and you can ease an illness as an Action. You choose when to return from a Mirror Substitute.",
    "f": 4
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Your Gorgon's serpent hair petrifies what it sees: each creature that sees you makes a Constitution save once per form or is petrified. When it ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Magic modifiers each increase by 1."
   },
   {
    "n": "Plague",
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Release one plague (only one at a time) up to 2 miles, carried by fog. Choose: Weakness (Strength and SP halved; even infects the dead), Stiffening (half speed, no reactions), or Organ Rot (8d8 necrotic damage each round, Constitution save for half). It only affects creatures with spirituality. Fire and frost clear it."
   },
   {
    "n": "New Strain",
    "a": "Ritual (1 week)",
    "sp": 6,
    "d": "Permanent",
    "t": "Research and invent a new plague with an effect you design with the GM."
   },
   {
    "n": "Petrifying Hair",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "A creature restrained by your hair makes a Constitution save each turn. After 2 failures it turns to stone.",
    "f": 5,
    "fn": "Living Hair"
   },
   {
    "n": "Overwhelming Charm",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 day",
    "t": "Mid-Sequence creatures that see you make a Social save or fall in love (charmed, addictively). Stronger creatures are stunned for 1 round instead. Darkness doesn't hide your charm.",
    "f": 7,
    "fn": "Charm"
   },
   {
    "n": "Ice Amulet",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "1 day",
    "t": "Make an ice amulet that lets the wearer travel through the Mirror World."
   },
   {
    "n": "Ice Spear Forest",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Ice spears burst up across a 30-ft area: 8d8 piercing + cold damage (Dexterity save for half)."
   },
   {
    "n": "Sea of Black Flame",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Flood an area with black flame that can spread your plague or spare creatures you choose: 6d8 necrotic damage per turn."
   },
   {
    "n": "Unbreakable Curse",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "A curse you finish before the target swaps out can't be passed to a substitute, even a paper figure.",
    "f": 7,
    "fn": "Burning Curse"
   },
   {
    "n": "Mirror Projection",
    "a": "Action",
    "sp": 6,
    "d": "10 minutes",
    "t": "Project up to 3 copies of yourself through mirrors anywhere in a city. Each is one Sequence lower than you and has half your HP."
   },
   {
    "n": "Mirror Network",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can find any mirror within 3 miles, send cursed messages through it, and seal an area off with a Mirror World barrier."
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Become an incomplete Gorgon with hair like venomous snakes. Creatures that see you make a Mind save or are incapacitated by pleasure and pain for 1 round. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Living Hair",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your hair is a weapon: attack with it at 10-ft reach for 1d8 piercing + 1d8 fire damage. Scars and minor wounds vanish overnight."
   },
   {
    "n": "Hair Parry",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Deflect a bullet or other projectile with your hair: reduce its damage by 3d8."
   },
   {
    "n": "Disease",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Release germs in a 100-ft radius that drift with the wind. Each round creatures make a Constitution save. After 1 failure they're poisoned (fever), after 2 they take 3d6 poison damage each round, after 3 they drop to 0 HP. Fire kills the germs, undead can't catch them, and you're immune."
   },
   {
    "n": "Thread Hands",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your threads act as 3 extra hands that can carry objects and use simple items. Lit threads burn away germs and decay.",
    "f": 6,
    "fn": "Binding Threads"
   },
   {
    "n": "Active Charm",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "With a glance, gesture or word, charm a creature within 60 ft (Social save). It won't harm you and may give up the fight. Daily contact for a month makes it truly fall in love.",
    "f": 7,
    "fn": "Charm"
   },
   {
    "n": "Reflected Curse",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Burn a body part you see reflected in a mirror: 4d6 fire damage and the creature can't use that part (Constitution save for half and no loss).",
    "f": 6,
    "fn": "Reflection Curse"
   },
   {
    "n": "Frozen Halo",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A blue halo freezes a 30-ft radius: 6d6 cold damage and speed drops to 0 until their next turn (Constitution save for half and no slow)."
   },
   {
    "n": "Ice Dome",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Raise a dome of ice that gives full cover to up to 3 creatures."
   },
   {
    "n": "Unseen Witch",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your invisibility now fools danger sense and spiritual perception, though strong emotions can still give you away.",
    "f": 9,
    "fn": "Shadow Concealment"
   },
   {
    "n": "Mirror Maze",
    "a": "Action",
    "sp": 4,
    "d": "Until escaped",
    "t": "Trap creatures in a maze inside the Mirror World. Each makes a Mind save at the end of its turn to escape."
   },
   {
    "n": "Mirror Eyes",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Your eyes become mirrors: you see through smoke, dust and invisibility. Cameras and recordings never capture you."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Binding Threads",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Spin near-invisible silk from your hair to bind a creature within 60 ft (Strength save or restrained). It also makes a Mind save or is overwhelmed with pleasure and incapacitated until the end of its next turn."
   },
   {
    "n": "Tripwires",
    "a": "Action",
    "sp": 1,
    "d": "1 day",
    "t": "String threads across an area. You know the size and direction of anything that breaks them."
   },
   {
    "n": "Healing Cocoon",
    "a": "Action",
    "sp": 3,
    "d": "Until you leave",
    "t": "Wrap yourself in a silk cocoon: +5 AC, and you regain 2d8 HP each round, but you can't act."
   },
   {
    "n": "Inner Flame",
    "a": "Reaction",
    "sp": 3,
    "d": "Instant",
    "t": "Burn black flame inside yourself to end one curse or negative condition on you."
   },
   {
    "n": "Perfect Stealth",
    "up": true,
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Turn invisible or shadow-hide without powder or words. You leave no tracks, scent or spiritual trace.",
    "f": 9,
    "fn": "Shadow Concealment"
   },
   {
    "n": "Throat Control",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can throw your voice and mimic sounds."
   },
   {
    "n": "Addictive Allure",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures attracted to you have disadvantage on saves against your charm and Instigation. Those who habitually indulge their desires must succeed on a Mind save to refuse your requests.",
    "f": 7,
    "fn": "Charm"
   },
   {
    "n": "Black Flame Bullets",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Fire 7 black flame bullets: each is a Beyonder Attack within 60 ft for 2d8 necrotic damage."
   },
   {
    "n": "Mirror Trap",
    "a": "Action",
    "sp": 3,
    "d": "Until released",
    "t": "Trap a spirit inside a frosted mirror ringed with fire (Magic save)."
   },
   {
    "n": "Ice Shell",
    "a": "Reaction",
    "sp": 3,
    "d": "1 round",
    "t": "Encase yourself in ice: resist all damage until your next turn."
   },
   {
    "n": "Frost Spear",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Hurl a frost spear within 60 ft: 4d6 cold damage, and its speed drops to 0 until its next turn (Constitution save for half and no slow)."
   },
   {
    "n": "Reflection Curse",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Curse a creature whose full reflection you can see in a mirror. It takes 1d8 fire damage at the start of each turn (Magic save ends it)."
   },
   {
    "n": "Mirror Substitute",
    "up": true,
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "When your Mirror Substitute triggers, you also regain 2d8 HP.",
    "f": 7
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Becoming a Witch",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "You become female. If you keep up a male identity, you lose 1d4 Sanity each week you maintain it."
   },
   {
    "n": "Charm",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You grow more beautiful and alluring, with advantage on Social checks to charm or persuade."
   },
   {
    "n": "Black Flame Weapon",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Coat a weapon in black flame that burns spirits and can't be put out with water. Hits deal an extra 1d8 necrotic damage; once, you can detonate the flame inside a target for an extra 2d8 necrotic."
   },
   {
    "n": "Black Flame Ball",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Throw a compressed ball of black flame at a point within 60 ft: 3d6 necrotic damage in a 5-ft radius (Dexterity save for half). Spirits take double damage."
   },
   {
    "n": "Erase Traces",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Burn away your blood, hair and fingerprints so nobody can track or curse you through them."
   },
   {
    "n": "Frost Floor",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Ice a 15-ft area. Creatures there make a Dexterity save or fall prone."
   },
   {
    "n": "Frost Prison",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Encase a creature within 30 ft in frost (Strength save or restrained)."
   },
   {
    "n": "Frost Armor",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Wrap yourself in frost: +2 AC and resistance to cold."
   },
   {
    "n": "Freezing Wind",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "A 15-ft cone of icy wind: 2d6 cold damage (Constitution save for half)."
   },
   {
    "n": "Frost Tricks",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Freeze a lock into a working key, or chill a corpse so it can't rise as undead."
   },
   {
    "n": "Mirror Substitute",
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "Your Mirror Self takes one hit that would kill you, and you take no damage from it. You can use this as long as you have Spirituality left."
   },
   {
    "n": "Lend a Mirror Self",
    "a": "Action",
    "sp": 2,
    "d": "1 hour",
    "t": "With a creature's blood or hair, give it a Mirror Substitute of its own (within 100 ft)."
   },
   {
    "n": "Mirror Hiding",
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 round",
    "t": "Step into a mirror and hide inside it."
   },
   {
    "n": "Mirror Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense every mirror within 100 ft, and can project your reflection into a mirror you know."
   },
   {
    "n": "Burning Curse",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "1 minute",
    "t": "Curse a creature through its blood, hair or a flesh doll, then burn the medium. It catches fire from within: 3d6 fire damage each round (Constitution save each round ends it). Slower ritual curses can kill over days; a Bloodline Curse strikes anyone of that blood."
   },
   {
    "n": "Witch's Rituals",
    "a": "Ritual (1 min)",
    "sp": 1,
    "d": "Varies",
    "t": "With powders and words: swap places with a staff, summon ghostly decoys, turn invisible for 10 minutes, send a message through hair, ice or flame, or call a spirit."
   },
   {
    "n": "Mirror Divination",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on divination using mirrors or staffs."
   },
   {
    "n": "Divination Jamming",
    "a": "Action",
    "sp": 2,
    "d": "1 hour",
    "t": "Make another creature's divination fail."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Physical Enhancement",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +5 ft speed."
   },
   {
    "n": "Instigation",
    "a": "Action",
    "sp": 1,
    "d": "Its next turn",
    "t": "Stir up the violent desires of a creature within 30 ft (Mind save). On a failure, on its next turn it acts on a violent impulse, such as attacking someone nearby."
   },
   {
    "n": "Read Desires",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense the emotions, desires and malice of creatures within 30 ft, and you seem trustworthy: advantage on Social checks to gain someone's trust."
   },
   {
    "n": "Planting Thoughts",
    "a": "Action",
    "sp": 1,
    "d": "1 day",
    "t": "After talking with a creature, plant an idea in its head (Mind save). Within a day it acts on it (starts a fight, commits a crime, believes a lie) and never suspects you."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Constitution modifiers each increase by 1."
   },
   {
    "n": "Assassin's Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +10 ft speed."
   },
   {
    "n": "Body Control",
    "a": "Bonus Action",
    "sp": 0,
    "d": "10 minutes",
    "t": "Slow your heartbeat and breathing so you seem dead, or hold your breath."
   },
   {
    "n": "Feather Fall",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You take no damage from falls of up to 60 ft."
   },
   {
    "n": "Glide",
    "a": "Reaction",
    "sp": 0,
    "d": "While falling",
    "t": "Float down like a feather: fall only 60 ft per round and drift up to 30 ft sideways."
   },
   {
    "n": "Mighty Blow",
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "u": "Once per turn",
    "t": "Pour all your strength into one melee hit: +1d8 damage, or +2d8 if the target didn't notice you. Sequence 9–8 creatures have disadvantage on any reaction to dodge it."
   },
   {
    "n": "Heightened Senses",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have darkvision out to 60 ft and advantage on Mind checks that rely on sight or hearing."
   },
   {
    "n": "Shadow Concealment",
    "a": "Bonus Action",
    "sp": 1,
    "d": "While you stay in shadow",
    "t": "Hide inside darkness or a shadow. You're invisible while in it, as long as you move no more than half your speed."
   }
  ]
 },
 "redpriest": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Constitution modifiers each increase by 1."
   },
   {
    "n": "Lord of War",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Share your power, rank and Uniqueness with your whole team across a planet, and swap places with any teammate."
   },
   {
    "n": "Conquer Concepts",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Conquer land or even a concept. A conquered True God's authorities become yours. Conquered land becomes your Divine Kingdom, where the unprotected become your soldiers."
   },
   {
    "n": "Destruction",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Start a war anywhere with a glance, or unleash destruction that can shatter a planet or kill a True God: 20d12 force damage, and the dead can't be revived."
   },
   {
    "n": "Lord of Sacrifice",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can influence any sacrificial ritual in your star system."
   },
   {
    "n": "Presence of War",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Lower beings who see you lose 2d10 Sanity."
   },
   {
    "n": "Masculinity",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Turn any creature or object you perceive male."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Conquest",
    "a": "Action",
    "sp": 15,
    "d": "Permanent",
    "t": "A creature makes a Mind save with disadvantage. On a failure, it's conquered: loyal to you forever. There's no limit to how many you can conquer."
   },
   {
    "n": "Subdue",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Knock a creature out and move its body as you wish (Constitution save or paralyzed)."
   },
   {
    "n": "Puppets into Soldiers",
    "a": "Action",
    "sp": 15,
    "d": "Permanent",
    "t": "Conquer up to 10 objects into soldiers (50 HP each) that can use your powers. Objects built with Beyonder Characteristics gain those powers too."
   },
   {
    "n": "Army's Strike",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Gather your army's power into one attack rivaling an activated Uniqueness: 20d10 damage."
   },
   {
    "n": "Share Rank",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Share your full rank with your soldiers."
   },
   {
    "n": "War Commander",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Form a team of any size within 100 miles."
   },
   {
    "n": "Spear of Destruction",
    "up": true,
    "a": "Free",
    "sp": 15,
    "d": "Instant",
    "t": "Cull becomes destruction: an extra 15d10 force damage to one target or a 300-ft area, even without a weak point.",
    "f": 5,
    "fn": "Cull"
   },
   {
    "n": "Iron Throne",
    "up": true,
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Forge blood-stained armor or an iron throne: +6 AC.",
    "f": 2,
    "fn": "Iron-Black Plate"
   },
   {
    "n": "Violet Flame",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your violet flames ignore fire immunity.",
    "f": 7,
    "fn": "Fire Resistance"
   },
   {
    "n": "Fog Spear",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Turn your fog into a spear that can shatter a mountain."
   },
   {
    "n": "Final Sacrifice",
    "a": "Free",
    "sp": 0,
    "d": "1 round",
    "u": "Once ever",
    "t": "Sacrifice yourself to fight for one round as the weakest Half Great Old One."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Weather Control",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Change the weather across 10 miles: thunderstorms (lightning strikes up to 5 targets for 12d10 each), hail, blizzard, fog, a hurricane with 30-ft waves, or perfect calm."
   },
   {
    "n": "Ride the Wind",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You fly on the wind at 300 ft per turn."
   },
   {
    "n": "Shared Power",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Within 10 miles, every linked teammate can use one shared power at the same time (Mythical Creature Forms and gender changes can't be shared)."
   },
   {
    "n": "Presence",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your followers are fiercely loyal (advantage on morale checks)."
   },
   {
    "n": "Giant Stature",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Grow to Large size (about 9 ft tall)."
   },
   {
    "n": "Legendary Weaponizing",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Make wood or paper hit like a legendary sword (6d10) and fire it across hundreds of miles.",
    "f": 4,
    "fn": "Weaponizing"
   },
   {
    "n": "Violet Meteors",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Rain violet fire meteors over a 6-mile area: 12d10 fire damage (Dexterity save for half).",
    "f": 4,
    "fn": "Fireball Bombardment"
   },
   {
    "n": "Iron-Black Plate",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Armor yourself in iron-black plate: +4 AC."
   },
   {
    "n": "Meteor Travel",
    "up": true,
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Become a stream of fire, a flaming spear or a meteor and travel up to 3,000 miles per hour. Ramming a creature deals 12d10 fire damage.",
    "f": 6,
    "fn": "Flame Transformation"
   },
   {
    "n": "See the Whole",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see all of a creature's substitutes and avatars.",
    "f": 5,
    "fn": "Weakness Investigation"
   },
   {
    "n": "Total Cull",
    "up": true,
    "a": "Free",
    "sp": 10,
    "d": "Instant",
    "t": "With one hit, Cull a creature and all its substitutes and avatars at once, if it has fewer of them than your proficiency bonus.",
    "f": 5,
    "fn": "Cull"
   },
   {
    "n": "Symbolic Steel",
    "up": true,
    "a": "Reaction",
    "sp": 10,
    "d": "10 minutes",
    "t": "Turn into steel that can't be melted or destroyed, or make weapons and armor of it.",
    "f": 4,
    "fn": "Galvanization"
   },
   {
    "n": "Descend",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Descend into a linked teammate who prays to you, acting through its body."
   },
   {
    "n": "Vast Fog of War",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Fog of War covers 12 miles or more and shares your immunity to it with your team.",
    "f": 3,
    "fn": "Fog of War"
   },
   {
    "n": "Petition War",
    "up": true,
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "u": "1/week",
    "t": "Petition the Essence of War: use any one 10 SP power for free.",
    "f": 3,
    "fn": "War Banner"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete 18-ft Calamity Giant, an iron-black skeleton in purple flame (no Sanity cost). Creatures within 30 ft take 4d10 fire damage each turn, and the weather around you worsens.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "War Song",
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Allies within 300 ft gain +2 to attack rolls, damage rolls and saves. Enemies in that range take −2 to the same."
   },
   {
    "n": "Fog of War",
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "Thick fog fills a 1,000-ft radius. It's heavily obscured, no divination or curse can target anyone inside, and the Spirit World there is smothered. The fog doesn't hinder you."
   },
   {
    "n": "War Banner",
    "a": "Ritual (1 hour)",
    "sp": 8,
    "d": "One war",
    "u": "Once per war",
    "t": "After enough sacrifices, petition the Essence of War. A dripping crimson banner on your forehead gives your Chain of Command unlimited range for the war, and you gain Weather Warlock powers for 1 hour."
   },
   {
    "n": "Gathering",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Within 2 miles: use a linked ally's Beyonder power (it can't use it meanwhile), give one of yours to an ally, or pour your army's power into one soldier (+4 damage dice). Only Demoness powers can fuse with yours."
   },
   {
    "n": "Chain of Light",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Rust-red beams link your troops: they gain +2 AC against attacks from outside the chain, and you can hide or change what they hear.",
    "f": 4,
    "fn": "Chain of Command"
   },
   {
    "n": "Azure Flames",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your flames turn pure azure and deal one more damage die.",
    "f": 7,
    "fn": "Fire Ravens"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "In form, you gain one extra damage die for every 10 linked soldiers within 1 mile. When it ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Constitution modifiers each increase by 1."
   },
   {
    "n": "Becoming Male",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "You become male."
   },
   {
    "n": "Courage",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't be frightened and have advantage on saves against mental attacks."
   },
   {
    "n": "Weaponizing",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Turn an ordinary object into a deadly weapon. Even a pen hits like a cannonball: 4d10 piercing damage, and it can be thrown up to 600 ft."
   },
   {
    "n": "Fireball Bombardment",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Load a weaponized object with a fireball and launch it at a point up to 6 miles away: 8d8 fire damage in a 30-ft radius (Dexterity save for half). Alert demigods may sense it coming."
   },
   {
    "n": "Chain of Command",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "Permanent",
    "t": "Link up to 10 willing subordinates. Linked allies share senses with you and can pass silent messages."
   },
   {
    "n": "Draw on the Chain",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Draw strength from linked allies: +2 to your attack rolls and one extra damage die on your attacks."
   },
   {
    "n": "Share the Burden",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Spread damage or a mental effect you take evenly across your linked allies."
   },
   {
    "n": "Galvanization",
    "a": "Reaction",
    "sp": 6,
    "d": "Until your next turn",
    "t": "Turn your body to steel: resist all damage, except acid or fire hot enough to melt metal."
   },
   {
    "n": "Explosive Flames",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your bluish-white flames explode: every fire hit deals an extra 2d8 damage. A weaponized item can blow up a town square (8d8 in a 60-ft radius).",
    "f": 7,
    "fn": "Giant Fireball"
   },
   {
    "n": "Planted Flame Sword",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Drive a flame sword into the ground to spread explosions in a 30-ft radius: 10d6 fire damage (Dexterity save for half)."
   },
   {
    "n": "Scatter into Flames",
    "up": true,
    "a": "Reaction",
    "sp": 6,
    "d": "Instant",
    "t": "Burst into many flames to avoid an attack, then reform. Instead of the attack's damage, you lose 2d8 HP.",
    "f": 6,
    "fn": "Flame Transformation"
   },
   {
    "n": "Absorb Fire",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Consume a natural fire within reach to regain 4d8 HP."
   },
   {
    "n": "Cull",
    "up": true,
    "a": "Free",
    "sp": 4,
    "d": "Instant",
    "t": "Cull now deals an extra 8d8 necrotic damage and works on demigods.",
    "f": 5
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage, and your fire powers deal double damage. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Weakness Investigation",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Find a creature's weak points. Your attacks against it are critical hits on an 18–20 and ignore its resistances. It also finds weak points in barriers, spirits and even weather."
   },
   {
    "n": "Cull",
    "a": "Free",
    "sp": 4,
    "d": "Instant",
    "u": "Once per turn",
    "t": "Fill one hit with a life-reaping force: an extra 6d6 necrotic damage. If the target has 30 HP or fewer, it makes a Constitution save or drops to 0 HP. A creature hit by Cull three rounds in a row makes that save with disadvantage."
   },
   {
    "n": "Precision",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your fire spells never hit allies and can be split among any number of targets in range. Fire Ravens no longer cost SP."
   },
   {
    "n": "Burning Decoy",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Form a burning figure of yourself (AC 14, 1 HP) that acts on your turn and attacks for 2d6 fire damage."
   },
   {
    "n": "Flame Transformation",
    "up": true,
    "a": "Bonus Action",
    "sp": 3,
    "d": "Instant",
    "t": "You can now travel up to 300 ft by flame.",
    "f": 6
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Sharp Mind",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on Social checks to come up with a convincing excuse."
   },
   {
    "n": "Incitement",
    "a": "Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Through conversation, kindle a desire in a creature (Mind save). On a failure, it pursues that desire."
   },
   {
    "n": "Conspiracy",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "When you lay a plan before a fight, your allies have advantage on their first attack."
   },
   {
    "n": "Lie Detection",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Tell whether a creature you're talking with is lying (Mind check against its Social)."
   },
   {
    "n": "Flame Transformation",
    "a": "Bonus Action",
    "sp": 3,
    "d": "Instant",
    "t": "When one of your fire spells or flame weapons lands, travel with it to where it hit (up to 60 ft). You can bring one willing creature, which takes 1d6 fire damage."
   },
   {
    "n": "Crimson Flames",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "All your fire spells deal one extra damage die.",
    "f": 7,
    "fn": "Fire Ravens"
   },
   {
    "n": "Flame Parry",
    "up": true,
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Your flame weapons are now solid: parry an attack for +2 AC against it.",
    "f": 7,
    "fn": "Flame Weapon"
   },
   {
    "n": "Compress Fire",
    "a": "Bonus Action",
    "sp": 1,
    "d": "Until your next fire spell",
    "t": "Compress your flames to white-hot. Your next fire spell deals an extra 2d6 damage."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Discreet Spirit Vision",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Spirit Vision shows no visible signs when you use it.",
    "f": 8,
    "fn": "Quick Spirit Vision"
   },
   {
    "n": "Watched Sense",
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 hour",
    "t": "Sense whether anyone is following or watching you within 1 mile."
   },
   {
    "n": "Fire Armor",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Wrap yourself in fire: +1 AC, resistance to cold, and poison gas has no effect on you."
   },
   {
    "n": "Flame Weapon",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Form a weapon of fire: 1d8 + Strength slashing + 1d6 fire damage. It's not solid enough to parry yet."
   },
   {
    "n": "Burning Ammunition",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Coat your weapons or bullets in flame: hits deal an extra 1d6 fire damage that also harms spirits."
   },
   {
    "n": "Delayed Fire Bomb",
    "a": "Action",
    "sp": 2,
    "d": "Until triggered",
    "t": "Plant a flame that explodes when you choose: 3d6 fire damage in a 10-ft radius (Dexterity save for half)."
   },
   {
    "n": "Inner Ignition",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Push fire into a creature you're grappling and detonate it: 5d6 fire damage."
   },
   {
    "n": "Fire Ravens",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Release up to 6 birds of fire that home in on targets within 60 ft. Each hits automatically for 1d6 fire damage; you can split them among targets."
   },
   {
    "n": "Wall of Fire",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Two flame serpents raise a 30-ft ring of fire around a creature. Crossing the wall deals 4d6 fire damage."
   },
   {
    "n": "Blazing Spear",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Hurl a white-hot spear at a creature within 60 ft (Beyonder Attack): 4d6 fire damage, and its speed drops to 0 until its next turn."
   },
   {
    "n": "Giant Fireball",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Compress fire into one huge ball and throw it up to 120 ft: 8d6 fire damage in a 20-ft radius (Dexterity save for half)."
   },
   {
    "n": "Fire Resistance",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You resist fire damage, though not the blast force of explosions."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Physical Enhancement",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +5 ft speed."
   },
   {
    "n": "Quick Spirit Vision",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Activate Spirit Vision with a simple gesture."
   },
   {
    "n": "Provocation",
    "a": "Action",
    "sp": 1,
    "d": "Its next turn",
    "t": "Taunt a creature within 60 ft with exactly the words that set it off (Mind save). On a failure, it must move toward you and has disadvantage on attacks against anyone but you. If it fails by 5 or more, it acts rashly, throwing its strongest attack at you without care. Beasts and mindless foes are drawn to you automatically."
   },
   {
    "n": "Lure",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures you've provoked have disadvantage on checks to notice your traps and ambushes."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Constitution modifiers each increase by 1."
   },
   {
    "n": "Hunter's Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your unarmed strikes deal 1d6 + Strength damage. When you spend hit dice on a short rest, regain 1 extra HP per die."
   },
   {
    "n": "Heightened Senses",
    "a": "Bonus Action",
    "sp": 0,
    "d": "10 minutes",
    "t": "Focus your senses. You have advantage on Mind checks to track, notice or listen (out to 300 ft), and you can follow footprints others can't see."
   },
   {
    "n": "Danger Intuition",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense hostility, so hostile creatures can't surprise you. Your spirituality is weak: Spirit Vision has to be learned (a DC 15 Mind check after each week of meditation)."
   },
   {
    "n": "Survivalist",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on checks involving wild plants, field medicine and poisons, and you remember every detail of places you've been."
   },
   {
    "n": "Traps and Explosives",
    "a": "Action",
    "sp": 0,
    "d": "Until triggered",
    "t": "Set a trap or explosive. A creature that triggers it takes 2d6 damage (Dexterity save against your Beyonder DC for half)."
   }
  ]
 },
 "hermit": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Magic modifiers each increase by 1."
   },
   {
    "n": "Digital World",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Give digital things real power, or build a digital world and erase it at will."
   },
   {
    "n": "Backup",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "When you die, restore yourself from a backup. Each backup leaves a small flaw that can be exploited."
   },
   {
    "n": "Copy, Delete, Revise",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Copy, delete or revise any information. You know every potion formula."
   },
   {
    "n": "Hidden from the Gods",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can hide your own or others' information from other True Deities."
   },
   {
    "n": "Teach the Hermits",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Force knowledge, helpful or corrupting, into any Hermit Beyonder."
   },
   {
    "n": "All-Seeing",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "At a glance you read any creature's powers and plans (no save below Sequence 0)."
   },
   {
    "n": "Spirit World Mentor",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hold partial authority over the Spirit World. Your Divine Kingdom is The World in the Eyes."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Knowledge Emperor",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You draw on all the information in the Spirit World: once a day, ask the GM any question about the world. You can also influence the Seven Lights."
   },
   {
    "n": "Power Fusion",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Fuse two powers you understand into your stream and use them together, even two Angel-level attacks."
   },
   {
    "n": "Formula Artifact",
    "a": "Ritual (1 day)",
    "sp": 15,
    "d": "Permanent",
    "t": "Turn a potion formula into a powerful artifact."
   },
   {
    "n": "Information Switch",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Switch a creature into information form or back (Magic save)."
   },
   {
    "n": "Area Rewrite",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Pull an area's information into a glowing ball to read it, or replace it."
   },
   {
    "n": "Digital Avatar",
    "a": "Bonus Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Become an online account, a comic character or a video game character, and move through media."
   },
   {
    "n": "False Threads",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Send false information down a creature's Spirit Body Threads. Your side gets a surprise round."
   },
   {
    "n": "Knowledge Flood",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Flood a creature's mind with useless knowledge: 15d10 psychic damage and stunned for 1 round (Mind save for half and no stun)."
   },
   {
    "n": "Shield from the Sage",
    "a": "Action",
    "sp": 15,
    "d": "1 day",
    "t": "Shield a Hermit Beyonder from the Hidden Sage's ravings."
   },
   {
    "n": "Pry into Gods",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Pry into a True God's or Great Old One's secret. You lose 4d10 Sanity."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Magic modifiers each increase by 1."
   },
   {
    "n": "Informatization",
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Become a stream of information. You pass through any obstacle and are immune to damage, except from powers that break information (such as Tyrant thunder)."
   },
   {
    "n": "Knowledge Shape",
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "While in information form, add knowledge to reshape yourself into a dragon or a cluster of spells that casts one spell on its own each turn."
   },
   {
    "n": "Information Sight",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see through illusions and spot the weak point or exit of any seal or maze."
   },
   {
    "n": "Forge Information",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Plant false information to mislead a creature or even a rule."
   },
   {
    "n": "Absorb Knowledge",
    "a": "Reaction",
    "sp": 10,
    "d": "Instant",
    "t": "Absorb a power or attack aimed at you into your knowledge, cancelling it."
   },
   {
    "n": "Education",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Pour knowledge into a creature you can see (Mind save). On a failure it's stunned, repeating the save at the end of each turn."
   },
   {
    "n": "Knowledge Apparitions",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Summon 3 apparitions of knowledge that chase and attack (6d10 force each). One that hits can absorb a power from its target."
   },
   {
    "n": "Foresight Counter",
    "up": true,
    "a": "Reaction",
    "sp": 10,
    "d": "Instant",
    "t": "When an enemy acts, glimpse the future to counter it: give it disadvantage, or give an ally advantage against it.",
    "f": 3,
    "fn": "Clairvoyance"
   },
   {
    "n": "Re-enactment: Sun and Shadow",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "A blazing sun purifies a 300-ft area: 12d10 fire + radiant damage (Constitution save for half). A creature killed leaves only its shadow."
   },
   {
    "n": "Re-enactment: Loss of Control Gaze",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "A figure of falling flesh and eyes of madness: a creature loses 4d10 Sanity, and even an Angel makes a Mind save or loses control."
   },
   {
    "n": "Re-enactment: Hidden Revival",
    "a": "Ritual (1 hour)",
    "sp": 10,
    "d": "1 week",
    "u": "1/week",
    "t": "Prepare a concealed revival: if you die this week, you return."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete information serpent or giant eye (no Sanity cost). You can cast two spells per turn and are immune to non-information damage.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Mystery Prying",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Pry into a secret, a being, or fate. The GM answers one question truthfully. Bigger secrets about stronger beings can cost up to 3d10 Sanity."
   },
   {
    "n": "Clairvoyance",
    "a": "Bonus Action",
    "sp": 8,
    "d": "Instant",
    "t": "Foresee the likely result of a choice, or replay a past event that happened here."
   },
   {
    "n": "Advancement Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense when your chance to advance has come."
   },
   {
    "n": "Mystical Re-enactment",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Re-enactment spells deal one extra damage die, and The Ugly Duckling works twice a day.",
    "f": 4
   },
   {
    "n": "Re-enactment: Nine Suns",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Nine blazing suns appear over a 300-ft area: 10d8 fire + 10d8 radiant damage (Constitution save for half)."
   },
   {
    "n": "Eyes Everywhere",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Prying eyes grow on other parts of your body: you see in all directions and can't be flanked or surprised.",
    "f": 9,
    "fn": "Eyes of Mystery Prying"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Mind modifiers each increase by 1."
   },
   {
    "n": "Mystical Re-enactment",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You turn mystical knowledge into magic. You know 3 Re-enactment spells and learn more as you witness mystical events. Each costs 6 SP. Rare knowledge adds two damage dice; re-enacting a god's battle risks a DC 20 Mind save or 4d10 Sanity loss."
   },
   {
    "n": "Re-enactment: Feast of Betrayal",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A creature's own belongings turn on it: 8d8 damage (Dexterity save for half)."
   },
   {
    "n": "Re-enactment: Chess Game of Time",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Time flows differently for a creature (Mind save): it moves at half speed and can't take reactions."
   },
   {
    "n": "Re-enactment: Spear of Longinus",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A spear hunts a creature anywhere within 1 mile: 10d8 piercing damage with no attack roll."
   },
   {
    "n": "Tale: Avalon",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "1 day",
    "t": "Open a hidden refuge that only those you invite can enter."
   },
   {
    "n": "Tale: The Ugly Duckling",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 round",
    "u": "1/day",
    "t": "Use your Mythical Creature Form for one round with no Sanity cost."
   },
   {
    "n": "Tale: Snow White",
    "a": "Action",
    "sp": 6,
    "d": "1 day",
    "t": "Create a mirror that blocks divination of you and erases your tracks."
   },
   {
    "n": "Tale: The Emperor's New Clothes",
    "a": "Reaction",
    "sp": 6,
    "d": "Instant",
    "t": "Become nonexistent for a moment: one attack misses you entirely."
   },
   {
    "n": "Tale: Ariadne's Thread",
    "a": "Action",
    "sp": 6,
    "d": "1 day",
    "t": "Lay a thread you can always follow back, even through the Spirit World."
   },
   {
    "n": "Tale: Hades' Helmet",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "You become invisible."
   },
   {
    "n": "Tale: Peach Blossom Source",
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Raise a barrier around a 60-ft area that cuts it off from the outside."
   },
   {
    "n": "Tale: Sleeping Beauty",
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "A creature within 60 ft makes a Mind save or falls into a deep sleep."
   },
   {
    "n": "Tale: The Magic Horn",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A horn blast in a 60-ft cone: 8d8 thunder damage (Constitution save for half)."
   },
   {
    "n": "Tale: The Little Match Girl",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "A creature within 60 ft makes a Mind save or sees hallucinations of your choice."
   },
   {
    "n": "Tale: Cinderella",
    "a": "Action",
    "sp": 6,
    "d": "Until midnight",
    "t": "Change your appearance and manner into a perfect disguise."
   },
   {
    "n": "Blood Spell",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "The Mythical Creature blood in your ritual grants one power, chosen with the GM. Example: Snake of Mercury blood gives Brief Luck (Reaction, 6 SP, 1/long rest: every attack misses you until your next turn)."
   },
   {
    "n": "Prying Eyes",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see hidden things within 300 ft, can switch your prying eyes off, and can gaze beyond the world.",
    "f": 9,
    "fn": "Eyes of Mystery Prying"
   },
   {
    "n": "Hidden Eye",
    "a": "Action",
    "sp": 6,
    "d": "1 day",
    "t": "Plant a hidden eye on a creature and see through it."
   },
   {
    "n": "Star Pillar",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Your Star Pillar also stops creatures inside from teleporting out.",
    "f": 5
   },
   {
    "n": "Sage's Tolerance",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Sanity lost from Knowledge Pursuit is halved.",
    "f": 9,
    "fn": "Knowledge Pursuit"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Become a cracked black mass covered in cold eyes. Creatures within 60 ft make a Mind save at the start of their turns or take 6d8 psychic damage from a storm of knowledge. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Starlight Cage",
    "a": "Action",
    "sp": 4,
    "d": "Until it breaks free",
    "t": "Starlight streams down and hardens into amber around a creature within 120 ft (Dexterity save). On a failure it's restrained, making a Strength save at the end of each turn to break out."
   },
   {
    "n": "Star Pillar",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A 20-ft-wide pillar of starlight within 120 ft: 6d6 force damage (Constitution save for half). Objects inside crumble."
   },
   {
    "n": "Stellar Self",
    "a": "Reaction",
    "sp": 4,
    "d": "Instant",
    "t": "When you're hit, shatter into starlight: take half damage and reappear up to 60 ft away."
   },
   {
    "n": "Starry Sea Shuttle",
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Make a ship fly on starlight."
   },
   {
    "n": "Star Concealment",
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Hide a 60-ft area from outside powers and scrying."
   },
   {
    "n": "Star Bridge",
    "a": "Action",
    "sp": 2,
    "d": "10 minutes",
    "t": "Create a bridge of starlight up to 120 ft long, or a soft light."
   },
   {
    "n": "Hidden Sight",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see most hidden things within 120 ft, and you sense when something beyond the world is watching.",
    "f": 9,
    "fn": "Eyes of Mystery Prying"
   },
   {
    "n": "Remote Prying",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "Spy on a place up to 1 mile away.",
    "f": 9,
    "fn": "Eyes of Mystery Prying"
   },
   {
    "n": "Spell: Illusory Ropes",
    "up": true,
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "With only a gesture, ropes bind a creature within 60 ft (Strength save or restrained).",
    "f": 7,
    "fn": "Spell: Plant Snare"
   },
   {
    "n": "Spell: Colorless Flame",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A colorless fire burns only the creatures you choose in a 20-ft radius: 6d6 fire damage (Dexterity save for half)."
   },
   {
    "n": "Myopia",
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "Dull your eyes to avoid an effect that works through sight."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Scroll Making",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "Until used",
    "t": "Write a spell you know onto a scroll. You can carry up to your Mind modifier + proficiency bonus in scrolls."
   },
   {
    "n": "Burn Scroll",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Chant and burn a scroll to cast its spell instantly, with no other cost."
   },
   {
    "n": "Scroll: Secret Voice",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Link up to 5 creatures within 150 ft so they can talk mind to mind."
   },
   {
    "n": "Scroll: Freezing",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "A freezing light hits a creature within 60 ft for 4d6 cold damage, and its speed drops to 0 until its next turn (Constitution save for half and no slow)."
   },
   {
    "n": "Scroll: Storm",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "A storm of wind and lightning in a 20-ft radius: 4d6 lightning + slashing damage (Dexterity save for half)."
   },
   {
    "n": "Scroll: Numb",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 round",
    "t": "A green glow paralyzes a creature within 60 ft until its next turn (Constitution save)."
   },
   {
    "n": "Scroll: Burning",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Flames engulf a 20-ft area: 8d6 fire damage (Dexterity save for half)."
   },
   {
    "n": "Scroll: Wind",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "One creature's speed is doubled."
   },
   {
    "n": "Scroll: Healing",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "A green light heals a creature within 30 ft for 4d6 HP."
   },
   {
    "n": "Scroll: Sun",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Holy light purifies a 20-ft area: undead take 4d6 radiant damage, and corruption ends."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Spellcasting",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You build spells from your knowledge. Each spell below takes an Action and 2 SP, plus focus, a symbol or incantation, and a material component such as a powder. With practice you can skip steps."
   },
   {
    "n": "Spell: Scene Depiction",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Show others something you saw, as an image in a mirror or a cloud of powder."
   },
   {
    "n": "Spell: Soul Summoning",
    "a": "Action",
    "sp": 2,
    "d": "10 minutes",
    "t": "Call a spirit and speak with it."
   },
   {
    "n": "Spell: Hand of Force",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "An invisible hand made from iron-black powder moves up to 50 lb within 60 ft, or strikes a creature for 2d6 force damage."
   },
   {
    "n": "Spell: Wind Creation",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "A wind clears gas, smoke or airborne disease from a 30-ft area."
   },
   {
    "n": "Spell: Flames",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Powder bursts into silent scarlet fire in a 20-ft radius within 60 ft: 5d6 fire damage (Dexterity save for half)."
   },
   {
    "n": "Spell: Purification",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Sun Flower powder bathes undead within 30 ft in holy light: 3d6 radiant damage (Constitution save for half)."
   },
   {
    "n": "Spell: Lightning",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Lightning strikes a creature within 60 ft for 3d6 lightning damage, and it makes a Constitution save or is stunned until your next turn."
   },
   {
    "n": "Spell: Plant Snare",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Plants grab a creature within 60 ft (Strength save or restrained)."
   },
   {
    "n": "Spell: Sea Wave",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "A rush of water puts out fires in a 30-ft area."
   },
   {
    "n": "Spell: Weed Removal",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Clear plants and undergrowth from a 30-ft area."
   },
   {
    "n": "Spell: Invisibility",
    "a": "Action",
    "sp": 2,
    "d": "10 minutes",
    "t": "You become invisible until you attack or cast a spell."
   },
   {
    "n": "Premonition",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't be surprised, and you gain +2 to initiative."
   },
   {
    "n": "Witchcraft",
    "a": "Ritual (1 hour)",
    "sp": 2,
    "d": "Permanent",
    "t": "Brew a potion or craft a mystical item (Mind check, DC 12–20 set by the GM)."
   },
   {
    "n": "Prying Study",
    "a": "Action",
    "sp": 2,
    "d": "Permanent",
    "t": "Pry into special blood, a lingering aura, a Sealed Artifact or a power to learn its symbol and build a new spell from it. Make a DC 15 Mind check; if you fail by 5 or more, you lose 1d10 Sanity."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Combat Prying",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're proficient with simple weapons, and your unarmed strikes deal 1d6 damage. After watching a fighting style for one round, you gain +1 to hit against creatures using it."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Eyes of Mystery Prying",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your eyes see the hidden: you see through Sequence 9–7 illusions and dream effects automatically, see the glow of magic on items, and can tell whether a creature is a Beyonder. Seeing something forbidden forces a DC 12 Mind save or you lose 1d6 Sanity."
   },
   {
    "n": "Knowledge Pursuit",
    "a": "Passive",
    "sp": 0,
    "d": "Each long rest",
    "t": "Knowledge chases you. After each long rest, roll a d6: on a 6, the GM gives you one useful piece of knowledge; on a 1, an unwanted flood of information costs you 1d4 Sanity."
   },
   {
    "n": "Broad Mysticism",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You know the basics of magic, witchcraft, astrology, cards, pendulums, scrying and rituals."
   },
   {
    "n": "Spirit Contract",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Until dismissed",
    "t": "Summon a Spirit World creature and make a contract with it as a messenger or helper (AC 12, 10 HP)."
   },
   {
    "n": "Spirit Vision",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "See spirits, auras, and a creature's health and emotions within 30 ft."
   },
   {
    "n": "Invisible Barrier",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "With powders, sprays and a quick incantation, raise a barrier around a 10-ft area: allies inside gain +2 AC."
   },
   {
    "n": "Portrait Spell",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "A small spell guides your hand to sketch a face you saw perfectly."
   }
  ]
 },
 "paragon": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Mind modifiers each increase by 1."
   },
   {
    "n": "Reality Knowledge",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Change what's known across a continent instantly: make a creature forget everything it knows, or turn its knowledge against it (20d12 psychic damage)."
   },
   {
    "n": "Static",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Collapse videos, photos, books or messages into static that spreads back to destroy their source."
   },
   {
    "n": "Keeper of Civilization",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Keep a people in ignorance forever, or advance it rapidly."
   },
   {
    "n": "Book Prison",
    "a": "Action",
    "sp": 0,
    "d": "Until released",
    "t": "Trap a creature as words in an illusory book (Magic save)."
   },
   {
    "n": "Restoration Light",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Restore objects in an area to their basic, original structure."
   },
   {
    "n": "Favorable Physics",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Physics favors you: enemies have disadvantage on physical attacks against you."
   },
   {
    "n": "Absolute Learning",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Learn anything instantly, or make something impossible for others to learn."
   },
   {
    "n": "Wonders",
    "a": "Ritual (1 day)",
    "sp": 0,
    "d": "Varies",
    "t": "Create near-divine wonders, even an object that briefly wields a Uniqueness."
   },
   {
    "n": "True Analysis",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see the essence of things, so deceit and illusions fail against you."
   },
   {
    "n": "Spirit World Mentor",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hold partial authority over the Spirit World. Your Divine Kingdom is Mechanical Heaven."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Weight of Civilization",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Crush a creature under civilization's weight: 15d10 bludgeoning damage and restrained (Strength save for half and not restrained)."
   },
   {
    "n": "History Projection",
    "a": "Reaction",
    "sp": 15,
    "d": "Instant",
    "t": "Project scenes of human history to block one attack, even a flood of knowledge."
   },
   {
    "n": "Living History",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Pull creatures into a scene of history (Mind save). On a failure, they're incapacitated, living through it."
   },
   {
    "n": "Deny Technology",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Enemies you choose within 100 miles can't use technology properly."
   },
   {
    "n": "Civilization Miracle",
    "a": "Ritual (1 hour)",
    "sp": 15,
    "d": "Varies",
    "t": "Achieve what a core part of civilization does: cleanse corruption from a city the way sanitation does, rebuild a ruined city in a day, or speed up or block all transport in a region."
   },
   {
    "n": "Education",
    "a": "Action",
    "sp": 15,
    "d": "1 day",
    "t": "Raise an ally's Mind by 4."
   },
   {
    "n": "Inspiration",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Inspire your allies: they have advantage on all rolls."
   },
   {
    "n": "Mathematical Maze",
    "a": "Action",
    "sp": 15,
    "d": "Until escaped",
    "t": "Trap a creature in a maze of mathematics. It makes a Mind save at the end of each turn to escape."
   },
   {
    "n": "Image of Civilization",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "In your Mythical Creature Form, you resist all damage and allies within 300 ft gain +2 to all rolls.",
    "f": 4,
    "fn": "Mythical Creature Form"
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Manufacturing",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Create almost any device you can imagine, even supernatural or far-future technology such as fusion power or mecha, using temporary substitutes when you lack materials."
   },
   {
    "n": "Permanent Creation",
    "a": "Ritual (1 day)",
    "sp": 10,
    "d": "Permanent",
    "t": "Make one of your Manufactured devices permanent."
   },
   {
    "n": "Principles",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Bend a physical principle in a 1-mile area. Choose one: fire burns without flame (invisible fire, 12d10 damage), frost feels warm, the ground stops bearing weight (everyone falls), or gravity weakens so things float."
   },
   {
    "n": "Analysis",
    "a": "Bonus Action",
    "sp": 10,
    "d": "Instant",
    "t": "See the true essence of a creature, even an Angel: learn all its powers and weaknesses."
   },
   {
    "n": "Mentor",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Teach a creature a skill in one minute, giving it proficiency."
   },
   {
    "n": "Learning",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You learn any skill at a single glance."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete being of information, an image of civilization (no Sanity cost).",
    "f": 4
   },
   {
    "n": "Steam Body",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "u": "Once per round",
    "t": "While in Mythical Creature Form, dissolve into pale-white steam to avoid an attack, then reform."
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Knowledge Spirit",
    "a": "Action",
    "sp": 8,
    "d": "Up to 3 days",
    "t": "Turn yourself into a text or a piece of knowledge. Whoever reads or learns it makes a Mind save; on a failure, you enter its mind and can steer one of its decisions each day."
   },
   {
    "n": "Spirit World Lure",
    "a": "Action",
    "sp": 8,
    "d": "1 day",
    "t": "Lurk in the Spirit World and feed false answers to anyone who divines about you or your subject."
   },
   {
    "n": "Read the Battlefield",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Read a 1,000-ft area to learn what happened there: how strong the fight was and what auras linger."
   },
   {
    "n": "Environment Controller",
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Use your surroundings: you gain +2 to attacks and AC, and one enemy takes −2 to the same."
   },
   {
    "n": "Life Extraction",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Draw life from plants and animals within 3 miles to regain 10d8 HP, or from one creature you see: 10d8 necrotic damage (Constitution save for half), and you regain HP equal to the damage."
   },
   {
    "n": "Dissociation",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Fire a 300-ft beam that breaks things apart: 10d8 force damage (Dexterity save for half). Objects and barriers fall to pieces and lose their color."
   },
   {
    "n": "Giant Robot",
    "up": true,
    "a": "Ritual (1 day)",
    "sp": 8,
    "d": "Permanent",
    "t": "Build a mystical-mechanical hybrid or a giant robot (a Huge construct one Sequence lower than you).",
    "f": 4,
    "fn": "Alchemy"
   },
   {
    "n": "Safe Use",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You ignore the side effects of mystical items.",
    "f": 7,
    "fn": "Appraisal"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Alchemy",
    "a": "Ritual (1 day)",
    "sp": 6,
    "d": "Permanent",
    "t": "Give a creation a soul and life: a human-like machine, a golem or a construct that obeys you, one Sequence lower than you. With high-Sequence materials, your creations can fight Angels."
   },
   {
    "n": "Spirituality Gem",
    "a": "Ritual (1 day)",
    "sp": 6,
    "d": "Until used",
    "t": "Make a gem powered by life that stores 20 SP."
   },
   {
    "n": "Temporary Doll",
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Assemble a doll from nearby objects (AC 15, 40 HP, slam 2d8) that fights for you."
   },
   {
    "n": "Mechanical Body",
    "up": true,
    "a": "Ritual (1 day)",
    "sp": 6,
    "d": "Permanent",
    "t": "Rebuild a willing body with machine parts. Choose one: a built-in cannon (6d8 damage), flight (60 ft), or cybernetic eyes that see through illusions within 60 ft.",
    "f": 6,
    "fn": "Enchanted Gear"
   },
   {
    "n": "Tracking Disk",
    "up": true,
    "a": "Ritual (1 hour)",
    "sp": 6,
    "d": "Permanent",
    "t": "Make a mirror-bright disk: place an object on it to learn the location of anything linked to that object, even a Historical Projection.",
    "f": 6,
    "fn": "Sealed Artifact Crafting"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage and can control one more construct. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Solar Storm",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Draw on a solar storm you understand: 6d6 fire + lightning damage to creatures within 120 ft that you choose (Dexterity save for half)."
   },
   {
    "n": "Meteor Shower",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Steer a meteor shower onto a 30-ft area: 6d6 fire + bludgeoning damage (Dexterity save for half)."
   },
   {
    "n": "Dangerous Heavens",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Using a dangerous celestial event (such as the Blood Moon) forces a DC 15 Mind save, or you suffer a strange change (GM) and lose 2d10 Sanity."
   },
   {
    "n": "False Constellations",
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "A fake starry sky spreads over 300 ft. Astrology and divination there fail."
   },
   {
    "n": "Simulated Phenomena",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Simulate a phenomenon you understand within 300 ft, such as tides or electromagnetic disturbance: guns have disadvantage and radios fail."
   },
   {
    "n": "Star of Curses",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Fire a ray of starlight (Beyonder Attack, 120 ft) for 6d6 radiant damage. The target also makes a save: Strength or have disadvantage on attacks for 1 minute, or Constitution or take 2d6 extra necrotic damage and a visible mutation."
   },
   {
    "n": "Blessing of Stars",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Change gravity in a 30-ft area or on one creature. Heavy: half speed, Strength save or fall prone. Light: jumps go three times as far and falling creatures float."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Sealed Artifact Crafting",
    "a": "Ritual (1 week)",
    "sp": 3,
    "d": "Permanent",
    "t": "Make a Sealed Artifact from a characteristic: it holds one power of that Sequence, and its drawback is half as severe as usual. Machines can combine several pathways' powers if they don't clash. A power above your own Sequence becomes the drawback itself."
   },
   {
    "n": "Enchanted Weapon",
    "a": "Ritual (8 hours)",
    "sp": 3,
    "d": "Permanent",
    "t": "Enchant a weapon: +1 to hit and +1d6 damage of a type you choose."
   },
   {
    "n": "Enchanted Ammunition",
    "a": "Ritual (8 hours)",
    "sp": 3,
    "d": "Until used",
    "t": "Enchant 10 bullets or arrows: each deals an extra 2d6 damage."
   },
   {
    "n": "Enchanted Bomb",
    "a": "Ritual (8 hours)",
    "sp": 3,
    "d": "Until used",
    "t": "Make a bomb that deals 12d6 damage in a 20-ft radius (Dexterity save for half)."
   },
   {
    "n": "Enchanted Gear",
    "a": "Ritual (8 hours)",
    "sp": 3,
    "d": "Permanent",
    "t": "Make wearable gear that gives +1 AC or one minor power. You can carry up to 5 enchanted items."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Appraisal",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Learn exactly what a Beyonder item does, how to activate it and what its drawbacks are, with no check. You have advantage on saves against the side effects of items you've appraised. It works on ordinary objects and materials too."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Field Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on saves against heat, cold, disease and exhaustion."
   },
   {
    "n": "Simple Rituals",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Varies",
    "t": "You can barely perform rituals: a simple ritual needs a DC 15 Magic check."
   },
   {
    "n": "Archaeology",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on history, survival and ruins checks, and you know the taboos of ancient sites: traps and curses in ruins have disadvantage against you."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 2."
   },
   {
    "n": "Knowledge",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain proficiency in mechanics, chemistry and engineering checks, and a rough grasp of mysticism. To ordinary people you seem to know everything."
   },
   {
    "n": "Chemistry",
    "a": "Ritual (1 hour)",
    "sp": 0,
    "d": "Until used",
    "t": "With materials, make a flask of acid (thrown: 2d6 acid damage) or an explosive (3d6 fire damage in a 10-ft radius, Dexterity save for half)."
   },
   {
    "n": "Recall",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You perfectly remember everything you've learned or experienced, with no checks needed, and you learn new skills and languages in half the time."
   }
  ]
 },
 "wheeloffortune": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Lord of Fate",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You roam the River of Fate freely. Your prophecies come true exactly, and anyone trying to fool you must fool fate itself."
   },
   {
    "n": "Slip Through",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Line up your atoms so an attack passes through you."
   },
   {
    "n": "Probability",
    "a": "Action",
    "sp": 0,
    "d": "1 day",
    "t": "Set the odds of anything worldwide. A creature fails at everything (no save below Sequence 0), and rare disasters become near-certain."
   },
   {
    "n": "Save",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Bring back a moment no more than 3 minutes old to replace the present."
   },
   {
    "n": "Select",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Choose the outcome of any one roll."
   },
   {
    "n": "Light Cone World",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "In your Divine Kingdom, every action is a die roll that you control."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Cycle of Fate",
    "a": "Action",
    "sp": 15,
    "d": "Until broken",
    "t": "Trap creatures in a 1-mile area in a loop of time (Magic save). They relive the same hour over and over without noticing. Creatures of your Sequence cost you 1 reserve per loop. Destroying the loop's medium breaks it."
   },
   {
    "n": "Save Point",
    "a": "Ritual (10 min)",
    "sp": 15,
    "d": "1 day",
    "t": "Save the current state of an area."
   },
   {
    "n": "Reboot",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Overwrite an area with its saved state, undoing everything since (except luck gained or spent)."
   },
   {
    "n": "Embryo Reboot",
    "a": "Free",
    "sp": 0,
    "d": "Instant",
    "u": "Once ever",
    "t": "When you would die, reboot yourself into an embryo and grow back. You keep all your memories, and your Sanity returns to full."
   },
   {
    "n": "Digestion Blessing",
    "up": true,
    "a": "Action",
    "sp": 15,
    "d": "1 week",
    "t": "Bless a creature so strongly that its potion digests faster.",
    "f": 4,
    "fn": "Blessing"
   },
   {
    "n": "Hidden Fate",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Fate-reading powers can't notice anything special about your fate.",
    "f": 5,
    "fn": "Fate Shield"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "While in form",
    "t": "You become a giant serpent covered in wheel symbols. You and allies within 1 mile reroll any 1 on a d20.",
    "f": 4
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Dream Revelation",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Plant a message in the dream of a creature anywhere on your world, or speak to it through a mirror."
   },
   {
    "n": "Prophecy",
    "a": "Action",
    "sp": 10,
    "d": "Varies",
    "t": "Speak a prophecy about an event. The GM makes it come true, or something close to it. A false prophecy can come true if someone believes it and acts on it."
   },
   {
    "n": "River of Fate",
    "a": "Ritual (10 min)",
    "sp": 10,
    "d": "Instant",
    "t": "Gaze into the River of Fate for guidance toward the best outcome (DC 18 Mind check; on a failure, 6d10 psychic damage)."
   },
   {
    "n": "Connection of Fate",
    "a": "Ritual (1 hour)",
    "sp": 10,
    "d": "Permanent",
    "t": "Link a fate to an object. Store one of your powers in it and use that power through the object at any distance."
   },
   {
    "n": "Words of Fortune",
    "a": "Action",
    "sp": 10,
    "d": "Until used",
    "t": "Give a creature within 20 miles 5 Luck points, from your reserve or someone else's."
   },
   {
    "n": "Words of Misfortune",
    "a": "Action",
    "sp": 10,
    "d": "1 day",
    "t": "Curse a creature within 20 miles (Magic save). Ordinary creatures die within a day. Demigods and stronger take 12d10 damage from accidents and have disadvantage on all rolls for 1 hour."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your body is fused with the River of Fate as a complete Snake of Mercury. The first time you're attacked in each fight, you can't be hit or affected for 1 minute, and then you have advantage on all rolls for another minute.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Fate Keeper",
    "a": "Reaction",
    "sp": 8,
    "d": "Instant",
    "t": "Seal away a mad strand of fate: cancel one effect on you or an ally that would cause madness, change its fate, or make it lose control."
   },
   {
    "n": "Spiritual Baptism",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Cleanse a creature's spirit as if it were newborn: it regains all lost Sanity and all mental and fate effects on it end. Unwilling creatures make a Magic save."
   },
   {
    "n": "Disorder",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Throw a fixed fate into disorder: a guaranteed outcome, such as a prophecy or an automatic hit, becomes a normal roll."
   },
   {
    "n": "Push to Madness",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Push a creature's spirit toward madness (Mind save or lose 4d10 Sanity)."
   },
   {
    "n": "Greater Fortune",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Misfortune Field reaches 1,000 ft, Blessing gives 4 Luck points, and Deadly Misfortune deals 10d8.",
    "f": 4,
    "fn": "Misfortune Field"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Magic modifiers each increase by 1."
   },
   {
    "n": "Mercury Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your body flows like mercury: you resist bludgeoning, piercing and slashing damage, and divination and prophecy can't target you."
   },
   {
    "n": "Misfortune Field",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Until switched off",
    "t": "Enemies within 300 ft subtract 1d4 from their attack rolls and saves."
   },
   {
    "n": "Blessing",
    "a": "Action",
    "sp": 6,
    "d": "Until used",
    "t": "Give a creature within 60 ft 3 Luck points, by lending your luck or pulling its future luck into the present. Or end a curse of misfortune on it."
   },
   {
    "n": "Group Blessing",
    "a": "Action",
    "sp": 6,
    "d": "Until used",
    "t": "Spend 2 of your reserves to give 1 Luck point to every creature you choose within 150 ft."
   },
   {
    "n": "Absolute Perception",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense changes in fate, beacons and higher beings within 1 mile, and you know when you must not look at something (no Sanity loss from looking)."
   },
   {
    "n": "Deadly Misfortune",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "A creature under your Curse of Misfortune also takes 8d8 damage from a bizarre accident at the start of each of its turns (Dexterity save for half).",
    "f": 5,
    "fn": "Curse of Misfortune"
   },
   {
    "n": "Confusing Storm",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "A creature that fails its save against Psyche Storm also acts randomly on its next turn.",
    "f": 6,
    "fn": "Psyche Storm"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. Attacks against you have disadvantage, and you regain 1 Luck point each round. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Foresight",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't be surprised and have advantage on initiative. Your divination succeeds on a DC 10."
   },
   {
    "n": "Fate Shield",
    "a": "Action",
    "sp": 4,
    "d": "1 day",
    "t": "Block anyone from divining you."
   },
   {
    "n": "Curse of Misfortune",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Curse a creature within 120 ft with bad luck (Magic save). On a failure, it subtracts 1d6 from every attack roll and save."
   },
   {
    "n": "Luck Reserve",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Each time you fail a d20 roll without spending Luck, store 1 reserve (up to twice your proficiency bonus). Spend a reserve to automatically succeed on a save or make an attack miss you. Enemies have disadvantage on checks to find or track you.",
    "f": 7,
    "fn": "Luck Points"
   },
   {
    "n": "Psyche Wave",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Spread your arms to send a wave through a 30-ft radius: creatures make a Mind save or take 6d6 psychic damage and fall asleep (they wake if damaged).",
    "f": 6,
    "fn": "Psyche Storm"
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "High Spirituality",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your abilities cost 1 less SP (minimum 1), and you regain 1 SP whenever you roll a natural 20."
   },
   {
    "n": "Calamity Attraction",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You draw disasters. Once per session the GM throws a calamity at you, but you get a warning one round before it happens."
   },
   {
    "n": "Direct Calamity",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Draw a calamity onto a creature within 60 ft (Dexterity save): an accident deals 4d6 damage and knocks it prone. You have advantage on your next save against it."
   },
   {
    "n": "Psyche Storm",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Batter a creature's spirit within 60 ft (Mind save): 4d6 psychic damage, and it has disadvantage on its next attack or check."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Luck Points",
    "a": "Passive",
    "sp": 0,
    "d": "Each day",
    "t": "Lucky things keep happening to you. Once per day, when you wake, roll 1d6: you have that many Luck points (a 1 means a dry spell). Spend a Luck point after any d20 roll you make, or any attack roll against you, to reroll it."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Weapons Training",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain proficiency with firearms and simple weapons."
   },
   {
    "n": "Calculation",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on Mind checks to calculate, and +1 to hit with ranged weapons."
   },
   {
    "n": "Divination",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Instant",
    "t": "Ask one question with a DC 12 Magic check."
   },
   {
    "n": "Anti-Divination",
    "a": "Action",
    "sp": 1,
    "d": "1 hour",
    "t": "Make divination aimed at you fail."
   },
   {
    "n": "Omen Sight",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Look at a creature to learn whether misfortune is about to strike it. You also sense ominous presences within 60 ft.",
    "f": 9,
    "fn": "Spiritual Perception"
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Spiritual Perception",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see and hear spiritual things others can't, even beyond Spirit Vision, and can't be surprised. Once per session the GM may give you a brief vision of the future."
   },
   {
    "n": "Trance",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "In tense moments, make a DC 10 Mind save or spend a round in a mumbling trance. People may think you're strange."
   },
   {
    "n": "Danger Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on saves against effects triggered by looking at something. If you look at a demigod or anything greater, you lose 2d6 Sanity. You can also spend 1 SP as a Reaction when danger looms to gain advantage on your checks and saves and give attacks against you disadvantage until the start of your next turn."
   }
  ]
 },
 "mother": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Mother",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Give birth to anything, even True Deities, concepts and worlds, or bring an inanimate Uniqueness to life."
   },
   {
    "n": "Earth Rift",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Shake the land so a rift opens to the planet's core."
   },
   {
    "n": "Heart Drain",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Stab a True Deity's heart to drain its life (20d12 necrotic damage) and drag it into the earth."
   },
   {
    "n": "Endless Life",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're nearly impossible to destroy or seal, and regain 20d12 HP each turn."
   },
   {
    "n": "Living Barriers",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Grow endless barriers of wheat, flowers, mushrooms and trees, turn a city into forest, make creatures bloom into plants, or bind spirits into living statues."
   },
   {
    "n": "Healing Authority",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Fully heal any creature."
   },
   {
    "n": "Lesser Authorities",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You also hold Return (reincarnation, with the god of Death's help), Desolation, Transmutation and Harvest. Your Divine Kingdom is Bountiful Earth."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Child of Nature",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Reshape the environment to make any place livable."
   },
   {
    "n": "One with Nature",
    "a": "Bonus Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Merge with earth, forest, water, mountain or ore and travel through it at any speed."
   },
   {
    "n": "Command Nature",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Command anything natural (fire, lightning, sunlight or moonlight) as a 15d10 attack."
   },
   {
    "n": "World Creation",
    "a": "Ritual (1 day)",
    "sp": 15,
    "d": "Permanent",
    "t": "Nurture a realm of nature that you control. Enemies inside have disadvantage. It's easier to break than a Fool's realm."
   },
   {
    "n": "Overall Power",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "All your earlier powers deal 50% more damage and healing."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Becoming Female",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "You become female."
   },
   {
    "n": "Bloom",
    "a": "Ritual (1 hour)",
    "sp": 10,
    "d": "As long as you wish",
    "t": "Make up to 200 miles of land bloom: fertile soil, plentiful water, and life that thrives even in harsh conditions."
   },
   {
    "n": "Barrenness",
    "a": "Ritual (1 hour)",
    "sp": 10,
    "d": "As long as you wish",
    "t": "Turn up to 200 miles of land barren: crops fail and plants wither. Only Angel-level purification can hold it back."
   },
   {
    "n": "Desolation",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Drain life within 20 miles toward death: enemy powers deal two fewer damage dice, and undead take 12d10 damage each hour."
   },
   {
    "n": "Wide Influence",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Within 30 miles: spread toxins, push Beyonders toward losing control (lose 2d10 Sanity each hour), grow helpful plants, tame animals, or grow crops anywhere."
   },
   {
    "n": "Evil Spirit Host",
    "up": true,
    "a": "Action",
    "sp": 10,
    "d": "1 day",
    "t": "Raise every dead human within 30 miles as evil spirits of Sequence 5 up to demigod level, plus anyone within 200 miles who ate your food.",
    "f": 3,
    "fn": "Evil Spirit Transformation"
   },
   {
    "n": "Elemental Golems",
    "up": true,
    "a": "Ritual (1 day)",
    "sp": 10,
    "d": "Permanent",
    "t": "Create golems of soil, plants, lava, ore or metal, up to Sequence 3 (at most 9 demigod-level golems at once).",
    "f": 4,
    "fn": "Artificial Life"
   },
   {
    "n": "Trial of Madness",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Life Deprivation also forces a trial of madness: the target makes a Mind save or loses 6d10 Sanity.",
    "f": 3,
    "fn": "Life Deprivation"
   },
   {
    "n": "Impaling Roots",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Tree roots burst from a 300-ft area: 12d10 piercing damage (Dexterity save for half)."
   },
   {
    "n": "Mythical Creature Transformation",
    "a": "Bonus Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Become a Mythical Creature you understand. Make a DC 18 Mind save or lose 3d10 Sanity from its maddening knowledge."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become your complete form, a mass of flesh covered in wheat, mushrooms and vines (no Sanity cost). You regain 10d10 HP each turn.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Return to the Soil",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your earth and plant powers also deal necrotic damage, and undead have disadvantage on saves against them."
   },
   {
    "n": "Evil Spirit Transformation",
    "a": "Action",
    "sp": 8,
    "d": "1 day",
    "t": "Raise the dead within 6 miles as evil spirits that serve you (each a Sequence 7 spirit), along with anyone within 30 miles who ate your food."
   },
   {
    "n": "Life Deprivation",
    "a": "Free",
    "sp": 8,
    "d": "Instant",
    "u": "Once per turn",
    "t": "Force a creature you hit through a trial of death (Constitution save). On a failure, it drops to 0 HP if it has 100 HP or fewer; otherwise it takes 10d8 necrotic damage."
   },
   {
    "n": "Descending Death",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Death settles on a 300-ft area: living creatures inside lose 5d8 HP each turn."
   },
   {
    "n": "Return to Earth",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Undead within 6 miles dissolve into the earth: 10d8 radiant damage each round. Even undead with godhood last only a few rounds."
   },
   {
    "n": "Earth Coffin",
    "a": "Ritual (1 hour)",
    "sp": 8,
    "d": "Until opened",
    "t": "Seal an undead, even an Angel, in a coffin of earth."
   },
   {
    "n": "Clay Golems",
    "up": true,
    "a": "Ritual (1 day)",
    "sp": 8,
    "d": "Permanent",
    "t": "Create up to 3 soil or clay golems with Sequence 4 power.",
    "f": 5,
    "fn": "Stone Golem"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Mutation",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your hits twist the body. A creature you hit makes a Constitution save or a body part changes (it has disadvantage on attacks, or its speed is halved) and it loses 1d10 Sanity."
   },
   {
    "n": "Artificial Life",
    "a": "Ritual (1 day)",
    "sp": 6,
    "d": "Permanent",
    "t": "Use soul fragments and materials to create life: a golem with the traits of its material (a stone bird that flies, a steel golem with AC 20), one Sequence lower than you, or even a long-lived human."
   },
   {
    "n": "Creature Commanding",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Command Beyonder creatures of low intelligence within 300 ft (Mind save) and calm their madness. It doesn't work on Beyonders who have lost control.",
    "f": 7,
    "fn": "Plant and Insect Commanding"
   },
   {
    "n": "Life Aura",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Life thrives around you: allies within 60 ft regain 1d8 HP at the start of each turn.",
    "f": 8,
    "fn": "Healing Touch"
   },
   {
    "n": "Greater Healing",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Heal a creature you touch for 8d8 + your Magic modifier HP and regrow lost limbs (not Beyonders who have lost control).",
    "f": 8,
    "fn": "Healing Touch"
   },
   {
    "n": "Restore Reason",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Use Soul Suture to briefly restore reason to a Beyonder who has lost control.",
    "f": 8,
    "fn": "Soul Suture"
   },
   {
    "n": "Creature Transformation",
    "up": true,
    "a": "Bonus Action",
    "sp": 6,
    "d": "10 minutes",
    "t": "Become a supernatural creature without godhood whose lore and anatomy you understand (use its stat block). Your creations can now have souls.",
    "f": 5,
    "fn": "Borrowed Shape"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage and regain 4d8 HP each turn. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Nourished by Earth",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "While you touch soil, you need no food or water."
   },
   {
    "n": "Earth Spikes",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Stone spikes burst from a 15-ft area: 6d6 piercing damage (Dexterity save for half)."
   },
   {
    "n": "Earth Wall",
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Raise a wall of earth up to 60 ft long."
   },
   {
    "n": "Underground Travel",
    "a": "Bonus Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "Soften the ground and sink in, traveling through it at your speed. Creatures touching you come along."
   },
   {
    "n": "Swamp",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Turn the ground under a creature within 100 ft into swamp (Strength save). On a failure it's restrained and sinking; after 2 failures it's buried."
   },
   {
    "n": "Wrath of Nature",
    "a": "Ritual (10 min)",
    "sp": 4,
    "d": "1 day",
    "t": "Mark up to 50 enemies. Dangers in the environment turn against them: the GM rolls for accidents that deal 4d6 damage."
   },
   {
    "n": "Child of the Oak",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Grow a protective skin of stone or bark: +3 AC."
   },
   {
    "n": "Stone Golem",
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Build a stone golem (AC 17, 60 HP, slam 2d10) that fights for you."
   },
   {
    "n": "Bear Form",
    "a": "Bonus Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "Become a giant bear: Large size, +2 Strength, 30 temporary HP, and two claw attacks (2d6 each)."
   },
   {
    "n": "Borrowed Shape",
    "a": "Bonus Action",
    "sp": 4,
    "d": "10 minutes",
    "t": "Take the shape of a creature from your advancement ritual, without its powers."
   },
   {
    "n": "Bursting Vines",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Vines erupt under a creature: 6d6 piercing damage and restrained (Dexterity save for half and not restrained).",
    "f": 7,
    "fn": "Seed Catalyzation"
   },
   {
    "n": "Toxic Hair",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Thrown hair bursts into fire and black toxin in a 10-ft radius: 4d6 fire + 4d6 poison damage (Dexterity save for half).",
    "f": 6,
    "fn": "Poison Creation"
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Cross-breeding",
    "a": "Ritual (1 day)",
    "sp": 3,
    "d": "Permanent",
    "t": "Combine animals, plants or objects into a new species with one useful trait, such as an apple that cures a poison or a guard plant (AC 13, 30 HP, vine attack 2d6). Beyonder ingredients can add a magical trait (GM). Your creations have no souls yet."
   },
   {
    "n": "Poison Creation",
    "a": "Bonus Action",
    "sp": 1,
    "d": "Your next 3 hits",
    "t": "Coat your weapon or hair in toxin: your next 3 hits deal an extra 2d6 poison damage, and the target makes a Constitution save or is poisoned for 1 minute. You're immune to your own poisons."
   },
   {
    "n": "Life Knowledge",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on medicine and biology checks, and any healing you give rolls 2 extra dice.",
    "f": 8,
    "fn": "Healing Touch"
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Seed Catalyzation",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Release a seed's stored life at once. Vines burst across a 15-ft area within 30 ft: creatures make a Strength save or are restrained, and the area is difficult terrain. Mutated seeds also deal 2d6 piercing damage."
   },
   {
    "n": "Wither Plant",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Touch a plant creature to drain it: 3d6 damage."
   },
   {
    "n": "Fast Growth",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "Instant",
    "t": "Speed the growth of plants within 100 ft."
   },
   {
    "n": "Plant and Insect Commanding",
    "a": "Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Command plants and insects within 100 ft to do simple tasks."
   },
   {
    "n": "Insect Swarm",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Send insects to swarm a creature: 2d4 piercing damage each turn and disadvantage on checks to keep concentration."
   },
   {
    "n": "Weather Ritual",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "1 day",
    "t": "Clear the sky or call rain over a 1-mile area."
   },
   {
    "n": "Healing the Land",
    "up": true,
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Cure disease in plants, animals or the land itself: heal a field or purify blighted soil.",
    "f": 8,
    "fn": "Treatment"
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Medical Spirit Vision",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "See every injury, disease and poison in a creature. Without it, spotting a hidden illness takes a DC 12 Mind check."
   },
   {
    "n": "Healing Touch",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Press a glowing palm to a wound: the creature regains 1d8 + your Magic modifier HP."
   },
   {
    "n": "Surgery",
    "a": "Ritual (1 hour)",
    "sp": 1,
    "d": "Permanent",
    "t": "Reattach a severed limb or transplant an organ."
   },
   {
    "n": "Treatment",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Cure one disease or poison on a creature you touch, including illness caused by corruption, or stop its bleeding."
   },
   {
    "n": "Restful Care",
    "a": "Ritual (1 hour)",
    "sp": 1,
    "d": "Instant",
    "t": "Remove one level of exhaustion from a creature you care for."
   },
   {
    "n": "Soul Suture",
    "a": "Ritual (10 min)",
    "sp": 1,
    "d": "Instant",
    "t": "On a willing creature, sew up the wounds of its soul: it regains 2d6 Sanity and one curse or corruption is removed. With practice, cut away an emotion or desire."
   },
   {
    "n": "Soul Severing",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Cut at the soul of a willing or helpless creature: 3d6 psychic damage."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Constitution modifiers each increase by 1."
   },
   {
    "n": "Farming Proficiency",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're proficient with farm tools as weapons (sickle 1d6, pitchfork 1d8) and have advantage on checks about plants, seeds and crops. Crops you tend yield double."
   },
   {
    "n": "Weather Forecasting",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Read the clouds and wind to predict tomorrow's weather. The GM tells you."
   }
  ]
 },
 "moon": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Social modifiers each increase by 1."
   },
   {
    "n": "Moon Phases",
    "a": "Action",
    "sp": 0,
    "d": "1 day",
    "t": "Choose the moon over the world. Blood: the Spirit World merges with reality. Crimson: dark magic deals four extra dice. Silver: Crimson powers fail. Full: life flourishes and emotions calm. Waning: darkness deepens."
   },
   {
    "n": "Cosmic Summoning",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Call truly terrifying beings from the cosmos."
   },
   {
    "n": "Eternal Beauty and Life",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You live forever. As an Action, create or alter life, heal anything, cleanse corruption, or add or remove centuries of life."
   },
   {
    "n": "Source of Spirituality",
    "a": "Action",
    "sp": 0,
    "d": "1 day",
    "t": "Stop a group's spirituality from recovering, or make it erupt so they lose all their SP."
   },
   {
    "n": "Blood Command",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can command any creature through its blood."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Becoming Female",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "You become female and stop aging."
   },
   {
    "n": "Divine Beauty",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Lower-Sequence creatures that see you lose 2d10 Sanity and must succeed on a Mind save to attack you (with disadvantage in darkness). Even Great Old Ones may hesitate."
   },
   {
    "n": "Command Life",
    "a": "Action",
    "sp": 15,
    "d": "1 day",
    "t": "Command plants, animals, humans and supernatural creatures within 100 miles. Lower beings get no save and can't refuse your summons."
   },
   {
    "n": "Silver Moon",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "A silver moon over 10 miles: enemies can't use Moon or Crimson powers."
   },
   {
    "n": "Blood Moon",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "A blood moon over 10 miles: allies regain 15 SP each round."
   },
   {
    "n": "Moonlight Merge",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "Instant",
    "t": "Dissolve into crimson light and appear anywhere the moon shines.",
    "f": 5,
    "fn": "Flash"
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Life",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Heal a living creature of anything: it regains all its HP and every condition ends."
   },
   {
    "n": "Regrowth",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can regrow your whole body from ashes or a single drop of blood."
   },
   {
    "n": "Lifespan",
    "a": "Action",
    "sp": 10,
    "d": "Permanent",
    "t": "Lengthen or shorten a creature's lifespan by 2d10 years, or give life to land the size of a city."
   },
   {
    "n": "Life Change",
    "a": "Action",
    "sp": 10,
    "d": "1 minute",
    "t": "Grant a willing creature a burst of power (+4 to one ability and two extra damage dice). An unwilling creature makes a Constitution save or is twisted for 12d10 necrotic damage."
   },
   {
    "n": "Cleansing Growth",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Cleanse filth and corrosion in a 300-ft area."
   },
   {
    "n": "Spirituality Control",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "A creature within 10 miles regains or loses 20 SP, or its spirituality destabilizes (Magic save or it can't use powers until its next turn)."
   },
   {
    "n": "Spiritual Rain",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Allies within 10 miles regain 5 SP at the start of each of their turns."
   },
   {
    "n": "Moon Mastery",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Moonlight Transformation works without moonlight, you can open up to 3 summoning doors at once in moonlight, your bat wings can blot out the sky for 10 miles, and you can call crimson moonlight anywhere you know and speak through it.",
    "f": 5,
    "fn": "Moonlight Transformation"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete humanoid with a phantom moon on its back, red eyes and bat wings (no Sanity cost). You fly at 120 ft and resist all damage, and your summons gain +2 to all rolls.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Door of Summoning",
    "a": "Action",
    "sp": 8,
    "d": "5 minutes",
    "t": "Raise a misty, rune-covered door and call a Spirit World creature about as strong as you or a little stronger. Roll a d20: on a 1, it breaks the contract and turns on you. Negotiating a longer contract is possible. Summoning an illusion requires its full honorific name."
   },
   {
    "n": "Channel Through the Door",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Use a summoned being's power directly through the open door."
   },
   {
    "n": "Contract Summoning",
    "a": "Ritual (1 hour)",
    "sp": 8,
    "d": "Permanent",
    "t": "Contract an Angel (or, with an altar and ceremony, a True Deity) to summon when needed. On a natural 1, something from the dark cosmos answers instead (GM)."
   },
   {
    "n": "Bat Wing Isolation",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "10 minutes",
    "t": "Huge bat wings wrap a 300-ft area in darkness cut off from the world: nothing can see in, scry or teleport in.",
    "f": 7,
    "fn": "Wings of Darkness"
   },
   {
    "n": "Crimson Moon",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "A crimson full moon nourishes life within 1 mile: allies' life and plant powers deal two extra dice. You can smell blood within 1 mile.",
    "f": 5,
    "fn": "Full Moon"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Demigod Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +20 ft speed. You sense creatures within 300 ft by their spirituality, regrow lost eyes and limbs in a minute, and live about 1,000 years. A critical hit to your heart deals double damage."
   },
   {
    "n": "Nature Interaction",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Interacting with nature replaces all ritual materials and preparation: rituals take a single Action."
   },
   {
    "n": "Spirituality Flood",
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Flood the area with spirituality: corpses within 300 ft rise as zombies under your control, and you have advantage on Mind checks."
   },
   {
    "n": "Blood Moon Mark",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "Instant",
    "t": "A full Blood Moon glows on your forehead to power a great summoning."
   },
   {
    "n": "Moon Paper Figurine",
    "a": "Reaction",
    "sp": 6,
    "d": "Instant",
    "t": "Swap places with a paper figure made of moonlight: take no damage from one attack, or ignore one effect on your soul."
   },
   {
    "n": "Gaze of Darkness",
    "a": "Action",
    "sp": 6,
    "d": "Until released",
    "t": "Look at a creature within 300 ft (Magic save): its eye appears in your hand. As a Bonus Action, bind it in solid darkness (restrained). As an Action, crush the eye: 8d8 necrotic damage (Constitution save for half). The eye regrows."
   },
   {
    "n": "Illusory Bats",
    "a": "Reaction",
    "sp": 6,
    "d": "Instant",
    "t": "When hit, split into a swarm of half-real bats: take half damage. You reform unless every bat is destroyed (an area attack that deals 50 or more damage). In moonlight form, curses on you are halved and you can chant while moving."
   },
   {
    "n": "Howl",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A howl in a 60-ft cone freezes the blood: 8d8 cold damage, and speed drops to 0 until their next turn (Constitution save for half and no slow)."
   },
   {
    "n": "Great Shackles",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Until escaped",
    "t": "Your Abyss Shackles can lift and restrain even Huge creatures.",
    "f": 7,
    "fn": "Abyss Shackles"
   },
   {
    "n": "Blood Moon Arrows",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Fire 3 crimson arrows within 300 ft (Beyonder Attack each): 4d8 necrotic damage each."
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage, fly at 60 ft, and regain 4d8 HP each turn. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Afterimages",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +10 ft speed and regain 2d6 HP at the start of each turn. When you move at least 20 ft on your turn, attacks against you have disadvantage until your next turn."
   },
   {
    "n": "Full Moon",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Raise a full moon over 300 ft: enemies weak in spiritual matters have disadvantage on Magic saves, and death and spiritual powers deal one extra die. You're immune to its effects."
   },
   {
    "n": "Moonless Dark",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Remove the moonlight over 300 ft: spiritual experts lose their Spirit Vision and spiritual bonuses."
   },
   {
    "n": "Moonlight Transformation",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 minute",
    "t": "In moonlight, become pale-red moonlight. You're immune to all damage except blows to your heart (a called shot with disadvantage, or a critical hit), and you can pass through gaps and reform."
   },
   {
    "n": "Flash",
    "a": "Bonus Action",
    "sp": 2,
    "d": "Instant",
    "t": "Teleport to a moonlit spot within 300 ft."
   },
   {
    "n": "Stronger Potions",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your potions deal one extra die, and Anti-Smell also hides your spirituality.",
    "f": 6,
    "fn": "Potion Crafting"
   },
   {
    "n": "Darkness Spells",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your darkness spells deal one extra die, and you have advantage on saves against nightmares.",
    "f": 7,
    "fn": "Bat Swarm"
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Heightened Senses",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +10 ft speed. You hear heartbeats, so you know when a creature within 30 ft lies, and you can track by scent. Overwhelming smells force a Constitution save or you have disadvantage on Mind checks."
   },
   {
    "n": "Spiritual Materials",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can identify any spiritual material, and your remedies can now cure terminal illness."
   },
   {
    "n": "Potion Crafting",
    "a": "Ritual (1 hour)",
    "sp": 0,
    "d": "Until used",
    "u": "3/long rest",
    "t": "Brew one of the potions below. Drinking more than 2 in a single fight risks a clash between them (GM)."
   },
   {
    "n": "Potion: Solar Water",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Thrown 30 ft: 4d6 radiant damage, doubled against undead and vampires."
   },
   {
    "n": "Potion: Dragon's Breath",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Drink and spit fire in a 15-ft cone: 4d6 fire damage (Dexterity save for half)."
   },
   {
    "n": "Potion: Invisibility",
    "a": "Action",
    "sp": 0,
    "d": "10 minutes",
    "t": "Drink to become invisible until you attack."
   },
   {
    "n": "Potion: Anti-Smell",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "No one can track you by scent."
   },
   {
    "n": "Potion: Anti-Dream",
    "a": "Action",
    "sp": 0,
    "d": "8 hours",
    "t": "You can't be pulled into a dream."
   },
   {
    "n": "Potion: Shadow",
    "a": "Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Move through shadows up to 60 ft each turn."
   },
   {
    "n": "Perfume: Animal Friend",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Ordinary animals won't attack you."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Vampire Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain darkvision out to 120 ft and regain 1d6 HP at the start of each turn (not in sunlight). You live about 300 years and must drink blood each week. In sunlight you have disadvantage on attacks and checks, and radiant damage and purification deal double damage to you."
   },
   {
    "n": "Wings of Darkness",
    "a": "Bonus Action",
    "sp": 2,
    "d": "Until end of turn",
    "t": "Huge illusory bat wings let you fly 40 ft this turn, and your speed increases by 20 ft."
   },
   {
    "n": "Bat Swarm",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Release a swarm of illusory bats into a 10-ft cube: creatures inside take 2d6 piercing damage each turn."
   },
   {
    "n": "Black Gas",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Release bat-shaped black gas that heavily obscures a 15-ft area."
   },
   {
    "n": "Quiet Black Flame",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Spread a silent black flame: 2d6 fire damage to creatures in a 10-ft area each turn, spreading to nearby flammables."
   },
   {
    "n": "Corrosive Claw",
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Your nails grow rune-covered claws: 1d8 + Dexterity slashing + 1d6 acid damage. They cut steel and ignore natural armor such as scales and hide."
   },
   {
    "n": "Abyss Shackles",
    "a": "Action",
    "sp": 2,
    "d": "Until escaped",
    "t": "Chains of shadow bind a creature within 60 ft (Strength save). It escapes with a Strength check against your Beyonder DC."
   },
   {
    "n": "The Embrace",
    "a": "Ritual (1 hour)",
    "sp": 2,
    "d": "Permanent",
    "t": "Give excess Beyonder Characteristics to a willing human to turn them into a Vampire (Sequence 7 Moon)."
   },
   {
    "n": "Blood Servant",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "Permanent",
    "t": "Make a willing or helpless creature your Blood Servant: it gains +1 Constitution and immunity to disease (even terminal illness is cured), and it can never disobey you."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Beast Instinct",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Beasts have disadvantage on attacks against you."
   },
   {
    "n": "Animal Senses",
    "a": "Action",
    "sp": 1,
    "d": "1 hour",
    "t": "Read an animal's thoughts, speak with it, or borrow its senses."
   },
   {
    "n": "Predator's Glare",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Frighten a beast that can see you (Mind save). On a failure it submits to you."
   },
   {
    "n": "Taming",
    "a": "Ritual (1 week)",
    "sp": 1,
    "d": "Permanent",
    "t": "Tame an unusual animal or Beyonder creature of Sequence 7 or lower as a loyal companion, or help an animal survive a potion and become a Beyonder creature."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Magic modifiers each increase by 1."
   },
   {
    "n": "Poison Resistance",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You resist poison damage and have advantage on saves against poison."
   },
   {
    "n": "Health Sight",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Spirit Vision shows a creature's overall health."
   },
   {
    "n": "Healing Draught",
    "a": "Ritual (10 min)",
    "sp": 0,
    "d": "Until used",
    "u": "Proficiency bonus/day",
    "t": "Brew a remedy from herbs and animal parts: drinking it restores 2d4 + 2 HP and stops bleeding. You can also slow (not cure) a terminal illness."
   },
   {
    "n": "Vigor Tonic",
    "a": "Ritual (10 min)",
    "sp": 0,
    "d": "10 minutes after drinking",
    "u": "Proficiency bonus/day",
    "t": "Brew a tonic that gives +1 on Strength and Dexterity checks and +10 ft speed."
   },
   {
    "n": "Green Thumb",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on checks to grow and cultivate plants."
   }
  ]
 },
 "abyss": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Authorities of the Abyss",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Use any of your authorities (Degeneration, Corruption, Filth, Toxins, Desire, Curses, Deviants, Body, Malice, Flames, Corrosion) as a 20d12 power."
   },
   {
    "n": "Malice Incarnation",
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Become a pool of malice. Travel with a creature almost anywhere and strike it from within: your attacks ignore its armor."
   },
   {
    "n": "Abyss of the Heart",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Divine Kingdom is the Abyss itself, existing both in the world and in every heart."
   },
   {
    "n": "Face of Fear and Desire",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Each creature sees you as what it fears or craves most: it makes a Mind save each turn or is frightened or charmed."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Summon Filth",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Summon filth, corruption, corrosion or flames over a 300-ft area: 15d10 damage."
   },
   {
    "n": "Contaminating Presence",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Angels of your Sequence that see you or come within 60 ft lose 2d10 Sanity each round, unless they have Sun-like purification."
   },
   {
    "n": "The Corroder",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your corrosion builds up: your powers deal extra damage to barriers and objects equal to the damage they dealt last round, and after 3 rounds your ongoing effects ignore resistance."
   },
   {
    "n": "Flames of the Abyss",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "Abyssal fire fills a 300-ft area: 15d10 fire + poison + necrotic damage. Fire immunity only blocks the fire part."
   },
   {
    "n": "Overall Power",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "All your earlier powers deal one extra die."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "While in form",
    "t": "Your form is a nightmare from a world of filth: creatures within 300 ft make a Constitution save each turn or are poisoned and lose 1d10 Sanity.",
    "f": 4
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Malice",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures within 60 ft make a Mind save at the start of their turn or are frightened; if they fail by 5 or more, their mind goes blank and they're incapacitated. You can't be charmed."
   },
   {
    "n": "Seed of Malice",
    "a": "Action",
    "sp": 10,
    "d": "Permanent",
    "t": "Plant a seed in a creature you touch, or one that heard your Corrupting Word (Magic save). If you die, you revive from it within a day, killing the host. Each malicious act the host commits costs it 2d10 Sanity."
   },
   {
    "n": "Blood Sovereign",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Command the blood of creatures within 10 miles: they bleed from every orifice for 12d10 necrotic damage (Constitution save for half)."
   },
   {
    "n": "Blood Reformation",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You reform from a single drop of your blood within an hour. Your blood corrodes whatever it touches."
   },
   {
    "n": "Overall Power",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "All your earlier powers deal one extra die."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete creature of congealed blood (no Sanity cost) and resist all damage.",
    "f": 4
   },
   {
    "n": "Liquefy",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "u": "Once per round",
    "t": "While in Mythical Creature Form, liquefy to take no damage from one attack, then pull yourself back together."
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Corrupting Word",
    "a": "Action",
    "sp": 8,
    "d": "1 week",
    "t": "Speak a corrupting word to a creature within 1,000 ft (Mind save): 10d8 psychic damage and 3d10 Sanity loss, and it stays contaminated (disadvantage on Mind saves) for a week."
   },
   {
    "n": "Distant Voice",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Send your voice into the mind of a creature you're connected to, at any distance, and use Desire Control or a Corrupting Word through it."
   },
   {
    "n": "Preemptive Word",
    "a": "Reaction",
    "sp": 8,
    "d": "Instant",
    "t": "When you sense danger coming, strike its source with words before it strikes you."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity and Magic modifiers each increase by 1."
   },
   {
    "n": "Demon",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +2 AC and +20 ft speed. Your spells deal one extra die."
   },
   {
    "n": "Mental Erosion",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures you choose within 300 ft make a Mind save each minute or lose 1d6 Sanity."
   },
   {
    "n": "Acid Swamp",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Turn a 30-ft area into an acid swamp: 8d8 acid damage and difficult terrain."
   },
   {
    "n": "Hellfire",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Flames in a 20-ft radius: 8d8 fire damage. Fire resistance doesn't help."
   },
   {
    "n": "Corrosive Fog",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "A 60-ft fog that deals 6d8 acid damage to creatures inside each turn."
   },
   {
    "n": "Filthy Illusion",
    "a": "Action",
    "sp": 6,
    "d": "Its next turn",
    "t": "A creature makes a Mind save or attacks one of its allies."
   },
   {
    "n": "Abyss-Free Projection",
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "u": "1/day",
    "t": "Summon a Devil projection without needing the Abyss."
   },
   {
    "n": "Sharp Premonition",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're warned one round before an ambush or deadly plan against you is set in motion.",
    "f": 6,
    "fn": "Danger Premonition"
   },
   {
    "n": "Foul Word: Confusion",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "A creature makes a Mind save or is confused.",
    "f": 6,
    "fn": "Foul Word: Slow"
   },
   {
    "n": "Foul Word: Sloth",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "A creature makes a Mind save or moves at half speed and can't take reactions.",
    "f": 6,
    "fn": "Foul Word: Slow"
   },
   {
    "n": "Foul Word: Blasphemy",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "One holy power in sight fails (Magic save by its user).",
    "f": 6,
    "fn": "Foul Word: Corruption"
   },
   {
    "n": "Foul Word: Malice",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "One sentence turns all creatures within 300 ft against each other (Mind save).",
    "f": 6,
    "fn": "Foul Word: Corruption"
   },
   {
    "n": "Delusions",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Until it succeeds",
    "t": "With your voice, a glance or a gesture, drag a creature, or everyone within 60 ft, into delusions (Mind save). Each victim is incapacitated and loses 2d10 Sanity each turn until it succeeds on the save.",
    "f": 5,
    "fn": "Desire Control"
   },
   {
    "n": "Partial Form",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Turn one part of your body into its Mythical Creature form for good, gaining a strange effect chosen with the GM (for example, a horn that sees through illusions)."
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release your full incomplete form and resist all damage. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Desire Apostle Trait",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Work with your GM to create a new trait of your own. Two examples: Shadow-Shifting: as a Reaction for 4 SP, melt into shadow and reappear within 60 ft, taking no damage. Desire Symbiosis: while a linked creature's desire lives on, you drop to 1 HP instead of 0 (1/long rest)."
   },
   {
    "n": "Desire Control",
    "a": "Action",
    "sp": 4,
    "d": "Varies",
    "t": "Seize on a creature within 120 ft that's showing strong emotion (Mind save). On a failure choose one: it loses 2d10 Sanity, loses control of its next turn, loses track of time (incapacitated for 1 minute), or takes 6d6 psychic damage from a surge of desire."
   },
   {
    "n": "Mental Shock",
    "a": "Action",
    "sp": 4,
    "d": "Until your next turn",
    "u": "1/short rest",
    "t": "Ignite your horns to force emotions into a creature within 120 ft: 6d6 psychic damage with no attack roll or save, and it's frightened or charmed (your choice)."
   },
   {
    "n": "Desire Incarnation",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Become a black liquid of dark desires. You resist all damage and can slip through gaps, and creatures you touch make a Mind save or lose 1d10 Sanity."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Devil Bloodline",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Choose one Devil trait with the GM. Spirit Shift: as a Bonus Action for 3 SP, become incorporeal for 1 minute. Skin Disguise: ritually wear a victim's skin to take its exact look and voice."
   },
   {
    "n": "Devil's Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +2 AC and +10 ft speed. You're immune to poison and fear, resist fire, and have advantage on saves against curses."
   },
   {
    "n": "Danger Premonition",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "The moment anyone makes a plan that could kill or injure you, you know who made it and where they are. Such a creature can't surprise you."
   },
   {
    "n": "Strike First",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "u": "Once per round",
    "t": "When a creature attacks you, make one attack against it first."
   },
   {
    "n": "Devil Transformation",
    "a": "Bonus Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Become a 10-ft Devil with goat horns and bat wings wreathed in blue flame: Large size, +2 Strength, flying speed 60 ft, 10 temporary HP each round, and you automatically break free of restraints."
   },
   {
    "n": "Sulfur Fireballs",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Throw 3 exploding balls of poisonous blue fire within 120 ft (10 in Devil form): each deals 2d6 fire + 1d6 poison damage on a hit (Beyonder Attack)."
   },
   {
    "n": "Sword of Lava",
    "a": "Bonus Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Wield a flaming scimitar: 2d8 slashing + 2d6 fire damage. It cleaves stone."
   },
   {
    "n": "Flame Cage",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Build a 10-ft cage of solid blue fire that can even catch bullets. Touching it deals 3d6 fire damage."
   },
   {
    "n": "Toxic Vapor",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "A 20-ft cloud of poison vapor: 4d6 poison damage (Constitution save for half)."
   },
   {
    "n": "Foul Word: Slow",
    "a": "Action",
    "sp": 3,
    "d": "Until the end of their next turn",
    "t": "Creatures within 25 ft make a Constitution save or are stunned."
   },
   {
    "n": "Foul Word: Die",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "An invisible hand crushes a creature's heart (Constitution save): 6d6 necrotic damage, and it drops to 0 HP if this leaves it with fewer than 20 HP."
   },
   {
    "n": "Foul Word: Corruption",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Black liquid coats a 20-ft area and bursts: 4d6 necrotic damage and 1d6 Sanity loss (Constitution save for half and no Sanity loss)."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Relentless",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "u": "1/long rest",
    "t": "When you drop to 0 HP, you can keep fighting for one more round before falling unconscious."
   },
   {
    "n": "Devil Worship",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You know the rituals of Devil worship. Each kill in a distinctive killing series (of people with degraded behavior) earns 1 Favor; spend Favor to reroll any d20."
   },
   {
    "n": "Devil Projection",
    "a": "Ritual (10 min)",
    "sp": 2,
    "d": "1 hour",
    "t": "After a series of 3 or more kills, speak foul words to summon a Devil's projection from the Abyss (a Sequence 7 Devil) that obeys you. A higher-ranked projection requires a DC 15 Social check, or it acts on its own."
   },
   {
    "n": "Interference",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Divination and spirit channeling aimed at you fail on a d20 roll of 1–10."
   },
   {
    "n": "Gift: Black Smoke",
    "up": true,
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Release black smoke that heavily obscures a 15-ft area. All your demonic gifts also deal one extra die.",
    "f": 8,
    "fn": "Demonic Attributes"
   },
   {
    "n": "Gift: Chameleon Skin",
    "up": true,
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Blend into your surroundings: you're invisible while you don't move.",
    "f": 8,
    "fn": "Demonic Attributes"
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Cold Calm",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't be frightened and have advantage on saves against charm and emotion effects."
   },
   {
    "n": "Demonic Attributes",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Entering this Sequence changes your body in inhuman ways and gives you two or three devil spell-like powers. They differ from devil to devil, so work each one out with your GM (as a guide: an Action, 1 SP, about 2d6 damage or one condition with a save). Some devils wield poisonous flame, some cast weak curses in the Language of Foulness, some breathe toxic black smoke. The most common power is Slowness, shown below; the other gifts listed here are examples to start from."
   },
   {
    "n": "Gift: Poison Flame",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Hurl poisonous flame at a creature within 30 ft: 2d6 fire damage, and it makes a Constitution save or is poisoned for 1 minute."
   },
   {
    "n": "Gift: Foul Curse",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Curse a creature within 30 ft in the Language of Foulness: 1d8 necrotic damage and disadvantage on its next roll."
   },
   {
    "n": "Gift: Slowness",
    "a": "Action",
    "sp": 1,
    "d": "Until your next turn",
    "t": "Raise your arms, then slam both palms downward at a creature within 30 ft (Strength save). On a failure it sinks as if its wings had been snapped: its speed is halved, it can't take Reactions, and a flying creature drops to the ground."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Constitution modifiers each increase by 1."
   },
   {
    "n": "Criminal's Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on initiative. When you act on a dark impulse, you gain +1 to that attack."
   },
   {
    "n": "Criminal Proficiency",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're proficient with every weapon, from daggers to machine guns. Your attacks are critical hits on a 19–20 against a creature that hasn't acted yet in the fight."
   }
  ]
 },
 "chained": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Lord of Curses",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can complete any curse, make targets suffer without knowing why, and load your burdens onto enemies. You can't be cursed without a strong direct link."
   },
   {
    "n": "King of Deviants",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Become any Deviant and use its powers. All Deviants are suppressed before you, and lesser ones may become your servants."
   },
   {
    "n": "Temperance",
    "a": "Action",
    "sp": 0,
    "d": "Until released",
    "t": "Seal away madness, desires, objects, creatures or Beyonder Characteristics."
   },
   {
    "n": "Sever the Spirit World",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Cut reality off from the Spirit World so powers that depend on it fail, or do the reverse and make creatures abandon all restraint."
   },
   {
    "n": "Lord of Objects",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You control all objects, aware or not. Your Divine Kingdom is Thorn Paradise."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Deviants",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Twist creatures you choose within 100 miles into Deviants (Constitution save): werewolves, zombies or puppets under your control. When it ends, they lose control."
   },
   {
    "n": "True Form",
    "a": "Bonus Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Reveal your Abomination form of slick arms, skulls, eyes and fanged tongues. Creatures that see you lose 4d10 Sanity (Mind save for half), and your arms seal off a 1-mile area so no one can leave."
   },
   {
    "n": "Abomination's Roar",
    "a": "Action",
    "sp": 0,
    "d": "1 round",
    "t": "While in True Form, roar: everyone within 100 miles who hears it is stunned, their minds blank."
   },
   {
    "n": "Undetectable Curse",
    "a": "Action",
    "sp": 15,
    "d": "Instant",
    "t": "A curse even Saints can't detect strikes through any connection: the target dies if it has fewer than 100 HP; otherwise it takes 15d10 necrotic damage."
   },
   {
    "n": "Layered Barriers",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Twist spirituality into layers that hold a creature in place (restrained)."
   },
   {
    "n": "Spirit World Cut-off",
    "a": "Action",
    "sp": 15,
    "d": "1 hour",
    "t": "Flood an area with black liquid that slowly cuts it off from the Spirit World."
   },
   {
    "n": "Freeze Spirituality",
    "a": "Action",
    "sp": 15,
    "d": "1 minute",
    "t": "Silently freeze a creature's spirituality: it can't use powers."
   },
   {
    "n": "Evil Abomination",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Everything within 1 mile withers. Each hour, minds in that range make a Mind save or die, mutate or turn on their allies.",
    "f": 2,
    "fn": "Bane"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "While in form",
    "t": "Your form is a grotesque tree dripping black liquid. Creatures within 300 ft make a Constitution save each turn or turn into werewolves or zombies.",
    "f": 4
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Magic modifiers each increase by 1."
   },
   {
    "n": "Dwelling Place",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're bound to one object that represents your restraint. While it survives, you can't truly die: you reform from it in a day."
   },
   {
    "n": "Bane",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Creatures within 60 ft, or that see you, make a Mind save each turn or lose 2d10 Sanity. Weak creatures (Sequence 5 or lower) may lose control instantly."
   },
   {
    "n": "Spirit Strike",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Strike a spirit directly: 12d10 psychic damage."
   },
   {
    "n": "Cold Draft",
    "a": "Bonus Action",
    "sp": 4,
    "d": "Instant",
    "t": "Inhale a cold draft that drags a hidden creature's spirit out: invisibility and possession end."
   },
   {
    "n": "Distant Curse",
    "a": "Action",
    "sp": 10,
    "d": "Instant",
    "t": "Knowing a creature's name and key details, curse it through a doll at any distance: 12d10 necrotic damage, or it dies if it has fewer than 40 HP (Magic save for half). The land around you becomes warped and tainted."
   },
   {
    "n": "Transfiguration Curse",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "As long as you choose",
    "t": "Transform up to 6 creatures reflected in your eyes at once, for as long as you like. Limbs left behind keep some of their Beyonder powers.",
    "f": 3
   },
   {
    "n": "History",
    "a": "Action",
    "sp": 10,
    "d": "10 minutes",
    "t": "Enter the Historical Void through your vessel (but not before its era)."
   },
   {
    "n": "Counter History",
    "a": "Reaction",
    "sp": 10,
    "d": "Instant",
    "t": "End one Fool-pathway History power you can see."
   },
   {
    "n": "Spirit World Revival",
    "up": true,
    "a": "Ritual (1 day)",
    "sp": 10,
    "d": "Permanent",
    "t": "Prepare to revive in the Spirit World as a Spirit World creature if you die.",
    "f": 5,
    "fn": "Wraith Resurrection"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete form of invisible curses, shaped like the item from your ritual (no Sanity cost). Creatures that see it are cursed: disadvantage on all rolls.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind modifier increases by 1."
   },
   {
    "n": "Silent Curse Brewing",
    "a": "Passive",
    "sp": 0,
    "d": "While silent",
    "t": "For each round you stay completely silent, your next curse gains +1 to its DC (up to +10)."
   },
   {
    "n": "Transfiguration Curse",
    "a": "Action",
    "sp": 8,
    "d": "1 hour",
    "t": "A silent scream turns a creature or object within 1,000 ft into something harmless (Magic save). It loses its powers, and the curse carries over to linked bodies such as Mirror Selves."
   },
   {
    "n": "Source of Curses",
    "up": true,
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "1 day",
    "t": "Your linked curses no longer require hurting yourself (doing so still adds +2 to the DC). Through a medium, you can banish a creature, hold it in place (paralyzed), or put it to sleep.",
    "f": 4
   },
   {
    "n": "Living Cursed Artifact",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Possess an object.",
    "f": 5,
    "fn": "Wraith Possession"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Magic modifiers each increase by 1."
   },
   {
    "n": "Demigod Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You resist all damage except radiant, and can block unwanted images and memories from surfacing in your mind."
   },
   {
    "n": "Source of Curses",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "1 day",
    "t": "After possessing a creature, or with its hair or blood, become a puppet linked to it. Damage you deal to yourself is also dealt to it, and damage it takes is dealt to you."
   },
   {
    "n": "Poltergeist",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Awaken every lifeless object within 300 ft: windows become bullets (8d8 piercing damage in a 30-ft area), clothes crush their wearers (6d8, Constitution save for half), and guns and machines turn on their users. It even works on ownerless Sealed Artifacts and demigods' gear."
   },
   {
    "n": "Performance",
    "a": "Bonus Action",
    "sp": 6,
    "d": "10 minutes",
    "t": "Act out one of your earlier roles (Prisoner, Lunatic, Werewolf, Zombie or Wraith). That role's powers deal two extra dice; as a Wraith, you can even possess a Sealed Artifact."
   },
   {
    "n": "Objectification",
    "a": "Bonus Action",
    "sp": 0,
    "d": "Until you end it",
    "t": "Become a true puppet: you can't lose Sanity, but you can only act through prepared curses or puppets."
   },
   {
    "n": "Seal Madness",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "Instant",
    "t": "Touch a willing creature to seal its madness away: it regains 3d10 Sanity."
   },
   {
    "n": "Evil Spirit Form",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your wraith form becomes an Evil Spirit: your spirit powers gain +2, and your psychic attacks deal an extra 2d8.",
    "f": 5,
    "fn": "Wraith Transformation"
   },
   {
    "n": "Restrain Convergence",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on saves against the pull of Convergence.",
    "f": 9,
    "fn": "Binding"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form shaped by your self-image (for example, a demigod mummy). You resist all damage. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Wraith Transformation",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 hour",
    "t": "Become a phantom of spirit and flesh. Non-magical weapons can't hurt you, you're immune to poison and ordinary fire, and you survive losing your head. Psychic attacks deal no damage to you. Radiant and lightning damage are doubled."
   },
   {
    "n": "Reflect Psychic Attack",
    "a": "Reaction",
    "sp": 2,
    "d": "Instant",
    "t": "While in wraith form, turn a psychic attack back on its source."
   },
   {
    "n": "Spirit Powers",
    "a": "Passive",
    "sp": 0,
    "d": "While a wraith",
    "t": "You pass through walls, fly at 60 ft, see in the dark to 120 ft, hide in mirrors, and can step into or out of the Spirit World as an Action."
   },
   {
    "n": "Wraith Invisibility",
    "a": "Bonus Action",
    "sp": 2,
    "d": "10 minutes",
    "t": "Become invisible to Sequence 5 and lower, even to Spirit Vision. Scent and Spirit Body Threads can still reveal you."
   },
   {
    "n": "Wraith Shriek",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "A piercing scream in a 300-ft radius: creatures make a Mind save or take 6d6 psychic damage and are stunned until the end of their next turn (half damage and not stunned on a success)."
   },
   {
    "n": "Wraith Possession",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Force your way into a creature's spirit (Mind save; it repeats the save each turn). You control it with all your powers. If the body is killed, you're unharmed."
   },
   {
    "n": "Mirror Blink",
    "a": "Bonus Action",
    "sp": 2,
    "d": "Instant",
    "t": "Jump between reflective surfaces (mirrors, coins, ice, eyes) up to 1,000 ft apart."
   },
   {
    "n": "Vengeful Entanglement",
    "a": "Action",
    "sp": 4,
    "d": "Until the end of its next turn",
    "t": "Summon a swarm of undead to pin a creature (Strength save or paralyzed)."
   },
   {
    "n": "Wraith Resurrection",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "u": "1/week",
    "t": "When you die, you rise again as a Wraith within a minute, unless your soul is destroyed or laid to rest."
   },
   {
    "n": "Spirit Senses",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Once a day, ask the Spirit World one divination question for free. You can sense whether a living person entered a room in the last 6 months."
   },
   {
    "n": "Wraith Ice",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Your ice powers work in wraith form: fire near-invisible icicles for 4d6 piercing + cold damage, or make reflective surfaces for Mirror Blink.",
    "f": 6,
    "fn": "Freezing Touch"
   },
   {
    "n": "Anti-Divination",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Divination of you now shows only a see-through face lost in darkness.",
    "f": 7
   },
   {
    "n": "Soul Hunger",
    "a": "Passive",
    "sp": 0,
    "d": "Each full moon",
    "t": "On each full Crimson Moon, consume 3 souls or have disadvantage on everything for a day. Feeding costs 2d10 Sanity."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Zombie Transformation",
    "a": "Bonus Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Become a zombie with steel-hard flesh: +3 AC, immunity to fire, poison and drowning, and resistance to non-magical damage. Only a critical hit, or 20 or more damage to your head in one round, can drop you below 1 HP. Radiant and psychic damage deal double damage to you."
   },
   {
    "n": "Zombie Strength",
    "a": "Passive",
    "sp": 0,
    "d": "While a zombie",
    "t": "In zombie form you gain +2 Strength and +20 ft speed. When a hit drops a creature to 0 HP, you can make another attack."
   },
   {
    "n": "Freezing Touch",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Touch a creature: 4d6 cold damage, and its speed drops to 0 until its next turn (Constitution save for half and no slow)."
   },
   {
    "n": "Ice Prison",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Encase a creature within 30 ft in ice (Strength save or restrained)."
   },
   {
    "n": "Ice Wall",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Raise a wall of ice up to 30 ft long."
   },
   {
    "n": "Slick Ice",
    "a": "Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Coat a 20-ft area in ice: creatures make a Dexterity save or fall prone."
   },
   {
    "n": "Wither Explosion",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "The air bursts into black wisps in a 20-ft radius: 8d6 necrotic damage (Constitution save for half)."
   },
   {
    "n": "Rotting Aura",
    "a": "Bonus Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Your hits deal an extra 1d6 necrotic damage, and plants near you wither."
   },
   {
    "n": "Sludge",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Spread sludge over a 15-ft area: creatures inside move at half speed and take −2 to attack rolls."
   },
   {
    "n": "Raise the Dead",
    "a": "Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Raise up to 3 corpses within 30 ft as zombies that obey you."
   },
   {
    "n": "Command Ghosts",
    "a": "Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Take command of a ghost (Mind save)."
   },
   {
    "n": "Hunger Curse",
    "a": "Passive",
    "sp": 0,
    "d": "Each full moon",
    "t": "You crave warm flesh. On each full Crimson Moon, holding back leaves you incapacitated; giving in costs 3d10 Sanity."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Dexterity modifier increases by 1."
   },
   {
    "n": "Werewolf Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +10 ft speed, regain 1d6 HP at the start of each turn, and resist fire."
   },
   {
    "n": "Werewolf Transformation",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Grow fur and claws (or just claws). Claws and bite deal 1d10 + Strength slashing + 1d6 poison damage, count as Beyonder weapons, and tear thin steel. Your speed increases by 20 ft. Radiant damage from Sun-domain powers deals double damage to you."
   },
   {
    "n": "Unkillable",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "u": "1/long rest",
    "t": "When you drop to 0 HP, you drop to 1 HP instead. You can regrow teeth."
   },
   {
    "n": "Werewolf Kin",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "A creature poisoned by your bite three times in one day (Constitution save each time) becomes a werewolf puppet under your control for a day, then usually dies."
   },
   {
    "n": "Dark Horror",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Heavy, frosty darkness seeps into a creature within 60 ft (Mind save). On a failure it's frightened and its speed drops by 10 ft."
   },
   {
    "n": "Repel Light",
    "a": "Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Deepen the darkness in a 30-ft area enough to drive off dim light and moonlight."
   },
   {
    "n": "Anti-Divination",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Divination aimed at you only shows a figure covered in black fur."
   },
   {
    "n": "Crimson Moon Curse",
    "a": "Passive",
    "sp": 0,
    "d": "Each full moon",
    "t": "On each full Crimson Moon, make a DC 14 Mind save or lose 2d10 Sanity and feel compelled to hunt. Some Sealed Artifacts give advantage on this save."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Bound Soul",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Divination and spirit channeling about you have disadvantage, and the GM gives only vague answers."
   },
   {
    "n": "Berserk",
    "a": "Bonus Action",
    "sp": 1,
    "d": "1 minute",
    "t": "Let your desires run wild: +2 to melee attack and damage rolls, +10 ft speed, resistance to bludgeoning, piercing and slashing damage, and immunity to effects that change your thoughts. While berserk you can't perform rituals or divination."
   },
   {
    "n": "The Curse",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Bursts of desire wear on you: each time a Berserk ends, you lose 1d4 Sanity, and your Sanity can't be restored above 90."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Constitution modifiers each increase by 1."
   },
   {
    "n": "Prisoner's Body",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on Mind checks to notice danger."
   },
   {
    "n": "Binding",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Reason holds your madness in check: you have advantage on saves against charm, frenzy, madness and anything that would make you lose control."
   },
   {
    "n": "Criminal Knowledge",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're proficient with improvised weapons (1d6) and lockpicking, and have advantage on checks to escape confinement, dig tunnels and handle explosives."
   }
  ]
 },
 "blackemperor": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Social modifiers each increase by 1."
   },
   {
    "n": "Autocrat",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hold Distortion, Exploit, Definition and Strata, and you can build a working order anywhere, even in dead places."
   },
   {
    "n": "Absolute Distortion",
    "a": "Reaction",
    "sp": 0,
    "d": "Instant",
    "t": "Bend Spirit Body Threads, scramble a teleport, swap a substitute with the real body, stop a Sealed Artifact from activating, or make onlookers see a second in the past."
   },
   {
    "n": "Order's Resurrection",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "When destroyed, you revive in one of your mausoleums. Only the birth of a new Black Emperor or of The Anarchy can stop it."
   },
   {
    "n": "Disorder",
    "a": "Action",
    "sp": 0,
    "d": "1 hour",
    "t": "Throw rules and concepts into chaos, or push a creature's thoughts into uncontrollable disorder (no save below Sequence 0)."
   },
   {
    "n": "Order Hell",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Divine Kingdom is Order Hell, also called False Law Heaven."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Distortion and Definition",
    "a": "Reaction",
    "sp": 15,
    "d": "Instant",
    "t": "Redefine order to suit you: decide what counts as a substitute, the 'original body', a bribe or 'corrupted'. For example, swap yourself with an imagined substitute so an attack hits nothing, or declare an enemy corrupted so your powers treat it that way."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social and Magic modifiers each increase by 1."
   },
   {
    "n": "Entropy",
    "a": "Passive",
    "sp": 0,
    "d": "While fighting you",
    "t": "Each round an enemy fights you, it gains 1 Entropy. At 3, its powers misfire on a d20 roll of 1–5. At 6, it's confused. At 10, it makes a Constitution save or falls apart and dies. Entropy can also target the environment or rules."
   },
   {
    "n": "Endless Leap",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "A single jump can carry you anywhere you can see, even to the moon.",
    "f": 4,
    "fn": "Exploit"
   },
   {
    "n": "Superior",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can grow to Gargantuan size, and your voice carries 10 miles.",
    "f": 3
   },
   {
    "n": "Bend Authority",
    "up": true,
    "a": "Reaction",
    "sp": 10,
    "d": "Instant",
    "t": "Bend a rule created by an authority, such as twisting a battlefield rule or redirecting a Planeswalker's changes.",
    "f": 6,
    "fn": "Distort Attack"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete giant black baboon with nine arms and a dark crown (no Sanity cost): 9 attacks per turn (2d10 each) and resistance to all damage.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Superior",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your rightful place becomes a weapon: lower-Sequence creatures and subordinates who hear your voice make a Mind save or bow and obey."
   },
   {
    "n": "Giant Stature",
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Grow to Huge size: +4 Strength and 15-ft reach."
   },
   {
    "n": "Frenzy",
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Stir up chaos. At the start of each of your turns, roll a d6 for yourself (1: one power fails; 2–6: one power deals two extra dice) and a d6 for each enemy (1–4: its next power misfires or turns harmless; 5–6: no change)."
   },
   {
    "n": "Bend Projectile",
    "up": true,
    "a": "Reaction",
    "sp": 8,
    "d": "Instant",
    "t": "Bend a projectile's path in flight so it hits a new target.",
    "f": 6,
    "fn": "Distort Attack"
   },
   {
    "n": "Forward Compulsion",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Twist a creature's intent to move forward (Mind save): on a failure, it can't stop charging in a straight line each turn.",
    "f": 6,
    "fn": "Distort Words"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Social modifiers each increase by 1."
   },
   {
    "n": "Exploit",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Stretch or cut short a state: extend a jump into floating or flight (60 ft), extend an ally's buff, or cut short an effect on an enemy."
   },
   {
    "n": "Bestowment",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Inflict a state on a creature within 300 ft (Mind save): greed (it thinks only of money), impatience, loss of the will to fight (incapacitated), or sluggishness (half speed, no reactions)."
   },
   {
    "n": "Magnify",
    "a": "Free",
    "sp": 6,
    "d": "Instant",
    "u": "Once per round, not two turns in a row",
    "t": "Magnify one of your actions: a grab pulls a creature from up to 300 ft away, a wound becomes deadly (+8d8 damage), or a breeze becomes a hurricane (60-ft cone, 8d8). It works on powers above Sequence 4."
   },
   {
    "n": "Rule Zone",
    "a": "Action",
    "sp": 6,
    "d": "10 minutes",
    "t": "Mark out a 300-ft zone and set one rule inside, such as 'no flying', 'attacks against me have disadvantage' or 'healing is halved'. Each creature can try a Magic save once to resist it."
   },
   {
    "n": "Structural Disorder",
    "up": true,
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Disorder can now bring a building down, shrink a long distance to a few steps, or reveal the exit of a hidden space.",
    "f": 5,
    "fn": "Disorder"
   },
   {
    "n": "Magnified Bribe",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Combine a bribe with Magnify: a thrown rose hits like an earthquake (6d8 in a 20-ft radius) and applies the bribe.",
    "f": 7,
    "fn": "Bribe"
   },
   {
    "n": "Greater Distortion",
    "up": true,
    "a": "Reaction",
    "sp": 6,
    "d": "Instant",
    "t": "Turn a deadly hit into a serious one (half damage), an attack into a push, or an enemy's advance into a retreat.",
    "f": 6,
    "fn": "Distort Attack"
   },
   {
    "n": "Distortion Wall",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Raise an invisible wall from thin air (AC 20, 100 HP), limit a Marionettist's swaps to just 2 puppets, or slow a mental plague."
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage and gain +2 to all your DCs. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Disorder",
    "a": "Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Throw a creature or a 60-ft area into disorder. Attacks against you have disadvantage, and each enemy rolls a d4 on its turn and acts randomly on a 1. Inside, you can treat distances as half or double."
   },
   {
    "n": "Escape Control",
    "a": "Reaction",
    "sp": 4,
    "d": "Instant",
    "t": "End one control effect on you, such as possession, charm, a grapple or paralysis."
   },
   {
    "n": "Commanding Presence",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Lower-Sequence creatures make a Social save when they first see you. On a failure, they bow (losing their action) and obey one simple order."
   },
   {
    "n": "Distortion",
    "up": true,
    "a": "Reaction",
    "sp": 3,
    "d": "Instant",
    "t": "Your Distort Attack now reaches 120 ft and can twist two attacks per round. Your seals hold even without Weaken.",
    "f": 6,
    "fn": "Distort Attack"
   },
   {
    "n": "Moving Stairs",
    "a": "Bonus Action",
    "sp": 2,
    "d": "Instant",
    "t": "Make stairs rise to carry you, or make objects move out of your way."
   },
   {
    "n": "Shared Self",
    "a": "Action",
    "sp": 4,
    "d": "Instant",
    "t": "Distort the idea of 'self' to share a curse or illness equally with a creature (Magic save): you each suffer half."
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Physical Enhancement",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your unarmed strikes deal 2d6 + Strength damage and can damage buildings."
   },
   {
    "n": "Distort Attack",
    "a": "Reaction",
    "sp": 3,
    "d": "Instant",
    "t": "Twist an attack or power within 60 ft: it misses, flies off in a random direction, or hits another target of your choice within 10 ft of the original."
   },
   {
    "n": "Distort Words",
    "a": "Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Twist what a creature said or planned (Mind save). On a failure, it follows your twisted version, so 'split up and intercept' becomes 'split up and act alone'."
   },
   {
    "n": "Sealing",
    "a": "Action",
    "sp": 3,
    "d": "Until opened",
    "t": "Close a door to seal a room from the outside: its walls gain AC 20 and 100 HP. Opening a door can likewise unseal a sealed space."
   },
   {
    "n": "Corrosion",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Darken hearts within 30 ft (Mind save). On a failure, creatures grow greedy and irrational: disadvantage on Mind checks, and they fall for obvious bait."
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Bribe",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Offer or toss a creature a 'bribe' (anything works, accepted or not) to apply one of the effects below. A creature can carry only one of your bribes at a time."
   },
   {
    "n": "Bribe: Weaken",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "A creature within 60 ft makes a Social save. On a failure, it deals half damage, takes −2 AC, and has disadvantage on any power that would control you."
   },
   {
    "n": "Bribe: Arrogance",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "A creature within 60 ft makes a Social save. On a failure, it has disadvantage on Mind checks and saves and must take the boldest option."
   },
   {
    "n": "Bribe: Charm",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "A creature within 60 ft makes a Social save or is charmed by you. If you then succeed on a DC 20 Social check, it attacks one of its own allies once."
   },
   {
    "n": "Bribe: Connection",
    "a": "Action",
    "sp": 2,
    "d": "1 day",
    "t": "A creature within 60 ft makes a Social save. On a failure, you always know where it is and how it's doing, and can use the link for your other powers."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength modifier increases by 1."
   },
   {
    "n": "Physical Enhancement",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "What the law can't solve, force will. Your unarmed strikes deal 1d8 + Strength damage."
   },
   {
    "n": "Mental Resistance",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on Mind saves against charm, fear, persuasion and manipulation."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Mind and Social modifiers each increase by 1."
   },
   {
    "n": "Eloquence",
    "a": "Action",
    "sp": 1,
    "d": "Instant",
    "t": "Argue a point to a creature you're talking with (Mind save). On a failure, it accepts one reasonable conclusion you push, such as agreeing to a deal without haggling. You also have advantage on Social checks to persuade or negotiate."
   },
   {
    "n": "Subtle Influence",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your influence is nearly impossible to notice: a creature only realizes it was swayed if it rolls a natural 20 on its save, and even when told, it doubts it."
   },
   {
    "n": "Law Proficiency",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You have advantage on checks to find loopholes in rules, contracts and laws. You can also feed false answers to dream and spirit-channeling powers aimed at you (Social check against their DC)."
   }
  ]
 },
 "justiciar": {
  "0": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Social modifiers each increase by 1."
   },
   {
    "n": "Lord of Order",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Change the world's underlying rules, even mystical ones, remove rules, and create permanent rules for anything from a nation to a star system. Rules must be announced, and they bind you too unless you lift them."
   },
   {
    "n": "Judgment",
    "a": "Action",
    "sp": 0,
    "d": "Instant",
    "t": "Judge anyone who broke the Order, near or far: 20d12 radiant damage. Repeat violations escalate the punishment up to death."
   },
   {
    "n": "Disorder and Balance",
    "a": "Action",
    "sp": 0,
    "d": "Varies",
    "t": "Restore, calm, end or create disorder, and force balance even on reason and madness (restore any creature's Sanity)."
   },
   {
    "n": "Immunity",
    "a": "Action",
    "sp": 0,
    "d": "Permanent",
    "t": "Grant chosen people immunity from your rules."
   },
   {
    "n": "Heaven of Laws",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Your Divine Kingdom is the Ancient Court of Judgment."
   }
  ],
  "1": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Order Proxy",
    "a": "Action",
    "sp": 15,
    "d": "1 day",
    "t": "Set, change or temporarily remove a rule for a battlefield, all your enemies, a city or a small nation."
   },
   {
    "n": "Authorized Ascension",
    "a": "Bonus Action",
    "sp": 15,
    "d": "1 minute",
    "u": "Once ever",
    "t": "With proper authorization, briefly reach the power of a King of Angels. Or, at the cost of your life, become a weak Half Great Old One for one round."
   },
   {
    "n": "Order Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You read the shape of every battle: advantage on all rolls in combat. You sense distant events through changes in order, and battlefield-wide effects don't touch you unless you allow it."
   }
  ],
  "2": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution and Social modifiers each increase by 1."
   },
   {
    "n": "Balance",
    "a": "Action",
    "sp": 10,
    "d": "Until the fight ends",
    "t": "Split the battlefield into separate zones with roughly balanced forces. No one, not even an Angel or Planeswalker, can join another zone. A creature that tips the balance too far is pushed out for 1d10 rounds."
   },
   {
    "n": "Even Match",
    "a": "Action",
    "sp": 10,
    "d": "Up to 1 minute",
    "t": "In a one-on-one fight, set an enemy's Sequence equal to yours. Against much stronger enemies it lasts fewer rounds."
   },
   {
    "n": "Sense Imbalance",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense imbalance within 10 miles, which reveals concealed and invisible creatures to you."
   },
   {
    "n": "Laws",
    "a": "Action",
    "sp": 10,
    "d": "1 hour",
    "t": "Enact a law over 10 miles that applies up to 3 prohibitions or boosts at once, such as 'this battlefield is a land of light where depravity has no footing'."
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 0,
    "d": "1 minute",
    "t": "Become a complete giant brass pillar inscribed with rules (no Sanity cost). Creatures below Sequence 2 get no save against the rules you speak.",
    "f": 4
   }
  ],
  "3": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Disorder Sense",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You sense and track disorder within 1 mile, such as chaotic powers, curses and loss of control."
   },
   {
    "n": "Calm Disorder",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Calm a chaotic area: ongoing chaos effects in it end."
   },
   {
    "n": "Sword of Judgment",
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Pass judgment on a disorderly creature anywhere you can sense it: 10d8 radiant damage with no attack roll or save, plus 5d8 more if it badly broke order."
   },
   {
    "n": "Leap to Judgment",
    "a": "Bonus Action",
    "sp": 4,
    "d": "Instant",
    "t": "Use the order around you to leap instantly to a creature you've judged."
   },
   {
    "n": "Cut Away Disorder",
    "a": "Reaction",
    "sp": 8,
    "d": "Instant",
    "t": "Cut away a disorderly effect on yourself, such as a curse or a transformation."
   },
   {
    "n": "Balancing",
    "a": "Action",
    "sp": 8,
    "d": "1 minute",
    "t": "Split the battlefield into two zones that creatures can't cross. It may collapse early (GM)."
   },
   {
    "n": "Imperative: Eternal Peace",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "'All the dead will receive eternal peace': undead in the area take 10d8 radiant damage each turn.",
    "f": 4,
    "fn": "Imperative"
   },
   {
    "n": "Imperative: Illusion Grows",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "'Truth recedes here, while Illusion grows stronger': illusions in the area become partly real.",
    "f": 4,
    "fn": "Imperative"
   },
   {
    "n": "Metropolis Jurisdiction",
    "up": true,
    "a": "Action",
    "sp": 8,
    "d": "Instant",
    "t": "Your jurisdiction covers a whole metropolis, and you can teleport to any familiar place in it.",
    "f": 8,
    "fn": "Jurisdiction"
   },
   {
    "n": "Greater Verdicts",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can ban Marionettes or concealment, Exile becomes a hurricane at the target (8d8 damage), and Deprivation strips up to 3 powers.",
    "f": 6,
    "fn": "Verdicts"
   },
   {
    "n": "Mythical Creature Form",
    "up": true,
    "a": "Bonus Action",
    "sp": 8,
    "d": "1 minute",
    "t": "When the form ends, make a DC 12 Mind save or lose 1d10 Sanity.",
    "f": 4
   },
   {
    "n": "Hear Prayers",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You hear prayers that use your honorific name, and you can answer them."
   }
  ],
  "4": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social and Magic modifiers each increase by 1."
   },
   {
    "n": "Imperative",
    "a": "Action",
    "sp": 6,
    "d": "Up to 15 minutes",
    "t": "Set a broad rule over 1 mile for up to 15 minutes, or a strong one over 300 ft for 1 minute. Examples: 'Weaken Mysticism, Enhance Reality' (all Beyonder powers deal half damage, ordinary weapons deal two extra dice), the reverse, 'Levitate', or 'Bullets crawl' (ranged attacks have disadvantage)."
   },
   {
    "n": "Contract",
    "a": "Ritual (10 min)",
    "sp": 6,
    "d": "Until fulfilled",
    "t": "Draw up a contract enforced by Order itself. A creature that signs it can't act against its terms (no save), and the paper vanishes into the world's rules."
   },
   {
    "n": "Deprivation",
    "a": "Action",
    "sp": 6,
    "d": "1 hour",
    "t": "Strip one Beyonder power from a creature within 300 ft. It can't be dodged: creatures of your Sequence or lower get no save; higher ones make a Magic save."
   },
   {
    "n": "Execution",
    "a": "Action",
    "sp": 6,
    "d": "Instant",
    "t": "Swing your right fist down: a creature you can see takes 8d8 force damage."
   },
   {
    "n": "Confining Grip",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Loosely clench your left hand: a creature you can see is restrained (Strength save)."
   },
   {
    "n": "Intimidating Gaze",
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Root a creature in place with your gaze: its speed is 0 (Mind save)."
   },
   {
    "n": "Exile to the Void",
    "up": true,
    "a": "Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Throw a creature into an unknown void (Magic save). It stays there for up to 1 minute, repeating the save at the end of each of its turns, and takes 4d8 force damage when it returns.",
    "f": 6,
    "fn": "Verdict: Exile"
   },
   {
    "n": "Supernatural Intuition",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You see who is a Beyonder and their Sequence (concealment can hide only the Sequence), and the colors of their powers, so you can pick exactly which one Deprivation strips.",
    "f": 8,
    "fn": "Investigator's Senses"
   },
   {
    "n": "Prohibition",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "You can now also ban all contact with the outside, the use of substitutes, or Marionette swaps.",
    "f": 6,
    "fn": "Verdict: Prohibition"
   },
   {
    "n": "Mythical Creature Form",
    "a": "Bonus Action",
    "sp": 6,
    "d": "1 minute",
    "t": "Release an incomplete form. You resist all damage and gain +2 to your DCs. When it ends, make a DC 15 Mind save or lose 2d10 Sanity."
   }
  ],
  "5": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Constitution modifier increases by 1."
   },
   {
    "n": "Self-Restraint",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're immune to truth serums, hypnosis and interrogation powers, and have advantage on saves against mind reading and charm. You can sense a Demoness's threads or a contract being altered."
   },
   {
    "n": "Punishment",
    "a": "Bonus Action",
    "sp": 4,
    "d": "1 minute",
    "t": "Mark a creature that attacked or hindered you, an outsider, a lawbreaker, or an object binding you. You glow like dawn and deal an extra 2d6 radiant damage to it. While it can see you, it's frightened (Mind save each turn)."
   },
   {
    "n": "Dreadful Authority",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Lower-Sequence creatures within 30 ft move at half speed and must succeed on a Mind save to disobey a one-word command from you.",
    "f": 9,
    "fn": "Authority"
   },
   {
    "n": "Stacked Prohibitions",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "Each time you repeat a Prohibition, its save DC rises by 2.",
    "f": 6,
    "fn": "Verdict: Prohibition"
   },
   {
    "n": "Violators Will Be Punished",
    "a": "Free",
    "sp": 0,
    "d": "1 minute",
    "t": "Declare it: your attacks deal an extra 1d6 damage against creatures breaking your rules."
   },
   {
    "n": "Verdict: Death",
    "up": true,
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Your Death charge can target an existing wound: an extra 2d6 necrotic damage, and that wound can't heal until a long rest.",
    "f": 6
   }
  ],
  "6": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Verdicts",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You speak rules in Ancient Hermes. Unless noted, each Verdict below takes an Action, costs 3 SP and lasts 1 minute in a 60-ft area."
   },
   {
    "n": "Verdict: Prohibition",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Declare 'Flight is prohibited here!' (or floating, teleporting or invisibility). Sequence 6 and lower get no save; stronger creatures make a Magic save each turn. A ban on a creature type, such as Wraiths, pushes them out of the area instead (Magic save)."
   },
   {
    "n": "Verdict: Imprison",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Seal a creature within 60 ft in transparent walls and thick liquid: it's paralyzed, even if it's a spirit (Strength save each turn). Say 'Release' to end it early."
   },
   {
    "n": "Verdict: Confinement",
    "a": "Action",
    "sp": 3,
    "d": "1 minute",
    "t": "Create an invisible 30-ft cell that spirits can't cross. A creature that swaps out with a substitute reappears still inside it. It can also seal a room."
   },
   {
    "n": "Verdict: Death",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Charge up to 60 ft in a straight line at unstoppable speed and strike a chosen spot: +4d6 damage on the hit."
   },
   {
    "n": "Verdict: Flog",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "An invisible whip strikes a creature within 60 ft: 4d6 slashing damage."
   },
   {
    "n": "Verdict: Exile",
    "a": "Action",
    "sp": 3,
    "d": "Instant",
    "t": "Blast creatures in a 15-ft cone 60 ft away (Strength save), spirits included."
   },
   {
    "n": "Maintain Secrecy",
    "a": "Action",
    "sp": 3,
    "d": "1 hour",
    "t": "Meet a creature's eyes (Mind save): on a failure, it keeps the secret you name and obeys one order."
   },
   {
    "n": "Authority",
    "up": true,
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "People avoid your gaze: creatures have disadvantage on Social checks against you. Your jurisdiction can grow to the size of a great city.",
    "f": 9
   }
  ],
  "7": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Magic modifier increases by 1."
   },
   {
    "n": "Illusory Torture Device",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Summon a spectral tool such as a branding iron and touch a creature: 3d6 psychic damage to its spirit, ignoring armor and physical resistance."
   },
   {
    "n": "Psychic Lashing",
    "a": "Bonus Action",
    "sp": 2,
    "d": "1 minute",
    "t": "Wrap your weapon in illusory lightning: your hits deal an extra 1d6 lightning damage and harm spirits and incorporeal creatures normally."
   },
   {
    "n": "Psychic Piercing",
    "a": "Action",
    "sp": 2,
    "d": "Instant",
    "t": "Lightning shoots from your eyes at a creature within 15 ft: 5d6 psychic damage to its soul (Constitution save for half)."
   },
   {
    "n": "Whip of Pain",
    "a": "Action",
    "sp": 2,
    "d": "1 minute",
    "t": "A barbed whip of pain lashes a creature's mind within 60 ft (Mind save). On a failure, it takes 2d6 psychic damage at the start of each turn and falls prone; it repeats the save each turn."
   },
   {
    "n": "Demolitions",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You're proficient with explosives and all weapons."
   },
   {
    "n": "Demolition Charge",
    "a": "Ritual (10 min)",
    "sp": 0,
    "d": "Until triggered",
    "t": "Set a charge that explodes for 4d6 damage in a 20-ft radius."
   }
  ],
  "8": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Strength and Dexterity modifiers each increase by 1."
   },
   {
    "n": "Investigator's Senses",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You can't be surprised, you know when you're being watched, and you sense evil, disorder or madness within 30 ft."
   },
   {
    "n": "Hunter's Sense",
    "a": "Bonus Action",
    "sp": 1,
    "d": "10 minutes",
    "t": "Sense the direction of a creature you're searching for within 1 mile."
   },
   {
    "n": "Jurisdiction",
    "a": "Ritual (1 day)",
    "sp": 1,
    "d": "Permanent",
    "t": "Claim an area the size of a small town as your jurisdiction (five times larger with an official appointment). Inside it you gain +1 to all d20 rolls (+2 once you know it well and its people trust you), and you know whenever a Beyonder power is used there."
   },
   {
    "n": "Recognition",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You never forget a face, even one seen in a photo or sketch, and can sense the direction of any person you've memorized within 1 mile. You never get lost on a route you've walked."
   },
   {
    "n": "Weapon Proficiency",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You gain +1 to hit with pistols, shotguns and other firearms."
   }
  ],
  "9": [
   {
    "n": "Ability Increase",
    "a": "Passive",
    "sp": 0,
    "d": "Permanent",
    "t": "Your Social modifier increases by 1."
   },
   {
    "n": "Order",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "You uphold order by instinct. You're proficient with simple and martial weapons and have advantage on initiative when protecting others or enforcing a rule."
   },
   {
    "n": "Authority",
    "a": "Passive",
    "sp": 0,
    "d": "Always",
    "t": "People tend to believe and obey you: advantage on Social checks to command or intimidate."
   },
   {
    "n": "Daunting Presence",
    "a": "Action",
    "sp": 1,
    "d": "Its next attack",
    "t": "A hostile creature within 30 ft loses confidence (Mind save): it has disadvantage on its next attack."
   }
  ]
 }
};
