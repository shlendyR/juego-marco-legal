const CATEGORIAS = [
  {
    id: "sistemas",
    nombre: "Delitos contra los sistemas",
    ayuda: "Accesos, sabotajes o danos a sistemas informaticos.",
  },
  {
    id: "privacidad",
    nombre: "Delitos contra la privacidad",
    ayuda: "Interceptacion, revelacion o uso indebido de datos.",
  },
  {
    id: "economico",
    nombre: "Delitos contra el orden economico",
    ayuda: "Fraudes, ofertas enganosas y manipulacion comercial.",
  },
  {
    id: "propiedad",
    nombre: "Delitos contra la propiedad intelectual",
    ayuda: "Uso, copia o distribucion no autorizada de obras digitales.",
  },
];

const DELITOS = [
  {
    nombre: "Acceso no autorizado",
    categoria: "sistemas",
    pista: "Ingreso a un sistema sin permiso.",
  },
  {
    nombre: "Sabotaje informatico",
    categoria: "sistemas",
    pista: "Dano o alteracion intencional de sistemas.",
  },
  {
    nombre: "Espionaje informatico",
    categoria: "sistemas",
    pista: "Obtencion secreta de informacion de un sistema.",
  },
  {
    nombre: "Introduccion de virus",
    categoria: "sistemas",
    pista: "Codigo malicioso que afecta equipos o redes.",
  },
  {
    nombre: "Interceptacion de datos",
    categoria: "privacidad",
    pista: "Captura de comunicaciones o datos privados.",
  },
  {
    nombre: "Revelacion indebida de informacion personal",
    categoria: "privacidad",
    pista: "Exposicion no autorizada de datos personales.",
  },
  {
    nombre: "Uso indebido de datos personales",
    categoria: "privacidad",
    pista: "Tratamiento de datos sin consentimiento valido.",
  },
  {
    nombre: "Suplantacion de identidad digital",
    categoria: "privacidad",
    pista: "Uso de identidad ajena en medios digitales.",
  },
  {
    nombre: "Oferta enganosa en linea",
    categoria: "economico",
    pista: "Promesa comercial falsa por medios digitales.",
  },
  {
    nombre: "Fraude informatico",
    categoria: "economico",
    pista: "Manipulacion digital para obtener beneficio economico.",
  },
  {
    nombre: "Phishing bancario",
    categoria: "economico",
    pista: "Engano para obtener claves o dinero.",
  },
  {
    nombre: "Manipulacion de transacciones electronicas",
    categoria: "economico",
    pista: "Alteracion de pagos u operaciones digitales.",
  },
  {
    nombre: "Copia ilegal de software",
    categoria: "propiedad",
    pista: "Duplicacion no autorizada de programas.",
  },
  {
    nombre: "Distribucion no autorizada de contenido digital",
    categoria: "propiedad",
    pista: "Publicacion o venta de obras sin permiso.",
  },
  {
    nombre: "Uso no autorizado de base de datos protegida",
    categoria: "propiedad",
    pista: "Explotacion de una coleccion digital protegida.",
  },
  {
    nombre: "Elusion de medidas tecnologicas de proteccion",
    categoria: "propiedad",
    pista: "Quitar barreras anticopia o protecciones digitales.",
  },
];
