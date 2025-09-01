function calcularDias() {
    
      let anos = parseInt(document.getElementById("anos").value) || 0;
      let meses = parseInt(document.getElementById("meses").value) || 0;
      let dias = parseInt(document.getElementById("dias").value) || 0;

      let totalDias = (anos * 365) + (meses * 30) + dias;

      document.getElementById("resultado").innerText = 
        "Sua idade em dias é: " + totalDias + " dias.";
    }