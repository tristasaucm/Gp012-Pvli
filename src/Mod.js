import { gameManager } from './Managers/GameManager.js'

/**
 * Clase madre que define los modificadores aplicados a un personaje, equipo, o condición global del juego
 */
export default class Mod
{
    /**
     * @param {string} methodName - Nombre LITERAL del método al que se va a llamar
     * @param {boolean} flat - Bool que dice si el modificador numérico es de cantidad "plana" (si no, es proporcional)
     * @param {number} amount - Cambio literal que se va a aplicar
     * @param {number} duration - Número de "tiempos" que va a durar el modificador
     * @param {Character} character - Personaje que recibe el modificador
     */

    constructor({methodName, flat, amount, duration = -1}, character = null)
    {
        this.methodName = methodName;
        this.flat = flat;
        this.amount = amount;
        this.duration = duration;
        this.character = character;
    }

    /* === GETTERS === */
    getMethodName()
    {
        return this.methodName;
    }
    isFlat()
    {
        return this.flat;
    }
    getAmount()
    {
        return this.amount;
    }
    getDuration()
    {
        return this.duration;
    }
    getCharacter()
    {
        return this.character;
    }

    /* === CONTADORES === */
    onPhaseStart()
    {

    }
    onCombatStart()
    {

    }
    onTurnStart()
    {

    }
    onPhaseEnd()
    {

    }
    onCombatEnd()
    {
        if (this.duration !== -1) this.duration--;
        if (this.duration === 0)
        {
            if (this.flat) this.amount = -this.amount;
            else this.amount = 1/this.amount;
            this.triggerMod();
        }
    }
    onTurnEnd()
    {

    }

    triggerMod()
    {
        if (!gameManager.containsMod(this) && this.duration !== -1) gameManager.addMod(this);
        
        if (this.character === null) { gameManager[this.methodName](this.amount) }
        else { this.character[this.methodName](this.amount) }

        if (this.duration <= 0 && gameManager.containsMod(this)) gameManager.popMod(this);
    }
}
