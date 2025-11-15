// import { Component, OnInit, inject } from '@angular/core';
// import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
// import { ActivatedRoute, Router, RouterLink } from '@angular/router';
// import { CommonModule } from '@angular/common';
// import { ProductService } from '../../../core/services/product.service';
// import { CategoryService } from '../../../core/services/category.service';
// import { Observable, switchMap, of } from 'rxjs';

// @Component({
//   selector: 'app-product-form',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, RouterLink],
//   templateUrl: './product-form.component.html',
//   styleUrl: './product-form.component.scss'
// })
// export class ProductFormComponent implements OnInit {
//   fb = inject(FormBuilder);
//   router = inject(Router);
//   route = inject(ActivatedRoute); // To read the URL
//   productService = inject(ProductService);
//   categoryService = inject(CategoryService);

//   editId: string | null = null; // Tracks if we are editing
//   categories$: Observable<any[]> | null = null;
//   selectedFile: File | null = null;
//   imagePreview: string | ArrayBuffer | null = null;
//   errorMessage: string | null = null;

//   productForm = this.fb.group({
//     name: ['', Validators.required],
//     price: [0, [Validators.required, Validators.min(0.01)]],
//     categoryId: ['', Validators.required],
//     image: [null]
//   });

//   ngOnInit(): void {
//     this.categories$ = this.categoryService.getAll();

//     // --- EDIT LOGIC: Check for ID in URL ---
//     this.route.paramMap.pipe(
//       switchMap(params => {
//         const id = params.get('id');
//         if (id) {
//           this.editId = id;
//           // If ID exists, fetch the product
//           return this.productService.getById(id);
//         }
//         // If no ID, we are in "create" mode
//         return of(null);
//       })
//     ).subscribe(product => {
//       if (product) {
//         // *Patch the form with existing product data*
//         this.productForm.patchValue({
//           name: product.name,
//           price: product.price,
//           categoryId: product.category.uniqueId,
//         });
//         if (product.image) {
//           this.imagePreview = 'http://localhost:8080' + product.image;
//         }
//       }
//     });
//   }
  
//   onFileSelected(event: Event): void { /* ... (same as before) ... */ }

//   // --- SUBMIT LOGIC (Handles both Create and Edit) ---
//   onSubmit(): void {
//     if (this.productForm.invalid) return;
//     this.errorMessage = null;

//     const formData = new FormData();
//     formData.append('name', this.productForm.value.name!);
//     formData.append('price', this.productForm.value.price!.toString());
//     formData.append('categoryId', this.productForm.value.categoryId!);
    
//     if (this.selectedFile) {
//       formData.append('image', this.selectedFile, this.selectedFile.name);
//     }

//     let save$: Observable<any>;
//     if (this.editId) {
//       // *UPDATE (EDIT) path*
//       save$ = this.productService.update(this.editId, formData);
//     } else {
//       // *CREATE path*
//       save$ = this.productService.create(formData);
//     }

//     save$.subscribe({
//       next: () => this.router.navigate(['/products']),
//       error: (err) => this.errorMessage = err.error.message || 'Failed to save product.'
//     });
//   }
// }

import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Must import
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/category.service';
import { Observable, switchMap, of } from 'rxjs';

@Component({
  selector: 'app-product-form',
  standalone: true,
  // Make sure all modules are imported
  imports: [CommonModule, ReactiveFormsModule, RouterLink], 
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnInit {
  // --- 1. SETUP ---
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute); // To read the URL for the ID
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  // --- 2. COMPONENT STATE ---
  public editId: string | null = null; // null = Create Mode, string = Edit Mode
  public categories$: Observable<any[]> | null = null;
  public selectedFile: File | null = null;
  public imagePreview: string | ArrayBuffer | null = null;
  public errorMessage: string | null = null;

  // --- 3. THE FORM ---
  public productForm = this.fb.group({
    name: ['', Validators.required],
    price: [0.01, [Validators.required, Validators.min(0.01)]],
    categoryId: ['', Validators.required],
    image: [null] // For the file input
  });

  ngOnInit(): void {
    // 1. Load categories for the dropdown
    this.categories$ = this.categoryService.getAll();

    // 2. Check for an 'id' in the URL to determine Create vs. Edit
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          // --- EDIT MODE ---
          this.editId = id;
          return this.productService.getById(id); // Fetch the product
        }
        // --- CREATE MODE ---
        return of(null); // 'of(null)' means no product to fetch
      })
    ).subscribe(product => {
      if (product) {
        // We are editing, so patch the form with the product's data
        this.productForm.patchValue({
          name: product.name,
          price: product.price,
          categoryId: product.category.uniqueId,
        });
        // Show the existing image
        if (product.image) {
          this.imagePreview = 'http://localhost:8080' + product.image;
        }
      }
    });
  }

  // --- 4. IMAGE FILE HANDLER ---
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      this.productForm.patchValue({ image: this.selectedFile as any });
      
      // Generate a local preview
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result;
      reader.readAsDataURL(this.selectedFile);
    }
  }

  // --- 5. SAVE BUTTON CLICK ---
  onSubmit(): void {
    if (this.productForm.invalid) {
      this.errorMessage = "Please fill out all required fields.";
      return;
    }
    this.errorMessage = null;

    // Use FormData to send data + image
    const formData = new FormData();
    formData.append('name', this.productForm.value.name!);
    formData.append('price', this.productForm.value.price!.toString());
    formData.append('categoryId', this.productForm.value.categoryId!);
    
    if (this.selectedFile) {
      formData.append('image', this.selectedFile, this.selectedFile.name);
    }

    let save$: Observable<any>;
    if (this.editId) {
      // --- UPDATE (EDIT) ---
      // User is editing, call the update API
      save$ = this.productService.update(this.editId, formData);
    } else {
      // --- CREATE ---
      // User is creating, call the create API
      save$ = this.productService.create(formData);
    }

    // Subscribe to the save operation
    save$.subscribe({
      next: () => {
        alert(`Product ${this.editId ? 'updated' : 'created'} successfully!`);
        this.router.navigate(['/products']); // Go back to the list
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'Failed to save product.';
      }
    });
  }
}