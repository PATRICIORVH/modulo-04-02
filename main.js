// ============================================
// SCRIPT PRINCIPAL - CONSTRUCTORES
// ============================================

// ============================================
// CRONÓMETRO
// ============================================

// Crear instancia del cronómetro
const cronometro = new Cronometro();

// Referencias del DOM
const tiempoDisplay = document.getElementById('tiempoDisplay');
const btnMostrarTiempo = document.getElementById('btnMostrarTiempo');
const btnReiniciar = document.getElementById('btnReiniciar');
const salidaCronometro = document.getElementById('salidaCronometro');

// Actualizar display cada 100ms
setInterval(() => {
  tiempoDisplay.textContent = cronometro.mostrarTiempo();
}, 100);

// Evento: Mostrar tiempo
btnMostrarTiempo.addEventListener('click', () => {
  const tiempoActual = cronometro.mostrarTiempo();
  salidaCronometro.textContent = `⏱️ Tiempo transcurrido: ${tiempoActual}`;
  console.log(`Tiempo mostrado: ${tiempoActual}`);
});

// Evento: Reiniciar cronómetro
btnReiniciar.addEventListener('click', () => {
  cronometro.reiniciar();
  tiempoDisplay.textContent = '0000';
  salidaCronometro.textContent = '🔄 Cronómetro reiniciado a 0000';
});

// ============================================
// SUMATORIA
// ============================================

// Crear instancia de Sumatoria con número aleatorio entre 1 y 10
const numeroBaseAleatorio = Math.floor(Math.random() * 10) + 1;
const sumatoria = new Sumatoria(numeroBaseAleatorio);

// Referencias del DOM
const btnSumar = document.getElementById('btnSumar');
const salidaSumatoria = document.getElementById('salidaSumatoria');

// Mostrar el output inicial del constructor
salidaSumatoria.textContent = `Base ${numeroBaseAleatorio}, Total ${numeroBaseAleatorio}`;

// Evento: Sumar
btnSumar.addEventListener('click', () => {
  sumatoria.sumar();
  // Actualizar la salida
  const linea = `Sumar ${sumatoria.obtenerIncremento() - 1} ${sumatoria.obtenerIncremento() - 1} Total ${sumatoria.obtenerTotal()}`;
  salidaSumatoria.textContent += `\n${linea}`;
});

console.log('✅ Aplicación cargada correctamente');
