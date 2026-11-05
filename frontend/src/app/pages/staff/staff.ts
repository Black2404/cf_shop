import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-staff',
  styleUrl: './staff.css',
  templateUrl: './staff.html',
})
export class Staff {
  private router = inject(Router);

  // Take Away: Vào thẳng thực đơn
  onsubmit1(): void {
    this.router.navigate(['/product'], {
      state: { orderType: 'Take Away', selectedTable: null }
    });
  }

  // Dine In: Sang trang sơ đồ chọn bàn
  onsubmit2(): void {
    this.router.navigate(['/tables']);
  }
}