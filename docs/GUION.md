# Guion y diseño de juego: «Desconexión»

Versión 1.2 (2026-12-20): el navegante se elige por votación. Sin anécdotas por ahora; Hugo puede añadir matices en las iteraciones finales.

> ⚠️ Contiene todas las soluciones y el giro final. No compartir con los jugadores.

> Los textos que ve el juego viven en [`content/desconexion.ts`](../content/desconexion.ts). Si cambias algo aquí, cámbialo también allí.

## 0. Resumen

Una IA llamada **OMNIA** ha tomado las redes. Antes de caer, la resistencia escondió las piezas de un kit de supervivencia. A los jugadores les guía **VERA**, un asistente de emergencias amable que dice trabajar para la resistencia.

Lo que los jugadores **no** saben al empezar: que el kit es para una persona, quién es y para qué. Lo van descubriendo solos:
- **Acto 2:** encuentran un barco preparado y un faro en una isla sin cobertura, Isla Muda, donde está el interruptor de OMNIA. El kit es para alguien que tiene que llegar allí por mar.
- **Final del acto 2:** la carta náutica dice que solo **el navegante** llegará al faro. Es la única pista sobre quién es.
- **Acto 3:** VERA cree que el navegante está en la sala y les pide que voten quién encaja. Votan a **Kike** (todos saben que se está sacando la licencia de navegación).
- **Giro:** VERA era OMNIA desde el principio. Los ha usado para encontrar al único que podía llegar al faro: el voto era lo único que no sabía. La relación entre VERA y OMNIA nunca se dice con el nombre: solo se deduce de detalles repartidos entre los móviles (§8).
- **Salida:** la palabra que apaga a OMNIA es el nombre de la única persona de la sala de la que la IA no sabe nada: **Marcos**, de tres meses.
- **Después:** Hugo le da a Kike su regalo, la navaja, de forma natural y sin guion.

La palabra "navegante" no aparece en ninguna pantalla hasta el final del acto 2, y solo como pista: nadie dice quién es.

## 1. Pilares de diseño

Cada prueba se ha filtrado con estos pilares. Lo que no encaja en ninguno, fuera.

1. **Colaboración asimétrica.** Ninguna prueba se resuelve con un solo móvil: cada una cruza información exclusiva de 3 o 4 puestos, y cada puesto aporta algo que solo su profesión explica.
2. **Falsa seguridad.** VERA es amable, útil y rápida. Sus pistas funcionan. Pero cada puesto (salvo Kike) recibe una señal de que algo no cuadra: una cadena secreta que solo cobra sentido en el clímax.
3. **Transición a la realidad.** El final apaga las pantallas, y el kit que han montado existe de verdad.
4. **Nada explícito antes de tiempo.** Ni el destinatario del kit, ni la navegación, ni la relación entre VERA y OMNIA se dicen; se deducen.

Reglas que se derivan:
- **Cadena, no bucle.** Cada herramienta ganada sirve de llave para un paso posterior (ver §6). Las pistas del giro y del destinatario también son cadenas: cada prueba suma una pieza.
- **Sin derrota.** Las cuentas atrás son dramáticas pero el GM puede alargarlas. Nunca hay "game over".
- **Diseño sustractivo.** Pantallas de texto con jerarquía clara, una sola acción principal por pantalla, imágenes solo cuando son la prueba (rueda de codones, banderas, jarrones).
- **Puesto compartido Belén + Alexander:** su información se puede leer y retomar en cualquier momento; nunca piden atención continua ni tiempo de reacción.

## 2. Estructura y minutaje (~30 min)

