import { Component, inject, signal } from '@angular/core';
import { CompaniesService } from '../../services/companies';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Solicitacao } from '../../models/company';
import { CompaniesList } from '../companies-list/companies-list';

@Component({
  selector: 'vox-home',
  imports: [
    CompaniesList,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  companiesService = inject(CompaniesService);
  #snackBarService = inject(MatSnackBar);
  requests = signal<Solicitacao[]>([]);


  constructor() {
    this.loadCompanies();
  }


  async loadCompanies() {
    try {
      const res = await this.companiesService.getCompanies();
      this.requests.set(res);
    } catch (error) {
      this.#snackBarService.open(
        'Erro ao carregar empresas',
        'Close', {
          duration: 1000,
          panelClass: 'error-snackbar'
        }
      )
    }
  }
}
