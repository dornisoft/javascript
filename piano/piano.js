// 1. Creamos el contexto de audio
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function tocarLa() {
  // 2. Creamos un oscilador
  const oscillator = audioCtx.createOscillator();
  
  // 3. Configuramos el tipo de onda y la frecuencia
  oscillator.type = 'sine'; // Onda senoidal (sonido puro)
  oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // 440Hz = Nota La

  // 4. Conectamos el oscilador a los altavoces
  oscillator.connect(audioCtx.destination);

  // 5. Iniciamos y detenemos el sonido
  oscillator.start();
  
  // Detener después de 1 segundo para no volvernos locos
  oscillator.stop(audioCtx.currentTime + 1);
}




function tocarNota(nota) {
  // 2. Creamos un oscilador
  const oscillator = audioCtx.createOscillator();
  
  // 3. Configuramos el tipo de onda y la frecuencia
  oscillator.type = 'sine'; // Onda senoidal (sonido puro)
  oscillator.frequency.setValueAtTime(nota, audioCtx.currentTime); // 440Hz = Nota La

  // 4. Conectamos el oscilador a los altavoces
  oscillator.connect(audioCtx.destination);

  // 5. Iniciamos y detenemos el sonido
  oscillator.start();
  
  // Detener después de 1 segundo para no volvernos locos
  oscillator.stop(audioCtx.currentTime + 1);
}



function escala (){

        
    }