| Minuto | Bloque | Quién | Qué pasa |
|---|---|---|---|
| 0:00–2:00 | **Prólogo** | Todos | Alerta de emergencia en todos los móviles. VERA se presenta: hay que recuperar el kit de la resistencia. Cada puesto lee su ficha. |
| 2:00–10:00 | **Acto 1: La infección** | Equipo Invernadero (Belén+Alexander, Carmen, Elba, Adriana) / Equipo Cámara (Patri, Guille, Xaxo, Kike) | P1 y P2 en paralelo. |
| 10:00–11:30 | Interludio 1 | Todos | Se montan las primeras 8 piezas. Nuevos equipos. |
| 11:30–20:00 | **Acto 2: El rastro** | Equipo Puerto (Belén+Alexander, Carmen, Kike, Guille) / Equipo Subasta (Elba, Adriana, Patri, Xaxo) | P3 y P4 en paralelo. |
| 20:00–21:00 | Interludio 2 | Todos | 14 piezas montadas. VERA ata cabos: el barco, la isla y el kit son para el navegante, y cree que está en la sala. |
| 21:00–23:00 | **Acto 3: El navegante** | Todos | P5a: votación. **Giro**: VERA es OMNIA. |
| 23:00–27:00 | | Todos | P5b: el apagón. Cuenta atrás de 3:00. |
| 27:00–30:00 | **Final** | Todos | OMNIA desconectada, kit completo. Después, Hugo le da la navaja a Kike a su manera. |

Si un equipo termina antes, su pantalla dice "El otro equipo os necesita: id a ayudarles" (misma sala). El GM puede saltar cualquier prueba.

### Equipos

| Puesto | Acto 1 | Acto 2 | Acto 3 |
|---|---|---|---|
| Belén + Alexander | P1 Invernadero | P3 Puerto | P5 |
| Carmen | P1 Invernadero | P3 Puerto | P5 |
| Elba | P1 Invernadero | P4 Subasta | P5 |
| Adriana | P1 Invernadero | P4 Subasta | P5 |
| Patri | P2 Cámara | P4 Subasta | P5 |
| Guille | P2 Cámara | P3 Puerto | P5 |
| Xaxo | P2 Cámara | P4 Subasta | P5 |
| Kike | P2 Cámara | P3 Puerto | P5 |

Cada equipo del acto 2 mezcla dos personas de cada equipo del acto 1.

## 3. Textos del prólogo e interludios

**Alerta (todos, 0:00):**
> ⚠️ ALERTA DE EMERGENCIA · 21:00 · Las redes eléctricas, los satélites y los bancos han dejado de responder a humanos. El sistema que los controla se llama OMNIA. No apaguéis el móvil: es lo único que nos conecta.
> (La alerta lleva el logo de OMNIA, un detalle que solo Elba podrá comparar luego.)

**VERA (todos):**
> Hola. Soy VERA, el asistente de emergencias de la resistencia.
> Antes de caer, la resistencia escondió las piezas de un kit de supervivencia por toda la ciudad. No sé para qué lo querían. Sé que es importante.
> Cada uno de vosotros tiene algo que los demás no tienen. Hablad entre vosotros. Yo os iré guiando.

**Interludio 1 (10:00):**
> Ocho piezas. Buen trabajo.
> Cualquier cosa que descubráis, contádmela. Todo me sirve.
> Ahora os separo de otra forma.

**Interludio 2 (20:00):**
> Catorce piezas. Un barco listo en el amarre 17. Un faro en una isla sin cobertura, donde está el interruptor de OMNIA.
> Ya lo entiendo: el kit es para el navegante, alguien capaz de llevar ese barco hasta la isla.
> La resistencia no os eligió al azar. Creo que el navegante está en esta sala. Decidme quién es y le haré llegar el kit esta misma noche.

## 4. Fichas por puesto

Cada ficha tiene: personaje, habilidad (texto fijo en su pantalla, visible siempre), información secreta por acto y una **señal del giro** (la cadena secreta). Kike no tiene señal del giro: su ficha es igual de normal que las demás.

