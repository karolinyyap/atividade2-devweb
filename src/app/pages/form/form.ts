import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  dados: any = {};
  mostrarPopup = false;

  onSubmit(form: NgForm) {
    if (form.valid) {
      let lista = [];
      const dadosSalvos = localStorage.getItem('lista');

      if (dadosSalvos) {
        lista = JSON.parse(dadosSalvos);
      }

      lista.push(form.value);
      localStorage.setItem('lista', JSON.stringify(lista));

      this.dados = form.value;
      this.mostrarPopup = true;

      form.reset();
    }
  }

  fecharPopup() {
    this.mostrarPopup = false;
  }
}
