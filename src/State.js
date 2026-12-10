/**
 * Clase que crea los estados positivos y negativos para cada personaje
 */
export default class State{
    
    constructor(ID, amount, stackable, maxDuration, duration, onTurnEnd)
    {  
        this.ID = ID;
        this.amount = amount;
        this.stackable = stackable;
        this.maxDuration = maxDuration;
        this.duration = duration;
        this.onTurnEnd = onTurnEnd;
        this.applied = false;
    }
   
    /* === GETTERS === */
    getID()
    {
        return this.ID;
    }
    getAmount()
    {
        return this.amount;
    }
    isStackable()
    {
        return this.stackable;
    }
    getMaxDuration()
    {
        return this.maxDuration;
    }
    isOnTurnEnd()
    {
        return this.onTurnEnd;
    }
    getDuration()
    {
        return this.duration;
    }
    isApplied()
    {
        return this.applied;
    }


    /* === SETTERS === */
    modifyDuration(i)
    {
        if ((this.duration + i) < this.maxDuration) this.duration += i;
    }
    setApplied(boolean)
    {
        this.applied = boolean;
    }
}
