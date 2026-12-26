# Design Decisions

Records *why* the rules are the way they are, so that later balancing starts from the same goals.
Tasks belong in `v3_changes.md`, this file only holds goals and reasoning. Every entry can change; when it does, update it and note why.

Status: **Decided** (current goal), **Proposed** (not agreed yet), **Open** (question without an answer).

## Damage and Health

### Time to defeat an enemy (Decided)
- An enemy of the same level should be defeated by about **4 successful basic attacks**, not counting critical successes.
- This baseline is mostly relevant for levels 1-5. After that, enemy HP has to grow faster than basic attack damage, because characters gain stronger combinations of abilities.

### Martial damage is part of the ability (Decided)
- The separate martial damage table (light/medium/heavy) is removed. Each ability states its own damage formula, as spells do.
- Martial damage scales in a similar way to spells, so weapons stay relevant at high levels without stacking many buffs.
- Basic attacks scale **worse than spells**, because they have no casting risk and cost no extra resources.
- Exact balance is not required, but martial and spell damage should stay in a reasonable relation.

### Low levels come first (Decided)
- Most sessions are played at levels 1-3, so that experience is balanced most carefully.
- Characters with low [STR] must still deal meaningful weapon damage at these levels, without needing a perk first.

### Dice at the table (Decided)
- Players should not have to roll more than **5 dice other than d6 at once**. Most people only own several d6 and d20.
- At levels 1-5 this should never happen in regular play. Exceptions from level 10 are fine (e.g. Dual Strike).
- Pushed two-handed Heavy Attacks (d8) also exceed it from [MARTIAL LEVEL] 10, with 7d8. That is accepted.
- This includes pushed and upcast abilities. The second roll of a critical success counts separately, since the same dice can be rolled again.
- Spells that would break the limit keep their own dice for the base damage and add d6 when upcast (e.g. Fire Breath: d8, then + 2 + ([SPI] / 3) * d6 per upcast). The average damage stays about the same.

### Dice and critical successes stay meaningful (Decided)
- Dice should make up a significant part of the damage at every level, so that rolling them stays exciting.
- Critical successes must feel clearly stronger than normal successes, also at high levels.

### Martial damage formula (Decided)
- Basic attack: `[MARTIAL DICE] * weapon die + [STR]`, minimum 1 damage. Light d4, one-handed d6, two-handed d8. Polearm and longbow use d6.
- The die is only written in the abilities, not as a separate property of the equipment, so it isn't stored twice.
- [MARTIAL DICE] is a value on the character sheet: 1, then 2 from [MARTIAL LEVEL] 5 and 3 from 10. As a keyword it doesn't have to be explained in every ability.
- 5 and 10 are used on purpose instead of 4 and 8, because those levels already grant extra [AP] and stronger abilities.
- A Warlock only reaches [MARTIAL LEVEL] 4 at the maximum [LEVEL] of 12, so they never gain a second die. That is accepted for now.
- The extra dice keep the dice at roughly half of the damage. With a single die it would drop to about a quarter at level 12.
- Proposed: stronger abilities add weapon dice and/or [STR] a second time instead of multiplying the whole damage by 2 or 3. That multiplication is what makes the current damage too high. They still have to beat basic attacks per [AP].
- **Decided:** pushing a Heavy Attack, Powershot or Backstab adds [MARTIAL DICE] weapon dice. A single die was worth 24% more damage at level 1 but only 12% at level 10, so pushing lost its value.
- Dual Strike only adds 1d4 when pushed: it would roll 6d4 from level 5, and it already is the strongest 2 [AP] attack.
- Rejected: `([STR]/2) * die`. Every [STR] below 4 dealt the same single die, damage jumped at certain values, and it needed more dice.

### Crossbow (Decided)
- Its damage doesn't depend on [STR]: `[MARTIAL DICE] * d10 + 4`, and + 4 per DoS. Perks can improve the fixed value later.
- Per [AP] (1 to shoot, 2 to reload) it is better than basic longbow attacks below 3 [STR] and equal at 3. From 4 [STR] the longbow should be ahead by at least 1 damage per 3 [AP].

### Weapon identity (Decided)
- Weapons differ through the abilities they grant, not through special effects on degrees of success.

### Order of damage reduction (Decided)
Take the full incoming damage, including all buffs and debuffs of the attacker, then reduce it in the order things happen:
1. Abilities used in response to the attack (Evade, Parry, ...). The defender chooses their order.
2. Passive effects of the defender that are not [DR].
3. [DR].

Reason: armour only has to stop what is left of a glancing blow.

## Tests

### Only three keywords for tests (Decided)
- [D20 TEST], [MARTIAL TEST] and [SPELL TEST]. Earlier versions had separate keywords for saves, attacks and attribute tests, which bloated the rules.
- What is added to the test is written in front of it: [TOUGHNESS] [D20 TEST] instead of a [TOUGHNESS] [SAVE], [CON] [SPELL TEST] instead of a [CONCENTRATION TEST].

## Degrees of Success

