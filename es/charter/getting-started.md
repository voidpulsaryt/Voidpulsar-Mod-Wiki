# Primeros pasos

Pon Charter en el servidor y en cada cliente y arranca el servidor una vez. Guarda su configuración en `config/charter-common.toml`.

Antes de nada, decide cómo van a pagar los jugadores. Con Lightman's Currency instalado, todo sale de las cuentas bancarias de los jugadores. Sin él, los jugadores pagan con esmeraldas, una esmeralda por cada moneda de oro. [Configuration](/charter/configuration) (en inglés) explica cómo cambiar esa equivalencia.

## Tu primer pueblo

Ponte donde quieras el pueblo y usa `/town new <nombre>`. Cuesta 10 de oro por defecto, reclama el chunk en el que estás y convierte tu posición en el spawn del pueblo.

`/town` abre la pantalla del pueblo. Todo lo que hay en ella también es un comando, y están todos en [Commands](/charter/commands). Mete algo de dinero en el banco del pueblo con `/town deposit 5g`, y después ve a la pestaña **Land** y haz clic en el terreno libre junto a tu pueblo para reclamar más. Para verlo en grande, `/town map` abre un mapa que puedes arrastrar, acercar y usar para reclamar, incluso un recuadro de chunks a la vez.

Para que entre gente, invítala con `/town invite <jugador>`, o abre el pueblo a cualquiera con `/town toggle open`.

## Correo

Fabrica un buzón con tres lingotes de hierro, un cofre y una valla, y colócalo junto a tu puerta. El correo que te envían te espera allí, y el cartero lo trae cuando estás cerca. [Mail and couriers](/charter/mail) explica las cartas, los paquetes y los contratos de mensajería.

## Jugadores sin pueblo

Cualquiera puede proteger su propio terreno con `/claim here`. Ver [Your own land](/charter/claims).

## Si vienes de Flan

Mientras Flan siga instalado, usa `/charter importflan` una vez. Cada protección de Flan se convierte en una protección de Charter, y después puedes quitar Flan.

Antes de abrir el servidor, prueba tus precios en la [calculadora de costes](/charter/costs).
