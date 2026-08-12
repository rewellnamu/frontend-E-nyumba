import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Lease } from '../models';

@Injectable({ providedIn: 'root' })
export class LeaseService {
  private readonly api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMineOrManaged(): Observable<Lease[]> {
    return this.http.get<Lease[]>(`${this.api}/leases`);
  }

  getOne(id: string): Observable<Lease> {
    return this.http.get<Lease>(`${this.api}/leases/${id}`);
  }

  create(payload: {
    unitId: string; tenantEmail: string; tenantPhone?: string; tenantFirstName?: string;
    tenantLastName?: string; startDate: string; endDate?: string; rentAmount: number; dueDayOfMonth?: number;
  }): Observable<Lease> {
    return this.http.post<Lease>(`${this.api}/leases`, payload);
  }

  update(id: string, payload: { status?: string; endDate?: string }): Observable<Lease> {
    return this.http.patch<Lease>(`${this.api}/leases/${id}`, payload);
  }
}
