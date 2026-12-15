
/**
 * Recommendation Model
 * مدل اطلاعات پیشنهادهای هوشمند همیار سنگ
 */

// وضعیت پیشنهاد
export const RECOMMENDATION_STATUSES = [
  "pending",
  "processing",
  "completed",
  "failed",
];

/**
 * ساختار هر سنگ پیشنهادی:
 *
 * {
 *   stoneId: "stone-001",
 *   rank: 1,
 *   score: null,
 *   reasons: [],
 *   warnings: [],
 *   evidenceRefs: []
 * }
 *
 * score فعلاً null است؛
 * معیار امتیازدهی بعداً با تأیید کارشناسی تعیین می‌شود.
 */

/**
 * ساختار نتیجه کارشناسی:
 */

export function createRecommendation(projectId) {
  return {
    id: null,

    projectId: projectId,

    status: "pending",

    results: [],

    expertSummary: "",

    analysis: {
      strengths: [],
      limitations: [],
      notes: [],
    },

    evidence: [],

    modelInfo: {
      provider: null,
      model: null,
      version: null,
    },

    createdAt: null,

    completedAt: null,
  };
}
