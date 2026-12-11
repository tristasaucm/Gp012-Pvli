# Arquitectura de Mental BreakDown

Este documento describe la organización del código de la versión actual. El diseño de las mecánicas y del contenido se recoge en el [GDD](GDD.md).


## 1. Organización de Carpetas

| Carpeta | Descripción |
| :--- | :--- |
| `src/Scenes/` | Combate y creación de salas aleatorias. |
| `src/managers/` | Manejo de paneles, inventario y control de velocidades del combate. |
| `src/CharactersOnDungeon/` | Movimiento del personaje durante la fase de exploración. |
| `src/CharactersOnBattle/` | Objeto padre de los personajes. |
| `src/CharactersOnBattle/Emotions` | Temporización de ataques y elección de objetivos. |
| `src/CharactersOnBattle/Enemies/Basic` | Enemigos básicos del combate. |
| `src/CharactersOnBattle/Enemies/Boss` | *Bosses* (o jefes) del combate. |
| `src/` | HUD, estados y efectos de juego. |
| `lib/` | Biblioteca de Phaser. |
| `assets/` | *Sprites* utilizados por el juego. |
| `data/` | Archivos JSON para la creación de objetos y decisiones. |
| `css/` | Estilo de la página web. |


## 2. Escenas y navegación

| Escena | Descripción |
| :--- | :--- |
| [LoadScene.js](src/Scenes/LoadScene.js) | Primera escena que carga todos los archivos del juego antes de empezar. |
| [MenuScene.js](src/Scenes/MenuScene.js) | Menú principal donde se puede elegir jugar o ver los créditos. |
| [SelectionScene.js](src/scenes/SelectionScene.js) | Gestiona la elección del personaje inicial si cuentas con más de uno desbloqueado. |
| [DungeonScene.js](src/scenes/DungeonScene.js) | Muestra la exploración del mundo y genera todos los tipos de salas. |
| [GameScene.js](src/scenes/GameScene.js) | Escena en la cual ocurre el combate y se va reciclando para todos los combates. |
| [CreditsScene.js](src/scenes/CreditsScene.js) | Muestra los créditos y te permite regresar al menú. |


## 3. Gestión de combates

* **[CombatManager](src/managers/CombatManager.js):** Gestión de turnos y AV (*Action Values*) y paso de turnos a rivales. `actualTurn()` actualiza el turno actual dependiendo de si le toca al jugador o al enemigo.
* **[Character](src/CharactersOnBattle/Character.js):** Clase padre de todos los personajes que participan en el combate. Aplica los estados y gestiona la vida y las estadísticas del personaje.
* **[GameManager](src/Managers/GameManager.js):** Gestiona las colas de turnos de ambos bandos y almacena la de las emociones para conservarlas a lo largo del tiempo. También se encarga de gestionar la locura mediante `AddCraiziness(Craiziness)`; si esta sube mucho, se pierde la partida.
* **[Hud](src/Hud.js):** Lleva los aspectos visuales de las barras de vida, los botones de turno y la barra de velocidad.


## 4. Generación de Salas

* **[DungeonScene](src/scenes/DungeonScene.js):** Genera nuevas salas en función de los parámetros que recibe por el `init` y va estableciendo los eventos que ocurren en la exploración.
* **[GameManager](src/Managers/GameManager.js):** Lleva el inventario del jugador con `saveInventory(inventory)` para ir guardando lo que se encuentra. **[PanelManager](src/Managers/PanelManager.js)** lleva la representación del inventario.
* **[Mod](src/Mod.js):** En los eventos de elección, activa los efectos al ser seleccionado.


## 5. Managers

* **[GameManager](src/Managers/GameManager.js):** Es el encargado de guardar todo entre escenas; guarda el *array* de los personajes desbloqueados aunque se salga de una partida para poder jugar nuevas partidas más avanzadas.
* **[CombatManager](src/managers/CombatManager.js):** Controla toda la lógica del combate y es el principal engranaje que une todo el combate.
* **[PanelManager](src/Managers/PanelManager.js):** Lleva el menú de pausa, la representación del inventario y los paneles de victoria y derrota.

## 6. Herencia de Clases En Combate
```mermaid
flowchart TD
    Character["Character.js"] --> Emotions["/Emotions"]
    Character --> Enemies["/Enemies"]
    Enemies --> Basic["/Basic"]
    Basic --> Ansiedad["AnsiedadBattle.js"]
    Basic --> AuraVisual["AuraVisualBattle.js"]
    Basic --> Pesadilla["PesadillaBattle.js"]
    Basic --> Trauma["TraumaBattle.js"]
    Enemies --> Bosses["/Bosses"]
    Bosses --> Boss[Boss.js]
    Boss --> Anorexia[Anorexia.js]
    Boss --> Bipolaridad[Bipolaridad.js]
    Boss --> Psicosis[Psicosis.js]
    Emotions --> Alegria[Alegria.js]
    Emotions --> Tristeza[Tristeza.js]
    Emotions --> Miedo[Miedo.js]
    Emotions --> Ira[Ira.js]
   
```
