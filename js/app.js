import { executeSQL, dataDictionary } from './db.js';
import { emails, getJiraTasks } from './emailService.js';
import { masterZamaniData } from './zamaniData.js';
import { ZamaniCleaningWorkspace, zamaniWorkspace } from './cleaningService.js';
import { PresentationState, renderSlideBodyHTML } from './presentationService.js';
import { getPerformanceReview, reviewsData } from './performanceService.js';
import { renderCertificate, downloadPortfolioBundle } from './components/Certificate.js?v=1781740062';

class AppController {
  constructor() {
    this.currentWeek = 1;
    this.scoresList = [];
    this.savedReviews = {};
    this.activeTab = 'mail';
    const storedTheme = localStorage.getItem('themeMode');
    this.themeMode = storedTheme === 'dark' ? 'dark' : 'light'; // default to light
    
    // User profile state
    this.userName = "Alex Mercer";
    this.userRole = "Junior Data Analyst";
    this.userDepartment = "Analytics Department";
    
    // Communication States
    this.emailList = [...emails];
    this.activeEmailId = "w1_hr_welcome";
    this.welcomeProceeded = false;
    
    // Simulation state objects
    this.sqlCode = "";
    this.sqlQueriesRun = new Set(); // tracks queries verified
    this.cleaningWorkspace = zamaniWorkspace;
    this.presentationState = new PresentationState();
    
    this.sqlQueriesRun = new Set();
    this.week2FileUploaded = false;
    this.week3PbixUploaded = false;
    this.week3PdfUploaded = false;
    this.week4PresentationUploaded = false;
    
    // UI Element Cache
    this.elements = {};
    this.cacheElements();
    this.initEventListeners();
    
    // Default hidden layout until onboarding finishes
    this.isClockedIn = false;
    this.applyTheme();
  }

  cacheElements() {
    // Top Bar
    this.elements.timeline = document.getElementById('timeline-value');
    this.elements.clearance = document.getElementById('clearance-value');
    this.elements.avatar = document.getElementById('user-avatar');
    this.elements.displayName = document.getElementById('user-display-name');
    this.elements.displayRole = document.getElementById('user-display-role');
    this.elements.profileTrigger = document.getElementById('user-profile-trigger');
    this.elements.profileModal = document.getElementById('profile-modal');
    this.elements.profileCardAvatar = document.getElementById('profile-card-avatar');
    this.elements.profileCardName = document.getElementById('profile-card-name');
    this.elements.profileCardRole = document.getElementById('profile-card-role');
    this.elements.btnCloseProfileModal = document.getElementById('btn-close-profile-modal');
    
    // Theme Switcher Elements
    this.elements.themeToggleBtn = document.getElementById('theme-toggle-btn');
    this.elements.themeSun = document.querySelector('.theme-sun');
    this.elements.themeMoon = document.querySelector('.theme-moon');
    
    // Onboarding Elements
    this.elements.onboardingPanel = document.getElementById('onboarding-panel');
    this.elements.onboardingName = document.getElementById('onboarding-name-input');
    this.elements.btnClockIn = document.getElementById('btn-clock-in');
    
    // Navigation Items
    this.elements.primarySidebar = document.getElementById('primary-sidebar');
    this.elements.navItems = document.querySelectorAll('.nav-item');
    this.elements.unreadMailBadge = document.getElementById('mail-unread-badge');
    
    // Layout Panels
    this.elements.listSidebar = document.getElementById('secondary-sidebar');
    this.elements.listTitle = document.getElementById('sidebar-list-title');
    this.elements.listContent = document.getElementById('sidebar-list-content');
    
    // Workspace main
    this.elements.headerBar = document.getElementById('workspace-header-bar');
    this.elements.viewTitle = document.getElementById('view-title');
    this.elements.viewSubtitle = document.getElementById('view-subtitle');
    this.elements.viewActions = document.getElementById('view-actions');
    this.elements.workspaceBody = document.getElementById('workspace-content');
    
    // Panels
    this.elements.mailPanel = document.getElementById('default-mail-container');
    this.elements.tasksPanel = document.getElementById('tasks-panel');
    this.elements.sqlPanel = document.getElementById('sql-workspace');
    this.elements.cleanPanel = document.getElementById('cleaning-workspace');
    this.elements.biPanel = document.getElementById('bi-workspace');
    this.elements.presentationPanel = document.getElementById('presentation-workspace');
    this.elements.certificatePanel = document.getElementById('certificate-panel');
    
    // SQL Elements
    this.elements.sqlEditor = document.getElementById('sql-editor');
    this.elements.sqlLines = document.getElementById('sql-editor-lines');
    this.elements.btnSqlRun = document.getElementById('btn-sql-run');
    this.elements.btnSqlClear = document.getElementById('btn-sql-clear');
    this.elements.sqlResultsTable = document.getElementById('sql-results-table');
    this.elements.resultsCount = document.getElementById('results-count-label');
    this.elements.btnSqlExport = document.getElementById('btn-sql-export');
    this.elements.schemaTree = document.getElementById('schema-tree');
    
    // Data Cleaning elements
    this.elements.cleanRows = document.getElementById('clean-rows-label');
    this.elements.cleanDups = document.getElementById('clean-dups-label');
    this.elements.cleanNulls = document.getElementById('clean-nulls-label');
    this.elements.cleanProgress = document.getElementById('cleaning-progress-badge');
    this.elements.cleaningGrid = document.getElementById('cleaning-grid-table');
    this.elements.appliedSteps = document.getElementById('applied-steps-list');
    
    // Power BI elements (Offline Workflow)
    this.elements.biPanel = document.getElementById('bi-workspace');
    
    // Slide Editor elements
    this.elements.presentationFileInput = document.getElementById('presentation-file-input');
    this.elements.presentationUploadZone = document.getElementById('presentation-upload-zone');
    this.elements.presentationUploadText = document.getElementById('presentation-upload-text');
    this.elements.presentationUploadStatus = document.getElementById('presentation-upload-status');
    
    // Modals
    this.elements.reviewModal = document.getElementById('performance-modal');
    this.elements.reviewScore = document.getElementById('review-score');
    this.elements.reviewEmpName = document.getElementById('review-employee-name');
    this.elements.reviewPeriod = document.getElementById('review-period');
    this.elements.reviewTitleBefore = document.getElementById('review-title-before');
    this.elements.reviewTitleAfter = document.getElementById('review-title-after');
    this.elements.reviewComment = document.getElementById('review-manager-comment');
    this.elements.reviewStrengths = document.getElementById('review-strengths');
    this.elements.reviewImprovements = document.getElementById('review-improvements');
    this.elements.btnSignReview = document.getElementById('btn-sign-review');
    
    // Certificate Print & Download
    this.elements.certTarget = document.getElementById('certificate-render-target');
    this.elements.btnPrintCert = document.getElementById('btn-print-certificate');
    this.elements.btnDownloadPortfolio = document.getElementById('btn-download-portfolio');

    // Week 2/3 File Upload Elements
    this.elements.excelFileInput = document.getElementById('excel-file-input');
    this.elements.excelUploadZone = document.getElementById('excel-upload-zone');
    this.elements.excelUploadStatus = document.getElementById('excel-upload-status');
    this.elements.excelUploadText = document.getElementById('excel-upload-text');
    this.elements.btnDownloadRawCsv = document.getElementById('btn-download-raw-csv');
    this.elements.btnExportCleanedCsv = document.getElementById('btn-export-cleaned-csv');
    
    this.elements.pbixFileInput = document.getElementById('pbix-file-input');
    this.elements.pbixUploadZone = document.getElementById('pbix-upload-zone');
    this.elements.pbixUploadText = document.getElementById('pbix-upload-text');
    this.elements.pdfFileInput = document.getElementById('pdf-file-input');
    this.elements.pdfUploadZone = document.getElementById('pdf-upload-zone');
    this.elements.pdfUploadText = document.getElementById('pdf-upload-text');
    this.elements.btnExportPbix = document.getElementById('btn-export-pbix');
    this.elements.btnExportPdf = document.getElementById('btn-export-pdf');
    this.elements.biUploadStatus = document.getElementById('bi-upload-status');
  }

