// Week 2: Multi-Table Data Cleaning Service (Zamani Market Group)
// Replaces the old single-table CSV cleaning model.
// Each table has its own dirty issues; the intern applies operations per-table.

import { rawZamaniData, masterZamaniData, tableSchemas } from './zamaniData.js';

// ─── Issue Detection Helpers ──────────────────────────────────────────────────

const validEmailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isoDateRe = /^\d{4}-\d{2}-\d{2}$/;
const validProductIDs = new Set(['PROD-1001','PROD-1002','PROD-1003','PROD-1004','PROD-1005','PROD-1006','PROD-1007','PROD-1008','PROD-1009','PROD-1010']);
const validBranchIDs = new Set(['BR-LOS1','BR-ABJ1','BR-ACC1','BR-NBO1','BR-KGL1','BR-JNB1','BR-CPT1']);

function isTitleCase(str) {
  if (!str) return false;
  return str.split(' ').every(w => w.length === 0 || (w[0] === w[0].toUpperCase()));
}

function toTitleCase(str) {
  return str.replace(/\b\w/g, c => c.toUpperCase());
}

function normalizeDate(dateStr) {
  if (!dateStr) return dateStr;
  // DD/MM/YYYY → YYYY-MM-DD
  const slashFwd = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (slashFwd) return `${slashFwd[3]}-${slashFwd[2]}-${slashFwd[1]}`;
  // MM-DD-YYYY → YYYY-MM-DD
  const dashMDY = dateStr.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (dashMDY) return `${dashMDY[3]}-${dashMDY[1]}-${dashMDY[2]}`;
  // Already YYYY-MM-DD
  return dateStr;
}

// ─── Per-Table Issue Counters ─────────────────────────────────────────────────

function countRegionIssues(rows) {
  let dupes = 0, formatting = 0;
  const seenIDs = new Set();
  rows.forEach(r => {
    if (seenIDs.has(r.RegionID)) dupes++;
    else seenIDs.add(r.RegionID);
    // Check for all-caps country, typos, or city-as-manager
    if (r.CountryName && r.CountryName === r.CountryName.toUpperCase() && r.CountryName.length > 2) formatting++;
    else if (r.CountryName && r.CountryName !== toTitleCase(r.CountryName)) formatting++;
    if (r.RegionManager && validBranchIDs.has('BR-' + r.RegionManager.toUpperCase().slice(0,3) + '1')) formatting++;
    // "Kigali" is a city
    if (r.RegionManager === 'Kigali') formatting++;
    // "Nigera" typo
    if (r.CountryName === 'Nigera') formatting++;
  });
  return { duplicates: dupes, nulls: 0, formatting };
}

function countBranchIssues(rows) {
  let formatting = 0;
  rows.forEach(r => {
    if (r.City && r.City !== r.City.trim()) formatting++; // trailing/leading spaces
    if (r.OpenDate && !isoDateRe.test(r.OpenDate)) formatting++; // non-standard date
  });
  return { duplicates: 0, nulls: 0, formatting };
}

function countEmployeeIssues(rows) {
  let formatting = 0, nulls = 0;
  rows.forEach(r => {
    if (r.EmployeeName && !isTitleCase(r.EmployeeName)) formatting++;
    if (r.EmailAddress && !validEmailRe.test(r.EmailAddress)) formatting++;
  });
  return { duplicates: 0, nulls, formatting };
}

function countProductIssues(rows) {
  // Master reference for correct categories
  const correctCats = {
    'PROD-1001':'Apparel','PROD-1002':'Apparel','PROD-1003':'Beauty & Cosmetics',
    'PROD-1004':'Consumer Electronics','PROD-1005':'Consumer Electronics',
    'PROD-1006':'Apparel','PROD-1007':'Beauty & Cosmetics','PROD-1008':'Consumer Electronics',
    'PROD-1009':'Home & Living','PROD-1010':'Apparel'
  };
  let formatting = 0;
  rows.forEach(r => {
    if (correctCats[r.ProductID] && r.Category !== correctCats[r.ProductID]) formatting++;
  });
  return { duplicates: 0, nulls: 0, formatting };
}

