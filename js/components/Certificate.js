// Certificate Component

export const renderCertificate = (userName, completionDate) => {
  const certID = "DL-" + Math.random().toString(36).substr(2, 6).toUpperCase() + "-" + new Date().getFullYear();

  return `
    <div class="certificate-wrapper" id="printable-cert">
      <div class="cert-border-outer">
        <div class="cert-border-inner">
          
          <!-- Corner Ornaments -->
          <div class="cert-corner top-left"></div>
          <div class="cert-corner top-right"></div>
          <div class="cert-corner bottom-left"></div>
          <div class="cert-corner bottom-right"></div>

          <!-- Header -->
          <div class="cert-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 30px;">
            <div class="cert-header-left">
              <img src="./assets/dataleum-logo.png" alt="Dataleum Intelligence" class="cert-logo" style="max-height: 120px; width: auto;" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"/>
              <div class="cert-logo-text" style="display:none; font-family:'Arial',sans-serif; font-size:32px; font-weight:bold; color:#1e3a8a;">DATALEUM INTELLIGENCE</div>
            </div>
            <div class="cert-header-right" style="text-align: right; font-family: 'Google Sans', sans-serif; font-size: 12px; color: #64748b;">
              <div style="text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">CREDENTIAL ID:</div>
              <div style="font-size: 16px; font-weight: bold; color: #0f172a;">${certID}</div>
            </div>
          </div>

          <!-- Title Area -->
          <div class="cert-title-block">
            <h1 class="cert-title">Certificate of Completion</h1>
            <h2 class="cert-subtitle">Virtual Data Analytics Internship</h2>
          </div>

          <!-- Awardee -->
          <div class="cert-presented">This certificate is proudly presented to</div>
          <div class="cert-awardee">${userName}</div>

          <!-- Body Text -->
          <div class="cert-body-block">
            <p class="cert-body-text" style="font-family: 'Candara', sans-serif; font-size: 16px; line-height: 1.8;">
              For successfully completing the 4-week intensive data analyst training simulation. This individual has demonstrated core professional competencies in <strong>SQL Data Extraction</strong>, <strong>Data Cleaning with Power Query</strong>, <strong>Business Intelligence Dashboarding</strong>, and <strong>Executive Boardroom Presentations</strong>.
            </p>
          </div>

          <!-- Grid Footer -->
          <div class="cert-footer-grid" style="display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; gap: 30px; margin-top: auto;">
            
            <!-- Left: Date & Verification -->
            <div class="cert-footer-left" style="display: flex; flex-direction: column; gap: 30px; align-items: flex-start;">
              <div class="cert-sig-block" style="display: flex; flex-direction: column; align-items: flex-start; width: 140px;">
                <span class="cert-sig-date" style="font-family: 'Google Sans', sans-serif; font-size: 16px; font-weight: 700; color: #0f172a; margin-bottom: 5px;">${completionDate}</span>
                <div class="cert-sig-line" style="width: 100%; height: 1px; background: #94a3b8; margin-bottom: 8px;"></div>
                <span class="cert-sig-label" style="font-family: 'Google Sans', sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #64748b; font-weight: 500;">DATE OF ISSUANCE</span>
              </div>
              <div class="cert-verification-portal" style="font-family: 'Google Sans', sans-serif; font-size: 12px; color: #64748b; text-align: left;">
                Verification Portal:<br>
                <strong style="color: #0f172a;">verify.dataleum.com</strong>
              </div>
            </div>

            <!-- Center: Signatures -->
            <div class="cert-signatures" style="display: flex; flex-direction: row; gap: 80px;">
              <div class="cert-sig-block" style="display: flex; flex-direction: column; align-items: center; width: 160px;">
                <span class="cert-sig-script" style="font-family: 'Playfair Display', 'Georgia', serif; font-size: 32px; font-style: italic; font-weight: 600; color: #1e3a8a; white-space: nowrap; margin-bottom: 5px;">Paul Chen</span>
                <div class="cert-sig-line" style="width: 100%; height: 1px; background: #94a3b8; margin-bottom: 8px;"></div>
                <span class="cert-sig-name" style="font-family: 'Google Sans', sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; color: #0f172a; margin-bottom: 2px;">PAUL CHEN</span>
                <span class="cert-sig-label" style="font-family: 'Google Sans', sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #64748b; font-weight: 500;">ANALYTICS LEAD</span>
              </div>
              <div class="cert-sig-block" style="display: flex; flex-direction: column; align-items: center; width: 160px;">
                <span class="cert-sig-script" style="font-family: 'Playfair Display', 'Georgia', serif; font-size: 32px; font-style: italic; font-weight: 600; color: #1e3a8a; white-space: nowrap; margin-bottom: 5px;">K. Rodriguez</span>
                <div class="cert-sig-line" style="width: 100%; height: 1px; background: #94a3b8; margin-bottom: 8px;"></div>
                <span class="cert-sig-name" style="font-family: 'Google Sans', sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; font-weight: 700; color: #0f172a; margin-bottom: 2px;">KAREEM RODRIGUEZ</span>
                <span class="cert-sig-label" style="font-family: 'Google Sans', sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #64748b; font-weight: 500;">DIR. OF ANALYTICS</span>
              </div>
            </div>

            <!-- Right: Seal -->
            <div class="cert-seal-wrapper" style="display: flex; justify-content: flex-end;">
              <div class="cert-seal" style="width: 120px; height: 120px; background: #c5a880; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; border: 3px double white; box-shadow: 0 0 0 2px #c5a880, 0 4px 6px rgba(0,0,0,0.1); position: relative; transform: translateY(-10px);">
                <div class="seal-inner" style="text-align: center; font-family: 'Arial', sans-serif; line-height: 1.2;">
                  <span style="display: block; font-size: 11px; letter-spacing: 2px;">DATALEUM</span>
                  <span style="display: block; font-size: 12px; margin: 1px 0;">★</span>
                  <span style="display: block; font-size: 11px; letter-spacing: 2px;">VERIFIED</span>
                  <span style="display: block; font-size: 12px; margin: 1px 0;">★</span>
                  <span class="seal-year" style="display: block; font-size: 18px; font-weight: bold; margin-top: 2px;">2026</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  `;
};

export const downloadPortfolioBundle = (userName, sql, csv, dummy, slides) => {
  const createBlob = (content, type) => new Blob([content], { type });
  const triggerDownload = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  alert("Downloading your Dataleum Intelligence Portfolio Bundle...");
  if (sql) triggerDownload(createBlob(sql, "text/plain"), userName.replace(/\s+/g, "_") + "_Queries.sql");
  if (csv) triggerDownload(createBlob(csv, "text/csv"), userName.replace(/\s+/g, "_") + "_CleanedData.csv");
  if (slides) triggerDownload(createBlob(slides, "text/plain"), userName.replace(/\s+/g, "_") + "_Presentation.txt");
};
