import { gameManager } from '../Managers/GameManager.js'
/**
 * Clase que representa un enemigo
 * @extends Phaser.GameObjects.Container
 */
export default class Player extends Phaser.GameObjects.Container {
/**
	 * Constructor de Player
	 * @param {Scene} scene Escena en la que aparecerá el player
	 * @param {number} x - coordenada X
	 * @param {number} y - coordenada Y
	 * @param {number} speed - velocidad de movimiento
	 * @param {string} imgPunt - nombre de la imagen que representa al punto al que viaja
	 * @param {number} pointx - punto al que se dirije el player en x
	 * @param {number} pointy - punto al que se dirije el player en y
	 * @param {number} prePosX - punto del frame anterior en x del player
	 * @param {number} prePosY - punto del frame anterior en y del player
	 * @param {number} margenError - margen de error de la llegada al punto del jugador
     * @param {Item[]} inventory - Inventario de objetos del jugador
	 */
	constructor(scene, x, y, speed,dt,imgPunt)
    {
		super(scene, x, y);
        
		this.scene.add.existing(this);//Añadimos el player a la escena

        
        this.emocionesDisponibles = gameManager.getEmotionsAvailable();
        this.emociones = [];
        this.idleAnims = [];
        this.walkAnims = [];
        let pos = 0;
        if (this.emocionesDisponibles[0]){ 
            this.emociones.push(scene.add.sprite(pos, 0, 'alegria').setDisplaySize(100,100));
            pos += 30;
            this.idleAnims.push('alegria_idle');
            this.walkAnims.push('alegria_walk');
        }
        if (this.emocionesDisponibles[1]){ 
            this.emociones.push(scene.add.sprite(pos, 0, 'tristeza').setDisplaySize(100,100));
            pos += 30;
            this.idleAnims.push('tristeza_idle');
            this.walkAnims.push('tristeza_walk');
        }
        if (this.emocionesDisponibles[2]){ 
            this.emociones.push(scene.add.sprite(pos, 0, 'miedo').setDisplaySize(100,100));
            pos += 30;
            this.idleAnims.push('miedo_idle');
            this.walkAnims.push('miedo_walk');
        }
        if (this.emocionesDisponibles[3]){ 
            this.emociones.push(scene.add.sprite(pos, 0, 'ira').setDisplaySize(100,100));
            pos += 30;
            this.idleAnims.push('ira_idle');
            this.walkAnims.push('ira_walk');
        }

        this.add(this.emociones);

        // Animaciones iniciales
        this.emociones.forEach((emocion, index) => {
            emocion.play(this.idleAnims[index]);
        });
        
        // Direcciones anteriores
        this.xDir = 0;
        this.yDir = 0;
        

        // Fisicas
        this.scene.physics.add.existing(this);
        this.body.setVelocity(0, 0);
        this.body.setSize(25*this.emociones.length, 20);
        this.body.setOffset(-5,25);

        // Velocidad
        this.speed = speed; 

        // Punto inicial del player
        this.pointx = this.x;
        this.pointy = this.y;

        // Establecemos el margen de error
        this.margenError = 2;

        // Añadimos la imagen del cursor y la hacemos invisible
        this.cursor =  this.scene.add.image(this.pointx,this.pointy,imgPunt).setVisible(false);
        
        // Detecion del click del raton
        this.scene.input.on("pointerdown",(event)=>{

            //debug.log("Velocity");
            if(event.leftButtonDown()){
                this.pointx = event.worldX;
                this.pointy =  event.worldY;
                this.cursor.x = this.pointx;
                this.cursor.y = this.pointy;
                this.cursor.setVisible(true);
            }  
        });
        
        // Inventario
        this.inventory = [];
       this.inventory= gameManager.getInventory();
    }
    Create()
    {

    }
    //En el preupdate se actualiza el motor de fisicas solo no hay que llamarlo en la escena
    preUpdate(time, delta)
    {
        if(!gameManager.isPause()){
            // Calculamos la direccion y distancia al punto
        let xdir = this.pointx -this.body.center.x;
        let ydir = this.pointy -this.body.center.y;

        let mag = Math.sqrt(ydir*ydir +xdir*xdir);
        
        // Comprobacion de llegada
        if (mag <= this.margenError ) 
        {
            // Detenemos movimiento
            this.body.setVelocity(0, 0);

            // Animaciones idle
            this.emociones.forEach((sprite, index) => {
                if (!this.emocionesDisponibles[index]) return;

                if (sprite.anims.currentAnim?.key !== this.idleAnims[index]) {
                    sprite.play(this.idleAnims[index]);
                }
            });

            // Ocultamos el cursor
            this.cursor.setVisible(false);
        }
        else
        {
            // Actualiza la direccion de movimiento
            this.xDir = xdir;
            this.yDir = ydir;
            let velocityX = (xdir/mag) * this.speed;
            let velocityY = (ydir/mag) * this.speed;
            const blocked = this.body.blocked;
            let mostSpeedX = (Math.abs(velocityY) < this.speed / 15) || (velocityY < 0 && blocked.up) || (velocityY > 0 && blocked.down);
            let mostSpeedY = (Math.abs(velocityX) < this.speed / 15) || (velocityX < 0 && blocked.left) || (velocityX > 0 && blocked.right);
            if (((velocityX < 0 && blocked.left) || (velocityX > 0 && blocked.right)) && mostSpeedX)
            {
                velocityX = 0;
                velocityY = 0;
                this.pointx = this.body.center.x;
                this.cursor.x = this.body.center.x;
                this.pointy = this.body.center.y;
                this.cursor.y = this.body.center.y;
            }
            else if (((velocityY < 0 && blocked.up) || (velocityY > 0 && blocked.down)) && mostSpeedY)
            {
                velocityX = 0;
                velocityY = 0;
                this.pointx = this.body.center.x;
                this.cursor.x = this.body.center.x;
                this.pointy = this.body.center.y;
                this.cursor.y = this.body.center.y;
            }
            
            this.body.setVelocity(velocityX, velocityY);
            // Animaciones walk
            this.emociones.forEach((sprite, index) => {
                if (!this.emocionesDisponibles[index]) return;

                if (sprite.anims.currentAnim?.key !== this.walkAnims[index]) {
                    sprite.play(this.walkAnims[index]);
                }
            });
        }
       
        
        // FlipX de todos los sprites
        this.emociones.forEach(sprite => {
            sprite.setFlipX(this.xDir < 0);
        });
        }
         else {
            this.body.Velocity = 0;
        }
        
    }
    actualizarEmociones()
    {
        // Eliminamos los sprites anteriores del Container
        this.emociones.forEach(emocion => {
            emocion.destroy();
        });

        this.emociones = [];
        this.idleAnims = [];
        this.walkAnims = [];

        this.emocionesDisponibles = gameManager.getEmotionsAvailable();

        let pos = 0;

        if (this.emocionesDisponibles[0]){
            this.emociones.push(this.scene.add.sprite(pos, 0, 'alegria').setDisplaySize(100,100));
            pos += 30;
            this.idleAnims.push('alegria_idle');
            this.walkAnims.push('alegria_walk');
        }
        if (this.emocionesDisponibles[1]){
            this.emociones.push(this.scene.add.sprite(pos, 0, 'tristeza').setDisplaySize(100,100));
            pos += 30;
            this.idleAnims.push('tristeza_idle');
            this.walkAnims.push('tristeza_walk');
        }
        if (this.emocionesDisponibles[2]){
            this.emociones.push(this.scene.add.sprite(pos, 0, 'miedo').setDisplaySize(100,100));
            pos += 30;
            this.idleAnims.push('miedo_idle');
            this.walkAnims.push('miedo_walk');
        }
        if (this.emocionesDisponibles[3]){
            this.emociones.push(this.scene.add.sprite(pos, 0, 'ira').setDisplaySize(100,100));
            pos += 30;
            this.idleAnims.push('ira_idle');
            this.walkAnims.push('ira_walk');
        }

        this.add(this.emociones);

        this.emociones.forEach((emocion, index) => {
            emocion.play(this.idleAnims[index]);
        });

        this.body.setSize(25 * this.emociones.length, 20);
    }
    addItem(item)
    {
       // this.inventory.push(item);
       return( gameManager.saveInventory(item));
    }
    getInventory(){
        return this.inventory;
    }
}