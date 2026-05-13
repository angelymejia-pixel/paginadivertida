const respuestas = [

  "🙄 Sí claro... porque eso siempre sale bien.",
  
  "🤡 Definitivamente... si tu plan es fracasar épicamente.",
  
  "😌 El universo dice que no. Yo también.",
  
  "🔥 Hazlo. Total, ¿qué podría salir mal?",
  
  "🧠 Pensé que era una buena pregunta... pero no.",
  
  "💀 Tus probabilidades son similares a encontrar WiFi en la Luna.",
  
  "🐸 Honestamente, eso suena sospechoso.",
  
  "🚀 Sí, y probablemente mañana seas millonario también.",
  
  "👀 La verdadera pregunta es: ¿por qué harías eso?",
  
  "🎲 Tu destino depende de una tostadora mágica.",
  
  "🫠 Ni Google sabe responder eso.",
  
  "😎 Claro campeón, tú puedes... creo.",
  
  "🍕 Pregunta mejor si deberías pedir pizza. Eso sí importa.",
  
  "⚠️ Riesgo de cringe detectado.",
  
  "😂 Acabo de consultar con un pez y dijo que no.",
  
  "🌚 Suena como una idea terrible. Adelante.",
  
  "🦆 Un pato tomaría mejores decisiones.",
  
  "👑 Técnicamente sí. Mentalmente... no sé.",
  
  "☕ Necesitas café antes de preguntar eso.",
  
  "📉 Mi nivel de confianza en ti bajó un 3%."
];

const colores = [
  "#ff006e",
  "#8338ec",
  "#3a86ff",
  "#06d6a0",
  "#ffbe0b",
  "#fb5607",
  "#22223b"
];

const btn = document.getElementById("btnResponder");
const respuesta = document.getElementById("respuesta");
const pregunta = document.getElementById("pregunta");

btn.addEventListener("click", () => {

  if(pregunta.value.trim() === ""){
    respuesta.innerHTML = "🤨 Primero escribe algo, genio.";
    return;
  }

  const random = Math.floor(Math.random() * respuestas.length);

  respuesta.innerHTML = respuestas[random];

  const color = colores[Math.floor(Math.random() * colores.length)];

  document.body.style.background = color;

  respuesta.style.transform = "scale(1.1)";

  setTimeout(() => {
    respuesta.style.transform = "scale(1)";
  }, 300);

});