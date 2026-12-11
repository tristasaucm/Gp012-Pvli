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
        this.action = 0;
    }
    action(emotionsQueue, enemiesQueue)
    {
        if (this.action === 0) this.baseAttack(emotionsQueue, enemiesQueue);
        else if (this.action === 1) this.ability(emotionsQueue, enemiesQueue);
        else if (this.action === 2) this.ultimate(emotionsQueue, enemiesQueue);
        else this.ultimateemotionsQueue, enemiesQueue();

        this.action = (this.action + 1) % 3;
    }

    baseAttack()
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
