import Character from '../../Character.js';
/**
 * Clase que representa un enemigo goblin
 * @extends Character
 */

export default class TraumaBattle extends Character
{   
    /**
	 * Constructor de Alegría
     * @param {nombre} skills // Habilidades del personaje
	 */
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 5);
        this.idleAnim = 'trauma_idle';
        this.hurtAnim = 'trauma_hurt';
        this.attackAnim = 'trauma_attack';
        this.dieAnim = 'trauma_die';
    }
    BasicAttack()
    {
        return this.Attack;
    }
    preUpdate(time, delta)
    {
        // Preupdate de la clase original
        super.preUpdate(time, delta);
    }
    isEnemy()
    {
        return true;
    }
    RandomNumber(min, max)
    {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }
    doSomethingAI(emotionsQueue)  // Método auxiliar para comprobar que la lógica de aVs funciona
	{
        emotionsQueue[this.RandomNumber(0, emotionsQueue.length - 1)].takeDamage(this.BasicAttack());
	}
    getHurtAnim()
    {
        this.play('trauma_hurt');
    }
    dieAnim()
    {
        this.play('trauma_die');
        this.on('animationcomplete-trauma_die', () => 
        {
            
        });
    }
}