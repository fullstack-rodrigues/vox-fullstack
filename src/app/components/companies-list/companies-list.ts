import { Component, inject, signal } from '@angular/core';
import { CompaniesService } from '../../services/companies';
import { Solicitacao } from '../../models/company';
import { MatSnackBar} from '@angular/material/snack-bar';
import {MatTableModule} from '@angular/material/table';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'vox-companies-list',
  imports: [
    MatTableModule,
    MatIconButton,
    MatIcon
  ],
  templateUrl: './companies-list.html',
  styleUrl: './companies-list.scss'
})
export class CompaniesList {
  companiesService = inject(CompaniesService);
  #snackBarService = inject(MatSnackBar);
  requests = signal<Solicitacao[]>([]);
  displayedColumns: readonly string[] = ['solicitante', 'empresa', 'cpf', 'endereco', 'editar'];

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
        'Close'
      )
    }
  }
}
