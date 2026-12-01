/* Structure images live in images/. */
const IMGS = {"carbazole": "images/carbazole.png?v=6", "dihydroacridine": "images/dihydroacridine.png?v=6", "furan": "images/furan.png?v=6", "imidazole": "images/imidazole.png?v=6", "indole": "images/indole.png?v=6", "isoquinoline": "images/isoquinoline.png?v=6", "piperidine": "images/piperidine.png?v=6", "pteridine": "images/pteridine.png?v=6", "purine": "images/purine.png?v=6", "pyran2H": "images/pyran2H.png?v=6", "pyran4H": "images/pyran4H.png?v=6", "pyrazolone": "images/pyrazolone.png?v=6", "pyrrole": "images/pyrrole.png?v=6", "pyrrolidine": "images/pyrrolidine.png?v=6", "quinoline": "images/quinoline.png?v=6", "thiophene": "images/thiophene.png?v=6"};

const galleryData = [["furan", "Furan", "Oxole"], ["thiophene", "Thiophene", "Thiole"], ["pyrrole", "Pyrrole", "Azole"], ["imidazole", "Imidazole", "1,3-Diazole"], ["pyran2H", "2H-Pyran", "2H-Oxin"], ["pyran4H", "4H-Pyran", "4H-Oxin"], ["indole", "Indole", "Benzo[b]pyrrole"], ["purine", "Purine", "Imidazo[4,5-d]pyrimidine"], ["quinoline", "Quinoline", "Benzo[b]pyridine"], ["isoquinoline", "Isoquinoline", "Benzo[c]pyridine"], ["pteridine", "Pteridine", "Pyrazino[2,3-d]pyrimidine"], ["carbazole", "9H-Carbazole", "Dibenzo[b,d]pyrrole"], ["dihydroacridine", "9,10-Dihydroacridine", "9,10-Dihydroacridine"], ["pyrrolidine", "Pyrrolidine", "Azolidine"], ["piperidine", "Piperidine", "Perhydroazine"]];

const commonQuizData = [
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Furan",
   "Thiophene",
   "Pyrrole",
   "4H-Pyran"
  ],
  "correct": 0,
  "hint": "Furan: 5-membered ring with one O.",
  "image": IMGS.furan
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Furan",
   "Thiophene",
   "Pyrrole",
   "Imidazole"
  ],
  "correct": 1,
  "hint": "Thiophene: 5-membered ring with one S.",
  "image": IMGS.thiophene
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Imidazole",
   "Pyrrole",
   "Pyrrolidine",
   "Furan"
  ],
  "correct": 1,
  "hint": "Pyrrole: 5-membered ring with one NH and two double bonds (unsaturated).",
  "image": IMGS.pyrrole
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Pyrrole",
   "Imidazole",
   "Indole",
   "Purine"
  ],
  "correct": 1,
  "hint": "Imidazole: 5-membered aromatic ring with two N at positions 1 and 3.",
  "image": IMGS.imidazole
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "4H-Pyran",
   "2H-Pyran",
   "Furan",
   "Piperidine"
  ],
  "correct": 1,
  "hint": "2H-Pyran: 6-membered ring with O, and the CH2 is next to the O (position 2).",
  "image": IMGS.pyran2H
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "2H-Pyran",
   "4H-Pyran",
   "Furan",
   "Piperidine"
  ],
  "correct": 1,
  "hint": "4H-Pyran: 6-membered ring with O, and the CH2 is opposite the O (position 4).",
  "image": IMGS.pyran4H
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Indole",
   "Quinoline",
   "Carbazole",
   "Purine"
  ],
  "correct": 0,
  "hint": "Indole: benzene fused to pyrrole (6 + 5 rings).",
  "image": IMGS.indole
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Pteridine",
   "Purine",
   "Indole",
   "Imidazole"
  ],
  "correct": 1,
  "hint": "Purine: pyrimidine fused to imidazole (6 + 5), with 4 N.",
  "image": IMGS.purine
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Isoquinoline",
   "Quinoline",
   "Indole",
   "Pteridine"
  ],
  "correct": 1,
  "hint": "Quinoline: benzene fused to pyridine, with N at position 1 (next to the fusion atom).",
  "image": IMGS.quinoline
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Quinoline",
   "Isoquinoline",
   "Pteridine",
   "Indole"
  ],
  "correct": 1,
  "hint": "Isoquinoline: N at position 2, one atom away from the fusion atom.",
  "image": IMGS.isoquinoline
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Purine",
   "Quinoline",
   "Pteridine",
   "Carbazole"
  ],
  "correct": 2,
  "hint": "Pteridine: two fused six-membered rings with 4 N.",
  "image": IMGS.pteridine
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "9H-Carbazole",
   "9,10-Dihydroacridine",
   "Indole",
   "Purine"
  ],
  "correct": 0,
  "hint": "9H-Carbazole: three rings (6-5-6), the N is in the middle 5-membered ring (N9).",
  "image": IMGS.carbazole
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "9H-Carbazole",
   "9,10-Dihydroacridine",
   "Quinoline",
   "Pteridine"
  ],
  "correct": 1,
  "hint": "9,10-Dihydroacridine: three 6-membered rings, CH2 at C9 and NH at N10.",
  "image": IMGS.dihydroacridine
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Pyrrole",
   "Pyrrolidine",
   "Piperidine",
   "Imidazole"
  ],
  "correct": 1,
  "hint": "Pyrrolidine: saturated 5-membered ring with NH.",
  "image": IMGS.pyrrolidine
 },
 {
  "q": "What is the common name of this structure?",
  "opts": [
   "Pyridine",
   "Pyrrolidine",
   "Piperidine",
   "4H-Pyran"
  ],
  "correct": 2,
  "hint": "Piperidine: saturated 6-membered ring with NH.",
  "image": IMGS.piperidine
 }
];

