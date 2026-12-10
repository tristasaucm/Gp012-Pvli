import Character from '../Character.js';
/**
 * Clase que representa un personaje Ira
 * @extends Character
 */

export default class IraInv extends Character
{
    /**
     * Constructor de Ira
     * @param {nombre} skills // Habilidades del personaje
     */
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index, turns)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index);
        this.skills = [
            { nombre: "Attack"},
            { nombre: "AreaAttack"}
        ]
        this.turns = turns;
        this.improvedAttack = false;
        scene.event.addListener("CoordinatedAttack", this.Attack());
    }
    Attack(target, enemiesQueue)
    {
        if (this.dmgIncrBuffOn) this.Attack *= this.dmgIncrBuff;
       
        if (this.improvedAttack)
        {
            scene.enemiesQueue.forEach(enemy =>
            {
                enemy.takeDamage(this.Attack);
            })
        }
        else
        {
            target.takeDamage(this.Attack);
        }

        this.turns--;
        if (this.turns == 0)
        {
            this.destroy();
        }
    }

    SetTurns(amount)
    {
        this.turns = amount;
    }
    SetImprovedAttack()
    {
        this.improvedAttack = true;
    }
    dmgIncrBuffOn(amount)
    {
        this.dmgIncrBuffOn = true;
        this.dmgIncrBuff = amount;
    }
}
