import State from '../../../State.js'

import Boss from './Boss.js'
/**
 * Clase que representa un enemigo jefe Psicosis
 * @extends Boss
 */
export default class Psicosis extends Boss
{
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 2);
    }

    attack(emotionsQueue)
    {
        enemy = emotionsQueue[this.RandomNumber(0, emotionsQueue.length - 1)];

        let psychoticEffect = new State('psychoticEffect', )
    }
}
