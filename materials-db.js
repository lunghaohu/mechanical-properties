window.MATERIALS_DB = [
  {
    id: "aluminum-6061-t6",
    name: "Aluminum 6061-T6",
    group: "Metal",
    classification: "Alloy",
    family: "Aluminum Alloy",
    aliases: ["6061", "6061 t6", "aa 6061-t6", "al 6061 t6", "aluminum 6061"],
    featured: true,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Aluminum 6061-T6; 6061-T651",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?matguid=b8d536e0b9b54bd7b69e4124d8f1d20a",
    properties: {
      tensileStrength: { value: "310 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "29.0 MPa*sqrt(m)", note: "KIC, TL orientation" },
      youngsModulus: { value: "68.9 GPa", note: "Modulus of elasticity" },
      poissonsRatio: { value: "0.33", note: "Typical for 6061-T6 aluminum" }
    },
    numeric: {
      tensileStrengthMpa: 310,
      yieldStrengthMpa: 276,
      modulusGpa: 68.9,
      poissonRatio: 0.33,
      fractureStrain: 0.12
    },
    curveNote: "Ductile aluminum alloy with a clear elastic region, moderate strain hardening, and a short necking stage before fracture."
  },
  {
    id: "aluminum-7075-t6",
    name: "Aluminum 7075-T6",
    group: "Metal",
    classification: "Alloy",
    family: "Aluminum Alloy",
    aliases: ["7075", "7075 t6", "aa 7075-t6", "al 7075 t6", "aluminum 7075"],
    featured: true,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Aluminum 7075-T6; 7075-T651",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?matguid=4f19a42be94546b686bbf43f79c51b7d",
    properties: {
      tensileStrength: { value: "572 MPa", note: "AA typical ultimate tensile strength at 24 C" },
      fractureToughness: { value: "24.2 MPa*sqrt(m)", note: "T651 plate, T-L average" },
      youngsModulus: { value: "71.7 GPa", note: "AA typical modulus of elasticity" },
      poissonsRatio: { value: "0.33", note: "Typical value from the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 572,
      yieldStrengthMpa: 503,
      modulusGpa: 71.7,
      poissonRatio: 0.33,
      fractureStrain: 0.11
    },
    curveNote: "High-strength aerospace aluminum with a steeper elastic slope than 6061 and a shorter ductile tail before failure."
  },
  {
    id: "stainless-304",
    name: "304 Stainless Steel",
    group: "Metal",
    classification: "Alloy",
    family: "Stainless Steel",
    aliases: ["304", "aisi 304", "stainless steel 304", "uns s30400"],
    featured: true,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: 304 Stainless Steel",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?MatGUID=abc4415b0f8b490387e3c922237098da",
    properties: {
      tensileStrength: { value: "505 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "Not listed", note: "The selected MatWeb sheet does not show fracture toughness" },
      youngsModulus: { value: "193 GPa", note: "Modulus of elasticity" },
      poissonsRatio: { value: "0.29", note: "Typical value from the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 505,
      yieldStrengthMpa: 215,
      modulusGpa: 193,
      poissonRatio: 0.29,
      fractureStrain: 0.7
    },
    curveNote: "Austenitic stainless steel with a low yield onset, strong work hardening, and large elongation before fracture."
  },
  {
    id: "aisi-4140-steel",
    name: "AISI 4140 Steel",
    group: "Metal",
    classification: "Alloy",
    family: "Low Alloy Steel",
    aliases: ["4140", "4140 steel", "aisi 4140"],
    featured: false,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: AISI 4140 Steel, normalized at 870 C, air cooled, 25 mm round",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?MatGUID=8b43d8b59e4140b88ef666336ba7371a",
    properties: {
      tensileStrength: { value: "1020 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "Not listed", note: "This MatWeb entry does not report fracture toughness" },
      youngsModulus: { value: "205 GPa", note: "Typical modulus for steel" },
      poissonsRatio: { value: "0.29", note: "Calculated in the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 1020,
      yieldStrengthMpa: 655,
      modulusGpa: 205,
      poissonRatio: 0.29,
      fractureStrain: 0.177
    },
    curveNote: "Heat-treatable alloy steel with a steep elastic slope and a shorter plastic range than austenitic stainless steels."
  },
  {
    id: "aisi-4340-steel",
    name: "AISI 4340 Steel",
    group: "Metal",
    classification: "Alloy",
    family: "Low Alloy Steel",
    aliases: ["4340", "4340 steel", "aisi 4340", "e4340"],
    featured: false,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: AISI 4340 Steel, normalized, 25 mm round",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/DataSheet.aspx?MatGUID=fd2df45bffa54018b54989bc14092d9f",
    properties: {
      tensileStrength: { value: "1282 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "Not listed", note: "The selected MatWeb sheet does not show fracture toughness" },
      youngsModulus: { value: "200 GPa", note: "Modulus of elasticity" },
      poissonsRatio: { value: "0.29", note: "Typical for steel in the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 1282,
      yieldStrengthMpa: 862,
      modulusGpa: 200,
      poissonRatio: 0.29,
      fractureStrain: 0.122
    },
    curveNote: "High-strength low-alloy steel with a high yield level, limited ductile extension, and a strong work-hardening section."
  },
  {
    id: "ti-6al-4v",
    name: "Ti-6Al-4V",
    group: "Metal",
    classification: "Alloy",
    family: "Titanium Alloy",
    aliases: ["ti6al4v", "grade 5 titanium", "titanium ti-6al-4v", "ti-6al-4v grade 5"],
    featured: true,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Titanium Ti-6Al-4V (Grade 5), Annealed Bar",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?MatGUID=10d463eb3d3d4ff48fc57e0ad1037434",
    properties: {
      tensileStrength: { value: "900 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "42.9 MPa*sqrt(m)", note: "Grade 5 STA sheet value" },
      youngsModulus: { value: "114 GPa", note: "Average of tension and compression" },
      poissonsRatio: { value: "0.33", note: "Typical value for the selected datasheet family" }
    },
    numeric: {
      tensileStrengthMpa: 900,
      yieldStrengthMpa: 830,
      modulusGpa: 114,
      poissonRatio: 0.33,
      fractureStrain: 0.1
    },
    curveNote: "Grade 5 titanium combines high strength with modest ductility, so the curve rises steeply and fractures after limited plastic strain."
  },
  {
    id: "magnesium-az31b-f",
    name: "Magnesium AZ31B-F",
    group: "Metal",
    classification: "Alloy",
    family: "Magnesium Alloy",
    aliases: ["az31b", "az31b-f", "magnesium az31b", "az31"],
    featured: false,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Magnesium AZ31B-F, Extruded Solid Shapes",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?matguid=5a005487e02e4e18b894b7867c3772f4",
    properties: {
      tensileStrength: { value: "260 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "Not listed", note: "This MatWeb entry does not report fracture toughness" },
      youngsModulus: { value: "45.0 GPa", note: "Tensile modulus" },
      poissonsRatio: { value: "0.35", note: "Typical value from the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 260,
      yieldStrengthMpa: 200,
      modulusGpa: 45,
      poissonRatio: 0.35,
      fractureStrain: 0.15
    },
    curveNote: "Extruded AZ31B shows a relatively low elastic slope, moderate yield stress, and useful but limited ductility."
  },
  {
    id: "copper-c11000",
    name: "Copper C11000",
    group: "Metal",
    classification: "Pure element",
    family: "Copper",
    aliases: ["c11000", "copper", "etp copper", "uns c11000"],
    featured: true,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Electrolytic Tough Pitch Copper, UNS C11000, H04 Temper, Rod",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?matguid=79a900a377fa4148b21828943b6d42d5",
    properties: {
      tensileStrength: { value: "310-379 MPa", note: "Reported range depends on product thickness and temper" },
      fractureToughness: { value: "Not listed", note: "The selected MatWeb sheet does not show fracture toughness" },
      youngsModulus: { value: "117 GPa", note: "Tensile modulus" },
      poissonsRatio: { value: "0.33", note: "Calculated value in the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 345,
      yieldStrengthMpa: 276,
      modulusGpa: 117,
      poissonRatio: 0.33,
      fractureStrain: 0.2
    },
    curveNote: "Copper shows a smooth transition from elasticity into plastic flow with steady strain hardening and substantial elongation."
  },
  {
    id: "cartridge-brass-c26000",
    name: "Cartridge Brass C26000",
    group: "Metal",
    classification: "Alloy",
    family: "Copper Alloy",
    aliases: ["c26000", "260 brass", "cartridge brass", "uns c26000"],
    featured: false,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Cartridge Brass, UNS C26000, H01 Temper wire",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/DataSheet.aspx?MatGUID=37cf6059082f42c780ed6f798aa71029",
    properties: {
      tensileStrength: { value: "485 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "Not listed", note: "This MatWeb entry does not report fracture toughness" },
      youngsModulus: { value: "110 GPa", note: "Modulus of elasticity" },
      poissonsRatio: { value: "0.375", note: "Typical value from the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 485,
      yieldStrengthMpa: 395,
      modulusGpa: 110,
      poissonRatio: 0.375,
      fractureStrain: 0.2
    },
    curveNote: "Cold-worked brass responds with a relatively high yield point, compact plastic region, and moderate ductile extension."
  },
  {
    id: "beryllium-copper-c82510",
    name: "Beryllium Copper C82510",
    group: "Metal",
    classification: "Alloy",
    family: "Copper Alloy",
    aliases: ["beryllium copper", "c82510", "be-cu", "be copper"],
    featured: false,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Beryllium Copper 21C UNS C82510 Casting Alloy Solution Treated and Aged",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://apm.matweb.com/search/DataSheet.aspx?MatGUID=cb8cb9da195340feb502547eb94f8602",
    properties: {
      tensileStrength: { value: "1105 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "Not listed", note: "The selected MatWeb sheet does not show fracture toughness" },
      youngsModulus: { value: "128 GPa", note: "Modulus of elasticity" },
      poissonsRatio: { value: "0.30", note: "Typical value from the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 1105,
      yieldStrengthMpa: 1035,
      modulusGpa: 128,
      poissonRatio: 0.3,
      fractureStrain: 0.01
    },
    curveNote: "Aged beryllium copper behaves like a very high-strength copper alloy with little plastic extension before fracture."
  },
  {
    id: "silicon-carbide",
    name: "Silicon Carbide",
    group: "Ceramic",
    classification: "Compound",
    family: "Non-oxide Ceramic",
    aliases: ["sic", "alpha sic", "silicon carbide alpha sic"],
    featured: true,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Silicon Carbide, Alpha SiC",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?MatGUID=dd2598e783ba4457845586b58c8ea9fb",
    properties: {
      tensileStrength: { value: "Not listed", note: "The selected Alpha SiC sheet emphasizes compressive rather than tensile strength" },
      fractureToughness: { value: "4.60 MPa*sqrt(m)", note: "Sintered Alpha SiC" },
      youngsModulus: { value: "410 GPa", note: "Sintered Alpha SiC" },
      poissonsRatio: { value: "0.14", note: "Sintered Alpha SiC" }
    },
    numeric: {
      tensileStrengthMpa: 380,
      yieldStrengthMpa: null,
      modulusGpa: 410,
      poissonRatio: 0.14,
      fractureStrain: 0.0011
    },
    brittle: true,
    curveNote: "Silicon carbide is modeled as nearly linear elastic to sudden fracture, which is typical brittle ceramic behavior."
  },
  {
    id: "alumina-99-5",
    name: "Alumina 99.5%",
    group: "Ceramic",
    classification: "Compound",
    family: "Oxide Ceramic",
    aliases: ["alumina", "al2o3", "alpha alumina", "99.5 alumina", "aluminum oxide"],
    featured: false,
    sourceKind: "datasheet",
    sourceLabel: "MatWeb: Alumina, alpha Al2O3, 99.5%",
    sourceNote: "Curated from a specific MatWeb datasheet entry.",
    matwebUrl: "https://www.matweb.com/search/datasheet.aspx?matguid=0654701067d147e88e8a38c646dda195&n=1",
    properties: {
      tensileStrength: { value: "260 MPa", note: "Ultimate tensile strength" },
      fractureToughness: { value: "4.00 MPa*sqrt(m)", note: "Reported for 99.5% alumina" },
      youngsModulus: { value: "370 GPa", note: "Modulus of elasticity" },
      poissonsRatio: { value: "0.22", note: "Typical value from the referenced sheet" }
    },
    numeric: {
      tensileStrengthMpa: 260,
      yieldStrengthMpa: null,
      modulusGpa: 370,
      poissonRatio: 0.22,
      fractureStrain: 0.0012
    },
    brittle: true,
    curveNote: "Dense alumina is treated as a brittle ceramic with almost entirely elastic strain before catastrophic fracture."
  },
  {
    id: "polycarbonate-uv",
    name: "Polycarbonate, UV Stabilized",
    group: "Polymer",
    classification: "Polymer family",
    family: "Thermoplastic",
    aliases: ["polycarbonate", "pc", "uv stabilized polycarbonate"],
    featured: false,
    sourceKind: "overview",
    sourceLabel: "MatWeb overview: Polycarbonate, UV Stabilized",
    sourceNote: "Values are MatWeb category averages across many grades, not a single product datasheet.",
    matwebUrl: "https://www.matweb.com/search/DataSheet.aspx?MatGUID=727886aabed74000a494c638b0f23b6a",
    properties: {
      tensileStrength: { value: "66.6 MPa", note: "Average ultimate tensile strength from MatWeb overview data" },
      fractureToughness: { value: "Not listed", note: "Fracture toughness is not reported in the overview snippet" },
      youngsModulus: { value: "2.41 GPa", note: "Average modulus of elasticity from MatWeb overview data" },
      poissonsRatio: { value: "0.332", note: "Average Poisson ratio from MatWeb overview data" }
    },
    numeric: {
      tensileStrengthMpa: 66.6,
      yieldStrengthMpa: 63.3,
      modulusGpa: 2.41,
      poissonRatio: 0.332,
      fractureStrain: 0.88
    },
    curveNote: "Polycarbonate has a shallow elastic slope compared with metals, yields early, and can extend through large plastic strains."
  },
  {
    id: "acrylic-extruded",
    name: "Acrylic, Extruded",
    group: "Polymer",
    classification: "Polymer family",
    family: "Thermoplastic",
    aliases: ["acrylic", "pmma", "extruded acrylic", "acrylic extruded"],
    featured: false,
    sourceKind: "overview",
    sourceLabel: "MatWeb overview: Acrylic, Extruded",
    sourceNote: "Values are MatWeb category averages across many grades, not a single product datasheet.",
    matwebUrl: "https://www.matweb.com/search/datasheet_print.aspx?matguid=632572aeef2a4224b5ac8fbd4f1b6f77",
    properties: {
      tensileStrength: { value: "62.0 MPa", note: "Average ultimate tensile strength from MatWeb overview data" },
      fractureToughness: { value: "Not listed", note: "Fracture toughness is not reported in the overview snippet" },
      youngsModulus: { value: "2.67 GPa", note: "Average modulus of elasticity from MatWeb overview data" },
      poissonsRatio: { value: "0.402", note: "Average Poisson ratio from MatWeb overview data" }
    },
    numeric: {
      tensileStrengthMpa: 62,
      yieldStrengthMpa: 64.3,
      modulusGpa: 2.67,
      poissonRatio: 0.402,
      fractureStrain: 0.161
    },
    curveNote: "Extruded acrylic behaves as a relatively stiff but brittle thermoplastic with limited elongation before fracture."
  },
  {
    id: "nylon-6-unreinforced",
    name: "Nylon 6, Unreinforced",
    group: "Polymer",
    classification: "Polymer family",
    family: "Thermoplastic",
    aliases: ["nylon 6", "pa6", "polyamide 6", "nylon"],
    featured: false,
    sourceKind: "overview",
    sourceLabel: "MatWeb overview: Nylon 6, Unreinforced",
    sourceNote: "Values are MatWeb category averages across many grades, not a single product datasheet.",
    matwebUrl: "https://www.matweb.com/search/DataSheet.aspx?MatGUID=fb48404b7e04433bb3ee3d2a0af922ff",
    properties: {
      tensileStrength: { value: "67.0 MPa", note: "Average ultimate tensile strength from MatWeb overview data" },
      fractureToughness: { value: "Not listed", note: "Fracture toughness is not reported in the overview snippet" },
      youngsModulus: { value: "2.64 GPa", note: "Average modulus of elasticity from MatWeb overview data" },
      poissonsRatio: { value: "0.349", note: "Average Poisson ratio from MatWeb overview data" }
    },
    numeric: {
      tensileStrengthMpa: 67,
      yieldStrengthMpa: 63.8,
      modulusGpa: 2.64,
      poissonRatio: 0.349,
      fractureStrain: 0.64
    },
    curveNote: "Unreinforced PA6 is modeled as a compliant thermoplastic with early yielding and a long, ductile plastic region."
  }
];
