import {gameManager} from './GameManager.js';
import {hud} from '../Hud.js';
import {panelManager} from '../Managers/PanelManager.js';
class CombatManager{
/**
     *
     * @param {Scene} scene // Tener un puntero a todos los atributos de la escena de combate
     *
     */
    constructor()
    {
        this.charactersQueue = [];
        this.emotionsQueue = [];
        this.enemiesQueue = [];
        this.rndPerc = new Phaser.Math.RandomDataGenerator();  // Generador de números aleatorios de Phaser
    }
    init(characters, emotions, enemies, storedEnemies, storedEmotions){
        this.charactersQueue = characters;
        this.emotionsQueue = emotions;
        this.enemiesQueue = enemies;
        this.storedEnemiesQueue = storedEnemies;
        this.storedEmotionsQueue = storedEmotions;
    }
    actualTurn()
    {
        console.log (this.charactersQueue);
        if (this.charactersQueue[0].isEnemy())  // Vemos si el personaje más rapido es un enemigo (si no, será siempre una emoción)
        {
            console.log ("[TURNO ENEMIGO]");


            hud.disableSkillButtons();
            this.charactersQueue[0].once('animationcomplete', () =>
            {
                this.charactersQueue[0].play(this.charactersQueue[0].idleAnim); // Volver a idle según el enemigo
                this.charactersQueue[0].action(this.emotionsQueue, this.enemiesQueue);
                this.nextCharactersTurn();  // Avanzar el turno después
            });
            this.charactersQueue[0].play(this.charactersQueue[0].attackAnim);
        }
        else
        {
            console.log ("[TURNO JUGADOR]");
            this.changeAndShowButtonSkills();
        }
    }
   
