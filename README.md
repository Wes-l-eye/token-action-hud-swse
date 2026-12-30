# Token Action HUD — Star Wars Saga Edition

A [Token Action HUD Core](https://github.com/Larkinabout/fvtt-token-action-hud-core) system module for the [Star Wars Saga Edition](https://github.com/kypvalanx/Foundry-VTT-StarWars-SagaEdition) Foundry VTT system.

Puts a repositionable HUD above selected tokens so you can roll skills, make attacks, use powers, and manage common actions without ever opening the character sheet.

---

## Features

| Tab | Contents |
|---|---|
| **Combat** | Weapon attacks (shift-click for full attack), Defense scores with live values |
| **Skills** | All trained/untrained skills + ability checks, Initiative sorted first |
| **Powers & Talents** | Force Powers, Talents, Feats, Traits — click to post to chat |
| **Vehicle** | Vehicle weapon attacks, Vehicle systems |
| **Utility** | Roll Initiative, Second Wind (with remaining uses), 8-Hour Rest, GM token visibility toggle |

### Highlights
- **Hover tooltips** on feats, talents, force powers, traits, and vehicle systems show the item description
- **Second Wind** button shows remaining uses (e.g. "Second Wind 1/2"), heals the amount the rules give, checks that it is allowed, and can be undone from its chat card
- **8-Hour Rest** restores hit points equal to character level (droids do not heal from rest) and resets Second Wind and First Aid. A world setting makes it restore all hit points instead
- **Inventory** in sections (Worn & Wielded, Medical, Ammunition, Gear): click gear to show it in chat, **Shift-click** to use one up
- **Ammunition** button on each weapon (e.g. "⟳ 12/50"): click to reload, **Shift-click** to eject
- **Force power uses** left on each power: **Shift-click** to mark a use as spent, or to regain them once all are spent
- **Right-click** any item action to open its sheet

---

## Requirements

| Dependency | Minimum Version |
|---|---|
| Foundry VTT | 14 (for v13, use [release 1.3.0](https://github.com/Wes-l-eye/token-action-hud-swse/releases/tag/v1.3.0)) |
| [Star Wars Saga Edition system for v14](https://github.com/Wes-l-eye/Foundry-VTT-StarWars-SagaEdition/tree/v14) | 14.6.0 |
| Token Action HUD Core | 2.0.0 |

---

## Installation

### Via Foundry Module Manager (recommended)
Paste this manifest URL into Foundry's **Add-on Modules → Install Module** field:

```
https://github.com/Wes-l-eye/token-action-hud-swse/releases/latest/download/module.json
```

### Manual
1. Download the latest release zip.
2. Unzip into your `<Foundry Data>/modules/` folder so the path is `.../modules/token-action-hud-swse/module.json`.
3. Restart Foundry and enable the module in your world.

---

## Compatibility

Tested with Foundry VTT v14, SWSE system v14.6.0 and Token Action HUD Core v2.0.16.

---

## Contributing

This module is community-maintained. Pull requests and issues are welcome.

The SWSE system lives at [kypvalanx/Foundry-VTT-StarWars-SagaEdition](https://github.com/kypvalanx/Foundry-VTT-StarWars-SagaEdition).

---

## License

[MIT](LICENSE)
