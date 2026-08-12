import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PropertyService } from '../../../core/services/property.service';
import { UnitService } from '../../../core/services/unit.service';
import { LeaseService } from '../../../core/services/lease.service';
import { Property, Unit } from '../../../core/models';
import { ImageUploaderComponent } from '../../../shared/image-uploader/image-uploader.component';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ImageUploaderComponent],
  template: `
  @if (property) {
    <a routerLink="/landlord/properties" class="text-sm text-emerald-700 hover:underline">&larr; All properties</a>
    <div class="mt-2 flex items-center justify-between">
      <h1 class="text-2xl font-bold text-slate-900">{{ property.title }}</h1>
      <button (click)="showUnitForm = !showUnitForm" class="rounded-lg bg-emerald-600 text-white text-sm font-semibold px-4 py-2.5 hover:bg-emerald-700 transition">
        {{ showUnitForm ? 'Cancel' : '+ Add Unit' }}
      </button>
    </div>
    <p class="text-slate-500">{{ property.address }}, {{ property.town }}</p>

    @if (showUnitForm) {
      <form [formGroup]="unitForm" (ngSubmit)="addUnit()" class="mt-6 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 grid sm:grid-cols-3 gap-4">
        <div><label class="text-sm font-medium text-slate-700">Unit No.</label><input formControlName="unitNumber" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" /></div>
        <div><label class="text-sm font-medium text-slate-700">Bedrooms</label><input type="number" formControlName="bedrooms" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" /></div>
        <div><label class="text-sm font-medium text-slate-700">Bathrooms</label><input type="number" formControlName="bathrooms" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" /></div>
        <div><label class="text-sm font-medium text-slate-700">Rent (KES/mo)</label><input type="number" formControlName="rentAmount" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" /></div>
        <div><label class="text-sm font-medium text-slate-700">Deposit (KES)</label><input type="number" formControlName="depositAmount" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" /></div>
        <div class="sm:col-span-3">
          <label class="text-sm font-medium text-slate-700">Unit photos</label>
          <div class="mt-1"><app-image-uploader [images]="newUnitImages" (imagesChange)="newUnitImages = $event" /></div>
        </div>
        <div class="flex items-end"><button type="submit" [disabled]="unitForm.invalid" class="w-full rounded-lg bg-emerald-600 text-white text-sm font-semibold py-2.5 hover:bg-emerald-700 disabled:opacity-50">Add</button></div>
      </form>
    }

    <div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      @for (u of units; track u.id) {
        <div class="rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          @if (u.images.length) {
            <img [src]="u.images[0]" class="h-28 w-full object-cover" />
          }
          <div class="p-4">
          <div class="flex justify-between items-center">
            <p class="font-semibold text-slate-800">Unit {{ u.unitNumber }}</p>
            <span class="text-xs font-semibold px-2 py-0.5 rounded-full"
              [class.bg-emerald-50]="u.status==='VACANT'" [class.text-emerald-700]="u.status==='VACANT'"
              [class.bg-amber-50]="u.status==='OCCUPIED'" [class.text-amber-700]="u.status==='OCCUPIED'">
              {{ u.status }}
            </span>
          </div>
          <p class="text-sm text-slate-500 mt-1">{{ u.bedrooms }} bd &middot; {{ u.bathrooms }} ba</p>
          <p class="mt-2 text-emerald-700 font-bold">KES {{ +u.rentAmount | number }}/mo</p>
          <div class="mt-3 flex gap-2">
            @if (u.status === 'VACANT') {
              <button (click)="openLeaseForm(u)" class="text-xs font-semibold text-emerald-700 hover:underline">Assign tenant</button>
            }
            <button (click)="removeUnit(u)" class="text-xs font-semibold text-red-500 hover:underline">Delete</button>
          </div>
          </div>
        </div>
      }
    </div>

    @if (leaseFormUnit) {
      <div class="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
        <div class="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl">
          <h3 class="font-semibold text-slate-900">Assign tenant to Unit {{ leaseFormUnit.unitNumber }}</h3>
          <form [formGroup]="leaseForm" (ngSubmit)="submitLease()" class="mt-4 space-y-3">
            <input formControlName="tenantEmail" placeholder="Tenant email" class="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
            <input formControlName="tenantFirstName" placeholder="First name (if new tenant)" class="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
            <input formControlName="tenantLastName" placeholder="Last name (if new tenant)" class="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
            <input formControlName="tenantPhone" placeholder="Phone (if new tenant)" class="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
            <input type="date" formControlName="startDate" class="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
            @if (leaseError) { <p class="text-sm text-red-600">{{ leaseError }}</p> }
            <div class="flex gap-2 pt-2">
              <button type="button" (click)="leaseFormUnit = null" class="flex-1 rounded-lg border border-slate-200 py-2.5 text-sm font-semibold">Cancel</button>
              <button type="submit" [disabled]="leaseForm.invalid || leasing" class="flex-1 rounded-lg bg-emerald-600 text-white text-sm font-semibold py-2.5 hover:bg-emerald-700 disabled:opacity-50">
                {{ leasing ? 'Saving...' : 'Create Lease' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    }
  }
  `,
})
export class PropertyDetailComponent implements OnInit {
  property: Property | null = null;
  units: Unit[] = [];
  showUnitForm = false;
  newUnitImages: string[] = [];
  leaseFormUnit: Unit | null = null;
  leaseError = '';
  leasing = false;

