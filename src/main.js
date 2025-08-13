/** @typedef {{ esValida: boolean, error?: string }} ValidacionClave */

// Mensajes de error (exactos a lo pedido)
const MSG = {
  mayusMinus: "La clave debe de tener mayúsculas y minúsculas",
  numeros: "La clave debe de tener números",
  especiales: "La clave debe de tener caracteres especiales",
  longitud: "La clave debe de tener una longitud mínima de 8 caracteres",
  usuario: "La clave no debe tener el nombre del usuario",
  comunes: "La clave no debe de contener palabras comunes",
};

const ok = { esValida: true };
const fail = (msg) => ({ esValida: false, error: msg });

// 1) Mayúsculas y minúsculas
const tieneMayusculasYMinusculas = (clave) => {
  const hasUpper = /[A-Z]/.test(clave);
  const hasLower = /[a-z]/.test(clave);
  return hasUpper && hasLower ? ok : fail(MSG.mayusMinus);
};

// 2) Números
const tieneNumeros = (clave) =>
  /[0-9]/.test(clave) ? ok : fail(MSG.numeros);

// 3) Caracteres especiales (@,#,+, _, ...)
const SPECIALS = /[@#\+\_\-\.\,\!\?\$\%\&\*\(\)\[\]\{\}\^\~\\\/:;\"\'\|<>=]/;
const tieneCaracteresEspeciales = (clave) =>
  SPECIALS.test(clave) ? ok : fail(MSG.especiales);

// 4) Longitud mínima (≥ 8)
const tieneLongitudMinima = (clave) =>
  (clave?.length ?? 0) >= 8 ? ok : fail(MSG.longitud);

// 5) No contener el nombre de usuario (case-insensitive)
const tieneNombreUsuario = (nombreUsuario, clave) => {
  const u = (nombreUsuario || "").trim().toLowerCase();
  if (!u) return ok;
  return (clave || "").toLowerCase().includes(u) ? fail(MSG.usuario) : ok;
};

// 6) No contener palabras comunes (case-insensitive; se considera subcadena)
const tienePalabrasComunes = (clave, commonPasswords) => {
  const p = (clave || "").toLowerCase();
  for (const w of commonPasswords || []) {
    const n = (w || "").toLowerCase();
    if (n && p.includes(n)) return fail(MSG.comunes);
  }
  return ok;
};

// --- Orquestador: devuelve el primer error encontrado ---
const validarClave = (nombreUsuario, clave, commonPasswords) => {
  // Código defensivo al estilo de las guías
  if (nombreUsuario == null || clave == null || commonPasswords == null) {
    throw new Error("Los parámetros introducidos no son correctos");
  }

  const checks = [
    () => tieneMayusculasYMinusculas(clave),
    () => tieneNumeros(clave),
    () => tieneCaracteresEspeciales(clave),
    () => tieneLongitudMinima(clave),
    () => tieneNombreUsuario(nombreUsuario, clave),
    () => tienePalabrasComunes(clave, commonPasswords),
  ];

  for (const check of checks) {
    const res = check();
    if (!res.esValida) return res; // primer error
  }
  return ok;
};
const commonPasswords = [
  "password","123456","qwerty","admin","letmein","welcome","monkey","sunshine",
  "password1","123456789","football","iloveyou","1234567","123123","12345678",
  "abc123","qwerty123","1q2w3e4r","baseball","password123","superman","987654321",
  "mypass","trustno1","hello123","dragon","1234","555555","loveme","hello","hockey",
  "letmein123","welcome123","mustang","shadow","12345","passw0rd","abcdef","123abc",
  "football123","master","jordan23","access","flower","qwertyuiop","admin123",
  "iloveyou123","welcome1","monkey123","sunshine1","password12","1234567890",
];

console.log(validarClave("maria", "Ab1!", commonPasswords));

console.log(validarClave("maria", "Abcdefgh!", commonPasswords));

console.log(validarClave("maria", "abcdefg1!", commonPasswords));

console.log(validarClave("maria", "ABCDEFG1!", commonPasswords));

console.log(validarClave("maria", "Abcdefg1", commonPasswords));

console.log(validarClave("maria", "HolaMaria_2025!", commonPasswords));

console.log(validarClave("maria", "Qwerty_2025A", commonPasswords));

console.log(validarClave("maria", "Fuerte_2025A!", commonPasswords));

