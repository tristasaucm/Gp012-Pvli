import AnsiedadBattle from '../CharactersOnBattle/Enemies/Basic/AnsiedadBattle.js';
import TraumaBattle from '../CharactersOnBattle/Enemies/Basic/TraumaBattle.js';
import Alegria from '../CharactersOnBattle/Emotions/Alegria.js';
import Hud from '../Hud.js';
import GameManager from '../Managers/GameManager.js';
import CombatManager from '../Managers/CombatManager.js';
import PanelManager from '../Managers/PanelManager.js';
import BarraLocura from '../Managers/BarraLocura.js';
/**
 * Escena principal.
 * @extends Phaser.Scene
 */
export default class Game extends Phaser.Scene{

    /**
     * @param {Character[]} charactersQueue - Lista completa de los personajes (emociones y enemigos) del combate, ordenada para determinar a quién le toca
     * @param {Character[]} emotionsQueue - Lista completa de las emociones que van a estar en combate
     * @param {Character[]} enemiesQueue - Lista completa de los enemigos que van a estar en combate
     * @param {Character} selectedEnemy - Enemigo seleccionado
     */

constructor()
{
    super({key: 'game'});
    this.emotionsQueue = [];
    this.enemiesQueue = [];
    this.charactersQueue = [];
    this.CombatManager = new CombatManager(this)
    this.PanelManager = new PanelManager(this)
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
    this.rndPerc = new Phaser.Math.RandomDataGenerator();  // Generador de números aleatorios de Phaser
}
create(){
    // Fondo del juego
    this.add.image(0,0,'fondojuego').setOrigin(0,0).setDisplaySize(this.scale.width, this.scale.height);
    
    /* == HUD Y FONDOS == */
    this.hud = new Hud(this);
    this.BarraLocura = new BarraLocura(this,270);
    
    /* == PERSONAJES EN COMBATE Y TURNOS == */ //(temporal)
    let enemyIndex = 0;
    // Creamos los enemigos de la escena
    this.enemiesQueue.push(new AnsiedadBattle(this, 'ansiedad', 100, 20, 80, enemyIndex))
    enemyIndex++;
    this.enemiesQueue.push(new TraumaBattle(this, 'trauma', 100, 15, 90, enemyIndex))
    enemyIndex++;

    this.enemiesQueue[0].play('ansiedad_idle');
    this.enemiesQueue[1].play('trauma_idle');

    let characterIndex = 0;
    // Creamos personaje para la escena
    this.emotionsQueue.push(new Alegria(this, 'alegria', 400, 30, 100, characterIndex))
    characterIndex++;

    this.emotionsQueue[0].play('alegria_idle');

    // Mete todos los enemigos y personajes
    this.charactersQueue = [...this.emotionsQueue, ...this.enemiesQueue];

    GameManager.Instance.SetEmotionsQueue(this.emotionsQueue);
    GameManager.Instance.SetEnemiesQueue(this.enemiesQueue);
    // Crea las barras de vida
    this.hud.createHealthBars();

    // Reordena segun el action value
    this.charactersQueue.sort((a, b) => a.getCurrentAV() - b.getCurrentAV());

    // Posicionamos las emociones
    this.emotionsQueue[0].setPosition(250, 350);
    this.emotionsQueue[0].setScale(4);

    // Posicionamos los enemigos
    this.enemiesQueue[0].setPosition(550, 270);
    this.enemiesQueue[0].setScale(4);
    this.enemiesQueue[1].setPosition(600, 380);
    this.enemiesQueue[1].setScale(4);

    /* == BOTÓN MENU == */
    this.pointer = this.input.activePointer;
    //let botonBackMenu = this.add.text(650, 30 ,"MAZMORRA", 
    //{
    //    fontSize: "32px",
    //    color: "#ffffff",
    //    backgroundColor: "#2266aa",
    //    padding: { x: 20, y: 10 }
    //});
    //botonBackMenu.setScale(0.8);
    //botonBackMenu.setOrigin(0.5,0.5);//Cambiamos su origen
    //botonBackMenu.setInteractive({ useHandCursor: true }); // hacemos que sea un botón
    //botonBackMenu.setScrollFactor(0,0);//Ponemos que pertenezca al HUD
    //botonBackMenu.on("pointerover",()=>
    //{
    //    botonBackMenu.setScale(1);
    //    botonBackMenu.setStyle({ backgroundColor: "#4488dd" });
    //});
    //botonBackMenu.on("pointerout",()=>{
    //    botonBackMenu.setScale(0.8);
    //    botonBackMenu.setStyle({ backgroundColor: "#2266aa" });
    //});
    //botonBackMenu.on("pointerdown",()=>{
    //    this.scene.start("Dungeon",{posX: this.posmazX,posY: this.posmazY});
    //});
       const botonPausa = this.add.text(760, 25, "[]", {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 5, y: 5 }
        });

        botonPausa.setOrigin(0.5);
        botonPausa.setInteractive({ useHandCursor: true });

        // Al pasar el ratón por encima
        botonPausa.on("pointerover", () => {
            botonPausa.setStyle({ backgroundColor: "#4488dd" });
            this.tweens.add
            ({
                targets: botonPausa,
                scale: 1.2,
                alpha: 255,
                duration: 100,
            });
        });

        // Al retirar el ratón
        botonPausa.on("pointerout", () => {
            botonPausa.setStyle({ backgroundColor: "#2266aa" });
            this.tweens.add
            ({
                targets: botonPausa,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });

        // Al pulsar el botón
        botonPausa.on("pointerdown", () => {
            PanelManager.Instance.addPausePanel(true);
        });
    this.CombatManager.actualTurn();  // Primer turno del combate, le toca actuar al personaje en la posición [0] de 'charactersQueue'
}

showButtonSkills()
{
    /* == BOTÓN BÁSICO == */
    this.hud.changeBasicButtonFunction(() => {
        this.charactersQueue[0].BasicAttack(this);
    });
    /* == BOTÓN HABILIDAD == */
    this.hud.changeHabilityButtonFunction(() => {
        this.charactersQueue[0].Skill(this);
    });
    /* == BOTÓN DEFINITIVA == */
    this.hud.changeDefinitiveButtonFunction(() => { 
        this.charactersQueue[0].Ultimate(this);
    });
}

showTurnsUI()
{

}
}