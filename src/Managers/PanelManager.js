import {hud} from '../Hud.js';
import {gameManager }from './GameManager.js';
import {combatManager }from './CombatManager.js';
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
        this.scene.add.text(400, 250 ,"Victoria", 
        {
            fontSize: "64px",
            color: "#005f15",
            fontStyle: 'bold'
        }).setOrigin(0.5,0.5);
        let botonReturnMenu = this.scene.add.text(500, 350 ,"MENU", 
        {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 20, y: 10 },
            fontStyle: 'bold'
        });
        botonReturnMenu.setScale(0.8).setOrigin(0.5,0.5).setScrollFactor(0,0);
        botonReturnMenu.setInteractive({ useHandCursor: true })
        botonReturnMenu.on("pointerover",()=>{ 
            botonReturnMenu.setScale(1).setStyle({ backgroundColor: "#4488dd" });
        });
        botonReturnMenu.on("pointerout",()=>{ 
            botonReturnMenu.setScale(0.8).setStyle({ backgroundColor: "#2266aa" });
        });
        botonReturnMenu.on("pointerdown",()=>{
            this.scene.scene.start("menu");
        });

        if (!gameManager.getBoss())
        {
            let botonReturnDungeon = this.scene.add.text(325, 350 ,"Avanzar", 
            {
                fontSize: "32px",
                color: "#ffffff",
                backgroundColor: "#2266aa",
                padding: { x: 20, y: 10 },
                fontStyle: 'bold'
            });
            botonReturnDungeon.setScale(0.8).setOrigin(0.5,0.5).setScrollFactor(0,0);
            botonReturnDungeon.setInteractive({ useHandCursor: true })
            botonReturnDungeon.on("pointerover",()=>{ 
                botonReturnDungeon.setScale(1).setStyle({ backgroundColor: "#4488dd" });
            });
            botonReturnDungeon.on("pointerout",()=>{ 
                botonReturnDungeon.setScale(0.8).setStyle({ backgroundColor: "#2266aa" });
            });
            botonReturnDungeon.on("pointerdown",()=>{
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
        let botonReturnMenu = this.scene.add.text(400, 350 ,"MENU", 
        {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 20, y: 10 },
            fontStyle: 'bold'
        });
        botonReturnMenu.setScale(0.8).setOrigin(0.5,0.5).setScrollFactor(0,0);
        botonReturnMenu.setInteractive({ useHandCursor: true })
        botonReturnMenu.on("pointerover",()=>{ 
            botonReturnMenu.setScale(1).setStyle({ backgroundColor: "#4488dd" });
        });
        botonReturnMenu.on("pointerout",()=>{ 
            botonReturnMenu.setScale(0.8).setStyle({ backgroundColor: "#2266aa" });
        });
        botonReturnMenu.on("pointerdown",()=>{
            this.scene.scene.start("menu");
            gameManager.changeUnPause();
        });
    }
    addPausePanel(battle = false){

        if(battle){
        hud.disableSkillButtons();
        }else{
            gameManager.changePause();
        }
        
        //Añadimos los huecos del inventario 
        let imagenes = panelManager.addInventory(battle);
        this.panel =  this.scene.add.image(400,300,'fondomenu').setOrigin(0.5,0.5).setScale(0.1).setScrollFactor(0, 0);
        this.texto=  this.scene.add.text(400, 225 ,"Pausa", 
        {
            fontSize: "64px",
            color: "#5f0000",
            fontStyle: 'bold'
        }).setOrigin(0.5,0.5).setScrollFactor(0, 0);
        this.botonReturnMenu = this.scene.add.text(400, 300 ,"MENU", 
        {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 20, y: 10 },
            fontStyle: 'bold'
        });
        this.botonReturnMenu.setScale(0.8).setOrigin(0.5,0.5).setScrollFactor(0,0);
        this.botonReturnMenu.setInteractive({ useHandCursor: true })
        this.botonReturnMenu.on("pointerover",()=>{ 
            this.botonReturnMenu.setStyle({ backgroundColor: "#4488dd" });
            this.scene.tweens.add
            ({
                targets: this.botonReturnMenu,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });
        this.botonReturnMenu.on("pointerout",()=>{ 
            this.botonReturnMenu.setStyle({ backgroundColor: "#2266aa" });
             this.scene.tweens.add
            ({
                targets: this.botonReturnMenu,
                scale: 0.8,
                alpha: 255,
                duration: 100,
            });
        });
        this.botonReturnMenu.on("pointerdown",()=>{
            this.scene.scene.start("menu");
        });
        this.botonReturnPartida = this.scene.add.text(400, 375 ,"Volver", 
        {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 20, y: 10 },
            fontStyle: 'bold'
        });
        this.botonReturnPartida.setScale(0.8).setOrigin(0.5,0.5).setScrollFactor(0,0);
        this.botonReturnPartida.setInteractive({ useHandCursor: true })
        this.botonReturnPartida.on("pointerover",()=>{ 
            this.botonReturnPartida.setStyle({ backgroundColor: "#4488dd" });
             this.scene.tweens.add
            ({
                targets: this.botonReturnPartida,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });
        this.botonReturnPartida.on("pointerout",()=>{ 
            this.botonReturnPartida.setScale(0.8).setStyle({ backgroundColor: "#2266aa" });
            this.scene.tweens.add
            ({
                targets: this.botonReturnPartida,
                scale: 0.8,
                alpha: 255,
                duration: 100,
            });
        });
        this.botonReturnPartida.on("pointerdown",()=>{
            if(battle){
            hud.enableSkillButtons(combatManager.charactersQueue[0]);
            }else{
                gameManager.changeUnPause();
            }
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
        /* == BOTÓN MENU == */
        this.scene.pointer = this.scene.input.activePointer;
    
        const botonPausa = this.scene.add.text(760, 25, "[]", {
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
            this.scene.tweens.add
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
            this.scene.tweens.add
            ({
                targets: botonPausa,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });

        // Al pulsar el botón
        botonPausa.on("pointerdown", () => {
            panelManager.addPausePanel(true);
        });
        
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
                texto = "Usar"
            }
            let botondeleteobjeto = this.scene.add.text(200+i*120, 550 ,texto, 
            {
                fontSize: "32px",
                color: "#ffffff",
                backgroundColor: "#2266aa",
                padding: { x: 20, y: 10 },
                fontStyle: 'bold'
            });
            botondeleteobjeto.setScale(0.8).setOrigin(0.5,0.5).setScrollFactor(0,0);
            botondeleteobjeto.setInteractive({ useHandCursor: true })
            botondeleteobjeto.on("pointerover",()=>{ 
                botondeleteobjeto.setStyle({ backgroundColor: "#4488dd" });
                
                this.scene.tweens.add
                ({
                    targets: botondeleteobjeto,
                    scale: 1,
                    alpha: 255,
                    duration: 100,
                });
            });
            botondeleteobjeto.on("pointerout",()=>{ 
                botondeleteobjeto.setStyle({ backgroundColor: "#2266aa" });
                this.scene.tweens.add
                ({
                    targets: botondeleteobjeto,
                    scale: 0.8,
                    alpha: 255,
                    duration: 100,
                });
            });
            botondeleteobjeto.on("pointerdown",()=>{
                gameManager.deleteInventoryPos(i);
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