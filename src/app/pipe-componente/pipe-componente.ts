import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaPipe } from '../pipe/media-pipe';

@Component({
  standalone: true,
  selector: 'app-pipe-componente',
  imports: [CommonModule, MediaPipe],
  templateUrl: './pipe-componente.html',
  styleUrl: './pipe-componente.css'
})
export class PipeComponente {
  nome: string = 'Gabriel';

  obj: any = {'nome': 'Ederson', 'Idade': '21', 'Naturalidade': 'São Paulo'}

  // vetor de objetos 

  alunos: any = [
    {'nome': 'Gisele', 'nota1':8, 'nota2': 9},
    {'nome': 'Amanda', 'nota1':7, 'nota2': 7},
    {'nome': 'Cleber', 'nota1':6, 'nota2': 9},
    {'nome': 'Bruno', 'nota1':10, 'nota2': 6},
    {'nome': 'nicolas', 'nota1':10, 'nota2': 10},
  ];

  meses: any = [
    {'Nome': 'Marcos', 'Janeiro': 45.450.00, }
  ]

}
