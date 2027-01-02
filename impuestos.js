/* Tipos generales de 2027 al comprar vivienda, revisados el 2/1/2027. Castilla y León y La Rioja: leyes nuevas sin leer, siguen los de 2026. Única copia: la leen /impuestos-comprar-vivienda/, /cuando-podre-comprar/, /comprar-en-pareja/ y /comprar-ahora-o-esperar/.
   itp: tramos [hasta, %], cada uno sobre su parte · total: el % se aplica a todo el precio · ajd: % en obra nueva; null, sin confirmar · iva: % del impuesto principal en obra nueva si no es el 10 (Melilla, IPSI; Canarias, IGIC) · igic: 1, no hay IVA (Canarias, Ceuta y Melilla)
   Fuentes, una a una, en /impuestos-comprar-vivienda/. La calculadora tiene además las rebajas en su propia tabla: si cambia un tipo aquí, cambiarlo también allí y en el CSV. */
const CA=[
{"n":"Andalucía","itp":[[null,6.75]],"total":null,"ajd":1.2,"igic":null},
{"n":"Aragón","itp":[[400000,8],[450000,8.5],[500000,9],[750000,9.5],[null,10]],"total":null,"ajd":1.45,"igic":null},
{"n":"Asturias","itp":[],"total":[[300000,8],[500000,9],[null,10]],"ajd":1.2,"igic":null},
{"n":"Illes Balears","itp":[[400000,8],[600000,9],[1000000,10],[2000000,12],[null,13]],"total":null,"ajd":1.5,"igic":null},
{"n":"Canarias","itp":[[null,6.5]],"total":null,"ajd":1,"iva":7,"igic":1},
{"n":"Cantabria","itp":[[null,9]],"total":null,"ajd":1.5,"igic":null},
{"n":"Castilla y León","itp":[[250000,8],[null,10]],"total":null,"ajd":1.5,"igic":null},
{"n":"Castilla-La Mancha","itp":[[null,9]],"total":null,"ajd":1.5,"igic":null},
{"n":"Cataluña","itp":[[600000,10],[900000,11],[1500000,12],[null,13]],"total":null,"ajd":1.5,"igic":null},
{"n":"Ceuta","itp":[[null,3]],"total":null,"ajd":null,"igic":1},
{"n":"Comunitat Valenciana","itp":[],"total":[[1000000,9],[null,11]],"ajd":1.4,"igic":null},
{"n":"Extremadura","itp":[[360000,8],[600000,10],[null,11]],"total":null,"ajd":1.5,"igic":null},
{"n":"Galicia","itp":[[null,8]],"total":null,"ajd":[[350000,1.2],[null,1.5]],"igic":null},
{"n":"La Rioja","itp":[[null,7]],"total":null,"ajd":1,"igic":null},
{"n":"Madrid","itp":[[null,6]],"total":null,"ajd":[[120000,0.4],[180000,0.5],[null,0.75]],"igic":null},
{"n":"Melilla","itp":[[null,3]],"total":null,"ajd":0.25,"iva":4,"igic":1},
{"n":"Murcia","itp":[[null,7.75]],"total":null,"ajd":1.5,"igic":null},
{"n":"Navarra","itp":[[null,6]],"total":null,"ajd":0.5,"igic":null},
{"n":"País Vasco: Álava","itp":[[null,4]],"total":null,"ajd":0,"igic":null},
{"n":"País Vasco: Bizkaia","itp":[[null,4]],"total":null,"ajd":0,"igic":null},
{"n":"País Vasco: Gipuzkoa","itp":[[null,4]],"total":null,"ajd":0,"igic":null}
];
