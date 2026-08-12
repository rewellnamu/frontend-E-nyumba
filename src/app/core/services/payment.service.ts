import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Payment } from '../models';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private readonly api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMineOrManaged(): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.api}/payments`);
  }

  initiateMpesa(payload: { leaseId?: string; amount: number; phoneNumber: string; type?: string }): Observable<any> {
    return this.http.post(`${this.api}/payments/mpesa/initiate`, payload);
  }

  checkMpesaStatus(paymentId: string): Observable<Payment> {
    return this.http.get<Payment>(`${this.api}/payments/mpesa/${paymentId}/status`);
  }

  initiatePaystack(payload: { leaseId?: string; amount: number; email: string; type?: string }): Observable<any> {
    return this.http.post(`${this.api}/payments/paystack/initiate`, payload);
  }
}
