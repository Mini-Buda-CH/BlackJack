# Manual de reglas del blackjack clásico

Versión: 1.0  
Fecha de consulta: 5 de diciembre de 2026  
Idioma: español  
Alcance: reglas del blackjack clásico de casino, opciones de mesa, pagos, ejemplos y configuración documental.

## Resumen ejecutivo

El blackjack es un juego de comparación entre cada jugador y la banca. El objetivo no es alcanzar obligatoriamente 21, sino superar a la banca sin pasarse, o conservar una mano válida cuando la banca se pasa. Los jugadores no compiten entre sí por un bote común.

Este manual explica la versión clásica y las opciones de mesa que la ajustan: reparto americano con carta oculta y comprobación, reparto sin carta oculta, reglas S17/H17, uno o varios mazos y pago del natural 3:2 o 6:5.

No existe un reglamento único obligatorio para todos los casinos. Deben verificarse el pago del natural, las reglas de doblar y dividir, las restricciones de ases, el tratamiento de la rendición y la responsabilidad frente a un blackjack de la banca descubierto después de las decisiones del jugador.

Fuentes principales: guías de MGM Resorts y Ocean Casino Resort para reglas generales; reglamentos de comisiones de juego y análisis de Wizard of Odds como contraste. La información es una síntesis original, no una transcripción de reglamentos. Las etiquetas [S..] remiten a la trazabilidad documental al final.

## Índice

