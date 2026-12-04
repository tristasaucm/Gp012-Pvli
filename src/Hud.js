import Barra from './Barra.js';
import GameManager from './Managers/GameManager.js'
/**
 * Clase que representa el hud
 * @extends Phaser.GameObjects.Sprite
 */
export default class Hud extends Phaser.GameObjects.Sprite {
    constructor(scene)
    {
        super(scene);
        this.scene.add.existing(this);

        // Indicadores Turno
        this.Turno = this.scene.add.image(400,0,'indicadorTurno').setOrigin(1,0).setScale(0.7).setScrollFactor(0, 0);
        this.TurnoRival = this.scene.add.image(400,0,'indicadorTurnoRival').setOrigin(0,0).setScale(0.7).setScrollFactor(0, 0);

        // Botones de accion del jugador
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
        //Poner aqui el texto de las estadisticas de los ataques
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
        //Poner de nuevo aqui el texto del ataque basico
        this.scene.tweens.add
        ({
            targets: this.TextoBasico,
            scale: 1,
            alpha: 255,
            duration: 100,
        });
        });
        this.TextoBasico = this.scene.add.text(275, 560, "Ataque Básico", {
        fontSize: '20px',
        color: '#ffffff',
        fontStyle: 'bold'
        }).setOrigin(1, 1);
        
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
        //Poner de nuevo aqui el texto de habilidad
        this.scene.tweens.add
        ({
            targets: this.TextoHabilidad,
            scale: 1,
            alpha: 255,
            duration: 100,
        });
        });       
        this.TextoHabilidad = this.scene.add.text(400, 560, "Habilidad", {
        fontSize: '20px',
        color: '#ffffff',
        fontStyle: 'bold'
        }).setOrigin(0.5, 1);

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
            //Aqui poner el texto de nuevo de definitiva
            this.scene.tweens.add
            ({
                targets: this.TextoDefinitiva,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });
        this.TextoDefinitiva = this.scene.add.text(540, 560, "Definitiva", {
        fontSize: '20px',
        color: '#ffffff',
        fontStyle: 'bold'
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

        this.fondosBarras = ['fondoBarra', 'fondoBarraAnsiedad', 'fondoBarraTrauma'];
        this.rellenosBarras = ['barraAlegria', 'barraAnsiedad', 'barraTrauma'];

        // Almacenarán las referencias a las barras visuales
        this.emotionBars = [];
        this.enemyBars = [];
       // this.BarraLocura = new Barra(this.scene, 750,270,'fondoBarraLocura','barraLocura',270,2,0,-18);
    
    }
    createHealthBars() {
        this.emotionBars = [];
        this.enemyBars = [];
        // Creamos barras de los enemigos
        GameManager.Instance.EnemiesQueue().forEach(character => {
            // Es enemigo -> Creamos barra en el lado de la ansiedad
            let posY = 60 + (this.enemyBars.length * 40);
            let bar = new Barra(this.scene, 550, posY, this.fondosBarras[character.getCodedType()], this.rellenosBarras[character.getCodedType()], 0, 1.4, 43, 0);
            this.enemyBars.push(bar);
        });
        // Creamos barras de las emociones
        GameManager.Instance.EmotionsQueue().forEach(character =>{
            // Es emocion -> Creamos barra en el lado de la alegria
            let posY = 60 + (this.emotionBars.length * 40);
            let bar = new Barra(this.scene, 10, posY, this.fondosBarras[character.getCodedType()], this.rellenosBarras[character.getCodedType()], 0, 0.75, 0, 0);
            this.emotionBars.push(bar);
        })
    }
    updateHealthBars() {
        // Actualizamos las barras de los enemigos
        GameManager.Instance.EnemiesQueue().forEach(character => {
            let percentage = character.getCurrentHealthPercentage();
            let characterIndex = character.getIndex();
            this.enemyBars[characterIndex].updateFillPercentage(percentage);
        });
        // Actualizamos las barras de las emociones
        GameManager.Instance.EmotionsQueue().forEach(character => {
            let percentage = character.getCurrentHealthPercentage();
            let characterIndex = character.getIndex();
            this.emotionBars[characterIndex].updateFillPercentage(percentage);
        });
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
        this.BotonBasico.once("pointerdown", callback);
    }
    changeDefinitiveButtonFunction(callback) 
    {
        this.BotonDefinitiva.once("pointerdown", callback);
    }
    changeHabilityButtonFunction(callback) 
    {
        this.BotonHabilidad.once("pointerdown", callback);
    }
    enableSkillButtons()
    {
        this.BotonBasico.setVisible(true);
        this.BotonHabilidad.setVisible(true);
        this.BotonDefinitiva.setVisible(true);
        this.TextoDefinitiva.setVisible(true)
        this.TextoBasico.setVisible(true)
        this.TextoHabilidad.setVisible(true)
    }
    disableSkillButtons()
    {
        this.BotonBasico.setVisible(false);
        this.BotonHabilidad.setVisible(false);
        this.BotonDefinitiva.setVisible(false);
        this.TextoDefinitiva.setVisible(false)
        this.TextoBasico.setVisible(false)
        this.TextoHabilidad.setVisible(false)
    }
}