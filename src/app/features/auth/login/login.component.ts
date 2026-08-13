import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
  <div class="min-h-[calc(100vh-4.5rem)] flex items-center justify-center px-4 py-16">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <span class="stamp !rotate-0 !py-1.5 !px-2.5 h-10 w-10 !rounded-full text-murram-500 border-2 inline-flex">E</span>
        <h1 class="mt-5 font-display text-3xl text-ink-900">Welcome back</h1>
        <p class="text-mabati-500 text-sm mt-1.5">Log in to manage your account.</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-mabati-200 p-8">
        @if (error) {
          <div class="mb-5 rounded-lg bg-murram-50 text-murram-600 text-sm px-4 py-2.5 border border-murram-100">{{ error }}</div>
        }

        <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-4">
          <div>
            <label class="text-sm font-medium text-ink-700">Email</label>
            <input formControlName="email" type="email" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
          </div>
          <div>
            <label class="text-sm font-medium text-ink-700">Password</label>
            <input formControlName="password" type="password" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
          </div>
          <button type="submit" [disabled]="form.invalid || loading"
            class="w-full rounded-full bg-ink-900 text-mist-50 font-semibold py-2.5 hover:bg-murram-600 transition-colors disabled:opacity-50">
            {{ loading ? 'Signing in...' : 'Sign in' }}
          </button>
        </form>
      </div>

      <p class="mt-6 text-center text-sm text-mabati-500">
        Don't have an account? <a routerLink="/register" class="text-murram-600 font-semibold hover:underline">Sign up</a>
      </p>
    </div>
  </div>
  `,
})
export class LoginComponent {
  loading = false;
  error = '';
  form: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const { email, password } = this.form.getRawValue();
    this.auth.login(email!, password!).subscribe({
      next: () => this.router.navigate([this.auth.homeRouteForRole()]),
      error: (err) => { this.error = err.error?.message ?? 'Invalid email or password.'; this.loading = false; },
    });
  }
}
