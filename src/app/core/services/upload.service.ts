import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface UploadResult { url: string; publicId: string; }

@Injectable({ providedIn: 'root' })
export class UploadService {
  private readonly api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  uploadOne(file: File): Observable<UploadResult> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<UploadResult>(`${this.api}/uploads/image`, form);
  }

  uploadMany(files: File[]): Observable<UploadResult[]> {
    const form = new FormData();
    files.forEach((f) => form.append('files', f));
    return this.http.post<UploadResult[]>(`${this.api}/uploads/images`, form);
  }
}
