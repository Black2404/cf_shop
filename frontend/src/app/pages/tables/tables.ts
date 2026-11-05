import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

export interface TableItem {
  id: number;
  name: string;
  status: 'available' | 'occupied';
}

@Component({
  selector: 'app-tables',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tables.html',
  styleUrls: ['./tables.css']
})
export class TablesPage {
  private router = inject(Router);


  tablesList: TableItem[] = [
    { id: 1, name: 'Bàn 01', status: 'available' },
    { id: 2, name: 'Bàn 02', status: 'available' },
    { id: 3, name: 'Bàn 03', status: 'occupied' },
    { id: 4, name: 'Bàn 04', status: 'available' },
    { id: 5, name: 'Bàn 05', status: 'available' },
    { id: 6, name: 'Bàn 06', status: 'occupied' },
    { id: 7, name: 'Bàn 07', status: 'available' },
    { id: 8, name: 'Bàn 08', status: 'available' }
  ];

  selectTable(table: TableItem): void {
    if (table.status === 'occupied') {
      alert(`${table.name} đang có khách! Vui lòng chọn bàn trống khác.`);
      return;
    }
    // Chuyển sang màn hình chọn món kèm theo thông tin Bàn & Hình thức
    this.router.navigate(['/product'], {
      state: { 
        selectedTable: table,
        orderType: 'Dine In'
      }
    });
  }

  backToStaff(): void {
    this.router.navigate(['/staff']);
  }
}