  unitForm: ReturnType<FormBuilder['group']>;
  leaseForm: ReturnType<FormBuilder['group']>;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private propertyService: PropertyService,
    private unitService: UnitService,
    private leaseService: LeaseService,
  ) {
    this.unitForm = this.fb.group({
      unitNumber: ['', Validators.required],
      bedrooms: [1, Validators.required],
      bathrooms: [1, Validators.required],
      rentAmount: [0, [Validators.required, Validators.min(1)]],
      depositAmount: [0, [Validators.required, Validators.min(0)]],
    });

    this.leaseForm = this.fb.group({
      tenantEmail: ['', [Validators.required, Validators.email]],
      tenantFirstName: [''],
      tenantLastName: [''],
      tenantPhone: [''],
      startDate: [new Date().toISOString().slice(0, 10), Validators.required],
    });
  }

  ngOnInit() { this.load(); }

  load() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.propertyService.getOne(id).subscribe((p) => (this.property = p));
    this.unitService.getForProperty(id).subscribe((u) => (this.units = u));
  }

  addUnit() {
    if (this.unitForm.invalid || !this.property) return;
    const payload = { ...this.unitForm.getRawValue(), images: this.newUnitImages };
    this.unitService.create(this.property.id, payload as any).subscribe(() => {
      this.showUnitForm = false;
      this.newUnitImages = [];
      this.unitForm.reset({ bedrooms: 1, bathrooms: 1, rentAmount: 0, depositAmount: 0 });
      this.load();
    });
  }

  removeUnit(u: Unit) {
    if (!confirm(`Delete unit ${u.unitNumber}?`)) return;
    this.unitService.remove(u.id).subscribe(() => this.load());
  }

  openLeaseForm(u: Unit) {
    this.leaseFormUnit = u;
    this.leaseError = '';
    this.leaseForm.reset({ startDate: new Date().toISOString().slice(0, 10) });
  }

  submitLease() {
    if (this.leaseForm.invalid || !this.leaseFormUnit) return;
    this.leasing = true;
    this.leaseError = '';
    const raw = this.leaseForm.getRawValue();
    this.leaseService.create({
      unitId: this.leaseFormUnit.id,
      tenantEmail: raw.tenantEmail!,
      tenantFirstName: raw.tenantFirstName || undefined,
      tenantLastName: raw.tenantLastName || undefined,
      tenantPhone: raw.tenantPhone || undefined,
      startDate: raw.startDate!,
      rentAmount: Number(this.leaseFormUnit.rentAmount),
    }).subscribe({
      next: () => { this.leasing = false; this.leaseFormUnit = null; this.load(); },
      error: (err) => { this.leasing = false; this.leaseError = err.error?.message ?? 'Could not create lease.'; },
    });
  }
}
