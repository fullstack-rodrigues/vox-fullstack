import { Component, input } from '@angular/core';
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
  requests = input.required<Solicitacao[]>();
  displayedColumns: readonly string[] = ['solicitante', 'empresa', 'cpf', 'endereco', 'editar'];

}
