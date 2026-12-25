# Adding a blog post

1. Copy `blog/post-template.html` to `blog/<short-slug>.html` (lowercase, hyphens, e.g. `blog/ottawa-rent-guideline-2027.html`).
2. In the new file, change:
   - `<title>` and the `og:title` line: the post title, then ` | Accliv Group`
   - both `description` lines: one sentence under 160 characters
   - the `canonical` link: `https://acclivgroup.com/blog/<short-slug>.html`
   - the `<time>` date (both the `datetime` value and the words)
   - the heading, the one-line summary and the body
   - delete the `<meta name="robots" content="noindex">` line, so Google can index it
3. In `blog.html`, add an entry at the top of the list (copy the pattern in the comment) and remove the "First post coming soon" block once there's a real post.
4. Add a line for the post to `sitemap.xml`.
5. Put the new post at the top of the `posts` list in `data/home.json`, so the home page card shows it:
   `{"url": "blog/<short-slug>.html", "date_text": "December 28, 2026", "title": "...", "summary": "one sentence"}`

# Home page data (data/home.json)

- `week.items`: the four "Ottawa this week" figures. Each needs a value, a dated note and its source name. Update `week.note` with the date you checked. Sources: OREB's monthly release, and the Bank of Canada's latest rate decision. Keep the matching links in the "home" group on sources.html.
- `dates`: key dates, oldest first. Past dates hide themselves; keep at least four future dates in the list.
- No build step is needed: the home page reads this file when it loads. The figures written into index.html are only a fallback.

# RSS feed (feed.xml)

6. Add an `<item>` for each new post at the top of `feed.xml` (title, link, guid, pubDate, one-line description).
