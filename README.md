# Módulo 04-02: Constructores - Cronómetro y Sumatoria

Ejercicio práctico de **constructores y clases en JavaScript** implementando dos aplicaciones interactivas.

## 📚 Clases Implementadas

### 1. Clase Cronómetro
Modela un cronómetro que cuenta el tiempo desde su creación.

**Constructor:**
- Inicializa la hora de creación
- Guarda el tiempo inicial en milisegundos

**Métodos:**
- `obtenerTiempoTranscurrido()`: Retorna milisegundos transcurridos
- `mostrarTiempo()`: Retorna el tiempo en formato mmss (minutos y segundos)
- `reiniciar()`: Reinicia el cronómetro a 0000

### 2. Clase Sumatoria
Calcula la sumatoria progresiva a partir de un número base.

**Constructor:**
- Recibe un número base (1-10)
- Inicializa el total con la base
- Incremento comienza en 1
- Muestra: "Base X, Total X"

**Métodos:**
- `sumar()`: Suma el siguiente término y avanza el incremento
- `obtenerTotal()`: Retorna el total actual
- `obtenerIncremento()`: Retorna el incremento actual

## 🎮 Características

✅ **Cronómetro:**
- Muestra tiempo en tiempo real (mmss)
- Botón "Mostrar tiempo" para ver el tiempo transcurrido
- Botón "Reiniciar" para volver a 0000

✅ **Sumatoria:**
- Base aleatoria entre 1 y 10
- Botón "Sumar" para calcular progresivamente
- Muestra el historial de sumas

## 📁 Archivos

- `index.html` - Página principal con interfaz
- `cronometro.js` - Clase Cronómetro
- `sumatoria.js` - Clase Sumatoria
- `main.js` - Script de eventos y control
- `styles.css` - Estilos responsive
- `package.json` - Configuración del proyecto
- `README.md` - Este archivo

## 🚀 Cómo Usar

1. Abre `index.html` en tu navegador
2. Verás dos secciones: Cronómetro y Sumatoria
3. **Cronómetro**: Haz clic en "Mostrar tiempo" o "Reiniciar"
4. **Sumatoria**: Haz clic en "Sumar" para ver la progresión

## 💻 Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- JavaScript ES6+

## 📚 Conceptos Aprendidos

✔️ Constructores en clases ES6  
✔️ Métodos de instancia  
✔️ Propiedades privadas  
✔️ Manejo de eventos DOM  
✔️ Métodos para obtener información  
✔️ Generación de números aleatorios  
✔️ Formateo de strings

## 📝 Ejemplo de Salida

**Cronómetro:**

Tiempo transcurrido: 0115


**Sumatoria (base 7):**

Base 7, Total 7
Sumar 1 1 Total 8
Sumar 2 2 Total 10
Sumar 3 3 Total 13


## 🎓 Autor

Ejercicio del Bootcamp Full Stack Java - Módulo 04-02

---

**¡Felicidades por completar este ejercicio!** 🎉