    changeAndShowButtonSkills()
    {
        // Mostrar los botones
        hud.enableSkillButtons(this.charactersQueue[0]);

        /* == BOTÓN BÁSICO == */
        hud.changeBasicButtonFunction(() => {
            this.charactersQueue[0].BasicAttack(this);
        });
        /* == BOTÓN HABILIDAD == */
        hud.changeHabilityButtonFunction(() => {
            this.charactersQueue[0].Skill(this);
        });
        /* == BOTÓN DEFINITIVA == */
        hud.changeDefinitiveButtonFunction(() => {
            this.charactersQueue[0].Ultimate(this);
        });
    }
    // Serie de funciones para calcular el siguiente turno
    nextCharactersTurn()
    {
        hud.updateHealthBars();
        this.cleanDeadCharacters(); // Eliminamos los personajes que esten muertos
        this.updateaVs();  // Modificamos los aVs de todos los personajes para que la cola avance "virtualmente" (aún no se cambia ninguna posición)
        this.resortCharactersQueue();  // Ahora sí, se reordena la lista para colocar al que acaba de actuar dónde le toca, y determinar quién actua ahora
        if (this.charactersQueue[0].isEnemy()) hud.setTurnoRival();
        else hud.setTurnoJugador();
        if (!this.enemiesQueue.length == 0 && !this.emotionsQueue.length == 0) this.actualTurn();
        else{
            if(this.enemiesQueue.length == 0) panelManager.addVictoryPanel();
            else panelManager.addLosePanel();
            combatManager.updateMods();
        }
    }
    cleanDeadCharacters()
    {
        // Funcion auxiliar para procesar cualquier array de personajes
        const processQueue = (queue) => {
            return queue.filter(character =>
            {
                if (!character.isAlive()) {
                    // Destruye el sprite / objeto visual en Phaser para que desaparezca
                    if (character.active) {
                        character.play(character.dieAnim);
                        character.once('animationcomplete', () =>
                        {
                            if(character.isEnemy())
                            {
                                this.updateEnemies(character);
                            }
                            else this.updateEmotion(character);

                            character.destroy();
                        });
                    }
                    return false; // Lo elimina del array
                }
                return true; // Lo mantiene en el array si sigue vivo
            });
        };
       
        // Aplicamos la limpieza a todas las colas
        this.enemiesQueue = processQueue(this.enemiesQueue);
        this.emotionsQueue = processQueue(this.emotionsQueue);
        this.charactersQueue = processQueue(this.charactersQueue);
        gameManager.SetEmotionsQueue(this.emotionsQueue);
        gameManager.SetEnemiesQueue(this.enemiesQueue);
    }
    // Actualiza el action value de todos los personajes
    updateaVs()
    {
        let sus = this.charactersQueue[0].getCurrentAV();  // aV actual del personaje que acaba de actuar
       
        this.charactersQueue.forEach((character) =>  // forEach: por cada 'character' en 'charactersQueue'...
        {
            character.setAV(-sus); // Se le resta el 'sus' de antes al aV de cada personaje
        });

        this.charactersQueue[0].setAV(this.charactersQueue[0].getBaseAV());  // Se reinicia el aV del personaje que acaba de actuar
    }
    // Orden de prioridades: aV actual, velocidad actual, enemigo > emoción, y menor nº de acciones en este combate. Si todo esto coincide, se lanza una moneda
    resortCharactersQueue()
    {
        let i = 0;
        let found = false;

        let first = this.charactersQueue[0];
       
        while ((i + 1) < this.charactersQueue.length && !found)  // La condición está a (i + 1) para que no compare al elemento [0] consigo mismo
        {
            let act = this.charactersQueue[i + 1];

            if (first.getCurrentAV() < act.getCurrentAV()) found = true;  // Compara aVs...
           
            else if (first.getCurrentAV() == act.getCurrentAV())
            {
                if (first.getCurrentSpeed() > act.getCurrentSpeed()) found = true;  // Compara velocidades...
                else if (first.getCurrentSpeed() == act.getCurrentSpeed())
                {
                    if (first.isEnemy())  // Mira si 'first' es 'Enemy' y después compara
                    {
                        if (act.isEnemy())
                        {
                            if (first.getactionsThisBattle() < act.getactionsThisBattle()) found = true;
                            else if (first.getactionsThisBattle() == act.getactionsThisBattle())
                            {
                                let coinflip = this.rndPerc.frac();
                                if (coinflip < 0.5) found = true;
                            }
                        }

                        else found = true;
                    }

                    else if (!act.isEnemy())  // Si 'first' no es 'Enemy' tiene que ser 'Alegria' (próximamente 'Emotion' o algo así)...
                    {
                        if (first.getactionsThisBattle() < act.getactionsThisBattle()) found = true;  // Compara nº de acciones en este combate...
                        else if (first.getactionsThisBattle() == act.getactionsThisBattle())
                        {
                            let coinflip = this.rndPerc.frac();  // Si TODO coincide, "tira una moneda"
                            if (coinflip < 0.5) found = true;  // Si sale menos de 0,5 (se podría poner al revés), 'first' gana la prioridad
                        }
                    }
                }
            }

            if (!found) i++;  // Nunca se comprueba si 'act' tiene más aV que 'first', pero es análogo a que 'found' sea 'false' en este punto del código
        }

        Phaser.Utils.Array.MoveTo(this.charactersQueue, first, i);  // Método de Phaser que "inserta" un elemento de un array en una posición (i) de ese mismo array
    }
    chooseTarget(callback, type)
    {
        type.forEach(target => {


            target.removeAllListeners("pointerdown");
            target.setInteractive();
            target.once("pointerdown", () =>
            {
                type.forEach(e =>
                {
                    e.disableInteractive();
                    e.removeAllListeners("pointerdown");
                });
                callback(target);
            });
        });
    }
    updateEnemies(enemy)
    {
        if (this.enemiesQueue.length < 3 && this.storedEnemiesQueue.length > 0)
        {
            let x = enemy.x;
            let y = enemy.y;

            this.charactersQueue.push(this.storedEnemiesQueue[0]);
            this.enemiesQueue.push(this.storedEnemiesQueue[0]);

            this.storedEnemiesQueue[0].setPosition(x, y);
            this.storedEnemiesQueue[0].setVisible(true);
            this.storedEnemiesQueue[0].setIndex(enemy.getIndex());
           
            hud.updateHealthBars();
            this.resortCharactersQueue();
            this.storedEnemiesQueue.shift();
        }
    }
    updateEmotion(emotion)
    {
        if (this.emotionsQueue.length < 2 && this.storedEmotionQueue.length > 0)
        {
            let x = emotion.x;
            let y = emotion.y;

            this.charactersQueue.push(this.storedEmotionQueue[0]);
            this.emotionsQueue.push(this.storedEmotionQueue[0]);

            this.storedEmotionQueue[0].setPosition(x, y);
            this.storedEmotionQueue[0].setVisible(true);
            this.storedEmotionQueue[0].setIndex(enemy.getIndex());
           
            hud.updateHealthBars();
            this.resortCharactersQueue();
            this.storedEmotionQueue.shift();
        }
    }
}
export const combatManager = new CombatManager();
