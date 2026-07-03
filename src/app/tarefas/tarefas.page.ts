import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { Tarefa } from '../models/tarefa';
import { DestaqueDirective } from '../directives/destaque.directive';

@Component({
  selector: 'app-tarefas',
  templateUrl: './tarefas.page.html',
  styleUrls: ['./tarefas.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, DestaqueDirective],
})
export class TarefasPage {
  novoTitulo: string = '';

  tarefas: Tarefa[] = [
    {
      id: 1,
      titulo: 'Estudar TypeScript',
      concluida: false,
    },
    {
      id: 2,
      titulo: 'Fazer mockup',
      concluida: false,
    },
    {
      id: 3,
      titulo: 'Praticar Ionic',
      concluida: true,
    },
  ];

  proximoId: number = 4;

  adicionarTarefa() {
    const titulo = this.novoTitulo.trim();

    if (titulo === '') {
      return;
    }

    const novaTarefa: Tarefa = {
      id: this.proximoId,
      titulo: titulo,
      concluida: false,
    };

    this.tarefas.push(novaTarefa);
    this.proximoId++;
    this.novoTitulo = '';
  }

  alterarStatus(tarefa: Tarefa) {
    tarefa.concluida = !tarefa.concluida;
  }
}