1. [Alcance y precedencia](#1-alcance-y-precedencia)
2. [Material y valor de cartas](#2-material-y-valor-de-cartas)
3. [Naturales, manos duras y suaves](#3-naturales-manos-duras-y-suaves)
4. [Apuestas y pagos](#4-apuestas-y-pagos)
5. [Secuencia de una ronda clásica](#5-secuencia-de-una-ronda-clásica)
6. [Pedir y plantarse](#6-pedir-y-plantarse)
7. [Doblar](#7-doblar)
8. [Dividir parejas](#8-dividir-parejas)
9. [Rendición](#9-rendición)
10. [Seguro y even money](#10-seguro-y-even-money)
11. [Reglas obligatorias de la banca](#11-reglas-obligatorias-de-la-banca)
12. [Resolución de resultados](#12-resolución-de-resultados)
13. [Reparto americano y sin carta oculta](#13-reparto-americano-y-sin-carta-oculta)
14. [Número de mazos y barajado](#14-número-de-mazos-y-barajado)
15. [Ejemplos resueltos](#15-ejemplos-resueltos)
16. [Procedimientos e incidencias](#16-procedimientos-e-incidencias)
17. [Reglas y estrategia](#17-reglas-y-estrategia)
18. [Perfil de partida y configuración](#18-perfil-de-partida-y-configuración)
19. [Casos de prueba para una implementación](#19-casos-de-prueba-para-una-implementación)
20. [Glosario](#20-glosario)
21. [Limitaciones y discrepancias](#21-limitaciones-y-discrepancias)
22. [Trazabilidad documental](#22-trazabilidad-documental)

## 1. Alcance y precedencia

Para organizar o implementar una partida, documentar en este orden:

1. Requisitos legales y regulatorios aplicables.
2. Reglamento aprobado del establecimiento o producto.
3. Opciones de mesa seleccionadas y su tabla de pagos.
4. Reglas operativas locales expresamente anunciadas.

Esta es una propuesta de organización documental, no una regla jurídica universal. Los reglamentos de una jurisdicción citados aquí no se presentan como legislación aplicable en México ni en todos los casinos.

El nombre «blackjack» no determina por sí solo cuántos mazos se usan ni si la banca pide con 17 suave. Incluso un mismo casino puede ofrecer mesas con reglas diferentes. [S01][S02]

### 1.1 Qué queda fuera

No se cubren otras modalidades de blackjack ni apuestas laterales, ni se reproducen todos los reglamentos de operación de casino. Los torneos de blackjack, productos con multiplicadores y juegos regionales llamados «veintiuno» requieren anexos propios. Tampoco se ofrece una tabla universal de estrategia óptima: las decisiones matemáticas dependen de las reglas concretas.

## 2. Material y valor de cartas

### 2.1 Baraja

El blackjack clásico utiliza barajas francesas de 52 cartas, sin comodines, con uno o varios mazos. Son habituales juegos de uno a ocho mazos. En juegos multibaraja pueden aparecer cartas idénticas de valor y palo sin que eso implique una baraja defectuosa. [S03]

### 2.2 Valores

| Carta | Puntos |
|---|---:|
| 2 a 9 | Su valor numérico |
| 10 | 10 |
| J, Q, K | 10 |
| As | 1 u 11 según la valoración legal de la mano |

Los palos no modifican el total ni desempatan el juego principal clásico. [S01][S02][S04]

### 2.3 Cómo contar ases

Para determinar el mejor total:

1. Sumar todos los ases como 1.
2. Sumar las demás cartas con su valor ordinario.
3. Si aumentar uno de los ases de 1 a 11 no hace superar 21, sumar 10.
4. Si el total mínimo ya supera 21, la mano está pasada.

Ejemplos:

| Cartas | Total elegido | Tipo |
|---|---:|---|
| A-6 | 17 | Suave |
| A-6-10 | 17 | Dura |
| A-A-5 | 17 | Suave |
| A-A-9 | 21 | Suave; no natural |
| A-A-9-10 | 21 | Dura |
| K-Q-2 | 22 | Pasada |

Solo un as puede contarse como 11 sin superar 21 en una mano ordinaria. La valoración es automática, no una apuesta ni una decisión que se mantenga irrevocablemente entre cartas. [S02][S04]

## 3. Naturales, manos duras y suaves

### 3.1 Blackjack natural

Es un as más una carta de valor diez en las dos cartas iniciales de una mano original. En la versión clásica tiene prioridad frente a cualquier 21 de tres o más cartas. [S02][S03]

- A-K inicial: natural.
- A-10 inicial: natural.
- 7-7-7: 21, no natural.
- A-5-5: 21, no natural.
- A más figura después de dividir: normalmente 21 común, no natural.

El origen de la mano importa: dos cartas que suman 21 no siempre califican como natural. [S01][S02]

### 3.2 Mano suave

Contiene un as valorado como 11. Puede recibir una carta sin que esa única carta provoque necesariamente una pérdida inmediata: si hace falta, el as pasa a valer 1. Su denominación cambia cuando deja de poder conservarse un as como 11.

### 3.3 Mano dura

No contiene un as valorado como 11: puede no tener ases o contar todos como 1. Por ejemplo, 10-7 y A-6-10 son 17 duro. [S04]

### 3.4 No existe jerarquía de póquer

En el blackjack clásico no se comparan parejas, escaleras ni colores. Tres sietes no vencen a un natural por ser un trío. Tener cinco cartas sin pasarse tampoco implica una victoria automática salvo que exista una regla especial anunciada. [S03]

## 4. Apuestas y pagos

### 4.1 Momento de apostar

La apuesta inicial se coloca antes del reparto y dentro de los límites de la mesa. Después no se cambia libremente: solo se añaden o liquidan cantidades mediante acciones permitidas, como doblar, dividir, asegurar o rendirse. [S01][S02]

### 4.2 Ganancia neta frente a devolución total

En este manual, «paga 3:2» expresa la ganancia neta respecto de la apuesta, a la que se añade la devolución de esta.

| Resultado con apuesta de 100 | Ganancia/pérdida neta | Cantidad recibida al liquidar |
|---|---:|---:|
| Victoria ordinaria 1:1 | +100 | 200 |
| Natural ganador 3:2 | +150 | 250 |
| Natural ganador 6:5 | +120 | 220 |
| Natural ganador 1:1 | +100 | 200 |
| Empate o push | 0 | 100 |
| Derrota | -100 | 0 |
| Rendición válida al 50 % | -50 | 50 |

La tabla es un ejemplo aritmético de las reglas de pago, no una promesa de resultados. MGM documenta pagos de natural 3:2 y 6:5 según la mesa. [S01]

### 4.3 Redondeos

El casino o una implementación digital debe definir unidades mínimas y redondeos. No asumir que una fracción de ficha se redondea siempre a favor del jugador. Para documentación y software, es preferible representar los pagos como razones exactas y liquidarlos con la política anunciada. [S14]

## 5. Secuencia de una ronda clásica

Referencia: juego americano con carta oculta, comprobación de natural, pago 3:2 y sin reglas especiales de bonos.

1. Abrir apuestas.
2. Cerrar apuestas.
3. Repartir dos cartas a cada mano y dos a la banca, una visible y una oculta.
4. Si la banca muestra as, ofrecer seguro si se admite.
5. Comprobar natural de banca con as o valor diez visible, conforme al procedimiento adoptado.
6. Si la banca tiene natural, resolver inmediatamente: empata contra naturales del jugador y gana frente a las demás manos.
7. Si no tiene natural, resolver o identificar los naturales de jugadores según el procedimiento.
8. Jugar las manos activas por orden: rendirse si procede, dividir, doblar, pedir o plantarse.
9. Liquidar las manos que se pasan cuando corresponde.
10. Revelar y completar la mano de la banca según sus reglas automáticas.
11. Comparar y pagar las manos pendientes.
12. Retirar cartas y preparar la siguiente ronda. [S01][S02][S03]

El orden físico de las cartas y el momento exacto de retirar un natural pueden depender de los controles de la sala. En juegos sin carta oculta cambia la secuencia; véase la sección 13.

## 6. Pedir y plantarse

### 6.1 Pedir — hit

Solicitar una carta adicional. Si la mano sigue activa, se puede volver a decidir, salvo restricciones por doblar, ases divididos u otras reglas.

Si el total mínimo supera 21, se pierde inmediatamente la mano principal. No se recupera la apuesta porque la banca se pase después. [S02][S03]

### 6.2 Plantarse — stand

Terminar voluntariamente la recepción de cartas para esa mano. En el clásico, el jugador no está obligado a imitar a la banca ni a alcanzar 17. Puede plantarse con una mano inferior, aunque eso no significa que sea una buena decisión estratégica.

Una mano terminada por plantarse no vuelve a recibir cartas por decisión posterior del jugador. [S01][S03]

### 6.3 Alcanzar 21

En la versión base, una mano con 21 queda terminada para recibir más cartas. Si el 21 no es natural, el resultado aún puede ser empate o derrota ante un natural de banca, según el momento y las reglas del producto. [S02][S03]

## 7. Doblar

### 7.1 Regla base

Después de las primeras dos cartas, cuando esté permitido, el jugador aumenta su apuesta y recibe exactamente una carta adicional. Después queda plantado automáticamente. En una duplicación completa, una apuesta de 100 recibe otros 100 y pasa a 200. [S01][S02]

### 7.2 Condiciones variables

Debe indicarse:

- Si se dobla sobre cualquier total o solo determinados totales, como 9, 10 u 11.
- Si se permite sobre manos suaves.
- Si se permite después de dividir: DAS.
- Si solo se admite con dos cartas.
- Si se permite doblar por menos del importe original.
- Cómo se liquida el incremento ante un natural tardío de la banca.

Ocean permite añadir hasta el importe original y documenta devolución de apuestas adicionales ante natural tardío. No convertir esas condiciones en reglas universales. [S02]

### 7.3 Ejemplo

Apuesta inicial de 100, cartas 5-6, doblaje completo y carta K: total 21 con apuesta de 200. Si gana normalmente, recibe 400: 200 de devolución y 200 de ganancia. No cobra 3:2 por sumar 21 con tres cartas.

## 8. Dividir parejas

### 8.1 Procedimiento

Si las dos cartas iniciales cumplen la regla de pareja de la mesa:

1. Añadir una apuesta igual a la inicial.
2. Separar las cartas en dos manos.
3. Recibir cartas y completar las manos en el orden establecido.
4. Resolver cada mano independientemente. [S01][S02]

Puede ganarse una y perderse otra. No se juntan de nuevo ni se trasladan cartas libremente entre ellas.

### 8.2 Mismo valor frente a mismo rango

Algunas mesas permiten dividir cualquier par de cartas de valor diez, como J-K; otras exigen el mismo rango, como J-J. Esta diferencia debe figurar expresamente. [S02][S07]

### 8.3 Resplitting

Volver a dividir si se recibe otra carta que forma pareja y la mesa lo permite. Distinguir entre:

- Número de divisiones.
- Número máximo de manos resultantes.

Tres divisiones sucesivas pueden generar cuatro manos. No escribir «tres splits» y «tres manos» como si fueran necesariamente equivalentes.

### 8.4 Ases divididos

Una regla habitual, documentada por Ocean, es permitir una sola carta adicional por cada as y no volver a dividir ases. Otras modalidades permiten más acciones.

En la versión clásica descrita, A más carta de valor diez después de dividir cuenta como 21 común y paga 1:1 si gana, no el pago del natural. [S02]

### 8.5 Apuesta máxima expuesta

Dividir y doblar puede comprometer varias veces la apuesta inicial. El software y la mesa deben comprobar saldo, límites y permisos antes de cada acción. Esto no es un sistema de botes secundarios como en póquer: cada mano mantiene su apuesta y se compara con la banca.

## 9. Rendición

### 9.1 Concepto

Terminar la mano recuperando la mitad de la apuesta y perdiendo la otra mitad, si el reglamento lo permite. Normalmente se solicita con las dos cartas iniciales y antes de pedir, dividir o doblar. [S01][S03]

### 9.2 Rendición tardía — late surrender

No protege frente a un natural de banca. Puede ofrecerse después de comprobar que la banca no tiene natural o quedar condicionada a esa comprobación posterior. No basta con devolver de inmediato la mitad en toda implementación sin comprobar la elegibilidad.

### 9.3 Rendición temprana — early surrender

Permite rendirse antes de resolver el posible natural de banca, conservando el efecto de perder solo la mitad según su alcance. Puede restringirse frente al as u otras cartas.

Estas dos modalidades no son intercambiables. Wizard of Odds documenta productos con rendición temprana y otros con tardía. [S03][S10]

## 10. Seguro y even money

### 10.1 Seguro — insurance

Apuesta lateral ofrecida normalmente cuando la carta visible de banca es un as. Se apuesta a que la carta complementaria de banca tiene valor diez y forma natural.

- Máximo habitual: la mitad de la apuesta inicial.
- Pago ganador: 2:1 sobre el importe del seguro.
- Si no hay natural de banca, el seguro pierde y la mano principal sigue según sus reglas.
- No protege contra cualquier derrota ni contra un 21 de banca de tres o más cartas. [S01][S02]

### 10.2 Ejemplo

Principal de 100, seguro de 50 y jugador sin natural:

- Banca con natural: principal pierde 100; seguro gana 100 netos y devuelve sus 50. Balance conjunto: 0.
- Banca sin natural: seguro pierde 50; principal aún puede ganar, empatar o perder.

El seguro es independiente de la mano principal y no cambia su puntuación.

### 10.3 Even money

Cuando el jugador tiene natural y la banca muestra as, algunas mesas ofrecen liquidar con ganancia fija 1:1.

Con pago natural 3:2, ese resultado equivale económicamente a tomar seguro completo por media apuesta:

- Si la banca tiene natural, el principal empata y el seguro produce una ganancia igual a la apuesta inicial.
- Si no tiene natural, la ganancia de 1.5 veces la apuesta del natural menos 0.5 del seguro deja una ganancia de una vez la apuesta.

Esta equivalencia es una deducción aritmética para un natural 3:2; no se traslada automáticamente a mesas 6:5. [S01][S02][S03]

## 11. Reglas obligatorias de la banca

La banca no decide estratégicamente según la mano de cada jugador: sigue un procedimiento fijo.

### 11.1 S17

La banca pide con 16 o menos y se planta con cualquier 17 o más, incluido 17 suave.

### 11.2 H17

La banca pide con 16 o menos y también con 17 suave. Se planta con 17 duro y con los totales superiores a 17.

| Mano de banca | Total | S17 | H17 |
|---|---:|---|---|
| 10-6 | 16 duro | Pide | Pide |
| A-6 | 17 suave | Se planta | Pide |
| A-2-4 | 17 suave | Se planta | Pide |
| A-6-10 | 17 duro | Se planta | Se planta |
| A-7 | 18 suave | Se planta | Se planta |

Si la banca pide sobre 17 suave y después pasa a 12 duro, continúa pidiendo: la obligación se reevalúa después de cada carta. [S01][S02][S03]

### 11.3 Ronda sin manos pendientes

Puede no ser necesario completar la banca cuando no existe ninguna apuesta pendiente cuyo resultado dependa de ella. La regla debe fijarse expresamente; no simular cartas innecesarias por defecto ni omitirlas si afectan a un pago. [S04, sección 12]

## 12. Resolución de resultados

Tabla de la versión clásica:

| Situación | Resultado |
|---|---|
| Jugador se pasa | Pierde, aunque banca se pase después |
| Rendición válida | Pierde media apuesta |
| Jugador natural y banca natural | Empate |
| Jugador natural y banca sin natural | Gana con pago del natural |
| Banca natural y jugador sin natural | Pierde según política de responsabilidad aplicable |
| Banca se pasa y jugador sigue válido | Jugador gana normalmente 1:1 |
| Ambos válidos, jugador mayor | Gana normalmente 1:1 |
| Ambos válidos con mismo total ordinario | Empate |
| Ambos válidos, banca mayor | Pierde |

La tabla requiere registrar si la mano es natural y si ya fue liquidada. Un total numérico de 21 no describe por sí solo su resultado. [S02][S03]

## 13. Reparto americano y sin carta oculta

### 13.1 Carta oculta con comprobación — peek

La banca recibe dos cartas iniciales y comprueba su posible natural cuando muestra as o valor diez. Si lo tiene, termina la ronda antes de que los jugadores añadan apuestas de doblaje o división. [S03]

### 13.2 Sin carta oculta — no hole card

La banca recibe inicialmente solo una carta y obtiene la segunda después de las decisiones de los jugadores. Por eso puede aparecer un natural después de que ya se haya dividido o doblado.

También puede existir una carta oculta sin comprobación inicial. El momento de recibir la carta y el momento de comprobarla son variables diferentes. [S04, sección 7][S10]

### 13.3 Responsabilidad por apuestas adicionales

Distinguir al menos:

- Pérdida de todas las apuestas expuestas según el reglamento: puede incluir incrementos de split y double.
- OBO, original bets only: solo se pierde la apuesta original en las condiciones previstas y se devuelven las adicionales protegidas.

No asumir que «europeo» significa universalmente OBO ni que cualquier juego sin carta oculta cobra siempre todos los incrementos. Las políticas para apuestas de manos ya pasadas y otras excepciones deben definirse de forma específica; no inferirlas de tres letras. [S02][S10]

Ejemplo controlado, sin haberse pasado: principal 100 y doble adicional 100. Ante natural tardío de banca, un sistema con pérdida de ambos importes cobra 200; un sistema que protege ese incremento devuelve 100 y cobra solo el principal.

## 14. Número de mazos y barajado

### 14.1 Una o varias barajas

El número de mazos cambia la composición del conjunto de cartas. No determina por sí solo el pago del natural ni todas las reglas de split y double. Deben registrarse ambos aspectos de forma separada. [S03]

### 14.2 Zapato y descarte

En juegos con zapato, las cartas se extraen de un conjunto barajado y las utilizadas van al descarte. Se vuelve a barajar conforme al procedimiento adoptado; no debe presuponerse que ocurre después de cada ronda.

Un barajador continuo, un zapato finito y un generador digital con reposición por ronda son modelos diferentes. Una implementación debe declarar cuál reproduce y no mezclar sus supuestos. [S03][S04]

### 14.3 Preparación

Verificar número de mazos, cartas permitidas, barajado, corte, quemas y tratamiento de insuficiencia de cartas. Los procedimientos concretos dependen del reglamento; no trasladar a blackjack la quema antes de flop, turn y river propia del póquer.

## 15. Ejemplos resueltos

Casos construidos para aplicar las reglas; no son rondas históricas ni simulaciones estadísticas.

### 15.1 Ganar sin llegar a 21

Jugador 10-8 = 18, banca 10-7 = 17. Gana el jugador 1:1. No necesita pedir para buscar 21.

### 15.2 Pasarse antes que la banca

Jugador 10-6 pide un 8: total 24 y pierde. Si banca después termina en 25, no se reabre ni se devuelve la apuesta ya perdida.

### 15.3 Natural frente a 21 de tres cartas

Jugador A-Q inicial, banca 7-7-7. En clásico, el natural del jugador gana y recibe su pago especial. Si las manos se invierten, gana el natural de banca.

### 15.4 Natural frente a natural

Jugador A-K, banca A-10. Push.

### 15.5 Revalorar el as

Jugador A-6 = 17 suave; pide 10 y queda en 17 duro, no 27. Si luego pide 5, queda en 22 y pierde.

### 15.6 Split y resultados distintos

Pareja 8-8 con apuesta de 100. Añade 100 y divide. Primera mano 8-10 = 18; segunda 8-3-10 = 21. Frente a banca 20, primera pierde 100 y segunda gana 100 netos. Balance conjunto: 0.

### 15.7 As dividido y diez

A-A dividido y K recibido en la primera mano: total 21 común en el perfil clásico. Si banca termina en 21 no natural, empata esa mano; no cobra 3:2.

### 15.8 Banca H17

Banca A-6 pide 5: queda en 12 duro y debe pedir otra vez. Si recibe 6, termina en 18 duro.

### 15.9 Rendición tardía

Principal de 100, mano elegible y banca sin natural: se devuelven 50. Si se usa un procedimiento sin comprobación inicial, no debe garantizarse esa devolución antes de aplicar la condición sobre natural de banca.

### 15.10 Banca pasada

Jugador 20, banca 22. Gana el jugador: la banca se pasó.

### 15.11 No confundir neto y total

Natural 3:2 con apuesta de 200: ganancia 300, devolución de apuesta 200, total recibido 500. No describir 300 como devolución total.

### 15.12 Cinco cartas

2-3-4-5-6 = 20 de cinco cartas. No gana automáticamente: se compara normalmente con la banca.

## 16. Procedimientos e incidencias

### 16.1 Señales

En juegos boca arriba, son habituales señalar pedir tocando la mesa y plantarse moviendo la mano sobre las cartas. Doblar y dividir requieren colocar la apuesta adicional según la instrucción del crupier. La señal exacta y si se permite tocar cartas dependen del formato; no trasladar automáticamente gestos de una mesa con cartas en mano a otra boca arriba. [S01]

### 16.2 Apuestas cerradas

No retirar ni aumentar unilateralmente una apuesta después de conocer cartas. Las adiciones permitidas deben ser identificables como seguro, doble, split u otra opción autorizada. [S01][S04]

### 16.3 Error de reparto

Una carta expuesta, una carta de más a banca, un jugador omitido y un error de puntuación son incidencias diferentes. Detener la acción y llamar al supervisor antes de mezclar cartas o inventar una devolución general.

### 16.4 Cartas insuficientes

Definir cómo se completa la ronda y cuándo se baraja. No generar una carta adicional virtualmente ni reinsertar una carta activa en el mazo sin una regla expresa.

### 16.5 Desconexiones y temporizadores online

Un producto digital necesita reglas publicadas de acción automática, reconexión y cierre. Este documento no fija un estándar universal de timeout. Debe impedirse que una desconexión anule selectivamente pérdidas conocidas o permita modificar una decisión ya confirmada.

Este apartado constituye una recomendación de diseño documental, no una descripción de todas las plataformas comerciales.

## 17. Reglas y estrategia

### 17.1 Legal no significa óptimo

Una acción puede ser legal y tener una expectativa desfavorable. Por ejemplo, el reglamento puede permitir dividir dieces sin que eso convierta la división en una recomendación. Las guías estratégicas no sustituyen los permisos del reglamento. [S03]

### 17.2 No hay una tabla universal

La estrategia básica depende, entre otras condiciones, de:

- Número de mazos.
- S17 frente a H17.
- Permisos para doblar y dividir.
- Rendición temprana, tardía o inexistente.
- Carta oculta y responsabilidad por natural tardío.
- Tabla de pagos.

Este manual no añade una tabla de decisiones sin especificar por completo sus supuestos. [S03]

### 17.3 Comparación del pago del natural

Con apuesta de 100, un natural ganador 3:2 produce 150 netos, mientras que uno 6:5 produce 120. Son 30 menos por ese natural ganador. Esta diferencia no significa que la ventaja global de la casa aumente 30 puntos porcentuales: el efecto agregado también depende de la frecuencia de los resultados y del resto de reglas. [S01][S03]

### 17.4 Límites de la expectativa

Jugar correctamente no garantiza ganar una sesión ni una mano. El blackjack con dinero debe tratarse como entretenimiento con riesgo de pérdida, no como ingreso asegurado. Definir límites de tiempo y dinero evita confundir el aprendizaje de las reglas con una promesa de rentabilidad. [S01]

## 18. Perfil de partida y configuración

### 18.1 Perfil clásico propuesto para uso educativo

La siguiente selección es una configuración coherente para documentar o programar una partida; no se atribuye como estándar universal a ningún casino:

- Seis mazos de 52 cartas, sin comodines.
- Dos iniciales de banca, una oculta.
- Comprobación frente a as o diez.
- Banca S17.
- Natural 3:2; empate de naturales devuelve apuesta.
- Victoria ordinaria 1:1.
- Doblar únicamente con dos cartas, sobre cualquier total no terminado.
- Doblar después de dividir, salvo ases restringidos.
- Dividir por igualdad de rango, hasta cuatro manos.
- Ases: una sola división y una carta adicional por as.
- 21 de split no natural.
- Rendición tardía solo en la mano original de dos cartas, antes de otra acción.
- Seguro hasta media apuesta, pago 2:1.

### 18.2 Ejemplo YAML

```yaml
nombre: "Blackjack clásico educativo"
version_reglas: "1.0"
baraja:
  mazos: 6
  cartas_por_mazo: 52
  comodines: false
  modelo: "zapato_finito_sin_reposicion_entre_rondas"
  barajado: "segun_procedimiento_publicado"
banca:
  carta_oculta_inicial: true
  comprobacion_natural: ["A", "10", "J", "Q", "K"]
  soft_17: "stand"
pagos_netos:
  victoria_ordinaria: [1, 1]
  natural: [3, 2]
  seguro: [2, 1]
  empate: [0, 1]
  redondeo: "definir_segun_unidad_minima"
doble:
  habilitado: true
  solo_dos_cartas: true
  importe: "igual_a_apuesta_de_la_mano"
  despues_de_split: true
  despues_de_split_ases: false
split:
  criterio: "mismo_rango"
  maximo_manos: 4
  resplit_ases: false
  ases_solo_una_carta: true
  veintiuno_de_split_es_natural: false
rendicion:
  tipo: "late"
  solo_mano_original: true
  antes_de_otras_acciones: true
seguro:
  habilitado: true
  carta_visible_requerida: "A"
  proporcion_maxima: [1, 2]
```

Esta estructura es una propuesta técnica. Aún requiere definir límites de apuesta, denominaciones, política de barajado, temporizadores e incidencias antes de convertirse en especificación de producción.

### 18.3 Lista de comprobación

- [ ] Número de mazos y cartas retiradas definidos.
- [ ] Pago del natural visible.
- [ ] S17/H17 explícito.
- [ ] Momento de carta oculta y comprobación definido.
- [ ] Responsabilidad por natural tardío definida si procede.
- [ ] Totales, importes y momentos permitidos para doblar definidos.
- [ ] Criterio y máximo de splits definidos.
- [ ] Reglas especiales de ases documentadas.
- [ ] Rendición y seguro definidos.
- [ ] Pagos netos, devolución y redondeos distinguidos.
- [ ] Barajado e insuficiencia de cartas resueltos.
- [ ] Incidencias, supervisión y acciones automáticas previstas.

## 19. Casos de prueba para una implementación

Casos propuestos, derivados del perfil clásico anterior salvo indicación contraria. No son resultados de una simulación ejecutada.

| Caso | Entrada o condición | Resultado esperado |
|---|---|---|
| BJ-01 | A-K inicial original | Natural, total 21 |
| BJ-02 | 7-7-7 | Total 21, no natural |
| BJ-03 | A-6 | 17 suave |
| BJ-04 | A-6-10 | 17 duro |
| BJ-05 | A-A-9 | 21 suave, no natural |
| BJ-06 | K-Q-2 | Pasada |
| BJ-07 | Jugador pasado y banca pasada | Pérdida del jugador |
| BJ-08 | Natural contra natural | Push |
| BJ-09 | Natural contra 21 de tres cartas | Gana natural |
| BJ-10 | A-K originado por split | 21 común |
| BJ-11 | Banca A-6 en S17 | Se planta |
| BJ-12 | Banca A-6 en H17 | Pide |
| BJ-13 | Mano doblada ya recibió una carta | No puede pedir otra en clásico |
| BJ-14 | Intento de quinta mano con máximo cuatro | Split rechazado |
| BJ-15 | Seguro 50 sobre principal 100 | Dentro del máximo |
| BJ-16 | Seguro 60 sobre principal 100 | Rechazado por exceder máximo del perfil |
| BJ-17 | Total 20 contra 22 de banca, clásico | Victoria ordinaria |
| BJ-19 | Split de J-K con criterio mismo rango | Rechazado |
| BJ-20 | Rendición después de pedir | Rechazada en perfil base |
| BJ-21 | Natural ganador, apuesta 100, 3:2 | Neto +150, devolución total 250 |
| BJ-22 | Principal 100 y seguro 50, banca natural | Liquidar contratos por separado |

### 19.1 Estado mínimo por mano

Registrar al menos:

- Identificador, cartas y orden de recepción.
- Origen: inicial, split o intercambio.
- Apuesta real y, si existe, marcador gratuito.
- Total, suavidad y clasificación natural/no natural.
- Estado: activa, plantada, doblada, pasada, rendida o liquidada.
- Historial de split y restricciones particulares de ases.
- Ganancia neta y devolución total.

No volver a pagar una mano ya liquidada. No deducir «natural» únicamente a partir de total 21 y dos cartas sin revisar su origen. Estas son consecuencias de diseño de las reglas explicadas, no un estándar técnico oficial.

## 20. Glosario

| Término | Significado |
|---|---|
| Banca / dealer | Mano del casino y persona que dirige el reparto, según contexto |
| Blackjack / natural | As más valor diez en las dos iniciales elegibles |
| Bust | Pasarse de 21 |
| DAS | Double after split: doblar después de dividir |
| Double down | Aumentar apuesta bajo condición de una sola carta en clásico |
| Early surrender | Rendición previa a resolver el posible natural de banca |
| ENHC | European no hole card; requiere precisar sus condiciones económicas |
| Even money | Oferta de liquidación fija 1:1 de un natural frente a as |
| H17 | Banca pide con 17 suave |
| Hard / dura | Ningún as vale 11 |
| Hit | Pedir carta |
| Hole card | Carta oculta de banca |
| Insurance | Seguro contra natural de banca |
| Late surrender | Rendición que no protege frente al natural de banca |
| No hole card | Reparto sin carta oculta inicial |
| OBO | Original bets only; precisar alcance y excepciones |
| Peek | Comprobación del natural mediante carta oculta |
| Push | Empate con devolución de la apuesta real correspondiente |
| Resplit | Volver a dividir una pareja elegible |
| S17 | Banca se planta con todos los 17 |
| Shoe / zapato | Dispositivo/conjunto desde el que se reparten cartas |
| Soft / suave | Al menos un as vale 11 |
| Split | Separar una pareja en dos manos |
| Stand | Plantarse |
| Surrender | Rendirse con pérdida parcial según regla |
| Upcard | Carta visible de banca |

Terminología sintetizada de las fuentes de cada sección. [S01]–[S04][S10]

## 21. Limitaciones y discrepancias

### 21.1 No hay una federación única utilizada aquí

La página de World Poker Federation empleada en el manual anterior se refiere al póquer y no se utiliza como autoridad sobre blackjack. Para este documento se seleccionaron fuentes específicas del juego.

### 21.2 Fuentes de operador, regulador y análisis

- Las fuentes de operadores describen sus mesas o guías educativas.
- Un reglamento de Massachusetts se limita a ese contexto regulatorio.
- Wizard of Odds es una fuente analítica especializada, no un regulador ni el reglamento contractual de todos los proveedores.

Las páginas pueden actualizarse. Antes de usar este manual como reglamento contractual o de un producto con dinero real, se requiere una revisión de cumplimiento y de las reglas aprobadas para ese producto.

## 22. Trazabilidad documental

### Reglas generales y procedimientos

- [S01] [MGM Resorts — GameSense: Guide to Blackjack](https://www.mgmresorts.com/en/gamesense/guide-to-blackjack.html). Objetivo, acciones, pagos, seguro y diferencias entre mesas.
- [S02] [Ocean Casino Resort — How to play Blackjack at a Casino](https://www.theoceanac.com/casino/table-games/how-to-play-blackjack-at-a-casino). Natural, empates, dobles, splits, ases y devolución de incrementos ante natural de banca.
- [S03] [Wizard of Odds — Blackjack: Rules, Odds & Basic Strategy](https://wizardofodds.com/games/blackjack/). Marco general, composición y variaciones.
- [S04] [Massachusetts Gaming Commission — Spanish 21 Rules](https://massgaming.com/wp-content/uploads/Rules-Spanish-21-10-08-2020.pdf). Reglamento de otra modalidad; aquí solo se usa como contraste en reglas comunes a todo blackjack: ases, barajado, apuestas y banca.

### Análisis y contraste

- [S07] [Wizard of Odds — Double Exposure](https://wizardofodds.com/games/double-exposure/). Solo como contraste sobre el criterio para dividir parejas.
- [S10] [Wizard of Odds — Live Dealer Blackjack; comparación de peek, no-hole-card y surrender](https://wizardofodds.com/online-casinos/live-dealer/blackjack/).
- [S14] [Washington State Gambling Commission — Blackjack Game Rules, revisión de abril de 2018](https://wsgc.wa.gov/sites/default/files/2023-11/Blackjack%20Game%20Rules%20Revised%20April%202018%20cc.pdf). Requisitos de publicación de pagos y redondeos en ese marco específico.

## Conclusión

Para definir una partida de blackjack no basta con anunciar «llegar a 21». Es necesario precisar qué es un natural, cómo actúa la banca, qué acciones están permitidas y cómo se liquidan cada apuesta y sus excepciones.

Este documento fija un perfil clásico explícito, con sus opciones de mesa, ejemplos y casos de prueba, para que cada regla quede definida antes de implementarla.
