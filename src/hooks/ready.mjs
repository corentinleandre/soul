

export default function () {
  Hooks.on("ready", async () => {
    game.soul.tags.createTags();
  })
}