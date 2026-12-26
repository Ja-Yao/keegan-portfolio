import { getDb } from "../src/lib/firebase.server";
import {
  seedAuthors,
  seedEducation,
  seedPosters,
  seedPublications,
  seedSiteProfile,
  seedTalks,
  seedTeaching,
  seedVenues,
  seedWorks,
} from "./seed-data";

const isDryRun = process.argv.includes("--dry-run");

function withoutId<T extends { id: string }>(item: T): Omit<T, "id"> {
  const { id: _id, ...rest } = item;
  return rest;
}

async function main() {
  const summary = [
    ["site/profile", 1],
    ["authors", seedAuthors.length],
    ["venues", seedVenues.length],
    ["publications", seedPublications.length],
    ["works", seedWorks.length],
    ["talks", seedTalks.length],
    ["posters", seedPosters.length],
    ["teaching", seedTeaching.length],
    ["education", seedEducation.length],
  ] as const;

  if (isDryRun) {
    console.log("Dry run — no writes performed:");
    for (const [col, count] of summary) {
      console.log(`  ${col}: ${count} doc(s)`);
    }
    return;
  }

  const db = getDb();
  const batch = db.batch();

  batch.set(db.doc("site/profile"), seedSiteProfile, { merge: false });

  for (const author of seedAuthors) {
    batch.set(db.collection("authors").doc(author.id), withoutId(author), {
      merge: false,
    });
  }
  for (const venue of seedVenues) {
    batch.set(db.collection("venues").doc(venue.id), withoutId(venue), {
      merge: false,
    });
  }
  for (const pub of seedPublications) {
    batch.set(db.collection("publications").doc(pub.id), withoutId(pub), {
      merge: false,
    });
  }
  for (const work of seedWorks) {
    batch.set(db.collection("works").doc(work.id), withoutId(work), {
      merge: false,
    });
  }
  for (const talk of seedTalks) {
    batch.set(db.collection("talks").doc(talk.id), withoutId(talk), {
      merge: false,
    });
  }
  for (const poster of seedPosters) {
    batch.set(db.collection("posters").doc(poster.id), withoutId(poster), {
      merge: false,
    });
  }
  for (const course of seedTeaching) {
    batch.set(db.collection("teaching").doc(course.id), withoutId(course), {
      merge: false,
    });
  }
  for (const edu of seedEducation) {
    batch.set(db.collection("education").doc(edu.id), withoutId(edu), {
      merge: false,
    });
  }

  await batch.commit();

  const target = process.env.FIRESTORE_EMULATOR_HOST
    ? `emulator (${process.env.FIRESTORE_EMULATOR_HOST})`
    : `project ${process.env.FIREBASE_PROJECT_ID || "(default)"}`;
  console.log(`Seeded Firestore on ${target}:`);
  for (const [col, count] of summary) {
    console.log(`  ${col}: ${count} doc(s)`);
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