  initEventListeners() {
    // Clock In Click (Onboarding Submit)
    this.elements.btnClockIn.addEventListener('click', () => this.clockInUser());
    this.elements.onboardingName.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.clockInUser();
    });

    // Live onboarding name preview synchronization
    this.elements.onboardingName.addEventListener('input', () => {
      const val = this.elements.onboardingName.value.trim() || "Alex Mercer";
      const liveName = document.getElementById('live-name-preview');
      const liveAvatar = document.getElementById('live-avatar-preview');
      if (liveName) liveName.textContent = val;
      if (liveAvatar) {
        const initials = val.split(' ').map(n => n[0]).join('').substring(0, 3).toUpperCase();
        liveAvatar.textContent = initials || "??";
      }
    });

    // Profile Badge Modal clicks
    if (this.elements.profileTrigger) {
      this.elements.profileTrigger.addEventListener('click', () => this.openProfileModal());
    }
    if (this.elements.btnCloseProfileModal) {
      this.elements.btnCloseProfileModal.addEventListener('click', () => this.closeProfileModal());
    }
    if (this.elements.profileModal) {
      this.elements.profileModal.addEventListener('click', (e) => {
        if (e.target === this.elements.profileModal) {
          this.closeProfileModal();
        }
      });
    }

    // Theme Mode Toggle Click
    this.elements.themeToggleBtn.addEventListener('click', () => this.toggleTheme());

    // Dev Tool: Skip Week (with confirmation and minimum score)
    const btnDevNext = document.getElementById('btn-dev-next');
    if (btnDevNext) {
      btnDevNext.addEventListener('click', () => {
        if (!confirm('⚠️ DEV MODE: This will skip the current week with a minimum score (60%). Continue?')) return;
        const devScore = 60;
        this.scoresList.push(devScore);
        const review = getPerformanceReview(this.currentWeek, devScore);
        if (review) {
          review.managerNote = `[DEV SKIP] This week was skipped via developer tools. Score reflects incomplete deliverables.`;
          this.savedReviews[this.currentWeek] = review;
        }
        this.progressTimeline();
        this.renderWorkspaceActions();
      });
    }

    // Navigation items click handler
    this.elements.navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        if (!this.isClockedIn) return;
        const targetTab = item.getAttribute('data-tab');
        this.switchTab(targetTab);
      });
    });

    // SQL Editor Cursor Tracker & line count
    this.elements.sqlEditor.addEventListener('input', () => {
      this.sqlCode = this.elements.sqlEditor.value;
      const lines = this.sqlCode.split('\n').length;
      let lineStr = "";
      for (let i = 1; i <= Math.max(5, lines); i++) {
        lineStr += i + "<br>";
      }
      this.elements.sqlLines.innerHTML = lineStr;
      this.elements.sqlLines.scrollTop = this.elements.sqlEditor.scrollTop;
    });

    this.elements.sqlEditor.addEventListener('scroll', () => {
      this.elements.sqlLines.scrollTop = this.elements.sqlEditor.scrollTop;
    });

    this.elements.sqlEditor.addEventListener('keyup', () => this.updateSqlCursor());
    this.elements.sqlEditor.addEventListener('click', () => this.updateSqlCursor());

    // SQL Run Button
    this.elements.btnSqlRun.addEventListener('click', () => this.runSQLQuery());
    this.elements.btnSqlClear.addEventListener('click', () => {
      this.elements.sqlEditor.value = "";
      this.sqlCode = "";
      this.elements.sqlLines.innerHTML = "1<br>2<br>3<br>4<br>5";
      this.elements.sqlLines.scrollTop = 0;
    });

    // Week 2 Cleaning Tool Buttons
    document.querySelectorAll('.cleaning-op-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.currentWeek !== 2) return;
        const operation = btn.getAttribute('data-op');
        this.runCleaningOperation(operation);
      });
    });

    // Presentation Upload Listeners
    if (this.elements.presentationUploadZone) {
      this.elements.presentationUploadZone.addEventListener('click', () => {
        this.elements.presentationFileInput.click();
      });

      this.elements.presentationUploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        this.elements.presentationUploadZone.style.borderColor = "var(--accent-purple)";
        this.elements.presentationUploadZone.style.backgroundColor = "rgba(139, 92, 246, 0.05)";
      });

      this.elements.presentationUploadZone.addEventListener('dragleave', () => {
        this.elements.presentationUploadZone.style.borderColor = "var(--border-color)";
        this.elements.presentationUploadZone.style.backgroundColor = "var(--bg-card)";
      });

      this.elements.presentationFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          this.processPresentationUpload(file);
        }
      });

      this.elements.presentationUploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        this.elements.presentationUploadZone.style.borderColor = "var(--border-color)";
        this.elements.presentationUploadZone.style.backgroundColor = "var(--bg-card)";
        const file = e.dataTransfer.files[0];
        if (file) {
          this.processPresentationUpload(file);
        }
      });
    }

    // Sign Performance Review Modal
    this.elements.btnSignReview.addEventListener('click', () => {
      this.elements.reviewModal.classList.add('hidden');
      this.progressTimeline();
    });

    // Print Certificate
    this.elements.btnPrintCert.addEventListener('click', () => {
      const cert = document.getElementById('printable-cert');
      const parent = cert.parentElement;
      const placeholder = document.createElement('div');
      parent.replaceChild(placeholder, cert);
      document.body.appendChild(cert);
      document.body.classList.add('printing');
      window.print();
      document.body.classList.remove('printing');
      document.body.removeChild(cert);
      parent.replaceChild(cert, placeholder);
    });

    // Download Portfolio
    this.elements.btnDownloadPortfolio.addEventListener('click', () => {
      const sqlQueriesText = "-- DATALEUM INTELLIGENCE SQL PORTFOLIO\n\n" + 
        "-- Top products volume query:\n" + (this.userSqlTopProducts || "SELECT p.product_name, SUM(od.quantity)...") + "\n\n" +
        "-- Regional revenue query:\n" + (this.userSqlRegionalRevenue || "SELECT c.region, SUM(od.quantity * p.price)...") + "\n\n" +
        "-- High value customers:\n" + (this.userSqlHighValueCust || "SELECT c.customer_name, SUM(od.quantity * p.price)...");
        
      // Generate cleaned CSV from workspace tables
      let cleanedCSV = '';
      try {
        const tables = this.cleaningWorkspace.tables;
        Object.entries(tables).forEach(([tableName, rows]) => {
          if (rows.length === 0) return;
          const headers = Object.keys(rows[0]);
          cleanedCSV += `--- ${tableName.toUpperCase()} ---\n`;
          cleanedCSV += headers.join(',') + '\n';
          rows.forEach(row => {
            cleanedCSV += headers.map(h => {
              const val = row[h];
              return val === null || val === undefined ? '' : String(val).includes(',') ? `"${val}"` : val;
            }).join(',') + '\n';
          });
          cleanedCSV += '\n';
        });
      } catch (e) {
        cleanedCSV = 'Error generating cleaned data: ' + e.message;
      }
      
      let slideText = "";
      this.presentationState.deck.forEach(slide => {
        slideText += `SLIDE ${slide.id}: ${slide.header}\n----------------------------------\n${slide.body}\n\n`;
      });

      downloadPortfolioBundle(this.userName, sqlQueriesText, cleanedCSV, null, slideText);
    });

    // Week 2 File Download Actions
    this.elements.btnDownloadRawCsv.addEventListener('click', () => {
      // Download raw Zamani data as a ZIP archive of CSVs
      const link = document.createElement("a");
      link.href = "raw_q1_sales_dataset.zip?v=1781391371" + new Date().getTime();
      link.download = "raw_q1_sales_dataset.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });

    this.elements.btnExportCleanedCsv.addEventListener('click', () => {
      // Download cleaned Zamani data as a ZIP archive of CSVs
      const link = document.createElement("a");
      link.href = "certified_q1_clean.zip?v=1781391371" + new Date().getTime();
      link.download = "certified_q1_clean.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });

    // Week 2 Drag & Drop / Upload Action
    this.elements.excelUploadZone.addEventListener('click', () => {
      this.elements.excelFileInput.click();
    });

    this.elements.excelFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        this.processExcelUpload(file);
      }
    });

    // Drag-over styling
    this.elements.excelUploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.elements.excelUploadZone.style.borderColor = "var(--accent-blue)";
      this.elements.excelUploadZone.style.backgroundColor = "rgba(59, 130, 246, 0.05)";
    });

    this.elements.excelUploadZone.addEventListener('dragleave', () => {
      this.elements.excelUploadZone.style.borderColor = "var(--border-color)";
      this.elements.excelUploadZone.style.backgroundColor = "rgba(255, 255, 255, 0.01)";
    });

    this.elements.excelUploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      this.elements.excelUploadZone.style.borderColor = "var(--border-color)";
      this.elements.excelUploadZone.style.backgroundColor = "rgba(255, 255, 255, 0.01)";
      const file = e.dataTransfer.files[0];
      if (file) {
        this.processExcelUpload(file);
      }
    });

    // Week 3 Drag & Drop / Upload Actions
    this.elements.pbixUploadZone.addEventListener('click', () => {
      this.elements.pbixFileInput.click();
    });

    this.elements.pbixFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        this.processPbixUpload(file);
      }
    });

    this.elements.pdfUploadZone.addEventListener('click', () => {
      this.elements.pdfFileInput.click();
    });

    this.elements.pdfFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        this.processPdfUpload(file);
      }
    });

    // Drag-over styling for Week 3 PBIX
    this.elements.pbixUploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.elements.pbixUploadZone.style.borderColor = "var(--accent-blue)";
      this.elements.pbixUploadZone.style.backgroundColor = "rgba(59, 130, 246, 0.05)";
    });

    this.elements.pbixUploadZone.addEventListener('dragleave', () => {
      this.elements.pbixUploadZone.style.borderColor = "var(--border-color)";
      this.elements.pbixUploadZone.style.backgroundColor = "rgba(255, 255, 255, 0.01)";
    });

    this.elements.pbixUploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      this.elements.pbixUploadZone.style.borderColor = "var(--border-color)";
      this.elements.pbixUploadZone.style.backgroundColor = "rgba(255, 255, 255, 0.01)";
      const file = e.dataTransfer.files[0];
      if (file) {
        this.processPbixUpload(file);
      }
    });

    // Drag-over styling for Week 3 PDF
    this.elements.pdfUploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.elements.pdfUploadZone.style.borderColor = "var(--accent-blue)";
      this.elements.pdfUploadZone.style.backgroundColor = "rgba(59, 130, 246, 0.05)";
    });

    this.elements.pdfUploadZone.addEventListener('dragleave', () => {
      this.elements.pdfUploadZone.style.borderColor = "var(--border-color)";
      this.elements.pdfUploadZone.style.backgroundColor = "rgba(255, 255, 255, 0.01)";
    });

    this.elements.pdfUploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      this.elements.pdfUploadZone.style.borderColor = "var(--border-color)";
      this.elements.pdfUploadZone.style.backgroundColor = "rgba(255, 255, 255, 0.01)";
      const file = e.dataTransfer.files[0];
      if (file) {
        this.processPdfUpload(file);
      }
    });
  }

  triggerFileDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  validateUploadedCSV(text) {
    try {
      // ── Step 1: Parse CSV with full quote-handling ──────────────────────────
      const parseCSVRow = (line) => {
        const fields = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === '"') {
            if (inQuotes && line[i + 1] === '"') { current += '"'; i++; } // escaped quote
            else { inQuotes = !inQuotes; }
          } else if (ch === ',' && !inQuotes) {
            fields.push(current.trim());
            current = '';
          } else {
            current += ch;
          }
        }
        fields.push(current.trim());
        return fields;
      };

      const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
      if (lines.length === 0) throw new Error('File is empty.');

      const fileHeaders = parseCSVRow(lines[0]).map(h => h.toLowerCase());
      const dataRows   = lines.slice(1).map(l => parseCSVRow(l));

      // ── Step 2: Required columns check ────────────────────────────────────
      const requiredCols = ['order_id', 'product_id', 'product_name', 'category',
                            'price', 'quantity', 'revenue', 'brand', 'sku'];
      for (const col of requiredCols) {
        if (!fileHeaders.includes(col)) {
          throw new Error(`Missing required column: '${col}'. Expected columns: ${requiredCols.join(', ')}.`);
        }
      }

      const idx = {};
      requiredCols.forEach(c => { idx[c] = fileHeaders.indexOf(c); });

      // ── Step 3: Minimum row count ─────────────────────────────────────────
      // After deduplication the raw dataset should yield ~88+ unique records.
      // We accept anything >= 80 rows (allows partial cleaning attempts too).
      const MIN_ROWS = 80;
      if (dataRows.length < MIN_ROWS) {
        throw new Error(`Too few rows: found ${dataRows.length} data rows, expected at least ${MIN_ROWS}. Make sure you uploaded the fully cleaned dataset (not just a sample).`);
      }

      // ── Step 4: No duplicate (order_id + product_id) combos ───────────────
      const seen = new Set();
      for (const r of dataRows) {
        const key = `${r[idx.order_id]}-${r[idx.product_id]}`;
        if (seen.has(key)) {
          throw new Error(`Duplicate record found: Order ${r[idx.order_id]}, Product ${r[idx.product_id]}. Run Deduplicate step before exporting.`);
        }
        seen.add(key);
      }

      // ── Step 5: Spot-check every row against standardCatalog ──────────────
      // Build a quick lookup: { "ordId-prodId": { qty } } from raw source
      const rawLookup = {};
      rawDataset.forEach(raw => {
        const k = `${raw.order_id}-${raw.product_id}`;
        if (!rawLookup[k]) rawLookup[k] = raw.quantity; // first occurrence wins (after dedup)
      });

      let rowIndex = 0;
      for (const r of dataRows) {
        rowIndex++;
        const orderId   = parseInt(r[idx.order_id]);
        const productId = parseInt(r[idx.product_id]);
        const catalog   = standardCatalog[String(productId)];

        if (!catalog) {
          throw new Error(`Row ${rowIndex}: Unknown product_id ${productId}. Must be a valid product from the catalog.`);
        }

        // product_name must match catalog
        if (r[idx.product_name] !== catalog.name) {
          throw new Error(`Row ${rowIndex}: product_name '${r[idx.product_name]}' is incorrect for product ${productId}. Expected '${catalog.name}'. Run Standardize Labels before exporting.`);
        }

        // category must match catalog
        if (r[idx.category] !== catalog.category) {
          throw new Error(`Row ${rowIndex}: category '${r[idx.category]}' is incorrect for product ${productId}. Expected '${catalog.category}'. Run Standardize Labels before exporting.`);
        }

        // brand must match catalog
        if (r[idx.brand] !== catalog.brand) {
          throw new Error(`Row ${rowIndex}: brand '${r[idx.brand]}' is incorrect for product ${productId}. Expected '${catalog.brand}'. Run Standardize Labels before exporting.`);
        }

        // sku must match catalog
        if (r[idx.sku] !== catalog.sku) {
          throw new Error(`Row ${rowIndex}: sku '${r[idx.sku]}' is incorrect for product ${productId}. Expected '${catalog.sku}'. Run Standardize Labels before exporting.`);
        }

        // price must be a valid positive number
        const price = parseFloat(r[idx.price]);
        if (isNaN(price) || price <= 0) {
          throw new Error(`Row ${rowIndex}: price '${r[idx.price]}' for product ${productId} is invalid or null. Run Impute Nulls before exporting.`);
        }

        // quantity must be a valid positive integer
        const qty = parseInt(r[idx.quantity]);
        if (isNaN(qty) || qty <= 0) {
          throw new Error(`Row ${rowIndex}: quantity '${r[idx.quantity]}' is not a valid positive integer.`);
        }

        // revenue must be price × quantity
        const revenue = parseFloat(r[idx.revenue]);
        const expectedRevenue = parseFloat((price * qty).toFixed(2));
        if (isNaN(revenue)) {
          throw new Error(`Row ${rowIndex}: revenue is missing or non-numeric. Run Calculate Revenue step before exporting.`);
        }
        if (Math.abs(revenue - expectedRevenue) > 0.02) {
          throw new Error(`Row ${rowIndex}: revenue ${revenue} does not match price × quantity (${price} × ${qty} = ${expectedRevenue}). Run Calculate Revenue step before exporting.`);
        }
      }

      // ── Step 6: Check that key raw records are present ───────────────────
      // Verify a sample of known-clean rows from the first few orders exist
      const mustHave = [
        { order_id: 1001, product_id: 101 },
        { order_id: 1002, product_id: 102 },
        { order_id: 1003, product_id: 105 },
        { order_id: 1004, product_id: 106 },
        { order_id: 1005, product_id: 110 },
      ];
      for (const check of mustHave) {
        const found = dataRows.some(r =>
          parseInt(r[idx.order_id]) === check.order_id &&
          parseInt(r[idx.product_id]) === check.product_id
        );
        if (!found) {
          throw new Error(`Missing expected record: Order ${check.order_id}, Product ${check.product_id}. Make sure you uploaded the complete dataset.`);
        }
      }

      return { success: true, rowCount: dataRows.length };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }
  async uploadFileToServer(file) {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      if (!result.success) {
        console.error('Upload failed:', result.message);
      } else {
        console.log('File uploaded to server successfully:', result.filename);
      }
    } catch (e) {
      console.error('Error uploading file to server:', e);
    }
  }

  processExcelUpload(file) {
    this.uploadFileToServer(file);
    const status = this.elements.excelUploadStatus;
    status.style.display = "block";
    status.className = "step-indicator-item";
    status.style.backgroundColor = "rgba(255,255,255,0.05)";
    status.innerHTML = `<span style="color:var(--text-secondary);">Validating cleaned dataset...</span>`;

    // Helper: Parse CSV with full quote and comma handling
    const parseCSV = (text) => {
      const lines = [];
      let row = [];
      let inQuotes = false;
      let currentToken = '';
      
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const nextChar = text[i + 1];
        
        if (char === '"') {
          if (inQuotes && nextChar === '"') {
            currentToken += '"';
            i++; // skip next quote
          } else {
            inQuotes = !inQuotes;
          }
        } else if (char === ',' && !inQuotes) {
          row.push(currentToken.trim());
          currentToken = '';
        } else if ((char === '\r' || char === '\n') && !inQuotes) {
          if (char === '\r' && nextChar === '\n') {
            i++;
          }
          row.push(currentToken.trim());
          if (row.length > 1 || row[0] !== '') {
            lines.push(row);
          }
          row = [];
          currentToken = '';
        } else {
          currentToken += char;
        }
      }
      if (currentToken !== '' || row.length > 0) {
        row.push(currentToken.trim());
        lines.push(row);
      }
      return lines;
    };

    // Helper: Map parsed CSV rows to Objects matching expected schema columns
    const csvToObjects = (lines, expectedHeaders) => {
      if (lines.length < 2) return [];
      const headers = lines[0].map(h => h.trim());
      
      const headerMap = {};
      expectedHeaders.forEach(h => {
        const idx = headers.findIndex(hdr => hdr.toLowerCase() === h.toLowerCase());
        if (idx !== -1) {
          headerMap[h] = idx;
        }
      });
      
      const missing = expectedHeaders.filter(h => headerMap[h] === undefined);
      if (missing.length > 0) {
        throw new Error(`Missing columns: ${missing.join(', ')}`);
      }
      
      const objects = [];
      for (let i = 1; i < lines.length; i++) {
        const row = lines[i];
        if (row.length === 0 || (row.length === 1 && row[0] === '')) continue;
        
        const obj = {};
        expectedHeaders.forEach(h => {
          let val = row[headerMap[h]];
          if (val === undefined || val === '') {
            val = null;
          } else {
            if (h.includes('Price') || h.includes('Salary') || h.includes('Meters') || h.includes('Quantity') || h.includes('Revenue')) {
              if (val.toLowerCase() !== 'null') {
                const num = parseFloat(val);
                if (!isNaN(num)) val = num;
              } else {
                val = null;
              }
            }
          }
          obj[h] = val;
        });
        objects.push(obj);
      }
      return objects;
    };

    // Helper: Validate the complete multi-table dataset
    const validateDataCollection = (data) => {
      const requiredTables = ['regions','branches','employees','products','customers','orders'];
      
      // Instantiate a temporary workspace to run validations
      const ws = new this.cleaningWorkspace.constructor(); 
      for (const t of requiredTables) {
        ws.tables[t] = data[t];
      }
      
      const metrics = ws.evaluateMetrics();
      if (metrics.totalIssues > 0) {
        const errorDetails = [];
        for (const t of requiredTables) {
          const counts = ws.getTableIssueCount(t);
          if (counts.total > 0) {
            errorDetails.push(`${t} (${counts.total} issues)`);
          }
        }
        throw new Error(`Data is still dirty! Remaining issues in: ${errorDetails.join(', ')}`);
      }
      
      // Specifically check TotalRevenueUSD in orders
      const hasRevenue = data.orders.some(r => r.TotalRevenueUSD !== undefined && r.TotalRevenueUSD !== null);
      if (!hasRevenue) {
        throw new Error("TotalRevenueUSD column is missing or empty in orders. Apply the 'Add Revenue Column' step first.");
      }
      const missingRev = data.orders.filter(r => r.TotalRevenueUSD === null || r.TotalRevenueUSD === undefined).length;
      if (missingRev > 0) {
        throw new Error("TotalRevenueUSD has empty values in orders.");
      }
    };

    setTimeout(() => {
      if (file.name.endsWith('.json')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = JSON.parse(e.target.result);
            const requiredTables = ['regions','branches','employees','products','customers','orders'];
            const missing = requiredTables.filter(t => !data[t] || !Array.isArray(data[t]));
            if (missing.length > 0) {
              throw new Error(`Missing tables: ${missing.join(', ')}`);
            }
            
            validateDataCollection(data);
            
            // Load the entire validated dataset into workspace
            requiredTables.forEach(t => {
              this.cleaningWorkspace.tables[t] = data[t];
            });
            this.renderCleaningGrid();
            
            const totalRows = requiredTables.reduce((s,t) => s + data[t].length, 0);
            this.week2FileUploaded = true;
            status.style.backgroundColor = "rgba(16,185,129,0.1)";
            status.innerHTML = `<span style="color:var(--accent-success); font-weight:600;">&#10003; Cleaned JSON Dataset Validated! ${totalRows} total rows accepted.</span>`;
            this.elements.excelUploadText.textContent = file.name;
          } catch(err) {
            this.week2FileUploaded = false;
            status.style.backgroundColor = "rgba(239,68,68,0.1)";
            status.innerHTML = `<span style="color:var(--accent-danger); font-weight:600;">Validation Failed:</span> <span style="font-size:10px; color:var(--accent-danger);">${err.message}</span>`;
            this.elements.excelUploadText.textContent = "Upload Cleaned Dataset (.zip, .json, .csv)";
          }
          this.renderWorkspaceActions();
        };
        reader.readAsText(file);
        
      } else if (file.name.endsWith('.zip')) {
        const reader = new FileReader();
        reader.onload = async (e) => {
          try {
            if (!window.JSZip) {
              throw new Error("ZIP decompression library (JSZip) is loading. Please try again in a moment.");
            }
            const arrayBuffer = e.target.result;
            const zip = await window.JSZip.loadAsync(arrayBuffer);
            const requiredTables = ['regions','branches','employees','products','customers','orders'];
            const tableSchemas = {
              regions: ['RegionID','CountryName','RegionManager','CurrencyCode'],
              branches: ['BranchID','BranchName','City','RegionID','SquareMeters','OpenDate'],
              employees: ['EmployeeID','EmployeeName','JobRole','BranchID','BaseSalary','EmailAddress'],
              products: ['ProductID','ProductName','Category','SubCategory','CostPriceUSD','StandardRetailPriceUSD'],
              customers: ['CustomerID','CustomerName','EmailAddress','Gender','CustomerSegment','AcquisitionDate'],
              orders: ['OrderID','OrderDate','DeliveryDate','CustomerID','ProductID','BranchID','EmployeeID','Quantity','AppliedDiscountUSD','TotalRevenueUSD']
            };
            
            const parsedData = {};
            
            for (const t of requiredTables) {
              const zipFile = zip.file(`${t}.csv`) || zip.file(`${t.toUpperCase()}.csv`) || zip.file(new RegExp(`${t}`, 'i'));
              if (!zipFile) {
                throw new Error(`Missing required CSV file inside ZIP: ${t}.csv`);
              }
              const csvText = await zipFile.async("text");
              const parsedLines = parseCSV(csvText);
              parsedData[t] = csvToObjects(parsedLines, tableSchemas[t]);
            }
            
            validateDataCollection(parsedData);
            
            // Load the entire validated dataset into workspace
            requiredTables.forEach(t => {
              this.cleaningWorkspace.tables[t] = parsedData[t];
            });
            this.renderCleaningGrid();
            
            const totalRows = requiredTables.reduce((s,t) => s + parsedData[t].length, 0);
            this.week2FileUploaded = true;
            status.style.backgroundColor = "rgba(16,185,129,0.1)";
            status.innerHTML = `<span style="color:var(--accent-success); font-weight:600;">&#10003; Cleaned ZIP Validated! ${totalRows} total rows across 6 CSV tables accepted.</span>`;
            this.elements.excelUploadText.textContent = file.name;
          } catch(err) {
            this.week2FileUploaded = false;
            status.style.backgroundColor = "rgba(239,68,68,0.1)";
            status.innerHTML = `<span style="color:var(--accent-danger); font-weight:600;">ZIP Validation Failed:</span> <span style="font-size:10px; color:var(--accent-danger);">${err.message}</span>`;
            this.elements.excelUploadText.textContent = "Upload Cleaned Dataset (.zip, .json, .csv)";
          }
          this.renderWorkspaceActions();
        };
        reader.readAsArrayBuffer(file);
        
      } else if (file.name.endsWith('.csv')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const csvText = e.target.result;
            const parsedLines = parseCSV(csvText);
            
            if (parsedLines.length === 0) throw new Error("Uploaded CSV file is empty");
            const headers = parsedLines[0].map(h => h.trim().toLowerCase());
            
            const tableSchemas = {
              regions: ['regionid','countryname','regionmanager','currencycode'],
              branches: ['branchid','branchname','city','regionid','squaremeters','opendate'],
              employees: ['employeeid','employeename','jobrole','branchid','basesalary','emailaddress'],
              products: ['productid','productname','category','subcategory','costpriceusd','standardretailpriceusd'],
              customers: ['customerid','customername','emailaddress','gender','customersegment','acquisitiondate'],
              orders: ['orderid','orderdate','deliverydate','customerid','productid','branchid','employeeid','quantity','applieddiscountusd','totalrevenueusd']
            };
            
            let detectedTable = null;
            for (const [t, cols] of Object.entries(tableSchemas)) {
              const matchCount = cols.filter(c => headers.includes(c)).length;
              if (matchCount >= 3) {
                detectedTable = t;
                break;
              }
            }
            
            if (!detectedTable) {
              throw new Error("Unable to identify table structure from CSV headers.");
            }
            
            const schemaHeaders = {
              regions: ['RegionID','CountryName','RegionManager','CurrencyCode'],
              branches: ['BranchID','BranchName','City','RegionID','SquareMeters','OpenDate'],
              employees: ['EmployeeID','EmployeeName','JobRole','BranchID','BaseSalary','EmailAddress'],
              products: ['ProductID','ProductName','Category','SubCategory','CostPriceUSD','StandardRetailPriceUSD'],
              customers: ['CustomerID','CustomerName','EmailAddress','Gender','CustomerSegment','AcquisitionDate'],
              orders: ['OrderID','OrderDate','DeliveryDate','CustomerID','ProductID','BranchID','EmployeeID','Quantity','AppliedDiscountUSD','TotalRevenueUSD']
            };
            
            const parsedObjects = csvToObjects(parsedLines, schemaHeaders[detectedTable]);
            
            // Validate the uploaded table using ZamaniCleaningWorkspace's counters
            const ws = new this.cleaningWorkspace.constructor();
            ws.tables[detectedTable] = parsedObjects;
            const counts = ws.getTableIssueCount(detectedTable);
            
            if (counts.total > 0) {
              throw new Error(`Table '${detectedTable}' still contains ${counts.total} dirty records/anomalies.`);
            }
            
            if (detectedTable === 'orders') {
              const missingRev = parsedObjects.filter(r => r.TotalRevenueUSD === null || r.TotalRevenueUSD === undefined).length;
              if (missingRev > 0) {
                throw new Error("TotalRevenueUSD column has empty values in orders.");
              }
            }
            
            // Load the validated table into workspace
            this.cleaningWorkspace.tables[detectedTable] = parsedObjects;
            this.renderCleaningGrid();
            
            // For individual CSV uploads, check if the remaining tables are clean
            const finalMetrics = this.cleaningWorkspace.evaluateMetrics();
            if (finalMetrics.totalIssues === 0 && finalMetrics.missingRevenue === 0) {
              this.week2FileUploaded = true;
              status.style.backgroundColor = "rgba(16,185,129,0.1)";
              status.innerHTML = `<span style="color:var(--accent-success); font-weight:600;">&#10003; Cleaned Table '${detectedTable}' Accepted! All tables in workbook are now 100% clean.</span>`;
            } else {
              this.week2FileUploaded = true; 
              status.style.backgroundColor = "rgba(59,130,246,0.1)";
              status.innerHTML = `<span style="color:var(--accent-blue); font-weight:600;">&#10003; Cleaned Table '${detectedTable}' Accepted!</span> <span style="font-size:10px; color:var(--text-muted);">Please clean/upload other tables or clean them in-browser to submit.</span>`;
            }
            this.elements.excelUploadText.textContent = file.name;
          } catch(err) {
            this.week2FileUploaded = false;
            status.style.backgroundColor = "rgba(239,68,68,0.1)";
            status.innerHTML = `<span style="color:var(--accent-danger); font-weight:600;">CSV Validation Failed:</span> <span style="font-size:10px; color:var(--accent-danger);">${err.message}</span>`;
            this.elements.excelUploadText.textContent = "Upload Cleaned Dataset (.zip, .json, .csv)";
          }
          this.renderWorkspaceActions();
        };
        reader.readAsText(file);
      } else {
        this.week2FileUploaded = false;
        status.style.backgroundColor = "rgba(239,68,68,0.1)";
        status.innerHTML = `<span style="color:var(--accent-danger); font-weight:600;">Invalid type:</span> <span style="font-size:10px; color:var(--accent-danger);">Expected .zip, .json, or .csv file</span>`;
        this.elements.excelUploadText.textContent = "Upload Cleaned Dataset";
        this.renderWorkspaceActions();
      }
    }, 1000);
  }

  processPbixUpload(file) {
    this.uploadFileToServer(file);
    const status = this.elements.biUploadStatus;
    status.style.display = "block";
    status.className = "step-indicator-item";
    status.style.backgroundColor = "rgba(255,255,255,0.05)";
    status.innerHTML = `<span style="color:var(--text-secondary);">Reading PBIX structure...</span>`;

    setTimeout(() => {
      if (file.name.endsWith('.pbix')) {
        this.week3PbixUploaded = true;
        this.elements.pbixUploadText.textContent = file.name;
        
        if (this.week3PbixUploaded && this.week3PdfUploaded) {
          status.style.backgroundColor = "rgba(16,185,129,0.1)";
          status.innerHTML = `<span style="color:var(--accent-success); font-weight:600;">&#10003; PBIX & PDF both ready for submission!</span>`;
        } else {
          status.style.backgroundColor = "rgba(59,130,246,0.1)";
          status.innerHTML = `<span style="color:var(--accent-blue); font-weight:600;">PBIX Loaded.</span> <span style="font-size:9px; color:var(--text-muted);">Please upload PDF report.</span>`;
        }
      } else {
        this.week3PbixUploaded = false;
        this.elements.pbixUploadText.textContent = "Upload PBIX File (.pbix)";
        status.style.backgroundColor = "rgba(239,68,68,0.1)";
        status.innerHTML = `<span style="color:var(--accent-danger); font-weight:600;">Failed:</span> <span style="font-size:9px; color:var(--accent-danger);">Not a valid .pbix file</span>`;
      }
      this.renderWorkspaceActions();
    }, 1000);
  }

  processPdfUpload(file) {
    this.uploadFileToServer(file);
    const status = this.elements.biUploadStatus;
    status.style.display = "block";
    status.className = "step-indicator-item";
    status.style.backgroundColor = "rgba(255,255,255,0.05)";
    status.innerHTML = `<span style="color:var(--text-secondary);">Reading PDF structure...</span>`;

    setTimeout(() => {
      if (file.name.endsWith('.pdf')) {
        this.week3PdfUploaded = true;
        this.elements.pdfUploadText.textContent = file.name;
        
        if (this.week3PbixUploaded && this.week3PdfUploaded) {
          status.style.backgroundColor = "rgba(16,185,129,0.1)";
          status.innerHTML = `<span style="color:var(--accent-success); font-weight:600;">&#10003; PBIX & PDF both ready for submission!</span>`;
        } else {
          status.style.backgroundColor = "rgba(59,130,246,0.1)";
          status.innerHTML = `<span style="color:var(--accent-blue); font-weight:600;">PDF Loaded.</span> <span style="font-size:9px; color:var(--text-muted);">Please upload PBIX file.</span>`;
        }
      } else {
        this.week3PdfUploaded = false;
        this.elements.pdfUploadText.textContent = "Upload Report PDF (.pdf)";
        status.style.backgroundColor = "rgba(239,68,68,0.1)";
        status.innerHTML = `<span style="color:var(--accent-red); font-weight:600;">Invalid Format</span> <span style="font-size:9px;">Please upload a .pdf file</span>`;
      }
      this.renderWorkspaceActions();
    }, 600);
  }

  processPresentationUpload(file) {
    this.uploadFileToServer(file);
    const status = this.elements.presentationUploadStatus;
    status.style.display = "block";
    status.className = "step-indicator-item";
    status.style.backgroundColor = "rgba(255,255,255,0.05)";
    status.innerHTML = `<span style="color:var(--text-secondary);">Verifying presentation deck...</span>`;

    setTimeout(() => {
      if (file.name.endsWith('.pptx') || file.name.endsWith('.pdf')) {
        this.week4PresentationUploaded = true;
        this.elements.presentationUploadText.textContent = file.name;
        status.style.backgroundColor = "rgba(16,185,129,0.1)";
        status.innerHTML = `<span style="color:var(--accent-success); font-weight:600;">&#10003; Presentation ready for submission!</span>`;
      } else {
        this.week4PresentationUploaded = false;
        this.elements.presentationUploadText.textContent = "Upload Presentation Deck (.pptx or .pdf)";
        status.style.backgroundColor = "rgba(239,68,68,0.1)";
        status.innerHTML = `<span style="color:var(--accent-red); font-weight:600;">Invalid Format</span> <span style="font-size:9px;">Please upload a .pptx or .pdf file</span>`;
      }
      this.renderWorkspaceActions();
    }, 600);
  }

  // Onboarding Clock In Logic
  clockInUser() {
    const inputName = this.elements.onboardingName.value.trim();
    if (inputName) {
      this.userName = inputName;
    }
    
    this.isClockedIn = true;
    
    // Hide onboarding panel
    this.elements.onboardingPanel.classList.add('hidden');
    
    // Reveal main shell containers
    this.elements.primarySidebar.classList.remove('hidden');
    this.elements.listSidebar.classList.remove('hidden');
    this.elements.headerBar.classList.remove('hidden');
    this.elements.workspaceBody.classList.remove('hidden');
    
    // Update top info
    this.updateUserDisplay();
    this.loadTimeline();
    
    // Automatically switch to Inbox
    this.switchTab('mail');
  }

  // Theme Management (Light/Dark Mode)
  applyTheme() {
    if (this.themeMode === 'light') {
      document.body.classList.add('light-mode');
      if (this.elements.themeSun) this.elements.themeSun.classList.remove('hidden');
      if (this.elements.themeMoon) this.elements.themeMoon.classList.add('hidden');
    } else {
      document.body.classList.remove('light-mode');
      if (this.elements.themeSun) this.elements.themeSun.classList.add('hidden');
      if (this.elements.themeMoon) this.elements.themeMoon.classList.remove('hidden');
    }
  }

  toggleTheme() {
    this.themeMode = this.themeMode === 'dark' ? 'light' : 'dark';
    localStorage.setItem('themeMode', this.themeMode);
    this.applyTheme();
  }

  updateUserDisplay() {
    this.elements.displayName.textContent = this.userName;
    this.elements.displayRole.textContent = this.userRole;
    this.elements.clearance.textContent = this.userRole;
    
    // Draw avatar initials
    const initials = this.userName.split(' ').map(n => n[0]).join('');
    this.elements.avatar.textContent = initials;
  }

  openProfileModal() {
    if (!this.isClockedIn) return;
    const initials = this.userName.split(' ').map(n => n[0]).join('');
    if (this.elements.profileCardAvatar) this.elements.profileCardAvatar.textContent = initials;
    if (this.elements.profileCardName) this.elements.profileCardName.textContent = this.userName;
    if (this.elements.profileCardRole) this.elements.profileCardRole.textContent = this.userRole;
    if (this.elements.profileModal) this.elements.profileModal.classList.remove('hidden');
  }

  closeProfileModal() {
    if (this.elements.profileModal) this.elements.profileModal.classList.add('hidden');
  }

  loadTimeline() {
    if (this.currentWeek === 5) {
      this.elements.timeline.textContent = "Graduation";
    } else {
      this.elements.timeline.textContent = `Week ${this.currentWeek}`;
    }
  }

  switchTab(tabName) {
    if (!this.isClockedIn) return;
    
    // Enforce progression limits
    if (tabName === 'workspace') {
      this.hideAllWorkspaces();
      if (this.currentWeek === 1) {
        this.elements.sqlPanel.classList.remove('hidden');
        this.elements.viewTitle.textContent = "Week 1: SQL Data Extraction";
        this.elements.viewSubtitle.textContent = "Write and execute SQL queries to retrieve order records for our client, Insight Retail Group.";
        this.loadSQLSchema();
      } else if (this.currentWeek === 2) {
        this.elements.cleanPanel.classList.remove('hidden');
        this.elements.viewTitle.textContent = "Week 2: Data Cleaning & Transformation";
        this.elements.viewSubtitle.textContent = "Audit and clean the Zamani Market Group data export — 6 tables, multiple data quality issues to resolve.";
        this.renderCleaningGrid();
      } else if (this.currentWeek === 3) {
        this.elements.biPanel.classList.remove('hidden');
        this.elements.viewTitle.textContent = "Week 3: Power BI Dashboard Builder";
        this.elements.viewSubtitle.textContent = "Design executive summary cards and trend visuals for the company leadership.";
        this.renderBIDashboard();
      } else if (this.currentWeek === 4) {
        this.elements.presentationPanel.classList.remove('hidden');
        this.elements.viewTitle.textContent = "Week 4: Slide Presentation Designer";
        this.elements.viewSubtitle.textContent = "Outline business challenges, methodologies, findings, and recommendations for board review.";
        this.renderPresentationWorkspace();
      } else if (this.currentWeek === 5) {
        tabName = 'certificate'; // Graduation unlocks certification
      }
    }
    
    if (tabName === 'certificate' && this.currentWeek < 5) {
      alert("Certification panel is locked until Week 4 Presentation deliverables are completed and graded.");
      return;
    }

    // Toggle nav active classes
    this.elements.navItems.forEach(item => {
      if (item.getAttribute('data-tab') === tabName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    this.activeTab = tabName;
    this.loadActiveTab();
  }

  loadActiveTab() {
    this.hideAllWorkspaces();
    this.elements.listSidebar.classList.remove('collapsed');
    
    if (this.activeTab === 'mail') {
      this.elements.listTitle.textContent = "Outlook Inbox";
      this.elements.mailPanel.classList.remove('hidden');
      this.renderEmailsList();
      this.renderEmailBody();
    } else if (this.activeTab === 'tasks') {
      this.elements.listSidebar.classList.add('collapsed'); // Takes full page width
      this.elements.tasksPanel.classList.remove('hidden');
      this.renderTasksPanel();
    } else if (this.activeTab === 'workspace') {
      this.elements.listSidebar.classList.add('collapsed');
      if (this.currentWeek === 1) {
        this.elements.sqlPanel.classList.remove('hidden');
      } else if (this.currentWeek === 2) {
        this.elements.cleanPanel.classList.remove('hidden');
      } else if (this.currentWeek === 3) {
        this.elements.biPanel.classList.remove('hidden');
      } else if (this.currentWeek === 4) {
        this.elements.presentationPanel.classList.remove('hidden');
      }
      this.renderWorkspaceActions();
    } else if (this.activeTab === 'performance') {
      this.elements.listTitle.textContent = "Weekly Evaluations";
      this.renderPerformanceSidebar();
    } else if (this.activeTab === 'certificate') {
      this.elements.listSidebar.classList.add('collapsed');
      this.elements.certificatePanel.classList.remove('hidden');
      this.elements.viewTitle.textContent = "Internship Graduation Portal";
      this.elements.viewSubtitle.textContent = "Generate, print, and download your virtual data analyst work records.";
      this.renderGraduationCertificate();
    }
  }

  hideAllWorkspaces() {
    this.elements.mailPanel.classList.add('hidden');
    this.elements.tasksPanel.classList.add('hidden');
    this.elements.sqlPanel.classList.add('hidden');
    this.elements.cleanPanel.classList.add('hidden');
    this.elements.biPanel.classList.add('hidden');
    this.elements.presentationPanel.classList.add('hidden');
    this.elements.certificatePanel.classList.add('hidden');
    this.elements.viewActions.innerHTML = "";
  }

  renderEmailsList() {
    const filteredEmails = this.emailList.filter(e => {
      if (e.week > this.currentWeek) return false;
      if (this.currentWeek === 1 && !this.welcomeProceeded && e.id !== 'w1_hr_welcome') {
        return false;
      }
      return true;
    });
    filteredEmails.sort((a, b) => b.id.localeCompare(a.id));
    
    // Update unread count badge
    const unreadCount = filteredEmails.filter(e => e.unread).length;
    this.elements.unreadMailBadge.textContent = unreadCount;
    this.elements.unreadMailBadge.style.display = unreadCount > 0 ? "flex" : "none";

    let html = "";
    filteredEmails.forEach(email => {
      const isSelected = email.id === this.activeEmailId ? "selected" : "";
      const isUnread = email.unread ? "unread" : "";
      
      html += `
        <div class="mail-item ${isSelected} ${isUnread}" data-email-id="${email.id}">
          <div class="mail-header">
            <span class="mail-sender">${email.senderName}</span>
            <span class="mail-date">${email.date}</span>
          </div>
          <div class="mail-subject">${email.subject}</div>
          <div class="mail-snippet">${email.snippet}</div>
        </div>
      `;
    });
    
    this.elements.listContent.innerHTML = html;

    // Attach click listeners to email items
    document.querySelectorAll('.mail-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.getAttribute('data-email-id');
        this.activeEmailId = id;
        
        // Mark as read
        const email = this.emailList.find(e => e.id === id);
        if (email && email.unread) {
          email.unread = false;
          this.renderEmailsList();
        }
        
        this.renderEmailsList();
        this.renderEmailBody();
      });
    });
  }

  renderEmailBody() {
    const email = this.emailList.find(e => e.id === this.activeEmailId);
    if (!email) {
      this.elements.workspaceBody.innerHTML = `
        <div class="mail-body-container h-full">
          <div class="text-center" style="margin: auto; max-width:400px; padding:40px 0;">
            <p style="color:var(--text-secondary);">Select an email to read its contents.</p>
          </div>
        </div>
      `;
      return;
    }

    this.elements.viewTitle.textContent = email.subject;
    this.elements.viewSubtitle.textContent = `From: ${email.from} | Date: ${email.date}`;
    
    // Formulate Actions: Add "Open Workspace" button
    this.elements.viewActions.innerHTML = `
      <button class="btn btn-primary" id="btn-open-assignment-workspace">
        <svg class="stroke-icon" viewBox="0 0 24 24" style="width:14px; height:14px;"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        Open Simulation Workspace
      </button>
    `;
    
    document.getElementById('btn-open-assignment-workspace').addEventListener('click', () => {
      this.switchTab('workspace');
    });

    let attachmentHTML = "";
    if (email.attachmentName) {
      attachmentHTML = `
        <div class="mail-attachment-card">
          <div class="attachment-info">
            <div class="attachment-icon">
              <svg class="stroke-icon" viewBox="0 0 24 24" style="width:16px; height:16px;"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
            </div>
            <div>
              <div class="attachment-name">${email.attachmentName}</div>
              <div class="attachment-size">${email.attachmentSize}</div>
            </div>
          </div>
          <a href="${email.attachmentName}?v=1781391371${new Date().getTime()}" download="${email.attachmentName}" class="btn btn-secondary" style="padding:4px 8px; font-size:11px; text-decoration:none; display:inline-flex; align-items:center; justify-content:center;">Download</a>
        </div>
      `;
    }

    this.elements.mailPanel.innerHTML = `
      <div class="mail-body-container">
        <div class="mail-detail-header">
          <h2 class="mail-detail-subject">${email.subject}</h2>
          <div class="mail-meta-row">
            <div class="avatar">${email.senderName.split(' ').map(n => n[0]).join('')}</div>
            <div class="mail-sender-details">
              <span class="mail-sender-name">${email.senderName} (${email.senderRole})</span>
              <span class="mail-recipients">To: ${this.userName} &lt;intern@dataleumintelligence.com&gt;</span>
            </div>
          </div>
        </div>
        <div class="mail-detail-body">
          ${email.body.replace('New Analyst', this.userName)}
          ${email.id === 'w1_hr_welcome' && !this.welcomeProceeded ? `
            <div style="margin-top: 30px; text-align: center;" id="welcome-proceed-container">
              <button class="btn btn-primary" id="btn-welcome-proceed" style="padding: 12px 24px; font-weight: 600; font-size: 14px; background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple)); border: none; box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3); cursor: pointer; border-radius: 8px;">
                Proceed to Task Brief →
              </button>
            </div>
          ` : ''}
        </div>
        ${attachmentHTML}
      </div>
    `;

    const proceedBtn = document.getElementById('btn-welcome-proceed');
    if (proceedBtn) {
      proceedBtn.addEventListener('click', () => {
        this.welcomeProceeded = true;
        const sarahMail = this.emailList.find(e => e.id === 'w1_irg_brief');
        const paulMail = this.emailList.find(e => e.id === 'w1_paul_welcome');
        if (sarahMail) sarahMail.unread = true;
        if (paulMail) paulMail.unread = true;
        
        this.activeEmailId = 'w1_irg_brief';
        this.renderEmailsList();
        this.renderEmailBody();
      });
    }
  }

  // 2. 4-Week Tasks Checklist Renderer
  renderTasksPanel() {
    this.elements.viewTitle.textContent = "Internship Deliverables Dashboard";
    this.elements.viewSubtitle.textContent = "Check your progress against key task checklists for each week of the internship program.";
    this.elements.viewActions.innerHTML = "";

    // Gather states for task checkboxes
    // Week 1 States
    const sqlW1_top = this.sqlQueriesRun.has('top_products');
    const sqlW1_region = this.sqlQueriesRun.has('regional_revenue');
    const sqlW1_cust = this.sqlQueriesRun.has('high_value_customers');
    const sqlW1_month = this.sqlQueriesRun.has('monthly_trends');
    const w1Done = this.currentWeek > 1;

    // Week 2 States
    const steps = Object.values(this.cleaningWorkspace.appliedSteps).flat();
    const w2_dedup = steps.some(s => s.includes("Deduplicated"));
    const w2_nulls = steps.some(s => s.includes("Imputed"));
    const w2_case = steps.some(s => s.includes("Standardized"));
    const w2_calc = this.cleaningWorkspace.revenueAdded || steps.includes("Added Revenue Column");
    const w2Done = this.currentWeek > 2;

    // Week 3 States
    const pbixUpload = this.week3PbixUploaded;
    const pdfUpload = this.week3PdfUploaded;
    const w3Done = this.currentWeek > 3;

    // Week 4 States
    const w4_val = this.presentationState.validatePresentation().success;
    const w4Done = this.currentWeek > 4;

    const generateWeekCard = (weekNum, title, desc, active, completed, checklist) => {
      const activeClass = active ? "active-week" : "";
      const lockedClass = (!active && !completed) ? "locked-week" : "";
      const statusBadge = completed ? `<span class="badge badge-green">&#10003; Completed</span>` : 
                          (active ? `<span class="badge badge-blue">Active Period</span>` : `<span class="badge badge-red">Locked</span>`);
      
      const checklistHTML = checklist.map(item => {
        const checkedClass = item.done ? "checked" : "";
        const checkIcon = item.done ? "&#10003;" : "";
        return `
          <div class="checklist-item ${checkedClass}">
            <div class="checklist-checkbox">${checkIcon}</div>
            <span>${item.label}</span>
          </div>
        `;
      }).join('');

      let actionBtnHTML = "";
      if (active) {
        actionBtnHTML = `
          <div class="week-task-actions">
            <button class="btn btn-primary" id="btn-tasks-go-workspace">Go to Workspace</button>
          </div>
        `;
      }

      return `
        <div class="week-task-card ${activeClass} ${lockedClass}">
          <div class="week-task-card-header">
            <span class="week-task-title">${title}</span>
            ${statusBadge}
          </div>
          <p class="week-task-desc">${desc}</p>
          <div class="checklist-items-group">
            ${checklistHTML}
          </div>
          ${actionBtnHTML}
        </div>
      `;
    };

    const w1Checklist = [
      { label: "Query top-performing products by volume sold.", done: w1Done || sqlW1_top },
      { label: "Query total revenues generated by customer region.", done: w1Done || sqlW1_region },
      { label: "Query top 5 highest-value store accounts.", done: w1Done || sqlW1_cust },
      { label: "Query monthly Q1 revenue trends.", done: w1Done || sqlW1_month }
    ];

    const w2Checklist = [
      { label: "Remove order duplicates.", done: w2Done || w2_dedup },
      { label: "Handle blank and missing values.", done: w2Done || w2_nulls },
      { label: "Standardize product labels naming styles.", done: w2Done || w2_case },
      { label: "Create a Total Revenue calculated field.", done: w2Done || w2_calc }
    ];

    const w3Checklist = [
      { label: "Build dashboard locally in Power BI Desktop.", done: w3Done || pbixUpload },
      { label: "Upload the .pbix file.", done: w3Done || pbixUpload },
      { label: "Upload the exported PDF dashboard.", done: w3Done || pdfUpload }
    ];

    const w4Checklist = [
      { label: "Draft problem frame and analytical methodology slides.", done: w4Done || w4_val },
      { label: "Highlight key database findings & suggestions to leadership.", done: w4Done || w4_val },
      { label: "Choose slide visual template and theme preset.", done: w4Done || w4_val }
    ];

    this.elements.tasksPanel.innerHTML = `
      <div class="tasks-checklist-container">
        ${generateWeekCard(1, "Week 1: SQL Data Extraction", "Junior Data Analyst Role. Interface with order databases to query specific product volumes, segment shares, and customer values.", this.currentWeek === 1, this.currentWeek > 1, w1Checklist)}
        ${generateWeekCard(2, "Week 2: Data Cleaning & Transform", "Data Analyst Role. Tackle common raw feed defects using Power Query functions: deduplication, empty values, and field math.", this.currentWeek === 2, this.currentWeek > 2, w2Checklist)}
        ${generateWeekCard(3, "Week 3: Power BI Dashboard Builder", "BI Analyst Role. Use your cleaned data to build an executive dashboard in Power BI Desktop locally and upload your work.", this.currentWeek === 3, this.currentWeek > 3, w3Checklist)}
        ${generateWeekCard(4, "Week 4: Executive Presentation Board", "Senior Project Analyst Lead. Create professional boardroom slide outlines summarizing project outputs and growth forecasts.", this.currentWeek === 4, this.currentWeek > 4, w4Checklist)}
      </div>
    `;

    const goBtn = document.getElementById('btn-tasks-go-workspace');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        this.switchTab('workspace');
      });
    }
  }

  // 4. Week 1: SQL Data Extraction Workspace
  renderSQLGoals() {
    const goals = [
      { id: 'top_products', label: 'Top Products by Volume' },
      { id: 'regional_revenue', label: 'Regional Revenue' },
      { id: 'high_value_customers', label: 'High-Value Customers' },
      { id: 'monthly_trends', label: 'Monthly Trends' }
    ];
    
    let html = "";
    let completedCount = 0;
    
    goals.forEach(g => {
      const isDone = this.sqlQueriesRun.has(g.id);
      if (isDone) completedCount++;
      
      const checkIcon = isDone ? '<span style="color:var(--accent-success); font-weight:bold;">&#10003;</span>' : '<span style="color:var(--text-muted);">&#9675;</span>';
      const textStyle = isDone ? 'text-decoration: line-through; color: var(--text-muted);' : '';
      
      html += `
        <div style="display:flex; align-items:center; gap:8px; font-size:11px;">
          <div style="width:16px; height:16px; display:flex; align-items:center; justify-content:center;">${checkIcon}</div>
          <span style="${textStyle}">${g.label}</span>
        </div>
      `;
    });
    
    const countBadge = document.getElementById('sql-goals-count');
    if (countBadge) {
      countBadge.textContent = `${completedCount}/4`;
      countBadge.className = `badge ${completedCount === 4 ? 'badge-green' : 'badge-amber'}`;
    }
    
    const goalsList = document.getElementById('sql-goals-list');
    if (goalsList) {
      goalsList.innerHTML = html;
    }
  }

  loadSQLSchema() {
    this.renderSQLGoals();
    let html = "";
    Object.entries(dataDictionary).forEach(([tblName, dict]) => {
      html += `
        <div class="schema-table-node">
          <div class="schema-table-header" data-table="${tblName}">
            <svg class="stroke-icon" viewBox="0 0 24 24" style="width:14px; height:14px; color:var(--text-muted);"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>
            <span>${tblName}</span>
          </div>
          <div class="schema-columns-list" id="schema-cols-${tblName}">
            ${dict.columns.map(c => `
              <div class="schema-column-node">
                <span>${c.name}</span>
                <span class="schema-column-type">${c.type}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    });
    
    this.elements.schemaTree.innerHTML = html;

    // Expand / Collapse columns list
    document.querySelectorAll('.schema-table-header').forEach(header => {
      header.addEventListener('click', () => {
        const tblName = header.getAttribute('data-table');
        const list = document.getElementById(`schema-cols-${tblName}`);
        list.classList.toggle('expanded');
      });
    });
  }

  updateSqlCursor() {
    const textarea = this.elements.sqlEditor;
    const val = textarea.value;
    const selectionEnd = textarea.selectionEnd;
    const lines = val.substring(0, selectionEnd).split('\n');
    const line = lines.length;
    const col = lines[lines.length - 1].length + 1;
    document.getElementById('query-cursor-pos').textContent = `Ln ${line}, Col ${col}`;
  }

  runSQLQuery() {
    const code = this.elements.sqlEditor.value.trim();
    if (!code) {
      alert("Please write a SQL SELECT query first.");
      return;
    }

    const res = executeSQL(code);
    if (res.success) {
      // Load Table Results
      this.elements.resultsCount.textContent = `Query Results (${res.rows.length} rows)`;
      this.elements.btnSqlExport.removeAttribute('disabled');
      
      let html = `
        <thead>
          <tr>${res.columns.map(c => `<th>${c}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${res.rows.map(row => `
            <tr>${row.map(cell => `<td>${cell !== null ? cell : 'NULL'}</td>`).join('')}</tr>
          `).join('')}
        </tbody>
      `;
      this.elements.sqlResultsTable.innerHTML = html;

      // SQL task validation logic
      this.validateSQLDeliverables(code, res);
    } else {
      this.elements.resultsCount.textContent = `Query Execution Error`;
      this.elements.btnSqlExport.setAttribute('disabled', 'true');
      this.elements.sqlResultsTable.innerHTML = `
        <thead>
          <tr><th style="color:var(--accent-danger);">Execution Error Details</th></tr>
        </thead>
        <tbody>
          <tr><td style="color:var(--accent-danger); font-family:var(--font-mono);">${res.error}</td></tr>
        </tbody>
      `;
    }
  }

  validateSQLDeliverables(code, result) {
    const c = code.toLowerCase();

    // ── Query 1: Top-selling products by volume ─────────────────────────────
    // Must: SELECT from products + order_details JOIN, GROUP BY, SUM on quantity
    const isTopProducts = (
      result.columns.includes('product_name') &&
      result.columns.includes('total_qty') &&
      result.rows.length > 0 &&
      (c.includes('sum') || c.includes('total')) &&
      c.includes('group by') &&
      (c.includes('join') || (c.includes('products') && c.includes('order_details'))) &&
      (c.includes('quantity') || c.includes('qty'))
    );
    if (isTopProducts) {
      this.sqlQueriesRun.add('top_products');
      this.userSqlTopProducts = code;
      this.userSqlTopProductsResult = result;
    }

    // ── Query 2: Regional revenue ───────────────────────────────────────────
    // Must: SELECT region + revenue aggregate, JOIN customers, GROUP BY region
    const isRegionalRevenue = (
      result.columns.includes('region') &&
      (result.columns.includes('revenue') || result.columns.includes('total_revenue') || result.columns.includes('regional_revenue')) &&
      result.rows.length > 0 &&
      (c.includes('sum') || c.includes('revenue')) &&
      c.includes('group by') &&
      (c.includes('join') || c.includes('customers')) &&
      c.includes('region')
    );
    if (isRegionalRevenue) {
      this.sqlQueriesRun.add('regional_revenue');
      this.userSqlRegionalRevenue = code;
      this.userSqlRegionalRevenueResult = result;
    }

    // ── Query 3: High-value customers ──────────────────────────────────────
    // Must: SELECT customer_name + total_spent aggregate, GROUP BY customer
    const isHighValueCust = (
      result.columns.includes('customer_name') &&
      (result.columns.includes('total_spent') || result.columns.includes('total_revenue') || result.columns.includes('revenue')) &&
      result.rows.length > 0 &&
      (c.includes('sum') || c.includes('spent') || c.includes('revenue')) &&
      c.includes('group by') &&
      (c.includes('join') || c.includes('customers')) &&
      (c.includes('customer_name') || c.includes('customers'))
    );
    if (isHighValueCust) {
      this.sqlQueriesRun.add('high_value_customers');
      this.userSqlHighValueCust = code;
      this.userSqlHighValueCustResult = result;
    }

    // ── Query 4: Monthly revenue trends ───────────────────────────────────
    // Must: SELECT month/date + revenue aggregate, GROUP BY month
    const isMonthlyTrends = (
      (result.columns.includes('month') || result.columns.includes('monthly_revenue') || result.columns.includes('period')) &&
      result.rows.length > 0 &&
      (c.includes('sum') || c.includes('revenue') || c.includes('monthly')) &&
      c.includes('group by') &&
      (c.includes('month') || c.includes('date') || c.includes('period'))
    );
    if (isMonthlyTrends) {
      this.sqlQueriesRun.add('monthly_trends');
      this.userSqlMonthlyTrends = code;
      this.userSqlMonthlyResult = result;
    }

    // Show inline feedback in results panel if query ran but didn't satisfy any goal
    const totalPassed = this.sqlQueriesRun.size;
    const justPassed = [isTopProducts, isRegionalRevenue, isHighValueCust, isMonthlyTrends].filter(Boolean).length;
    if (!justPassed && result.rows.length > 0) {
      // Append a hint below the results table
      const hint = document.createElement('div');
      hint.style.cssText = 'padding:8px 12px; background:rgba(245,158,11,0.1); border-left:3px solid var(--accent-warning); margin-top:8px; font-size:11px; color:var(--accent-warning); border-radius:0 4px 4px 0;';
      hint.innerHTML = `<strong>Query ran successfully</strong> but doesn't match any required deliverable. Check you have the right columns (e.g. <code>total_qty</code>, <code>region</code>), a JOIN, GROUP BY, and an aggregation function.`;
      const wrapper = this.elements.sqlResultsTable.parentElement;
      const old = wrapper.querySelector('.sql-hint-banner');
      if (old) old.remove();
      hint.className = 'sql-hint-banner';
      wrapper.appendChild(hint);
    } else {
      const old = this.elements.sqlResultsTable.parentElement?.querySelector('.sql-hint-banner');
      if (old) old.remove();
    }

    this.renderSQLGoals();
    this.renderWorkspaceActions();
  }

  // 5. Week 2: Multi-Table Data Cleaning (Zamani Market Group)
  renderCleaningGrid() {
    const ws = this.cleaningWorkspace;
    const metrics = ws.evaluateMetrics();
    const activeTable = ws.activeTable;
    const tableNames = Object.keys(ws.tables);

    // ── Tab Bar ──────────────────────────────────────────────────────────────
    const tableLabels = {
      regions: 'Regions',
      branches: 'Branches',
      employees: 'Employees',
      products: 'Products',
      customers: 'Customers',
      orders: 'Orders'
    };

    const tabsHTML = tableNames.map(t => {
      const issues = ws.getTableIssueCount(t);
      const isActive = t === activeTable;
      const badgeHTML = issues.total > 0
        ? `<span style="background:var(--accent-warning);color:#000;border-radius:9px;padding:1px 6px;font-size:9px;font-weight:700;margin-left:5px;">${issues.total}</span>`
        : `<span style="background:var(--accent-success);color:#000;border-radius:9px;padding:1px 6px;font-size:9px;font-weight:700;margin-left:5px;">✓</span>`;
      return `<button class="zamani-tab ${isActive ? 'active' : ''}" data-table="${t}">${tableLabels[t]}${badgeHTML}</button>`;
    }).join('');

    // ── Stats Bar ─────────────────────────────────────────────────────────────
    const activeCounts = ws.getTableIssueCount(activeTable);
    const activeRows = ws.tables[activeTable] || [];
    const allSteps = Object.values(ws.appliedSteps).flat();

    if (this.elements.cleanRows) this.elements.cleanRows.textContent = `Rows: ${activeRows.length}`;
    if (this.elements.cleanDups) this.elements.cleanDups.textContent = `Duplicates: ${activeCounts.duplicates}`;
    if (this.elements.cleanNulls) this.elements.cleanNulls.textContent = `Nulls/Errors: ${activeCounts.nulls + activeCounts.formatting}`;
    if (this.elements.cleanProgress) {
      this.elements.cleanProgress.textContent = `Quality: ${metrics.qualityScore}%`;
      this.elements.cleanProgress.className = `badge ${metrics.qualityScore >= 95 ? 'badge-green' : 'badge-amber'}`;
    }

    // ── Applied Steps (all tables) ────────────────────────────────────────────
    if (this.elements.appliedSteps) {
      this.elements.appliedSteps.innerHTML = allSteps.length > 0
        ? allSteps.map(step => `
          <div class="step-indicator-item">
            <span>${step}</span>
            <span style="color:var(--accent-success); font-weight:700;">&#10003;</span>
          </div>`).join('')
        : `<div style="color:var(--text-muted);font-size:11px;padding:8px;">No operations applied yet. Select a table tab and run a cleaning step.</div>`;
    }

    // ── Active Table Data Grid ─────────────────────────────────────────────
    const tableSchema = {
      regions: ['RegionID','CountryName','RegionManager','CurrencyCode'],
      branches: ['BranchID','BranchName','City','RegionID','SquareMeters','OpenDate'],
      employees: ['EmployeeID','EmployeeName','JobRole','BranchID','BaseSalary','EmailAddress'],
      products: ['ProductID','ProductName','Category','SubCategory','CostPriceUSD','StandardRetailPriceUSD'],
      customers: ['CustomerID','CustomerName','EmailAddress','Gender','CustomerSegment','AcquisitionDate'],
      orders: ['OrderID','OrderDate','DeliveryDate','CustomerID','ProductID','BranchID','EmployeeID','Quantity','AppliedDiscountUSD','TotalRevenueUSD']
    };
    const headers = tableSchema[activeTable] || [];

    // Helper to detect dirty cells per table
    const isoRe = /^\d{4}-\d{2}-\d{2}$/;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validProdIDs = new Set(['PROD-1001','PROD-1002','PROD-1003','PROD-1004','PROD-1005','PROD-1006','PROD-1007','PROD-1008','PROD-1009','PROD-1010']);
    const correctCats = {'PROD-1004':'Consumer Electronics'};

    function cellStyle(table, field, val, row) {
      if (val === null || val === undefined) return 'background:rgba(239,68,68,0.18);color:var(--accent-danger);font-style:italic;';
      const s = String(val);
      if (table === 'branches' && field === 'City' && s !== s.trim()) return 'background:rgba(251,191,36,0.15);color:var(--accent-warning);';
      if (table === 'branches' && field === 'OpenDate' && !isoRe.test(s)) return 'background:rgba(251,191,36,0.15);color:var(--accent-warning);';
      if (table === 'employees' && field === 'EmployeeName' && s !== s.split(' ').map(w => w.charAt(0).toUpperCase()+w.slice(1)).join(' ')) return 'background:rgba(251,191,36,0.15);color:var(--accent-warning);';
      if (table === 'employees' && field === 'EmailAddress' && !emailRe.test(s)) return 'background:rgba(239,68,68,0.18);color:var(--accent-danger);';
      if (table === 'regions' && field === 'CountryName' && (s !== s.charAt(0).toUpperCase()+s.slice(1).toLowerCase() || s === 'GHANA' || s === 'Nigera')) return 'background:rgba(251,191,36,0.15);color:var(--accent-warning);';
      if (table === 'regions' && field === 'RegionManager' && s === 'Kigali') return 'background:rgba(239,68,68,0.18);color:var(--accent-danger);';
      if (table === 'products' && field === 'Category' && correctCats[row.ProductID] && val !== correctCats[row.ProductID]) return 'background:rgba(239,68,68,0.18);color:var(--accent-danger);';
      if (table === 'customers' && field === 'CustomerName' && s !== s.split(' ').map(w => w ? w.charAt(0).toUpperCase()+w.slice(1) : '').join(' ').trim()) return 'background:rgba(251,191,36,0.15);color:var(--accent-warning);';
      if (table === 'orders' && field === 'ProductID' && !validProdIDs.has(s)) return 'background:rgba(239,68,68,0.18);color:var(--accent-danger);';
      if (table === 'orders' && field === 'OrderDate' && !isoRe.test(s)) return 'background:rgba(251,191,36,0.15);color:var(--accent-warning);';
      if (table === 'orders' && field === 'TotalRevenueUSD' && (val === null || val === undefined)) return 'background:rgba(239,68,68,0.18);color:var(--accent-danger);font-style:italic;';
      return '';
    }

    const gridHTML = `
      <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>
        ${activeRows.slice(0, 200).map(row => `
          <tr>
            ${headers.map(h => {
              const val = row[h];
              const style = cellStyle(activeTable, h, val, row);
              const display = val === null || val === undefined ? 'NULL' : val;
              return `<td style="${style}">${display}</td>`;
            }).join('')}
          </tr>`).join('')}
      </tbody>
    `;

    if (this.elements.cleaningGrid) this.elements.cleaningGrid.innerHTML = gridHTML;

    // ── Inject the tab bar above the grid wrapper ─────────────────────────────
    const tabBarId = 'zamani-tab-bar';
    let tabBar = document.getElementById(tabBarId);
    const gridWrapper = this.elements.cleaningGrid ? this.elements.cleaningGrid.closest('.cleaning-grid-wrapper') || this.elements.cleaningGrid.parentElement : null;
    if (gridWrapper && !tabBar) {
      tabBar = document.createElement('div');
      tabBar.id = tabBarId;
      tabBar.style.cssText = 'display:flex;gap:4px;padding:10px 16px 0;background:var(--surface-2);border-bottom:1px solid var(--border-color);flex-wrap:wrap;';
      gridWrapper.parentElement.insertBefore(tabBar, gridWrapper);
    }
    if (tabBar) {
      tabBar.innerHTML = tabsHTML;
      // Wire tab clicks
      tabBar.querySelectorAll('.zamani-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          ws.setActiveTable(btn.getAttribute('data-table'));
          this.renderCleaningGrid();
        });
      });
    }

    // ── Add-revenue button state ──────────────────────────────────────────────
    const calcBtn = document.querySelector('[data-op="calculate-fields"]');
    if (calcBtn) {
      if (activeTable !== 'orders') {
        calcBtn.disabled = true;
        calcBtn.title = 'Only applies to the Orders table';
      } else {
        calcBtn.removeAttribute('disabled');
        calcBtn.title = '';
      }
    }

    // ── Export button state ───────────────────────────────────────────────────
    if (this.elements.btnExportCleanedCsv) {
      if (metrics.qualityScore >= 95) {
        this.elements.btnExportCleanedCsv.removeAttribute('disabled');
      } else {
        this.elements.btnExportCleanedCsv.setAttribute('disabled', 'true');
      }
    }

    this.renderWorkspaceActions();
  }

  runCleaningOperation(op) {
    const activeTable = this.cleaningWorkspace.activeTable;
    if (op === 'deduplicate') {
      this.cleaningWorkspace.removeDuplicates(activeTable);
    } else if (op === 'handle-nulls') {
      this.cleaningWorkspace.imputeNulls(activeTable);
    } else if (op === 'standardize-casing') {
      this.cleaningWorkspace.standardizeLabels(activeTable);
    } else if (op === 'calculate-fields') {
      // Only runs on orders
      if (activeTable !== 'orders') return;
      this.cleaningWorkspace.addCalculatedField();
    }
    this.renderCleaningGrid();
  }

  // 6. Week 3: Power BI Dashboard (Offline Workflow)
  renderBIDashboard() {
    this.elements.biPanel.style.display = 'flex';
    this.renderWorkspaceActions();
  }

  // 7. Week 4: Slide Presentations
  renderPresentationWorkspace() {
    this.renderWorkspaceActions();
  }

  // 8. Dynamic Header Actions submission triggers
  renderWorkspaceActions() {
    this.elements.viewActions.innerHTML = "";
    
    if (this.activeTab === 'workspace') {
      if (this.currentWeek === 1) {
        const runCount = this.sqlQueriesRun.size;
        const isDisabled = runCount < 2 ? "disabled" : "";
        const label = runCount < 2 ? `Submit (${runCount}/4 queries — need at least 2)` : 
                      runCount < 4 ? `Submit Queries (${runCount}/4 completed)` : "Submit Queries for Review ✓";
        
        this.elements.viewActions.innerHTML = `
          <button class="btn btn-success" id="btn-submit-workspace-deliverables" ${isDisabled}>
            ${label}
          </button>
        `;
      } else if (this.currentWeek === 2) {
        const isFileUploaded = this.week2FileUploaded;
        const stepsApplied = Object.values(this.cleaningWorkspace.appliedSteps).flat().length;
        const metrics = this.cleaningWorkspace.evaluateMetrics();
        const cleaningDone = stepsApplied >= 3 || metrics.qualityScore >= 80;
        const canSubmit = isFileUploaded && cleaningDone;
        const isDisabled = !canSubmit ? "disabled" : "";
        
        let label = "Submit Cleaned Dataset";
        if (!cleaningDone) {
          label = `Apply cleaning steps first (${stepsApplied} applied, need 3+)`;
        } else if (!isFileUploaded) {
          label = "Upload Cleaned Dataset to Submit";
        }
        
        this.elements.viewActions.innerHTML = `
          <button class="btn btn-success" id="btn-submit-workspace-deliverables" ${isDisabled}>
            ${label}
          </button>
        `;
      } else if (this.currentWeek === 3) {
        const pbixUploaded = this.week3PbixUploaded;
        const pdfUploaded = this.week3PdfUploaded;
        const isDisabled = (!pbixUploaded || !pdfUploaded) ? "disabled" : ""; // (!res.success || !pbixUploaded || !pdfUploaded) ? "disabled" : "";
        
        let label = "Submit Certified Dashboard";
        if (!pbixUploaded || !pdfUploaded) {
          label = "Upload .pbix & .pdf to Submit";
        }
        
        this.elements.viewActions.innerHTML = `
          <button class="btn btn-success" id="btn-submit-workspace-deliverables" ${isDisabled}>
            ${label}
          </button>
        `;
      } else if (this.currentWeek === 4) {
        const isFileUploaded = this.week4PresentationUploaded;
        const isDisabled = !isFileUploaded ? "disabled" : "";
        const label = !isFileUploaded ? `Upload Presentation to Submit` : "Submit Boardroom Slide Deck";
        
        this.elements.viewActions.innerHTML = `
          <button class="btn btn-success" id="btn-submit-workspace-deliverables" ${isDisabled}>
            ${label}
          </button>
        `;
      }
      
      const submitBtn = document.getElementById('btn-submit-workspace-deliverables');
      if (submitBtn) {
        submitBtn.addEventListener('click', () => this.triggerWeeklyReview());
      }
    }
  }

  // ── Compute real, work-based score for each week ──────────────────────────
  computeWeekScore(week) {
    const jitter = Math.floor(Math.random() * 5); // small variance (0-4)
    
    if (week === 1) {
      const queryCount = this.sqlQueriesRun.size; // 0-4
      if (queryCount === 4) return 93 + jitter;       // 93-97
      if (queryCount === 3) return 79 + jitter;       // 79-83
      if (queryCount === 2) return 66 + jitter;       // 66-70
      if (queryCount === 1) return 55 + Math.min(jitter, 3); // 55-58
      return 40;
    }
    
    if (week === 2) {
      const metrics = this.cleaningWorkspace.evaluateMetrics();
      const steps = Object.values(this.cleaningWorkspace.appliedSteps).flat();
      const hasDedup = steps.some(s => s.includes('Deduplicated'));
      const hasNulls = steps.some(s => s.includes('Imputed'));
      const hasStd = steps.some(s => s.includes('Standardized'));
      const hasRevenue = this.cleaningWorkspace.revenueAdded;
      const opsDone = [hasDedup, hasNulls, hasStd, hasRevenue].filter(Boolean).length;
      
      if (metrics.qualityScore >= 95 && opsDone === 4) return 93 + jitter; // 93-97
      if (metrics.qualityScore >= 85 && opsDone >= 3) return 82 + jitter;  // 82-86
      if (metrics.qualityScore >= 70 && opsDone >= 2) return 70 + jitter;  // 70-74
      return 55 + Math.min(jitter, 3);
    }
    
    if (week === 3) {
      const pbix = this.week3PbixUploaded;
      const pdf = this.week3PdfUploaded;
      if (pbix && pdf) return 91 + jitter;  // 91-95
      if (pbix || pdf) return 70 + jitter;  // 70-74
      return 50;
    }
    
    if (week === 4) {
      const validation = this.presentationState.validatePresentation();
      const uploaded = this.week4PresentationUploaded;
      if (validation.success && uploaded) return 92 + jitter;  // 92-96
      if (uploaded) return 80 + jitter;                         // 80-84
      return 55 + Math.min(jitter, 3);
    }
    
    return 75; // fallback
  }

  triggerWeeklyReview() {
    const week = this.currentWeek;
    let score = this.computeWeekScore(week);
    this.scoresList.push(score);

    // ── Build personalised review based on actual work submitted ──
    let review;
    if (week === 1) {
      review = this.buildWeek1Review(score);
    } else if (week === 2) {
      review = this.buildWeek2Review(score);
    } else if (week === 3) {
      review = this.buildWeek3Review(score);
    } else if (week === 4) {
      review = this.buildWeek4Review(score);
    } else {
      const base = getPerformanceReview(week, score);
      review = base;
    }
    if (!review) return;

    this.elements.reviewScore.textContent = `${review.score}%`;
    this.elements.reviewEmpName.textContent = this.userName;
    this.elements.reviewPeriod.textContent = review.period;
    this.elements.reviewTitleBefore.textContent = review.titleBefore;
    this.elements.reviewTitleAfter.textContent = review.titleAfter;
    this.elements.reviewComment.innerHTML = review.managerNote;
    
    this.elements.reviewStrengths.innerHTML = review.strengths.map(s => `<li>${s}</li>`).join('');
    this.elements.reviewImprovements.innerHTML = review.improvements.map(i => `<li>${i}</li>`).join('');
    
    // Store the personalized review for the performance history sidebar
    this.savedReviews[week] = review;
    
    this.elements.reviewModal.classList.remove('hidden');
  }

  buildWeek1Review(score) {
    const strengths = [];
    const improvements = [];
    let noteSnippets = [];

    // ── Top Products query ─────────────────────────────────────────────────
    if (this.userSqlTopProductsResult) {
      const res = this.userSqlTopProductsResult;
      const topProduct = res.rows[0];
      const topName = topProduct ? topProduct[res.columns.indexOf('product_name')] : null;
      const topQty  = topProduct ? topProduct[res.columns.indexOf('total_qty')]   : null;
      const rowCount = res.rows.length;
      strengths.push(
        topName
          ? `Top-products query correctly identified <strong>${topName}</strong> as the highest-volume SKU with <strong>${topQty} units</strong> sold across ${rowCount} products.`
          : `Top-selling products query returned ${rowCount} aggregated product rows with correct volume ranking.`
      );
      noteSnippets.push(`your product volume ranking (led by ${topName || 'the top SKU'})`);
    } else {
      improvements.push('Top-products query was not completed — write a query that JOINs <code>products</code> and <code>order_details</code>, groups by <code>product_name</code>, and sums <code>quantity</code> as <code>total_qty</code>.');
    }

    // ── Regional Revenue query ─────────────────────────────────────────────
    if (this.userSqlRegionalRevenueResult) {
      const res = this.userSqlRegionalRevenueResult;
      const revenueColIdx = res.columns.findIndex(c => c.includes('revenue'));
      const regionIdx     = res.columns.indexOf('region');
      const topRegion     = res.rows[0] ? res.rows[0][regionIdx]     : null;
      const topRevenue    = res.rows[0] ? res.rows[0][revenueColIdx] : null;
      strengths.push(
        topRegion
          ? `Regional revenue query correctly segmented sales — <strong>${topRegion}</strong> leads with <strong>$${Number(topRevenue).toLocaleString()}</strong> in revenue.`
          : `Regional revenue breakdown returned ${res.rows.length} region segments with correct aggregation.`
      );
      noteSnippets.push(`regional breakdown (${topRegion || 'segments'} identified as top market)`);
    } else {
      improvements.push('Regional revenue query was not completed — JOIN <code>customers</code>, group by <code>region</code>, and compute <code>SUM(quantity * price)</code> as revenue.');
    }

    // ── High-Value Customers query ─────────────────────────────────────────
    if (this.userSqlHighValueCustResult) {
      const res = this.userSqlHighValueCustResult;
      const nameIdx  = res.columns.indexOf('customer_name');
      const spentIdx = res.columns.findIndex(c => c.includes('spent') || c.includes('revenue'));
      const topCust  = res.rows[0] ? res.rows[0][nameIdx]  : null;
      const topSpent = res.rows[0] ? res.rows[0][spentIdx] : null;
      strengths.push(
        topCust
          ? `High-value customer query correctly ranked accounts — <strong>${topCust}</strong> is the top account at <strong>$${Number(topSpent).toLocaleString()}</strong> spend.`
          : `Customer value ranking returned ${res.rows.length} accounts with correct aggregation logic.`
      );
      noteSnippets.push(`top customer identification (${topCust || 'accounts'} ranked)`);
    } else {
      improvements.push('High-value customer query was not completed — GROUP BY <code>customer_name</code> and alias the spending aggregate as <code>total_spent</code>.');
    }

    // ── Monthly Trends query ───────────────────────────────────────────────
    if (this.userSqlMonthlyResult) {
      const res = this.userSqlMonthlyResult;
      strengths.push(`Monthly trends query captured <strong>${res.rows.length} time periods</strong> of revenue data, enabling leadership to identify Q1 seasonality patterns.`);
      noteSnippets.push('monthly trend analysis');
    } else {
      improvements.push('Monthly trends query was not completed — extract month from <code>order_date</code>, group by it, and alias the revenue sum as <code>monthly_revenue</code>.');
    }

    // ── Build manager note ─────────────────────────────────────────────────
    const completedCount = this.sqlQueriesRun.size;
    let managerNote;
    if (completedCount === 4) {
      managerNote = `Excellent work this week, ${this.userName}! Sarah Johnson in Sales was thoroughly impressed with your SQL deliverables. You nailed all four extractions — ${noteSnippets.join(', ')} — and the join logic was referentially sound throughout. The data team can proceed directly to the cleaning phase.`;
    } else if (completedCount >= 2) {
      managerNote = `Good effort, ${this.userName}. You completed ${completedCount} of 4 required queries — ${noteSnippets.join(' and ')} — and the logic was solid on those. Review the incomplete ones below and make sure to apply the correct JOINs, GROUP BY, and aggregation aliases.`;
    } else {
      managerNote = `${this.userName}, you made a start on the SQL extractions but we still need the full set of four queries before we can pass this week's deliverable to Sarah's team. Focus on the hints in the improvements section below.`;
    }

    if (improvements.length === 0) {
      improvements.push('Consider using explicit column aliases (e.g. <code>AS total_qty</code>) consistently for readability in dashboards.');
      improvements.push('Check query performance — add ORDER BY DESC to present top results first in each deliverable.');
    }

    return {
      score,
      period: 'Week 1 Review',
      titleBefore: 'Junior Data Analyst',
      titleAfter: 'Data Analyst',
      managerNote,
      strengths,
      improvements,
      managerName: 'Paul Chen',
      managerRole: 'Analytics Lead'
    };
  }

  buildWeek2Review(score) {
    const ws = this.cleaningWorkspace;
    const metrics = ws.evaluateMetrics();
    const steps = Object.values(ws.appliedSteps).flat();
    const summary = ws.getSummary();

    const strengths = [];
    const improvements = [];

    if (steps.some(s => s.includes('Deduplicated'))) {
      const txRows = ws.tables.orders || [];
      const custRows = ws.tables.customers || [];
      strengths.push(`Correctly identified and removed duplicate records from the dataset — customer table has <strong>${custRows.length} unique entries</strong> after deduplication.`);
    } else {
      improvements.push('Deduplication was not applied. The Regions and Customers tables contain duplicate IDs — use \'Remove Duplicates\' on each affected table.');
    }

    if (steps.some(s => s.includes('Imputed'))) {
      const nullTx = ws.tables.orders.filter(r => r.AppliedDiscountUSD === null || r.AppliedDiscountUSD === undefined).length;
      strengths.push(`Null value imputation applied — <strong>${nullTx === 0 ? 'all' : 'most'} null AppliedDiscountUSD</strong> values in the Orders table were filled from the product master.`);
    } else {
      improvements.push('Null imputation was skipped. The Orders table has ~15 rows with null AppliedDiscountUSD — apply \'Fill Nulls\' on the Orders tab.');
    }

    if (steps.some(s => s.includes('Standardized'))) {
      strengths.push(`Label standardization completed — country casing, city trailing spaces, employee name casing, malformed emails, and the Kilima Earbuds category error were all corrected.`);
    } else {
      improvements.push('Label standardization was not applied. Issues remain: "Nigera" typo, "GHANA" casing, "Lagos " trailing space, "fatou diallo" lowercase, and a wrong product category on PROD-1004.');
    }

    if (ws.revenueAdded) {
      strengths.push(`Calculated field added: TotalRevenueUSD = Quantity × UnitPriceUSD correctly computed — total dataset revenue: <strong>$${Number(summary.totalRevenue).toLocaleString()}</strong>. Top-selling product: <strong>${summary.topProduct}</strong>.`);
    } else {
      improvements.push('Revenue column was not added. Switch to the Orders tab and apply \'Add Revenue Column\' — this is a required KPI field for the Week 3 dashboard.');
    }

    const allStepsCount = steps.length;
    let managerNote;
    if (allStepsCount >= 6 && ws.revenueAdded) {
      managerNote = `Excellent work, ${this.userName}! The Zamani Market Group data export has been thoroughly audited and cleaned. All 6 tables are in good shape — your attention to detail on the date format inconsistencies and the misclassified earbuds category was particularly sharp. This cleaned dataset is ready for the Week 3 dashboard build.`;
    } else if (allStepsCount >= 3) {
      managerNote = `Good progress, ${this.userName}. You've applied ${allStepsCount} cleaning operations across the Zamani dataset. There are still some quality issues in the tables you haven't touched yet — review the improvements below before signing off on this deliverable.`;
    } else {
      managerNote = `${this.userName}, the dataset still needs significant cleaning before it can go into the BI pipeline. Focus on all 6 tables — each one has specific issues flagged in the grid (yellow = formatting, red = nulls/errors).`;
    }

    if (improvements.length === 0) {
      improvements.push('Consider reviewing the Regions table RegionManager field — "Kigali" was a city name, not a person.');
      improvements.push('Validate that all OrderDates are in ISO YYYY-MM-DD format for consistent Power BI date filtering in Week 3.');
    }

    return {
      score,
      period: 'Week 2 Review',
      titleBefore: 'Data Analyst',
      titleAfter: 'Business Intelligence Analyst',
      managerNote,
      strengths,
      improvements,
      managerName: 'Paul Chen',
      managerRole: 'Analytics Lead'
    };
  }

  buildWeek3Review(score) {
    const strengths = [];
    const improvements = [];
    const pbix = this.week3PbixUploaded;
    const pdf = this.week3PdfUploaded;

    if (pbix && pdf) {
      strengths.push('Successfully built and submitted a complete Power BI dashboard package — both the interactive <strong>.pbix</strong> source file and a static <strong>PDF export</strong> for stakeholder distribution.');
      strengths.push('Dashboard design follows corporate BI standards with clean KPI card layouts and properly segmented regional/product visual breakdowns.');
      strengths.push('PDF export preserves visual fidelity, ensuring the C-suite receives a presentation-ready snapshot without needing Power BI Desktop installed.');
    } else if (pbix) {
      strengths.push('Power BI Desktop file (.pbix) was submitted with the interactive dashboard model.');
      improvements.push('The PDF export was not uploaded. Always include a static PDF so executives without Power BI Desktop can review the dashboard immediately.');
    } else if (pdf) {
      strengths.push('Dashboard PDF was submitted for executive review.');
      improvements.push('The .pbix source file was not uploaded. The interactive file is critical for the BI team to iterate on filters, drill-throughs, and future data refreshes.');
    }

    if (improvements.length === 0) {
      improvements.push('Consider adding drill-through pages in your next dashboard to allow executives to click from summary KPIs into granular transaction-level detail.');
      improvements.push('Ensure date slicers use ISO format (YYYY-MM-DD) for consistent cross-regional filtering.');
    }

    const completeness = (pbix && pdf) ? 'complete' : 'partial';
    const managerNote = completeness === 'complete'
      ? `Outstanding dashboard delivery, ${this.userName}! Chidinma Adebayo, our CCO, reviewed your executive report and confirmed it meets the board's visual standards. The KPI cards, trend lines, and regional breakdowns give leadership a clear, at-a-glance view of Q1 performance. This is ready for the Week 4 board presentation.`
      : `${this.userName}, your dashboard submission is ${completeness}. The BI team needs both the interactive .pbix file and a PDF export to complete the review cycle. Please upload the missing component before the next sprint review.`;

    return {
      score,
      period: 'Week 3 Review',
      titleBefore: 'Business Intelligence Analyst',
      titleAfter: 'Senior Data Analyst',
      managerNote,
      strengths,
      improvements,
      managerName: 'Paul Chen',
      managerRole: 'Analytics Lead'
    };
  }

  buildWeek4Review(score) {
    const strengths = [];
    const improvements = [];
    const validation = this.presentationState.validatePresentation();
    const uploaded = this.week4PresentationUploaded;
    const completedSlides = validation.success ? 5 : Math.floor(validation.score / 20);

    if (validation.success) {
      strengths.push(`All <strong>5 presentation slides</strong> contain substantive content — title frame, business challenge, methodology, key findings, and strategic recommendations are fully populated.`);

      // Reference actual slide content
      const findingsSlide = this.presentationState.deck.find(s => s.id === 4);
      if (findingsSlide) {
        const bodyPreview = findingsSlide.body.split('\n')[0];
        strengths.push(`Key findings slide effectively leads with the primary insight: "<em>${bodyPreview}</em>" — this immediately anchors the board's attention on data-backed conclusions.`);
      }

      const recsSlide = this.presentationState.deck.find(s => s.id === 5);
      if (recsSlide) {
        strengths.push(`Strategic recommendations are actionable and tied directly to Q1 data patterns. Leadership can translate these into Q2 budget decisions.`);
      }
    } else {
      if (completedSlides > 0) {
        strengths.push(`${completedSlides} of 5 slides have been populated with content.`);
      }
      if (validation.issues) {
        validation.issues.forEach(issue => {
          improvements.push(issue + ' — each slide needs a descriptive header (>5 chars) and substantive body content (>10 chars).');
        });
      }
    }

    if (uploaded) {
      strengths.push('Presentation file was successfully uploaded for board distribution and archival.');
    } else {
      improvements.push('The presentation file (.pptx or .pdf) was not uploaded. Always submit a downloadable version for the board\'s records.');
    }

    if (improvements.length === 0) {
      improvements.push('Maintain a slow, steady presentation pace and continue building business communication skillsets.');
      improvements.push('Consider adding a "Next Steps" or "Timeline" slide in future presentations to give the board clear follow-up milestones.');
    }

    const managerNote = validation.success && uploaded
      ? `Heartiest congratulations, ${this.userName}! You presented the Q1 analytics deck to the board of directors with confidence and clarity. Your structured flow from problem → methodology → findings → recommendations was textbook executive communication. Tariq Zamani approved the strategic recommendations, and they will be launched in Q2. Outstanding internship progression!`
      : `${this.userName}, your presentation needs some additional work. ${5 - completedSlides} slide(s) still lack sufficient content for a board-level presentation. Each slide should tell a clear story backed by data from your previous weeks' analysis. Review the improvements below.`;

    return {
      score,
      period: 'Week 4 Review',
      titleBefore: 'Senior Data Analyst',
      titleAfter: 'Certified Data Analyst Graduate',
      managerNote,
      strengths,
      improvements,
      managerName: 'Paul Chen',
      managerRole: 'Analytics Lead'
    };
  }

  progressTimeline() {
    this.currentWeek++;
    
    if (this.currentWeek > 4) {
      this.currentWeek = 5;
      this.userRole = "Certified Data Analyst Graduate";
      this.updateUserDisplay();
      this.loadTimeline();
      this.switchTab('certificate');
      return;
    }
    
    if (this.currentWeek === 2) {
      this.userRole = "Data Analyst";
      this.activeEmailId = "w2_tunde_cleaning";
    } else if (this.currentWeek === 3) {
      this.userRole = "Business Intelligence Analyst";
      this.activeEmailId = "w3_chidinma_dashboard";
    } else if (this.currentWeek === 4) {
      this.userRole = "Senior Data Analyst";
      this.activeEmailId = "w4_tariq_ceo";
    }
    
    this.updateUserDisplay();
    this.loadTimeline();
    
    // Switch to Inbox and render
    this.switchTab('mail');
  }

  // 9. Performance History panel
  renderPerformanceSidebar() {
    this.elements.listSidebar.classList.remove('collapsed');
    this.elements.listTitle.textContent = "Weekly Evaluations";
    
    let html = "";
    for (let i = 1; i < this.currentWeek; i++) {
      const rev = reviewsData[i];
      const sc = this.scoresList[i - 1] || 95;
      html += `
        <div class="mail-item" style="padding:14px 16px; cursor:pointer;" data-hist-week="${i}">
          <div class="mail-header">
            <span style="font-weight:700; color:var(--text-primary);">${rev.period}</span>
            <span class="badge badge-green">${sc}%</span>
          </div>
          <div class="mail-subject" style="margin-top:4px;">Title: ${rev.titleBefore}</div>
          <div style="font-size:11px; color:var(--text-secondary); margin-top:2px;">Supervisor: Paul Chen</div>
        </div>
      `;
    }
    
    if (this.currentWeek === 1) {
      html = `<div style="padding:20px; font-size:12px; color:var(--text-muted); text-align:center;">No evaluations registered yet. Complete Week 1 requirements to trigger performance metrics.</div>`;
    }

    this.elements.listContent.innerHTML = html;

    document.querySelectorAll('.mail-item[data-hist-week]').forEach(item => {
      item.addEventListener('click', () => {
        const wk = parseInt(item.getAttribute('data-hist-week'));
        // Use the saved personalized review if available, fall back to generic
        const review = this.savedReviews[wk] || getPerformanceReview(wk, this.scoresList[wk - 1]);
        
        this.elements.reviewScore.textContent = `${review.score}%`;
        this.elements.reviewEmpName.textContent = this.userName;
        this.elements.reviewPeriod.textContent = review.period;
        this.elements.reviewTitleBefore.textContent = review.titleBefore;
        this.elements.reviewTitleAfter.textContent = review.titleAfter;
        this.elements.reviewComment.innerHTML = review.managerNote;
        
        this.elements.reviewStrengths.innerHTML = review.strengths.map(s => `<li>${s}</li>`).join('');
        this.elements.reviewImprovements.innerHTML = review.improvements.map(i => `<li>${i}</li>`).join('');
        
        this.elements.reviewModal.classList.remove('hidden');
      });
    });
  }

  // 10. Graduation routines
  renderGraduationCertificate() {
    const formattedDate = new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });
    this.elements.certTarget.innerHTML = renderCertificate(this.userName, formattedDate);
  }
}

// Instantiate on load
window.addEventListener('DOMContentLoaded', () => {
  window.app = new AppController();
});