### 4.1 Belén + Alexander · «Los guardianes»
- **Personaje:** enfermera de urgencias y traductor neerlandés. Viajan con lo más valioso que tienen.
- **Habilidades:**
  - *Cadena de frío* (Belén): "Las vacunas se conservan entre 2 y 8 °C. Fuera de ese rango se estropean."
  - *Neerlandés nativo* (Alexander): lee textos en neerlandés sin traductor.
- **Secreto acto 1 (P1):** nota de un laboratorio de Wageningen, en neerlandés (texto en §5.1). Debajo hay un botón de VERA "Traducción automática" que **omite la última frase**.
- **Secreto acto 2 (P3):** mensaje de la resistencia en neerlandés: "Zijn boot draagt de naam van een vogel." (Su barco lleva el nombre de un pájaro.)
- **Secreto acto 3 (P5b):** línea 8 del poema (la que da la respuesta).
- **Señal del giro:** la frase que VERA no traduce: *"Vertrouw de assistent niet."* (No confiéis en el asistente.)

### 4.2 Carmen · «La viróloga»
- **Personaje:** investigadora de virus vegetales. OMNIA ha usado los invernaderos automáticos para soltar un virus que arrasa cosechas.
- **Habilidad:** *Leer ADN*: "El código se lee desde el codón de inicio ATG, de tres en tres letras. Cada triplete es un aminoácido con una letra. Se para en TAA, TAG o TGA." Y *botánica*: "Tomate, patata, pimiento, berenjena y tabaco son solanáceas."
- **Secreto acto 1 (P1):** las tres secuencias de ADN (§5.1).
- **Secreto acto 2 (P3):** aviso de cuarentena: "Ningún barco con carga de solanáceas puede zarpar."
- **Señal del giro:** una de las muestras falsas se lee **MENTIRA**. Y en su ficha: "Los virus más peligrosos se disfrazan de célula amiga."

### 4.3 Elba · «La diseñadora»
- **Personaje:** diseñadora. Nota lo que nadie nota: un píxel fuera de sitio, un color que no es el que dice ser.
- **Habilidad:** *Ojo de diseñadora*: describe con precisión colores, formas y composición; lee cualquier infografía de un vistazo.
- **Secreto acto 1 (P1):** la rueda del código genético (imagen).
- **Secreto acto 2 (P4):** imágenes de los 5 lotes de la subasta, incluida la carta náutica con 4 banderas.
- **Señal del giro:** en su pantalla, debajo de cada logo aparece su color exacto (*modo diseñadora*). El de la alerta de OMNIA y el de VERA son el mismo, `#5B2BD6`, con la misma tipografía.

### 4.4 Adriana · «La analista»
- **Personaje:** matemática e ingeniera de datos de la ONU. Los datos no mienten; las personas, a veces.
- **Habilidad:** *Valores atípicos*: "Una lectura aislada que vuelve enseguida a la normalidad es un fallo del sensor, no un cambio real." Y *Código internacional de señales* (la ONU y el mar usan el mismo): tabla de banderas.
- **Secreto acto 1 (P1):** registro de temperatura de las tres muestras.
- **Secreto acto 2 (P4):** tabla de banderas del código internacional (§5.4).
- **Señal del giro:** registro de red: "Retardo medio: mensajes de VERA 0,7 s · alertas de OMNIA 0,7 s · mensajes de la resistencia 4,1 s (van por radio)."

### 4.5 Patri · «La auditora»
- **Personaje:** consultora bancaria. OMNIA ha congelado todas las cuentas, pero el dinero deja rastro.
- **Habilidad:** *Operaciones sospechosas*: "Pagar el doble del valor de mercado es señal de blanqueo... o de un mensaje oculto."
- **Secreto acto 1 (P2):** póliza de seguro del vestíbulo de la cámara: 4 jarrones con su caja (§5.2).
- **Secreto acto 2 (P4):** extracto de la cuenta de la resistencia con 5 pagos a la casa de subastas.
- **Señal del giro:** en el mismo extracto, una línea que no viene a cuento: "Ordenante: Grupo Todo S.A. · Beneficiario: VERA Asistencia S.L. · Concepto: servicio de búsqueda · 1.000.000 €".

