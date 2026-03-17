
  let saldo = 200;

  const $inputSaque = document.getElementById("valordosaque");
  const $displaysaldo = document.getElementById('saldo');
  
  
  let $mensagem = document.getElementById("mensagem")

  $displaysaldo.innerText = saldo;

  function realizarSaque() {

    const valorasacar = Number($inputSaque.value)

    if (isNaN(valorasacar) || valorasacar < 0)
      $displaymensagem.innerText = "O Valor digitado é invalido"
        return

      if(valorasacar > saldo) {
        $mensagem.innerText = "Saldo insuficiente"
        return

      } 
        saldo = saldo - valorasacar.toFixed(2)
         $displaysaldo.innerText = saldo;

          $mensagem.innerText = "Saque realizado"
       
      }  

      

