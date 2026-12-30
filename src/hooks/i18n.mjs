import { localizeHelper } from "../helpers/utils.mjs";

export default function () {
  Hooks.once("i18nInit", () => {
    // Localizing the system's CONFIG object
    localizeHelper(game.soul.config);
  });
}