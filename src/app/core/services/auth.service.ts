import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, Role, User } from '../models';

const TOKEN_KEY = 'enyumba_token';
const USER_KEY = 'enyumba_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = environment.apiUrl;

  private _user = signal<User | null>(this.loadUser());
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => !!this._user());
  readonly role = computed<Role | null>(() => this._user()?.role ?? null);
  readonly isVerified = computed(() => !!this._user()?.isVerified);

  constructor(private http: HttpClient, private router: Router) {}

  private loadUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  private persist(res: AuthResponse) {
    localStorage.setItem(TOKEN_KEY, res.accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(res.user));
    this._user.set(res.user);
  }

  register(payload: {
    firstName: string; lastName: string; email: string; phone: string; password: string; role: 'LANDLORD' | 'TENANT';
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/auth/register`, payload).pipe(tap((res) => this.persist(res)));
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/auth/login`, { email, password }).pipe(tap((res) => this.persist(res)));
  }

  fetchMe(): Observable<User> {
    return this.http.get<User>(`${this.api}/auth/me`).pipe(
      tap((user) => {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        this._user.set(user);
      }),
    );
  }

  resendOtp(): Observable<{ sentTo: string }> {
    return this.http.post<{ sentTo: string }>(`${this.api}/auth/otp/resend`, {});
  }

  verifyOtp(code: string): Observable<{ verified: boolean }> {
    return this.http.post<{ verified: boolean }>(`${this.api}/auth/otp/verify`, { code }).pipe(
      tap(() => {
        const current = this._user();
        if (current) {
          const updated = { ...current, isVerified: true };
          localStorage.setItem(USER_KEY, JSON.stringify(updated));
          this._user.set(updated);
        }
      }),
    );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this._user.set(null);
    this.router.navigate(['/login']);
  }

  homeRouteForRole(): string {
    switch (this._user()?.role) {
      case 'LANDLORD': return '/landlord';
      case 'ADMIN': return '/landlord';
      case 'TENANT': return '/tenant';
      default: return '/';
    }
  }
}
