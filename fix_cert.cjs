const fs = require('fs');

const content = `// Certificate Component

export const renderCertificate = (userName, completionDate) => {
  const certID = "DL-" + Math.random().toString(36).substr(2, 6).toUpperCase() + "-" + new Date().getFullYear();

  return \`
    <div class="certificate-wrapper" id="printable-cert">
      <div class="cert-border-outer">
        <div class="cert-border-inner">
          
          <!-- Corner Ornaments -->
          <div class="cert-corner top-left"></div>
          <div class="cert-corner top-right"></div>
          <div class="cert-corner bottom-left"></div>
          <div class="cert-corner bottom-right"></div>

          <!-- Header -->
          <div class="cert-header">
            <img src="./assets/dataleum-logo.png" alt="Dataleum Intelligence" class="cert-logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"/>
            <div class="cert-logo-text" style="display:none;">DATALEUM INTELLIGENCE</div>
          </div>

          <!-- Title Area -->
          <div class="cert-title-block">
            <h1 class="cert-title">Certificate of Completion</h1>
            <h2 class="cert-subtitle">Virtual Data Analytics Internship</h2>
          </div>

          <!-- Awardee -->
          <div class="cert-presented">This certificate is proudly presented to</div>
          <div class="cert-awardee">\${userName}</div>

          <!-- Body Text -->
          <div class="cert-body-block">
            <p class="cert-body-text">
              For successfully completing the 4-week intensive data analyst training simulation. This individual has demonstrated core professional competencies in <strong>SQL Data Extraction</strong>, <strong>Data Cleaning with Power Query</strong>, <strong>Business Intelligence Dashboarding</strong>, and <strong>Executive Boardroom Presentations</strong>.
            </p>
          </div>

          <!-- Grid Footer -->
          <div class="cert-footer-grid">
            
            <!-- Verification Left -->
            <div class="cert-verification">
              <div class="cert-sig-block">
                <span class="cert-sig-date">\${completionDate}</span>
                <div class="cert-sig-line"></div>
                <span class="cert-sig-label">DATE OF ISSUANCE</span>
              </div>
              <div class="cert-id-info">
                <span>Credential ID: \${certID}</span>
                <span>Verify at: verify.dataleum.com</span>
              </div>
            </div>

            <!-- Center Seal -->
            <div class="cert-seal-wrapper">
              <div class="cert-seal-gold">
                <div class="cert-seal-inner">
                  <span class="seal-text-top">DATALEUM</span>
                  <span class="seal-star">★</span>
                  <span class="seal-text-mid">VERIFIED</span>
                  <span class="seal-star">★</span>
                  <span class="seal-text-bot">2026</span>
                </div>
              </div>
            </div>

            <!-- Signatures Right -->
            <div class="cert-signatures">
              <div class="cert-sig-block">
                <span class="cert-sig-script">Paul Chen</span>
                <div class="cert-sig-line"></div>
                <span class="cert-sig-name">PAUL CHEN</span>
                <span class="cert-sig-label">ANALYTICS LEAD</span>
              </div>
              <div class="cert-sig-block">
                <span class="cert-sig-script">K. Rodriguez</span>
                <div class="cert-sig-line"></div>
                <span class="cert-sig-name">KAREEM RODRIGUEZ</span>
                <span class="cert-sig-label">DIRECTOR OF ANALYTICS</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  \`;
};
\`;

fs.writeFileSync('js/components/Certificate.js', content);
console.log('Written Certificate.js');
