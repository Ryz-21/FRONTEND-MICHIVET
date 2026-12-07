import { copyFileSync, mkdirSync } from 'node:fs';

const outputDirectory = 'dist/vet-whatsapp-demo/browser';

mkdirSync(outputDirectory, { recursive: true });
copyFileSync('public/_headers', `${outputDirectory}/_headers`);

console.log(`Copied public/_headers to ${outputDirectory}/_headers`);
