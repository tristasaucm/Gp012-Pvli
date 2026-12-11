import AnsiedadBattle from '../CharactersOnBattle/Enemies/Basic/AnsiedadBattle.js';
import TraumaBattle from '../CharactersOnBattle/Enemies/Basic/TraumaBattle.js';
import PesadillaBattle from '../CharactersOnBattle/Enemies/Basic/PesadillaBattle.js';
import AuraVisualBattle from '../CharactersOnBattle/Enemies/Basic/AuraVisualBattle.js';
import EstresBattle from '../CharactersOnBattle/Enemies/Basic/EstresBattle.js';
import Anorexia from '../CharactersOnBattle/Enemies/Bosses/Anorexia.js'
import Alegria from '../CharactersOnBattle/Emotions/Alegria.js';
import Tristeza from '../CharactersOnBattle/Emotions/Tristeza.js';
import Miedo from '../CharactersOnBattle/Emotions/Miedo.js';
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
    this.storedEmotionsQueue = [];
    this.storedEnemiesQueue = [];
    this.rndPerc = new Phaser.Math.RandomDataGenerator();  // Generador de números aleatorios de Phaser
}
create(){
    // Reiniciamos el array de salas visitadas
    gameManager.ResetSalasVisitadas();
    // Fondo del juego
    this.add.image(0,0,'fondojuego').setOrigin(0,0).setDisplaySize(this.scale.width, this.scale.height);

    this.createEmotions(2);

    if (gameManager.getBoss()) this.createBoss();
    if(this.emotionsQueue.length + this.storedEmotionsQueue.length < 2)
    {
        this.createEnemies(2);
    }
    else this.createEnemies(5);

    gameManager.SetEnemiesQueue(this.enemiesQueue);

    // Mete todos los enemigos y personajes
    this.charactersQueue = [...this.emotionsQueue, ...this.enemiesQueue];

    // Reordena segun el action value
    this.charactersQueue.sort((a, b) => a.getCurrentAV() - b.getCurrentAV());

    /* == HUD Y FONDOS == */
    hud.init(this, true);
    hud.createTurnsUI(this.charactersQueue)
    hud.createCambioEmotion(this.storedEmotionsQueue)
    panelManager.init(this);
    panelManager.setPauseButton();

    combatManager.init(this.charactersQueue, this.emotionsQueue, this.enemiesQueue, this.storedEnemiesQueue, this.storedEmotionsQueue);
    combatManager.actualTurn();  // Primer turno del combate, le toca actuar al personaje en la posición [0] de 'charactersQueue'
}
createEnemies(amount)
{
    this.enemiesQueue = [];
    this.storedEnemies = [];
    let enemyIndex = 0;
    let enemies = ['ansiedad', 'trauma', 'pesadilla', 'auravisual', 'estres'];
    let enemyAmount = [0, 0, 0, 0, 0];
    let rnd = Phaser.Math.Between(0, enemies.length - 1);

    for (let i = 0; i < amount; i++)
    {
        /* == ENEMIGOS RANDOM == */ 
        switch (enemies[rnd]) 
        {
            case ('ansiedad'):
                if (i < 3) this.enemiesQueue.push(new AnsiedadBattle(this, 'ansiedad', 200, 20, 80, enemyIndex));
                else {
                    let enmy = new AnsiedadBattle(this, 'ansiedad', 200, 20, 80, enemyIndex)
                    this.storedEnemiesQueue.push(enmy);
                    enmy.setVisible(false);
                }
                enemyIndex++;
            break;

            case ('trauma'):
                if (i < 3) this.enemiesQueue.push(new TraumaBattle(this, 'trauma', 100, 15, 90, enemyIndex));
                else {
                    let enmy1 = new TraumaBattle(this, 'trauma', 100, 15, 90, enemyIndex);
                    this.storedEnemiesQueue.push(enmy1);
                    enmy1.setVisible(false);
                }
                enemyIndex++;
            break;

            case ('pesadilla'):
                if (i < 3) this.enemiesQueue.push(new PesadillaBattle(this, 'pesadilla', 120, 20, 75, enemyIndex));
                else {
                    let enmy2 = new PesadillaBattle(this, 'pesadilla', 120, 20, 75, enemyIndex);
                    this.storedEnemiesQueue.push(enmy2);
                    enmy2.setVisible(false);
                }
                enemyIndex++;
            break;

            case ('auravisual'):
                if (i < 3) this.enemiesQueue.push(new AuraVisualBattle(this, 'auravisual', 120, 20, 75, enemyIndex));
                else {
                    let enmy3 = new AuraVisualBattle(this, 'auravisual', 120, 20, 75, enemyIndex);
                    this.storedEnemiesQueue.push(enmy3);
                    enmy3.setVisible(false);
                }
                enemyIndex++;
            break;

            case('estres'):
                if (i < 3) this.enemiesQueue.push(new EstresBattle(this, 'estres', 120, 20, 75, enemyIndex));
                else {
                    let enmy4 = new EstresBattle(this, 'estres', 120, 20, 75, enemyIndex);
                    this.storedEnemiesQueue.push(enmy4);
                    enmy4.setVisible(false);
                }
                enemyIndex++;
            break;
        }
        enemyAmount[rnd]++;
        if (enemyAmount[rnd] >=2){
            enemies.splice(rnd, 1);
            enemyAmount.splice(rnd, 1);
        }
        rnd = Phaser.Math.Between(0, enemies.length - 1);
    }

    if(this.enemiesQueue.length < 2){
       this.enemiesQueue[0].setPosition(600, 300);
       this.enemiesQueue[1].setPosition(700, 340);
    }
    else{
       this.enemiesQueue[0].setPosition(600, 300);
       this.enemiesQueue[1].setPosition(700, 340);
       this.enemiesQueue[2].setPosition(550, 380);
    }
}
createEmotions(amount)
{
    this.emotionsQueue = [];
    this.storedEmotionsQueue = [];
    let emotionsQueueAux = gameManager.createEmotionsQueue(this);
    let i = 0;

    while (i < emotionsQueueAux.length)
    {
        if (i < amount)
        {
            this.emotionsQueue.push(emotionsQueueAux[i]);
            this.emotionsQueue[i].setPosition(100 + 150 * i, 350);
        }
        else this.storedEmotionsQueue.push(emotionsQueueAux[i]);
        i++;
    }
    this.storedEmotionsQueue.forEach(emotion => 
    {
        emotion.setVisible(false);
    });
}

createBoss()
{
    this.enemiesQueue.push(new Bipolaridad(this, 'bipolaridad', 300, 100, 150, 0));
    this.enemiesQueue[0].setPosition(600, 150);
}
}