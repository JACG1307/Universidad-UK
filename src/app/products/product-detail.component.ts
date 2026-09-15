import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { Product, ProductService } from './product.service'

@Component({
  selector: 'ProductDetail',
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent implements OnInit {
  product?: Product

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id'])
    this.product = this.productService.getProduct(id)
  }

  goBack(): void {
    this.routerExtensions.back()
  }
}
