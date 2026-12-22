import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {IonHeader,IonToolbar,IonTitle,IonContent,IonSelect,IonSelectOption,IonItem,IonLabel} from '@ionic/angular';

import { CirculoComponent } from '../circulo/circulo.component';
import { TrianguloComponent } from '../triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonSelect, IonSelectOption, IonItem, IonLabel, CirculoComponent, TrianguloComponent, FormsModule],})
export class HomePage {

  figuraSeleccionada: string = '';

  constructor() {}

}