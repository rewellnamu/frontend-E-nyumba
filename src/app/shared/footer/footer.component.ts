import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
  <footer class="border-t border-mabati-200 bg-tea-500 text-mist-50 mt-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 sm:grid-cols-3">
      <div>
        <div class="flex items-center gap-2.5">
          <span class="stamp !rotate-0 !py-1.5 !px-2.5 h-8 w-8 !rounded-full border-2 border-mist-100 text-mist-100">E</span>
          <span class="font-display font-semibold text-lg">E-Nyumba</span>
        </div>
        <p class="mt-4 text-sm text-tea-100 leading-relaxed max-w-xs">Find and manage rental homes across Embu and the Mt. Kenya region — built for landlords and tenants alike.</p>
      </div>
      <div>
        <h4 class="font-mono text-xs tracking-widest uppercase text-tea-200">Explore</h4>
        <ul class="mt-4 space-y-2.5 text-sm text-tea-50">
          <li><a routerLink="/listings" class="hover:text-gold-400 transition-colors">Browse listings</a></li>
          <li><a routerLink="/register" class="hover:text-gold-400 transition-colors">List your property</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-mono text-xs tracking-widest uppercase text-tea-200">Company</h4>
        <p class="mt-4 text-sm text-tea-100">&copy; {{ year }} E-Nyumba.<br />All rights reserved.</p>
      </div>
    </div>
  </footer>
  `,
})
export class FooterComponent {
  year = new Date().getFullYear();
}
