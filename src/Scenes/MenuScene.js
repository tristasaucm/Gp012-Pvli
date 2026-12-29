import { gameManager } from '../Managers/GameManager.js';
import Button from '../Button.js';
/**
 * Escena principal.
 * @extends Phaser.Scene
 */
export default class Menu extends Phaser.Scene {
	constructor() {
		//id de la escena unico
		super({ key: 'menu' }); //seteamos el nobmre de la escena para el SceneManager
	}
	/**
	* Creación de los elementos de la escena principal de juego
	*/
	create() {
        
        gameManager.reset(); // Para que no se guarden las cosas entre partidas
		//Imagen de fondo
		this.add.image(0, 0, 'fondomenu').setOrigin(0, 0);

		//Logo del juego
		const logoImagen = this.add.image(450, 150, 'logo').setOrigin(0, 0);
		logoImagen.setDisplaySize (300,300);

		//Titulo

        this.add.text(100, 100, "MENTAL", {
			fontFamily: "Comic Sans MS",
			fontSize: "48px",
		});
		this.add.text(50, 175, "BREAKDOWN", {
			fontFamily: "Comic Sans MS",
			fontSize: "48px",
			backgroundColor: "#ff5478",
		});

		/* === BOTONES === */
    
        // Boton empezar partida
	    const botonJugar = new Button(this, 200, 300, "JUGAR", "32px", () =>{this.scene.start("Selection");});

        // Boton escena creditos
		const botonCreditos = new Button(this, 200, 400, "CREDITOS", "32px", () =>{this.scene.start("credits");});

        //Boton para pantalla completa
        const botonPantCompleta = new Button(this, 760, 565, "[]", "32px", () =>{this.scale.toggleFullscreen();});
	}

}