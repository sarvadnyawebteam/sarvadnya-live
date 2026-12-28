// CHANGE: 2026-12-28 — owner moved the official WhatsApp number from 9321028664 to
// 9821309060. This script updates the live `settings` document and scrubs the retired
// number from the DB-backed public content collections (news, learning_content,
// celebrations). The same replacements are already applied to the repo seed files.
//
// SAFETY
//   - Dry-run by default. Pass --apply to write.
//   - Only touches the four listed collections.
//   - Replaces only the exact retired number formats; everything else is left alone.
//   - Idempotent: a second run reports zero changes.
//
// USAGE
//   node scripts/migrate-whatsapp-9821309060.mjs            # show what would change
//   node scripts/migrate-whatsapp-9821309060.mjs --apply    # write it
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { MongoClient } = require('mongodb');
const dotenv = require('../node_modules/dotenv/lib/main.js');
dotenv.config({ path: decodeURIComponent(new URL('../.env', import.meta.url).pathname) });

const APPLY = process.argv.includes('--apply');
const OLD_WHATSAPP = '9321028664';
const NEW_WHATSAPP = '9821309060';

const REPLACEMENTS = [
  ['+91 93210 28664', '+91 98213 09060'],
  ['93210 28664', '98213 09060'],
  ['919321028664', '919821309060'],
  [OLD_WHATSAPP, NEW_WHATSAPP],
];

const CONTENT_COLLECTIONS = ['news', 'learning_content', 'celebrations'];

const replaceString = (value) => {
  let out = value;
  for (const [from, to] of REPLACEMENTS) out = out.split(from).join(to);
  return out;
};

/** Recursively rewrite string fields; returns a new value plus whether anything changed. */
const rewrite = (value) => {
  if (typeof value === 'string') {
    const next = replaceString(value);
    return { value: next, changed: next !== value };
  }
  if (Array.isArray(value)) {
    let changed = false;
    const next = value.map((item) => {
      const r = rewrite(item);
      if (r.changed) changed = true;
      return r.value;
    });
    return { value: next, changed };
  }
  if (value && typeof value === 'object' && !(value instanceof Date) && !Buffer.isBuffer(value)) {
    let changed = false;
    const next = {};
    for (const [key, item] of Object.entries(value)) {
      const r = rewrite(item);
      if (r.changed) changed = true;
      next[key] = r.value;
    }
    return { value: next, changed };
  }
  return { value, changed: false };
};

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is not set — aborting.');
  process.exit(1);
}

const maskUri = (uri) => uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@');
const client = new MongoClient(process.env.MONGODB_URI, {
  connectTimeoutMS: 10000,
  serverSelectionTimeoutMS: 10000,
});

try {
  await client.connect();
  const db = client.db();
  console.log(`target: ${maskUri(process.env.MONGODB_URI)} (db "${db.databaseName}")`);
  console.log(`mode:   ${APPLY ? 'APPLY' : 'DRY RUN (pass --apply to write)'}`);

  const now = new Date();
  let totalChanged = 0;

  const settings = db.collection('settings');
  const setting = await settings.findOne({ key: 'NEXT_PUBLIC_WHATSAPP_PHONE' });
  if (!setting) {
    console.warn('WARN settings key NEXT_PUBLIC_WHATSAPP_PHONE not found');
  } else if (String(setting.value) === NEW_WHATSAPP) {
    console.log(`settings.NEXT_PUBLIC_WHATSAPP_PHONE: already ${NEW_WHATSAPP} — skip`);
  } else {
    console.log(`settings.NEXT_PUBLIC_WHATSAPP_PHONE: ${setting.value} -> ${NEW_WHATSAPP}`);
    totalChanged++;
    if (APPLY) {
      await settings.updateOne(
        { _id: setting._id },
        { $set: { value: NEW_WHATSAPP, updatedAt: now } },
      );
    }
  }

  for (const name of CONTENT_COLLECTIONS) {
    const collection = db.collection(name);
    const docs = await collection.find({}).toArray();
    let changedDocs = 0;
    for (const doc of docs) {
      const { _id, ...rest } = doc;
      const r = rewrite(rest);
      if (!r.changed) continue;
      changedDocs++;
      totalChanged++;
      const fields = Object.keys(rest).filter((key) => rewrite(rest[key]).changed);
      console.log(`  ${name} ${String(doc.slug || doc.title || _id).slice(0, 60)}: ${fields.join(', ')}`);
      if (APPLY) {
        const update = { ...r.value };
        if ('updatedAt' in doc) update.updatedAt = now;
        await collection.updateOne({ _id }, { $set: update });
      }
    }
    console.log(`${name}: ${changedDocs} document(s) ${APPLY ? 'updated' : 'would update'}`);
  }

  console.log(`${APPLY ? 'updated' : 'would update'} ${totalChanged} item(s) total`);
  if (!APPLY && totalChanged > 0) console.log('Dry run complete. Re-run with --apply to write.');
} finally {
  await client.close();
}
