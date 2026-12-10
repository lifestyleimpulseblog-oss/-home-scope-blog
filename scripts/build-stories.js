// Runs on every Netlify deploy (see netlify.toml).
// Reads the stories saved by the CMS in content/stories/*.json
// and writes one small list file: content/stories-index.json
// The homepage reads that list. No npm packages needed.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dir = path.join(root, "content", "stories");
const out = path.join(root, "content", "stories-index.json");

let files = [];
try {
  files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
} catch (e) {
  files = [];
}

const list = [];
for (const file of files) {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    if (data.published === false) continue;
    if (!data.title) continue;
    list.push({
      slug: file.replace(/\.json$/, ""),
      title: String(data.title),
      date: data.date || "",
      room: data.room || "",
      life_stage: data.life_stage || "",
      excerpt: data.excerpt || "",
      cover_image: data.cover_image || "",
      price: data.price || "",
      product_link: data.product_link || "",
      product_name: data.product_name || "",
    });
  } catch (e) {
    console.warn("Skipping " + file + ": " + e.message);
  }
}

list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
fs.writeFileSync(out, JSON.stringify(list, null, 2));
console.log("stories-index.json written with " + list.length + " published stories");
