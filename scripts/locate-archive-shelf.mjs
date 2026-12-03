export async function locateArchiveShelf(page, lane) {
  const carousel = page.locator('.spine-index');
  const target = carousel.locator('button[data-lane="' + lane + '"]');
  for (let i=0; i<6 && !await target.isVisible(); i++)
    await carousel.locator('[data-spine-step="1"]').click();
  await target.waitFor();
  return target;
}
