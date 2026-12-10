import Character from '../../Character.js';
/**
 * Clase que representa un enemigo jefe Bipolaridad
 * @extends Character
 */
export default class Boss extends Character
{  
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index, codedType)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, codedType);
        this.action = 0;
    }

    act()
    {
        if (this.action === 0) this.baseAttack();
        else if (this.action === 1) this.ability();
        else this.ultimate();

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
}
