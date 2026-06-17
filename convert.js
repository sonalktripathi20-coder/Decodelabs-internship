const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'assets', 'data', 'orders.json');
console.log('Reading file from:', filePath);

const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/).filter(line => line.trim() !== '');

if (lines.length === 0) {
  console.error('File is empty.');
  process.exit(1);
}

// First line is headers
const headers = lines[0].split('\t').map(h => h.trim());
console.log('Headers found:', headers);

const orders = [];
for (let i = 1; i < lines.length; i++) {
  const values = lines[i].split('\t');
  if (values.length < headers.length) {
    console.warn(`Line ${i+1} has fewer columns than headers. Skipping.`);
    continue;
  }
  
  const order = {};
  headers.forEach((header, index) => {
    let val = values[index] ? values[index].trim() : '';
    
    // Convert to proper types if possible
    if (header === 'Quantity' || header === 'ItemsInCart') {
      const parsed = parseInt(val, 10);
      order[header] = isNaN(parsed) ? val : parsed;
    } else if (header === 'UnitPrice' || header === 'TotalPrice') {
      const parsed = parseFloat(val);
      order[header] = isNaN(parsed) ? val : parsed;
    } else {
      order[header] = val;
    }
  });
  orders.push(order);
}

console.log(`Successfully parsed ${orders.length} orders.`);

// Write back to assets/data/orders.json as pretty JSON
fs.writeFileSync(filePath, JSON.stringify(orders, null, 2), 'utf-8');
console.log('Successfully wrote JSON data to orders.json');
