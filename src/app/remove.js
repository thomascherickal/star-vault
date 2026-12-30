/** Deletes one story at once, keeping a copy in memory for ten seconds of Undo. */
export async function removeStory(ctx, id) {
  const { stories, practices } = ctx.store.data;
  const story = stories.find((s) => s.id === id);
  const runs = practices.filter((p) => p.storyId === id);
  await ctx.store.update((d) => {
    d.stories = d.stories.filter((s) => s.id !== id);
    d.practices = d.practices.filter((p) => p.storyId !== id);
  });
  ctx.go('');
  if (!story) return;
  ctx.toast('Story deleted.', async () => {
    await ctx.store.update((d) => {
      d.stories.push(story);
      d.practices.push(...runs);
      ctx.app.repair(d);
    });
    ctx.rerender();
  });
}
