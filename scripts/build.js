const fs=require('node:fs'),path=require('node:path');process.chdir(path.join(__dirname,'..'));
const read=n=>JSON.parse(fs.readFileSync(n,'utf8'));const write=(n,v)=>fs.writeFileSync(n,v);
write('locales/translations.js','(function(r){r.MFSTranslations='+JSON.stringify(read('locales/en.json')).replace(/</g,'\\u003c')+';})(globalThis);\n');
const M=require('../assets/js/generator.js');const d=read('data/settings.json');for(const [k,f] of Object.entries({projects:'projects',news:'news',people:'team',partners:'partners',socials:'socials'}))d[k]=read('data/'+f+'.json');
for(const k of ['projects','news','people','partners'])if(!Array.isArray(d[k]))throw Error('Invalid '+k);
const base=process.env.SITE_URL||d.siteUrl;
if(base)d.siteUrl=base;
write('index.html',M.build(d));if(base){const u=new URL(base);if(!['http:','https:'].includes(u.protocol))throw Error('Invalid URL');const url=u.href.replace(/&/g,'&amp;');write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+url+'</loc></url></urlset>\n');write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+u.href.replace(/\/?$/,'/')+'sitemap.xml\n');}else{if(fs.existsSync('sitemap.xml'))fs.unlinkSync('sitemap.xml');write('robots.txt','User-agent: *\nAllow: /\n');}
console.log('Built '+d.projects.length+' projects, '+d.news.length+' news items');
