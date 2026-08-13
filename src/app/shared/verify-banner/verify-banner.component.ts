import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-verify-banner',
  standalone: true,
  imports: [RouterLink],
  template: `
  @if (!auth.isVerified()) {
    <div class="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-gold-500/10 border border-gold-500/30 px-4 py-3.5">
      <p class="text-sm text-ink-700">
        <span class="font-semibold">Verify your phone number</span> to publish listings and send or receive payments.
      </p>
      <a routerLink="/verify-phone" class="whitespace-nowrap rounded-full bg-gold-500 text-ink-900 text-xs font-semibold px-4 py-2 hover:bg-gold-400 transition-colors">
        Verify now
      </a>
    </div>
  }
  `,
})
export class VerifyBannerComponent {
  constructor(public auth: AuthService) {}
}
