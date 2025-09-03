// Script simples para interações
document.addEventListener("DOMContentLoaded", (click) => { 
  
  const btns = document.querySelectorAll(".btn");

  btns.forEach(btn =>  { 

    btn.addEventListener("click", () =>  { 

      alert(`Você clicou em: ${btn.textContent}`);
    });
  });

  // Controle das abas
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
});
