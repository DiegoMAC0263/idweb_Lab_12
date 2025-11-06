function esPar(numero) {
    if (numero % 2 === 0) {
        return true;    
    }else {
        return false;
    }
} 
 
function areaRectangulo(base, altura) {
    return base * altura;
}

function esMultilpoDe(numero, divisor) {
    if (numero % divisor === 0) {
        return true;
    }else {
        return false;
    }
}

function mayorDeTres(num1, num2, num3) {
    if (num1 >= num2 && num1 >= num3) {
        return num1;
    }else if (num2 >= num1 && num2 >= num3) {
        return num2;
    }else {
        return num3;
    }
}

const promedio=function(nota1, nota2, nota3) {   
    return (nota1 + nota2 + nota3) / 3;
}

const convertirMayusculas=function (cadena) {
    return cadena.toUpperCase();
}

const calDescuento=function (precio, porcentajeDescuento) {
    let descuento = (precio * porcentajeDescuento) / 100;
    return precio - descuento;
}

const saludar = nombre => `Hola, ${nombre}!`;

const esPositivo = numero => numero > 0;


const agregarSigno = cadena => `${cadena}!`;
const componerTransformaciones = (f, g) => texto => g(f(texto));
const transformar = componerTransformaciones(convertirMayusculas, agregarSigno);

function procesarTexto(texto) {
    function limpiarEspacios(cadena) {
        return cadena.trim();
    }
    function contarPalabras(cadena) {
        return cadena.split(' ').length;
    }
    const numeroPalabras=contarPalabras(texto);
    const textoLimpio = limpiarEspacios(texto);
    return textoLimpio + ' (' + numeroPalabras + ' palabras)';    
}

function operacionesMatematicas(a, b) {
    const sumar = (a,b) => a + b;
    const resta = (a,b) => a - b;
    const multiplicacion = (a,b) => a * b;
    const division = (a,b) => a / b;
    return {
        sumar: sumar(a,b),
        resta: resta(a,b),
        multiplicacion: multiplicacion(a,b),
        division: division(a,b)
    };
}

const crearContador = (valorInicial = 0) => {
    let contador = valorInicial;
    const incrementar = (cantidad = 1) => {
        contador += cantidad;
        return contador;
    };
    const resetear = (nuevoValor = valorInicial) => {
        contador = nuevoValor;
        return contador;
    };
    return { incrementar, resetear };
};

const acumulador = (valorInicial) => {
    let total = valorInicial;
    const agregar = (cantidad) => {
        total += cantidad;
        return total;
    };
    const obtenerTotal = () => total;
    return { agregar, obtenerTotal };
};

function saludo(nombre="Amigo") {   
    return `Hola, ${nombre}!`;
}

function media(...numeros) {
    const suma = numeros.reduce((acum, num) => acum + num, 0);
    return suma / numeros.length;
}

function mostrarDatos(nombre,edad,...hobbies) {
    return `Nombre: ${nombre}, Edad: ${edad}, Hobbies: ${hobbies.join(', ')}`;
}

function fn(a,b) {
    return a + b;
}
function ejecutarOperacion (fn, x, y) {
    return fn(x, y);
}

function filtrarArray(array, callback) {
    callback(array);
    return array.filter(item => item > 10);
}

function descargarArchivo(url, callback) {
    setTimeout(() => {
        const exito = true; 
        if (exito) {
            callback(null, 'Archivo descargado con éxito desde ' + url);
        } else {
            callback('Error al descargar el archivo', null);
        }
    }, 2000);
}


function potencia(base, exponente) {
    if (!Number.isInteger(exponente) || exponente < 0) {
        throw new Error('El exponente debe ser un entero no negativo');
    }
    if (exponente === 0) return 1;
    return base * potencia(base, exponente - 1);
}

function generarSecuencia(inicio, aumento) {
    let valorActual = inicio;
    return function() {
        const valorRetornado = valorActual;
        valorActual += aumento;
        return valorRetornado;
    };
}