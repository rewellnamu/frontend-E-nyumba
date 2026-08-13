import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { VerifyBannerComponent } from '../shared/verify-banner/verify-banner.component';

@Component({
  selector: 'app-landlord-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, VerifyBannerComponent],
  template: `
  <div class="min-h-screen flex bg-mist-50">
    <aside class="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-mabati-200 bg-white">
      <a routerLink="/" class="h-18 py-3 flex items-center gap-2.5 px-6 border-b border-mabati-200">
        <span class="stamp !rotate-0 !py-1.5 !px-2.5 h-8 w-8 !rounded-full text-murram-500 border-2 shrink-0">E</span>
        <span class="font-display font-semibold text-lg text-ink-900">E-Nyumba</span>
      </a>
      <nav class="flex-1 px-3 py-6 space-y-1 text-sm font-medium text-ink-500">
        <a routerLink="/landlord" routerLinkActive="bg-murram-50 text-murram-600" [routerLinkActiveOptions]="{exact:true}" class="flex items-center gap-3 rounded-lg px-3.5 py-2.5 hover:bg-mabati-50 transition-colors">
          <span class="font-mono text-xs">01</span> Overview
        </a>
        <a routerLink="/landlord/properties" routerLinkActive="bg-murram-50 text-murram-600" class="flex items-center gap-3 rounded-lg px-3.5 py-2.5 hover:bg-mabati-50 transition-colors">
          <span class="font-mono text-xs">02</span> Properties
        </a>
        <a routerLink="/landlord/leases" routerLinkActive="bg-murram-50 text-murram-600" class="flex items-center gap-3 rounded-lg px-3.5 py-2.5 hover:bg-mabati-50 transition-colors">
          <span class="font-mono text-xs">03</span> Leases
        </a>
        <a routerLink="/landlord/payments" routerLinkActive="bg-murram-50 text-murram-600" class="flex items-center gap-3 rounded-lg px-3.5 py-2.5 hover:bg-mabati-50 transition-colors">
          <span class="font-mono text-xs">04</span> Payments
        </a>
      </nav>
      <div class="p-5 border-t border-mabati-200">
        <p class="text-sm font-semibold text-ink-900">{{ auth.user()?.firstName }} {{ auth.user()?.lastName }}</p>
        <p class="text-xs text-mabati-400 truncate">{{ auth.user()?.email }}</p>
        <button (click)="auth.logout()" class="mt-3 w-full text-left text-sm font-medium text-murram-600 hover:underline">Log out</button>
      </div>
    </aside>

    <div class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-mabati-200 flex justify-around py-2">
      <a routerLink="/landlord" routerLinkActive="text-murram-600" [routerLinkActiveOptions]="{exact:true}" class="flex flex-col items-center text-[11px] font-medium text-mabati-500 px-2 py-1">Overview</a>
      <a routerLink="/landlord/properties" routerLinkActive="text-murram-600" class="flex flex-col items-center text-[11px] font-medium text-mabati-500 px-2 py-1">Properties</a>
      <a routerLink="/landlord/leases" routerLinkActive="text-murram-600" class="flex flex-col items-center text-[11px] font-medium text-mabati-500 px-2 py-1">Leases</a>
      <a routerLink="/landlord/payments" routerLinkActive="text-murram-600" class="flex flex-col items-center text-[11px] font-medium text-mabati-500 px-2 py-1">Payments</a>
    </div>

    <div class="flex-1 min-w-0">
      <header class="lg:hidden h-16 flex items-center justify-between px-4 bg-white border-b border-mabati-200">
        <span class="font-display font-semibold text-murram-600">E-Nyumba</span>
        <button (click)="auth.logout()" class="text-sm font-semibold text-murram-600">Log out</button>
      </header>
      <main class="p-4 sm:p-8 pb-20 lg:pb-8"><app-verify-banner /><router-outlet /></main>
    </div>
  </div>
  `,
})
export class LandlordLayoutComponent {
  constructor(public auth: AuthService) {}
}
