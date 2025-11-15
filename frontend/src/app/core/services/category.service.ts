// import { Injectable, inject } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class CategoryService {
//   private http = inject(HttpClient);
//   private apiUrl = 'http://localhost:8080/api/categories';

//   getAll(): Observable<any[]> {
//     return this.http.get<any[]>(this.apiUrl);
//   }

//   create(data: { name: string }): Observable<any> {
//     return this.http.post(this.apiUrl, data);
//   }
  
//   // You would also add:
//   // updateCategory(id: string, data: any): Observable<any> { ... }
//   // deleteCategory(id: string): Observable<any> { ... }
// }

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/categories';

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  
  // --- EDIT/UPDATE METHOD ---
  update(id: string, data: { name: string }): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  // --- DELETE METHOD ---
  delete(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  
  // (Other methods like create, getById...)
  create(data: { name: string }): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}