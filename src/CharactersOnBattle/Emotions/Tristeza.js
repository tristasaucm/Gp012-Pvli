import State from '../../State.js'

import Character from '../Character.js';
/**
 * Clase que representa un personaje Tristeza
 * @extends Character
 */

export default class Tristeza extends Character
{   
    /**
	 * Constructor de Tristeza
     * @param {nombre} skills // Habilidades del personaje
	 */

    preload(scene) 
    {
        scene.load.image()
    }
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index);
        this.skills = [
            { nombre: "Ataque básico"}, 
            { nombre: "Habilidad"},
            { nombre: "Definitiva"}
        ]

        this.depressionEffectBuff = this.depressionMaxTurnsBuff = this.depressionCurrentTurnsBuff = 0;
    }
    BasicAttack(scene)
    {
        scene.chooseTarget(enemy => 
            {
                if (enemy.findNegativeState('Depression'))
                {
                    scene.enemiesQueue.forEach(enemy1 => {
                        enemy1.takeDamage(this.Attack);
                    })
                }   
                else
                {
                    enemy.takeDamage(this.Attack);
                }
            },
            scene.enemiesQueue);
    }
    Skill(scene)
    {
        scene.chooseTarget(enemy => 
            {
                let enemyDepression = enemy.findNegativeState('Depression');
                if (enemyDepression) enemyDepression.modifyDuration(2);
                else
                {
                    const depression = new State(enemy, 'Depression', 0.05 + this.depressionEffectBuff, false, 3 + this.depressionMaxTurnsBuff,
                                                    2 + this.depressionCurrentTurnsBuff, false);

                    enemy.addNegativeState(depression);
                }
            },   
            scene.enemiesQueue);
    }
    Ultimate(scene)
    {
        scene.enemiesQueue.forEach(enemy => {
            let enemyDepression = enemy.findNegativeState('Depression');
            if (enemyDepression)
            {
                enemyDepression.modifyDuration(2);
                enemy.takeDamage(this.Attack * 2);

                if (this.ultBuff)
                {
                    if (this.ultBuffTurn === 0)
                    {
                        scene.enemiesQueue.forEach(enemy1 => {
                        enemy1.takeDamage(this.Attack);
                        })
                    }
                    else this.ultBuffTurn = (this.ultBuffTurn + 1) % 3;
                }
            }
            else
            {
                const depression = new State(enemy, 'Depression', 0.05 + this.depressionEffectBuff, false, 3 + this.depressionMaxTurnsBuff,
                                                2, false);
                enemy.addNegativeState(this.depression);
            }
        })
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

    modifyDepressionEffectBuff()
    {
        this.depressionBuff += 0.05;
    }
    modifyDepressionMaxTurnsBuff()
    {
        this.depressionMaxTurnsBuff++;
    }
    modifyDepressionCurrentTurnsBuff()
    {
        this.depressionCurrentTurnsBuff++;
    }
    ultBuffOn()
    {
        this.ultBuff = true;
        this.ultBuffTurn = 0;
    }
}