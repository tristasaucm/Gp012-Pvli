import {hud} from '../Hud.js';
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
            this.scene.start("menu");
        });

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
    addLosePanel()
    {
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
        });
    }
    addPausePanel(battle = false){
        if(battle){
        hud.disableSkillButtons();
        }
        
      let panel =  this.scene.add.image(400,300,'fondomenu').setOrigin(0.5,0.5).setScale(0.1).setScrollFactor(0, 0);
      let texto=  this.scene.add.text(400, 225 ,"Pausa", 
        {
            fontSize: "64px",
            color: "#5f0000",
            fontStyle: 'bold'
        }).setOrigin(0.5,0.5).setScrollFactor(0, 0);
        let botonReturnMenu = this.scene.add.text(400, 300 ,"MENU", 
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
            botonReturnMenu.setStyle({ backgroundColor: "#4488dd" });
            this.scene.tweens.add
            ({
                targets: botonReturnMenu,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });
        botonReturnMenu.on("pointerout",()=>{ 
            botonReturnMenu.setStyle({ backgroundColor: "#2266aa" });
             this.scene.tweens.add
            ({
                targets: botonReturnMenu,
                scale: 0.8,
                alpha: 255,
                duration: 100,
            });
        });
        botonReturnMenu.on("pointerdown",()=>{
            this.scene.scene.start("menu");
        });
        let botonReturnPartida = this.scene.add.text(400, 375 ,"Volver", 
        {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 20, y: 10 },
            fontStyle: 'bold'
        });
        botonReturnPartida.setScale(0.8).setOrigin(0.5,0.5).setScrollFactor(0,0);
        botonReturnPartida.setInteractive({ useHandCursor: true })
        botonReturnPartida.on("pointerover",()=>{ 
            botonReturnPartida.setStyle({ backgroundColor: "#4488dd" });
             this.scene.tweens.add
            ({
                targets: botonReturnPartida,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });
        botonReturnPartida.on("pointerout",()=>{ 
            botonReturnPartida.setScale(0.8).setStyle({ backgroundColor: "#2266aa" });
            this.scene.tweens.add
            ({
                targets: botonReturnPartida,
                scale: 0.8,
                alpha: 255,
                duration: 100,
            });
        });
        botonReturnPartida.on("pointerdown",()=>{
            if(battle){
            hud.enableSkillButtons();
            }
            botonReturnMenu.destroy();
            botonReturnPartida.destroy();
            panel.destroy();
            texto.destroy();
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
}
export const panelManager = new PanelManager();