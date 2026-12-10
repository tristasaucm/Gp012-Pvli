import Boss from './Boss.js';
/**
 * Clase que representa un enemigo jefe Bipolaridad
 * @extends Boss
 */
export default class Anorexia extends Boss
{
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index,4);
        this.ownDamage = 0.2;
         this.idleAnim = 'ansiedad_idle';
        this.hurtAnim = 'ansiedad_hurt';
        this.attackAnim = 'ansiedad_attack';
        this.dieAnim = 'ansiedad_die';
        this.healing = baseHealth * 10/100;
        this.act = 0;
    }
    action(emotionsQueue, enemiesQueue)
    {

        if (this.act === 0) this.baseAttack(emotionsQueue, enemiesQueue);
        else if (this.act === 1) this.ability(emotionsQueue, enemiesQueue);
        else if (this.act === 2) this.ultimate(emotionsQueue, enemiesQueue);
        else this.ultimateemotionsQueue, enemiesQueue();

        this.act = (this.act + 1) % 3;
    }
    baseAttack(emotionsQueue,enemiesQueue)
    {
        this.attack(emotionsQueue);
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
        //this.vomito = new State('Vomito', 'Attack', 50, 3);
        //Adelanta a todos los enemigos su turno
         let vomit = new State('vomit',1,false,2,1, true);
        scene.enemiesQueue.forEach(enemie => {
            enemie.setAV(0);
            enemie.addPositiveState(vomit);
        });
        combatManager.nextCharactersTurn();
    }
    attack(emotionsQueue)
    {
        //Hacemos daño al enemigo
        emotionsQueue[this.RandomNumber(0, emotionsQueue.length - 1)].
        takeDamage(this.Attack);
        //Nos hacemos daño a nosotros
        this.takeDamage(this.Attack* this.ownDamage);
    }
}