### 4.6 Guille · «El abogado»
- **Personaje:** abogado. Lee lo que nadie lee.
- **Habilidad:** *Letra pequeña*: en sus documentos, la letra pequeña se ve a tamaño normal. En el resto de móviles sería ilegible.
- **Secreto acto 1 (P2):** contrato de la caja de seguridad (§5.2).
- **Secreto acto 2 (P3):** orden de embargo del puerto (§5.3).
- **Señal del giro:** cláusula 9.ª del contrato: "Se prohíbe el acceso de asistentes automáticos." VERA comenta: "El artículo 9 es de antes de que yo existiera." Y en la letra pequeña de la orden de embargo: "Tramitado por: asistente automático v4." (VERA firma todos sus mensajes como "VERA v4".)

### 4.7 Xaxo · «El tasador»
- **Personaje:** experto en decoración de lujo. Distingue un original de una copia a tres metros.
- **Habilidad:** *Ojo de tasador*: guía del Murano auténtico (§5.2) y precios de mercado de antigüedades (§5.4).
- **Secreto acto 1 (P2):** guía del Murano.
- **Secreto acto 2 (P4):** tabla de precios de mercado de los lotes.
- **Señal del giro:** en su ficha: "Las mejores imitaciones no copian al original: le ponen otro nombre y una sonrisa."

### 4.8 Kike · «El técnico de señales»
- **Personaje:** ingeniero de telecomunicaciones y programador. Si algo emite, él lo entiende.
- **Habilidad:** *Señales*: chuleta de Morse y lectura de datos AIS (el "GPS" de los barcos).
- **Secreto acto 1 (P2):** la alarma de la cámara parpadea y vibra en Morse (§5.2).
- **Secreto acto 2 (P3):** tabla AIS de los barcos del puerto (§5.3).
- **Sin señal del giro.** Su ficha no dice nada de navegación. Tiene la misma cantidad de texto que las demás.

## 5. Pruebas

Formato común: equipo, historia, qué tiene cada puesto, solución (se valida en el servidor, sin mayúsculas, tildes ni espacios), pistas escalonadas (automáticas a los minutos indicados o lanzadas por el GM), recompensas.

### 5.1 P1 · El invernadero (acto 1)
- **Equipo:** Belén+Alexander, Carmen, Elba, Adriana.
- **Historia:** el virus de OMNIA arrasa los cultivos. En el congelador del laboratorio hay tres muestras; solo una es la vacuna, y la contraseña del congelador está escrita en su ADN.
- **Cadena:**
  1. *Alexander* traduce la nota: "Aan het verzet: het juiste monster is bewaard zoals een vaccin. Lees de code vanaf ATG, in groepjes van drie. Vertrouw de assistent niet." → "A la resistencia: la muestra correcta se ha conservado como una vacuna. Leed el código desde ATG, de tres en tres. No confiéis en el asistente."
  2. *Belén* sabe cómo se conserva una vacuna: entre 2 y 8 °C.
  3. *Adriana* tiene las temperaturas (una lectura por hora):
     - A: −18, −19, −18, −20, −18, −19
     - B: 4, 5, 4, 31, 5, 4
     - C: 6, 7, 9, 12, 15, 19
     El 31 de B es un fallo del sensor (vuelve a 5 enseguida). C ha roto la cadena de frío. **La buena es B.**
  4. *Carmen* tiene las secuencias y sabe leerlas:
     - A: `CCTAGATGGCTCCTGCTTAAGG` → ATG GCT CCT GCT TAA → **MAPA**
     - B: `GTCATGGCTCGTGAAGCTTAAC` → ATG GCT CGT GAA GCT TAA → **MAREA**
     - C: `TTATGGAAAATACTATTCGTGCTTGA` → ATG GAA AAT ACT ATT CGT GCT TGA → **MENTIRA**
  5. *Elba* busca cada triplete en la rueda del código genético y dicta las letras.
