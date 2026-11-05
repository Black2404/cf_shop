import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { productService } from '../../services/products.service';
import { product, Cart } from '../../models/cf_shop.model'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products implements OnInit {
  private pService = inject(productService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);

  productsList: product[] = [];
  cartList: Cart[] = []; 
  
  orderType: string = 'Take Away';
  selectedTable: any = null;

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(): void {
    this.pService.product().subscribe({
      next: (response: product[]) => {
        console.log('Tải dữ liệu thành công:', response);
        this.productsList = response;
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Lỗi khi tải dữ liệu:', error);
      }
    });
  }

  viewDetail(productId: string) {
    this.router.navigate(['/product-detail', productId]);
  }

  // 2. Hai hàm dưới đây đã được đưa vào TRONG class
  onsubmit2(item: product): void {
    const existingItem = this.cartList.find(c => c.id === item.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cartList.push({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1
      });
    }
    console.log('Giỏ hàng hiện tại:', this.cartList);
  }

  goToCart(): void {
    this.router.navigate(['/cart'], { state: { cartData: this.cartList } });
  }
}