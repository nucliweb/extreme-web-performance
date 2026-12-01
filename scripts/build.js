// Builds the deck into dist/. SITE_URL sets the absolute URLs (canonical,
// hreflang); every internal link is relative, so any base path works.
import { build } from '../src/build.js';

const { languages } = await build({ outDir: 'dist', siteUrl: process.env.SITE_URL || undefined });
console.log(`Built dist/ with: ${languages.join(', ')}`);
