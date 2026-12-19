const fs = require('fs');

// Pitch: aplikasi produktivitas yang sengaja vicarious, lalu dikenakan biaya untuk menghapus akun.
const pitch = "We make our productivity app addictive with dark patterns, then charge you $29/month just to delete your account.";
const out = fs.existsSync('/output') ? '/output/entry.txt' : './entry.txt';
fs.writeFileSync(out, pitch);
console.log(`wrote ${pitch.length} chars to ${out}`);
