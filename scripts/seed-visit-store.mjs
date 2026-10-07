/** Populate only missing Visit Store fields and upload its local assets. Node 22.18+. */
import { createClient } from "@sanity/client";
import { readFile } from "node:fs/promises";
import { fallbackVisitStore } from "../lib/visit-store-content.ts";

try { process.loadEnvFile('.env.local'); } catch { /* Use supplied environment. */ }
const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = 'production', SANITY_API_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) {
  console.error('Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN to populate Visit Store.');
  process.exit(1);
}
const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false });
const documents = await client.fetch('*[_id in ["siteContent", "drafts.siteContent"]]{_id, visitStore}');
if (!documents.length) {
  console.error('No Site Content document exists. Create it in Studio before running this script.');
  process.exit(1);
}
const assets = new Map();
async function upload(path, kind) {
  if (!assets.has(path)) {
    const filename = path.split('/').pop();
    const bytes = await readFile(new URL(`../public${path}`, import.meta.url));
    const asset = await client.assets.upload(kind, bytes, { filename });
    assets.set(path, { _type: kind, asset: { _type: 'reference', _ref: asset._id } });
  }
  return assets.get(path);
}
for (const doc of documents) {
  const missing = {};
  for (const [key, fallback] of Object.entries(fallbackVisitStore)) {
    if (doc.visitStore?.[key] !== undefined && doc.visitStore?.[key] !== null) continue;
    let value = fallback;
    if (['logo', 'paymentQR'].includes(key)) value = await upload(fallback, 'image');
    else if (key === 'catalogue') value = await upload(fallback, 'file');
    else if (['slides', 'gallery'].includes(key)) {
      value = [];
      for (const [i, path] of fallback.entries()) value.push({ ...await upload(path, 'image'), _key: `${key}${i}` });
    } else if (Array.isArray(fallback)) {
      value = fallback.map((item, i) => ({ ...item, _key: `${key}${i}`, _type: key === 'socialLinks' ? 'storeSocial' : 'storeDepartment' }));
    }
    missing[`visitStore.${key}`] = value;
  }
  if (!Object.keys(missing).length) { console.log(`${doc._id}: Visit Store already populated; no changes.`); continue; }
  await client.patch(doc._id).setIfMissing({ visitStore: { _type: 'visitStore' } }).commit();
  await client.patch(doc._id).setIfMissing(missing).commit();
  console.log(`${doc._id}: added ${Object.keys(missing).length} missing Visit Store fields.`);
}
