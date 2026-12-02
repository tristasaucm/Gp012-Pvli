//Imports
import Player from '../CharactersOnDungeon/Player.js';
import Object from '../Object.js';
import Mod from '../Mod.js';
import GameManager from '../Managers/GameManager.js'
/**
 * Escena principal.
 * @extends Phaser.Scene
 */
export default class Selection extends Phaser.Scene {

	constructor() {
		//id de la escena unico
		super({ key: 'Dungeon' }); //seteamos el nobmre de la escena para el SceneManager
        this.posX = 0;
        this.posY = 0;
        this.posArray = 0;
	}
    init({posX=0,posY=0,nextSala = true,battle = false, currentSala = GameManager.Instance.NumSalasVisitadas()}){
        
        this.haySalaDetras = true;

        if (nextSala){
            // No retrocedemos
            this.atras = false;
            // Si venimos de batalla
            if (battle){
                // Reiniciamos el array de salas visitadas
                GameManager.Instance.ResetSalasVisitadas();
                this.posArray = 0;
            }
            // Si estamos llegando a batalla
            else{
                // Avanzamos a la siguiente
                this.posArray = currentSala + 1;
            }
        }
        else{
            // Estamos retrocediendo
            this.atras = true;
            // Si hay una sala anterior
            if(currentSala > 1){
                this.posArray = currentSala - 1;
            }
            // Si no hay sala anterior cargamos la misma
            else {
                this.haySalaDetras = false;
                this.posArray = 0;
            }
        }
        // Carga de la sala
        // Si habia retrocedido y esta volviendo
        if (this.posArray < GameManager.Instance.NumSalasVisitadas()) this.sala = GameManager.Instance.SalaEnIndice(this.posArray);
        // Si esta avanzando a una nueva sala
        else{
            let opciones = ['Sala', 'SalaBifurcacion'];
            this.sala = Phaser.Utils.Array.GetRandom(opciones) + Phaser.Math.Between(1, 6);
            GameManager.Instance.AddSala(this.sala);
        }

        // Comprobacion de salas
        console.log(this.sala);
        console.log(this.posArray);
        console.log(this.haySalaDetras);
    }
    preload()
    {
       
    }
    create(){
        //--- Constantes---
        const globalScale = 2.5;
        // #region --- Tilemap---
        //creamos el mapa 
        const map = this.make.tilemap({
            key: this.sala,
            tileheight: 32,
            tilewidth: 32
        });
        const tileset = map.addTilesetImage('Tilemap', 'Tiled');//Añadimos la imagen al tilemap
        //Creamos las diferentes Capas
        const suelo = map.createLayer('Suelo', tileset, 0, 0);
        const paredes = map.createLayer('Paredes',tileset,0,0);
        //Establecemos las escalas
        paredes.setScale(globalScale);
        suelo.setScale(globalScale);
        //Definimos las collisiones para todos los bloques de la capa
        paredes.setCollisionByExclusion([-1]);
        //TODO:mirar como hacer que pases por detras de cosas
        // #endregion --- Tilemap---

        //Miramos donde esta el player Spawn
        const PlayerSpawn = map.findObject('Objetos', (obj) => obj.name === 'Player');
        this.posX = PlayerSpawn.x*globalScale ;
        this.posY = PlayerSpawn.y*globalScale;
      
        // Si vamos hacia atras lo ponemos en la posicion anterior
        if(this.atras){
            let posSalida = map.findObject('Objetos', (obj) => obj.name === 'Salida');
            this.posX = posSalida.x*globalScale -30 ;
            this.posY = posSalida.y*globalScale;
        }
        //Puntero del raton activo
        this.pointer = this.input.activePointer;
        //Creamos el player
        this.player = new Player(this, this.posX,this.posY,200,'personaje',0,this.pointer,'punto');
        //Camara de la escena
        var camera = this.cameras.main;
        camera.startFollow(this.player); // hacemos que la camara siga al objeto indicado
        //camera.setBounds(300,400, 900,900);//Limites de la camara
        this.physics.add.collider(this.player,paredes); //Fisicas de collisiones con las paredes
        //Creamos la salida 
        const Salida = map.findObject('Objetos', (obj) => obj.name === 'Salida');
        const CambioSala = this.add.zone(Salida.x * globalScale,Salida.y * globalScale, Salida.width * globalScale, Salida.height * globalScale);
        //Creamos la entrada para ir atras 
        const Entrada = map.findObject('Objetos',(obj) => obj.name === 'Atras');
        const CambioSalaAtras = this.add.zone(Entrada.x * globalScale,Entrada.y * globalScale,Entrada.width* globalScale,Entrada.height* globalScale);
        CambioSala.setOrigin(0);
        CambioSalaAtras.setOrigin(0);
        this.physics.add.existing(CambioSala,true);
        this.physics.add.overlap(this.player, CambioSala,()=>{
            if(this.posArray > 7){
                //Si ya hemos visitado 7 salas cargamos el combate
                //this.salasvisitadas.length = 0;
                this.scene.start("game",{currentSala:this.posArray});
            }else{
                //Cargamos la siguiente dungeon
                this.scene.start("Dungeon",{currentSala:this.posArray});
            }
           
        });
        this.physics.add.existing(CambioSalaAtras,true);
        if (this.haySalaDetras == false){
            this.physics.add.collider(this.player,CambioSalaAtras);
        }
        else {
            this.physics.add.overlap(this.player,CambioSalaAtras,()=>{
            this.scene.start("Dungeon",{currentSala: this.posArray,nextSala:false});            
            });
        }
       
        let botonBackMenu = this.add.text(650, 30 ,"MENU", 
        {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 20, y: 10 }
        });
        botonBackMenu.setScale(0.8);
        botonBackMenu.setOrigin(0.5,0.5);//Cambiamos su origen
        botonBackMenu.setInteractive({ useHandCursor: true }); // hacemos que sea un botón
        botonBackMenu.setScrollFactor(0,0);//Ponemos que pertenezca al HUD
        botonBackMenu.on("pointerover",()=>
        {
            botonBackMenu.setScale(1);
            botonBackMenu.setStyle({ backgroundColor: "#4488dd" });
        });
        botonBackMenu.on("pointerout",()=>{
            botonBackMenu.setScale(0.8);
            botonBackMenu.setStyle({ backgroundColor: "#2266aa" });
        });
        botonBackMenu.on("pointerdown",()=>{
            this.scene.start("menu");
        });


