//Mensaje Inicial a mostrar
alert ("Bienvenido a seguros TK-U");
alert ("Para obtener la cotizacion deseada, por favor siga los siguientes pasos");

//Precio base de la cotizacion//
var precio_base = 2500
//Porcentage de recargos//
var edad_18 = 0.1 // 10%
var edad_25 = 0.2 // 20%
var edad_50 = 0.3 // 30%

var casado_18 = 0.1 // 10%
var casado_25 = 0.2 // 20%
var casado_50 = 0.3 // 30%
var hijos_recargo = 0.2 // 20%
//Recargo
var recargo = 0
var recargo_total = 0
//Total
var precio_total = 0
//Datos a Ingresar
var nombre = prompt("Ingrese su nombre, por favor");
var edad = parseInt(prompt("¿Cuantos años tiene? (solamente números)"));
var casado = prompt("¿Está casado actualmente? (Si/No)").toLowerCase();
var hijos = prompt("¿Tiene hijos? (Si/No)")

var edad_conyugue = 0; 
var cantidad_hijos = 0;
//Validar mayoria de edad e Informacion del conyuge
if (edad < 18) {
  alert("Lo sentimos " + nombre + ", debe ser mayor de edad para cotizar.");}
  
if (casado === "sí" || casado === "si") {
  edad_conyuge = parseInt(prompt("¿Qué edad tiene su esposo/a? (solamente números)"));
}
// Si tiene hijos
if (hijos === "sí" || hijos === "si") {
  cantidad_hijos = parseInt(prompt("¿Cuántos hijos tiene? (solamente números)"));
}

// Recargo asegurado
if (edad >= 18 && edad <= 24) {
  recargo_total += precio_base * edad_18;
} else if (edad >= 25 && edad <= 49) {
  recargo_total += precio_base * edad_25;
} else if (edad >= 50) {
  recargo_total += precio_base * edad_50;
}

// Recargo cónyuge
if (edad_conyuge > 0) {
  if (edad_conyuge >= 18 && edad_conyuge <= 24) {
    recargo_total += precio_base * casado_18;
  } else if (edad_conyuge >= 25 && edad_conyuge <= 49) {
    recargo_total += precio_base * casado_25;
  } else if (edad_conyuge >= 50) {
    recargo_total += precio_base * casado_50;
  }
}

// Recargo si hay hijos
if (cantidad_hijos > 0) {
  recargo_total += cantidad_hijos * (precio_base * hijos_recargo);
}

// Precio total
var precio_total = precio_base + recargo_total;

alert("Estimado asegurado " + nombre);
alert("El recargo total será de: Q" + recargo_total);
alert("El precio será de: Q" + precio_total);
