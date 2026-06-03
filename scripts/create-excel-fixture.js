const XLSX = require('xlsx');
const path = require('path');

const out = path.join(__dirname, '../cypress/fixtures/searchKeywords.xlsx');
const sheet = XLSX.utils.aoa_to_sheet([
  ['keyword'],
  ['candle'],
  ['soap'],
  ['perfume'],
]);
const book = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(book, sheet, 'Keywords');
XLSX.writeFile(book, out);
console.log('Created', out);
