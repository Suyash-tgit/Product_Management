import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'; 
import { FormsModule } from '@angular/forms'; // *NEEDED FOR SEARCH*
import { RouterLink } from '@angular/router';
import { HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service'; 

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,         // <-- 1. IMPORT: You have this, it's needed for [(ngModel)]
    ReactiveFormsModule, 
    RouterLink
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService); 
  private fb = inject(FormBuilder);

  // ... (other list properties) ...
  
  // --- 2. THE SEARCH PROPERTY ---
  // This variable is correctly tied to your input field.
  public search = '';

  // ... (form logic) ...
  // --- FORM LOGIC ---
  public currentEditId: string | null = null;
  public categories$: Observable<any[]> | null = null;
  public selectedFile: File | null = null;
  public imagePreview: string | ArrayBuffer | null = null;
  public errorMessage: string | null = null;
  public productForm = this.fb.group({
    name: ['', Validators.required],
    price: [0.01, [Validators.required, Validators.min(0.01)]],
    categoryId: ['', Validators.required],
    image: [null]
  });
  public products: any[] = [];
  public totalItems = 0;
  public totalPages = 0;
  public currentPage = 1;
  public pageSize = 10;
  public sort = 'price';
  public order = 'ASC';

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    let params = new HttpParams()
      .set('page', this.currentPage.toString())
      .set('size', this.pageSize.toString())
      .set('sort', this.sort)
      .set('order', this.order);
      
    // --- 3. THE SEARCH LOGIC ---
    // This correctly adds the search term to the API request.
    if (this.search) {
      params = params.set('search', this.search);
    }

    this.productService.getProducts(params).subscribe(response => {
      this.products = response.products;
      this.totalItems = response.totalItems;
      this.totalPages = response.totalPages;
      this.currentPage = response.currentPage;
    });
  }
  
  loadCategories(): void {
    this.categories$ = this.categoryService.getAll();
  }

  // ... (form functions: onFileSelected, onSubmit) ...
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      this.productForm.patchValue({ image: this.selectedFile as any });
      
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result;
      reader.readAsDataURL(this.selectedFile);
    }
  }
  onSubmit(): void {
    if (this.productForm.invalid) {
      this.errorMessage = "Please fill out all required fields.";
      return;
    }
    this.errorMessage = null;
    const formData = new FormData();
    formData.append('name', this.productForm.value.name!);
    formData.append('price', this.productForm.value.price!.toString());
    formData.append('categoryId', this.productForm.value.categoryId!);
    if (this.selectedFile) {
      formData.append('image', this.selectedFile, this.selectedFile.name);
    }
    let save$: Observable<any>;
    if (this.currentEditId) {
      save$ = this.productService.update(this.currentEditId, formData);
    } else {
      save$ = this.productService.create(formData);
    }
    save$.subscribe({
      next: () => {
        this.resetFormAndReload();
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Failed to save product.';
      }
    });
  }

  // ... (list actions: onEdit, onDelete, resetFormAndReload) ...
  onEdit(product: any): void {
    window.scrollTo(0, 0); 
    this.currentEditId = product.uniqueId;
    this.errorMessage = null;
    this.productForm.patchValue({
      name: product.name,
      price: product.price,
      categoryId: product.category.uniqueId,
    });
    if (product.image) {
      this.imagePreview = 'http://localhost:8080' + product.image;
    }
  }
  onDelete(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.delete(id).subscribe({
        next: () => {
          this.loadProducts(); 
        },
        error: (err) => {
          this.errorMessage = err.error.message;
        }
      });
    }
  }
  resetFormAndReload(): void {
    this.productForm.reset();
    this.currentEditId = null;
    this.selectedFile = null;
    this.imagePreview = null;
    this.errorMessage = null;
    this.productForm.patchValue({price: 0.01}); 
    this.loadProducts();
  }

  // --- 4. THE SEARCH EVENT HANDLER ---
  // This function is correctly called by your UI.
  onSearch(): void {
    this.currentPage = 1; 
    this.loadProducts();
  }

  // ... (other pagination functions) ...
  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    const [sort, order] = value.split(',');
    this.sort = sort;
    this.order = order;
    this.currentPage = 1;
    this.loadProducts();
  }
onPageChange(page: number): void
  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadProducts();
    }
  }
  getPageNumbers(): number[] {
    return Array(this.totalPages).fill(0).map((x, i) => i + 1);
  }
}