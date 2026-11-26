/**
 * Clase madre que define los modificadores aplicados a un personaje, equipo, o condición global del juego
 */
export default class Mod
{
    /**
     * @param {string} methodName - Nombre LITERAL del método al que se va a llamar
     * @param {boolean} isFlat - Bool que dice si el modificador numérico es de cantidad "plana" (si no, es proporcional)
     * @param {number} amount - Cambio literal que se va a aplicar
     * @param {number} duration - Número de "tiempos" que va a durar el modificador
     * @param {Character} character - Personaje que recibe el modificador
     */

    constructor(methodName, isFlat, amount, duration = -1, character = null)
    {
        this.methodName = methodName;
        this.isFlat = isFlat;
        this.amount = amount;
        this.duration = duration;
        this.character = character;
    }

    init()
    {
        this.triggerMod();
    }

    /* === GETTERS === */
    getMethodName()
    {
        return this.methodName;
    }
    getStat()
    {
        return this.stat;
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
        
    }
    onTurnEnd()
    {

    }

    triggerMod()
    {
        if (this.character == null) { GameManager[this.methodName](this.amount) }
        else { this.character[this.methodName](this.amount) }
    }
}
