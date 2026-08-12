import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PropertyService } from '../../../core/services/property.service';
import { Property } from '../../../core/models';

@Component({
  selector: 'app-listing-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  @if (property) {
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <a routerLink="/listings" class="text-sm text-emerald-700 hover:underline">&larr; Back to listings</a>

      @if (property.images.length) {
        <div class="mt-4 grid grid-cols-4 gap-2 h-64 sm:h-80">
          <img [src]="property.images[0]" class="col-span-4 sm:col-span-3 h-full w-full object-cover rounded-2xl" />
          @if (property.images.length > 1) {
            <div class="hidden sm:grid col-span-1 grid-rows-3 gap-2 h-full">
              @for (img of property.images.slice(1, 4); track img) {
                <img [src]="img" class="h-full w-full object-cover rounded-xl" />
              }
            </div>
          }
        </div>
      } @else {
        <div class="mt-4 h-64 sm:h-80 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center text-6xl">
          🏘️
        </div>
      }

      <div class="mt-8 grid lg:grid-cols-3 gap-10">
        <div class="lg:col-span-2">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h1 class="text-2xl sm:text-3xl font-bold text-slate-900">{{ property.title }}</h1>
              <p class="text-slate-500 mt-1">{{ property.address }}, {{ property.town }}, {{ property.county }}</p>
            </div>
            <span class="whitespace-nowrap rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 capitalize">{{ property.propertyType }}</span>
          </div>

          <p class="mt-6 text-slate-600 leading-relaxed">{{ property.description }}</p>

          @if (property.amenities.length) {
            <div class="mt-6 flex flex-wrap gap-2">
              @for (a of property.amenities; track a) {
                <span class="rounded-full bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1.5">{{ a }}</span>
              }
            </div>
          }

          <h2 class="mt-10 text-lg font-semibold text-slate-900">Available Units</h2>
          <div class="mt-4 grid sm:grid-cols-2 gap-4">
            @for (u of property.units; track u.id) {
              <div class="rounded-xl border border-slate-100 shadow-sm overflow-hidden" [class.opacity-50]="u.status !== 'VACANT'">
                @if (u.images.length) {
                  <img [src]="u.images[0]" class="h-32 w-full object-cover" />
                }
                <div class="p-4">
                <div class="flex justify-between items-center">
                  <span class="font-semibold text-slate-800">Unit {{ u.unitNumber }}</span>
                  <span class="text-xs font-medium" [class.text-emerald-600]="u.status === 'VACANT'" [class.text-slate-400]="u.status !== 'VACANT'">
                    {{ u.status === 'VACANT' ? 'Vacant' : 'Occupied' }}
                  </span>
                </div>
                <p class="text-sm text-slate-500 mt-1">{{ u.bedrooms }} bd &middot; {{ u.bathrooms }} ba</p>
                <p class="mt-2 text-emerald-700 font-bold">KES {{ +u.rentAmount | number }}<span class="text-xs font-normal text-slate-400"> / month</span></p>
                <p class="text-xs text-slate-400">Deposit: KES {{ +u.depositAmount | number }}</p>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Contact card -->
        <div class="rounded-2xl border border-slate-100 shadow-sm p-6 h-fit sticky top-24">
          <h3 class="font-semibold text-slate-900">Contact the landlord</h3>
          @if (property.landlord) {
            <p class="mt-2 text-sm text-slate-500">{{ property.landlord.firstName }} {{ property.landlord.lastName }}</p>
            <a [href]="'tel:' + property.landlord.phone" class="mt-4 block text-center rounded-xl bg-emerald-600 text-white font-semibold py-3 hover:bg-emerald-700 transition">
              Call {{ property.landlord.phone }}
            </a>
          }
          <a routerLink="/register" class="mt-3 block text-center rounded-xl border border-slate-200 text-slate-700 font-semibold py-3 hover:bg-slate-50 transition">
            Create a tenant account
          </a>
        </div>
      </div>
    </div>
  } @else if (loading) {
    <div class="py-24 text-center text-slate-400">Loading...</div>
  } @else {
    <div class="py-24 text-center text-slate-400">Listing not found.</div>
  }
  `,
})
export class ListingDetailComponent implements OnInit {
  property: Property | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private propertyService: PropertyService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.propertyService.getPublicOne(id).subscribe({
      next: (p) => { this.property = p; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }
}
