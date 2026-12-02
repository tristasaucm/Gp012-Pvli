import Mod from '../Mod.js';

/**
 * Clase que crea los estados positivos y negativos para cada personaje
 * @extends Mod
 */
export default class State extends Mod{

    constructor(methodName, ID, isFlat, amount, stackable, duration = -1, character = null)
    {
        super(methodName, isFlat, amount, duration, character);
        this.ID = ID;
        this.stackable = stackable;
        if (this.stackable) this.stacks = 1;
        this.applied = false;
    }
    
    /* === GETTERS === */
    getID()
    {
        return this.ID;
    }
    getStacks()
    {
        if (this.stackable) return this.stacks;
    }
    isStackable()
    {
        return this.stackable; // Getter booleano (*)
    }
    setTurns(amount)
    {
        this.turns += amount;
    }
    isApplied()
    {
        return this.applied; // *
    }

    /* === SETTERS === */
    setStacks(i)
    {
        if (this.stackable) this.stacks += i;
    }
    setApplied(boolean)
    {
        this.applied = boolean;
    }

    onTurnEnd()
    {
        this.duration--;
        if (this.duration === 0)
        {
            if (this.isFlat) this.amount = -this.amount;
            else this.amount = 1/this.amount;

            this.triggerMod();
            this.destroy();
        }
    }

    triggerMod()
    {
        this.character[this.methodName](this.buff);
    }
}