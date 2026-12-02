//Imports
import Player from '../CharactersOnDungeon/Player.js';
import Object from '../Object.js';
import Mod from '../Mod.js';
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
        //Creamos el array de las salas visitadas
        this.salasvisitadas = [];
        this.posArray = 0;
        //Generamos la primera aleatoria
        //this.nextSala =  Phaser.Math.Between(1, 2);
        //La añadimos a las visitadas 
        //this.salasvisitadas.push(this.nextSala);
	}
    init({posX=0,posY=0,nextSala = true,battle = false,currentSala = this.salasvisitadas.length}){
        
        //Caso de ir hacia atras 
        //this.posArray = this.currentSala;
        //if(currentSala != this.salasvisitadas.length)
        //{
        //    if(!nextSala){
        //        this.atras = true;
        //        this.nextSala = this.salasvisitadas[currentSala-1];
        //    }else{
        //        this.atras = false;
        //        this.nextSala = this.salasvisitadas[currentSala];
        //    }
        //    
        //
        //    //Si estamos en una sala atras y queremos ir a la ultima generada
        //}else{
            if(!battle){
            //Miramos si hay que pasar a la sala siguiente
            if(nextSala){
                //Si no estamos en la ultima 
                if(currentSala != this.salasvisitadas.length){
                    this.nextSala =  this.salasvisitadas[currentSala];
                    this.posArray = currentSala+1;
                }else{
                     //Si pasamos a la siguiente sala generamos una nueva 
                this.nextSala = Phaser.Math.Between(1, 2);
                this.salasvisitadas.push(this.nextSala);
                this.posArray = currentSala+1;
                }
               
            }
            else{
                //Si volvemos, nos ponemos donde estabas antes 
                //Ponemos el valor de la sala anterior
                if(currentSala-1 >0){
                    this.nextSala = this.salasvisitadas[currentSala-1];
                this.posArray = currentSala-1;
                this.atras = false;
                }else {
                    this.atras = false;
                    this.posArray = currentSala;
                }
                
            }
        }else
        {
            //Vienes de batalla 
            if(nextSala){
                //Reseteamos las salas vistadas
                this.salasvisitadas.length = 0;
                this.nextSala = Phaser.Math.Between(1, 2);
                this.posArray = 1;
                this.salasvisitadas.push(this.nextSala);
            }else
            { //Has perdido la battalla no se que hay que hacer aqui ni porque vuelve a la mazmorra

            }
        }
       

        //}
       
        
        //Ponemos el texto para la siguiente sala
        this.sala = 'Sala'+this.nextSala;
        console.log(this.posArray);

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
        //Si no esta en la posicion 0 es decir esta inicializado de antes
        if(this.posY == 0 && this.posX == 0){
            this.posX = PlayerSpawn.x*globalScale ;
            this.posY = PlayerSpawn.y*globalScale;
        }
        //Si vamos hacia atras
        if(this.atras){
            let jugador = map.findObject('Objetos', (obj) => obj.name === 'Salida');
            this.posX = jugador.x*globalScale -30 ;
            this.posY = jugador.y*globalScale;
        }
        //Puntero del raton activo
        this.pointer = this.input.activePointer;
        //Creamos el player
        this.player = new Player(this, this.posX,this.posY,200,'personaje',0,this.pointer,'punto');
        //Camara de la escena
        var camera = this.cameras.main;
        //camera.startFollow(this.player); // hacemos que la camara siga al objeto indicado
        camera.setBounds(300,400, 900,900);//Limites de la camara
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
            if(this.salasvisitadas.length >= 7){
                //Si ya hemos visitado 7 salas cargamos el combate
                //this.salasvisitadas.length = 0;
                this.scene.start("game",{posmazX: this.player.x,posmazY: this.player.y,currentSala: this.actualSala  });
            }else{
                //Cargamos la siguiente dungeon
                this.scene.start("Dungeon",{posX: this.player.x,posY: this.player.y,currentSala:this.posArray});
            }
           
       });
       this.physics.add.existing(CambioSalaAtras,true);
       this.physics.add.overlap(this.player,CambioSalaAtras,()=>{

          
                this.scene.start("Dungeon",{posX: this.player.x,posY: this.player.y,currentSala: this.posArray,nextSala:false});
            
       });
        /*Muros
        const muro = this.add.zone(600, 300, 200, 50);
        this.physics.add.existing(muro,true);
        this.physics.add.collider(player, muro);
        */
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

        
        let objeto = new Object(this, this.player, 'objeto', 800, 600);
        this.physics.add.collider(objeto, suelo);
    
        this.objSpawnProb = 0.67;
        this.objects = [];
        let fail = false;

        let coinflip = this.rndPerc.frac();

        while (this.objects.size < 3 && !fail)
        {
           if (coinflip < this.objSpawnProb)
           {
              spawnObject();
              this.objSpawnProb /= 2;
              coinflip = this.rndPerc.frac();
           }
           else fail = true;
        }

        this.election = true;

        if (this.election)
        {
            let data = this.cache.json.get('modsconfig');
            this.mod, this.mod2;

            let normal = true;
            let trap = false;

            this.random = new Phaser.Math.RandomDataGenerator();
            let rnd1 = this.random.between(0, 3);
            let rnd2 = this.random.between(0, 3);
        
            let modsHUD = [];

            if (normal)
            {
                this.mod = new Mod(data.buffs[rnd1]);
                modsHUD.push(data.buffs[rnd1]);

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

}
