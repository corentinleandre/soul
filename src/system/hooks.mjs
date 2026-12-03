// Credit to moo-man
// https://github.com/moo-man/WFRP4e-FoundryVTT

import ready from "../hooks/ready.mjs";
import i18n from "../hooks/i18n.mjs";

export default function registerHooks() {
  ready();
  i18n();
}