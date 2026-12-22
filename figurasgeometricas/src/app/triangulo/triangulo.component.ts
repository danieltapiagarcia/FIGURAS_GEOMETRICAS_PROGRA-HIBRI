import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import {IonText,IonCard,IonCardHeader,IonCardTitle,IonCardContent,IonInput,IonButton,IonItem,IonSelect,IonSelectOption} from '@ionic/angular';

import { TrianguloEquilatero } from '../modelos-clases/triangulo-equilatero';
import { TrianguloEscaleno } from '../modelos-clases/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [DecimalPipe,IonText,IonCard,IonCardHeader,IonCardTitle,IonCardContent,IonInput,IonButton,IonItem,IonSelect,IonSelectOption],})

export class TrianguloComponent {

  ladoEquilatero: number = 0;

  ladoA: number = 0;
  ladoB: number = 0;
  ladoC: number = 0;

  perimetro: number = 0;

  mostrarAdvertencia: boolean = false;

  tipoTriangulo: string = 'equilatero';

  convertirNumero(valor: string | number | null): number {
    return Number(valor);
  }

  cambiarTipo(tipo: string): void {

    this.tipoTriangulo = tipo;

    this.perimetro = 0;
    this.mostrarAdvertencia = false;

    this.ladoEquilatero = 0;
    this.ladoA = 0;
    this.ladoB = 0;
    this.ladoC = 0;

  }

  calcularPerimetro(): void {

    this.perimetro = 0;
    this.mostrarAdvertencia = false;

    if (this.tipoTriangulo === 'equilatero') {

      if (this.ladoEquilatero <= 0) {
        return;
      }

      const triangulo = new TrianguloEquilatero(
        this.ladoEquilatero
      );

      this.perimetro = triangulo.calcularPerimetro();

    } else {

      if (this.ladoA <= 0 || this.ladoB <= 0 || this.ladoC <= 0) {
        return;
      }

      const triangulo = new TrianguloEscaleno(
        this.ladoA,
        this.ladoB,
        this.ladoC
      );

      this.perimetro = triangulo.calcularPerimetro();

      this.mostrarAdvertencia =
        this.ladoA === this.ladoB ||
        this.ladoA === this.ladoC ||
        this.ladoB === this.ladoC;

    }

  }

}