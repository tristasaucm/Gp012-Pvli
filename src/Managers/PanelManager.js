export default class PanelManager{
/**
	 * 
	 * @param {Scene} scene // Escena donde enseñar el panel
     * 
	 */
	constructor(scene)
    {        
        if (PanelManager.Instance) return PanelManager.Instance;

		this.scene = scene;
        PanelManager.Instance = this;
    }
    
    addVictoryPanel()
    {
        this.scene.hud.disableSkillButtons();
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
            this.scene.scene.start("Dungeon",{posX: this.scene.posmazX,posY: this.scene.posmazY,nextSala: true,battle:true});
        });
    }
    addLosePanel()
    {
        this.scene.hud.disableSkillButtons();
        this.scene.add.image(400,300,'fondomenu').setOrigin(0.5,0.5).setScale(0.1).setScrollFactor(0, 0);
        this.scene.add.text(400, 250 ,"Derrota", 
        {
            fontSize: "64px",
            color: "#5f0000",
            fontStyle: 'bold'
        }).setOrigin(0.5,0.5);
        let botonReturnMenu = this.add.scene.text(500, 350 ,"MENU", 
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
            this.scene.scene.start("Dungeon",{posX: this.scene.posmazX,posY: this.scene.posmazY,nextSala: sala });
        });
    }
}