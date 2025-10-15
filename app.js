
function calcularArea() {

  const input = document.getElementById('ladoCuadrado');

  const valorTexto = input.value;
  const lado = parseFloat(valorTexto);

 
  const resultado = document.getElementById('resultado');


  if (valorTexto.trim() === '' || isNaN(lado) || lado <= 0) {
    resultado.textContent = 'Error: Ingresa un número positivo válido.';
    resultado.className = 'mensaje-error';
  } else {
    const area = lado * lado;
    resultado.textContent = `El área del cuadrado es: ${area}`;
    resultado.className = 'mensaje-correcto';
  }
}
