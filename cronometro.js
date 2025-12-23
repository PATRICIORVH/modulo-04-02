// ============================================
// CLASE CRONÓMETRO
// ============================================

class Cronometro {
  constructor() {
    this.tiempoInicio = new Date().getTime();
    this.tiempoReinicio = this.tiempoInicio;
    console.log("🕐 Cronómetro creado. Tiempo inicial: 0000");
  }

  // Método para obtener el tiempo transcurrido en milisegundos
  obtenerTiempoTranscurrido() {
    const ahora = new Date().getTime();
    return ahora - this.tiempoReinicio;
  }

  // Método para mostrar el tiempo en formato mmss
  mostrarTiempo() {
    const totalSegundos = Math.floor(this.obtenerTiempoTranscurrido() / 1000);
    const minutos = Math.floor(totalSegundos / 60);
    const segundos = totalSegundos % 60;
    
    // Formatear con dos dígitos
    const minutosFormato = String(minutos).padStart(2, '0');
    const segundosFormato = String(segundos).padStart(2, '0');
    
    const tiempoFormato = minutosFormato + segundosFormato;
    return tiempoFormato;
  }

  // Método para reiniciar el cronómetro a cero
  reiniciar() {
    this.tiempoReinicio = new Date().getTime();
    console.log("🔄 Cronómetro reiniciado. Tiempo: 0000");
  }
}
