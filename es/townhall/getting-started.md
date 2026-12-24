# Primeros pasos

Pon Townhall en el servidor y en cada cliente y arranca el servidor una vez. Se crea `config/townhall/`, que contiene:

- `votifier/public.key` y `votifier/private.key`, un par de claves para las listas de servidores con Votifier v1
- `votifier/tokens.json`, un token para las listas con NuVotifier v2
- `votes.json`, tus webs de votación y lo que da cada voto
- `daily.json`, las recompensas diarias por conectarse
- `crates/vote.json` y `crates/legendary.json`, dos cajas de ejemplo para copiar
- `buttons/`, botones de ejemplo para las pantallas de las cajas

A partir de ahí:

1. Configura las votaciones siguiendo [Voting](/townhall/voting) (en inglés). Abre el puerto de votos (8192, TCP) en el panel de tu hosting, y `/townhall info` te muestra la clave y el token que piden las listas.
2. Coloca una caja. Saca un bloque Crate de la pestaña creativa, ponlo en el suelo, míralo y usa `/crate set <caja>`. El Crate Configurator cambia su modelo.
3. Ponte donde deben aparecer los jugadores nuevos y usa `/setspawn`. Los jugadores aparecen y reaparecen en ese bloque exacto (ver [Spawn and teleports](/townhall/teleports)).
4. Decide qué comandos ofrecer. Cada uno puede estar abierto a todos, reservado a los operadores o desactivado, en `config/townhall-common.toml` o en el [editor de configuración](/config). [Permissions](/townhall/permissions) explica cómo funciona con LuckPerms, y la [lista de nodos](/permissions) tiene todos listos para copiar.

Para cambiar las recompensas sin tocar JSON, usa el [editor de recompensas](/rewards) y después `/townhall reload`.