function countCustomerIssues(rows) {
  let dupes = 0, formatting = 0;
  const seenIDs = new Set();
  rows.forEach(r => {
    if (seenIDs.has(r.CustomerID)) dupes++;
    else seenIDs.add(r.CustomerID);
    if (r.CustomerName && !isTitleCase(r.CustomerName.trim())) formatting++;
    // Extra spaces
    if (r.CustomerName && r.CustomerName !== r.CustomerName.trim()) formatting++;
  });
  return { duplicates: dupes, nulls: 0, formatting };
}

function countOrderIssues(rows) {
  let dupes = 0, nulls = 0, formatting = 0;
  const seenIDs = new Set();
  rows.forEach(r => {
    if (seenIDs.has(r.OrderID)) dupes++;
    else seenIDs.add(r.OrderID);
    if (r.AppliedDiscountUSD === null || r.AppliedDiscountUSD === undefined) nulls++;
    if (r.CustomerID === 'NaN') nulls++;
    if (r.DeliveryDate === null || r.DeliveryDate === undefined) nulls++;
    if (!validProductIDs.has(r.ProductID)) formatting++;
    if (r.OrderDate && !isoDateRe.test(r.OrderDate)) formatting++;
    if (r.DeliveryDate && !isoDateRe.test(r.DeliveryDate)) formatting++;
    if (r.TotalRevenueUSD === null || r.TotalRevenueUSD === undefined) {
      // counted separately as "missing calculation"
    }
  });
  return { duplicates: dupes, nulls, formatting };
}

const issueCounters = {
  regions: countRegionIssues,
  branches: countBranchIssues,
  employees: countEmployeeIssues,
  products: countProductIssues,
  customers: countCustomerIssues,
  orders: countOrderIssues,
};

// ─── Main Cleaning Workspace Class ───────────────────────────────────────────

export class ZamaniCleaningWorkspace {
  constructor() {
    this.reset();
  }

  reset() {
    this.tables = JSON.parse(JSON.stringify(rawZamaniData));
    this.activeTable = 'regions';
    this.appliedSteps = {
      regions: [],
      branches: [],
      employees: [],
      products: [],
      customers: [],
      orders: [],
    };
    this.revenueAdded = false;
    this.metrics = this.evaluateMetrics();
  }

  setActiveTable(tableName) {
    if (this.tables[tableName]) this.activeTable = tableName;
  }

  getTableIssueCount(tableName) {
    const rows = this.tables[tableName] || [];
    const counts = issueCounters[tableName] ? issueCounters[tableName](rows) : { duplicates: 0, nulls: 0, formatting: 0 };
    let total = counts.duplicates + counts.nulls + counts.formatting;
    // Also count missing revenue in orders
    if (tableName === 'orders') {
      const missingRevenue = rows.filter(r => r.TotalRevenueUSD === null || r.TotalRevenueUSD === undefined).length;
      // Don't count every row as an issue — just note it separately
    }
    return { ...counts, total };
  }

  evaluateMetrics() {
    const tableNames = Object.keys(this.tables);
    let totalIssues = 0;
    let totalFixed = 0;
    const perTable = {};

    tableNames.forEach(t => {
      const issues = this.getTableIssueCount(t);
      perTable[t] = issues;
      totalIssues += issues.total;
    });

    // Count missing revenue separately
    const txRows = this.tables.orders || [];
    const missingRevenue = txRows.filter(r => r.TotalRevenueUSD === null || r.TotalRevenueUSD === undefined).length;
    const revenueIssue = missingRevenue > 0 ? 1 : 0; // 1 "issue type"

    const maxIssues = 60; // calibrated to the dataset size
    const qualityScore = Math.max(30, Math.min(100, Math.round(
      100 - ((totalIssues + revenueIssue) / maxIssues) * 70
    )));

    const totalStepsApplied = Object.values(this.appliedSteps).flat().length;

    return { perTable, totalIssues, qualityScore, totalStepsApplied, missingRevenue };
  }

