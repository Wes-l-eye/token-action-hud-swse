import { MODULE } from "./constants.js";

const FULL_HEALING = "fullHealingRest";

export function registerRestSettings() {
    game.settings.register(MODULE.ID, FULL_HEALING, {
        name:    "SWSE.TAH.Settings.FullHealingRest",
        hint:    "SWSE.TAH.Settings.FullHealingRestHint",
        scope:   "world",
        config:  true,
        type:    Boolean,
        default: false
    });
}

export const restHealsFully = () => game.settings.get(MODULE.ID, FULL_HEALING);

/** Vehicles do not heal from rest, so they only get the button when the GM lets everybody heal fully. */
export const canRest = actor => ["character", "npc"].includes(actor.type) || restHealsFully();

/**
 * Eight hours of rest. A living creature regains hit points equal to its character level; droids do not heal by
 * themselves. What can be used once a day is available again.
 */
export async function eightHourRest(actor) {
    if (actor.effects.some(e => !e.disabled && e.statuses.has("dead"))) {
        ui.notifications.warn(game.i18n.format("SWSE.TAH.Notifications.RestDead", { name: actor.name }));
        return;
    }
    const update = { "flags.sagaedition.secondWindFight": null };
    for (const [key, uses] of [["secondWinds", actor.secondWind.perDay], ["firstAid", actor.firstAid.perDay]]) {
        for (let i = 0; i < uses; i++) update[`system.toggles.${key}.${i}`] = false;
    }
    await actor.update(update);
    // Abilities with a limit per encounter or per day, in the versions of the system that keep count of them.
    await game.swse?.restoreUses?.(actor);

    const missing = Math.max((actor.system.health.max ?? 0) - (actor.system.health.value ?? 0), 0);
    const heal    = Math.min(missing, restHealsFully() ? missing : (actor.isDroid ? 0 : actor.characterLevel));
    if (heal > 0) {
        // The system posts the card, with its undo, and wakes up somebody who was unconscious.
        await actor.applyHealing({ heal, lines: [
            game.i18n.localize("SWSE.TAH.Actions.EightHourRest"),
            game.i18n.localize("SWSE.TAH.Notifications.RestUses")
        ] });
        return;
    }
    ui.notifications.info(game.i18n.format("SWSE.TAH.Notifications.EightHourRest", { name: actor.name }));
}
