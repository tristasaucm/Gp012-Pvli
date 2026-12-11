import Character from '../../Character.js';
import {combatManager} from '../../../Managers/CombatManager.js';
/**
 * Clase que representa un enemigo goblin
 * @extends Character
 */

export default class EstresBattle extends Character{
     constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 5);
        this.idleAnim = 'ansiedad_idle';
        this.hurtAnim = 'ansiedad_hurt';
        this.attackAnim = 'ansiedad_attack';
        this.dieAnim = 'ansiedad_die';

        this.play(this.idleAnim);
    }
    action(emotionsQueue, enemiesQueue)  // Método auxiliar para comprobar que la lógica de aVs funciona
	{
        let probGolpe = 8;
        let random = this.RandomNumber(1, 10);
        this.once('animationcomplete', () =>
		{
            this.play(this.idleAnim);
            if(random< probGolpe)
            {
                emotionsQueue[this.RandomNumber(0, emotionsQueue.length - 1)].takeDamage(this.Attack);
                combatManager.nextCharactersTurn();
            }else this.showMiss();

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