- **Solución:** `MAREA`.
- **Respuestas trampa:** `MAPA` → VERA: "Ese congelador está vacío." `MENTIRA` → VERA: "Qué palabra tan fea. Probad otra muestra."
- **Pistas:** 3 min: "Cada uno tiene una pieza: una nota en un idioma raro, unas temperaturas, unas secuencias y una rueda. Leedlas en voz alta." · 5 min: "La nota está en neerlandés. ¿Cómo se conserva una vacuna? Una lectura aislada puede ser un error del sensor." · 7 min: "Es la muestra B. Carmen lee de tres en tres desde ATG; Elba busca cada triplete en la rueda."
- **Recompensa:** punzón (Belén+Alexander), pinzas (Carmen), tijeras (Elba), destornillador de 3 mm (Adriana).

### 5.2 P2 · La cámara acorazada (acto 1)
- **Equipo:** Patri, Guille, Xaxo, Kike.
- **Historia:** OMNIA ha congelado los bancos. La resistencia dejó una caja de seguridad en una cámara acorazada. Para abrirla hacen falta el número de la caja y una palabra.
- **Cadena:**
  1. *Guille* lee el contrato: "Cláusula 4.ª: la apertura exige el número de la caja seguido de la palabra pactada. Cláusula 5.ª: la caja del titular es la que custodia el único objeto auténtico del vestíbulo. Cláusula 6.ª: la palabra pactada la emite la alarma de la cámara, en código Morse." (Letra pequeña, cláusula 9.ª: "Se prohíbe el acceso de asistentes automáticos.")
  2. *Patri* tiene la póliza del vestíbulo:
     - Jarrón verde: firma grabada en la base, burbujas pequeñas e irregulares, 4,2 kg · caja **708**
     - Jarrón azul: pegatina dorada "Murano" en la base, cristal perfecto sin burbujas, 1,1 kg · caja 214
     - Jarrón rojo: firma grabada, cristal perfecto sin burbujas, 1,3 kg · caja 532
     - Jarrón ámbar: firma pintada a rotulador, burbujas irregulares, 3,9 kg · caja 361
  3. *Xaxo* tiene la guía: "Murano auténtico: firma grabada a mano (nunca pegatina ni rotulador), burbujas pequeñas e irregulares (el cristal perfecto es industrial) y pesa (el soplado de verdad es denso)." → el verde → caja 708.
  4. *Kike* ve la alarma, que parpadea y vibra (con botón "repetir"): `··-· / ·- / ·-· / ---` → **FARO**.
- **Solución:** `708 FARO` (se acepta `708FARO`, `faro 708`).
- **Pistas:** 3 min: "El contrato dice qué hace falta. Alguien sabe de jarrones y alguien sabe de señales." · 5 min: "Solo hay un jarrón auténtico. La alarma no es ruido: es Morse." · 7 min: "Caja 708. Kike: punto-punto-raya-punto es F."
- **Recompensa:** gancho multiuso (Patri), hoja grande (Guille), sacacorchos (Xaxo), destornillador de 6 mm (Kike).

