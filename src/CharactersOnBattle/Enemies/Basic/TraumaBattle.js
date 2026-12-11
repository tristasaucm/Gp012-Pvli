import Character from '../../Character.js';
import {combatManager} from '../../../Managers/CombatManager.js';
import State from './../../../State.js';
/**
 * Clase que representa un enemigo goblin
 * @extends Character
 */

export default class TraumaBattle extends Character
{   
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 5);
        this.idleAnim = 'trauma_idle';
        this.hurtAnim = 'trauma_hurt';
        this.attackAnim = 'trauma_attack';
        this.dieAnim = 'trauma_die';

        this.play(this.idleAnim);
    }
    action(emotionsQueue, enemiesQueue)  // Método auxiliar para comprobar que la lógica de aVs funciona
	{
        this.once('animationcomplete', () =>
		{
            this.play(this.idleAnim);
            let poison = new State('Poison', 10, false, 3, 3, false);
            emotionsQueue[this.RandomNumber(0, emotionsQueue.length - 1)].addNegativeState(poison).takeDamage(this.Attack);;
            combatManager.nextCharactersTurn();
		});
		this.play(this.attackAnim);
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