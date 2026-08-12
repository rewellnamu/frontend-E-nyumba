import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Unit } from '../models';

@Injectable({ providedIn: 'root' })
export class UnitService {
  private readonly api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getForProperty(propertyId: string): Observable<Unit[]> {
    return this.http.get<Unit[]>(`${this.api}/properties/${propertyId}/units`);
  }

  create(propertyId: string, payload: Partial<Unit>): Observable<Unit> {
    return this.http.post<Unit>(`${this.api}/properties/${propertyId}/units`, payload);
  }

  update(id: string, payload: Partial<Unit>): Observable<Unit> {
    return this.http.patch<Unit>(`${this.api}/units/${id}`, payload);
  }

  remove(id: string): Observable<{ success: boolean }> {
    return this.http.delete<{ success: boolean }>(`${this.api}/units/${id}`);
  }
}
