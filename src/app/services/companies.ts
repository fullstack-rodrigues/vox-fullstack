import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CompaniesResponse, Solicitacao } from '../models/company';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CompaniesService {
  http = inject(HttpClient);
  env = environment;

  async getCompanies(): Promise<Solicitacao[]> {
    const companies$ = this.http.get<CompaniesResponse>(`${this.env.apiRoot}/companies`);
    const response = await firstValueFrom(companies$);
    return response.empresas;
  }


}
