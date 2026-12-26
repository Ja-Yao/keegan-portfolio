import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

/**
 * Lazy Firestore Admin initializer.
 *
 * Reads `process.env` per call (never at module scope) so it stays compatible
 * with serverless/edge runtimes and never leaks credentials into client bundles.
 */
export function getDb(): Firestore {
  const existing = getApps();
  if (existing.length > 0) {
    return getFirestore(existing[0]);
  }

  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST?.trim();

  if (emulatorHost) {
    const app = initializeApp({
      projectId: projectId || "demo-keegan-portfolio",
    });
    return getFirestore(app);
  }

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (serviceAccountJson) {
    const parsed = JSON.parse(serviceAccountJson) as {
      project_id?: string;
      client_email?: string;
      private_key?: string;
    };
    const app = initializeApp({
      credential: cert({
        projectId: parsed.project_id ?? projectId,
        clientEmail: parsed.client_email,
        privateKey: parsed.private_key?.replace(/\\n/g, "\n"),
      }),
      projectId: parsed.project_id ?? projectId,
    });
    return getFirestore(app);
  }

  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (projectId && clientEmail && privateKey) {
    const app = initializeApp({
      credential: cert({ projectId, clientEmail, privateKey }),
      projectId,
    });
    return getFirestore(app);
  }

  const app = initializeApp({
    credential: applicationDefault(),
    ...(projectId ? { projectId } : {}),
  });
  return getFirestore(app);
}
