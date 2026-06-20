// Performance Review & Progression Service

export const reviewsData = {
  1: {
    period: "Week 1 Review",
    titleBefore: "Junior Data Analyst",
    titleAfter: "Data Analyst",
    managerNote: "Outstanding job! Sarah Johnson in Sales is extremely pleased with the clean extraction of Q1 revenue splits. Your query logic was clean and join parameters matched the relational database rules perfectly.",
    strengths: [
      "Demonstrated accurate join parameters between order header and details.",
      "Accurate implementation of aggregation functions (SUM) for total revenues.",
      "Effective filtering using WHERE constraints for date/region queries."
    ],
    improvements: [
      "Consider using uppercase styling for SQL reserved keywords (SELECT, JOIN, WHERE) to improve standard readability.",
      "Check indexes when dealing with large table records."
    ]
  },
  2: {
    period: "Week 2 Review",
    titleBefore: "Data Analyst",
    titleAfter: "Business Intelligence Analyst",
    managerNote: "Fantastic data transformation work! Kayode Ibrahim from Data Governance audited your applied steps log and certified the Q1 retail feed. Eliminating duplicates and imputing missing rates guarantees our reporting will be bulletproof.",
    strengths: [
      "Purged redundant API posting records completely without data loss.",
      "Correctly resolved text formatting anomalies across customer and employee names.",
      "Created a valid Total Revenue calculated field."
    ],
    improvements: [
      "Ensure missing unit prices are matched explicitly against inventory records instead of general averages."
    ]
  },
  3: {
    period: "Week 3 Review",
    titleBefore: "Business Intelligence Analyst",
    titleAfter: "Senior Data Analyst",
    managerNote: "Excellent report design! Your dashboard provides a clean executive screen. The CEO was able to identify North America as our primary growth channel within seconds. It looks highly professional.",
    strengths: [
      "Created clean, uncluttered visual cards for Total Revenue and Orders.",
      "Mapped charts accurately to trend dimensions and region segments.",
      "Designed clean widget layouts aligned with corporate UX guidelines."
    ],
    improvements: [
      "Remember to include legends or clear label tags in charts so they can stand alone without explanation."
    ]
  },
  4: {
    period: "Week 4 Review",
    titleBefore: "Senior Data Analyst",
    titleAfter: "Certified Data Analyst Graduate",
    managerNote: "Heartiest congratulations! You presented the Q1 analytics deck to the board of directors with confidence and clarity. Your strategic recommendation on electronics expansions was approved by Tariq Zamani, and will be launched in Q2. Outstanding internship progression!",
    strengths: [
      "Compelling slide flow aligning database findings to executive actions.",
      "Effective slide design and clear bullet structures.",
      "Provided realistic growth forecasts supported by clean calculations."
    ],
    improvements: [
      "Maintain a slow, steady presentation pace and continue building business communications skillsets."
    ]
  }
};

export const getPerformanceReview = (week, score) => {
  const baseReview = reviewsData[week];
  if (!baseReview) return null;

  return {
    ...baseReview,
    score: score,
    managerName: "Paul Chen",
    managerRole: "Analytics Lead"
  };
};