### General (Decided, if the mechanic is introduced)
- They apply to martial abilities and spells alike.
- They are a bonus on top of damage that already scales. They can't provide the level scaling, because they depend on the gap between the test and the defence, and both grow with level.
- Melee accuracy depends on [AGI] and damage on [STR]. Investing in both should be rewarded with more damage, since those points are missing elsewhere.

### Effect of an extra degree (Decided)
- On a success, every full 10 points above the [DT] grant 1 DoS (Degree of Success). A normal success has 0, so "per DoS" always means the bonus.
- Each DoS: + [STR] damage for martial abilities, + [SPI] damage for spells.
- Strong abilities can grant more. Dismember adds 3 * [STR] per DoS, the same factor as its normal damage: it costs 4 [AP] and 1 [STAMINA], and + [STR] would only be about 16% of its damage.
- Heavy Attacks keep + [STR] per DoS even though they add 2 * [STR] to their damage. As level 1 abilities they don't need to scale that aggressively.
- A flat bonus needs no extra roll, which keeps abilities with several targets quick. It is not doubled by critical successes.
- Abilities list the bonus as a separate outcome ("Per DoS"), not inside the damage formula. Abilities without a bonus don't mention it.

### No limit on degrees (Decided)
- The number of DoS is not capped. If an effect like [CRIPPLED II] (sets [DODGE] to 0) makes them too strong, that effect has to change, not the mechanic.

### Critical successes (Decided)
- All damage dice are rolled twice, and a condition lasts 1 [ROUND] longer if the test that applies it is a critical success.
- Critical effects are optional: an ability without one treats a critical success as a normal success. Damage abilities with a test should normally have one, including area spells.
- A critical success grants no extra DoS. A natural 20 often reaches one anyway.

## Combat Round

### Fixed steps instead of rolled initiative (Decided)
- Start of the [ROUND], Seize the Initiative (1 [AP]), NPCs act, remaining players act. Acting first is a choice that costs something, not a dice roll.
- There is no separate step for the end of the [ROUND], because durations and effects are handled at the start.
- Surprised characters can't use reactions, except for Evade. Without it they would take full damage from every attack, which is too dangerous at low levels.
- [SAVE ENDS] and [SAVE LOWERS] are rolled before the effect is applied, so a success also prevents its damage for that [ROUND].
- Wall Run lasts until the start of the next [ROUND], so that teammates who act later can still help.
- Players choose their order freely and can alternate their Abilities, which encourages teamwork. Abilities still resolve one after another to keep the rules clear.
- NPCs with the same stats act as a group, so the GM has less to track. Groups with a lower [LEVEL] act first, this can change after playtesting.

## Concentration

### Several spells at once (Decided)
- Concentrating on several spells is allowed. The limit is the [AP] needed to maintain them: more than 2 powerful spells at once should be very hard in practice.
- The [AP] are paid at the start of each [ROUND], when status effects are handled as well.
- [CONCENTRATION] 0 therefore has to be used sparingly, because it has no such limit.
- The costs of the individual spells are a starting point and get adjusted after playtesting, since the effect of spending [AP] every [ROUND] is hard to judge in advance.
- Taking damage is the counterpart: one failed [CON] [SPELL TEST] ends all of these spells at the same time.
- Damage reduced to 0 needs no test. The [DT] would be 5, which almost every caster passes automatically, since there is no critical failure.

## Conditions

- **Decided:** conditions generally last 1 full [ROUND]. Status effects are handled at the start of the [ROUND].
- **Decided:** the current status effects don't follow the v3 design yet and have to be reworked. [CRIPPLED II] is too strong.
- **Decided:** at the start of a [ROUND] each effect is applied and its duration reduced by 1. If the duration is already 0, the effect ends instead. A duration of 1 therefore covers the rest of the current [ROUND] and the whole next one, no matter when it was applied.
- **Open:** how conditions are removed early.

## NPCs

### NPCs don't roll tests (Decided)
- NPCs only roll for damage and special abilities. Players roll against the NPC's [DODGE] when attacking, and against its fixed attack value when evading.
- NPCs gain no benefit from degrees of success. This acts as "plot armor" for the players.
- NPC damage and HP get their own calculation and don't have to follow the player formulas.

## Evade

### Evade is a Standard Ability (Decided)
- It costs 0 [AP] and has the [REACTION] tag. Crit: no damage, success: half, fail: full, crit fail: crit damage. It is an ability, and not just a rule, so that other abilities and status effects can interact with it.

### Combining Evade with other reactions (Decided)
- Parry can be used on top of Evade, because it costs [AP] that has to be saved for it.
- Against an equal opponent, a character using both should still take some damage on average.

### Parry (Decided)
- Parry needs no test: Evade already is the roll. It reduces damage by `[MARTIAL DICE] * weapon die`, pushing it adds [STR].

### Details (Open)
- Does a Shield Block, which can reduce damage to 0, fit the goal above when combined with Evade?
- Does an extra degree of success do anything for Evade or Grapple? Not every ability needs an effect, so it does nothing for now.
- Do attacks against [TOUGHNESS], [STABILITY] or [WILLPOWER] get an equivalent ability?
