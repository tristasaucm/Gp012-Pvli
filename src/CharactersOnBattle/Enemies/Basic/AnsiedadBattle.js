import Character from '../../Character.js';
import {combatManager} from '../../../Managers/CombatManager.js';
/**
 * Clase que representa un enemigo goblin
 * @extends Character
 */

export default class AnsiedadBattle extends Character
{   
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 4);
        this.idleAnim = 'ansiedad_idle';
        this.hurtAnim = 'ansiedad_hurt';
        this.attackAnim = 'ansiedad_attack';
        this.dieAnim = 'ansiedad_die';

        this.healing = baseHealth * 10/100;

        this.play(this.idleAnim);
    }
    action(emotionsQueue, enemiesQueue) // Acción del enemigo
	{
        let healed = false;
        let i = 0;

        this.once('animationcomplete', () =>
		{
            this.play(this.idleAnim);
			this.idleAnim;
            while (i < enemiesQueue.length && !healed)
            {
                if (!enemiesQueue[i].getIsFullHealth())
                {
                    enemiesQueue[i].gainHealthFlat(this.healing)
                    healed = true;
                }
                else i++;
            }
            combatManager.nextCharactersTurn();
		});
		this.play(this.attackAnim);
	}
    RandomNumber(min, max)
    {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }
    preUpdate(time, delta)
    {
        super.preUpdate(time, delta);
    }
    isEnemy()
    {
        return true;
    }
    getHurtAnim()
    {
        this.play('ansiedad_hurt');
    }
    dieAnim()
    {
        this.play('ansiedad_die');
        this.on('animationcomplete-ansiedad_die', () => 
        {
            
        });
    }
}