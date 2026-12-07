import AnsiedadBattle from '../CharactersOnBattle/Enemies/Basic/AnsiedadBattle.js';
import TraumaBattle from '../CharactersOnBattle/Enemies/Basic/TraumaBattle.js';
import PesadillaBattle from '../CharactersOnBattle/Enemies/Basic/PesadillaBattle.js';
import Alegria from '../CharactersOnBattle/Emotions/Alegria.js';
import Tristeza from '../CharactersOnBattle/Emotions/Tristeza.js';
import {hud} from '../Hud.js';
import {gameManager} from '../Managers/GameManager.js';
import {combatManager} from '../Managers/CombatManager.js';
import {panelManager} from '../Managers/PanelManager.js';
/**
 * Escena principal.
 * @extends Phaser.Scene
 */
export default class Game extends Phaser.Scene{

    /**
     * @param {Character[]} charactersQueue - Lista completa de los personajes (emociones y enemigos) del combate, ordenada para determinar a quién le toca
     * @param {Character[]} emotionsQueue - Lista completa de las emociones que van a estar en combate
     * @param {Character[]} enemiesQueue - Lista completa de los enemigos que van a estar en combate
     */

constructor()
{
    super({key: 'game'});
    this.emotionsQueue = [];
    this.enemiesQueue = [];
    this.charactersQueue = [];

    this.storedEmotionQueue = [];
    this.storedEnemiesQueue = [];
}
init({posmazX = 100,posmazY = 300,currentSala = 0,data}){
    //Posicion actual de la mazmorra
    this.posmazX = posmazX;
    this.posmazY = posmazY;
    this.sala = currentSala;

    // Lista de los personajes
    this.emotionsQueue = [];
    this.enemiesQueue = [];
    this.charactersQueue = [];
    this.storedEmotionQueue = [];
    this.storedEnemiesQueue = [];
    this.rndPerc = new Phaser.Math.RandomDataGenerator();  // Generador de números aleatorios de Phaser
}
create()
{
    // Fondo del juego
    this.add.image(0,0,'fondojuego').setOrigin(0,0).setDisplaySize(this.scale.width, this.scale.height);

    this.createEnemies(5);

    // Creamos personaje para la escena
    let characterIndex = 0;
    this.emotionsQueue.push(new Alegria(this, 'alegria', 400, 30, 100, characterIndex))
    characterIndex++;
    this.emotionsQueue.push(new Tristeza(this, 'tristeza', 400, 30, 100, characterIndex))

    this.emotionsQueue[0].play('alegria_idle');
    this.emotionsQueue[1].play('tristeza_idle');

    // Mete todos los enemigos y personajes
    this.charactersQueue = [...this.emotionsQueue, ...this.enemiesQueue];
    
    gameManager.SetEmotionsQueue(this.emotionsQueue);
    gameManager.SetEnemiesQueue(this.enemiesQueue);

    // Reordena segun el action value
    this.charactersQueue.sort((a, b) => a.getCurrentAV() - b.getCurrentAV());

    // Posicionamos las emociones
    this.emotionsQueue[0].setPosition(250, 350);
    this.emotionsQueue[1].setPosition(100, 350);

    // Posicionamos los enemigos
    this.enemiesQueue[0].setPosition(600, 300);
    this.enemiesQueue[1].setPosition(550, 380);
    this.enemiesQueue[2].setPosition(700, 340);

    /* == HUD Y FONDOS == */
    hud.init(this, true);
    panelManager.init(this);
    panelManager.setPauseButton();

    combatManager.init(this.charactersQueue, this.emotionsQueue, this.enemiesQueue, this.storedEnemiesQueue, this.storedEmotionsQueue);
    combatManager.actualTurn();  // Primer turno del combate, le toca actuar al personaje en la posición [0] de 'charactersQueue'
}
createEnemies(amount)
{
    let enemyIndex = 0;
    let rnd = Math.floor(Math.random() * 3);

    for (let i = 0; i < amount; i++)
    {
        /* == ENEMIGOS RANDOM == */ 
        
        if (i < 3)
        {
            switch (rnd) 
            {
                case (0):
                    this.enemiesQueue.push(new AnsiedadBattle(this, 'ansiedad', 200, 20, 80, enemyIndex))
                    enemyIndex++;
                    break;
                case (1):
                    this.enemiesQueue.push(new TraumaBattle(this, 'trauma', 100, 15, 90, enemyIndex))
                    enemyIndex++;
                    break;
                case (2):
                    this.enemiesQueue.push(new PesadillaBattle(this, 'pesadilla', 120, 20, 75, enemyIndex))
                    enemyIndex++;
                    break;
            }
        }
        else
        {
            switch (rnd) 
            {
                case (0):
                    this.storedEnemiesQueue.push(new AnsiedadBattle(this, 'ansiedad', 200, 20, 80, enemyIndex))
                    enemyIndex++;
                    break;
                case (1):
                    this.storedEnemiesQueue.push(new TraumaBattle(this, 'trauma', 100, 15, 90, enemyIndex))
                    enemyIndex++;
                    break;
                case (2):
                    this.storedEnemiesQueue.push(new PesadillaBattle(this, 'pesadilla', 120, 20, 75, enemyIndex))
                    enemyIndex++;
                    break;
            }
        }
        rnd = Math.floor(Math.random() * 3);
    }
    this.storedEnemiesQueue.forEach(enemy => 
    {
        enemy.setVisible(false);
    });
}
}