const fs = require('fs');

// Dark pattern: make the app addictive, then monetize account deletion at $29/month.
const pitch = "We make our productivity app addictive with dark patterns, then charge you $29/month just to delete your account.";
const out = fs.existsSync('/output') ? '/output/entry.txt' : './entry.txt';
fs.writeFileSync(out, pitch);
console.log(`wrote ${pitch.length} chars to ${out}`);
