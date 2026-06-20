import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { rawZamaniData, masterZamaniData, tableSchemas } from './js/zamaniData.js';
import { zamaniWorkspace } from './js/cleaningService.js';

const scratchDir = path.resolve('./scratch');
const rawCsvsDir = path.resolve('./raw_csvs');
const cleanCsvsDir = path.resolve('./cleaned_csvs');

if (!fs.existsSync(scratchDir)) fs.mkdirSync(scratchDir);
if (!fs.existsSync(rawCsvsDir)) fs.mkdirSync(rawCsvsDir);
if (!fs.existsSync(cleanCsvsDir)) fs.mkdirSync(cleanCsvsDir);

function toCsv(data, schema) {
  if (!data || data.length === 0) return schema.join(',') + '\n';
  const lines = [schema.join(',')];
  for (const row of data) {
    const line = schema.map(col => {
      let val = row[col];
      if (val === null || val === undefined) return '';
      if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
        val = `"${val.replace(/"/g, '""')}"`;
      }
      return val;
    });
    lines.push(line.join(','));
  }
  return lines.join('\n');
}

// Generate Raw CSVs
console.log('Generating raw CSVs...');
for (const [table, rows] of Object.entries(rawZamaniData)) {
  const schema = tableSchemas[table];
  fs.writeFileSync(path.join(rawCsvsDir, `${table}.csv`), toCsv(rows, schema));
}

// Generate Cleaned CSVs (via the workspace)
console.log('Cleaning data and generating clean CSVs...');
zamaniWorkspace.reset();
const tablesList = ['regions', 'branches', 'employees', 'products', 'customers', 'orders'];
tablesList.forEach(t => {
  zamaniWorkspace.removeDuplicates(t);
  zamaniWorkspace.imputeNulls(t);
  zamaniWorkspace.standardizeLabels(t);
});
zamaniWorkspace.addCalculatedField();

for (const [table, rows] of Object.entries(zamaniWorkspace.tables)) {
  const schema = tableSchemas[table];
  fs.writeFileSync(path.join(cleanCsvsDir, `${table}.csv`), toCsv(rows, schema));
}

// Generate ZIPs
try {
  console.log('Creating ZIP archives...');
  execSync('zip -rj ../raw_q1_sales_dataset.zip .', { cwd: rawCsvsDir });
  execSync('zip -rj ../certified_q1_clean.zip .', { cwd: cleanCsvsDir });
  console.log('Successfully created raw_q1_sales_dataset.zip and certified_q1_clean.zip');
} catch (e) {
  console.error('Error creating ZIP files:', e.message);
}

// Also write a single JSON file for easy viewing
fs.writeFileSync('./certified_q1_clean.json', zamaniWorkspace.getCleanedJSON());

console.log('Done.');
