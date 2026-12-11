import Character from './../../Character.js';
/**
 * Clase que representa un enemigo jefe Bipolaridad
 * @extends Character
 */
export default class Anorexia extends Character
{
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 4);

        this.idleAnim = 'ansiedad_idle';
        this.hurtAnim = 'ansiedad_hurt';
        this.attackAnim = 'ansiedad_attack';
        this.dieAnim = 'ansiedad_die';

        this.ownDamage = 0.2;
        this.healing = baseHealth * (5/100);
        this.act = 0;
    }
    action(emotionsQueue, enemiesQueue)
    {
        if (this.act === 0) this.baseAttack(emotionsQueue, enemiesQueue);
        else if (this.act === 1) this.ability(emotionsQueue, enemiesQueue);
        else if (this.act === 2) this.ultimate(emotionsQueue, enemiesQueue);

        this.act = (this.act + 1) % 3;

        combatManager.nextCharactersTurn();
    }
    baseAttack(emotionsQueue,enemiesQueue)
    {
        //Hacemos daño al enemigo
        emotionsQueue[this.RandomNumber(0, emotionsQueue.length - 1)].
        takeDamage(this.Attack);
        //Nos hacemos daño a nosotros
        this.takeDamage(this.Attack * this.ownDamage);
    }
    ability(emotionsQueue,enemiesQueue)
    {
        //Se cura o cura a un aliado
        let healed = false;
        let i = 0;

        while (i < enemiesQueue.length && !healed)
        {
            if (!enemiesQueue[i].getIsFullHealth())
            {
                enemiesQueue[i].gainHealthFlat(this.healing)
                healed = true;
            }
            else i++;
        }
    }
    ultimate(emotionsQueue,enemiesQueue)
    {
        //Aplica el efecto de vomito a los aliados que les proteje de los efectos 
        //Adelanta a todos los enemigos su turno
        let vomit = new State('Vomit', 1, false, 2, 1, true);
        scene.enemiesQueue.forEach(enemie => {
            enemie.setAV(0);
            enemie.addPositiveState(vomit);
        });
        combatManager.nextCharactersTurn();
    }

    isEnemy()
    {
        return true;
    }
}