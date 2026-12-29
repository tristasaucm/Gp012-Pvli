import { gameManager } from '../Managers/GameManager.js';
import Button from '../Button.js';
/**
 * Escena principal.
 * @extends Phaser.Scene
 */
export default class Selection extends Phaser.Scene {

    /**
     * @param {Character[]} emotionsQueue - Lista completa de las emociones que van a estar en combate
     */
	constructor() {
		//id de la escena unico
		super({ key: 'Selection' }); //seteamos el nobmre de la escena para el SceneManager
        this.emotionsQueue = [];
	}
	preload(){
	}
    create() {

		//Imagen de fondo
		this.add.image(0, 0, 'fondomenu').setOrigin(0, 0);

        this.add.text(400 , 200, "Elige tu emocion inicial", {
            fontSize: "48px",
            color: "#000000",
            fontStyle: "Bold"
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });


        let emocionesDesbloqueadas = gameManager.getUnlockedEmotions();

        // Botones de eleccion de emocion
        for (let i = 0; i < emocionesDesbloqueadas.length; i++)
        {
            let boton = new Button(this, 150 + 170*i, 300, emocionesDesbloqueadas[i], "24px", () =>{
                gameManager.selectFirstEmotion(emocionesDesbloqueadas[i], this);
                this.scene.start("Dungeon");
            });
        }
        // Boton para ir dirrectamente a un combate
        let Combate = new Button(this,400, 500, "Combate", "32px", () =>{
            gameManager.selectFirstEmotion(emocionesDesbloqueadas[0], this);
            console.log("Primera emoción seleccionada");
            gameManager.saveEmotion('tristeza', this);
            gameManager.saveEmotion('miedo', this);
            gameManager.saveEmotion('ira', this);
            console.log("Emociones:", gameManager.getUnlockedEmotions());
            this.scene.start("game", {currentSala:"Sala2", posmazX:360, posmazY:780});
        });
    }
}