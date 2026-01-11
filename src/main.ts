import './style.css'
import rawInventory from './inventory.json';

const inventory: Record<string, number> = rawInventory as Record<string, number>;

const tableBody = document.getElementById('inventoryTableBody') as HTMLTableSectionElement;

const rows: Map<string, HTMLTableRowElement> = new Map();

for (const [toyNumber, count] of Object.entries(inventory)) {
  const row = document.createElement('tr');

  const toyNumberCell = document.createElement('td');
  toyNumberCell.textContent = toyNumber;
  row.appendChild(toyNumberCell);

  const countCell = document.createElement('td');
  countCell.textContent = count.toString();
  row.appendChild(countCell);

  tableBody.appendChild(row);

  rows.set(toyNumber, row);
}

const input = document.getElementById('toyNumberInput') as HTMLInputElement;

input.addEventListener('input', () => {
  const filter = input.value.toUpperCase();
  for (const [toyNumber, row] of rows) {
    if (toyNumber.toUpperCase().includes(filter)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  }
});


