# Home-Scope Blog

Static blog on Netlify with a built-in CMS Studio at **/admin** (Decap CMS 3.x).
UI source of truth: `index.html` (from `index.html-oldV.html`). Only small data-loading patches were added; layout, colors, fonts and spacing are unchanged.

## How it works

1. You write a story in **/admin**. Decap CMS saves it as a file in `content/stories/<slug>.json` in this GitHub repo (git-gateway + Netlify Identity). Nothing is saved in the browser.
2. GitHub gets a new commit, so Netlify rebuilds the site automatically (about 1 minute).
3. During the build, `scripts/build-stories.js` makes `content/stories-index.json` (published stories only, newest first).
4. The homepage reads that list. If there are no published stories, the 7 placeholder stories show instead.
5. Each CMS story opens at `/story.html?slug=<slug>`.

## Files

```
index.html               Homepage (original UI + loader for CMS stories)
story.html               Single story page (same fonts and colors)
admin/index.html         CMS Studio (Decap CMS 3.x + Netlify Identity widget)
admin/config.yml         CMS settings: collection "stories"
scripts/build-stories.js Builds content/stories-index.json on Netlify
content/stories/         Story files saved by the CMS
images/uploads/          Cover images uploaded from the CMS
netlify.toml             Build command + publish folder
```

Story fields: title, slug, date, room, life_stage, excerpt, seo_description, cover_image, body, published.

## Setup, one step at a time

### 1. Connect Netlify to GitHub
1. Go to https://app.netlify.com → **Add new project** → **Import an existing project** → **GitHub**.
2. Allow Netlify to see the repo, then pick `lifestyleimpulseblog-oss/-home-scope-blog`.
3. Branch: `main`. Build command and publish folder fill in from `netlify.toml` (leave as-is).
4. Click **Deploy**.
5. **Project configuration → Change project name** → `home-scope-blog` → so the address is `https://home-scope-blog.netlify.app`.

### 2. Enable Identity
1. In the Netlify project: **Project configuration → Identity** → **Enable Identity**.
2. **Registration** → **Invite only** (so strangers cannot sign up).

### 3. Enable Git Gateway
1. Same Identity page → **Services → Git Gateway** → **Enable Git Gateway**.
2. Approve the GitHub permission popup.

### 4. Invite yourself
1. Netlify project → **Identity** tab → **Invite users** → your email.
2. Open the email → click **Accept the invite** → it opens `/admin` → set your password.

### 5. Publish your first story
1. Open `https://home-scope-blog.netlify.app/admin/` → log in.
2. **Stories → New Story**. Fill title, slug (e.g. `small-kitchen-shelf`), date, room, excerpt, body. Keep **Published** on.
3. Click **Publish → Publish now**.

### 6. Check it stays after refresh
1. Wait about 1 minute (Netlify → **Deploys** shows "Published").
2. Open `https://home-scope-blog.netlify.app/` → the story shows in the hero and in Stories. The 7 placeholders are replaced by your real stories.
3. Refresh the page and open it on your phone: the story is still there, because it is a file in GitHub.
4. In GitHub you will see `content/stories/<slug>.json`.

## Notes
- To hide a story: open it in /admin, turn **Published** off, publish.
- Netlify says Git Gateway is deprecated (it still works for now). If it ever stops, the CMS can switch to the GitHub backend by changing `backend` in `admin/config.yml`.
