// ============================================
// CLASE SUMATORIA
// ============================================

class Sumatoria {
  constructor(base) {
    this.base = base;
    this.total = base;
    this.incremento = 1;
    console.log(`Base ${this.base}, Total ${this.total}`);
  }

  // Método para sumar el siguiente término
  sumar() {
    this.total += this.incremento;
    console.log(`Sumar ${this.incremento} ${this.incremento} Total ${this.total}`);
    this.incremento++;
  }

  // Método para obtener el total actual
  obtenerTotal() {
    return this.total;
  }

  // Método para obtener el incremento actual
  obtenerIncremento() {
    return this.incremento;
  }
}