  // ── Operation 1: Remove Duplicates ────────────────────────────────────────

  removeDuplicates(tableName) {
    const stepKey = `Deduplicated ${tableName}`;
    if (this.appliedSteps[tableName] && this.appliedSteps[tableName].includes(stepKey)) return;

    const rows = this.tables[tableName];
    let uniqueKey;
    switch (tableName) {
      case 'regions':      uniqueKey = r => r.RegionID; break;
      case 'branches':     uniqueKey = r => r.BranchID; break;
      case 'employees':    uniqueKey = r => r.EmployeeID; break;
      case 'products':     uniqueKey = r => r.ProductID; break;
      case 'customers':    uniqueKey = r => r.CustomerID; break;
      case 'orders': uniqueKey = r => r.OrderID; break;
      default: return;
    }

    const seen = new Set();
    this.tables[tableName] = rows.filter(r => {
      const k = uniqueKey(r);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    this.appliedSteps[tableName].push(stepKey);
    this.metrics = this.evaluateMetrics();
  }

  // ── Operation 2: Fill Nulls ───────────────────────────────────────────────

  imputeNulls(tableName) {
    const stepKey = `Imputed Nulls in ${tableName}`;
    if (this.appliedSteps[tableName] && this.appliedSteps[tableName].includes(stepKey)) return;

    const master = masterZamaniData[tableName];
    const rows = this.tables[tableName];

    if (tableName === 'orders') {
      rows.forEach(r => {
        // Fill null AppliedDiscountUSD with 0.0
        if (r.AppliedDiscountUSD === null || r.AppliedDiscountUSD === undefined) {
          r.AppliedDiscountUSD = 0.0;
        }
        // Fill NaN CustomerID with placeholder
        if (r.CustomerID === 'NaN') {
          r.CustomerID = 'CUST-8000';
        }
        // Fill null DeliveryDate by adding 5 days to OrderDate
        if (r.DeliveryDate === null || r.DeliveryDate === undefined) {
          const normalizedOrderDate = normalizeDate(r.OrderDate);
          const orderDate = new Date(normalizedOrderDate);
          orderDate.setDate(orderDate.getDate() + 5);
          const yyyy = orderDate.getFullYear();
          const mm = String(orderDate.getMonth() + 1).padStart(2, '0');
          const dd = String(orderDate.getDate()).padStart(2, '0');
          r.DeliveryDate = `${yyyy}-${mm}-${dd}`;
        }
      });
    } else if (master) {
      // Generic: fill any null fields from master
      rows.forEach(r => {
        let idField = Object.keys(r).find(k => k.endsWith('ID') && !k.includes('Region') && !k.includes('Branch') && !k.includes('Customer') && !k.includes('Order'));
        if (!idField) idField = Object.keys(r)[0]; // fallback
        const ref = master[r[idField]];
        if (ref) {
          Object.keys(ref).forEach(k => {
            if (r[k] === null || r[k] === undefined || r[k] === '') {
              r[k] = ref[k];
            }
          });
        }
      });
    }

    this.appliedSteps[tableName].push(stepKey);
    this.metrics = this.evaluateMetrics();
  }

  // ── Operation 3: Standardize Labels ──────────────────────────────────────

  standardizeLabels(tableName) {
    const stepKey = `Standardized ${tableName}`;
    if (this.appliedSteps[tableName] && this.appliedSteps[tableName].includes(stepKey)) return;

    const rows = this.tables[tableName];

    switch (tableName) {
      case 'regions':
        rows.forEach(r => {
          // Fix country casing
          if (r.CountryName) r.CountryName = toTitleCase(r.CountryName.toLowerCase());
          // Fix "Nigera" typo
          if (r.CountryName === 'Nigera') r.CountryName = 'Nigeria';
          // Fix city-as-manager
          if (r.RegionManager === 'Kigali') r.RegionManager = 'Claudine Uwera';
        });
        break;

      case 'branches':
        rows.forEach(r => {
          // Trim trailing/leading spaces from City
          if (r.City) r.City = r.City.trim();
          // Normalize date to ISO YYYY-MM-DD
          if (r.OpenDate) r.OpenDate = normalizeDate(r.OpenDate);
        });
        break;

      case 'employees':
        rows.forEach(r => {
          // Title Case names
          if (r.EmployeeName) r.EmployeeName = toTitleCase(r.EmployeeName);
          // Fix malformed email
          if (r.EmailAddress && !validEmailRe.test(r.EmailAddress)) {
            // Reconstruct from name
            const namePart = r.EmployeeName ? r.EmployeeName.toLowerCase().replace(/ /g, '.') : 'employee';
            r.EmailAddress = `${namePart}@zamanimarket.com`;
          }
        });
        break;

      case 'products':
        // Fix wrong category for PROD-1004
        rows.forEach(r => {
          if (r.ProductID === 'PROD-1004') r.Category = 'Consumer Electronics';
        });
        break;

      case 'customers':
        rows.forEach(r => {
          // Title Case names, trim double spaces
          if (r.CustomerName) {
            r.CustomerName = toTitleCase(r.CustomerName.trim().replace(/\s+/g, ' '));
          }
          // Normalize date
          if (r.AcquisitionDate) r.AcquisitionDate = normalizeDate(r.AcquisitionDate);
        });
        break;

      case 'orders':
        // Normalize dates for all rows
        rows.forEach(r => {
          if (r.OrderDate) r.OrderDate = normalizeDate(r.OrderDate);
          if (r.DeliveryDate) r.DeliveryDate = normalizeDate(r.DeliveryDate);
        });
        break;
    }

    if (tableName !== 'orders') {
      // Already mutated in place for others
    }

    this.appliedSteps[tableName].push(stepKey);
    this.metrics = this.evaluateMetrics();
  }

  // ── Operation 4: Add Calculated Field (Orders only) ─────────────────────

  addCalculatedField() {
    const stepKey = 'Added Revenue Column';
    if (this.appliedSteps['orders'].includes(stepKey)) return;

    this.tables.orders.forEach(r => {
      const prod = masterZamaniData.products[r.ProductID];
      if (prod && r.Quantity) {
        const retail = prod.StandardRetailPriceUSD;
        const discount = r.AppliedDiscountUSD || 0;
        r.TotalRevenueUSD = parseFloat(((retail * r.Quantity) - discount).toFixed(2));
      }
    });

    this.revenueAdded = true;
    this.appliedSteps['orders'].push(stepKey);
    this.metrics = this.evaluateMetrics();
  }

  // ── Export Cleaned JSON ───────────────────────────────────────────────────

  getCleanedJSON() {
    return JSON.stringify(this.tables, null, 2);
  }

  // ── Summary for Review ────────────────────────────────────────────────────

  getSummary() {
    const m = this.metrics;
    const topProduct = (() => {
      const txRows = this.tables.orders || [];
      const counts = {};
      txRows.forEach(r => { counts[r.ProductID] = (counts[r.ProductID] || 0) + (r.Quantity || 0); });
      const top = Object.entries(counts).sort((a,b) => b[1]-a[1])[0];
      if (!top) return 'N/A';
      const prod = masterZamaniData.products[top[0]];
      return prod ? prod.ProductName : top[0];
    })();

    const totalRevenue = (() => {
      const txRows = this.tables.orders || [];
      return txRows.reduce((s, r) => s + (r.TotalRevenueUSD || 0), 0);
    })();

    return {
      qualityScore: m.qualityScore,
      totalStepsApplied: m.totalStepsApplied,
      topProduct,
      totalRevenue: totalRevenue.toFixed(2),
      tableRowCounts: Object.fromEntries(
        Object.entries(this.tables).map(([k,v]) => [k, v.length])
      )
    };
  }
}

// ── Singleton instance used by app.js ─────────────────────────────────────────
export const zamaniWorkspace = new ZamaniCleaningWorkspace();
