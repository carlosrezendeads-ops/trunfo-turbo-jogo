// Trunfo Turbo — as 40 cartas de Velozes e Furiosos.
// Fontes e níveis em ficha-do-jogo.md. Atributos: [potência cv, torque kgfm, vel. máx km/h, 0-100 s, peso kg, valor mil US$]
// "e" = índices dos atributos que são estimativa (aparecem com ≈ na carta).
// Grupo A vence a Super Trunfo. Vilão = v:1.
const ATRIB = [
  { n: 'Potência', u: 'cv', maior: true },
  { n: 'Torque', u: 'kgfm', maior: true },
  { n: 'Velocidade máx.', u: 'km/h', maior: true },
  { n: '0 a 100 km/h', u: 's', maior: false },
  { n: 'Peso', u: 'kg', maior: false },
  { n: 'Valor', u: '', maior: true },
];

const DONOS = {
  dom: ['Dom Toretto', 'DT', '#b3121b'], brian: ["Brian O'Conner", 'BO', '#1f5fbf'], letty: ['Letty Ortiz', 'LO', '#7a2bbf'],
  mia: ['Mia Toretto', 'MT', '#c2185b'], han: ['Han Lue', 'HL', '#e06a00'], roman: ['Roman Pearce', 'RP', '#2e7d32'],
  tej: ['Tej Parker', 'TP', '#b8860b'], gisele: ['Gisele', 'GY', '#00838f'], hobbs: ['Luke Hobbs', 'LH', '#4e342e'],
  sean: ['Sean Boswell', 'SB', '#1565c0'], shaw: ['Deckard Shaw', 'DS', '#37474f'],
  tran: ['Johnny Tran', 'JT', '#212121'], dk: ['Takashi "DK"', 'DK', '#2b2b2b'], owen: ['Owen Shaw', 'OS', '#263238'],
  fenix: ['Fenix Calderon', 'FC', '#33691e'], jakob: ['Jakob Toretto', 'JK', '#424242'], dante: ['Dante Reyes', 'DR', '#4a148c'],
};

const F = {
  f1: ['Velozes e Furiosos', '2001'], f2: ['+ Velozes + Furiosos', '2003'], f3: ['Desafio em Tóquio', '2006'],
  f4: ['Velozes e Furiosos 4', '2009'], f5: ['Velozes e Furiosos 5', '2011'], f6: ['Velozes e Furiosos 6', '2013'],
  f7: ['Velozes e Furiosos 7', '2015'], f8: ['Velozes e Furiosos 8', '2017'], f9: ['Velozes e Furiosos 9', '2021'],
  f10: ['Velozes e Furiosos X', '2023'], hs: ['Hobbs & Shaw', '2019'],
};

