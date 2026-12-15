export interface NoteCodeBlock {
  caption?: string;
  code: string;
}

export interface NoteSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: NoteCodeBlock;
}

export interface EngineeringNote {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readingTime: string;
  tags: string[];
  relatedProjectSlug: string;
  sections: NoteSection[];
}

export const engineeringNotes: EngineeringNote[] = [
  {
    slug: "preventing-silent-data-leakage-stratifiedgroupkfold",
    title: "Preventing Silent Data Leakage with StratifiedGroupKFold",
    summary:
      "SleepAI's dataset hid 242 duplicate records among 374 rows. Random splits leaked profiles across train and test — grouped folds fixed the evaluation, not the model.",
    date: "2026-12-15",
    readingTime: "4 min read",
    tags: ["Machine Learning", "Evaluation", "scikit-learn"],
    relatedProjectSlug: "sleepai",
    sections: [
      {
        heading: "The dataset looked bigger than it was",
        paragraphs: [
          "The SleepAI capstone dataset arrived as 374 rows. A deduplication audit showed only 109 unique profiles behind those rows, with 242 duplicate records reusing the same profiles. The model was not the first problem — the evaluation was.",
          "With a random train/test split or ordinary KFold, rows from the same profile land on both sides of the split. The model memorizes profile-specific patterns in training and gets rewarded for recognizing them at test time. Scores look strong, ship confidently, and quietly fail on genuinely new people.",
        ],
      },
      {
        heading: "Split on the entity, not on the row",
        paragraphs: [
          "The fix is to make the profile the sampling unit. StratifiedGroupKFold keeps every row of one profile inside a single fold while still balancing class proportions across folds, so validation measures performance on unseen profiles — the only number that matters for a screening tool.",
        ],
        code: {
          caption: "Grouped, stratified evaluation (scikit-learn)",
          code: `from sklearn.model_selection import StratifiedGroupKFold

cv = StratifiedGroupKFold(n_splits=5, shuffle=True, random_state=42)

for train_idx, test_idx in cv.split(X, y, groups=df["profile_id"]):
    # No profile_id appears in both train_idx and test_idx.
    ...`,
        },
      },
      {
        heading: "What changed in the reported numbers",
        paragraphs: [
          "Under grouped folds, the soft-voting ensemble (RandomForest + HistGradientBoosting + CalibratedSVC) reported 89.30% accuracy, 0.8646 macro-F1, and 0.9109 ROC-AUC (OvR). Those figures are less flattering than a leaky random split — and they are the first ones worth trusting.",
        ],
        bullets: [
          "Audit duplicates by entity ID before any split; count unique entities, not rows.",
          "If one entity produces multiple rows, groups = that entity in every CV splitter.",
          "Prefer StratifiedGroupKFold when classes are imbalanced so folds stay representative.",
          "Treat any suspiciously perfect random-split score as a leakage symptom, not a win.",
        ],
      },
      {
        heading: "The rule to keep",
        paragraphs: [
          "Evaluation design is part of the model. If the split does not mirror how the system will meet new data, the metrics are decoration. Group first, tune second.",
        ],
      },
    ],
  },
  {
    slug: "shipping-fastapi-ml-ensemble-on-vercel-serverless-without-pandas",
    title: "Shipping a FastAPI ML Ensemble on Vercel Serverless Without Pandas",
    summary:
      "Inference does not need DataFrames. SleepAI's FastAPI runtime does pure Python + NumPy feature engineering on Vercel Serverless, served by a Next.js 16.5 frontend.",
    date: "2026-12-15",
    readingTime: "4 min read",
    tags: ["FastAPI", "Serverless", "NumPy", "Next.js"],
    relatedProjectSlug: "sleepai",
    sections: [
      {
        heading: "Pandas is a training tool, not a runtime dependency",
        paragraphs: [
          "Serverless functions pay for every import at cold start. SleepAI's inference path never needs a DataFrame: one request carries 12 raw inputs, and the model consumes a fixed 24-feature vector. Importing pandas to turn one form submission into a table is weight without benefit.",
          "So the runtime is deliberately boring: validate the 12 fields, build a NumPy array in pure Python, apply the same arithmetic used in training, and hand the vector to the ensemble.",
        ],
        code: {
          caption: "Runtime-shaped inference (FastAPI + NumPy, no pandas)",
          code: `import numpy as np
from fastapi import FastAPI

app = FastAPI()  # ensemble loaded once at module scope

@app.post("/predict")
def predict(payload: dict) -> dict:
    features = build_features(payload)  # 12 raw inputs -> 24 engineered features
    proba = ensemble.predict_proba(np.asarray([features], dtype=float))[0]
    return {"probabilities": proba.tolist()}`,
        },
      },
      {
        heading: "How the pieces fit together",
        paragraphs: [
          "The browser talks to a Next.js 16.5 App Router frontend. The form posts to a FastAPI endpoint deployed as a Python Serverless Function on the same Vercel project, so there is one deployment with two runtimes. The ensemble — RandomForest, HistGradientBoosting, and CalibratedSVC under soft voting — returns class probabilities, and calibration keeps the SVC comparable with the tree models when probabilities are averaged.",
        ],
        bullets: [
          "One Vercel project, two runtimes: TypeScript frontend + Python inference function.",
          "Feature engineering is hand-written NumPy, kept in parity with the offline training transform.",
          "Zero pandas at runtime: faster cold starts and a smaller deployment.",
          "Probabilities, not just a label, so the UI can show class confidence honestly.",
        ],
      },
      {
        heading: "The tradeoff to respect",
        paragraphs: [
          "Manual transforms are code you own. Every imputation, encoding, and derived feature must match training exactly, or predictions drift silently. The parity between the offline pipeline and the NumPy runtime is the part worth testing — fixture inputs in, expected feature vectors out.",
          "For a 12-input clinical-style form this trade is worth it. For wide, messy tabular data with heavy string wrangling, pandas earns its import cost. Match the runtime to the shape of the request, not to habit.",
        ],
      },
    ],
  },
];

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return engineeringNotes.find((note) => note.slug === slug);
}
