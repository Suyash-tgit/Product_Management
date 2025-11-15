import { Component, inject } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // *FIX 1: Import RouterLink*

@Component({
  selector: 'app-bulk-upload',
  standalone: true,
  imports: [CommonModule, RouterLink], // *FIX 2: Add RouterLink here*
  templateUrl: './bulk-upload.component.html', // *FIX 3: We will update the HTML*
  styleUrl: './bulk-upload.component.scss'
})
export class BulkUploadComponent {
  productService = inject(ProductService);
  selectedFile: File | null = null;
  message: string | null = null;
  isSuccess: boolean = false;
  isLoading: boolean = false; // *FIX 4: Add loading state*

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      // Reset messages on new file select
      this.message = null; 
      this.isSuccess = false;
    }
  }

  onUpload(): void {
    if (!this.selectedFile) return;

    this.isLoading = true; // *FIX 5: Set loading to true*
    this.message = null;
    this.isSuccess = false;

    const formData = new FormData();
    formData.append('file', this.selectedFile, this.selectedFile.name);

    this.productService.bulkUpload(formData).subscribe({
      next: (response) => {
        // This is the 202 Accepted response
        this.message = response.message + " New products will appear in the list shortly.";
        this.isSuccess = true;
        this.isLoading = false; // *FIX 6: Stop loading*
        this.selectedFile = null; // Clear the file input
      },
      error: (err) => {
        this.message = err.error.message || 'Upload failed.';
        this.isSuccess = false;
        this.isLoading = false; // *FIX 7: Stop loading on error*
      }
    });
  }
}