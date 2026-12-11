import Bar from './Bar.js';
import {gameManager} from './Managers/GameManager.js'
import {panelManager} from './Managers/PanelManager.js'
/**
 * Clase que representa el hud
 * @extends Phaser.GameObjects.Sprite
 */
class Hud{
    constructor()
    {
        this.scene = null;

        this.fondosBarras = ['fondoBarra', 'fondoBarraAnsiedad', 'fondoBarraTrauma', 'fondoBarraPesadilla', 'fondoBarraAuraVisual', 'fondoBarraEstres', 'fondoBarraAnorexia', 'fondoBarraBipolaridad', 'fondoBarraPsicosis'];
        this.rellenosBarras = ['barraAlegria', 'barraTristeza', 'barraMiedo', 'barraIra', 'barraAnsiedad', 'barraTrauma', 'barraPesadilla', 'barraAuraVisual', 'barraEstres', 'barraAnorexia', 'barraBipolaridad', 'barraPsicosis'];
        this.turnosUI = ['marcoAlegria', 'marcoTristeza', 'marcoMiedo', 'marcoIra', 'marcoAnsiedad', 'marcoTrauma', 'marcoPesadilla', 'marcoAuraVisual', 'marcoEstres', 'marcoAnorexia'];
        this.carasEmociones = ['caraAlegria', 'caraTristeza', 'caraMiedo', 'caraIra'];
        this.rellenosBotones = [0xFFFF85, 0x2B83FF, 0x952BFF, 0xDB000B];
        this.spriteCambioEmotion = ['marcoAlegria', 'marcoTristeza', 'marcoMiedo', 'marcoIra'];

        // Almacenarán las referencias a las barras visuales
        this.emotionBars = [];
        this.enemyBars = [];
        this.hudCombateAgregado = false;
    }
    init(scene, battle=false)
    {
        this.scene = scene;
        // Hud de combate en caso de batalla
        if (battle){
            this.AgregarHudCombate();
        }
        this.createHealthBars();
        this.updateHealthBars();
        this.BarraLocura = new Bar(scene, 750,400,'fondoBarraLocura','barraLocura',270,2,0,-18);
        this.BarraLocura.updateFillPercentage(gameManager.getCraiziness());
    }
    createHealthBars() {
        this.emotionBars = [];
        this.enemyBars = [];
        // Creamos barras de los enemigos
        gameManager.EnemiesQueue().forEach(character => {
            // Es enemigo -> Creamos barra en el lado de la ansiedad
            let posY = 50 + (this.enemyBars.length * 55);
            let bar = new Bar(this.scene, 500, posY, this.fondosBarras[character.getCodedType()-3], this.rellenosBarras[character.getCodedType()], 0, 1.4, 37, 0);
            this.enemyBars.push(bar);
        });
        // Creamos barras de las emociones
        gameManager.EmotionsQueue().forEach(character =>{
            // Es emocion -> Creamos barra en el lado de la alegria
            let posY = 60 + (this.emotionBars.length * 40);
            let cara = this.scene.add.image(10, posY, this.carasEmociones[character.getCodedType()]).setOrigin(0, 0).setScale(0.75).setScrollFactor(0, 0);
            let bar = new Bar(this.scene, 40, posY, this.fondosBarras[0], this.rellenosBarras[character.getCodedType()], 0, 0.75, 0, 0);
            this.emotionBars.push(bar);
        })
    }
    replaceEnemyHealthBar(index, newCharacter){
        const oldBar = this.enemyBars[index];

        // Destruir la barra anterior
        if (oldBar) oldBar.destroy();

        // Crear la nueva barra
        const newBar = new Bar(this.scene, 500, oldBar.posY, this.fondosBarras[newCharacter.getCodedType() - 3], this.rellenosBarras[newCharacter.getCodedType()], 0, 1.4, 37, 0);

        // Reemplazarla en la misma posicion
        this.enemyBars[index] = newBar;
    }
    updateHealthBars() {
        // Actualizamos las barras de los enemigos
        gameManager.EnemiesQueue().forEach(character => {
            let percentage = character.getCurrentHealthPercentage();
            let characterIndex = character.getIndex();
            this.enemyBars[characterIndex].updateFillPercentage(percentage);
        });
        // Actualizamos las barras de las emociones
        gameManager.EmotionsQueue().forEach(character => {
            let percentage = character.getCurrentHealthPercentage();
            let characterIndex = character.getIndex();
            this.emotionBars[characterIndex].updateFillPercentage(percentage);
        });
    }
    createTurnsUI(charQueue)
    {
        this.actualTurns = [];

        this.turnsAux = charQueue;

        let posY = 200;
        const posX = 25;
        let marcoAux;
        this.turnsAux.forEach(element => {
            marcoAux = this.scene.add.image(posX, posY, this.turnosUI[element.getCodedType()]).setScale(0.15).setScrollFactor(0, 0);
            this.actualTurns.push(marcoAux);
            posY += 75;
        });
    }
    updateTurnsUI(charQueue)
    {
        this.actualTurns.forEach(turn => 
        {
            turn.destroy();
        });

        this.createTurnsUI(charQueue);
    }
    createCambioEmotion(storedEmotion)
    {
        this.actualCambioEmotion = [];

        let se = storedEmotion;

        let posY = 15;
        const posX = 100;
        
        let marcoAux;
        let i = 0;
        
        se.forEach(element => {
            marcoAux = this.scene.add.image(posX, posY, this.spriteCambioEmotion[element.getCodedType()]).setScale(0.1).setScrollFactor(0, 0);
            marcoAux.setInteractive({useHandCursor:true});
            marcoAux.setVisible(false);

            this.actualCambioEmotion.push(marcoAux);
            posY += 25;
            ++i;
        });
    }
    updateCambioEmotion(storedEmotion)
    {
        this.actualCambioEmotion.forEach(emotion => 
        {
            emotion.destroy();
        });

        this.createCambioEmotion(storedEmotion);
    }
    setTurnoRival()
    {
        this.scene.tweens.add
        ({
            targets: this.Turno,
            scale: 0.7,
            alpha: 255,
            duration: 150,
        });
           this.scene.tweens.add
        ({
            targets: this.TurnoRival,
            scale: 1,
            alpha: 255,
            duration: 150,
        });
    }
    setTurnoJugador()
    {
        this.scene.tweens.add
        ({
            targets: this.TurnoRival,
            scale: 0.7,
            alpha: 255,
            duration: 150,
        });
           this.scene.tweens.add
        ({
            targets: this.Turno,
            scale: 1,
            alpha: 255,
            duration: 150,
        });
    }
    changeBasicButtonFunction(callback) 
    {
        this.BotonBasico.once("pointerdown", () => {
            this.BotonBasico.setTint(0x42F73B);
            callback();
        });
    }
    changeHabilityButtonFunction(callback) 
    {
        this.BotonHabilidad.once("pointerdown", () => {
            this.BotonHabilidad.setTint(0x42F73B);
            callback();
        });
    }
    changeDefinitiveButtonFunction(callback) 
    {
        this.BotonDefinitiva.once("pointerdown", () => {
            this.BotonDefinitiva.setTint(0x42F73B);
            callback();
        });
    }
    changeChangeButtonFunction(callback) 
    {
        this.botonCambio.once("pointerdown", () => {
            this.botonCambio.setTint(0x42F73B);
            callback();
        });
    }
    changeChangeEmotionButtonFunction(callback) 
    {
        let i = 0;
        this.actualCambioEmotion.forEach(element => {
            element.setVisible(true);
            element.once("pointerdown", () => {
                element.setTint(0x42F73B);
                callback(i);
            });
        });
    }
    enableSkillButtons(character)
    {
        this.updateButtonColors(this.rellenosBotones[character.getCodedType()]);
        this.updateButtonText(character.getSkills());
        this.BotonBasico.setVisible(true);
        this.BotonHabilidad.setVisible(true);
        this.BotonDefinitiva.setVisible(true);
        this.TextoDefinitiva.setVisible(true);
        this.TextoBasico.setVisible(true);
        this.TextoHabilidad.setVisible(true);

        this.botonCambio.setVisible(true);
    }
    disableSkillButtons()
    {
        this.BotonBasico.setVisible(false);
        this.BotonHabilidad.setVisible(false);
        this.BotonDefinitiva.setVisible(false);
        this.TextoDefinitiva.setVisible(false)
        this.TextoBasico.setVisible(false);
        this.TextoHabilidad.setVisible(false);

        this.botonCambio.setVisible(false);
    }
    AgregarHudCombate(){
        this.hudCombateAgregado = true;
        this.Turno = this.scene.add.image(400,0,'indicadorTurno').setOrigin(1,0).setScale(0.7).setScrollFactor(0, 0);
        this.TurnoRival = this.scene.add.image(400,0,'indicadorTurnoRival').setOrigin(0,0).setScale(0.7).setScrollFactor(0, 0);

        /* === BOTÓN BÁSICO === */
        this.BotonBasico = this.scene.add.image(290,600,'fondoBotonCombate').setOrigin(1,1).setScale(1.5).setScrollFactor(0, 0);
        this.BotonBasico.setInteractive({useHandCursor:true});
        this.BotonBasico.on("pointerover", ()=>{
        this.scene.tweens.add
        ({
            targets: this.BotonBasico,
            scale: 1.7,
            alpha: 255,
            duration: 100,
        });
        this.TextoBasico.setText(this.TextoBasicoDesc);
        this.TextoBasico.setScale(0.1);
        this.scene.tweens.add
        ({
            targets: this.TextoBasico,
            scale: 1.2,
            alpha: 255,
            duration: 100,
        });

        });
        this.BotonBasico.on("pointerout", ()=>{
        this.scene.tweens.add
        ({
            targets: this.BotonBasico,
            scale: 1.5,
            alpha: 255,
            duration: 100,
        });
        this.TextoBasico.setText("Ataque Básico");
        this.TextoBasico.setScale(1);
        this.scene.tweens.add
        ({
            targets: this.TextoBasico,
            scale: 1,
            alpha: 255,
            duration: 100,
        });
        });

        /* === BOTÓN HABILIDAD === */
        
        this.BotonHabilidad = this.scene.add.image(400,600,'fondoBotonCombate').setOrigin(0.5,1).setScale(1.5).setScrollFactor(0, 0);
        this.BotonHabilidad.setInteractive({useHandCursor:true});
        this.BotonHabilidad.on("pointerover", ()=>{
        this.scene.tweens.add
        ({
            targets: this.BotonHabilidad,
            scale: 1.7,
            alpha: 255,
            duration: 100,
        });
        this.TextoHabilidad.setText(this.TextoHabilidadDesc);
        this.TextoHabilidad.setScale(0.5);
        //Quitar el texto de habilidad para poner las estadisticas
        this.scene.tweens.add
        ({
            targets: this.TextoHabilidad,
            scale: 1.2,
            alpha: 255,
            duration: 100,
        });
        });
        this.BotonHabilidad.on("pointerout", ()=>{
        this.scene.tweens.add
        ({
            targets: this.BotonHabilidad,
            scale: 1.5,
            alpha: 255,
            duration: 100,
        });
        this.TextoHabilidad.setText("Habilidad");
        this.TextoHabilidad.setScale(1);
        //Poner de nuevo aqui el texto de habilidad
        this.scene.tweens.add
        ({
            targets: this.TextoHabilidad,
            scale: 1,
            alpha: 255,
            duration: 100,
        });
        });       

        /* === BOTÓN DEFINITIVA === */

        this.BotonDefinitiva = this.scene.add.image(510,600,'fondoBotonCombate').setOrigin(0,1).setScale(1.5).setScrollFactor(0, 0);
        this.BotonDefinitiva.setInteractive({useHandCursor:true});
        this.BotonDefinitiva.on("pointerover", ()=>{
        this.scene.tweens.add
        ({
            targets: this.BotonDefinitiva,
            scale: 1.7,
            alpha: 255,
            duration: 100,
        });
        this.TextoDefinitiva.setText(this.TextoDefinitivaDesc);
        this.TextoDefinitiva.setScale(0.5);
        //Quitar texto de definitiva y poner lo que hace
        this.scene.tweens.add
        ({
            targets: this.TextoDefinitiva,
            scale: 1.2,
            alpha: 255,
            duration: 100,
        });
        });
        this.BotonDefinitiva.on("pointerout", ()=>{
        this.scene.tweens.add
        ({
            targets: this.BotonDefinitiva,
            scale: 1.5,
            alpha: 255,
            duration: 100,
        });
        this.TextoDefinitiva.setText("Definitiva");
        this.TextoDefinitiva.setScale(1);
        //Aqui poner el texto de nuevo de definitiva
        this.scene.tweens.add
        ({
            targets: this.TextoDefinitiva,
            scale: 1,
            alpha: 255,
            duration: 100,
        });
        });

        this.TextoBasico = this.scene.add.text(275, 560, "Ataque Básico", {
        fontSize: '20px',
        color: '#ffffff',
        fontStyle: 'bold',
        wordWrap: { width: 180 }
        }).setOrigin(1, 1);

        this.TextoHabilidad = this.scene.add.text(400, 560, "Habilidad", {
        fontSize: '20px',
        color: '#ffffff',
        fontStyle: 'bold',
        wordWrap: { width: 180 }
        }).setOrigin(0.5, 1);
        
        this.TextoDefinitiva = this.scene.add.text(540, 560, "Definitiva", {
        fontSize: '20px',
        color: '#ffffff',
        fontStyle: 'bold',
        wordWrap: { width: 180 }
        }).setOrigin(0, 1);

        // Boton de cambio de personajes
        this.botonCambio = this.scene.add.image(30,30,'botonCambio').setOrigin(0.5,0.5).setScale(0.6).setScrollFactor(0, 0);
        this.botonCambio.setInteractive({useHandCursor:true});
        this.botonCambio.on("pointerover", ()=>{
        this.scene.tweens.add
        ({
            targets: this.botonCambio,
            scale: 0.8,
            alpha: 255,
            duration: 50,
        });});
        this.botonCambio.on("pointerout", ()=>{
        this.scene.tweens.add
        ({
            targets: this.botonCambio,
            scale: 0.6,
            alpha: 255,
            duration: 50,
        });
        });
    }
    EliminaHudCombate(){
        this.hudCombateAgregado = false;
        this.Turno.destroy();
        this.TurnoRival.destroy();
        // Botones de accion del jugador
        this.BotonBasico.destroy();
        this.TextoBasico.destroy();
        this.BotonHabilidad.destroy();   
        this.TextoHabilidad.destroy();
        this.BotonDefinitiva.destroy();
        this.TextoDefinitiva.destroy();
        this.botonCambio.destroy();
    }
    gainCrazinessPercentage(amount)
    {
        gameManager.AddCraiziness(amount/100);

        this.BarraLocura.updateFillPercentage(gameManager.getCraiziness());
        
        // Cambiamos o sacamos un panel de derrota
        if (gameManager.getCraiziness() >= 1) panelManager.addLosePanel();
    }
    // Gana vida en relación a una cantidad fija
    loseCraizinessPercentage(amount)
    {
        gameManager.AddCraiziness(-amount/100);
        this.BarraLocura.updateFillPercentage(gameManager.getCraiziness());
    }
    updateButtonColors(color)
    {
        this.BotonBasico.setTint(color);
        this.BotonHabilidad.setTint(color);
        this.BotonDefinitiva.setTint(color);
    }
    updateButtonText(skills)
    {
        this.TextoBasicoDesc = skills[0];
        this.TextoHabilidadDesc = skills[1];
        this.TextoDefinitivaDesc = skills[2];
    }
}
export const hud = new Hud();