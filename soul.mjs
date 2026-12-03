// Sheet imports
import * as apps from "./src/module/apps/_module.mjs";
// ---- Actors
import { SOULActorSheet } from "./src/module/apps/actor/actorSheet.mjs";
// ---- Items
import { SOULItemSheet } from "./src/module/apps/item/itemSheet.mjs";
import { SOULSkillSheet } from "./src/module/apps/item/skillSheet.mjs";
import { SOULRaceSheet } from "./src/module/apps/item/raceSheet.mjs";
import { SOULCasteSheet } from "./src/module/apps/item/casteSheet.mjs";
import { SOULInnateSheet } from "./src/module/apps/item/innateSheet.mjs";
import { SOULScarSheet } from "./src/module/apps/item/scarSheet.mjs";

// DataModel imports
// ---- Actors
import BaseModel from "./src/module/data/actor/base.mjs";
// ---- Items
import Skill from "./src/module/data/item/skill.mjs";
import Race from "./src/module/data/item/race.mjs";
import Caste from "./src/module/data/item/caste.mjs";
import Innate from "./src/module/data/item/innate.mjs";
import Scar from "./src/module/data/item/scar.mjs";
// ---- Comabatant
import Player from "./src/module/data/combatant/player.mjs";

// Document imports
import SOULActiveEffect from "./src/module/documents/SOULActiveEffect.mjs";
import SOULActor from "./src/module/documents/SOULActor.mjs";
import SOULCard from "./src/module/documents/SOULCard.mjs";
import SOULCards from "./src/module/documents/SOULCards.mjs";
import SOULChatMessage from "./src/module/documents/SOULChatMessage.mjs";
import SOULCombat from "./src/module/documents/SOULCombat.mjs";
import SOULCombatant from "./src/module/documents/SOULCombatant.mjs";
import SOULItem from "./src/module/documents/SOULItem.mjs";
import SOULScene from "./src/module/documents/SOULScene.mjs";
import SOULUser from "./src/module/documents/SOULUser.mjs";

// System import
import TagManager from "./src/module/system/tag-manager.mjs";
import registerHooks from "./src/module/system/hooks.mjs";

//Other imports
import SOUL from "./src/module/config.mjs";
import * as utils from "./src/module/utils.mjs";
import { localizeHelper } from "./src/module/helpers/utils.mjs";

/* -------------------------------------------- */
/*  Foundry VTT Initialization                  */
/* -------------------------------------------- */

Hooks.once("init", () => {

  // Assign document classes
  CONFIG.ActiveEffect.documentClass = SOULActiveEffect;
  CONFIG.Actor.documentClass = SOULActor;
  CONFIG.Card.documentClass = SOULCard;
  CONFIG.Cards.documentClass = SOULCards;
  CONFIG.ChatMessage.documentClass = SOULChatMessage;
  CONFIG.Combat.documentClass = SOULCombat;
  CONFIG.Combatant.documentClass = SOULCombatant;
  CONFIG.Item.documentClass = SOULItem;
  CONFIG.Scene.documentClass = SOULScene;
  CONFIG.User.documentClass = SOULUser;

  CONFIG.Actor.defaultType = "basechar";

  // Assign DataModels
  // ---- Actors
  CONFIG.Actor.dataModels["basechar"] = BaseModel;

  // ---- Items
  CONFIG.Item.dataModels["skill"] = Skill;
  CONFIG.Item.dataModels["race"] = Race;
  CONFIG.Item.dataModels["caste"] = Caste;
  CONFIG.Item.dataModels["innate"] = Innate;
  CONFIG.Item.dataModels["scar"] = Scar;

  // ---- Combatants
  CONFIG.Combatant.dataModels["player"] = Player;

  // Register sheet application classes
  const {DocumentSheetConfig} = foundry.applications.apps;
  const actorClass = CONFIG.Actor.documentClass;
  const itemClass = CONFIG.Item.documentClass;

  // ---- Actor
  DocumentSheetConfig.registerSheet(actorClass, "soul", SOULActorSheet, {
    makeDefault:true, label: "SOUL.Sheets.Labels.actorSheet"
  })

  // ---- Items
  DocumentSheetConfig.registerSheet(itemClass, "soul", SOULItemSheet, {
    makeDefault: true, label: "SOUL.Sheets.Labels.itemSheet"
  })
  DocumentSheetConfig.registerSheet(itemClass, "soul", SOULSkillSheet, {
    types : ["skill"], makeDefault: true, label: "SOUL.Sheets.Labels.skillSheet"
  })
  DocumentSheetConfig.registerSheet(itemClass, "soul", SOULRaceSheet, {
    types : ["race"], makeDefault: true, label: "SOUL.Sheets.Labels.raceSheet"
  })
  DocumentSheetConfig.registerSheet(itemClass, "soul", SOULCasteSheet, {
    types : ["caste"], makeDefault: true, label: "SOUL.Sheets.Labels.casteSheet"
  })
  DocumentSheetConfig.registerSheet(itemClass, "soul", SOULInnateSheet, {
    types : ["innate"], makeDefault: true, label: "SOUL.Sheets.Labels.innateSheet"
  })
  DocumentSheetConfig.registerSheet(itemClass, "soul", SOULScarSheet, {
    types : ["scar"], makeDefault: true, label: "SOUL.Sheets.Labels.scarSheet"
  })

  game.soul = {
    config: SOUL,
    tags: new TagManager()
  }

  //preload handlebars partials
  utils.preloadHandlebarsTemplates();

  // Sidebar tabs
  CONFIG.ui.combat = apps.Combat.SOULCombatTracker;
});

registerHooks();

Hooks.on("renderCombatantConfig", apps.Combatant.hooks.renderCombatantConfig);