// id, código, carro, dono, filme, atributos, estimados, extras
const CARTAS = [
  ['charger-dom', 'ST', 'Dodge Charger R/T 1970', 'dom', 'f1', [380, 66.4, 220, 6.4, 1770, 106], '2345', { st: 1 }],
  ['lykan-dom', '1A', 'Lykan HyperSport', 'dom', 'f7', [750, 97.9, 395, 2.8, 1380, 3400], '3'],
  ['veyron-roman', '2A', 'Bugatti Veyron', 'roman', 'f7', [1001, 127.5, 407, 2.5, 1888, 2200], '5'],
  ['koenigsegg-tej', '3A', 'Koenigsegg CCXR', 'tej', 'f5', [1032, 107, 400, 3.1, 1280, 3000], '012345'],
  ['720s-shaw', '4A', 'McLaren 720S', 'shaw', 'hs', [720, 78.5, 341, 2.9, 1419, 230], '15'],
  ['gtr-brian', '5A', 'Nissan GT-R R35', 'brian', 'f6', [485, 60, 315, 3.6, 1740, 75], '345'],
  ['daytona-dom', '1B', 'Dodge Charger Daytona 1969', 'dom', 'f6', [380, 66.4, 240, 6, 1700, 400], '2345'],
  ['chevelle-dom', '2B', 'Chevrolet Chevelle SS 1970', 'dom', 'f4', [456, 69.1, 210, 6.1, 1720, 90], '012345'],
  ['gnx-dom', '3B', 'Buick GNX 1987', 'dom', 'f4', [280, 49.8, 200, 5.5, 1600, 200], '012345'],
  ['impala61-dom', '4B', 'Chevrolet Impala 1961', 'dom', 'f8', [365, 56.6, 200, 7.8, 1650, 60], '012345'],
  ['rx7-dom', '5B', 'Mazda RX-7 FD 1993', 'dom', 'f1', [255, 30, 250, 5.3, 1260, 41], '12345'],
  ['supra-brian', '1C', 'Toyota Supra MK4', 'brian', 'f1', [324, 43.6, 250, 5.1, 1570, 102], '012345'],
  ['eclipse-brian', '2C', 'Mitsubishi Eclipse 1995', 'brian', 'f1', [142, 17.9, 200, 9, 1270, 15], '012345'],
  ['r34-brian', '3C', 'Nissan Skyline GT-R R34', 'brian', 'f2', [280, 40, 250, 5.2, 1560, 140], '012345'],
  ['gt3rs-brian', '4C', 'Porsche 911 GT3 RS', 'brian', 'f5', [381, 36.2, 306, 4.4, 1360, 250], '012345'],
  ['escort-brian', '5C', 'Ford Escort RS1600', 'brian', 'f6', [117, 15.5, 182, 8.9, 880, 90], '235'],
  ['240sx-letty', '1D', 'Nissan 240SX 1997', 'letty', 'f1', [157, 22, 210, 8, 1270, 20], '012345'],
  ['jensen-letty', '2D', 'Jensen Interceptor 1971', 'letty', 'f6', [335, 58, 215, 7.3, 1590, 80], '01235'],
  ['barracuda-letty', '3D', 'Plymouth Barracuda 1970', 'letty', 'f7', [340, 58.8, 200, 7, 1600, 60], '2345'],
  ['rallyfighter-letty', '4D', 'Local Motors Rally Fighter', 'letty', 'f8', [436, 58.6, 210, 4.9, 1720, 100], '235'],
  ['integra-mia', '5D', 'Acura Integra GS-R 1994', 'mia', 'f1', [172, 16, 220, 7.5, 1200, 25], '012345'],
  ['nsx-mia', '1E', 'Acura NSX 2003', 'mia', 'f4', [294, 31, 280, 5, 1370, 110], '2345'],
  ['rx7veilside-han', '2E', 'Mazda RX-7 VeilSide', 'han', 'f3', [280, 30, 250, 5.3, 1280, 60], '012345'],
  ['silvia-han', '3E', 'Nissan Silvia S15', 'han', 'f3', [250, 28, 240, 5.5, 1250, 45], '012345'],
  ['spyder-roman', '4E', 'Mitsubishi Eclipse Spyder', 'roman', 'f2', [213, 28.2, 220, 7.6, 1500, 10], '12345'],
  ['camaro-roman', '5E', 'Chevrolet Camaro Z28 1967', 'roman', 'f7', [294, 39.8, 200, 6.7, 1500, 120], '012345'],
  ['nsx-tej', '1F', 'Acura NSX 2000', 'tej', 'f2', [294, 31, 280, 5, 1370, 110], '2345'],
  ['lucra-tej', '2F', 'Lucra LC470', 'tej', 'f6', [513, 64.3, 290, 3.5, 1043, 150], '012345'],
  ['cayman-gisele', '3F', 'Porsche Cayman TechArt', 'gisele', 'f4', [299, 34.7, 275, 5.4, 1340, 40], '012345'],
  ['gurkha-hobbs', '4F', 'Gurkha blindado', 'hobbs', 'f5', [300, 89, 145, 12, 7000, 300], '012345'],
  ['iceram-hobbs', '5F', 'Dodge Ram do gelo', 'hobbs', 'f8', [355, 89.9, 160, 9, 3400, 70], '2345'],
  ['mustang-sean', '1G', 'Ford Mustang Fastback 1967', 'sean', 'f3', [324, 58, 195, 7, 1450, 75], '012345'],
  ['evo-sean', '2G', 'Mitsubishi Lancer Evo IX', 'sean', 'f3', [286, 40, 250, 4.9, 1400, 40], '012345'],
  ['db9-shaw', '3G', 'Aston Martin DB9', 'shaw', 'f7', [456, 58.1, 300, 4.9, 1760, 50], '35'],
  ['s2000-tran', '4G', 'Honda S2000', 'tran', 'f1', [240, 21.2, 240, 6.2, 1274, 30], '01235', { v: 1 }],
  ['350z-dk', '5G', 'Nissan 350Z', 'dk', 'f3', [291, 37.9, 250, 5.8, 1440, 15], '2345', { v: 1 }],
  ['flipcar-owen', '1H', 'Flip car', 'owen', 'f6', [440, 59, 200, 4.5, 1200, 150], '012345', { v: 1 }],
  ['torino-fenix', '2H', 'Ford Gran Torino 1972', 'fenix', 'f4', [251, 39, 190, 8.5, 1600, 35], '012345', { v: 1 }],
  ['mustang-jakob', '3H', 'Ford Mustang GT 1992', 'jakob', 'f9', [228, 41.5, 225, 6.5, 1430, 20], '012345', { v: 1 }],
  ['impala66-dante', '4H', 'Chevrolet Impala 1966', 'dante', 'f10', [395, 63.6, 200, 7, 1750, 50], '012345', { v: 1 }],
].map(([id, cod, nome, dono, filme, a, e, x = {}]) => ({ id, cod, nome, dono, filme, a, e, st: !!x.st, v: !!x.v, grupoA: cod.endsWith('A') }));

const CARTA = Object.fromEntries(CARTAS.map(c => [c.id, c]));
