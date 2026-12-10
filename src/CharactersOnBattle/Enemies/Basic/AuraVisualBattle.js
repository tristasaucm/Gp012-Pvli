import Character from '../../Character.js';
import {combatManager} from '../../../Managers/CombatManager.js';
/**
 * Clase que representa un enemigo goblin
 * @extends Character
 */

export default class AuraVisualBattle extends Character
{   
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 7);
        this.idleAnim = 'auravisual_idle';
        this.hurtAnim = 'auravisual_hurt';
        this.attackAnim = 'auravisual_attack';
        this.dieAnim = 'auravisual_die';

        this.play(this.idleAnim);
    }
    action(emotionsQueue, enemiesQueue) // Acción del enemigo
	{
        let probGolpe = 6;
        let random = this.RandomNumber(1, 6);

        this.once('animationcomplete', () =>
		{
            this.play(this.idleAnim);
            
            if (random < probGolpe)
            {
                emotionsQueue.forEach(emotion => {
                    emotion.takeDamage(this.Attack);
                })
            }
            else this.showMiss();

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
        this.play('auravisual_hurt');
    }
    dieAnim()
    {
        this.play('auravisual_die');
        this.on('animationcomplete-ansiedad_die', () => 
        {
            
        });
    }
}