        this.objSpawnPerc = 67;
        this.objects = [];
        let fail = false;

        let coinflip = Phaser.Math.Between(0, 99);
        this.objsData = this.cache.json.get('objsconfig');

        while (this.objects.length < 3 && !fail)
        {
           if (coinflip < this.objSpawnPerc)
           {
                coinflip = Phaser.Math.Between(0, 99);  // reutilizar el coinflip en el spawnObject de la línea siguiente hace que no puedan salir 2 objetos buenísimos
                this.spawnObject(coinflip, suelo);
           }
           else fail = true;
        }

        this.election = true;

        if (this.election)
        {
            let data = this.cache.json.get('modsconfig');

            let normal = true;
            let trap = false;

            let rnd1 = Phaser.Math.Between(0, 3);
            let rnd2 = Phaser.Math.Between(0, 3);
    
            let modsHUD = [];

            if (normal)
            {
                this.mod = new Mod(data.buffs[rnd1]);
                modsHUD.push(data.buffs[rnd1]);

                // Esto es para hacer mejoras "complejas", con efectos positivos y negativos, pero aún no está bien implementado porque hay q cambiar el archivo Mod
                /*let coinflip = this.random.frac();
                if (coinflip < 0.25) this.buff2 = new Mod(data.hybrids[rnd2]);*/
                this.mod2 = new Mod(data.buffs[rnd2]);
                modsHUD.push(data.buffs[rnd2]);
            }

            else if (trap)
            {
                this.mod = new Mod(data.traps[rnd1]);
                modsHUD.push(data.traps[rnd1]);
                this.mod2 = new Mod(data.nerfs[rnd2]);
                modsHUD.push(data.nerfs[rnd2]);
            }

            else
            {
                this.mod = new Mod(data.regens[rnd1]);
                modsHUD.push(data.regens[rnd1]);
                this.mod2 = new Mod(data.nulls[rnd2]);
                modsHUD.push(data.nulls[rnd2]);
            }

            this.mods = [this.mod, this.mod2];

            this.containers = [];
            this.timers = [];

            for (let i = 0; i < this.mods.length; i++)
            {
                let panel = this.add.rectangle(0, 0, 256, 128, 0xffffff, 0.4);
                let title = this.add.text(0, -25, modsHUD[i].name,
                {
                    fontSize: '20px',
                    color: '#b010e0',
                    fontStyle: 'bold',
                    align: 'center',
                }
                ).setOrigin(0.5);

                // Esto es por si acabamos escribiendo el texto a mano, pero es mucho más "complejo" (pesado) 
                /*let text;
                if (!this.mods[i].isFlat())
                {
                    text = "Aumenta en un " + this.mods[i].getAmount() * 100 + "% el " + modsHUD[i].stat + " durante " + this.mods[i].getDuration() + " combate(s)";
                }
                else text = "Aumenta en " + this.mods[i].getAmount() + " el " + modsHUD[i].stat + " durante " + this.mods[i].getDuration() + " combate(s)";*/

                let description = this.add.text(0, 25, modsHUD[i].def,
                {
                    fontSize: '12px',
                    color: '#dddddd',
                    align: 'center',
                    wordWrap:
                    {
                        width: 256,
                        useAdvancedWrap: true
                    }
                }
                ).setOrigin(0.5);

                this.containers.push(this.add.container(585 + 261 * i, 900, [panel, title, description]));

                this.physics.add.existing(panel);
            }

            this.physics.add.overlap(this.containers[0].list[0], this.player, () =>
            {
                if (this.timers[0] == null)
                {
                    this.timers[0] = this.time.addEvent({
                    delay: 2000,
                    callback: () => {
                        this.mods[0].triggerMod();
                        this.containers[0].list[0].body.enable = false;
                        this.containers[1].list[0].body.enable = false;
                        this.containers[1].visible = false;
                        }
                    });
                }
            });
            this.physics.add.overlap(this.containers[1].list[0], this.player, () =>
            {
                if (this.timers[1] == null)
                {
                    this.timers[1] = this.time.addEvent({
                    delay: 2000,
                    callback: () => {
                        this.mods[1].triggerMod();
                        this.containers[1].list[0].body.enable = false;
                        this.containers[0].list[0].body.enable = false;
                        this.containers[0].visible = false;
                        }
                    });
                }
            });
        }
    }

    update()
    {
        if (this.election)
        {
            let isInside = this.physics.overlap(this.player, this.containers[0].list[0]);

            if (!isInside && this.timers[0] != null)
            {
                this.time.removeEvent(this.timers[0]);
                this.timers[0] = null;
            }

            let isInside2 = this.physics.overlap(this.player, this.containers[1].list[0]);

            if (!isInside2 && this.timers[1] != null)
            {
                this.time.removeEvent(this.timers[1]);
                this.timers[1] = null;
            }
        }
    }

    spawnObject(coinflip, suelo)
    {
        let object;
        let auxName;

        let jarSpawnPerc = 35;
        let instSpawnPerc = jarSpawnPerc + 33;
        let tempSpawnPerc = instSpawnPerc + 22;
        let rnd = Phaser.Math.Between(0, 4);

        if (coinflip < jarSpawnPerc) auxName = this.objsData.jar.name;
        else if (coinflip < instSpawnPerc) auxName = this.objsData.instant[rnd].name;
        else if (coinflip < tempSpawnPerc) auxName = this.objsData.temporal[rnd].name;
        else auxName = this.objsData.permanent[rnd].name;
        
        object = new Object(this, this.player, auxName, 800 + coinflip, 600 + coinflip);
        this.objSpawnPerc /= 2;
        this.physics.add.collider(object, suelo);
        this.objects.push(object);
    }

}
