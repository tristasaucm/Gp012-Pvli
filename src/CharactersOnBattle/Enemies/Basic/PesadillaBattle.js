import Character from '../../Character.js';
import {combatManager} from '../../../Managers/CombatManager.js';
import State from './../../../State.js';
/**
 * Clase que representa un enemigo goblin
 * @extends Character
 */

export default class PesadillaBattle extends Character
{   
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 6);
        this.idleAnim = 'pesadilla_idle';
        this.hurtAnim = 'pesadilla_hurt';
        this.attackAnim = 'pesadilla_attack';
        this.dieAnim = 'pesadilla_die';

        this.play(this.idleAnim);
    }
    action(emotionsQueue, enemiesQueue)  // Método auxiliar para comprobar que la lógica de aVs funciona
	{
        this.once('animationcomplete', () =>
		{
            this.play(this.idleAnim);
            let sleepy = new State('Sleepy', 0, false, 2, 2, false);
            let emocionInd = this.RandomNumber(0, emotionsQueue.length - 1);
            emotionsQueue[emocionInd].takeDamage(this.Attack);
            emotionsQueue[emocionInd].addNegativeState(sleepy);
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
        this.play('pesadilla_hurt');
    }
    dieAnim()
    {
        this.play('pesadilla_die');
        this.on('animationcomplete-pesadilla_die', () => 
        {
            
        });
    }
}