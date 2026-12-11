import Character from '../Character.js';
import IraInv from './IraInv.js';
<<<<<<< HEAD
import {combatManager} from '../../Managers/CombatManager.js';
=======
import {hud} from '../../Hud.js';
>>>>>>> main
/**
 * Clase que representa un personaje Ira
 * @extends Character
 */

export default class Ira extends Character
{  
    /**
     * Constructor de Ira
     * @param {nombre} skills // Habilidades del personaje
     */
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 3);
        this.skills = [
            "Inflige daño en área a los enemigos.",
            "Crea una invocación que ataca de forma coordinada con los ataques de los aliados durante 3 turnos.",
            "Mejora la invocación: Los ataques se vuelven en área y prolonga la duración de la invocación a 5 turnos. "
        ]
        this.idleAnim = 'ira_idle';
        this.attackAnim = 'ira_attack';
        this.habilidadAnim = 'ira_habilidad';
        this.dieAnim = 'ira_die';

        this.invocationAlive = false;
        this.invocationTurns = 0;


        this.invocationDmgBuff = false;
        this.invocationDmgBuffIncr = 1.00;

        this.play(this.idleAnim);
    }
    BasicAttack(scene)
    {
        this.once('animationcomplete', () =>
        {
            this.play(this.idleAnim);
            scene.enemiesQueue.forEach(enemy =>
            {
                enemy.takeDamage(this.Attack);
                this.scene.sound.play('misil');	
            })
            combatManager.nextCharactersTurn();					
        });
        this.play(this.attackAnim);
    }
    Skill(scene)
    {
        /*
        if (!this.invocationAlive)
        {
            let invocationTurns = 3;
            this.invocation = new IraInv(scene, 'iraInvocacion', this.baseHealth, this.baseAttack, 0, 0, invocationTurns);
            if (this.invocationDmgBuff) this.invocation.dmgIncrBuffOn(this.invocationDmgBuffIncr);
            scene.invocationQueue.push(this.invocation);
            this.invocationAlive = true;

            hud.gainCrazinessPercentage(20);
        }*/
    }
    Ultimate(scene)
    {
        /*
        if (this.invocationAlive)
        {
            this.invocation.SetImprovedAttack();
            let invocationTurns = 5;
            this.invocation.SetTurns(invocationTurns);
            hud.gainCrazinessPercentage(30);
        }*/
    }
   
    preUpdate(time, delta)
    {
        // Actualizar la barra de vida de alegria para que este constantemente con la vida actual del personaje
        // this.interfaz.updateAlegriaHealthBar(this.getCurrentHealthPercentage());
        // Preupdate de la clase original
        super.preUpdate(time, delta);
    }
    isEnemy()
    {
        return false;
    }
    getSkills()
    {
        return this.skills;
    }
    doSomethingPlayer(enemy)  // Método auxiliar para comprobar que la lógica de aVs funciona
    {
        enemy.takeDamage(this.BasicAttack());
    }
    playIdle(){
        this.play('ira_idle');
    }

    invocationDmgBuffOn()
    {
        this.invocationDmgBuff = true;
        this.invocationDmgBuffIncr = 1.07;
    }

    speedIncrBuffOn()
    {
        this.speedBuff = false;
        this.speedBuffIncr = 1.03;
    }
}
