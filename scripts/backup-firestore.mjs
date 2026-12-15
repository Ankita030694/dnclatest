import fs from "node:fs";
import path from "node:path";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, Timestamp } from "firebase/firestore";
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

function serializeValue(val) {
  if (val === null || val === undefined) return val;
  if (val instanceof Timestamp) {
    return {
      __firestoreType: "Timestamp",
      seconds: val.seconds,
      nanoseconds: val.nanoseconds,
    };
  }
  if (val instanceof Date) {
    return {
      __firestoreType: "Date",
      iso: val.toISOString(),
    };
  }
  if (Array.isArray(val)) {
    return val.map(serializeValue);
  }
  if (typeof val === "object") {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = serializeValue(v);
    }
    return out;
  }
  return val;
}

async function main() {
  const rootDir = process.cwd();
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

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  // Optional sign-in if read rules require auth
  const email = process.env.FIREBASE_AUTH_EMAIL;
  const password = process.env.FIREBASE_AUTH_PASSWORD;
  if (email && password) {
    const auth = getAuth(app);
    await signInWithEmailAndPassword(auth, email, password);
    console.log("Signed in for backup.");
  }

  console.log(`Connecting to Firestore project: ${firebaseConfig.projectId}`);

  // 1. Dump blogs + subcollections (faqs, reviews)
  const blogsSnap = await getDocs(collection(db, "blogs"));
  const blogs = [];
  for (const docSnap of blogsSnap.docs) {
    const [faqsSnap, reviewsSnap] = await Promise.all([
      getDocs(collection(db, "blogs", docSnap.id, "faqs")),
      getDocs(collection(db, "blogs", docSnap.id, "reviews")),
    ]);

    blogs.push({
      id: docSnap.id,
      data: serializeValue(docSnap.data()),
      subcollections: {
        faqs: faqsSnap.docs.map((f) => ({
          id: f.id,
          data: serializeValue(f.data()),
        })),
        reviews: reviewsSnap.docs.map((r) => ({
          id: r.id,
          data: serializeValue(r.data()),
        })),
      },
    });
  }

  // 2. Dump blog_images (optional collection tracking inline blog images)
  let blogImages = [];
  try {
    const blogImagesSnap = await getDocs(collection(db, "blog_images"));
    blogImages = blogImagesSnap.docs.map((docSnap) => ({
      id: docSnap.id,
      data: serializeValue(docSnap.data()),
    }));
  } catch (err) {
    console.warn("Skipping blog_images (could not read):", err.message);
  }

  // 3. Dump projects
  const projectsSnap = await getDocs(collection(db, "projects"));
  const projects = projectsSnap.docs.map((docSnap) => ({
    id: docSnap.id,
    data: serializeValue(docSnap.data()),
  }));

  const dump = {
    meta: {
      exportedAt: new Date().toISOString(),
      sourceProjectId: firebaseConfig.projectId,
      counts: {
        blogs: blogs.length,
        blogFaqs: blogs.reduce((sum, b) => sum + b.subcollections.faqs.length, 0),
        blogReviews: blogs.reduce(
          (sum, b) => sum + b.subcollections.reviews.length,
          0
        ),
        blog_images: blogImages.length,
        projects: projects.length,
      },
    },
    collections: {
      blogs,
      blog_images: blogImages,
      projects,
    },
  };

  const outDir = path.join(rootDir, "db-backup");
  fs.mkdirSync(outDir, { recursive: true });

  const outFile =
    process.argv[2] || path.join(outDir, "firestore-dump.json");
  fs.writeFileSync(outFile, JSON.stringify(dump, null, 2), "utf8");

  console.log("Backup complete!");
  console.log("File:", outFile);
  console.log("Counts:", dump.meta.counts);
  process.exit(0);
}

main().catch((err) => {
  console.error("Backup failed:", err);
  process.exit(1);
});
