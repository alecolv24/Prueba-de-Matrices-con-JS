const filas = 3;
const columnas = 3;

const sendas = {
  sendasM1: document.querySelectorAll(".cols-1"),
  sendasM2: document.querySelectorAll(".cols-2"),
  sendasM3: document.querySelectorAll(".cols-3"),
};

const resets = {
  resetM1: document.getElementById("reset-1"),
  resetM2: document.getElementById("reset-2"),
};

const visualizarMatriz = [
  { boton: resets.resetM1, ubicacion: sendas.sendasM1, key: "M1" },
  { boton: resets.resetM2, ubicacion: sendas.sendasM2, key: "M2" },
];

const operador = {
  suma: document.getElementById("suma"),
  resta: document.getElementById("resta"),
  producto: document.getElementById("producto"),
};

const realizarOperacion = [
  { boton: operador.suma, key: "suma" },
  { boton: operador.resta, key: "resta" },
  { boton: operador.producto, key: "producto" },
];

const matricesGlobal = {
  M1: [],
  M2: [],
  M3: [],
};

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
};