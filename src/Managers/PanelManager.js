import {hud} from '../Hud.js';
import {gameManager }from './GameManager.js';
import {combatManager }from './CombatManager.js';
import Button from '../Button.js';
/*
    Clase que crea paneles
*/
class PanelManager{
/**
	 * 
	 * @param {Scene} scene // Escena donde enseñar el panel
     * 
	 */
	constructor()
    {

    }
    init(scene)
    {
		this.scene = scene;
    }
    addVictoryPanel()
    {
        this.scene.sound.play('victoria');
        hud.disableSkillButtons();
        this.scene.add.image(400,300,'fondomenu').setOrigin(0.5,0.5).setScale(0.1).setScrollFactor(0, 0);
        this.scene.add.text(400, 250 ,"Combate superado", 
        {
            fontSize: "64px",
            color: "#005f15",
            fontStyle: 'bold'
        }).setOrigin(0.5,0.5);

        // Boton de vuelta al menu
        let botonReturnMenu = new Button(this.scene, 500, 350, "MENU", "32px",()=>{this.scene.scene.start("menu");});

        if (!gameManager.getBoss())
        {
            let botonReturnDungeon = new button(this.scene, 325, 350, "Avanzar", "32px", ()=>{
                this.scene.scene.start("Dungeon",{battle:true, salaAntesCombate:this.scene.sala, posXAntesCombate:this.scene.posmazX, posYAntesCombate:this.scene.posmazY});
            });
        }
    }
    addLosePanel()
    {
        this.scene.sound.play('derrota');
        gameManager.changePause();
        hud.disableSkillButtons();
        this.scene.add.image(400,300,'fondomenu').setOrigin(0.5,0.5).setScale(0.1).setScrollFactor(0, 0);
        this.scene.add.text(400, 250 ,"Derrota", 
        {
            fontSize: "64px",
            color: "#5f0000",
            fontStyle: 'bold'
        }).setOrigin(0.5,0.5);
        
        let botonReturnMenu = new Button(this.scene, 400, 350, "MENU", "32px", ()=>{
            this.scene.scene.start("menu");
            gameManager.changeUnPause();
        });
    }
    addPausePanel(battle = false){

        if(battle){ hud.disableSkillButtons();}
        else{ gameManager.changePause();}
        
        //Añadimos los huecos del inventario 
        let imagenes = this.addInventory(battle);
        this.panel =  this.scene.add.image(400,300,'fondomenu').setOrigin(0.5,0.5).setScale(0.1).setScrollFactor(0, 0);
        this.texto=  this.scene.add.text(400, 225 ,"Pausa", 
        {
            fontSize: "64px",
            color: "#5f0000",
            fontStyle: 'bold'
        }).setOrigin(0.5,0.5).setScrollFactor(0, 0);

        // Boton de vuelta al menu
        this.botonReturnMenu = new Button(this.scene, 400, 300, "MENU", "32px", () =>{this.scene.scene.start("menu");});
        // Boton de vuelta a la partida
        this.botonReturnPartida = new Button(this.scene, 400, 375, "Volver", "32px", () =>{
            if(battle){ hud.enableSkillButtons(combatManager.charactersQueue[0]);}
            else{ gameManager.changeUnPause();}
            this.botonReturnMenu.destroy();
            this.botonReturnPartida.destroy();
            this.panel.destroy();
            this.texto.destroy();
            imagenes.forEach(objeto=>{
                objeto.destroy();
            });
        });
    }
    setPauseButton()
    {
        /* == Boton de pausa == */
        const botonPausa = new Button(this.scene, 760, 25, "[]", "32px", () =>{this.addPausePanel(true);});
    }
    addInventory(battle){
        //console.log(gameManager.getInventory());
       let inventory = gameManager.getInventory();
       let imagenes = [];
        for(let i = 0; i< inventory.length ;i++){
            //Ponemos la imagen del objeto
            let objeto = this.scene.add.image(200+i*120,500,inventory[i].texture.key).setOrigin(0.5,0.5).setScale(0.1).setScrollFactor(0, 0);
            //Creamos el panel que nos da la informacion del objeto
            let infoPanel = this.scene.add.rectangle(0, 0, 128, 64, 0xffffff, 0.4);
            let objectNameText = this.scene.add.text(0, 0, inventory[i].texture.key, 
            {
            fontSize: '20px',
            color: '#000000',
            fontStyle: 'bold'
            }).setOrigin(0.5);
           //Aqui se puede añadir texto para saber que hace el objeto
            let container = this.scene.add.container(objeto.x + 20, objeto.y - 50, [infoPanel, objectNameText]);
            container.setScrollFactor(0,0);
            container.setVisible(false);
            objeto.setInteractive();
            objeto.on('pointerover', () => {
            container.setVisible(true);
            });
            objeto.on('pointerout', () => {
            container.setVisible(false);
            });
            //Añadimos al array para que al cerrar no se quede nada por pantalla
            imagenes.push(infoPanel);
            imagenes.push(objectNameText);
            imagenes.push(container);
            //Añadimos el boton de soltar que destruye el objeto
            let texto = "Soltar";
            if(battle){
                texto = "Usar";
            }
            let botondeleteobjeto = new Button(this.scene, 200+i*120, 550, texto, "32px", () =>{
                gameManager.deleteInventoryPos(i);
                gameManager.changeUnPause();
                //Destruimos las cosas 
                if(battle){
                hud.enableSkillButtons(combatManager.charactersQueue[0]);
                //Usamos el objeto
                }
                this.botonReturnMenu.destroy();
                this.botonReturnPartida.destroy();
                this.panel.destroy();
                this.texto.destroy();
                imagenes.forEach(objeto=>{
                    objeto.destroy();
                });
            });
            imagenes.push(objeto);
            imagenes.push(botondeleteobjeto);
       }
       return imagenes;
    }
}
export const panelManager = new PanelManager();