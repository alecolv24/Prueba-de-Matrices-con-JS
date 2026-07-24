// const sendas = document.querySelectorAll("span");
// const reset = document.getElementById("reset");

// const filas = 3;
// const columnas = 3;

// reset.addEventListener("click", (e) => {
//   e.preventDefault();
//   let matriz = generarMatriz();
//   console.log(matriz);

//   console.log(recorrer(matriz));

//   //   sendas.forEach((senda) => {
//   //   senda.textContent = elemento;
//   // });
// });
// // Codigo para generar una matriz
// const generarMatriz = () => {
//   let matrizMain = [];

//   for (let i = 0; i < filas; i++) {
//     matrizMain[i] = []; //Creamos las filas
//     for (let j = 0; j < columnas; j++) {
//       let random = getRandomInt(10); //Generamos numeros aleatorios rgo(0,9)
//       matrizMain[i][j] = random; //Asignamos un numero aleatorio a cada senda
//     }
//   }
//   return matrizMain;
// };

// // Recorrer matriz
// const recorrer = (m) => {
//   let elemento;
//   m.forEach((fila) => {
//     fila.forEach((valor) => {
//       elemento = valor;
//     });
//   });
//   return elemento;
// };

// //Generador de numeros aleatorios
// function getRandomInt(max) {
//   return Math.floor(Math.random() * max);
// }

// resets.forEach((reset) => {
//   reset.addEventListener("click", (e) => {
//     e.preventDefault();
//     const matriz1 = generarMatriz();
//     actualizarSpans(matriz1, sendas.sendasM1);
//   });
// });

// resets.resetM1.addEventListener("click", (e) => {
//   e.preventDefault();
//   const matriz1 = generarMatriz();
//   actualizarSpans(matriz1, sendas.sendasM1);
// });

// resets.resetM2.addEventListener("click", (e) => {
//   e.preventDefault();
//   const matriz2 = generarMatriz();
//   actualizarSpans(matriz2, sendas.sendasM2);
// });

const generarMatriz = () => {
  return Array.from({ length: filas }, () =>
    Array.from({ length: columnas }, () => getRandomInt(10)),
  );
};

const actualizarSpans = (matriz, s) => {
  let contador = 0;

  matriz.forEach((fila) => {
    fila.forEach((valor) => {
      if (s[contador]) {
        s[contador].textContent = valor;
        contador++;
      }
    });
  });
};

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

visualizarMatriz.forEach(({ boton, ubicacion, key }) => {
  boton.addEventListener("click", (e) => {
    e.preventDefault();
    const matriz = generarMatriz();
    matricesGlobal[key] = matriz;
    actualizarSpans(matriz, ubicacion);
    console.log(`la matriz ${key} se guardo`, matricesGlobal[key]);
  });
});

realizarOperacion.forEach(({ boton, key }) => {
  boton.addEventListener("click", (e) => {
    e.preventDefault();
    if (key === "suma") {
      const matriz = sumarMatrices();
      actualizarSpans(matriz, sendas.sendasM3);
    } else if (key === "resta") {
      const matriz = restarMatrices();
      actualizarSpans(matriz, sendas.sendasM3);
    } else {
      const matriz = productoMatrices();
      actualizarSpans(matriz, sendas.sendasM3);
    }
  });
});

// operador.suma.addEventListener("click", (e) => {
//   e.preventDefault();
//   const matriz = sumarMatrices();
//   actualizarSpans(matriz, sendas.sendasM3);
// });

const sumarMatrices = () => {
  const m1 = matricesGlobal.M1;
  const m2 = matricesGlobal.M2;

  // Recorremos usando map para crear una nueva matriz con los resultados
  const resultado = m1.map((fila, i) => {
    return fila.map((valor, j) => {
      // Sumamos el valor de M1 con el mismo valor (posición i, j) de M2
      return valor + m2[i][j];
    });
  });

  return resultado;
};

const restarMatrices = () => {
  const m1 = matricesGlobal.M1;
  const m2 = matricesGlobal.M2;

  // Recorremos usando map para crear una nueva matriz con los resultados
  const resultado = m1.map((fila, i) => {
    return fila.map((valor, j) => {
      // Restamos el valor de M1 con el mismo valor (posición i, j) de M2
      return valor - m2[i][j];
    });
  });

  return resultado;
};

const productoMatrices = () => {
  const matriz1 = matricesGlobal.M1;
  const matriz2 = matricesGlobal.M2;
  const matrizFinal = [];

  const operacion = matriz1.map((fila) => {
    for (let i = 0; i < 3; i++) {
      const columnas = matriz2.map((columna) => {
        return columna[i];
      });
      //console.log(fila);
      //console.log(columnas);
      // const resultado = fila
      const resultado = fila.map((elementFil, g) => {
        return elementFil * columnas[g]; //nos devuelve todas las listas multiplicadas
      });
      matrizFinal.push(resultado);
    }
  });
  const listasAgrupadas = [];
  for (let i = 0; i < matrizFinal.length; i += 3) {
    if (i + 2 < matrizFinal.length) {
      listasAgrupadas.push([
        matrizFinal[i],
        matrizFinal[i + 1],
        matrizFinal[i + 2],
      ]);
    }
  }
  const resultadoM = [
    listasAgrupadas[0],
    listasAgrupadas[1],
    listasAgrupadas[2],
  ].map((matriz) =>
    matriz.map((fila) => fila.reduce((a, b) => Number(a) + Number(b), 0)),
  );
  return resultadoM;
  // console.log(resultadoM);

  // fila.forEach((elementFil) => {
  //   const resultado = columnas.map((elementCol) => {
  //     return elementFil + elementCol;
  //   });
  //   console.log(resultado);
  // });

  // const operacion = (col) => {
  //   filas[0].forEach((elementoFil) => {
  //     const resultado = col.map((elementoCol) => {
  //       return elementoFil * elementoCol;
  //     });
  //     console.log(resultado);
  //   });
  // };
};

