/* =========================
   INFORMACION GENERAL
   ========================= */

const datosGenerales = {
  titulo: "Tridente Pádel Club",
  subtitulo: "Torneo oficial – Edición 2025",
  estadoHero: "Fase de grupos",
  textoInicio:
    "Bienvenidos al torneo oficial de Tridente Pádel Club. Seguí zonas, partidos, resultados y el cuadro final desde esta página."
};


/* =========================
   ZONAS POR CATEGORIA
   ========================= */

const zonas = {
  "4ta": {
    A: ["SAMU / LAUTA", "MACIEL / OMEGNA", "CUPO LIBRE"],
    B: ["LEA S. / JULIAN", "MARTIN / MAURI", "RAMI A. / MANU"],
    C: ["GARCIA / SEPO", "PECHO / LORE", "ANELLO / UECHI"],
    D: ["ROSNER / ALEJO", "PABLO / LIZI", "JUAN / TOLI"]
  },
  "5ta": {
    A: ["RENZO / FRANCO", "JOVANI / PABLO L.", "MAURI / LEO"],
    B: ["HECTOR / LUQUE", "GONZA R / GIL", "BARRETO / MONTIEL"],
    C: ["ADRI / CARLOS B", "KARIM / LUCHO", "PRIETO / RODRI"],
    D: ["MOSES / MARIANO", "CHOCHO / VIJI", "ADRI G. / JUAN CRUZ"]
  },
  "6ta": {
    A: ["JUAN CRUZ / JUANTI", "ENZO / DIEGO", "DALOF / FABRI"],
    B: ["CHATO / PABLO", "LUQUITA / GOMEZ", "RULO / CARLOS"],
    C: ["URI G / SANTI", "FLORES / VERON", "GODOY / MATI C"],
    D: ["MATI / ANDRES", "KEVIN / LUCAS F.", "GONZA / ALEX"]
  },
  "7ma": {
    A: ["JUAN / OSVALDO", "ALITO / GABI N.", "ALVAREZ / LORO"],
    B: ["MERLO / LEIVA", "SANCHEZ / GALASSI", "GAETE / NAHUEL"],
    C: ["DANI / LUCHO", "NICO M / JAVI", "LUCAS S / ALEJO"],
    D: ["ALEJO / ENZO", "FRAN M. / AGUS G", "TOLO / MATI A"]
  },
  "8va": {
    A: ["MARCE / AGUS", "CARABAJAL / FACU G.", "FABRI R / JAIM"],
    B: ["ALVAREZ / ALVAREZ", "GONZA / PABLO A", "ALAN R / MERLO"],
    C: ["ELOY / NANDO", "ZURLO / SOL R", "NAHUEL / ENZO"],
    D: ["SAMU / FACU", "SANTI / GODOY", "CUPO LIBRE"]
  }
};


/* =========================
   CALENDARIO DEL JUEVES
   ========================= */

const calendarioJueves = [
  { hora: "14:00", cancha: "1", pareja1: "JUAN / OSVALDO", pareja2: "NUÑEZ / ALITO" },
  { hora: "14:00", cancha: "2", pareja1: "MOSES / MARIANO", pareja2: "JUAN CRUZ / ADRI G." },
  { hora: "14:00", cancha: "3", pareja1: "SAMU / FACU", pareja2: "SANTI / GODOY" },

  { hora: "15:00", cancha: "1", pareja1: "GONZA / PABLO", pareja2: "ALAN / MERLO" },
  { hora: "15:00", cancha: "2", pareja1: "MARCE / AGUS", pareja2: "CARABAJAL / CARABAJAL" },
  { hora: "15:00", cancha: "3", pareja1: "ELOY / NANDO", pareja2: "NAHUEL / ENZO" },

  { hora: "16:00", cancha: "2", pareja1: "JUAN CRUZ / JUANTI", pareja2: "DALOF / FABRI" },

  { hora: "17:00", cancha: "1", pareja1: "ADRI / CARLOS", pareja2: "" },
  { hora: "17:00", cancha: "2", pareja1: "RODRI / MAURI", pareja2: "" },

  { hora: "18:00", cancha: "1", pareja1: "LUQUITAS / AUGUSTO", pareja2: "RULO / CARLITOS" },
  { hora: "18:00", cancha: "2", pareja1: "MOSES / MARIANO", pareja2: "CHOCHO / VIJI" },
  { hora: "18:00", cancha: "3", pareja1: "ALVAREZ / LORO", pareja2: "GANADOR" },

  { hora: "19:00", cancha: "1", pareja1: "DALOF / FABRI", pareja2: "ENZO / DIEGO" },
  { hora: "19:00", cancha: "2", pareja1: "NICO / JAVI", pareja2: "ALEJO R / LUCAS S" },
  { hora: "19:00", cancha: "3", pareja1: "GONZA / PABLO", pareja2: "ALVAREZ / ALVAREZ" },

  { hora: "20:00", cancha: "1", pareja1: "RITA / SOL", pareja2: "GANADOR" },
  { hora: "20:00", cancha: "2", pareja1: "URI G / SANTI", pareja2: "GODOY / MATI C" },
  { hora: "20:00", cancha: "3", pareja1: "CARABAJAL / CARABAJAL", pareja2: "FABRI / JAIM" },

  { hora: "21:00", cancha: "1", pareja1: "JOVANI / PABLO", pareja2: "CANTERO / IBARRA" },
  { hora: "21:00", cancha: "2", pareja1: "PECHO / LORE", pareja2: "ANELLO / UECHI" },
  { hora: "21:00", cancha: "3", pareja1: "MERLO / LEIVA", pareja2: "SANCHEZ / GALASSI" },

  { hora: "22:00", cancha: "1", pareja1: "JUAN CRUZ / ADRI G.", pareja2: "CHOCHO / VIJI" },
  { hora: "22:00", cancha: "2", pareja1: "SAMU / LAUTA", pareja2: "MACIEL / OMEGNA" },

  { hora: "23:00", cancha: "1", pareja1: "CHATO / PABLO", pareja2: "GANADOR" },
  { hora: "23:00", cancha: "2", pareja1: "ALEX / GONZA", pareja2: "KEVIN / LUCAS" },
  { hora: "23:00", cancha: "3", pareja1: "TOLO / MATI A", pareja2: "ALEJO / AIBE" }
];


/* =========================
   CUADRO FINAL
   ========================= */

const calendarioFinal = {
  cuartos: [
    { partido: "A", local: "1RO DE LA A", visitante: "2DO DE LA B", dia: "", hora: "" },
    { partido: "B", local: "2DO DEL C", visitante: "1RO DEL D",   dia: "", hora: "" },
    { partido: "C", local: "1RO DEL C",   visitante: "2DO DEL D",   dia: "", hora: "" },
    { partido: "D", local: "2DO DE LA A", visitante: "1RO DEL B",   dia: "", hora: "" }
  ],
  semifinal: [
    { partido: "SF1", descripcion: "GANADOR DE A vs B", dia: "", hora: "" },
    { partido: "SF2", descripcion: "GANADOR DE C vs D", dia: "", hora: "" }
  ],
  final: { descripcion: "GANADORES DE SEMIFINALES", dia: "", hora: "" }
};