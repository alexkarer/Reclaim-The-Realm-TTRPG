# RtR Version 3: Progress

Tracks what is done and what is still missing for v3. The reasoning behind the rules is in `design_decisions.md`.

- ✅ done
- 🟡 started, but not finished
- ❌ not started
- ❔ undecided, first decide if we want it

When something is finished: tick it here, and update the overview if a whole page or step is done.

## Roadmap

| Step | Topic | Status |
|---|---|---|
| 1 | [Concentration rules](#step-1-concentration-rules) | ✅ |
| 2 | [Combat section](#step-2-combat-section) | 🟡 |
| 3 | [Player classes](#step-3-player-classes) | ❌ |
| 4 | [NPCs and npc-generator](#step-4-npcs-and-npc-generator) | ❌ |
| 5 | [Adventure rules](#step-5-adventure-rules) | ❌ |
| 6 | [Finish started content and Basic Rules](#step-6-finish-started-content-and-basic-rules) | 🟡 |
| 7 | [Clean up old rules](#step-7-clean-up-old-rules) | ❌ |
| 8 | [Foundry](#step-8-foundry) | ❌ |

## Overview

### Player Rules

| Page | Status | What is missing | Step |
|---|---|---|---|
| Creating a Character | ✅ | | |
| Species | 🟡 | Traits, more species | 6 |
| Character Origin | 🟡 | Finishing touches | 6 |
| Classes | 🟡 | General explanation is there, the classes themselves are missing | 3 |
| Attributes and Skills | ✅ | Small leftovers | 6 |
| Character Values | ✅ | | |
| Perks and Abilities | ✅ | The perks themselves come with the classes | 3 |
| Equipment | ✅ | Text for supplies. Crafting and magic items move to the Rules Reference | 6 |
| Party Origin | ❌ | Everything | 6 |
| Getting Stronger | ✅ | | |
| Exhaustion and Resting | 🟡 | Extended Long Rest activities (only Work exists) | 6 |
| Injuries and Death | 🟡 | Injury tables, resurrection | 6 |
| Casting Spells | 🟡 | Charge and ritual spells are undecided | 1 |
| Spell Failures | 🟡 | 2 table entries, effects for most disciplines | 6 |

### Rules Reference

| Page | Status | What is missing | Step |
|---|---|---|---|
| Introduction | ✅ | | |
| Core Gameplay | ✅ | | |
| Adventuring | ❌ | Everything | 5 |
| Travel | ❌ | Everything | 5 |
| Riftlands Travel | ❌ | Everything | 5 |
| Adventuring Hazards | ❌ | Everything | 5 |
| Combat | ❌ | Everything | 2 |
| Combat Round | ✅ | | |
| Movement | 🟡 | Abilities are listed, explanation is missing | 2 |
| Abilities | 🟡 | Standard Abilities are listed, explanations are missing | 2 |
| Status Effects | ❌ | Everything | 2 |
| Crafting and Magic Items (new page) | ❌ | Everything | 6 |
| Appendix, Useful Tables | ❌ | Everything | 6 |
| Chase Rules | ❌ | Everything | 5 |

### Other pages

| Page | Status | What is missing | Step |
|---|---|---|---|
| Basic Rules | ❌ | Everything, only notes so far | 6 |
| Classes | ❌ | Still shows the old rules | 3 |
| Techniques | ✅ | 26 techniques, more will be added | 6 |
| Spells | ✅ | 43 spells, Earthquake is unfinished, more will be added | 6 |
| Equipment | ✅ | More items will be added | 6 |

### Migration from the old rules

| Content | Status | Not migrated yet |
|---|---|---|
| Spells | 🟡 | Lightning Spark, Shield of Faith, Steal Soul, Mutate, Quicken |
| Techniques | 🟡 | Anticipate, Tag Team, Bodyguard, Cut of the Retreat, Shield Throw, Impale, Parry Stance, Break Neck, Masterful Prediction, Execute, Onslaught |
| Weapons, shields, armour | ✅ | |
| Other items | ✅ | |
| Ammunition | 🟡 | Armour-piercing Arrow, Armour-piercing Bolt |
| Crafting | ❌ | All |
| Class Core Abilities | ❌ | All 6 classes |
| Perks | ❌ | All 118 old perks, folded into one Perk Tree per class |
| Class techniques | ❌ | Removed in v3. Useful ones can return as a technique, spell or Perk |
| Status effects | ❌ | All |
| Combat rules | ❌ | All |
| Travel and hazards | ❌ | All |
| Hybrid Abilities | ✅ | Removed on purpose, see [step 6](#spells) |

Compared by name, so something on this list may already exist under a new name or may not be wanted anymore.

---

## Step 1: Concentration rules

- ✅ Define Concentration
    - ✅ 9 spells have the [CONCENTRATION] tag and an AP cost
    - ✅ Rules text on the Casting Spells page
    - ✅ Replace [CONCENTRATION TEST] with [CON] [SPELL TEST] and remove the keyword
    - ✅ Clean up the [CONCENTRATION] keyword text
    - ✅ Show the cost next to the duration, with its own `concentration` field in the JSON
- ❌ Check the costs during playtesting, e.g. if [CONCENTRATION] 1 is enough for Sanctuary and Fly
- ❔ Charge X: similar to Concentration, has to spend X AP to cast the spell but it can be done over multiple turns, while concentrating
- ❔ Ritual: multiple people can cast the spell together
    - Charge and Ritual may not be part of the first version. Their sections stay empty until then

## Step 2: Combat section

### Combat Round and Initiative
- ✅ New Initiative, mainly a version of the Shadow of the Demon Lord system
    - ✅ Combat Round page: steps of a round, acting together, duration of effects, surprise
    - ✅ "Seize the Initiative" as a Standard Ability
    - ✅ Adapt texts that referred to the end of the [ROUND]: Deaths Door, [SAVE ENDS], [SAVE LOWERS], Wall Run
- ✅ Explain that one Ability always has to resolve before something else happens, unless Reaction Abilities are used
- ❌ Write the order of damage reduction into the rules (see `design_decisions.md`)
- ✅ Add missing descriptions for the [ROUND] and [ROUNDS] keywords

### Reactions
- 🟡 Reactions are regular Abilities with a special Tag. They can have any cost, and only other Reaction Abilities can be used in response to one
    - ✅ The Tag exists and is used (Evade, Parry)
    - ❌ Rules text, including when triggers can happen
- ❔ A character can only use one reaction at a time (if someone responds to it, they can't use another reaction)

### Abilities and Movement pages
- ❌ Explain the structure of an Ability in detail: targets, range, outcomes, and that crit outcomes only trigger when they are specified
- ❌ Explain that every creature has access to the Standard Abilities
- 🟡 Standard Abilities
    - ✅ Normal Move, Jump, Stand up, Dash, Escape, Running, Evade, Grapple, Seize the Initiative
    - ❌ Environment interactions, rename to: Interaction - Quick and Interaction - Regular
    - ❌ Opportunity Attack: regular attack that can be used as a reaction, only if an enemy leaves melee
- ❔ Do attacks against [TOUGHNESS], [STABILITY] or [WILLPOWER] get an equivalent to Evade?
- ❔ Shield Block can reduce damage to 0, does that fit together with Evade?
- ❔ Do DoS have an effect on Evade or Grapple? Nothing for now
- ❌ Add LOS Keyword to relevant abilities, add boolean field to ability

### Status Effects
- ❌ Rework Status Effects for v3 (remove Attacks, 1 [ROUND] as the general duration)
    - ✅ Timing and duration: handled at the start of the [ROUND]
    - Decide how conditions are removed early
    - Rework [CRIPPLED II], it is too strong
    - Remove redundant status effects
    - Replace [SAVE] and [ATTRIBUTE TEST] with [D20 TEST] in their texts
    - Clean up restrained text (Escape is already its own ability)
    - Check that they interact properly with Evade, e.g. Daze should still allow that reaction
    - Adapt the durations in spells afterwards, they are still often 2 [ROUNDS]

### Circumstances
- ❌ Rework all circumstantial bonuses so they work without Attacks (only give a DODGE bonus)
    - Only have 2 types of Cover: small/large
    - Rework concealment (potentially a d100 roll)
- ❌ Remove unneeded stuff: high ground/low ground
- ❌ Remove cosmic damage type
- ❔ Armour possibly needs a small buff, now that Evade and DoS exist
- ❌ Deaths Door should have more tension
- 🟡 You can wake up from unconscious during combat. Healing already does that, check if it is enough

## Step 3: Player classes

| Class | Core Ability | Perk Tree | Description |
|---|---|---|---|
| Fighter | ❌ | ❌ | ❌ |
| Barbarian | ❌ | ❌ | ❌ |
| Rogue | ❌ | ❌ | ❌ |
| Priest | ❌ | ❌ | ❌ |
| Mage | ❌ | ❌ | ❌ |
| Warlock | ❌ | ❌ | ❌ |

### All classes
- There are no class techniques anymore, each class only has its Core Ability and its own Perk Tree
- ❌ Go through the old class techniques and decide which ones return as a technique, spell or Perk
- ❌ Core Abilities can't be a resource for class techniques anymore and have to be something else
- ❌ Each class gets its own Perk Tree, all other Perks are folded into them
    - Show it as a tree on the website, the requirements are not clearly visible right now
    - ❔ Similarities or common branches between classes, decide during implementation
- ❔ See if the perk point system needs to be kept (probably)
- ❔ Possibly have every class have the same number of class skills per level
- ❌ Every Class gains the same amount of base skill points
- ❌ Non-spellcasting characters should have more Fate, as they are less reliant on the cosmic plane

### Barbarian
- ❌ Core Ability: Rage
    - Gained similar to now
    - Can be used to reduce damage or increase melee/thrown damage
    - Think if it can be more flavourful without being too complicated
- ❌ Rework Perk Tree
- ❌ New techniques
    - Unspent Rage: when going unconscious can take a turn, costs a lot of Rage
    - Reckless Abandon: can't dodge but gain bonuses

### Priest
- ❌ Core Ability: Tides of the Aether without class techniques
    - Works similar to now, perform beneficial actions to gain aether dice
    - Abilities that use them should interact with alignment
    - When meeting a certain amount of aether dice, potentially gain a minor passive buff
    - Simplify Aether Dice notation: AD(=) -> matching AD, AD(!) -> unique AD
- ❔ Change it to a more flavourful Faith mechanic, where you get dice when you perform/show faith
- ❌ Priest should interact the most with the Fate mechanic
- ❌ Rework Perk Tree

### Warlock
- ❌ Core Ability: stays Corruption, without class techniques
    - Basically a way to gain useful bonuses at the cost of gaining corruption
    - Corruption Limit with Mutations works the same, but find a better way to word it
- ❌ No Fate at all, but a substitute ability to gain Fate abilities/bonuses by gaining corruption
- ❌ Mutations should have some visual or mental changes when the perk is taken, where a table is rolled every time
    - Flesh out Cosmic Mutations more
    - Regeneration Mutation is a bit too strong
- ❌ Rework Perk Tree

### Fighter, Rogue, Mage
- ❌ No notes yet, start by collecting ideas

## Step 4: NPCs and npc-generator

- ❌ Define NPC strength per level: HP, damage, defenses
    - Goal: about 4 successful basic attacks to defeat an enemy of the same level (levels 1-5)
    - At level 1 they have about 21 HP on average and would need about 36
    - Tune down damage
- ❌ Update the npc-generator to the v3 rules. It doesn't compile right now, `core_values.json` is missing
- ❌ Every Martial NPC should get an Opportunity Attack
- ❌ Create more templates to create interesting NPCs and have dedicated sub-types
- ❌ Boss NPC type: grants double XP, gains a second turn before the end of the battle round. Has access to special boss abilities depending on Level, but only 1 Boss can exist at the same time
    - Second life after dropping to 0 HP, maybe with access to an extra ability
    - Spawning more enemies each round
- ❌ More interactive NPC mechanics
    - CD abilities should start on cooldown and be visible to the players
    - Triggered Abilities: reactions that happen on defined points, visible to players that a trigger exists
- ❔ Spell Power, to compare the strength of spells. Ideally just use the MANA spent, with NPCs having a mana equivalent on their data sheet

More notes: `todo_npc_generator.md`, `npc-generator/concept.md`

## Step 5: Adventure rules

### Travel
- ❌ Simplify travel distance to work more with the mechanics below
- ❌ One-day Travel, should be similar to Delve from Heart
    - Only needed for: really dangerous environment, tracking something, running away from something
    - They have to achieve a number of successes
    - Create proper table of events that can happen (combat, sickness, ...)
    - Events can cost supplies, STAMINA or HP
    - XP are only rewarded for the travel day and nothing extra for combat
    - Create set difficulty levels
    - Rules for aborting travel
    - Define how much distance was covered
- ❌ Multi-day Travel, should be more role-play like
    - Allow players to pick from events that can happen or let them roll, and they need to describe it
        - Events are not a guaranteed result, there can be multiple conclusions
    - One additional event affects the whole party, potentially different tables if they travel in a large group
- ❌ Riftlands Travel (see phone notes), essentially one-day travel on steroids
    - Difficulty relates to how deep you are inside the Riftlands
    - Enhanced random tables, also for random locations and a civilization generator (how large, origin, how they treat strangers, ...)
    - Arcana mishaps are more common here
    - Specific locations are hard to get to and maybe need some sort of keys, instructions or clues, with many smaller expeditions
    - Teleportation is special in the Riftlands

More notes: `todo_travel.md`

### Hazards and resting
- ❌ Long Rests in dangerous areas: table of dangers that is communicated to the players
    - Should also include a non-combat or disturbed option, where maybe just something went wrong
- ❔ Are the climbing, swimming, flying rules really necessary?
- ❌ Remove the falling rules, only keep the damage table

### Chase Rules
- ❌ Create Chase mechanic
    - Should be very abstract but state distance in case needed
    - Round based: a complication is rolled at the start, movement is added and chase results are resolved at the end
    - Distance covered is based on MP and added simultaneously (special movement maybe grants extra)
    - Set of actions that can be used during the round (tackle, improvise, ...)
    - After X rounds it costs STAMINA for players. Without STAMINA, either reduce speed or take exhaustion
    - Win condition for the players after X rounds (maybe based on level of enemy)

## Step 6: Finish started content and Basic Rules

### Basic Rules
- ❌ Quick reference of the most important rules for new players
    - Must fit on an A4 page, maybe with a printer friendly version
    - Core gameplay: D20 TEST, adding attributes, comparing against DT
    - How abilities work, with an attack as example, and that there are other defensive values
    - How combat works: Initiative, being reduced to 0 HP
    - Short overview of resting and of the Standard Abilities
    - If there is space: riftlands travel, Fate, etc.

### Species
- ❌ Rework traits, should just be 1 thing and be something way more unique
- ❌ Create at least 3 more Species
    - From the Water Plane: Merfolk, Turtle or some other kind of amphibian creature
    - From the Fire Plane: maybe some kind of lizard creature

### Character Origin
- ❌ Describe the example Adventuring Goals (7 goals, all TODO)
- ❌ Mutation bonus for the exotic birthplace that is marked TODO
- ❌ Give the Players a bit more agency or empower them to do something with their Origin
- ❌ Try to get each table to 6 possibilities for more variance
- ❌ Remove references to Animal Handling and Lore skills, they don't exist anymore
- ❌ Origin ideas: Heavily Indebted, Cursed

### Party Origin
- ❌ Write the page
- ❔ Give the party a goal
- ❔ Party/combo mechanic, or general party upgrades like a synergy stat
    - Maybe some combo abilities that gain benefits when used at the same time

### Skills
- ❔ Milestone benefits, since skill perks are removed. No more than 2 per Skill (6/12), only at the end and if they are really needed
- ❔ Riftlands skill
- ❌ Remove the passive skills section, it is still shown on the Attributes and Skills page
- ❌ Make sure links to all skills are there in the text

### Extended Long Rest activities
- 🟡 Work: activity is done, complications are missing
- ❌ More activities
    - Crafting (see below)
    - Creating a work of art
    - Research/study
    - Community service
    - Spend time with loved ones
    - Go undercover
    - Improve relations with faction
    - Religious service
    - Carousing
    - Entertainment
    - Medical services that speed up healing
    - Magical experiments

### Injuries and Death
- 🟡 Injury tables, at least 5 outcomes for each of the 10 damage types
    - 🟡 Fire: 4 of 8 entries are written
    - ❌ Physical, frost, corrosive, sonic, electric, poison, psychic, holy, unholy
- ❌ Resurrection rules and penalties

### Spells
- ❌ Finish Earthquake
- ❌ More transmutation spells, needed for a way to interact with magic. The discipline also has no description yet
    - Polymorph (INT vs CON, target can fail willingly. Success: turn into creature for duration, Fail: turn into creature for 1 ROUND or temporary debuffs)
- ❌ Descriptions of Aeromancy and Geomancy are swapped
- ❌ Spells that specifically "reclaim areas" (Saints Reclamation or something)
- ❌ Decide on the old spells that are not migrated, see [Migration](#migration-from-the-old-rules)
- ❔ Bring back Hybrid Abilities as spells: Ignite Blade, Flying Slash, Booming Strike, Smite, Unholy Smite, Telekinetic Weapon, Teleport Strike

### Spell Failures
- 🟡 Spell Failure table: results 14-16 and 26-28 are missing
- 🟡 Discipline effects: only Pyromancy is written
- ❌ Add at least the level 3 entities that can appear on failure

### Techniques
- 🟡 Ensure there are enough Techniques for the next campaign: 4 basic and 2 advanced for each type
    - Currently in total: Agile 8, Brawl 6, Leader 6, Fortitude 4, Tactical 2
- ❌ More abilities that have non-combat uses
- ❌ Decide on the old techniques that are not migrated, see [Migration](#migration-from-the-old-rules)
    - Need a rework: Anticipate, Tag Team, Bodyguard, Cut of the Retreat
- ❌ Idea: Catch/Deflect Missiles/Projectiles

### Equipment
- ❌ Supplies text on the Equipment page
- ❌ Mace is missing a level 1 ability
- ❌ Don't roll randomly for starting equipment, also figure out good prices and starting gold/equipment
- ❌ Staffs: each staff has 1 ability with charges, needs MANA to charge
- ❌ Robes, they do not work while wearing armour
    - Common starting robes, +1 to Spell Cast Test for the relevant spell discipline
- ❔ Re-evaluate set bonus, maybe let those items just be cosmetic at first
- ❌ Masterwork/higher tier should be separate items instead of just upgrades somewhere in the rules
    - What to do with crude?
- ❌ Missing items
    - Candle, Lantern, Spyglass
    - Ink and Pen, Paper/Parchment, Book with various variants
    - Ring, Tea Leaves
    - Everything from Goods and Services that makes sense
- ❌ Trinket Table
- ❌ Loot Tables and loot items
    - Broad categories that can represent loot from monsters (e.g. Nature/Death/Hides, Tier should be equal to NPC level)

### Crafting and Magic Items
- ❌ Add a page to the Rules Reference and remove both sections from the Equipment page
- ❌ Crafting as an Extended Long Rest activity
    1. Choose an item, which requires an amount of crafting points (a time unit), materials and maybe additional special requirements. The relevant skill needs to at least equal the item tier.
    2. Each activity cycle a [D20 TEST] is made with Attribute + relevant Skill. The result yields a number of crafting points and maybe reduced cost and/or additional benefits for the item.
    3. When enough crafting points have been accumulated the item is crafted.
    - Time units should be based on item tier: base cost item tier = time units
- ❌ Simple item crafting: Tier 1 items can be crafted within a single day
- ❌ Magic Items: various enchantments and bonuses

### Setting and theme
- ❌ Big picture: versus the encroaching Riftlands/Chaos/Cosmos. Also determine how far the world is in danger
- ❌ Emphasise the need to grow powerful, as the world is so hostile that everyone will otherwise perish
    - Individuals who get too powerful gain other flaws, which stops them from saving the world

### Website and formatting
- ❌ Equipment overview: cost filter (numeric) and tier filter
- ❌ Make more things collapsible for easier navigation (already possible for equipment abilities)
- ❌ Check where info and additional explainer boxes might be needed
- ❌ Add certain key values and formulas as a sidebar
- 🟡 Use [FIELD] instead of meters for ranges. Leftovers: Create Object, sizes, Torch
- ❔ Replace/add keywords with icons to make it more clear (HP: red heart, THP: blue heart, DR: shield)
- ❌ Fill in the Useful Tables page

## Step 7: Clean up old rules

- ❌ Remove old data from `common_resources` once it is migrated: `adventuring`, `classes`, `combat`, `equipment`, `hybrid_abilities`, `martial_maneuvers`, `perks`, `spells`
    - The npc-generator and Foundry might still use some of it, check before deleting
- ❌ Remove old pages and components from rules-reference (hybrid abilities, martial maneuvers, perk search, old rules pages)
- ❌ Remove old wording: "Maneuvers" in the upcasting text and the MARTIAL TEST keyword, the outdated [MARTIAL DAMAGE] keyword
- ❌ Move sizes away from the player rules
- ❌ Clear the TODO lists: `todo_rules.md`, `todo_travel.md`, `todo_npc_generator.md`, `todo_foundry_vtt.md`
- ❌ Verify all console errors are gone

## Step 8: Foundry

- ❌ Implement a new TypeScript system from scratch, based on the v3 rules
- 🟡 Icons are defined once in `common_resources` and copied to the other projects
    - ✅ rules-reference
    - ❌ Foundry

More notes: `todo_foundry_vtt.md`

---

## Done

### Rules
- ✅ Fate mechanic: reroll, 2 extra AP, reduce damage, natural 20, with a limit per Extended Long Rest
- ✅ Adventuring Goal for each character, which grants extra Fate
- ✅ Injuries only happen at Deaths Door or when dropping to 0 HP
- ✅ Extended Long Rest takes at least 1 week, with one activity per week, outcomes by D20 TEST and complications
- ✅ Move Animal Handling into Nature, rework Lore skills and remove their distinction
- ✅ Rules for aiding others in skill tests
- ✅ Introduction and Core Gameplay, without Attacks and with "everything is an ability"

### Abilities
- ✅ New ability format from Foundry, with icon and colour for each ability
- ✅ Everything is a MARTIAL or SPELL TEST
- ✅ Degrees of Success for weapons, techniques and spells
- ✅ Evade and Grapple as Standard Abilities
- ✅ Number of known abilities is 1 + MARTIAL/SPELL LEVEL + (INT / 2)
- ✅ Hybrid Abilities removed for now

### Techniques and weapons
- ✅ Martial Maneuvers renamed to Techniques
- ✅ Weapon Maneuvers are part of the weapons, more are unlocked with MARTIAL LEVEL
- ✅ Martial damage is part of the ability, the old damage table is removed

### Spells
- ✅ ARCANA renamed to MANA
- ✅ New disciplines: Elemental, Psychic, Light, Dark, Arcane
- ✅ Spell difficulty reuses basic (16), advanced (3), master (10), transcendent (25)
- ✅ Spell Cast Test, components and upcasting. Each spell states its upcast cost
- ✅ No spell needs more than 5 non-d6 dice at once at low levels
- ✅ Dispel Magic

### Equipment
- ✅ Weapons, shields, armour, ammunition, consumables, tools and other items in the new format
- ✅ Shields reworked
- ✅ Maneuver penalty only affects DODGE
- ✅ Supplies instead of Rations

### Website
- ✅ Character creation on a separate page from the rules
- ✅ Keyword processor uses the new JSON
- ✅ Only [D20 TEST], [MARTIAL TEST] and [SPELL TEST] as keywords for tests, [SAVE] is gone from the v3 texts
- ✅ Filter by tags and sorting
- ✅ Reference abilities directly in text, with a preview

---

## Playtest feedback

From the first ~10 sessions, the reason for v3. Not a task list.

### Things that work well

- Attributes are fine, also balance with skill points works well.
- Making most abilities also do something on fail is quite good.
- Martial Damage rework seems OK.
- Spell casting system also seems ok. It is a bit cumbersome, but they can't cast that many spells so it's ok.
- Fixed NPC rolls do make some stuff quite easy.
- The Ability structure/formatting implemented in FoundryVTT, clearly spelling out the Check and the results separately, is good.
- That everything is an ability should stay.
- Introducing tags didn't come up much but very much makes sense.
- I like how surprise works.
- NPC compactness works quite well.
- Deaths Door is definitely cool but there should be more tension with it.
- I am happy with only 4 defensive values.

### Things that don't work so well

- Still too complicated.
- The system also lacks a bit of flavour.
- Too many Perks.
- Still not happy with Hybrid Abilities.
- Weapon choices are very boring.
- A fate/inspiration mechanic is missing very much.
- Movement is quite complicated for players, but hopefully that's just a learning thing.
- The spell disciplines felt quite awkward, especially since the manipulation feels a bit too much "like the rest".
- The requirements are not clearly visible, a skill tree would be better.
- Did not get to test shields.
- Alignment does not matter as much as I would maybe like.
- Class techniques are kinda problematic for designing, as it is difficult to split between spells/martial maneuvers, and there are lots of redundant abilities.