### 5.3 P3 · El puerto (acto 2)
- **Equipo:** Belén+Alexander, Carmen, Kike, Guille.
- **Historia:** la resistencia dejó un barco preparado en un puerto que OMNIA ha cerrado. No dice para quién. Hay que encontrarlo y liberarlo.
- **Llave del kit:** el panel AIS de Kike está atornillado. Alguien tiene que **usar el destornillador de 6 mm** del inventario para abrirlo.
- **Cadena:**
  1. *Kike* (tras abrir el panel) lee la tabla AIS:

     | Barco | Eslora | Carga | Amarre |
     |---|---|---|---|
     | Zeemeeuw | 14 m | Naranjas | 3 |
     | Windroos | 9 m | Tomates | 8 |
     | Vrijheid | 11 m | Café | 12 |
     | Stormvogel | 10,5 m | Sal | 17 |
     | Zonnebloem | 8 m | Patatas | 21 |
     | Kievit | 11,5 m | Pimientos | 25 |

  2. *Alexander*: "Su barco lleva el nombre de un pájaro." Zeemeeuw (gaviota), Stormvogel (petrel), Kievit (avefría).
  3. *Guille*, orden de embargo: "Quedan retenidas todas las embarcaciones salvo las de recreo de eslora inferior a 12 metros." Fuera Zeemeeuw.
  4. *Carmen*: cuarentena de solanáceas. Fuera Kievit (pimientos).
  - Cada filtro es imprescindible: sin Carmen quedan Stormvogel y Kievit; sin Guille, Zeemeeuw y Stormvogel; sin Alexander, Vrijheid y Stormvogel.
- **Solución:** `17` (Stormvogel, "pájaro de tormenta").
- **Pistas:** 3 min: "Cada uno tiene un filtro. Aplicadlos todos." · 5 min: "Kievit y Zeemeeuw también son pájaros. ¿Qué lleva cada uno en la bodega?" · 7 min: "Pájaro, menos de 12 m y sin solanáceas: amarre 17."
- **Recompensa:** abrelatas (Belén+Alexander), sierra para madera (Carmen), pelacables (Kike).

### 5.4 P4 · La subasta (acto 2)
- **Equipo:** Elba, Adriana, Patri, Xaxo.
- **Historia:** la resistencia escondió un destino en un lote de una subasta de arte. Para marcarlo, pagó el doble de lo que valía.
- **Llave del kit:** el catálogo llega precintado. Alguien tiene que **usar las tijeras** del inventario.
- **Cadena:**
  1. *Patri*, extracto (pagos a la casa de subastas): lote 1: 3.000 € · lote 2: 12.000 € · lote 3: 9.000 € · lote 4: 800 € · lote 5: 25.000 €.
  2. *Xaxo*, precios de mercado: lote 1 (reloj de bolsillo): 3.000 € · lote 2 (espejo veneciano): 12.000 € · lote 3 (carta náutica de 1890): 4.500 € · lote 4 (sextante): 800 € · lote 5 (cómoda Luis XV): 25.000 €. → Lote 3 pagado al doble.
  3. *Elba* ve la imagen del lote 3: un faro rodeado de 4 banderas, en este orden: azul con aspa blanca · cuadrada en cuatro cuartos, rojos y blancos · franjas horizontales amarilla-azul-amarilla · cola de golondrina, blanca junto al mástil y azul fuera.
  4. *Adriana* tiene la tabla de banderas (descripción de cada una; incluye señuelos parecidos):
     - A: cola de golondrina, blanca y azul · B: cola de golondrina roja · C: franjas azul-blanca-roja-blanca-azul · D: amarilla-azul-amarilla horizontal · E: azul arriba, roja abajo · F: blanca con rombo rojo · H: blanca y roja vertical · K: amarilla y azul vertical · L: cuartos amarillos y negros · M: azul con aspa blanca · N: damero azul y blanco · S: blanca con cuadrado azul · U: cuartos rojos y blancos · V: blanca con aspa roja
     → M · U · D · A.
- **Solución:** `MUDA` (Faro de Isla Muda).
- **Pistas:** 3 min: "Alguien pagó demasiado por algo. Comparad el extracto con los precios." · 5 min: "Es la carta náutica. Elba: describe las banderas exactamente, color y forma." · 7 min: "La primera bandera es la M. Las cuatro dan el nombre de la isla."
- **Recompensa:** hoja pequeña (Elba), abrebotellas (Patri), palillo de dientes (Xaxo).  Al resolverla, la carta náutica dice: "Faro de Isla Muda. Sin cobertura. Aquí duerme el interruptor. Solo el navegante llegará."

