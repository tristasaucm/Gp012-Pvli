//Imports
import Player from '../CharactersOnDungeon/Player.js';
import Item from '../Item.js';
import { gameManager } from '../Managers/GameManager.js';
import { hud } from '../Hud.js';
import Mod from '../Mod.js';
import {panelManager} from '../Managers/PanelManager.js';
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
        this.preBattle = false;
    
	}
    init({battle = false, salaAntesCombate = 'Sala1', posXAntesCombate = 0, posYAntesCombate = 0}){
        if (battle)
        {
            this.comesFromBattle = battle;
            this.battle = false;
            this.election = false;
            this.salvarEmocion = false;
            
            this.sala = salaAntesCombate;
            this.posAntesCombateX = posXAntesCombate;
            this.posAntesCombateY = posYAntesCombate;
        }
        else if (gameManager.tocaSalvarEmocion())
        {
            this.comesFromBattle = false;
            this.battle = false;
            this.election = false;
            this.sala = 'SalaEmocion';
            this.salvarEmocion = true;
            gameManager.AddSala(this.sala);
        }
        else
        {
            this.salvarEmocion = false;
            this.comesFromBattle = false;
            this.battle = gameManager.TocaSalaCombate();// Carga de la sala
            let opciones = ['Sala', 'SalaBifurcacion'];
            let tipoSalaElegida = Phaser.Utils.Array.GetRandom(opciones);
            if (this.battle) tipoSalaElegida = 'Sala';
            this.sala = tipoSalaElegida + Phaser.Math.Between(1, 6);
            if (!this.battle && tipoSalaElegida === 'Sala'){
                // Aleatoriamente puede haber eleccion o no
                this.election = Phaser.Utils.Array.GetRandom([true, false]);
            }
            else{
                this.election = false;
            }
            gameManager.AddSala(this.sala);
        }
        // Comprobacion de salas
        console.log(this.sala + ":");
        console.log("Eleccion: " + this.election + " | Combate: " + this.battle + " | Salvar: " + this.salvarEmocion);
    }
    preload()
    {
       
    }
    create(){
        this.cameras.main.setBackgroundColor('#482e3f');
        this.cameras.main.fadeIn(500, 0, 0, 0);
        this.tiempoInicial = this.time.now;
        this.changingRoom = false;
        panelManager.init(this);
        //--- Constantes---
        const globalScale = 2.5;
        // #region --- Tilemap---
        // Creamos el mapa 
        const map = this.make.tilemap({
            key: this.sala,
            tileheight: 32,
            tilewidth: 32
            
        });
        // Agregamos la imagen al tilemap
        const tileset = map.addTilesetImage('Tilemap', 'Tiled', 32, 32, 0, 3);
        //Creamos las diferentes Capas
        const suelo = map.createLayer('Suelo', tileset, 0, 0);
        const paredes = map.createLayer('Paredes',tileset,0,0);
        // Establecemos las escalas y colisiones
        paredes.setScale(globalScale).setCollisionByExclusion([-1]);
        suelo.setScale(globalScale);
        // #endregion --- Tilemap---

        let posX = 0;
        let posY = 0;
        if (this.comesFromBattle){
            posX = this.posAntesCombateX;
            posY = this.posAntesCombateY;
        }
        else{
            // Miramos donde esta el player Spawn
            const PlayerSpawn = map.findObject('Objetos', (obj) => obj.name === 'Player');
            posX = PlayerSpawn.x*globalScale;
            posY = PlayerSpawn.y*globalScale;
        }
        //Creamos el player
        this.player = new Player(this, posX, posY, 200, 0, 'punto');
      
        //Camara de la escena
        var camera = this.cameras.main;
        camera.startFollow(this.player); // hacemos que la camara siga al objeto indicado
        //camera.setBounds(300,400, 900,900);//Limites de la camara
        this.physics.add.collider(this.player,paredes); //Fisicas de collisiones con las paredes

        // Creamos la salida 
        const Salida = map.findObject('Objetos', (obj) => obj.name === 'Salida');
        const FisicasSalida = this.add.zone(Salida.x * globalScale, Salida.y * globalScale, Salida.width * globalScale, Salida.height * globalScale).setOrigin(0);
        
        this.physics.add.existing(FisicasSalida, true);

        
        // Cuando ha salido una eleccion, toca un combate o toca salvar una emocion
        if (this.election || this.battle || this.salvarEmocion)
        {
            // Bloqueamos la salida con un collider y le ponemos un candado
            this.colliderSalida = this.physics.add.collider(this.player, FisicasSalida);
            this.CandadoSalida = this.add.image(Salida.x * globalScale - 40, Salida.y * globalScale + 40, 'candado').setScale(2).setInteractive({useHandCursor:true});

            if (this.election){
                this.textoCandado = this.add.text(this.CandadoSalida.x, this.CandadoSalida.y - 40, "Elige una opcion", {
                    fontSize: "16px",
                    fontStyle: "Bold",
                    color: "#000000",
                    backgroundColor: "#8c8c8c",
                    padding: { x: 5, y: 5 }
                })
            }
            else if (this.battle){
                this.textoCandado = this.add.text(this.CandadoSalida.x, this.CandadoSalida.y - 40, "Derrota a los enemigos", {
                    fontSize: "16px",
                    fontStyle: "Bold",
                    color: "#000000",
                    backgroundColor: "#8c8c8c",
                    padding: { x: 5, y: 5 }
                })
                this.agregaEnemigoCombate(map, globalScale);
            }
            else
            {
                const emocion = Phaser.Utils.Array.GetRandom(gameManager.getUnsavedEmotions());
                this.textoCandado = this.add.text(this.CandadoSalida.x, this.CandadoSalida.y - 40, "Salva a " + emocion, {
                    fontSize: "16px",
                    fontStyle: "Bold",
                    color: "#000000",
                    backgroundColor: "#8c8c8c",
                    padding: { x: 5, y: 5 }
                });
                this.agregaEmocionSalvar(emocion, map, globalScale);
            }
            this.textoCandado.setOrigin(0.5, 0.5).setVisible(false);

            this.CandadoSalida.on("pointerover", () => { this.textoCandado.setVisible(true); });

            this.CandadoSalida.on("pointerout", () => { this.textoCandado.setVisible(false); });
        }
        // Le ponemos el trigger de avanzar a la siguiente sala
        this.physics.add.overlap(this.player, FisicasSalida, () =>
        {
            this.player.pointx = this.player.body.center.x;
            this.player.pointy = this.player.body.center.y;
            this.player.cursor.x = this.pointx;
            this.player.cursor.y = this.pointy;
            this.player.cursor.setVisible(true);

            if (this.changingRoom) return;
        
            this.changingRoom = true;

            this.cameras.main.once('camerafadeoutcomplete', () =>
            {
                this.scene.start("Dungeon", {battle:false});

            });
        
            this.cameras.main.fadeOut(500, 0, 0, 0);
        });
        
        // Creamos la entrada y la bloqueamos
        const Entrada = map.findObject('Objetos',(obj) => obj.name === 'Atras');
        const FisicasEntrada = this.add.zone(Entrada.x * globalScale,Entrada.y * globalScale,Entrada.width* globalScale,Entrada.height* globalScale).setOrigin(0);
        
        this.physics.add.existing(FisicasEntrada,true);
        this.physics.add.collider(this.player,FisicasEntrada);
       
        // Boton de pausa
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
            panelManager.addPausePanel(false);
        });

        this.objSpawnPerc = 67;
        this.items = [];
        let fail = false;

        let coinflip = Phaser.Math.Between(0, 99);
        this.objsData = this.cache.json.get('objsconfig');

        let posSpawnObjetos = map.findObject('Objetos',(obj) => obj.name === 'SpawnObjeto');

        let posObjetosX = posSpawnObjetos.x*globalScale;
        let posObjetosY = posSpawnObjetos.y*globalScale;

        // Spawn de hasta 3 objetos
        while (this.items.length < 3 && !fail)
        {
            // Cuando se da la probabilidad para spawnear otro objeto
            if (coinflip < this.objSpawnPerc)
            {
                // Crea un objeto
                this.spawnObject(posObjetosX, posObjetosY, coinflip);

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
            while (rnd2 === rnd1) rnd2 = Phaser.Math.Between(0, 3);

            this.mod3 = null;
    
            let modsHUD = [];

            if (normal)
            {
                let coinflip = Phaser.Math.Between(0, 99);
                if (coinflip < 25)
                {
                    this.mod = new Mod(data.hybrids.normal[rnd1].effects[0], this[data.hybrids.normal[rnd1].effects[0].character]);
                    this.mod2 = new Mod(data.hybrids.normal[rnd1].effects[1], this[data.hybrids.normal[rnd1].effects[1].character]);
                    modsHUD.push(data.hybrids.normal[rnd1]);

                    this.mod3 = new Mod(data.buffs[rnd2], this[data.buffs[rnd2].character]);
                }

                else
                {
                    this.mod = new Mod(data.buffs[rnd1], this[data.buffs[rnd1].character]);
                    this.mod2 = new Mod(data.buffs[rnd2], this[data.buffs[rnd2].character]);
                    modsHUD.push(data.buffs[rnd1]);
                }

                modsHUD.push(data.buffs[rnd2]);
            }

            else if (trap)
            {
                this.mod = new Mod(data.traps[rnd1], this[data.traps[rnd1].character]);
                modsHUD.push(data.traps[rnd1]);
                this.mod2 = new Mod(data.nerfs[rnd2], this[data.nerfs[rnd2].character]);
                modsHUD.push(data.nerfs[rnd2]);
            }

            else
            {
                this.mod = new Mod(data.hybrids.regen[rnd1].effects[0], this[data.hybrids.regen[rnd1].effects[0].character]);
                this.mod2 = new Mod(data.hybrids.regen[rnd1].effects[1], this[data.hybrids.regen[rnd1].effects[1].character]);
                modsHUD.push(data.hybrids.regen[rnd1]);

                this.mod3 = new Mod(data.nulls[rnd2], this[data.nulls[rnd2].character]);
                modsHUD.push(data.nulls[rnd2]);
            }

            this.mods = [this.mod, this.mod2, this.mod3];

            this.containers = [];
            this.timers = [];

            const posPaneles = map.findObject('Objetos', (obj) => obj.name === 'PanelesEleccion');
            let posPanel1X = posPaneles.x*globalScale - 130;
            const posPanelesY =  posPaneles.y*globalScale;
            for (let i = 0; i < 2; i++)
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
                        if (this.mods[2] != null) this.mods[1].triggerMod();
                        this.containers[0].list[0].body.enable = false;
                        this.containers[1].list[0].body.enable = false;
                        this.containers[1].visible = false;
                        // Quitamos el collider de la salida para dejar solo el trigger de cambio de sala
                        this.physics.world.removeCollider(this.colliderSalida);
                        this.CandadoSalida.setVisible(false);
                        this.textoCandado.setVisible(false);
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
                        if (this.mods[2] != null) this.mods[2].triggerMod();
                        else this.mods[1].triggerMod();
                        this.containers[1].list[0].body.enable = false;
                        this.containers[0].list[0].body.enable = false;
                        this.containers[0].visible = false;
                        // Quitamos el collider de la salida para dejar solo el trigger de cambio de sala
                        this.physics.world.removeCollider(this.colliderSalida);
                        this.CandadoSalida.setVisible(false);
                        this.textoCandado.setVisible(false);
                        }
                    });
                }
            });
        }

        else if (this.preBattle)
        {
            const emotionsModsData = this.cache.json.get('emotionmods');
            
            let jars = this.player.getEmotionJars();

            let rndMiedo = Phaser.Math.Between(0, 3);
            let rndTristeza = Phaser.Math.Between(0, 3);
            let rndAlegria = Phaser.Math.Between(0, 4);
            let rndIra = Phaser.Math.Between(0, 3);

            let emocion = gameManager.emotionsQueue[0];

            const posPaneles = map.findObject('Objetos', (obj) => obj.name === 'PanelesEleccion');
            let posPanel1X = posPaneles.x*globalScale - 130;
            const posPanelesY =  posPaneles.y*globalScale;
            for (let i = 0; i < 3; i++)
            {
                let panel = this.add.rectangle(0, 0, 128, 256, 0xffffff, 0.8);
                let title = this.add.text(0, -25, emotionsModsData[i],
                {
                    fontSize: '20px',
                    color: '#b010e0',
                    fontStyle: 'bold',
                    align: 'center',
                }
                ).setOrigin(0.5);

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

        }

        hud.init(this);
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
        let tiempoPasado = (this.time.now - this.tiempoInicial)/1000;
        if(tiempoPasado > 10){
            this.tiempoInicial = this.time.now;
            this.cameras.main.fadeOut(800, 255, 255, 255);
        this.cameras.main.once('camerafadeoutcomplete', () => {
            this.cameras.main.fadeIn(800, 255, 255, 255);
        });
        }
        
    }

    spawnObject(posObjetosX, posObjetosY, coinflip)
    {
        let item;
        let auxName;

        let jarSpawnPerc = 50;
        let rnd = Phaser.Math.Between(0, 7);

        if (coinflip < jarSpawnPerc) auxName = this.objsData.jar.name;
        else auxName = this.objsData.instant[rnd].name;
        
        item = new Item(this, this.player, auxName, posObjetosX + coinflip, posObjetosY + coinflip);
        this.itemSpawnPerc /= 2;
        this.items.push(item);
    }
    agregaEnemigoCombate(map, globalScale){
        // Miramos donde esta el enemy Spawn
        const enemySpawn = map.findObject('Objetos', (obj) => obj.name === 'Enemy');
        let posEnemyX = enemySpawn.x*globalScale;
        let posEnemyY = enemySpawn.y*globalScale;
        const enemigo = Phaser.Utils.Array.GetRandom(['ansiedad', 'trauma', 'pesadilla']); // Agregar el nombre del resto de las imagenes de enemigos
        // Creamos el enemigo
        const enemy = this.add.sprite(posEnemyX, posEnemyY, enemigo).setScale(2).play(enemigo + '_idle');
        const triggerEnemy = this.add.zone(posEnemyX, posEnemyY, enemy.width, enemy.height);
        this.physics.add.existing(triggerEnemy,true);
        this.physics.add.overlap(this.player, triggerEnemy, () =>
        {
            this.player.pointx = this.player.body.center.x;
            this.player.pointy = this.player.body.center.y;
            this.player.cursor.x = this.pointx;
            this.player.cursor.y = this.pointy;
            this.player.cursor.setVisible(true);
            if (this.changingRoom) return;

            this.changingRoom = true;
            this.cameras.main.once('camerafadeoutcomplete', () =>
            {
                gameManager.aumentaCombatesRealizados();
                this.scene.start("game", {currentSala:this.sala, posmazX:this.player.body.center.x, posmazY:this.player.body.center.y});
            });
            this.cameras.main.fadeOut(500, 0, 0, 0);
        });
    }
    agregaEmocionSalvar(emocion, map, globalScale){
        // Miramos donde debemos colocar la emocion
        const emotionPos = map.findObject('Objetos', (obj) => obj.name === 'Emocion');
        let posEmotionX = emotionPos.x*globalScale;
        let posEmotionY = emotionPos.y*globalScale;
        // Creamos la emocion, la jaula y el boton
        const spriteEmocion = this.add.sprite(posEmotionX, posEmotionY, emocion).setScale(2).play(emocion + '_idle');
        const jaulaEmocion = this.add.sprite(posEmotionX, posEmotionY, 'jaula').setScale(2);
        const BotonSalvarEmocion = this.add.text(posEmotionX, posEmotionY + spriteEmocion.height + 20, "Salvar", { 
            fontSize: "16px",
            fontStyle: "Bold",
            color: "#ffffff",
            backgroundColor: "#2266aa",
            padding: { x: 10, y: 7 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true })
        // Al pasar el mouse por encima
        BotonSalvarEmocion.on("pointerover", () => {
            BotonSalvarEmocion.setStyle({ backgroundColor: "#4488dd" });
            this.tweens.add ({ targets: BotonSalvarEmocion, scale: 1.2, alpha: 255, duration: 100 });
        });
        
        // Al retirar el mouse
        BotonSalvarEmocion.on("pointerout", () => {
            BotonSalvarEmocion.setStyle({ backgroundColor: "#2266aa" });
            this.tweens.add ({ targets: BotonSalvarEmocion, scale: 1, alpha: 255, duration: 100 });
        });
        
        // Al hacer click
        BotonSalvarEmocion.on("pointerdown", () => {
            // Salvamos la emocion
            gameManager.saveEmotion(emocion, this)
            // Actualizamos las emociones del contenedor de player
            this.player.actualizarEmociones()
            // Destruimos la jaula, la emocion, el boton, el colider de la salida, y el candado con su texto
            BotonSalvarEmocion.destroy();
            spriteEmocion.destroy();
            jaulaEmocion.destroy();
            this.physics.world.removeCollider(this.colliderSalida);
            this.CandadoSalida.setVisible(false);
            this.textoCandado.setVisible(false);
        });
    }
}
