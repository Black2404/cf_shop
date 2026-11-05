import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cart } from '../../models/cf_shop.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartPage implements OnInit {
  private router = inject(Router);

  cartList: Cart[] = [];
  
  // Trạng thái hiển thị Popup Hóa đơn
  showInvoiceModal: boolean = false;
  invoiceData: {
    orderId: string;
    createdAt: Date;
    items: Cart[];
    total: number;
  } | null = null;

  ngOnInit(): void {
    const stateData = history.state?.cartData;
    if (stateData && Array.isArray(stateData)) {
      this.cartList = stateData;
    }
  }

  increaseQuantity(id: string): void {
    const item = this.cartList.find(c => c.id === id);
    if (item) {
      item.quantity += 1;
    }
  }

  decreaseQuantity(id: string): void {
    const item = this.cartList.find(c => c.id === id);
    if (item) {
      item.quantity -= 1;
      if (item.quantity <= 0) {
        this.deleteItem(id);
      }
    }
  }

  deleteItem(id: string): void {
    this.cartList = this.cartList.filter(c => c.id !== id);
  }

  get totalPrice(): number {
    return this.cartList.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  backToProducts(): void {
    this.router.navigate(['/product']);
  }

  // 1. Xử lý nút Thanh toán
 checkout(): void {
  if (this.cartList.length === 0) return;

  // Lấy danh sách ID của các sản phẩm có trong giỏ hàng
  // Nếu có 1 món: '3' | Nếu có nhiều món: '1-2-5' (nối nhau bằng dấu gạch ngang)
  const productIds = this.cartList.map(item => item.id).join('-');

  this.invoiceData = {
    orderId: productIds, // Gán trực tiếp ID sản phẩm vào Mã HĐ
    createdAt: new Date(),
    items: [...this.cartList],
    total: this.totalPrice
  };

  this.showInvoiceModal = true;
}


  // 2. Hoàn tất đơn hàng & Reset giỏ hàng
  finishOrder(): void {
    this.cartList = []; 
    this.showInvoiceModal = false;
    this.router.navigate(['/product']); 
  }
}