import { combatManager } from '../../../Managers/CombatManager.js';
import Boss from './Boss.js';
/**
 * Clase que representa un enemigo jefe Bipolaridad
 * @extends Boss
 */
export default class Bipolaridad extends Boss
{
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 10);

        this.precissionMode = false;
        this.precission = 0.30;
        this.maxPersonalityStacks = 3;
        this.personalityStacks = 0;
    }

    action(emotionsQueue, enemiesQueue)
    {

        if (this.act === 0) this.baseAttackFunc(emotionsQueue, enemiesQueue);
        else if (this.act === 1) this.ability(emotionsQueue, enemiesQueue);
        else if (this.act === 2) this.ultimate(emotionsQueue, enemiesQueue);
        else this.ultimateemotionsQueue, enemiesQueue();

        this.act = (this.act + 1) % 3;

        combatManager.nextCharactersTurn();
    }
    baseAttackFunc(emotionsQueue)
    {
        let attProb = Math.random();
        if (attProb < this.precission)
        {
            this.attack(emotionsQueue, 1);
            if (this.precissionMode) this.decrementPrecissionModeTurns();
        }
    }
    ability()
    {
        if (this.personalityStacks < this.maxPersonalityStacks) this.personalityStacks++;
        if (this.precissionMode) this.decrementPrecissionModeTurns();
    }
    ultimate(emotionsQueue)
    {
        if (this.personalityStacks === 2) this.precissionModeOn();
        else
        {
            this.personalityStacks += 2;
            if (this.personalityStacks > this.maxPersonalityStacks) this.personalityStacks = this.maxPersonalityStacks;

            this.attack(emotionsQueue, 0.5);
        }
    }

    attack(emotionsQueue, multiplier)
    {
        let precissionModeOffDmgBuff = 1;
        if (!this.preccisionMode) precissionModeOffDmgBuff = 1.5;

        const stacksBuff = 1 + (0.25 * this.personalityStacks);

        let rnd = Phaser.Math.Between(0, emotionsQueue.length - 1);
        emotionsQueue[rnd].takeDamage(this.Attack * precissionModeOffDmgBuff * stacksBuff * multiplier);

        if (this.personalityStacks !== 0) this.personalityStacks--;
    }

    precissionModeOn()
    {
        this.precissionMode = true;
        if (this.precission === 0.30) this.precission = 0.70;
        else this.precission = 0.30;

        this.precissionModeLastingTurns = 2;
    }
    decrementPrecissionModeTurns()
    {
        this.precissionModeLastingTurns--;
        if (this.precissionModeLastingTurns === 0) this.precissionMode = false;
    }
}
