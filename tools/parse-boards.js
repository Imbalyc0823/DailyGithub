#!/usr/bin/env node
/**
 * 从已下载的 trending HTML 解析榜单，产出 collect.js 的 --boards= 文件。
 * 仅在 github.com 直连被 TLS 拦截（ECONNRESET）时作为备用通道使用：
 *   curl -sk <url> -o tools/.cache/raw/<key>.html
 *   node tools/parse-boards.js <date>
 */
"use strict";
var fs = require("fs");
var path = require("path");

var ROOT = path.resolve(__dirname, "..");
var RAW = path.join(ROOT, "tools", ".cache", "raw");

var date = process.argv[2];
if (!date) { console.error("用法: node tools/parse-boards.js YYYY-MM-DD"); process.exit(1); }

var MAP = {
  daily_zh: "daily_zh",
  daily_global: "daily_global",
  weekly_zh: "weekly_zh",
  weekly_global: "weekly_global"
};

function decode(s) {
  return String(s)
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ").trim();
}

function parse(html) {
  var out = [];
  var blocks = html.split(/<article class="Box-row"/).slice(1);
  blocks.forEach(function (b) {
    var link = /<h2[^>]*>[\s\S]*?<a[^>]+href="\/([^\/"]+)\/([^"]+)"/.exec(b);
    if (!link) return;
    var owner = link[1], name = link[2];

    var descM = /<p class="col-9[^"]*"[^>]*>([\s\S]*?)<\/p>/.exec(b);
    var desc = descM ? decode(descM[1]) : "";

    var langM = /itemprop="programmingLanguage">([^<]+)</.exec(b);
    var lang = langM ? decode(langM[1]) : "—";

    var starM = new RegExp('href="/' + owner + '/' + name + '/stargazers"[^>]*>([\\s\\S]*?)</a>').exec(b);
    var stars = starM ? parseInt(decode(starM[1]).replace(/[^\d]/g, ""), 10) || 0 : 0;

    var todayM = /([\d,]+)\s+stars?\s+(?:today|this week)/.exec(decode(b));
    var today = todayM ? parseInt(todayM[1].replace(/,/g, ""), 10) : 0;

    out.push({ owner: owner, name: name, desc: desc, lang: lang, stars: stars, today: today });
  });
  return out;
}

var res = {};
Object.keys(MAP).forEach(function (k) {
  var f = path.join(RAW, MAP[k] + ".html");
  if (!fs.existsSync(f)) return;
  var list = parse(fs.readFileSync(f, "utf8"));
  if (list.length) res[k] = list;
  console.error(k + ": " + list.length + " 条");
});

fs.writeFileSync(path.join(ROOT, "tools", ".cache", date + ".boards.json"), JSON.stringify(res, null, 1));
console.log("→ tools/.cache/" + date + ".boards.json");
