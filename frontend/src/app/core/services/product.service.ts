import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api';

  getProducts(params: HttpParams): Observable<any> {
    return this.http.get(`${this.apiUrl}/products`, { params });
  }

  // --- GET ONE (for Edit form) ---
  getById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/${id}`);
  }
  
  create(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/products`, formData);
  }

  // --- EDIT/UPDATE METHOD ---
  update(id: string, formData: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl}/products/${id}`, formData);
  }

  // --- DELETE METHOD ---
  delete(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/products/${id}`);
  }
  
  // (Other admin methods...)
  bulkUpload(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/upload/products`, formData);
  }

  /**
   * Downloads the report.
   * We need the full response to get headers and the file blob.
   */
  downloadReport(): Observable<HttpResponse<Blob>> {
    return this.http.get(`${this.apiUrl}/reports/products`, {
      observe: 'response', // <-- Get the full HttpResponse
      responseType: 'blob'  // <-- Get the data as a Blob
    });
  }
}