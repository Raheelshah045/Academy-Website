const fs = require("fs");
const path = require("path");

const SITE = "https://www.almaasonlinequranacademy.online";
const BUILD_DIR = path.join(process.cwd(), "build");
const ROOT_HTML = path.join(BUILD_DIR, "index.html");
const SITEMAP = path.join(process.cwd(), "public", "sitemap.xml");
const APP_SOURCE = path.join(process.cwd(), "src", "App.js");
const BLOG_SOURCE = path.join(process.cwd(), "src", "data", "blogsDB.js");

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, function (char) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
  });
}

function extractString(source, key) {
  const match = source.match(new RegExp(key + '\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"'));
  return match ? match[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\") : "";
}

function buildRouteMetadata() {
  const app = fs.readFileSync(APP_SOURCE, "utf8");
  const blogsSource = fs.readFileSync(BLOG_SOURCE, "utf8");
  const routes = new Map();
  function add(route, title, description, heading) {
    routes.set(route, { title: title, description: description, heading: heading || title });
  }

  add("/", "Online Quran Academy | One-to-One Quran Lessons with Tajweed",
    "Join Almaas Online Quran Academy for one-to-one online Quran lessons with Tajweed for children and adults. Explore Quran reading, Hifz, Islamic studies and Arabic learning. Contact the academy to confirm available class arrangements.",
    "Online Quran Lessons for Children and Adults");
  add("/courses", "Our Quran Courses | Comprehensive Islamic Education Online",
    "Explore online Quran and Islamic courses including Qaida, Quran reading, Hifz, Tajweed, Arabic and Islamic studies for children and adults.",
    "Online Quran and Islamic Courses");
  add("/pricing", "Quran Class Fees & Enrolment | Almaas Online Quran Academy",
    "Ask Almaas Online Quran Academy about current one-to-one Quran lesson fees, available weekly schedules, course options and what is included before enrolling.",
    "Online Quran Class Pricing");
  add("/faq", "Frequently Asked Questions | Almaas Online Quran Academy",
    "Find answers to common questions about online Quran lessons, course options, scheduling and enrollment at Almaas Online Quran Academy.",
    "Frequently Asked Questions");
  add("/blogs", "Islamic Articles & Quran Learning Tips | Almaas Blogs",
    "Read articles and learning guides about Quran reading, Tajweed, memorization and Islamic education for families and adult learners.",
    "Quran Learning Articles and Guides");
  add("/reviews", "Student Reviews & Testimonials | Almaas Academy Feedback",
    "Read feedback shared by students and parents about their learning experience with Almaas Online Quran Academy.",
    "Student and Parent Reviews");
  add("/contact", "Contact Almaas Online Quran Academy | Enquire About Classes",
    "Contact Almaas Online Quran Academy to ask about one-to-one Quran lessons, course options, class schedules and trial lessons.",
    "Contact Almaas Online Quran Academy");
  add("/privacy-policy", "Privacy Policy | Almaas Online Quran Academy",
    "Read how Almaas Online Quran Academy handles information submitted through its website and enquiry forms.",
    "Privacy Policy");
  add("/terms-and-conditions", "Terms and Conditions | Almaas Online Quran Academy",
    "Review the terms and conditions for using the Almaas Online Quran Academy website and its online learning enquiries.",
    "Terms and Conditions");
  add("/ramadan-quran-classes", "Ramadan Quran Classes Online | Almaas Online Quran Academy",
    "Explore online Quran learning options during Ramadan, including Quran reading, Tajweed and memorization lessons.",
    "Online Quran Classes for Ramadan");

  const regionStart = app.indexOf("const REGION_CONFIGS");
  const regionEnd = app.indexOf("const COURSE_TIER_MAPPING");
  const regionBlock = app.slice(regionStart, regionEnd);
  const regionPattern = /'((?:USA|UK|UAE|Canada|Australia))'\s*:\s*\{([\s\S]*?)\n\s*\},?/g;
  for (const match of regionBlock.matchAll(regionPattern)) {
    const regionName = match[1];
    const config = match[2];
    const slug = extractString(config, "slug");
    const title = extractString(config, "seoTitle");
    const description = extractString(config, "seoDesc");
    if (!slug || !title || !description) continue;
    const heading = extractString(config, "h1") || ("Online Quran Classes in " + regionName + " for Kids & Adults");
    add("/" + slug, title, description, heading);
  }

  const coursePattern = /title:\s*"((?:\\.|[^"\\])*)",\s*slug:\s*"([^"]+)",\s*shortDesc:\s*"((?:\\.|[^"\\])*)"/g;
  const courseSeoStart = app.indexOf("const COURSE_SEO = {");
  const courseSeoEnd = app.indexOf("\n};", courseSeoStart);
  const courseSeoBlock = courseSeoStart >= 0 && courseSeoEnd > courseSeoStart
    ? app.slice(courseSeoStart, courseSeoEnd)
    : "";

  function extractSingleQuoted(source, key) {
    const match = source.match(new RegExp(key + "\\s*:\\s*'((?:\\\\.|[^'\\\\])*)'"));
    return match ? match[1].replace(/\\'/g, "'").replace(/\\n/g, " ") : "";
  }

  for (const match of app.matchAll(coursePattern)) {
    const title = match[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    const slug = match[2];
    const description = match[3].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    let seoTitle = title + " | Online Class at Almaas Quran Academy";
    if (title.includes("Tajweed")) seoTitle = "Learn Tajweed Online | Quran Pronunciation Lessons";
    if (title.includes("Memorization") || title.includes("Hifz")) seoTitle = "Online Quran Memorization (Hifz) Classes | Almaas";

    const entryPattern = new RegExp("'" + slug + "'\\s*:\\s*\\{([\\s\\S]*?)(?=\\n\\s*'[^']+'\\s*:\\s*\\{|$)");
    const seoEntry = courseSeoBlock.match(entryPattern);
    const customTitle = seoEntry ? extractSingleQuoted(seoEntry[1], "title") : "";
    const customDescription = seoEntry ? extractSingleQuoted(seoEntry[1], "description") : "";
    add("/courses/" + slug, customTitle || seoTitle, customDescription || description, title);
  }

  const blogPattern = /id:\s*(\d+),\s*title:\s*"((?:\\.|[^"\\])*)",[\s\S]{0,700}?seoDesc:\s*"((?:\\.|[^"\\])*)"/g;
  for (const match of blogsSource.matchAll(blogPattern)) {
    const id = match[1];
    const title = match[2].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    const description = match[3].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    add("/blog/" + id, title + " | Almaas Online Quran Academy", description, title);
  }
  return routes;
}

function replaceMeta(html, name, content) {
  const tag = '<meta name="' + name + '" content="' + escapeHtml(content) + '" />';
  const pattern = new RegExp('<meta\\s+name="' + name + '"[^>]*>', "i");
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", "  " + tag + "\n</head>");
}

function replaceProperty(html, property, content) {
  const tag = '<meta property="' + property + '" content="' + escapeHtml(content) + '" />';
  const pattern = new RegExp('<meta\\s+property="' + property + '"[^>]*>', "i");
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", "  " + tag + "\n</head>");
}

function renderFallback(page, route, routeMetadata) {
  const primaryLinks = [
    ["/", "Home"],
    ["/courses", "Explore Quran courses"],
    ["/pricing", "View class pricing"],
    ["/faq", "Read frequently asked questions"],
    ["/blogs", "Read Quran learning articles"],
    ["/ramadan-quran-classes", "Explore Ramadan Quran learning"],
    ["/contact", "Contact the academy"]
  ];
  let contextualLinks = [];

  if (route === "/") {
    contextualLinks = Array.from(routeMetadata.entries())
      .filter(function (entry) { return /^\/(usa|uk|uae|quran-classes-canada|quran-classes-australia)$/.test(entry[0]); })
      .map(function (entry) { return [entry[0], entry[1].heading]; });
  } else if (route === "/courses") {
    contextualLinks = Array.from(routeMetadata.entries())
      .filter(function (entry) { return entry[0].startsWith("/courses/"); })
      .map(function (entry) { return [entry[0], entry[1].heading]; });
  } else if (route === "/blogs") {
    contextualLinks = Array.from(routeMetadata.entries())
      .filter(function (entry) { return entry[0].startsWith("/blog/"); })
      .map(function (entry) { return [entry[0], entry[1].heading]; });
  } else if (route.startsWith("/courses/")) {
    contextualLinks = Array.from(routeMetadata.entries())
      .filter(function (entry) { return entry[0].startsWith("/courses/") && entry[0] !== route; })
      .slice(0, 5)
      .map(function (entry) { return [entry[0], entry[1].heading]; });
  } else if (route.startsWith("/blog/")) {
    contextualLinks = [["/blogs", "All Quran learning articles"], ["/courses", "Explore Quran courses"]];
  } else if (/^\/(usa|uk|uae|quran-classes-canada|quran-classes-australia)$/.test(route)) {
    contextualLinks = Array.from(routeMetadata.entries())
      .filter(function (entry) { return /^\/(usa|uk|uae|quran-classes-canada|quran-classes-australia)$/.test(entry[0]) && entry[0] !== route; })
      .map(function (entry) { return [entry[0], entry[1].heading]; });
  }

  const links = primaryLinks.concat(contextualLinks);
  const list = links.map(function (item) {
    return '<li><a href="' + item[0] + '">' + escapeHtml(item[1]) + "</a></li>";
  }).join("");
  const sectionTitle = route === "/courses" ? "Browse individual courses" :
    route === "/blogs" ? "Browse individual articles" :
    route === "/" ? "Explore classes by region" :
    route.startsWith("/courses/") ? "Related Quran courses" :
    route.startsWith("/blog/") ? "Continue learning" :
    "Explore more learning options";

  return '<main class="seo-prerender" style="max-width:900px;margin:8rem auto 3rem;padding:2rem 1.25rem;font-family:Arial,sans-serif;line-height:1.65;color:#1f2937">' +
    '<h1 style="font-size:2rem;line-height:1.2;margin:0 0 1rem">' + escapeHtml(page.heading) + "</h1>" +
    '<p style="font-size:1.05rem;margin:0 0 1.5rem">' + escapeHtml(page.description) + "</p>" +
    '<nav aria-label="Explore Almaas Academy pages"><h2 style="font-size:1.25rem;margin:1rem 0 .5rem">' + sectionTitle + '</h2><ul style="display:flex;flex-wrap:wrap;gap:.75rem 1.5rem;padding-left:1.25rem">' + list + "</ul></nav>" +
    '<p style="margin-top:1.5rem">Almaas Online Quran Academy offers online learning options for children and adults. Contact the academy to confirm course details and suitable class arrangements.</p>' +
    "</main>";
}

function main() {
  if (!fs.existsSync(ROOT_HTML) || !fs.existsSync(SITEMAP)) {
    throw new Error("Build output or sitemap is missing; static route generation was not run.");
  }
  const template = fs.readFileSync(ROOT_HTML, "utf8");
  const sitemap = fs.readFileSync(SITEMAP, "utf8");
  const routeMetadata = buildRouteMetadata();
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g)).map(function (match) { return match[1]; });
  let generated = 0;
  const missing = [];

  for (const url of urls) {
    const route = new URL(url).pathname.replace(/\/+$/, "") || "/";
    const page = routeMetadata.get(route);
    if (!page) {
      missing.push(route);
      continue;
    }
    const canonical = url;
    let html = template;
    html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeHtml(page.title) + "</title>");
    html = replaceMeta(html, "description", page.description);
    html = replaceMeta(html, "twitter:title", page.title);
    html = replaceMeta(html, "twitter:description", page.description);
    html = replaceProperty(html, "og:title", page.title);
    html = replaceProperty(html, "og:description", page.description);
    html = replaceProperty(html, "og:url", canonical);

    const canonicalTag = '<link rel="canonical" href="' + canonical + '" />';
    if (/<link\s+rel="canonical"[^>]*>/i.test(html)) {
      html = html.replace(/<link\s+rel="canonical"[^>]*>/i, canonicalTag);
    } else {
      html = html.replace("</head>", "  " + canonicalTag + "\n</head>");
    }

    html = html.replace('<div id="root"></div>', '<div id="root">' + renderFallback(page, route, routeMetadata) + "</div>");
    const outputDir = route === "/" ? BUILD_DIR : path.join(BUILD_DIR, route.replace(/^\/+/, ""));
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, "index.html"), html, "utf8");
    generated += 1;
  }

  console.log("[seo-prerender] Generated " + generated + " route HTML files from sitemap.");
  if (missing.length) {
    console.error("[seo-prerender] Missing metadata for: " + missing.join(", "));
    process.exitCode = 1;
  }
}

main();
