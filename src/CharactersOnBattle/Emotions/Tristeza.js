import Character from '../Character.js';
import State from '../../State.js';
import {combatManager} from '../../Managers/CombatManager.js';
import {hud} from '../../Hud.js';
/**
 * Clase que representa un personaje Tristeza
 * @extends Character
 */

export default class Tristeza extends Character
{   
    /**
	 * Constructor de Tristeza
	 */

    preload(scene) 
    {
        scene.load.image()
    }
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 1);
        this.skills = 
        [
            "Inflige daño a un enemigo, si el enemigo tiene “depresión” inflige daño en área.",
            "Aplica “depresión” a un enemigo durante 3 turnos. Este reduce el daño que inflige el enemigo y aumenta el daño que recibe. Si el enemigo ya tiene “depresión” le aumenta la duración hasta 3 turnos.",
            "Inflige daño a todos los enemigos aplicando “depresión” durante 2 turnos. (Sube la barra de “locura”) aplica depresión a los enemigos que no la tienen y hace el doble de daño a los que ya la tienen"
        ]

        this.depressionEffectBuff = this.depressionMaxTurnsBuff = this.depressionCurrentTurnsBuff = 0;

        this.idleAnim = 'tristeza_idle';
        this.attackAnim = 'tristeza_attack';
        this.habilidadAnim = 'tristeza_habilidad';
        this.dieAnim = 'tristeza_die';

        this.play(this.idleAnim);
    }
    BasicAttack(scene)
    {
        combatManager.chooseTarget(enemy => 
            {
                this.once('animationcomplete', () =>
                {
                    this.play(this.idleAnim);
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
                    this.scene.sound.play('escopeta');
                    combatManager.nextCharactersTurn();		
                });
                this.play(this.attackAnim);
                hud.loseCraizinessPercentage(10);
            },
            scene.enemiesQueue);
    }
    Skill(scene)
    {
        combatManager.chooseTarget(enemy => 
        {
            this.once('animationcomplete', () =>
            {
                this.play(this.idleAnim);

                let enemyDepression = enemy.findNegativeState('Depression');
                if (enemyDepression) enemyDepression.modifyDuration(2);
                else
                {
                    const depression = new State('Depression', 0.05 + this.depressionEffectBuff, false, 3 + this.depressionMaxTurnsBuff,
                    2 + this.depressionCurrentTurnsBuff, false);

                    enemy.addNegativeState(depression);
                }
                combatManager.nextCharactersTurn();		
                 hud.gainCrazinessPercentage(20);
            });
            this.play(this.habilidadAnim);
            
        }, scene.enemiesQueue);
    }
    Ultimate(scene)
    {
        const enemies = [...scene.enemiesQueue];

        this.once('animationcomplete', () =>
        {
            this.play(this.idleAnim);
             //hud.gainCrazinessPercentage(30);
            enemies.forEach(enemy =>
            {
                const dep = enemy.findNegativeState('Depression');
                if (dep)
                {
                    dep.modifyDuration(2);
                    enemy.takeDamage(this.Attack * 1.1);
                }
                else
                {
                    enemy.takeDamage(this.Attack);
                    enemy.addNegativeState(new State('Depression', 0.95 - this.depressionEffectBuff, false,
                                                    3 + this.depressionMaxTurnsBuff, 2, false));

                }
            });

        if (this.ultBuff)
        {
            if (this.ultBuffTurn === 0) enemies.forEach(e => e.takeDamage(this.Attack));
            this.ultBuffTurn = (this.ultBuffTurn + 1) % 3;
            
        }

        combatManager.nextCharactersTurn();
        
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