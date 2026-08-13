// ==========================================
// SIMULADOR INTERACTIVO: CAJERO AUTOMÁTICO
// ==========================================

// 1. VALIDACIÓN DE PIN (Bucle con Condicional Integrado)
let pinIngresado = prompt("Bienvenido al cajero. Ingrese su PIN de 4 dígitos:");
let intentos = 3;

// Bucle while con IF dentro para validar intentos
while (pinIngresado !== "1234" && intentos > 1) {
  intentos--;
  alert("PIN incorrecto. Te quedan " + intentos + " intento(s).");
  pinIngresado = prompt("Ingrese su PIN de 4 dígitos:");
}

// Estructura de decisión principal
if (pinIngresado === "1234") {
  alert("¡PIN Correcto! Accediendo al sistema...");
  
  let saldo = 15000;
  let opcion = "";

  // 2. MENÚ DE OPERACIONES (Bucle do...while con Switch/If)
  do {
    opcion = prompt(
      "--- MENÚ CAJERO AUTOMÁTICO ---\n" +
      "1. Consultar Saldo\n" +
      "2. Depositar Dinero\n" +
      "3. Extraer Dinero\n" +
      "4. Salir\n\n" +
      "Seleccione una opción (1-4):"
    );

    // Evaluamos la opción elegida por el usuario
    if (opcion === "1") {
      alert("Su saldo actual es: $" + saldo);
    } else if (opcion === "2") {
      let deposito = parseFloat(prompt("Ingrese el monto a depositar:"));
      if (deposito > 0) {
        saldo += deposito;
        alert("¡Depósito exitoso! Nuevo saldo: $" + saldo);
      } else {
        alert("Monto inválido.");
      }
    } else if (opcion === "3") {
      let extraccion = parseFloat(prompt("Ingrese el monto a extraer:"));
      if (extraccion > 0 && extraccion <= saldo) {
        saldo -= extraccion;
        alert("¡Extracción exitosa! Retire su dinero. Saldo restante: $" + saldo);
      } else if (extraccion > saldo) {
        alert("Saldo insuficiente. Su saldo disponible es: $" + saldo);
      } else {
        alert("Monto inválido.");
      }
    } else if (opcion === "4") {
      alert("Gracias por utilizar nuestros servicios. ¡Hasta luego!");
    } else {
      alert("Opción no válida. Intente nuevamente.");
    }

  } while (opcion !== "4");

} else {
  alert("Tarjeta bloqueada por superar el límite de intentos fallidos.");
}