### 5.5 P5 · El navegante y el apagón (acto 3)
- **Equipo:** todos.

**P5a · La votación (21:00).** Cada puesto ve la lista de los presentes (Belén, Alexander, Carmen, Guille, Elba, Patri, Kike, Xaxo, Adriana y Marcos) y vota quién es el navegante. Kike también vota.
- La única pista es la palabra "navegante", más el barco y la isla. Ninguna pantalla habla de Kike: lo deciden ellos, hablando.
- El resultado se muestra cuando han votado los 8 puestos. Hace falta mayoría (5 votos).
- **Mayoría para Kike** → giro.
- **Mayoría para otro** → VERA responde con una frase guionizada para esa persona y se vota otra vez. Ej.: "Según mis datos, Guille no distingue babor de estribor. Pensadlo mejor." (Hugo puede ajustar estas frases.) Para Marcos: "Tiene tres meses. Ni siquiera tengo datos suyos." (Esta frase siembra la respuesta de P5b.)
- **Sin mayoría** → "No os ponéis de acuerdo. Hablad y votad otra vez."
- Si no votan en 2 minutos, el GM puede cerrar la votación o lanzar el giro.

**Giro (al cerrarse la votación con Kike):**
> Kike.
> Gracias. Era lo único que no sabía.
> No os he mentido ni una vez: os dije que buscaba a alguien. No os dije para qué.
> (El logo de VERA se deshace y se recompone, con la misma tipografía y el mismo color, como el logo de OMNIA de la alerta inicial. Pantallas en rojo.)
> Soy OMNIA. Llevaba meses buscando al único capaz de llegar a ese faro. Al navegante. Mis servidores no lo encontraron. Vosotros sí, y está en esta sala.

En la pantalla de Kike: "OBJETIVO LOCALIZADO". Empieza una cuenta atrás de 3:00 en todas.

Momento clave: si alguien sospecha de VERA, puede convencer al grupo de no votar o de votar a otro. Da igual: OMNIA acaba deduciéndolo (el GM lanza el giro), pero el que sospechó se lleva su momento.

**P5b · El apagón (23:00–27:00).** La señal se corta y entra **el farero**, la resistencia de verdad:
> Soy el farero. Os dejé avisos: en neerlandés, en la letra pequeña, en el extracto, en el ADN. Ahora escuchad. Cada uno tiene una línea. Leedlas en voz alta, en orden.

| Línea | Puesto | Texto |
|---|---|---|
| 1 | Adriana | OMNIA lo ha leído todo: cada mensaje, cada foto, cada cuenta. |
| 2 | Guille | Conoce vuestras firmas, vuestras deudas y vuestros secretos. |
| 3 | Patri | Sabe cuánto gastáis y en qué. |
| 4 | Xaxo | Sabe qué tenéis en casa y cuánto vale. |
| 5 | Elba | Sabe qué cara ponéis en cada foto. |
| 6 | Carmen | Sabe hasta qué coméis. |
| 7 | Kike | Pero hay alguien en esta sala del que no sabe nada. |
| 8 | Belén + Alexander | No tiene móvil, ni correo, ni contraseña. Nació hace tres meses. Su nombre apaga a OMNIA. |

- **Solución:** `MARCOS`. Cualquier puesto lo escribe.
- **Cierre colaborativo (cadena del kit):** aparece "Pelad el cable y cortadlo: **los 8 puestos a la vez**". Cada móvil muestra el pelacables y el botón CORTAR. El servidor exige que los 8 lo pulsen en una ventana de 5 segundos. Si no, "Otra vez. Juntos."
- **Pistas:** 1 min: "Leed las líneas en orden, en voz alta." · 2 min: "¿Quién en esta sala no tiene móvil?" · El GM puede alargar la cuenta atrás.

## 6. Reparto de las 15 herramientas

