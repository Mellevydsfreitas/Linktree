// GSAP animações de entrada
gsap.from("img", {
  duration: 1.2,
  opacity: 0,
  y: -50,
  ease: "power3.out"
});

gsap.from("h1", { duration: 1, opacity: 0, y: 30, delay: 0.5 });
gsap.from("h2", { duration: 1, opacity: 0, y: 30, delay: 0.8 });
gsap.from("p", { duration: 1, opacity: 0, y: 30, delay: 1.1 });

gsap.from(".btn", {
  duration: 0.8,
  opacity: 0,
  y: 20,
  stagger: 0.2,
  delay: 1.4
});

gsap.from("button", {
  duration: 1,
  opacity: 0,
  scale: 0.5,
  delay: 2
});

// Saudação interativa corrigida
const saudacaoBtn = document.getElementById("saudacaoBtn");

saudacaoBtn.addEventListener("click", () => {
  const hora = new Date().getHours();
  let saudacao = "";

  if (hora < 12) saudacao = "Bom dia 🌞, Mel!";
  else if (hora < 18) saudacao = "Boa tarde ☀️, Mel!";
  else saudacao = "Boa noite 🌙, Mel!";

  gsap.to(saudacaoBtn, { scale: 1.1, duration: 0.1, yoyo: true, repeat: 1 });

  alert(saudacao);
});

// Efeito flutuante no avatar
gsap.to("img", {
  y: -10,
  duration: 2,
  yoyo: true,
  repeat: -1,
  ease: "power1.inOut"
});
