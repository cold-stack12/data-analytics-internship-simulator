// Simulated Corporate Communication Service

// 1. Email Inbox Datastore
export const emails = [
  // Week 1 Emails
  {
    id: "w1_hr_welcome",
    week: 1,
    from: "Christianah Osei <hr@dataleumintelligence.com>",
    senderName: "Christianah Osei",
    senderRole: "HR & People Operations",
    subject: "Welcome to Dataleum Intelligence — Your Internship Starts Today! 🎉",
    date: "2026-06-02",
    snippet: "On behalf of everyone at Dataleum Intelligence, a warm welcome to you as you begin your...",
    unread: true,
    body: `
      <p>Dear <strong>New Analyst</strong>,</p>
      <p>On behalf of the entire team at <strong>Dataleum Intelligence</strong>, welcome! We are thrilled to have you join us as a <strong>Junior Data Analyst</strong> intern. Today marks the start of what we hope will be a rewarding, challenging, and genuinely exciting four weeks.</p>

      <p><strong>🏢 Your Department &amp; Team</strong></p>
      <p>You will be embedded in the <strong>Analytics Department</strong>, working directly under the supervision of <strong>Paul Chen</strong> (Analytics Lead). Your work will support our various client accounts, including our primary retainers with Insight Retail Group (IRG) and Zamani Market Group.</p>
      <p>Our Data Governance &amp; QA Lead, <strong>Kayode Ibrahim</strong>, will also review and sign off on your dataset outputs to ensure compliance with our strict data handling policies.</p>

      <p><strong>📅 Your Four-Week Programme</strong></p>
      <ol>
        <li><strong>Week 1 — SQL Data Extraction:</strong> You will access a client's live order database and write SQL queries to extract sales performance metrics.</li>
        <li><strong>Week 2 — Data Cleaning &amp; Transformation:</strong> Real-world client data is messy. You will receive a raw CSV export and apply professional data cleaning techniques.</li>
        <li><strong>Week 3 — Power BI Dashboard:</strong> With clean data in hand, you will build an executive BI dashboard for a client's board review.</li>
        <li><strong>Week 4 — Board Presentation:</strong> You will distil everything into an executive presentation for the client's CEO.</li>
      </ol>

      <p><strong>📌 A Few Things to Know</strong></p>
      <ul>
        <li>Your onboarding pack, access credentials, and system logins are already set up. Check the Workspace tab to get started.</li>
        <li>Each week closes with a performance review. We use these to track your growth and provide actionable feedback.</li>
      </ul>

      <p>We believe in learning by doing. Don't hesitate to explore, make mistakes, and ask questions. Your first client brief from Paul Chen is already waiting in your inbox.</p>

      <p>Once again — welcome aboard. Let's build something great together. 🚀</p>
      <p>Warm regards,<br><strong>Christianah Osei</strong><br>HR &amp; People Operations, Dataleum Intelligence</p>
    `
  },
  {
    id: "w1_paul_welcome",
    week: 1,
    from: "Paul Chen <p.chen@dataleumintelligence.com>",
    senderName: "Paul Chen",
    senderRole: "Analytics Lead",
    subject: "Welcome to the Analytics Team & SQL Tips",
    date: "2026-06-02",
    snippet: "Welcome to the team! I'm Paul, the Analytics Lead. Here are a few SQL guidelines...",
    unread: true,
    body: `
      <p>Hi there,</p>
      <p>Welcome to the team! I'm Paul, the Analytics Lead here at Dataleum Intelligence. I'll be overseeing your client projects for the next four weeks.</p>
      <p>I'm about to forward you our first brief from our client, Insight Retail Group (IRG). SQL is our bread and butter when dealing with client databases, so getting these extraction queries right is key. Here are a few guidelines for our internal standards:</p>
      <ul>
        <li>Make sure you use <strong>INNER JOIN</strong> when combining <code>orders</code>, <code>order_details</code>, and <code>products</code>.</li>
        <li>Check the data dictionary in your sidebar if you're unsure about column names or types.</li>
        <li>Always aggregate using <code>SUM</code> for revenues (Quantity * Price) and check for proper grouping.</li>
      </ul>
      <p>Let me know if you hit any database access issues. Good luck on your first week!</p>
      <p>Best,<br><strong>Paul Chen</strong><br>Analytics Lead, Dataleum Intelligence</p>
    `
  },
  {
    id: "w1_irg_brief",
    week: 1,
    from: "Paul Chen <p.chen@dataleumintelligence.com>",
    senderName: "Paul Chen",
    senderRole: "Analytics Lead",
    subject: "FW: [ACTION REQUIRED] SQL Extraction: Q1 Sales & Performance Metrics",
    date: "2026-06-02",
    snippet: "Our client, Insight Retail Group (IRG), just sent over their brief for the Q1 performance packets...",
    unread: true,
    body: `
      <p>Hi Team,</p>
      <p>Our client, Insight Retail Group (IRG), just sent over their brief for the Q1 performance packets. Please review Sarah's requirements below and get started on the SQL extraction. The database schema, data dictionary, and ERD are all loaded into your workspace sidebar.</p>
      <p>Best,<br>Paul</p>
      <hr>
      <p><strong>From:</strong> Sarah Johnson &lt;s.johnson@insightretailgroup.com&gt;<br>
      <strong>To:</strong> Paul Chen &lt;p.chen@dataleumintelligence.com&gt;<br>
      <strong>Subject:</strong> [ACTION REQUIRED] SQL Extraction: Q1 Sales & Performance Metrics</p>
      <br>
      <p>Hi Paul,</p>
      <p>Great to have Dataleum Intelligence on board! I'm Sarah Johnson, Sales Director here at Insight Retail Group.</p>
      <p>We are currently compiling our Q1 performance packets for the executive board meeting next week. I need your team to query our order database and extract four specific data aggregates:</p>
      <ul>
        <li><strong>Top Products by Volume:</strong> Identify our top-selling products by quantity sold.</li>
        <li><strong>Regional Revenue:</strong> Calculate the total revenue generated in each sales region.</li>
        <li><strong>High-Value Customers:</strong> Find our top 5 customers who spent the most money.</li>
        <li><strong>Monthly Trends:</strong> Determine monthly revenue trends across Q1 (January to March).</li>
      </ul>
      <p>The board meeting can't be pushed, so let's get this done! Let us know if your analysts get stuck on any of our data structures.</p>
      <p>Best regards,<br><strong>Sarah Johnson</strong><br>Sales Director, Insight Retail Group</p>
    `,
    attachmentName: "InsightRetail_Schema_ERD.pdf",
    attachmentSize: "2.4 MB"
  },
  
  // Week 2 Emails
  {
    id: "w2_tunde_cleaning",
    week: 2,
    from: "Paul Chen <p.chen@dataleumintelligence.com>",
    senderName: "Paul Chen",
    senderRole: "Analytics Lead",
    subject: "FW: Raw Data Extract - Q1 Review - Zamani Market Group",
    date: "2026-06-09",
    snippet: "We've just been assigned a new client project for Zamani Market Group. Please review the forward below...",
    unread: true,
    body: `
      <p>Hi Team,</p>
      <p>We've just been assigned a new client project for Zamani Market Group. Their Regional Operations Director, Tunde Bako, sent over their raw data extract.</p>
      <p>Please open the Data Cleaning Workspace, review his requirements below, apply the necessary transformations to cleanse the tables, and submit the final certified dataset for approval by our Governance team.</p>
      <p>Best,<br>Paul</p>
      <hr>
      <p><strong>From:</strong> Tunde Bako &lt;t.bako@zamanimarket.com&gt;<br>
      <strong>To:</strong> Paul Chen &lt;p.chen@dataleumintelligence.com&gt;<br>
      <strong>Subject:</strong> Raw Data Extract - Q1 Review - Zamani Market Group</p>
      <br>
      <p>Hi Dataleum Team,</p>
      <p>Attached is the raw data pull from our regional ERPs and the e-commerce database (available in your workspace). We need to get this ready for our CCO's dashboard project, but frankly, the data is a mess.</p>
      <p>Because we still rely on regional managers typing things manually into localized ledgers, there's a lot of dirty data in here. Before we load this into any reporting tool, I need your analysts to run a thorough audit.</p>
      <p>Please keep an eye out for the following:</p>
      <ul>
        <li><strong>Duplicate profiles:</strong> I suspect some reps are logging the same customers twice to inflate their acquisition numbers. Check for spacing or casing tricks.</li>
        <li><strong>Messy formats:</strong> The dates coming out of Accra and Nairobi never seem to align with the Lagos system. Standardize them.</li>
        <li><strong>Missing or impossible data:</strong> Check the sales volumes. I've seen negative quantities logged before when a rep tries to force a return without using the proper system module. Also, make sure no transactions are missing a Customer ID.</li>
        <li><strong>Categorization:</strong> Do a quick sweep of the product table. Last month someone mapped our smartwatches to apparel.</li>
      </ul>
      <p>Clean this up and standardize the text fields so we don't look unpolished when this goes to the board. Let me know what major anomalies you find.</p>
      <p>Best,<br><strong>Tunde Bako</strong><br>Regional Operations Director | Zamani Market Group</p>
    `,
    attachmentName: "raw_q1_sales_dataset.zip",
    attachmentSize: "28 KB"
  },
  {
    id: "w2_kayode_governance",
    week: 2,
    from: "Kayode Ibrahim <k.ibrahim@dataleumintelligence.com>",
    senderName: "Kayode Ibrahim",
    senderRole: "Data Governance & QA Lead",
    subject: "Data Privacy & Governance Compliance Check",
    date: "2026-06-09",
    snippet: "Welcome to Dataleum Intelligence. Please make sure all client datasets comply with our data governance standards...",
    unread: true,
    body: `
      <p>Hello,</p>
      <p>Welcome to Dataleum Intelligence. As the internal Data Governance & QA Lead, I wanted to reach out regarding our data standards when handling client information.</p>
      <p>For the Zamani Market sales feed, we must ensure that all raw data is clean and consistent before returning it. When you perform the cleaning step this week, make sure to:</p>
      <ul>
        <li>Verify that duplicate orders are completely removed. Duplicate entries skew our clients' financial reports.</li>
        <li>Check unit prices and product categories. Blank values must be filled with sensible defaults.</li>
        <li>Ensure text fields are standardized. Casing anomalies in names and regions will break our BI groupings.</li>
      </ul>
      <p>Data compliance is not optional. Every analyst is responsible for the integrity of their datasets.</p>
      <p>Regards,<br><strong>Kayode Ibrahim</strong><br>Data Governance & QA Lead, Dataleum Intelligence</p>
    `
  },

  // Week 3 Emails
  {
    id: "w3_chidinma_dashboard",
    week: 3,
    from: "Paul Chen <p.chen@dataleumintelligence.com>",
    senderName: "Paul Chen",
    senderRole: "Analytics Lead",
    subject: "FW: URGENT: Executive Dashboard Requirements - Board Prep",
    date: "2026-06-16",
    snippet: "Zamani Market Group's CCO, Chidinma, has outlined the dashboard requirements. Let's get this built...",
    unread: true,
    body: `
      <p>Team,</p>
      <p>Our data cleaning log was approved by Governance! Now it is time to build the BI Dashboard for our client.</p>
      <p>Zamani Market Group's CCO, Chidinma Adebayo, has outlined the specific dashboard requirements below. Please download your cleaned dataset and open <strong>Power BI Desktop</strong> on your local machine to build this. Once it's ready, export it as a PDF. Upload both the <code>.pbix</code> file and the <code>.pdf</code> file to your Workspace to submit for review.</p>
      <p>Best,<br>Paul</p>
      <hr>
      <p><strong>From:</strong> Chidinma Adebayo &lt;c.adebayo@zamanimarket.com&gt;<br>
      <strong>To:</strong> Paul Chen &lt;p.chen@dataleumintelligence.com&gt;<br>
      <strong>Subject:</strong> URGENT: Executive Dashboard Requirements - Board Prep</p>
      <br>
      <p>Dataleum Team,</p>
      <p>As we prepare for the Q1 Board of Directors review, our current Excel-based reporting mechanism is no longer sufficient. We cannot execute our expansion strategy into Zambia and Tanzania while flying blind on our current regional performance.</p>
      <p>Now that you have audited the raw extracts from Operations, I need your team to design a centralized, production-ready Power BI reporting framework.</p>
      <p>Here is what I am looking for:</p>
      <ul>
        <li><strong>A solid data model:</strong> Build a clean Star Schema. I want our transactional data at the center, surrounded by our regions, branches, employees, and products. Make sure your date tables are set up correctly so we can track historical trends.</li>
        <li><strong>Core Business Metrics:</strong> I don't just want raw sales numbers. I need you to calculate actual Profit Margins, Average Order Value (AOV), Month-over-Month Revenue Growth, and Customer Retention.</li>
        <li><strong>Executive Dashboard:</strong> The final deliverable must be a highly interactive, multi-page dashboard. I need to be able to instantly see which countries are driving the highest revenue, which physical hubs are underperforming, and who our top sales executives are.</li>
        <li><strong>Design:</strong> This is going to the board. Do not use default Power BI visual templates. Keep the layout clean, corporate, and aligned with our brand (slate gray and emerald green).</li>
      </ul>
      <p>I need an analytical engine that uncovers exactly where we are losing capital. Have the initial .pbix and PDF format ready for my review by Friday morning.</p>
      <p>Regards,<br><strong>Chidinma Adebayo</strong><br>Chief Commercial Officer | Zamani Market Group</p>
    `,
    attachmentName: "certified_q1_clean.zip",
    attachmentSize: "614 KB"
  },
  {
    id: "w3_kayode_signoff",
    week: 3,
    from: "Kayode Ibrahim <k.ibrahim@dataleumintelligence.com>",
    senderName: "Kayode Ibrahim",
    senderRole: "Data Governance & QA Lead",
    subject: "RE: Data Cleaning Log Certified & Approved",
    date: "2026-06-16",
    snippet: "I have reviewed and certified your data cleaning logs. You are cleared to build the dashboard...",
    unread: true,
    body: `
      <p>Hi team,</p>
      <p>I have reviewed the data cleaning steps and verified the final output dataset. The logs look pristine, and all duplicates and null anomalies have been successfully resolved.</p>
      <p>I've signed off on the dataset, and it has been uploaded to our secure client data warehouse as <code>certified_q1_clean.csv</code>.</p>
      <p>You are now cleared to build the executive BI dashboard for Zamani Market Group. Keep up the high standard of work!</p>
      <p>Best,<br><strong>Kayode Ibrahim</strong><br>Data Governance & QA Lead, Dataleum Intelligence</p>
    `
  },

  // Week 4 Emails
  {
    id: "w4_tariq_ceo",
    week: 4,
    from: "Paul Chen <p.chen@dataleumintelligence.com>",
    senderName: "Paul Chen",
    senderRole: "Analytics Lead",
    subject: "FW: [BOARD REQUEST] Executive Presentation Prep - Q1 Performance Review",
    date: "2026-06-23",
    snippet: "Tariq Zamani, CEO of Zamani Market Group, was highly impressed with the BI report drafts. He would like you to present...",
    unread: true,
    body: `
      <p>Team,</p>
      <p>Excellent work on the deliverables so far. Tariq Zamani, the CEO of our client Zamani Market Group, just reached out. He wants us to present the findings directly to their executive board.</p>
      <p>Please formulate your findings and submit the deck for my review.</p>
      <p>Best,<br>Paul</p>
      <hr>
      <p><strong>From:</strong> Tariq Zamani &lt;t.zamani@zamanimarket.com&gt;<br>
      <strong>To:</strong> Paul Chen &lt;p.chen@dataleumintelligence.com&gt;<br>
      <strong>Subject:</strong> [BOARD REQUEST] Executive Presentation Prep - Q1 Performance Review</p>
      <br>
      <p>Hi Paul,</p>
      <p>I reviewed the Power BI report your team built for Chidinma and our operations team, and the insights on our regional sales channels are compelling. The executive board is meeting this Friday, and I would like your lead analyst to present the key findings directly to us.</p>
      <p>Please compile an executive presentation covering:</p>
      <ul>
        <li><strong>Business Problem:</strong> Frame the objective of this analytics sprint.</li>
        <li><strong>Methodology:</strong> Detail the SQL extraction and cleaning lifecycle.</li>
        <li><strong>Key Findings:</strong> Present regional growth drivers and product performance metrics.</li>
        <li><strong>Strategic Recommendations:</strong> Define three actions to improve revenue.</li>
        <li><strong>Financial Impact:</strong> Forecast the revenue growth from your suggestions.</li>
      </ul>
      <p>This is a great opportunity for your team to showcase their analytical thinking!</p>
      <p>Best regards,<br><strong>Tariq Zamani</strong><br>CEO, Zamani Market Group</p>
    `
  },
  {
    id: "w4_chidinma_board_invite",
    week: 4,
    from: "Paul Chen <p.chen@dataleumintelligence.com>",
    senderName: "Paul Chen",
    senderRole: "Analytics Lead",
    subject: "FW: Calendar Invite & Q1 Slides Review",
    date: "2026-06-23",
    snippet: "Chidinma from Zamani Market Group has sent over the calendar invite for Friday's board presentation...",
    unread: true,
    body: `
      <p>Hi Team,</p>
      <p>Just forwarding the calendar invite from Chidinma at Zamani Market Group. Let's make sure the slides are polished!</p>
      <p>Best,<br>Paul</p>
      <hr>
      <p><strong>From:</strong> Chidinma Adebayo &lt;c.adebayo@zamanimarket.com&gt;<br>
      <strong>To:</strong> Paul Chen &lt;p.chen@dataleumintelligence.com&gt;<br>
      <strong>Subject:</strong> Calendar Invite & Q1 Slides Review</p>
      <br>
      <p>Hi Paul,</p>
      <p>I saw the Power BI dashboard your team built, and the insights are absolutely fantastic. Our sales team is already using it to adjust regional forecasts.</p>
      <p>I've sent over a calendar invite for Friday's board presentation. I'd love it if your lead analyst could join Tariq and me to walk through the slide deck. Make sure the presentation highlights the following:</p>
      <ul>
        <li>Why West Africa and East Africa performed so differently in Q1.</li>
        <li>The exact product categories driving our retail growth.</li>
        <li>Clear, actionable strategies for the next quarter.</li>
      </ul>
      <p>See you in the boardroom!</p>
      <p>Thanks,<br><strong>Chidinma Adebayo</strong><br>Chief Commercial Officer, Zamani Market Group</p>
    `
  },
  
  // Week 5 / Graduation
  {
    id: "w5_kareem_congrats",
    week: 5,
    from: "Kareem Rodriguez <k.rodriguez@dataleumintelligence.com>",
    senderName: "Kareem Rodriguez",
    senderRole: "Director of Analytics",
    subject: "Outstanding Work — Congratulations on your Graduation!",
    date: "2026-06-30",
    snippet: "I wanted to personally reach out and say well done on completing your virtual internship...",
    unread: true,
    body: `
      <p>Hi there,</p>
      <p>As the Director of Analytics here at Dataleum Intelligence, I make it a point to review the final deliverables of our interns. I just looked over your Q1 Performance slide deck for Zamani Market Group and the SQL analysis you delivered for Insight Retail Group.</p>
      <p><strong>Well done.</strong></p>
      <p>Over the past four weeks, Paul Chen has kept me updated on your progress. You have shown tremendous growth — from raw SQL extractions and messy data cleaning to building executive-ready dashboards and presenting clear, actionable insights.</p>
      <p>Your ability to not only run the technical plays but also understand the business strategy behind them is exactly what we look for in our analytics team.</p>
      <p>Your official Dataleum Intelligence Certificate of Completion has now been issued and is available in your workspace. You should be very proud of the portfolio you have built here.</p>
      <p>Congratulations once again, and we wish you the absolute best in your data analytics career!</p>
      <p>Best regards,</p>
      <p><strong>Kareem Rodriguez</strong><br>Director of Analytics, Dataleum Intelligence</p>
    `
  }
];