const iupacQuizData = [
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Thiole",
   "Oxole",
   "Azole",
   "1,3-Diazole"
  ],
  "correct": 1,
  "hint": "oxa (O) + ole (unsaturated 5-ring) = Oxole.",
  "image": IMGS.furan
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Thiole",
   "Oxole",
   "Azole",
   "1,2-Diazole"
  ],
  "correct": 0,
  "hint": "thia (S) + ole = Thiole.",
  "image": IMGS.thiophene
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Oxole",
   "Azole",
   "Thiole",
   "1,2-Diazole"
  ],
  "correct": 1,
  "hint": "aza (N) + ole = Azole.",
  "image": IMGS.pyrrole
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "1,2-Diazole",
   "1,3-Diazole",
   "1,2,5-Oxadiazole",
   "Azole"
  ],
  "correct": 1,
  "hint": "Two N at positions 1 and 3: 1,3-Diazole.",
  "image": IMGS.imidazole
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "4H-Oxin",
   "2H-Oxin",
   "3H-Oxin",
   "6H-Oxin"
  ],
  "correct": 1,
  "hint": "6-ring with O = Oxin; the CH2 is at position 2: 2H-Oxin.",
  "image": IMGS.pyran2H
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "2H-Oxin",
   "3H-Oxin",
   "4H-Oxin",
   "6H-Oxin"
  ],
  "correct": 2,
  "hint": "Same skeleton, CH2 at position 4: 4H-Oxin.",
  "image": IMGS.pyran4H
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Benzo[b]pyrrole",
   "Benzo[c]pyrrole",
   "Benzo[a]pyrrole",
   "Dibenzo[b,d]pyrrole"
  ],
  "correct": 0,
  "hint": "Benzene fused on the b bond of pyrrole: Benzo[b]pyrrole.",
  "image": IMGS.indole
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Imidazo[4,5-d]pyrimidine",
   "Pyrazino[2,3-d]pyrimidine",
   "Imidazo[4,5-b]pyrimidine",
   "Pyrido[2,3-d]pyrimidine"
  ],
  "correct": 0,
  "hint": "Imidazole fused on the d bond of pyrimidine: Imidazo[4,5-d]pyrimidine.",
  "image": IMGS.purine
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Benzo[c]pyridine",
   "Benzo[b]pyridine",
   "Benzo[a]pyridine",
   "Dibenzo[b,e]pyridine"
  ],
  "correct": 1,
  "hint": "Quinoline = Benzo[b]pyridine.",
  "image": IMGS.quinoline
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Benzo[b]pyridine",
   "Benzo[c]pyridine",
   "Benzo[a]pyridine",
   "Benzo[d]pyridine"
  ],
  "correct": 1,
  "hint": "Isoquinoline = Benzo[c]pyridine.",
  "image": IMGS.isoquinoline
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Pyrazino[2,3-d]pyrimidine",
   "Imidazo[4,5-d]pyrimidine",
   "Pyrazino[2,3-b]pyrimidine",
   "Pyrimido[4,5-b]pyrimidine"
  ],
  "correct": 0,
  "hint": "Pyrazine fused on the d bond of pyrimidine: Pyrazino[2,3-d]pyrimidine.",
  "image": IMGS.pteridine
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Dibenzo[b,d]pyrrole",
   "Dibenzo[b,e]pyrrole",
   "Benzo[b]pyrrole",
   "Dibenzo[c,e]pyrrole"
  ],
  "correct": 0,
  "hint": "Two benzene rings on the b and d bonds of pyrrole: Dibenzo[b,d]pyrrole.",
  "image": IMGS.carbazole
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "9,10-Dihydroacridine",
   "5,10-Dihydroacridine",
   "9H-Acridine",
   "1,2,3,4-Tetrahydroacridine"
  ],
  "correct": 0,
  "hint": "Acridine with C9 and N10 saturated: 9,10-Dihydroacridine.",
  "image": IMGS.dihydroacridine
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Oxazolidine",
   "Azolidine",
   "Thiazolidine",
   "1,3-Diazolidine"
  ],
  "correct": 1,
  "hint": "Saturated 5-ring with N: aza + olidine = Azolidine.",
  "image": IMGS.pyrrolidine
 },
 {
  "q": "What is the IUPAC (Hantzsch-Widman) name of this structure?",
  "opts": [
   "Azine",
   "Perhydroazine",
   "1,3-Diazine",
   "1,4-Diazine"
  ],
  "correct": 1,
  "hint": "Saturated 6-ring with N: perhydro + azine = Perhydroazine.",
  "image": IMGS.piperidine
 }
];