// for (let i = 0; i < 3; i++) {

// console.log(`la columna ${i} es`, columnas);
// const matrizNEW = filas[0].forEach((elementoFil) => {
//   const resultado = columnas.map((elementoCol) => {
//     return elementoFil * elementoCol;
//   });
//   console.log(resultado);
// });

//   console.log(resultado);
// });
// console.log(matrizNEW);
// }

// const columnas = matriz2.map((columna) => {
//   return columna[0];
// });
// console.log(columnas);
// console.log(filas[0]);

// const multiplicacion = (m1, m2) => {};

//   // Recorremos usando map para crear una nueva matriz con los resultados
// const resultado = m1.map((fila, i) => {
//   return fila.map((valor, j) => {
//     // Sumamos el valor de M1 con el mismo valor (posición i, j) de M2
//     return valor + m2[i][j];
//   });
// });

// return resultado;
// const operacion = () => {
//   const columnas = matriz2.map((columna) => {
//     return columna[0];
//   });
//   console.log(columnas);

// };
////////////////////////////////////////////////////////////////////

// const sendas = document.querySelectorAll("span");
// const reset = document.getElementById("reset");

// const filas = 3;
// const columnas = 3;

// reset.addEventListener("click", (e) => {
//   e.preventDefault();
//   let matriz = generarMatriz();
//   console.log(matriz);

//   console.log(recorrer(matriz));

//   //   sendas.forEach((senda) => {
//   //   senda.textContent = elemento;
//   // });
// });
// // Codigo para generar una matriz
// const generarMatriz = () => {
//   let matrizMain = [];

//   for (let i = 0; i < filas; i++) {
//     matrizMain[i] = []; //Creamos las filas
//     for (let j = 0; j < columnas; j++) {
//       let random = getRandomInt(10); //Generamos numeros aleatorios rgo(0,9)
//       matrizMain[i][j] = random; //Asignamos un numero aleatorio a cada senda
//     }
//   }
//   return matrizMain;
// };

// // Recorrer matriz
// const recorrer = (m) => {
//   let elemento;
//   m.forEach((fila) => {
//     fila.forEach((valor) => {
//       elemento = valor;
//     });
//   });
//   return elemento;
// };

// //Generador de numeros aleatorios
// function getRandomInt(max) {
//   return Math.floor(Math.random() * max);
// }

// resets.forEach((reset) => {
//   reset.addEventListener("click", (e) => {
//     e.preventDefault();
//     const matriz1 = generarMatriz();
//     actualizarSpans(matriz1, sendas.sendasM1);
//   });
// });

// resets.resetM1.addEventListener("click", (e) => {
//   e.preventDefault();
//   const matriz1 = generarMatriz();
//   actualizarSpans(matriz1, sendas.sendasM1);
// });

// resets.resetM2.addEventListener("click", (e) => {
//   e.preventDefault();
//   const matriz2 = generarMatriz();
//   actualizarSpans(matriz2, sendas.sendasM2);
// });

// operador.suma.addEventListener("click", (e) => {
//   e.preventDefault();
//   const matriz = sumarMatrices();
//   actualizarSpans(matriz, sendas.sendasM3);
// });

//console.log(fila);
//console.log(columnas);
// const resultado = fila

// console.log(resultadoM);

// fila.forEach((elementFil) => {
//   const resultado = columnas.map((elementCol) => {
//     return elementFil + elementCol;
//   });
//   console.log(resultado);
// });

// const operacion = (col) => {
//   filas[0].forEach((elementoFil) => {
//     const resultado = col.map((elementoCol) => {
//       return elementoFil * elementoCol;
//     });
//     console.log(resultado);
//   });
// };

// for (let i = 0; i < 3; i++) {

// console.log(`la columna ${i} es`, columnas);
// const matrizNEW = filas[0].forEach((elementoFil) => {
//   const resultado = columnas.map((elementoCol) => {
//     return elementoFil * elementoCol;
//   });
//   console.log(resultado);
// });

//   console.log(resultado);
// });
// console.log(matrizNEW);
// }

// const columnas = matriz2.map((columna) => {
//   return columna[0];
// });
// console.log(columnas);
// console.log(filas[0]);

// const multiplicacion = (m1, m2) => {};

//   // Recorremos usando map para crear una nueva matriz con los resultados
// const resultado = m1.map((fila, i) => {
//   return fila.map((valor, j) => {
//     // Sumamos el valor de M1 con el mismo valor (posición i, j) de M2
//     return valor + m2[i][j];
//   });
// });

// return resultado;
// const operacion = () => {
//   const columnas = matriz2.map((columna) => {
//     return columna[0];
//   });
//   console.log(columnas);

// };
