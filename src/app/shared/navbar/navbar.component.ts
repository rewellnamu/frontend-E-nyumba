import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
  <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
    <nav class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a routerLink="/" class="flex items-center gap-2 font-extrabold text-xl text-emerald-700">
        <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">E</span>
        E-Nyumba
      </a>

      <button (click)="open = !open" class="sm:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div class="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
        <a routerLink="/listings" routerLinkActive="text-emerald-700" class="hover:text-emerald-700 transition">Browse Listings</a>

        @if (auth.isAuthenticated()) {
          <a [routerLink]="auth.homeRouteForRole()" routerLinkActive="text-emerald-700" class="hover:text-emerald-700 transition">Dashboard</a>
          <span class="text-slate-300">|</span>
          <span class="text-slate-500">Hi, {{ auth.user()?.firstName }}</span>
          <button (click)="auth.logout()" class="rounded-lg bg-slate-100 px-4 py-2 hover:bg-slate-200 transition">Log out</button>
        } @else {
          <a routerLink="/login" class="hover:text-emerald-700 transition">Log in</a>
          <a routerLink="/register" class="rounded-lg bg-emerald-600 text-white px-4 py-2 hover:bg-emerald-700 transition shadow-sm">Get Started</a>
        }
      </div>
    </nav>

    @if (open) {
      <div class="sm:hidden border-t border-slate-200 px-4 py-3 flex flex-col gap-3 text-sm font-medium text-slate-600">
        <a routerLink="/listings" (click)="open=false">Browse Listings</a>
        @if (auth.isAuthenticated()) {
          <a [routerLink]="auth.homeRouteForRole()" (click)="open=false">Dashboard</a>
          <button (click)="auth.logout(); open=false" class="text-left">Log out</button>
        } @else {
          <a routerLink="/login" (click)="open=false">Log in</a>
          <a routerLink="/register" (click)="open=false" class="text-emerald-700 font-semibold">Get Started</a>
        }
      </div>
    }
  </header>
  `,
})
export class NavbarComponent {
  open = false;
  constructor(public auth: AuthService) {}
}
