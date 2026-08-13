import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
  <header class="sticky top-0 z-50 bg-mist-50/90 backdrop-blur border-b border-mabati-200">
    <nav class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between">
      <a routerLink="/" class="flex items-center gap-2.5 group">
        <span class="stamp !rotate-0 !py-1.5 !px-2.5 h-9 w-9 !rounded-full text-tea-500 border-2 group-hover:rotate-[-6deg] transition-transform duration-300 shrink-0">E</span>
        <span class="font-display font-semibold text-xl text-ink-900 tracking-tight">E-Nyumba</span>
      </a>

      <button (click)="open = !open" class="sm:hidden p-2 rounded-md text-ink-700 hover:bg-mabati-100">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div class="hidden sm:flex items-center gap-7 text-sm font-medium text-ink-700">
        <a routerLink="/listings" routerLinkActive="text-murram-600" class="hover:text-murram-600 transition-colors">Browse Listings</a>

        @if (auth.isAuthenticated()) {
          <a [routerLink]="auth.homeRouteForRole()" routerLinkActive="text-murram-600" class="hover:text-murram-600 transition-colors">Dashboard</a>
          <span class="text-mabati-300">·</span>
          <span class="text-mabati-500">{{ auth.user()?.firstName }}</span>
          <button (click)="auth.logout()" class="rounded-full border border-mabati-300 px-4 py-1.5 hover:border-murram-400 hover:text-murram-600 transition-colors">Log out</button>
        } @else {
          <a routerLink="/login" class="hover:text-murram-600 transition-colors">Log in</a>
          <a routerLink="/register" class="rounded-full bg-murram-500 text-mist-50 px-5 py-2 font-semibold hover:bg-murram-600 transition-colors shadow-sm shadow-murram-500/20">Get Started</a>
        }
      </div>
    </nav>

    @if (open) {
      <div class="sm:hidden border-t border-mabati-200 px-4 py-4 flex flex-col gap-4 text-sm font-medium text-ink-700 bg-mist-50">
        <a routerLink="/listings" (click)="open=false">Browse Listings</a>
        @if (auth.isAuthenticated()) {
          <a [routerLink]="auth.homeRouteForRole()" (click)="open=false">Dashboard</a>
          <button (click)="auth.logout(); open=false" class="text-left text-murram-600 font-semibold">Log out</button>
        } @else {
          <a routerLink="/login" (click)="open=false">Log in</a>
          <a routerLink="/register" (click)="open=false" class="text-murram-600 font-semibold">Get Started</a>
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
