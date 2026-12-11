import Character from '../../Character.js';
/**
 * Clase que representa un enemigo jefe
 * @extends Character
 */
export default class Boss extends Character
{  
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index, codedType)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, codedType);
        this.act = 0;
    }
    action(emotionsQueue, enemiesQueue)
    {
        if (this.act === 0) this.baseAttack(emotionsQueue, enemiesQueue);
        else if (this.act === 1) this.ability(emotionsQueue, enemiesQueue);
        else if (this.act === 2) this.ultimate(emotionsQueue, enemiesQueue);
        else this.ultimateemotionsQueue, enemiesQueue();

        this.act = (this.act + 1) % 3;
    }

    baseAttackFunc()
    {


    }
    ability()
    {


    }
    ultimate()
    {


    }
    isEnemy()
    {
        return true;
    }
}
