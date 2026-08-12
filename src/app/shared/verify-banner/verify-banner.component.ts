import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-verify-banner',
  standalone: true,
  imports: [RouterLink],
  template: `
  @if (!auth.isVerified()) {
    <div class="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3">
      <p class="text-sm text-amber-800">
        <span class="font-semibold">Verify your phone number</span> to publish listings and send or receive payments.
      </p>
      <a routerLink="/verify-phone" class="whitespace-nowrap rounded-lg bg-amber-600 text-white text-xs font-semibold px-4 py-2 hover:bg-amber-700 transition">
        Verify now
      </a>
    </div>
  }
  `,
})
export class VerifyBannerComponent {
  constructor(public auth: AuthService) {}
}
