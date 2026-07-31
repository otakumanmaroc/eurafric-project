

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConventionRequestDto } from '../models/convention.model';

@Injectable({
  providedIn: 'root'
})
export class ConventionService {

  private readonly bffUrl = 'http://localhost:8180/bff-mandates/conventions';

  constructor(private http: HttpClient) {}

  createConvention(request: ConventionRequestDto): Observable<void> {
    return this.http.post<void>(this.bffUrl, request);
  }
}
