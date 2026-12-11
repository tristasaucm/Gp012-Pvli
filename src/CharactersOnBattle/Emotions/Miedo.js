import Character from '../Character.js';
import State from '../../State.js';
import {combatManager} from '../../Managers/CombatManager.js';
import {hud} from '../../Hud.js';
/**
 * Clase que representa un personaje Miedo
 * @extends Character
 */

export default class Miedo extends Character
{   
    /**
	 * Constructor de Miedo
     * @param {nombre} skills // Habilidades del personaje
	 */

    preload(scene) 
    {
        scene.load.image()
    }
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 2);
        this.skills = 
        [
            "Tiene un 50% de probabilidades de fallar el ataque y un 50% de probabilidades de ejecutar un ataque en área. Si el personaje tiene cargas de “valentía” se gasta 1 carga cada vez.", 
            "Gasta un turno para ganar 1 carga de “valentía” hasta un máximo de 2 cargas. Cada carga de “valentía” baja las probabilidades de fallar el ataque básico un 25% y aumenta el daño infligido de esta.",
            "Si tiene 2 cargas de “valentía” ejecuta un ataque en área que aplica aturdimiento durante 2 turnos a los enemigos. En caso contrario sus cargas de “valentía” aumentan hasta 2 y ejecuta un ataque básico con 100% de probabilidades de acertar."
        ]
        this.idleAnim = 'miedo_idle';
        this.attackAnim = 'miedo_attack';
        this.habilidadAnim = 'miedo_habilidad';
        this.dieAnim = 'miedo_die';

        this.play(this.idleAnim);

        this.cargaValentia = 0;
        this.cargaValentiaProbMult = 0.25;

        this.valentiaDmgBuff = false;
        this.valentiaDmgMult = 1.1;

        this.valentiaMissBuff = false;
        this.attackBuff = 1;

        this.ultBuff = false;
    }
    BasicAttack(scene)
    {
        let cargasValentiaIni = this.cargaValentia;
        
        const probGolpe = 0.5 + this.cargaValentia * this.cargaValentiaProbMult;
        if (this.cargaValentia > 0) this.cargaValentia--;

        this.once('animationcomplete', () =>
        {
            this.play(this.idleAnim);
        
            const random = Math.random();
            if (random < probGolpe)
            {
                if (this.valentiaDmgBuff && random > 0.5)
                {
                    scene.enemiesQueue.forEach(enemy => {
                        enemy.takeDamage(this.Attack * this.valentiaDmgMult * this.attackBuff);
                    })
                }
                else
                {
                    scene.enemiesQueue.forEach(enemy => {
                        enemy.takeDamage(this.Attack * this.attackBuff);
                    })
                }
            }
            else if (this.valentiaMissBuff && cargasValentiaIni === 1)
            {
                this.attackBuff = 1.5;
                this.showMiss();
            }
            else 
            {
                this.attackBuff = 1;
                this.showMiss();
            }
            hud.loseCraizinessPercentage(10);	
            combatManager.nextCharactersTurn();		
        this.scene.sound.play('granada');		
        });
        this.play(this.attackAnim);
    }
    Skill(scene)
    {
        if (this.cargaValentia < 2) this.cargaValentia++;
        combatManager.nextCharactersTurn();		
        hud.gainCrazinessPercentage(20);
    }
    Ultimate(scene)
    {
        this.once('animationcomplete', () =>
        {
            this.play(this.idleAnim);
        if (this.cargaValentia == 2)
        {
            scene.enemiesQueue.forEach(enemy => {
                enemy.takeDamage(this.Attack);
               // enemy.addNegativeState();
            })
        }
        else if (this.ultBuff && this.ultBuffTurn === 0)
        {
            this.cargaValentia += 3;
            this.BasicAttack(scene);
            this.cargaValentia++;

            this.ultBuffTurn = (this.ultBuffTurn + 1) % 3;
        }
        else
        {
            this.cargaValentia = 3;
            this.BasicAttack(scene);
        }
        combatManager.nextCharactersTurn();		
        hud.gainCrazinessPercentage(30);
        });
        this.play(this.attackAnim);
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


    modifyCargaValentiaProbMult()
    {
        this.cargaValentiaProbMult += 0.08;
    }
    valentiaDmgBuffOn()
    {
        this.valentiaDmgBuff = true;
    }
    valentiaMissBuffOn()
    {
        this.valentiaMissBuff = true;
    }
    ultBuffOn()
    {
        this.ultBuff = true;
        this.ultBuffTurn = 0;
    }

}