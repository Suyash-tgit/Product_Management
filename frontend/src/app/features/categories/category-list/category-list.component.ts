import { Component, OnInit, inject } from '@angular/core';
import { CategoryService } from '../../../core/services/category.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss'
})
export class CategoryListComponent implements OnInit {
  categoryService = inject(CategoryService);
  fb = inject(FormBuilder);

  categories: any[] = [];
  errorMessage: string | null = null;
  currentEditId: string | null = null; // Tracks if we are editing
  
  categoryForm = this.fb.group({
    name: ['', Validators.required]
  });

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe(data => {
      this.categories = data;
    });
  }

  // --- EDIT & CREATE LOGIC ---
  onSubmit(): void {
    if (this.categoryForm.invalid) return;
    const categoryData = { name: this.categoryForm.value.name! };
    this.errorMessage = null;

    if (this.currentEditId) {
      // *UPDATE (EDIT) path*
      this.categoryService.update(this.currentEditId, categoryData).subscribe({
        next: () => this.resetFormAndReload(),
        error: (err) => this.errorMessage = err.error.message
      });
    } else {
      // *CREATE path*
      this.categoryService.create(categoryData).subscribe({
        next: () => this.resetFormAndReload(),
        error: (err) => this.errorMessage = err.error.message
      });
    }
  }

  // --- EDIT: Populates the form ---
  onEdit(category: any): void {
    this.currentEditId = category.uniqueId;
    this.categoryForm.patchValue({ name: category.name });
  }

  // --- DELETE LOGIC ---
  onDelete(id: string): void {
    if (confirm('Are you sure? This cannot be undone.')) {
      this.errorMessage = null;
      this.categoryService.delete(id).subscribe({
        next: () => this.loadCategories(),
        error: (err) => this.errorMessage = err.error.message
      });
    }
  }

  // --- Helper function ---
  resetFormAndReload(): void {
    this.categoryForm.reset();
    this.currentEditId = null;
    this.loadCategories();
  }
}