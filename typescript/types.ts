// Définissez une interface nommée Véhicule
export interface Véhicule {
  // propriétés: make, model, year
  make: string;
  model: string;
  year: number;
  
  // méthode start qui renvoie void
  start(): void;
}