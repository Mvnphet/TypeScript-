import { Véhicule } from '../types';

// Implémenter une classe nommée Voiture qui implémente l'interface Véhicule
export class Voiture implements Véhicule {
  make: string;
  model: string;
  year: number;

  // Un constructeur qui initialise les propriétés make, model, et year
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implémenter la méthode start pour enregistrer "Car engine started" sur la console
  start(): void {
    console.log("Car engine started");
  }
}