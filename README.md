![GitHub Stats](https://streak-stats.demolab.com?user=mridulbarman&theme=dark&hide_border=true)

## Adding portfolio work

1. Put an optional cover image in `public/images/`.
2. In `app/data/work.ts`, copy an existing project into the appropriate category, or fill in one of the draft entries. Give it a unique `id` and a unique lowercase, hyphenated `slug`, such as `short-film-title`. Keep the slug stable after publishing so shared links keep working.
3. Fill in the title, description, type, and details. For a cover, set `poster` to a path such as `/images/short-film-title.webp`. Use `url` for the finished work and `embedUrl` for an optional YouTube embed. Both are optional.
4. A project with a slug appears in `/work` and has its own page at `/work/<slug>`. Add `featured: true` only if you also want it in Selected work on the homepage. Omit the slug while an entry is a draft.
5. Preview with `npm run dev`. Publish the source change through your usual deployment workflow. For a static deployment, `npm run generate` produces the site in `dist/`.
