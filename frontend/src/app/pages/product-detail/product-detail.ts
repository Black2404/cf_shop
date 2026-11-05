import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { productsDetail } from '../../services/productsDetail.service';
import { productDetailResponse } from '../../models/cf_shop.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetail implements OnInit {
  private pService = inject(productsDetail);
  private route = inject(ActivatedRoute); 
  private cdr = inject(ChangeDetectorRef);

  product: productDetailResponse | null = null; 

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProductDetail(id);
    }
  }

  loadProductDetail(id: string): void {
    this.pService.getProductId(id).subscribe({
      next: (response: productDetailResponse) => {
        console.log('Chi tiết món ăn:', response);
        this.product = response;
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Lỗi khi tải chi tiết món:', error);
      }
    });
  }
}