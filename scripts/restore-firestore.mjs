import fs from "node:fs";
import path from "node:path";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, Timestamp } from "firebase/firestore";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const content = fs.readFileSync(filePath, "utf8");
  const env = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }
  return env;
}

function deserializeValue(val) {
  if (val === null || val === undefined) return val;
  if (Array.isArray(val)) {
    return val.map(deserializeValue);
  }
  if (typeof val === "object") {
    if (val.__firestoreType === "Timestamp") {
      return new Timestamp(val.seconds, val.nanoseconds);
    }
    if (val.__firestoreType === "Date") {
      return new Date(val.iso);
    }
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = deserializeValue(v);
    }
    return out;
  }
  return val;
}

async function main() {
  const rootDir = process.cwd();
  const dumpPath =
    process.argv[2] || path.join(rootDir, "db-backup", "firestore-dump.json");

  if (!fs.existsSync(dumpPath)) {
    console.error(`Dump file not found: ${dumpPath}`);
    process.exit(1);
  }

  const envFromFile = loadEnvFile(path.join(rootDir, ".env.local"));
  const getEnv = (key) => process.env[key] || envFromFile[key];

  const firebaseConfig = {
    apiKey: getEnv("NEXT_PUBLIC_FIREBASE_API_KEY"),
    authDomain: getEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN"),
    projectId: getEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID"),
    storageBucket: getEnv("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET"),
    messagingSenderId: getEnv("NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID"),
    appId: getEnv("NEXT_PUBLIC_FIREBASE_APP_ID"),
    measurementId: getEnv("NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID"),
  };

  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    console.error("Missing Firebase configuration in .env.local");
    process.exit(1);
  }

  const dump = JSON.parse(fs.readFileSync(dumpPath, "utf8"));
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  // If your Firestore write rules require authentication, pass FIREBASE_AUTH_EMAIL & FIREBASE_AUTH_PASSWORD
  const email = process.env.FIREBASE_AUTH_EMAIL;
  const password = process.env.FIREBASE_AUTH_PASSWORD;
  if (email && password) {
    const auth = getAuth(app);
    await signInWithEmailAndPassword(auth, email, password);
    console.log("Signed in as admin for restore.");
  }

  console.log(`Restoring dump from ${dumpPath}`);
  console.log(`Target Firestore project: ${firebaseConfig.projectId}`);

  const blogs = dump.collections?.blogs ?? [];
  let faqCount = 0;
  let reviewCount = 0;

  for (const blog of blogs) {
    await setDoc(doc(db, "blogs", blog.id), deserializeValue(blog.data));

    const faqs = blog.subcollections?.faqs ?? [];
    for (const faq of faqs) {
      await setDoc(
        doc(db, "blogs", blog.id, "faqs", faq.id),
        deserializeValue(faq.data)
      );
      faqCount++;
    }

    const reviews = blog.subcollections?.reviews ?? [];
    for (const rev of reviews) {
      await setDoc(
        doc(db, "blogs", blog.id, "reviews", rev.id),
        deserializeValue(rev.data)
      );
      reviewCount++;
    }
  }
  console.log(
    `Restored ${blogs.length} blogs (${faqCount} faqs, ${reviewCount} reviews).`
  );

  const blogImages = dump.collections?.blog_images ?? [];
  for (const img of blogImages) {
    await setDoc(doc(db, "blog_images", img.id), deserializeValue(img.data));
  }
  console.log(`Restored ${blogImages.length} blog_images.`);

  const projects = dump.collections?.projects ?? [];
  for (const project of projects) {
    await setDoc(
      doc(db, "projects", project.id),
      deserializeValue(project.data)
    );
  }
  console.log(`Restored ${projects.length} projects.`);

  console.log("Database migration/restore complete!");
  process.exit(0);
}

main().catch((err) => {
  console.error("Restore failed:", err);
  console.error(
    "\nTip: If you got a permission-denied error, set FIREBASE_AUTH_EMAIL and FIREBASE_AUTH_PASSWORD (your admin login for the target Firebase project) before running this script."
  );
  process.exit(1);
});
