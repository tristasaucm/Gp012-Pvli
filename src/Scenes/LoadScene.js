export default class load extends Phaser.Scene {
    constructor() {
		
		super({ key: 'load' }); 
       
	}
    preload(){
        //Alto y ancho del phaser
        var width = this.cameras.main.width;
        var height = this.cameras.main.height;
        //Texto de cargando
        var loadText = this.make.text({
            x: width / 2,
            y: height / 2,
            text: 'Cargando...',
            style: {
                fontFamily: "Comic Sans MS",
                font: '64px',
                fill: '#aa2bcd',
                fontStyle: 'Bold'
            }
        });
        loadText.setOrigin(0.5);
        //Alto y ancho de la pantalla
        
        //Carga de imagenes
        //---Imagenes de Menus---

        this.load.image('fondomenu', 'assets/background/fondo.jpg');
        this.load.image('logo', 'assets/logos/Logo.png');
        //---Backgrounds---

        this.load.image('fondomazmorra','assets/Background/Fondos-2/Salas/Sala1.png');
        this.load.image('fondojuego','assets/Background/Fondos-2/Combate/ARENA.png');
       
        //---Personajes---

        this.load.image('alegria','assets/Characters/Alegria/Alegria.png');
        this.load.image('tristeza','assets/Characters/Tristeza/Tristeza.png');
        this.load.image('miedo','assets/Characters/Alegria/Alegria.png');
        this.load.image('ira','assets/Characters/Alegria/Alegria.png');
        this.load.image('ansiedad','assets/Enemies/Ansiedad/Idle/slime-idle-0.png')
        this.load.image('trauma','assets/Enemies/Trauma/Idle/oculothorax-idle-00.png')
        this.load.image('bipolaridad', 'assets/Enemies/Boss2/Sprite.png');
        //---HUD del combate---
        this.load.image('caraAlegria','assets/hud/Barras/CaraAlegria.png');
        this.load.image('caraTristeza','assets/hud/Barras/CaraTristeza.png');
        this.load.image('caraMiedo','assets/hud/Barras/CaraMiedo.png');
        this.load.image('caraIra','assets/hud/Barras/CaraIra.png');

        // Barras enemigos: new Bar: PosX = 500 | PosY = 40 | Angle = 0 | Scale = 1.4 | OffsetX = 37 | OffsetY = 0 
        this.load.image('fondoBarraAnorexia','assets/hud/Barras Vida (UI)/FondoBarraBoss1.png');
        this.load.image('barraAnorexia','assets/hud/Barras Vida (UI)/BarraBoss1.png');
        this.load.image('fondoBarraBipolaridad','assets/hud/Barras Vida (UI)/FondoBarraBoss2.png');
        this.load.image('barraBipolaridad','assets/hud/Barras Vida (UI)/BarraBoss2.png');
        this.load.image('fondoBarraPsicosis','assets/hud/Barras Vida (UI)/FondoBarraBoss3.png');
        this.load.image('barraPsicosis','assets/hud/Barras Vida (UI)/BarraBoss3.png');
        this.load.image('fondoBarra','assets/hud/Barras/FondoBarras.png');
        this.load.image('barraAlegria','assets/hud/Barras/BarraAlegria.png');
        this.load.image('barraTristeza','assets/hud/Barras/BarraTristeza.png');
        this.load.image('barraMiedo','assets/hud/Barras/BarraMiedo.png');
        this.load.image('barraIra','assets/hud/Barras/BarraIra.png');
        this.load.image('barraAnsiedad','assets/hud/Barras Vida (UI)/BarraAnsiedad.png');
        this.load.image('fondoBarraAnsiedad','assets/hud/Barras Vida (UI)/FondoBarraAnsiedad.png');
        this.load.image('barraTrauma','assets/hud/Barras Vida (UI)/BarraTrauma.png');
        this.load.image('fondoBarraTrauma','assets/hud/Barras Vida (UI)/FondoBarraTrauma.png');
        this.load.image('barraPesadilla','assets/hud/Barras Vida (UI)/BarraPesadilla.png');
        this.load.image('fondoBarraPesadilla','assets/hud/Barras Vida (UI)/FondoBarraPesadilla.png');
        this.load.image('barraAuraVisual','assets/hud/Barras Vida (UI)/BarraAuraVisual.png');
        this.load.image('fondoBarraAuraVisual','assets/hud/Barras Vida (UI)/FondoBarraAuraVisual.png');
        this.load.image('barraEstres','assets/hud/Barras Vida (UI)/BarraEstres.png');
        this.load.image('fondoBarraEstres','assets/hud/Barras Vida (UI)/FondoBarraEstres.png');
        this.load.image('barraLocura','assets/hud/Barras Vida (UI)/BarraLocura.png');
        this.load.image('fondoBarraLocura','assets/hud/Barras Vida (UI)/FondoBarraLocura.png');
        this.load.image('botonCambio','assets/hud/BotonCambio.png');
        this.load.image('indicadorTurno','assets/hud/IndicadorTurno.png');
        this.load.image('indicadorTurnoRival','assets/hud/IndicadorTurnoRival.png');
        this.load.image('fondoBotonCombate','assets/hud/FondoBotonCombate.png');
        this.load.image('punto','assets/objects/punto.png');
        this.load.image('marcoAlegria', 'assets/TurnsUI/Alegria.png');
        this.load.image('marcoTristeza', 'assets/TurnsUI/Tristeza.png');
        this.load.image('marcoMiedo', 'assets/TurnsUI/Miedo.png');
        this.load.image('marcoIra', 'assets/TurnsUI/Ira.png');
        this.load.image('marcoTrauma', 'assets/TurnsUI/Trauma.png');
        this.load.image('marcoAnsiedad', 'assets/TurnsUI/Ansiedad.png');
        this.load.image('marcoPesadilla', 'assets/TurnsUI/Pesadilla.png');
        this.load.image('marcoAuraVisual', 'assets/TurnsUI/AuraVisual.png');
        this.load.image('marcoEstres', 'assets/TurnsUI/Estres.png');
        this.load.image('marcoAnorexia', 'assets/TurnsUI/Anorexia.png');

        //Carga del tilemap
        this.load.image('Tiles','assets/Tilemap/TilemapSalas.png');
        this.load.image('Tiled','assets/Tilemap/Tilemap.png');
        this.load.tilemapTiledJSON('Tilemapjson','assets/Tilemap/TilemapSalas.json');
        this.load.tilemapTiledJSON('Sala1','assets/Tilemap/Sala1.json');
        this.load.tilemapTiledJSON('Sala2','assets/Tilemap/Sala2.json');
        this.load.tilemapTiledJSON('Sala3','assets/Tilemap/Sala3.json');
        this.load.tilemapTiledJSON('Sala4','assets/Tilemap/Sala4.json');
        this.load.tilemapTiledJSON('Sala5','assets/Tilemap/Sala5.json');
        this.load.tilemapTiledJSON('Sala6','assets/Tilemap/Sala6.json');
        this.load.tilemapTiledJSON('SalaBifurcacion1','assets/Tilemap/SalaBif1.json');
        this.load.tilemapTiledJSON('SalaBifurcacion2','assets/Tilemap/SalaBif2.json');
        this.load.tilemapTiledJSON('SalaBifurcacion3','assets/Tilemap/SalaBif3.json');
        this.load.tilemapTiledJSON('SalaBifurcacion4','assets/Tilemap/SalaBif4.json');
        this.load.tilemapTiledJSON('SalaBifurcacion5','assets/Tilemap/SalaBif5.json');
        this.load.tilemapTiledJSON('SalaBifurcacion6','assets/Tilemap/SalaBif6.json');
        this.load.tilemapTiledJSON('SalaEmocion','assets/Tilemap/SalaEmocion.json');

        //----Carga de spriteshets----
        
        /* === ALEGRIA === */
        this.load.spritesheet('alegriaIdle', 'assets/Characters/Alegria/Idle/IdleSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('alegriaWalk', 'assets/Characters/Alegria/Walk/WalkSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('alegriaAttack', 'assets/Characters/Alegria/Attack/AttackSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('alegriaHabilidad', 'assets/Characters/Alegria/Habilidad/HabilidadSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('alegriaDie', 'assets/Characters/Alegria/Die/DieSheet.png', { frameWidth: 48, frameHeight: 48});
        
        /* === TRISTEZA === */
        this.load.spritesheet('tristezaIdle', 'assets/Characters/Tristeza/Idle/IdleSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('tristezaWalk', 'assets/Characters/Tristeza/Walk/WalkSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('tristezaAttack', 'assets/Characters/Tristeza/Attack/AttackSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('tristezaHabilidad', 'assets/Characters/Tristeza/Habilidad/HabilidadSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('tristezaDie', 'assets/Characters/Tristeza/Die/DieSheet.png', { frameWidth: 48, frameHeight: 48});

        /* === MIEDO === */
        this.load.spritesheet('miedoIdle', 'assets/Characters/Miedo/Idle/IdleSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('miedoAttack', 'assets/Characters/Miedo/Attack/AttackSheet.png', { frameWidth: 48, frameHeight: 48});

        /* === IRA === */
        this.load.spritesheet('iraIdle', 'assets/Characters/Ira/Idle/IdleSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('iraAttack', 'assets/Characters/Ira/Attack/AttackSheet.png', { frameWidth: 48, frameHeight: 48});
        this.load.spritesheet('iraDie', 'assets/Characters/Ira/Die/DieSheet.png', { frameWidth: 48, frameHeight: 48});

        /* === ANSIEDAD === */
        this.load.spritesheet('ansiedadIdle', 'assets/Enemies/Ansiedad/Idle/IdleSheet.png', { frameWidth: 32, frameHeight: 16 });
        this.load.spritesheet('ansiedadAttack', 'assets/Enemies/Ansiedad/Attack/AttackSheet.png', { frameWidth: 32, frameHeight: 25 });
        this.load.spritesheet('ansiedadDie', 'assets/Enemies/Ansiedad/Die/DieSheet.png', { frameWidth: 32, frameHeight: 25 });
        this.load.spritesheet('ansiedadHurt', 'assets/Enemies/Ansiedad/Hurt/HurtSheet.png', { frameWidth: 32, frameHeight: 25 });

        /* === TRAUMA === */
        this.load.spritesheet('traumaIdle', 'assets/Enemies/Trauma/Idle/IdleSheet.png', { frameWidth: 40, frameHeight: 22 });
        this.load.spritesheet('traumaAttack', 'assets/Enemies/Trauma/Attack/AttackSheet.png', { frameWidth: 40, frameHeight: 40 });
        this.load.spritesheet('traumaDie', 'assets/Enemies/Trauma/Die/DieSheet.png', { frameWidth: 40, frameHeight: 40 });
        this.load.spritesheet('traumaHurt', 'assets/Enemies/Trauma/Hurt/HurtSheet.png', { frameWidth: 40, frameHeight: 40 });

        /* === PESADILLA === */
        this.load.spritesheet('pesadillaIdle', 'assets/Enemies/Pesadilla/Idle/IdleSheet.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('pesadillaAttack', 'assets/Enemies/Pesadilla/Attack/AttackSheet1.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('pesadillaDie', 'assets/Enemies/Pesadilla/Die/DieSheet.png', { frameWidth: 64, frameHeight: 64 });
        this.load.spritesheet('pesadillaHurt', 'assets/Enemies/Pesadilla/Hurt/HurtSheet.png', { frameWidth: 64, frameHeight: 64 });
               
        /* === AURA VISUAL === */
        this.load.spritesheet('auravisualIdle', 'assets/Enemies/AuraVisual/Idle/IdleSheet.png', { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet('auravisualAttack', 'assets/Enemies/AuraVisual/Attack/AttackSheet.png', { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet('auravisualDie', 'assets/Enemies/AuraVisual/Die/DieSheet.png', { frameWidth: 90, frameHeight: 64 });
        this.load.spritesheet('auravisualHurt', 'assets/Enemies/AuraVisual/Hurt/HurtSheet.png', { frameWidth: 90, frameHeight:64});
 
        /* === ESTRES === */
        this.load.spritesheet('estresIdle', 'assets/Enemies/Estres/Idle/IdleSheet.png', { frameWidth: 16, frameHeight: 14 });
        this.load.spritesheet('estresAttack', 'assets/Enemies/Estres/Attack/AttackSheet.png', { frameWidth: 29, frameHeight: 30 });
        this.load.spritesheet('estresDie', 'assets/Enemies/Estres/Die/DieSheet.png', { frameWidth: 20, frameHeight: 20 });
        this.load.spritesheet('estresHurt', 'assets/Enemies/Estres/Hurt/HurtSheet.png', { frameWidth: 25, frameHeight: 20 });
        
        /* === BIPOLARIDAD === */
        this.load.spritesheet('bipolaridadIdle', 'assets/Enemies/Boss2/Idle/IdleSheet.png', { frameWidth: 288, frameHeight: 160 });
        this.load.spritesheet('bipolaridadAttack', 'assets/Enemies/Boss2/Attack/AttackSheet.png', { frameWidth: 307, frameHeight: 160 });
        this.load.spritesheet('bipolaridadDie', 'assets/Enemies/Boss2/Die/DieSheet.png', { frameWidth: 288, frameHeight: 160 });
        this.load.spritesheet('bipolaridadHurt', 'assets/Enemies/Boss2/Hurt/HurtSheet.png', { frameWidth: 288, frameHeight: 160 });
        
        //Mira cuando la carga a terminado y se carga el menu
         this.load.on('complete', () => {
            loadText.destroy();
            this.scene.start('menu');
        });

        // Objetos
        this.load.image('objeto','assets/objects/fly_neuron.png');
        this.load.image('candado','assets/hud/Candado.png');
        this.load.image('jaula','assets/hud/Jaula.png');

        // JSON
        this.load.json('modsconfig', 'data/mods.json');
        this.load.json('objsconfig', 'data/objects.json');
        //---Sonidos---
        this.load.audio('pistola', 'assets/Sounds/Pistola.mp3');
        this.load.audio('escopeta', 'assets/Sounds/Escopeta.mp3');
        this.load.audio('granada', 'assets/Sounds/Granada.mp3');
        this.load.audio('misil', 'assets/Sounds/Misil.mp3');
        this.load.audio('victoria', 'assets/Sounds/SonidoVictoria.mp3');
        this.load.audio('derrota', 'assets/Sounds/GameOver.mp3');
    }
    create()
    { 
        //Aqui se crean las animaciones
        /* == ALEGRIA == */
        this.anims.create({
        	key: 'alegria_idle',
        	frames: this.anims.generateFrameNumbers('alegriaIdle', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'alegria_walk',
        	frames: this.anims.generateFrameNumbers('alegriaWalk', { start: 0, end: 5 }),
        	frameRate: 10,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'alegria_attack',
        	frames: this.anims.generateFrameNumbers('alegriaAttack', { start: 0, end: 5 }),
        	frameRate: 6,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'alegria_habilidad',
        	frames: this.anims.generateFrameNumbers('alegriaHabilidad', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'alegria_die',
        	frames: this.anims.generateFrameNumbers('alegriaDie', { start: 0, end: 6 }),
        	frameRate: 6,
        	repeat: 0,
    	});

        /* == TRISTEZA == */
        this.anims.create({
        	key: 'tristeza_idle',
        	frames: this.anims.generateFrameNumbers('tristezaIdle', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'tristeza_die',
        	frames: this.anims.generateFrameNumbers('tristezaDie', { start: 0, end: 6 }),
        	frameRate: 6,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'tristeza_walk',
        	frames: this.anims.generateFrameNumbers('tristezaWalk', { start: 0, end: 6 }),
        	frameRate: 10,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'tristeza_attack',
        	frames: this.anims.generateFrameNumbers('tristezaAttack', { start: 0, end: 6 }),
        	frameRate: 6,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'tristeza_habilidad',
        	frames: this.anims.generateFrameNumbers('tristezaHabilidad', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: 0,
    	});
        
        /* == MIEDO == */
        this.anims.create({
        	key: 'miedo_idle',
        	frames: this.anims.generateFrameNumbers('miedoIdle', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'miedo_attack',
        	frames: this.anims.generateFrameNumbers('miedoAttack', { start: 0, end: 6 }),
        	frameRate: 6,
        	repeat: 0,
        });
        this.anims.create({
        	key: 'miedo_walk',
        	frames: this.anims.generateFrameNumbers('alegriaWalk', { start: 0, end: 5 }),
        	frameRate: 10,
        	repeat: -1,
    	});

        /* == IRA == */
        this.anims.create({
        	key: 'ira_idle',
        	frames: this.anims.generateFrameNumbers('iraIdle', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'ira_attack',
        	frames: this.anims.generateFrameNumbers('iraAttack', { start: 0, end: 6 }),
        	frameRate: 10,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'ira_die',
        	frames: this.anims.generateFrameNumbers('iraDie', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: 0,
    	});

        /* == ANSIEDAD == */
        this.anims.create({
        	key: 'ansiedad_idle',
        	frames: this.anims.generateFrameNumbers('ansiedadIdle', { start: 0, end: 3 }),
        	frameRate: 8,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'ansiedad_attack',
        	frames: this.anims.generateFrameNumbers('ansiedadAttack', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'ansiedad_die',
        	frames: this.anims.generateFrameNumbers('ansiedadDie', { start: 0, end: 3 }),
        	frameRate: 4,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'ansiedad_hurt',
        	frames: this.anims.generateFrameNumbers('ansiedadHurt', { start: 0, end: 3 }),
        	frameRate: 6,
        	repeat: 0,
    	});

        /* == TRAUMA == */
        this.anims.create({
        	key: 'trauma_idle',
        	frames: this.anims.generateFrameNumbers('traumaIdle', { start: 0, end: 3 }),
        	frameRate: 8,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'trauma_attack',
        	frames: this.anims.generateFrameNumbers('traumaAttack', { start: 0, end: 8 }),
        	frameRate: 8,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'trauma_die',
        	frames: this.anims.generateFrameNumbers('traumaDie', { start: 0, end: 7 }),
        	frameRate: 5,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'trauma_hurt',
        	frames: this.anims.generateFrameNumbers('traumaHurt', { start: 0, end: 3 }),
        	frameRate: 6,
        	repeat: 0,
    	});

        /* == PESADILLA == */
        this.anims.create({
        	key: 'pesadilla_idle',
        	frames: this.anims.generateFrameNumbers('pesadillaIdle', { start: 0, end: 8 }),
        	frameRate: 8,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'pesadilla_attack',
        	frames: this.anims.generateFrameNumbers('pesadillaAttack', { start: 0, end: 7 }),
        	frameRate: 8,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'pesadilla_die',
        	frames: this.anims.generateFrameNumbers('pesadillaDie', { start: 0, end: 10 }),
        	frameRate: 5,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'pesadilla_hurt',
        	frames: this.anims.generateFrameNumbers('pesadillaHurt', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: 0,
    	});

        /* == AURA VISUAL == */
        this.anims.create({
        	key: 'auravisual_idle',
        	frames: this.anims.generateFrameNumbers('auravisualIdle', { start: 0, end: 7 }),
        	frameRate: 8,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'auravisual_attack',
        	frames: this.anims.generateFrameNumbers('auravisualAttack', { start: 0, end: 10 }),
        	frameRate: 8,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'auravisual_die',
        	frames: this.anims.generateFrameNumbers('auravisualDie', { start: 0, end: 10 }),
        	frameRate: 5,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'auravisual_hurt',
        	frames: this.anims.generateFrameNumbers('auravisualHurt', { start: 0, end: 3 }),
        	frameRate: 6,
        	repeat: 0,
    	});

        /* == Estres == */
        this.anims.create({
        	key: 'estres_idle',
        	frames: this.anims.generateFrameNumbers('estresIdle', { start: 0, end: 6 }),
        	frameRate: 8,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'estres_attack',
        	frames: this.anims.generateFrameNumbers('estresAttack', { start: 0, end: 6 }),
        	frameRate: 8,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'estres_die',
        	frames: this.anims.generateFrameNumbers('estresDie', { start: 0, end: 6 }),
        	frameRate: 5,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'estres_hurt',
        	frames: this.anims.generateFrameNumbers('estresHurt', { start: 0, end: 1 }),
        	frameRate: 6,
        	repeat: 0,
    	});

        /* === BIPOLARIDAD === */
        this.anims.create({
        	key: 'bipolaridad_idle',
        	frames: this.anims.generateFrameNumbers('bipolaridadIdle', { start: 0, end: 5 }),
        	frameRate: 8,
        	repeat: -1,
    	});
        this.anims.create({
        	key: 'bipolaridad_attack',
        	frames: this.anims.generateFrameNumbers('bipolaridadAttack', { start: 0, end: 14 }),
        	frameRate: 8,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'bipolaridad_die',
        	frames: this.anims.generateFrameNumbers('bipolaridadDie', { start: 0, end: 21 }),
        	frameRate: 5,
        	repeat: 0,
    	});
        this.anims.create({
        	key: 'bipolaridad_hurt',
        	frames: this.anims.generateFrameNumbers('bipolaridadHurt', { start: 0, end: 4 }),
        	frameRate: 6,
        	repeat: 0,
    	});
    }
}