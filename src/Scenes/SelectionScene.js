import { gameManager } from '../Managers/GameManager.js';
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

        for (let i = 0; i < emocionesDesbloqueadas.length; i++)
        {
            let boton = this.add.text(150 + 170*i, 300, emocionesDesbloqueadas[i], {
                fontSize: "24px",
                color: "#ffffff",
                backgroundColor: "#2266aa",
                padding: { x: 10, y: 7 }
            }).setOrigin(0.5).setInteractive({ useHandCursor: true });
            // Al pasar el mouse por encima
            boton.on("pointerover", () => {
                boton.setStyle({ backgroundColor: "#4488dd" });
                this.tweens.add
                ({
                    targets: boton,
                    scale: 1.2,
                    alpha: 255,
                    duration: 100,
                });
            });
            // Al retirar el mouse
            boton.on("pointerout", () => {
                boton.setStyle({ backgroundColor: "#2266aa" });
                this.tweens.add
                ({
                    targets: boton,
                    scale: 1,
                    alpha: 255,
                    duration: 100,
                });
            });
            // Al hacer click
            boton.on("pointerdown", () => {
                gameManager.selectFirstEmotion(emocionesDesbloqueadas[i], this);
                this.scene.start("Dungeon");
            });
        }
         let Combate = this.add.text(400, 500, "Combate", { 
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 10, y: 7 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });
        // Al pasar el mouse por encima
        Combate.on("pointerover", () => {
            Combate.setStyle({ backgroundColor: "#4488dd" });
            this.tweens.add
            ({
                targets: Combate,
                scale: 1.2,
                alpha: 255,
                duration: 100,
            });
        });
        // Al retirar el mouse
        Combate.on("pointerout", () => {
            Combate.setStyle({ backgroundColor: "#2266aa" });
            this.tweens.add
            ({
                targets: Combate,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });
        // Al hacer click
        Combate.on("pointerdown", () => {
            gameManager.selectFirstEmotion(emocionesDesbloqueadas[0], this);
            gameManager.saveEmotion("tristeza", this);
            gameManager.saveEmotion("miedo", this);
            gameManager.saveEmotion("ira", this);
            this.scene.start("game", {currentSala:"Sala2", posmazX:360, posmazY:780});
        });
    }
}