import Barra from './Barra.js';
import GameManager from './GameManager.js';
/**
 * Clase que representa el hud
 * @extends Phaser.GameObjects.Sprite
 */
export default class Hud extends Phaser.GameObjects.Sprite {
    constructor(scene)
    {
        super(scene);
        this.scene.add.existing(this);

        // Los fondos de las barras de las emociones
        this.fondosBarras = ['fondoBarra'];
        // Los rellenos de las barras de las emociones
        this.rellenosBarras = ['barraAlegria'];

        // Almacenan las referencias a las barras visuales
        this.emotionBars = [];
        this.BarraLocura = new Barra(this.scene, 750,270,'fondoBarraLocura','barraLocura',270,2,0,-18);
    
    }
    createHealthBars() {
        this.emotionBars = [];

        GameManager.Instance.EmotionsQueue().forEach(character => {
            // Es emocion -> Creamos barra en el lado de la alegria
            let posY = 60 + (this.emotionBars.length * 40);
            let bar = new Barra(this.scene, 10, posY, this.fondosBarras[character.getCodedType()], this.rellenosBarras[character.getCodedType()], 0, 0.75, 0, 0);
            this.emotionBars.push(bar);
        });
    }
    updateHealthBars() {

        GameManager.Instance.EmotionsQueue().forEach(character => {
            let percentage = character.getCurrentHealthPercentage();
            let characterIndex = character.getIndex();
            this.emotionBars[characterIndex].updateFillPercentage(percentage);
        });
    }
}