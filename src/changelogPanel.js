import { HubChangelog } from "../vendor/hub-kit/elements/changelog.js";

// The "What's new" panel: the version line at the bottom of the page (<hub-changelog>), a copy of the Hub kit's
// changelog panel from vendor/hub-kit (see AGENTS.md).

/** Loads CHANGELOG.md as text. It is a separate chunk, loaded only when the panel opens. */
export const loadChangelog = () =>
  import("../CHANGELOG.md?raw").then((module) => module.default);

/** Registers <hub-changelog>, once. */
export function defineChangelogPanel() {
  if (!customElements.get("hub-changelog")) {
    customElements.define("hub-changelog", HubChangelog);
  }
}
