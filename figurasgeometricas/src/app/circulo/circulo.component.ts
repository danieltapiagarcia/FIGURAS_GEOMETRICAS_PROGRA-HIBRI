import { Component } from '@angular/core';
import { IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonInput, IonButton } from "@ionic/angular";
// eslint-disable-next-line import-x/order
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [DecimalPipe, IonButton, IonInput, IonCardContent, IonText, IonCard, IonCardHeader, IonCardTitle],
})
export class CirculoComponent  {
  constructor() {}

  radio: number= 0;
  perimetro: number = 0;

  calcularPerimetro(): void {
  this.perimetro = 2 * Math.PI * this.radio;
}
}
