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
