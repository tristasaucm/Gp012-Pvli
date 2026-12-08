import Character from '../Character.js';
import IraInv from './IraInv.js';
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
            { nombre: "Ataque básico"}, 
            { nombre: "Habilidad"},
            { nombre: "Definitiva"}
        ]
        this.invocationAlive = false;
        this.invocationTurns = 0;
    }
    BasicAttack(scene)
    {
        scene.enemiesQueue.forEach(enemy => 
        {
            enemy.takeDamage(this.Attack);
        })
    }
    Skill(scene)
    {
        if (!this.invocationAlive)
        {
            let invocationTurns = 3;
            this.invocation = new IraInv(scene, 'iraInvocacion', this.baseHealth, this.baseAttack, 0, 0, invocationTurns);
            scene.invocationQueue.push(this.invocation);
            this.invocationAlive = true;
        }
    }
    Ultimate(scene)
    {
        if (this.invocationAlive)
        {
            this.invocation.SetImprovedAttack();
            let invocationTurns = 5;
            this.invocation.SetTurns(invocationTurns);
        }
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
}