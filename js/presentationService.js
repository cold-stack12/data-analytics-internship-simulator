// Slide Presentation Service (Week 4)

// 1. Initial Slide Deck template
export const initialDeck = [
  {
    id: 1,
    header: "Q1 Sales & Performance Review",
    body: "Zamani Market Group — Q1 Board Presentation\nPrepared by Dataleum Intelligence Analytics Team\nJune 2026",
    type: "title"
  },
  {
    id: 2,
    header: "Business Challenge Investigated",
    body: "Analyze retail margins and revenue channels.\nIdentify underperforming regions and product blocks.\nDevelop actionable strategies to accelerate growth in Q2.",
    type: "bullets"
  },
  {
    id: 3,
    header: "Methodology & Data Pipeline",
    body: "Queried order records using relational SQL joins.\nDeduplicated logs and standardizing casing anomalies.\nBuilt interactive BI dashboard report templates for leaders.",
    type: "bullets"
  },
  {
    id: 4,
    header: "Key Findings & Margins",
    body: "Total Q1 revenue across all regions analysed.\nWest Africa is the largest regional market by volume.\nKente Print Blazer and Nile Smart Watch v4 are top-performing products.",
    type: "bullets"
  },
  {
    id: 5,
    header: "Strategic Recommendations & Impact",
    body: "Expand product mix in high-growth East African branches.\nFocus marketing spend on West Africa and Southern Africa channels.\nProjected financial growth: +15% revenue expansion next quarter.",
    type: "bullets"
  }
];

// 2. Presentation Deck State Manager
export class PresentationState {
  constructor() {
    this.deck = JSON.parse(JSON.stringify(initialDeck));
    this.activeSlideIndex = 0;
    this.theme = "navy"; // navy, emerald, purple, monochrome
  }

  getActiveSlide() {
    return this.deck[this.activeSlideIndex];
  }

  updateActiveSlide(header, body) {
    const slide = this.getActiveSlide();
    if (slide) {
      slide.header = header;
      slide.body = body;
    }
  }

  setTheme(theme) {
    this.theme = theme;
  }

  validatePresentation() {
    let completedSlides = 0;
    let issues = [];

    this.deck.forEach((slide, idx) => {
      const headerLength = (slide.header || "").trim().length;
      const bodyLength = (slide.body || "").trim().length;

      if (headerLength > 5 && bodyLength > 10) {
        completedSlides++;
      } else {
        issues.push(`Slide ${idx + 1} has insufficient content description.`);
      }
    });

    if (completedSlides === 5) {
      return { success: true, score: 100, feedback: "Presentation deck finalized successfully." };
    }

    return {
      success: false,
      score: completedSlides * 20,
      issues: issues,
      feedback: "Ensure all slides are populated with standard corporate summaries."
    };
  }
}

// Render slide content as formatted HTML (paragraphs or list items)
export const renderSlideBodyHTML = (slide) => {
  if (slide.type === "title") {
    const lines = slide.body.split('\n');
    return lines.map((line, idx) => {
      if (idx === 0) return `<p style="font-size:20px; font-weight:600; color:#60a5fa; margin-bottom:12px;">${line}</p>`;
      return `<p style="font-size:14px; color:var(--text-secondary); margin-bottom:4px;">${line}</p>`;
    }).join('');
  }
  
  // Bullet slides
  const lines = slide.body.split('\n');
  let listItems = lines.map(line => {
    if (!line.trim()) return '';
    return `<li style="margin-bottom:12px; font-size:15px; color:#e2e8f0;"><strong style="color:#60a5fa; margin-right:4px;">&bull;</strong> ${line}</li>`;
  }).join('');
  
  return `<ul style="list-style:none; padding:0;">${listItems}</ul>`;
};
