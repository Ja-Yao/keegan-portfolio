import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

import { FieldValue } from "firebase-admin/firestore";

import { getDb } from "../src/lib/firebase.server";

const CHUNK_SIZE_BYTES = 700 * 1024; // 700 KB (safely under Firestore's 1 MiB doc limit)

function getFlagValue(args: string[], flag: string): string | undefined {
  const idx = args.indexOf(flag);
  if (idx === -1) return undefined;
  return args[idx + 1];
}

function defaultUpdatedLabel(): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date());
}

async function main() {
  const args = process.argv.slice(2);
  const filePathArg = args.find((a) => !a.startsWith("--"));

  if (!filePathArg) {
    console.error(
      'Usage: bun run cv:upload <path-to-pdf> [--label "Month YYYY"] [--filename "Keegan_Yao_CV.pdf"]'
    );
    process.exit(1);
  }

  const absolutePath = resolve(filePathArg);
  const fileBuffer = await readFile(absolutePath);

  if (fileBuffer.byteLength === 0) {
    throw new Error("PDF file is empty.");
  }

  const magic = fileBuffer.subarray(0, 5).toString("ascii");
  if (magic !== "%PDF-") {
    throw new Error(`File does not appear to be a valid PDF (header: ${magic}).`);
  }

  const updatedLabel = getFlagValue(args, "--label") ?? defaultUpdatedLabel();
  const fileName =
    getFlagValue(args, "--filename") ?? basename(absolutePath);
  const sha256 = createHash("sha256").update(fileBuffer).digest("hex");

  const chunks: Uint8Array[] = [];
  for (let offset = 0; offset < fileBuffer.byteLength; offset += CHUNK_SIZE_BYTES) {
    chunks.push(
      new Uint8Array(
        fileBuffer.subarray(
          offset,
          Math.min(offset + CHUNK_SIZE_BYTES, fileBuffer.byteLength)
        )
      )
    );
  }

  const db = getDb();
  const existingChunksSnap = await db.collection("site/cv/chunks").get();

  const batch = db.batch();
  batch.set(
    db.doc("site/cv"),
    {
      fileName,
      contentType: "application/pdf",
      sizeBytes: fileBuffer.byteLength,
      chunkCount: chunks.length,
      updatedLabel,
      updatedAt: FieldValue.serverTimestamp(),
      sha256,
    },
    { merge: false }
  );

  for (let i = 0; i < chunks.length; i++) {
    batch.set(
      db.doc(`site/cv/chunks/${i}`),
      {
        index: i,
        data: chunks[i],
      },
      { merge: false }
    );
  }

  for (const doc of existingChunksSnap.docs) {
    const idx = Number(doc.id);
    if (!Number.isInteger(idx) || idx >= chunks.length) {
      batch.delete(doc.ref);
    }
  }

  await batch.commit();

  console.log(
    `Uploaded ${fileName} (${fileBuffer.byteLength} bytes, ${chunks.length} chunk(s), sha256=${sha256.slice(0, 12)}…, label="${updatedLabel}")`
  );
}

main().catch((err) => {
  console.error("CV upload failed:", err);
  process.exit(1);
});
