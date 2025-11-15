import { Component, inject } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-report-gen',
  standalone: true,
  imports: [],
  template: `
    <h2>Download Product Report</h2>
    <p>Click the button to download a CSV of all products.</p>
    <button (click)="downloadReport()">Download Report</button>
  `
})
export class ReportGenComponent {
  productService = inject(ProductService);

  downloadReport(): void {
    this.productService.downloadReport().subscribe(response => {
      // Get the filename from the Content-Disposition header
      const contentDisposition = response.headers.get('content-disposition');
      let filename = 'products.csv'; // Default
      if (contentDisposition) {
        const matches = /filename="([^"]*)"/.exec(contentDisposition);
        if (matches && matches[1]) {
          filename = matches[1];
        }
      }

      // Create a local URL for the blob
      const blob = response.body!;
      const url = window.URL.createObjectURL(blob);
      
      // Create a temporary link to trigger the download
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      
      // Clean up
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    });
  }
}