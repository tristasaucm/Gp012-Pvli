import Button from '../Button.js';
/**
 * Escena principal.
 * @extends Phaser.Scene
 */
export default class Credits extends Phaser.Scene{
    constructor(){
        super({key:'credits'});//Nombre de la escena en el scene manager
    }
    /**
	* Carga de los recursos que vamos a necesitar en la escena
	*/
    create() {
        //Ponemos el fondo
        this.add.image(0, 0, 'fondomenu').setOrigin(0, 0);

        //Logo del juego
		const logoImagen = this.add.image(450, 150, 'logo').setOrigin(0, 0);
		logoImagen.setDisplaySize (300,300);

        //Titulo del juego
        this.add.text(100, 100, "MENTAL", {
			fontFamily: "Comic Sans MS",
			fontSize: "48px",
		});
		this.add.text(50, 175, "BREAKDOWN", {
			fontFamily: "Comic Sans MS",
			fontSize: "48px",
			backgroundColor: "#ff5478",
		});
        //Nombre de los integrantes
        this.add.text(100,250,"Integrantes",{
            fontFamily: "Comic Sans MS",
			fontSize: "28px",
         });


        this.add.text(50,300,"CHEN, ZIMIN \nLADRÓN DE GUEVARA JIMÉNEZ, JORGE\nOLTEAN, GABRIEL ADRIAN\nSÁNCHEZ LÓPEZ, TRISTÁN ",{
            fontFamily: "Comic Sans MS",
			fontSize: "20px",
        });

        // Boton para volver al menu
        let botonBackMenu = new Button(this, 200, 500, "MENU", "32px", () =>{this.scene.start("menu");});
    }
}