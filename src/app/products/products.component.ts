import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Dialogs } from '@nativescript/core'
import * as Toast from 'nativescript-toast'
import { Product, ProductService } from './product.service'

@Component({
  selector: 'Products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent implements OnInit {
  products: Product[] = []
  filteredProducts: Product[] = []
  searchText = ''
  isAnimating = false

  constructor(
    private productService: ProductService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts()
    this.filteredProducts = [...this.products]
  }

  searchProducts(): void {
    const text = this.searchText.toLowerCase().trim()

    if (!text) {
      this.filteredProducts = [...this.products]
      return
    }

    this.filteredProducts = this.products.filter((product) =>
      product.name.toLowerCase().includes(text),
    )
  }

  onProductTap(product: Product): void {
    this.routerExtensions.navigate(['/products/detail', product.id])
  }

  refreshList(args: any): void {
    const pullRefresh = args.object

    setTimeout(() => {
      const newProduct = this.productService.addRandomProduct()

      this.products = this.productService.getProducts()
      this.filteredProducts = [...this.products]

      pullRefresh.refreshing = false

      Toast.makeText(`Nuevo producto: ${newProduct.name}`).show()
    }, 800)
  }

  chooseCategory(product: Product): void {
    Dialogs.action({
      title: 'Categoría',
      message: `Selecciona una categoría para ${product.name}`,
      cancelButtonText: 'Cancelar',
      actions: ['Tecnología', 'Accesorios', 'Hogar'],
    }).then((result) => {
      if (result && result !== 'Cancelar') {
        product.category = result

        Toast.makeText(`Categoría actualizada: ${result}`).show()
      }
    })
  }

  onLongPress(product: Product): void {
    Toast.makeText(`Producto seleccionado: ${product.name}`).show()
  }

  animateButton(args: any): void {
    const button = args.object
    this.isAnimating = true

    button
      .animate({
        rotate: 360,
        duration: 500,
      })
      .then(() => {
        this.isAnimating = false
      })
  }
}
