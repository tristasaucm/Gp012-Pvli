import Barra from '../Barra.js';
import GameManager from './GameManager.js';
import PanelManager from './PanelManager.js';
export default class BarraLocura extends Phaser.GameObjects.Sprite {
    constructor(scene){
        super(scene);
        this.scene.add.existing(this);
        //Creamos la barra 
         this.BarraLocura = new Barra(scene, 750,400,'fondoBarraLocura','barraLocura',270,2,0,-18);
         //Ponemos la cantidad de locura a 0
         this.Craiziness = GameManager.Instance.getCraiziness();
         this.baseCraizines = 1;
         this.BarraLocura.updateFillPercentage(this.Craiziness);
    }

    gainCrazinessPercentage (amount)
    {
        const actCraiziness = this.Craiziness;
        this.Craiziness +=this.baseCraizines * amount/100;
        //poner que cuando llegamos a un porcentaje tiramos un dado para ver si nos tenemos que atacar a nostros mismos 
        //y si llegamos al maximo perdemos
        if (this.Craiziness >= 1){
            PanelManager.Instance.addLosePanel();
        } //Cambiamos o sacamos un panel de derrota
        console.log(this.Craiziness)
       this.BarraLocura.updateFillPercentage(this.Craiziness);
       GameManager.Instance.setCraizines(this.Craiziness);
       
    }
    // Gana vida en relación a una cantidad fija
    loseCraizinessPercentage (amount)
    {
        const actCraiziness = this.Craiziness;
        this.Craiziness -=this.baseCraizines * amount/100;
        //if (this.Craiziness > this.baseCraizines) this.Craiziness = this.baseCraizines;
        this.BarraLocura.updateFillPercentage(this.Craiziness);
        GameManager.Instance.setCraizines(this.Craiziness);
    }
}