const examQuizData = [
 {
  "q": "The common name of this compound is:",
  "opts": [
   "Furan",
   "Thiophene",
   "Pyrrole",
   "4H-Pyran"
  ],
  "correct": 0,
  "hint": "A five-membered aromatic ring with one O is furan.",
  "image": IMGS.furan
 },
 {
  "q": "The IUPAC (Hantzsch-Widman) name of this compound is:",
  "opts": [
   "Oxole",
   "Thiole",
   "1,3-Diazole",
   "Azole"
  ],
  "correct": 2,
  "hint": "Two N at positions 1 and 3 in a 5-membered aromatic ring: 1,3-Diazole (imidazole).",
  "image": IMGS.imidazole
 },
 {
  "q": "The IUPAC (Hantzsch-Widman) name of this compound is:",
  "opts": [
   "2H-Oxin",
   "3H-Oxin",
   "4H-Oxin",
   "6H-Oxin"
  ],
  "correct": 2,
  "hint": "The CH2 is opposite the O, at position 4: 4H-Oxin (4H-pyran).",
  "image": IMGS.pyran4H
 },
 {
  "q": "The IUPAC name of this compound is:",
  "opts": [
   "Benzo[a]pyridine",
   "Benzo[b]pyridine",
   "Benzo[c]pyridine",
   "Benzo[d]pyridine"
  ],
  "correct": 1,
  "hint": "Quinoline = Benzo[b]pyridine.",
  "image": IMGS.quinoline
 },
 {
  "q": "The number of nitrogen atoms in this compound is:",
  "opts": [
   "2",
   "3",
   "4",
   "5"
  ],
  "correct": 2,
  "hint": "Purine has 4 N: at positions 1, 3, 7 and 9.",
  "image": IMGS.purine
 },
 {
  "q": "In this compound, the nitrogen atom is at position:",
  "opts": [
   "1",
   "2",
   "3",
   "4"
  ],
  "correct": 1,
  "hint": "Isoquinoline carries its N at position 2, one atom away from the fusion.",
  "image": IMGS.isoquinoline
 },
 {
  "q": "Furan is composed of:",
  "opts": [
   "A five-membered aromatic ring containing one oxygen",
   "A six-membered aromatic ring containing one oxygen",
   "A five-membered aromatic ring containing one nitrogen",
   "A five-membered saturated ring containing one oxygen"
  ],
  "correct": 0,
  "hint": "Furan: 5-membered, aromatic, one O."
 },
 {
  "q": "Indole is composed of:",
  "opts": [
   "Benzene fused with pyrrole",
   "Benzene fused with pyridine",
   "Benzene fused with furan",
   "Two fused pyrrole rings"
  ],
  "correct": 0,
  "hint": "Indole = benzo[b]pyrrole (6 + 5 rings)."
 },
 {
  "q": "Purine is composed of:",
  "opts": [
   "Pyrimidine fused with imidazole",
   "Pyridine fused with pyrrole",
   "Benzene fused with imidazole",
   "Pyrimidine fused with pyrazine"
  ],
  "correct": 0,
  "hint": "Pyrimidine (6) + imidazole (5), together carrying 4 N."
 },
 {
  "q": "Carbazole is composed of:",
  "opts": [
   "Two benzene rings fused with pyrrole",
   "Two benzene rings fused with pyridine",
   "Benzene fused with indole",
   "Three fused pyrrole rings"
  ],
  "correct": 0,
  "hint": "Carbazole = dibenzo[b,d]pyrrole: three rings (6-5-6) with N in the middle ring."
 },
 {
  "q": "Quinoline is composed of:",
  "opts": [
   "Benzene fused with pyridine",
   "Benzene fused with pyrrole",
   "Two fused pyridine rings",
   "Pyridine fused with pyrimidine"
  ],
  "correct": 0,
  "hint": "Quinoline = benzo[b]pyridine: benzene + pyridine, with N at position 1."
 },
 {
  "q": "Isoquinoline is composed of:",
  "opts": [
   "Benzene fused with pyridine, with N at position 2",
   "Benzene fused with pyridine, with N at position 1",
   "Benzene fused with pyrrole, with N at position 2",
   "Two fused pyridine rings"
  ],
  "correct": 0,
  "hint": "Same parts as quinoline (benzene + pyridine) but the N sits at position 2, one atom away from the fusion."
 },
 {
  "q": "Pteridine is composed of:",
  "opts": [
   "Pyrimidine fused with pyrazine",
   "Pyrimidine fused with imidazole",
   "Two fused pyridine rings",
   "Benzene fused with pyrazine"
  ],
  "correct": 0,
  "hint": "Pteridine = pyrazino[2,3-d]pyrimidine: two fused 6-membered rings with 4 N at 1, 3, 5 and 8. (Pyrimidine + imidazole is purine.)"
 },
 {
  "q": "9,10-Dihydroacridine is composed of:",
  "opts": [
   "Three fused six-membered rings, with CH2 at C9 and NH at N10 in the middle ring",
   "Three fused rings (6-5-6) with N in the five-membered middle ring",
   "Two benzene rings fused with a fully aromatic pyridine ring",
   "Benzene fused with quinoline"
  ],
  "correct": 0,
  "hint": "It is the acridine skeleton (benzene + pyridine + benzene) saturated at C9 and N10. The 6-5-6 option describes carbazole."
 },
 {
  "q": "The product of the reaction between hydrazine hydrate and ethyl acetoacetate is:",
  "opts": [
   "3-methyl-1H-pyrazol-5(4H)-one",
   "5-methyl-1H-pyrazol-3(2H)-one",
   "3-methyl-1H-pyrazol-3(2H)-one",
   "1-methyl-1H-pyrazol-5(4H)-one"
  ],
  "correct": 0,
  "hint": "Ethyl acetoacetate is a beta-keto ester; with hydrazine it cyclizes to 3-methyl-1H-pyrazol-5(4H)-one. The product is amphoteric, with the acidic character dominant (the anion is stabilized by resonance).",
  "image": IMGS.pyrazolone
 },
 {
  "q": "In the pyrazolone preparation, hydrazine hydrate is added gradually (dropwise) because:",
  "opts": [
   "The reaction is exothermic and hydrazine fumes are toxic",
   "Hydrazine is insoluble in ethanol",
   "Slow addition prevents the product from crystallizing",
   "Ethyl acetoacetate evaporates on fast addition"
  ],
  "correct": 0,
  "hint": "The reaction gives off heat and hydrazine fumes are toxic, so it is added dropwise to the stirred solution."
 },
 {
  "q": "The limiting reagent in the pyrazolone preparation is:",
  "opts": [
   "Ethyl acetoacetate, because the hydrazine hydrate used is only 80%",
   "Hydrazine hydrate, because it is used in the smaller volume",
   "Ethanol, because it is the solvent",
   "Neither; both are exactly equivalent"
  ],
  "correct": 0,
  "hint": "Both are taken as 0.02 mol, but hydrazine hydrate is 80%, so ethyl acetoacetate limits the yield."
 },
 {
  "q": "In this reaction, hydrazine attacks:",
  "opts": [
   "The ketone carbonyl, because the ester carbonyl is deactivated by resonance",
   "The ester carbonyl, because it is more reactive",
   "Both carbonyls at the same rate",
   "The ethoxy group first"
  ],
  "correct": 0,
  "hint": "The ester C=O is deactivated by resonance with the OEt group, so the free ketone carbonyl is attacked."
 },
 {
  "q": "The pyrazolone product is confirmed by a melting point of:",
  "opts": [
   "215-217 C, and a range wider than 2 degrees means the sample is impure",
   "190-192 C",
   "150-152 C",
   "98-100 C"
  ],
  "correct": 0,
  "hint": "Reported mp is 215-217 C. A range wider than 2 degrees = impure; 190-192 C is not your product."
 }
];