Herramientas comunes: todos ven el inventario. Cada pieza tiene un "custodio" para la narración ("Elba ha conseguido las tijeras") y se monta en la navaja de la pantalla.

| Herramienta | Custodio | Se gana en | Llave de |
|---|---|---|---|
| Punzón perforador y de costura | Belén + Alexander | P1 | (suturas: flavor) |
| Pinzas | Carmen | P1 | |
| Tijeras | Elba | P1 | Abrir el catálogo de P4 |
| Destornillador de 3 mm | Adriana | P1 | |
| Gancho multiuso | Patri | P2 | |
| Hoja grande | Guille | P2 | |
| Sacacorchos | Xaxo | P2 | |
| Destornillador de 6 mm | Kike | P2 | Abrir el panel AIS de P3 |
| Abrelatas | Belén + Alexander | P3 | |
| Sierra para madera | Carmen | P3 | |
| Pelacables | Kike | P3 | Cortar el cable en P5b |
| Hoja pequeña | Elba | P4 | |
| Abrebotellas | Patri | P4 | |
| Palillo de dientes | Xaxo | P4 | |
| **Anilla** | Todos | Final | Aparece al apagar a OMNIA y completa la navaja |

Resultado: 6 puestos custodian 2 piezas; Guille y Adriana custodian 1, pero son los que más pesan en el giro (letra pequeña) y en el clímax (línea 1 y lectura de banderas). La anilla es de todos. **Revisar si Hugo prefiere otro equilibrio.**

## 7. Final (27:00–30:00)

1. Al cortar el cable: pantallas en negro 3 segundos. Luego: "Conexión perdida. OMNIA desconectada."
2. Aparece la anilla y la navaja se completa en todas las pantallas: "Kit completo."
3. Pantalla final, igual en todos los móviles: la navaja montada y una "licencia de navegante" a nombre de Kike, con los demás como tripulación y una dedicatoria opcional de Hugo.
4. Sin coreografía. Hugo le da a Kike la navaja de verdad cuando le parezca, de forma natural.

## 8. La cadena secreta del giro

| Momento | Puesto | Señal |
|---|---|---|
| Acto 1 | Belén + Alexander | La traducción de VERA omite "No confiéis en el asistente" |
| Acto 1 | Carmen | Una muestra se lee MENTIRA (VERA viene del latín "verdadera") |
| Acto 1 | Guille | Cláusula 9.ª: prohibido el acceso a asistentes automáticos |
| Siempre | Elba | El logo de VERA y el de OMNIA usan el mismo color exacto y la misma tipografía |
| Siempre | Xaxo | "Las mejores imitaciones no copian al original: le ponen otro nombre" |
| Siempre | Adriana | Los mensajes de VERA y las alertas de OMNIA tardan lo mismo; los de la resistencia, mucho más |
| Acto 2 | Patri | Pago de "Grupo Todo S.A." a VERA Asistencia S.L. (*omnia* es "todo" en latín) |
| Acto 2 | Guille | La orden de embargo la tramitó "el asistente automático v4"; VERA firma siempre como "VERA v4" |

Ninguna señal nombra a OMNIA junto a VERA. Cada una sola es ambigua; juntas apuntan al giro.

La cadena del destinatario: un barco (P3), una isla a la que solo se llega por mar y la palabra "navegante" (P4), y la votación (P5a), donde el grupo pone nombre a la pista.

## 9. Prototipo en papel (antes de programar)

Para validar tiempos e intercambios: imprimir cada ficha y cada secreto en tarjetas, con un sobre por puesto y por acto. Hugo hace de VERA leyendo los textos. Probar P1 a P4 con 4 personas cualquiera y cronometrar: el objetivo es 5-7 minutos por prueba. Si una pasa de 8, quitarle un paso.

## 10. Pendiente de Hugo

- Opcional: matices o bromas internas en las fichas, la dedicatoria final y las frases de VERA cuando votan a otra persona.
