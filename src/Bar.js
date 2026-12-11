/**
 * Clase que representa un enemigo
 * @extends Phaser.GameObjects.Sprite
 */
export default class Bar extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y, fondo, relleno, angle, scale, offsetRellenoX, offsetRellenoY)
    {
        super(scene, x, y);
        this.posX = x;
        this.posY = y;
        this.scene.add.existing(this);
        // Agregarlos a la escena
        this.fondoBarra = this.scene.add.image(x, y, fondo).setOrigin(0, 0).setAngle(angle).setScale(scale);
        this.rellenoBarra = this.scene.add.image(x + offsetRellenoX, y + offsetRellenoY, relleno).setOrigin(0, 0).setAngle(angle).setScale(scale);
        // Para que se queden fijos en la camara
        this.fondoBarra.setScrollFactor(0, 0);
        this.rellenoBarra.setScrollFactor(0, 0);

        // Porcentaje inicial
        this.porcentajeRelleno = 1;
    }
    create()
    {

    }
    //En el preupdate se actualiza el motor de fisicas solo no hay que llamarlo en la escena
    preUpdate()
    {

    }
    destroy() {
        this.fondoBarra.destroy();
        this.rellenoBarra.destroy();
    }
    updateFillPercentage(newPercentage)
    {
        this.scene.tweens.addCounter({
        from: this.porcentajeRelleno,
        to: newPercentage,
        duration: 600,
        ease: 'Power2',
        //Cuando se actualiza guardamos el nuevo porcentaje por el que va el tween
        onUpdate: (tween) => {
            const value = tween.getValue();
            this.porcentajeRelleno = value;
            
            // Actualizamos la barra
            this.rellenoBarra.setCrop(
                0, 
                0, 
                this.rellenoBarra.width * value, 
                this.rellenoBarra.height
            );
        }
    });
       
    }
}