import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PaginatedProperties, Property } from '../models';

export interface PropertyQuery {
  town?: string; county?: string; propertyType?: string;
  minPrice?: number; maxPrice?: number; bedrooms?: number; search?: string;
  page?: number; limit?: number;
}

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private readonly api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Public marketplace
  searchPublic(query: PropertyQuery = {}): Observable<PaginatedProperties> {
    let params = new HttpParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params = params.set(k, String(v));
    });
    return this.http.get<PaginatedProperties>(`${this.api}/properties/public`, { params });
  }

  getPublicOne(id: string): Observable<Property> {
    return this.http.get<Property>(`${this.api}/properties/public/${id}`);
  }

  // Landlord/Admin management
  getMine(): Observable<Property[]> {
    return this.http.get<Property[]>(`${this.api}/properties`);
  }

  getOne(id: string): Observable<Property> {
    return this.http.get<Property>(`${this.api}/properties/${id}`);
  }

  create(payload: Partial<Property>): Observable<Property> {
    return this.http.post<Property>(`${this.api}/properties`, payload);
  }

  update(id: string, payload: Partial<Property>): Observable<Property> {
    return this.http.patch<Property>(`${this.api}/properties/${id}`, payload);
  }

  togglePublish(id: string): Observable<Property> {
    return this.http.patch<Property>(`${this.api}/properties/${id}/publish`, {});
  }

  remove(id: string): Observable<{ success: boolean }> {
    return this.http.delete<{ success: boolean }>(`${this.api}/properties/${id}`);
  }
}
