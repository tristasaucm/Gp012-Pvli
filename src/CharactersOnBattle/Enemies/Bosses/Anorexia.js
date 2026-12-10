import Boss from './Boss.js';
/**
 * Clase que representa un enemigo jefe Bipolaridad
 * @extends Boss
 */
export default class Anorexia extends Boss
{
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 2);
        this.ownDamage = 0.2;
        this.healing = baseHealth * 10/100;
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
        scene.enemiesQueue.forEach(enemie => {
            enemie.setAV(0);
           // enemie.addPositiveState(this.vomito);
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