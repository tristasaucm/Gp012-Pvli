//Imports
import Player from '../CharactersOnDungeon/Player.js';
import Object from '../Object.js';
import GameManager from '../Managers/GameManager.js';
import BarraLocura from '../Managers/BarraLocura.js';
import Mod from '../Mod.js';
import PanelManager from '../Managers/PanelManager.js';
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
        this.PanelManager = new PanelManager(this);
    
	}
    init({battle = false}){
        
        // Si venimos de batalla
        if (battle){
            // Reiniciamos el array de salas visitadas
            GameManager.Instance.ResetSalasVisitadas();
        }
        // Carga de la sala
        let opciones = ['Sala', 'SalaBifurcacion'];
        let tipoSalaElegida = Phaser.Utils.Array.GetRandom(opciones);
        this.sala = tipoSalaElegida + Phaser.Math.Between(1, 6);
        if (tipoSalaElegida === 'Sala'){
            // Aleatoriamente puede haber eleccion o no
            this.election = Phaser.Utils.Array.GetRandom([true, false]);
        }
        else{
            this.election = false;
        }
        GameManager.Instance.AddSala(this.sala);
        
        // Comprobacion de salas
        console.log(this.sala);
        console.log(GameManager.Instance.NumSalasVisitadas() - 1);
        console.log("Eleccion: " + this.election);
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

        //Puntero del raton activo
        this.pointer = this.input.activePointer;
        //Miramos donde esta el player Spawn
        const PlayerSpawn = map.findObject('Objetos', (obj) => obj.name === 'Player');
        let posX = PlayerSpawn.x*globalScale;
        let posY = PlayerSpawn.y*globalScale;
        //Creamos el player
        this.player = new Player(this, posX,posY,200,'personaje',0,this.pointer,'punto');
      
        //Camara de la escena
        var camera = this.cameras.main;
        camera.startFollow(this.player); // hacemos que la camara siga al objeto indicado
        //camera.setBounds(300,400, 900,900);//Limites de la camara
        this.physics.add.collider(this.player,paredes); //Fisicas de collisiones con las paredes

        //Creamos la salida 
        const Salida = map.findObject('Objetos', (obj) => obj.name === 'Salida');
        const CambioSala = this.add.zone(Salida.x * globalScale,Salida.y * globalScale, Salida.width * globalScale, Salida.height * globalScale);
        CambioSala.setOrigin(0);
        this.physics.add.existing(CambioSala,true);

        // Cuando ha salido una eleccion ponemos un collider en la salida
        if (this.election) this.colliderSalida = this.physics.add.collider(this.player, CambioSala);
        
        // Trigger de la salida para cambiar de sala
        this.physics.add.overlap(this.player, CambioSala,()=>{
            //Si ya hemos visitado 7 salas cargamos el combate
            if(GameManager.Instance.NumSalasVisitadas() > 7){
                this.scene.start("game");
            }
            //Cargamos la siguiente dungeon
            else{
                this.scene.start("Dungeon");
            }
           
        });
        //Creamos la entrada para ir atras 
        const Entrada = map.findObject('Objetos',(obj) => obj.name === 'Atras');
        const ColliderEntrada = this.add.zone(Entrada.x * globalScale,Entrada.y * globalScale,Entrada.width* globalScale,Entrada.height* globalScale);
        ColliderEntrada.setOrigin(0);
        this.physics.add.existing(ColliderEntrada,true);
        this.physics.add.collider(this.player,ColliderEntrada);
       
        const botonPausa = this.add.text(760, 25, "[]", {
            fontSize: "32px",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 5, y: 5 }
        });

        botonPausa.setOrigin(0.5);
        botonPausa.setInteractive({ useHandCursor: true });
        botonPausa.setScrollFactor(0, 0);
        // Al pasar el ratón por encima
        botonPausa.on("pointerover", () => {
            botonPausa.setStyle({ backgroundColor: "#4488dd" });
            this.tweens.add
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
            this.tweens.add
            ({
                targets: botonPausa,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });

        // Al pulsar el botón
        botonPausa.on("pointerdown", () => {
            PanelManager.Instance.addPausePanel(false);
        });

        this.BarraLocura = new BarraLocura(this);


        this.objSpawnPerc = 67;
        this.objects = [];
        let fail = false;

        let coinflip = Phaser.Math.Between(0, 99);
        this.objsData = this.cache.json.get('objsconfig');

        let posSpawnObjetos = map.findObject('Objetos',(obj) => obj.name === 'SpawnObjeto');

        let posObjetosX = posSpawnObjetos.x*globalScale;
        let posObjetosY = posSpawnObjetos.y*globalScale;

        // Spawn de hasta 3 objetos
        while (this.objects.length < 3 && !fail)
        {
            // Cuando se da la probabilidad para spawnear otro objeto
            if (coinflip < this.objSpawnPerc)
            {
                // Crea un objeto
                this.spawnObject(posObjetosX, posObjetosY, coinflip, suelo);

                // Para la generacion del siguiente objeto
                coinflip = Phaser.Math.Between(0, 99);
            }
            // Cuando fallo la probabilidad una vez deja de spawnear objetos
            else fail = true;
        }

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

            const posPaneles = map.findObject('Objetos', (obj) => obj.name === 'PanelesEleccion');
            let posPanel1X = posPaneles.x*globalScale - 130;
            const posPanelesY =  posPaneles.y*globalScale;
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

                this.containers.push(this.add.container(posPanel1X + 261 * i, posPanelesY, [panel, title, description]));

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
                        // Quitamos el collider de la salida para dejar solo el trigger de cambio de sala
                        this.physics.world.removeCollider(this.colliderSalida);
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
                        // Quitamos el collider de la salida para dejar solo el trigger de cambio de sala
                        this.physics.world.removeCollider(this.colliderSalida);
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

    spawnObject(posObjetosX, posObjetosY, coinflip, suelo)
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
        
        object = new Object(this, this.player, auxName, posObjetosX + coinflip, posObjetosY + coinflip);
        this.objSpawnPerc /= 2;
        this.objects.push(object);
    }

}