// 3. Jira Task Board Datastore
export const getJiraTasks = (week) => {
  return [
    {
      id: "DTL-101",
      title: "SQL Query: Top Selling Products",
      desc: "Determine which items are driving sales volumes in Q1.",
      priority: "Medium",
      week: 1,
      status: week === 1 ? "In Progress" : "Done"
    },
    {
      id: "DTL-102",
      title: "SQL Query: Regional Revenues",
      desc: "Aggregate revenue by customer regions for territorial allocation.",
      priority: "High",
      week: 1,
      status: week === 1 ? "In Progress" : "Done"
    },
    {
      id: "DTL-103",
      title: "SQL Query: Customer Valuation",
      desc: "Identify top 5 high-spending corporate store accounts.",
      priority: "Medium",
      week: 1,
      status: week === 1 ? "In Progress" : "Done"
    },
    {
      id: "DTL-201",
      title: "Data Deduplication",
      desc: "Remove order duplicates caused by API double-posting.",
      priority: "High",
      week: 2,
      status: week < 2 ? "To Do" : (week === 2 ? "In Progress" : "Done")
    },
    {
      id: "DTL-202",
      title: "Product Typo Standardization",
      desc: "Resolve spelling casing differences in raw product entries.",
      priority: "Medium",
      week: 2,
      status: week < 2 ? "To Do" : (week === 2 ? "In Progress" : "Done")
    },
    {
      id: "DTL-301",
      title: "Build Executive BI Dashboard",
      desc: "Set up Power BI summary grids with sales trends and KPI blocks.",
      priority: "High",
      week: 3,
      status: week < 3 ? "To Do" : (week === 3 ? "In Progress" : "Done")
    },
    {
      id: "DTL-401",
      title: "Draft CEO Slide Deck",
      desc: "Compile findings and actionable suggestions into a presenter layout.",
      priority: "High",
      week: 4,
      status: week < 4 ? "To Do" : "In Progress"
    }
  ];
};
