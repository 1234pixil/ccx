// BOT INVITES: paste each bot's invite link between the quotes. A bot shows its Add button once it has a name and a link.
const BOTS=[
 {n:'Codey',d:'Moderation, coding help, trivia, Wordle, levels and critter hunts.',invite:'https://discord.com/oauth2/authorize?client_id=1568574812769624074&scope=bot%20applications.commands&permissions=1375195229270'},
 {n:'',d:'',invite:''}
];

// EVERY PROJECT ON THE SITE. To add one, copy a line and change it.
// n = name, k = Game, Tool or Bot, d = description, u = link, img = picture (leave out if you have none), top = show on the home page
const GC='games/';
const PROJECTS=[
 {n:"Pip's Pixel Rush",k:'Game',top:1,d:'A pixel-art rhythm platformer with 14 levels timed to the beat, a practice mode and a level editor.',u:'rush/index.html',img:'img/rush.jpg'},
 {n:'CCX Code Wars',k:'Game',d:'Made by Galibriix. Solve 12 HTML, CSS and JavaScript challenges, earn XP and climb to CCX Grandmaster.',u:'codewars/index.html',img:'img/codewars.jpg'},
 {n:'CCX Galaxy',k:'Game',d:'Fly a rocket between planets, collect 30 stars and land on any project.',u:'galaxy.html',img:'img/galaxy.jpg'},
 {n:'Bug Boss',k:'Game',d:'Answer coding questions to zap a giant bug before it eats your code.',u:'boss.html',img:'img/boss.jpg'},
 {n:'Typing Race',k:'Game',d:'Type real code to race your rocket against three rivals.',u:'type.html',img:'img/type.jpg'},
 {n:'Daily Bug Hunt',k:'Game',d:'Find the broken line in three bits of code, new every day.',u:'daily.html',img:'img/daily.jpg'},
 {n:'Pixel Studio',k:'Tool',d:'Draw pixel art, copy it as CSS or bring it to life as a pet.',u:'pixel.html',img:'img/pixel.jpg'},
 {n:'Beat Lab',k:'Tool',d:'Make a tune by filling in squares, then share it with a code.',u:'beats.html',img:'img/beats.jpg'},
 {n:'Codey',k:'Bot',d:'The bot that looks after the CCX server, made by The Void Adventurer. Moderation, games, levels and coding help.',u:'codey.html',img:'img/codey.jpg'},
 {n:'Codey practice server',k:'Tool',d:'Test every Codey command in a practice chat, with pretend members and channels. No sign-in needed.',u:'codey-test.html',img:'img/codey-test.jpg'},
 {n:'Prism Rush',k:'Game',top:1,d:'Dodge the red, grab the gold, and catch a violet core to smash through anything.',u:GC+'prism-rush.html',img:'img/prism-rush.jpg'},
 {n:'Stormline Royale',k:'Game',top:1,d:'Skydive in, find a weapon, build cover and outlast the storm against bots.',u:GC+'stormline-royale.html',img:'img/stormline-royale.jpg'},
 {n:'Blockville Obby',k:'Game',top:1,d:'Seven stages of lava lanes, drifting decks, ghost tiles and spinning bars.',u:GC+'blockville-obby.html',img:'img/blockville-obby.jpg'},
 {n:'Static Fair',k:'Game',top:1,d:'A 3D animated series made in code, with 100 episodes and 6 fair games.',u:GC+'static-fair.html',img:'img/static-fair.jpg'},
 {n:'Skybreak Siege',k:'Game',d:'A block-style shooter on floating islands, with chests to open and a shop.',u:GC+'skybreak-siege.html',img:'img/skybreak-siege.jpg'},
 {n:'Blockville Defense',k:'Game',d:'Tower defence over 20 waves, with a map maker for building your own.',u:GC+'blockville-defense.html',img:'img/blockville-defense.jpg'},
 {n:'Tidebreaker Seas',k:'Game',d:'Sail between islands, take on bounties, level up and eat fruit that gives you powers.',u:GC+'tidebreaker-seas.html',img:'img/tidebreaker-seas.jpg'},
 {n:'Gulp Pond',k:'Game',d:'Tap the flies, dodge the wasps and keep the frog full.',u:GC+'gulp-pond.html',img:'img/gulp-pond.jpg'},
 {n:'Keeper of the Light',k:'Game',d:'Hold the lighthouse beam on each ship until it steers away from the reef.',u:GC+'keeper-of-the-light.html',img:'img/keeper-of-the-light.jpg'},
 {n:'Blockforge',k:'Game',d:'A block-building world with minigames, mods and a garage.',u:GC+'blockforge.html',img:'img/blockforge.jpg'},
 {n:'Blocklands',k:'Game',d:'A tiny voxel world to walk, build and knock apart. Needs a keyboard and mouse.',u:GC+'blocklands.html',img:'img/blocklands.jpg'},
 {n:'Button Dash UK',k:'Game',d:'Quick-fire school quizzes for primary and secondary. Beat the clock.',u:GC+'button-dash-uk.html',img:'img/button-dash-uk.jpg'},
 {n:'Discord Bot Maker',k:'Tool',d:'Pick commands from a menu and get the files for a working Discord bot.',u:GC+'discord-bot-maker.html',img:'img/discord-bot-maker.jpg'},
 {n:'Bot Invite Builder',k:'Tool',d:'Make the official link that adds a bot to a server.',u:GC+'bot-invite-builder.html',img:'img/bot-invite-builder.jpg'},
 {n:'Ethical Hacking Kitchen',k:'Tool',d:'21 encoders, decoders, ciphers and formatters for puzzles and everyday coding.',u:GC+'ethical-hacking-kitchen.html',img:'img/ethical-hacking-kitchen.jpg'},
 {n:'API Foundry',k:'Tool',d:'Describe an API and get endpoints, a spec, a Node server and a mock to test.',u:GC+'api-foundry.html',img:'img/api-foundry.jpg'},
 {n:'Vault Keys',k:'Tool',d:'Make strong passwords and test the ones you have, all on your own device.',u:GC+'vault-keys.html',img:'img/vault-keys.jpg'},
 {n:'Link Extractor',k:'Tool',d:'Paste a page’s HTML and pull out its links, files, images and video.',u:GC+'link-extractor.html',img:'img/link-extractor.jpg'},
 {n:'Script Finder',k:'Tool',d:'Paste a page’s source and list every script it loads.',u:GC+'script-finder.html',img:'img/script-finder.jpg'},
 {n:'Snip Links',k:'Tool',d:'Turn a long web address into a short one. Saving links only works on Claude.',u:GC+'snip-links.html',img:'img/snip-links.jpg'},
 {n:'Launchpad Publisher',k:'Tool',d:'Upload a file or paste your code, and give the page its own link. Publishing only works on Claude.',u:GC+'launchpad-publisher.html',img:'img/launchpad-publisher.jpg'}
];

// Projects open in play.html, which has the Exit button. Code Wars and Codey have their own way back.
const slug=p=>p.n.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const link=p=>/^(codewars|codey|http|galaxy|boss|pixel|beats|type|daily)/.test(p.u)?p.u:'play.html#'+slug(p);
