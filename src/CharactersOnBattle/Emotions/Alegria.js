import Character from '../Character.js';
import State from '../../State.js';
import {combatManager} from '../../Managers/CombatManager.js';
import {hud} from '../../Hud.js';
/**
 * Clase que representa un personaje Alegria
 * @extends Character
 */

export default class Alegria extends Character
{   
    /**
	 * Constructor de Alegría
     * === ESTADOS QUE APLICA EL PERSONAJE ===
     * @param {state} felicidad // Estado positivo que aumenta daño
	 */

    preload(scene) 
    {
        scene.load.image('alegria','assets/Characters/Alegria/Alegria.png')
    }
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index)
    {
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index, 0);
        this.skills = 
        [
            "Inflige daño a un enemigo.",
            "Cura a un aliado y elimina los estados negativos que tenga.",
            "Adelanta la acción de todos los aliados y les aplica “felicidad” aumentando el daño que hacen."
        ]
        this.idleAnim = 'alegria_idle';
        this.attackAnim = 'alegria_attack';
        this.habilidadAnim = 'alegria_habilidad';
        this.dieAnim = 'alegria_die';

        this.play(this.idleAnim);

        this.healing = baseHealth * 0.20;

        this.alternateHealBuff = false;
        this.allyHealingBuff = 1;
        this.selfHealingBuff = 1;

        this.doubleHealBuff = false;

        this.healDmgBuff = false;

        this.aOEDmg = false;
    }
    // Inflige daño a un enemigo. (Baja la barra de “locura”)
    BasicAttack(scene)
    {
        if (!this.aOEDmg) combatManager.chooseTarget(enemy => 
            {
                this.once('animationcomplete', () =>
                {
                    this.play(this.idleAnim);
                    enemy.takeDamage(this.Attack);
                    this.scene.sound.play('pistola');
                    combatManager.nextCharactersTurn();
                    hud.gainCrazinessPercentage(10);			
                });
                this.play(this.attackAnim);
            },
            scene.enemiesQueue);
        
        else
        {
            scene.enemiesQueue.forEach(enemy =>
            {
                enemy.takeDamage(this.Attack);
            },
            scene.emotionsQueue);

            combatManager.nextCharactersTurn();
            hud.gainCrazinessPercentage(20);
        }
    }
    // Cura a un aliado y elimina los estados negativos que tenga. (Sube la barra de “locura”)
    Skill(scene)
    {
        if (!this.doubleHealBuff) combatManager.chooseTarget(ally => 
            {
                this.healAlly(ally);
                this.once('animationcomplete', () =>
                {
                    this.play(this.idleAnim);
                });
                this.play(this.habilidadAnim);
            },
            scene.emotionsQueue);

        else scene.emotionsQueue.forEach(ally =>
            {
                this.healAlly(ally);
            },
            scene.emotionsQueue);

        if (this.healDmgBuff) scene.enemiesQueue[this.RandomNumber(0, enemiesQueue.length - 1)].takeDamage(this.healing / 2);
    }
    // Adelanta la acción de todos los aliados y les aplica “felicidad” aumentando el daño que hacen.  (Sube la barra de “locura”)
    Ultimate(scene)
    {
        this.felicidad = new State('Felicidad', 'Attack', 50, 3);
        scene.emotionsQueue.forEach(emotion => {
            emotion.setAV(0);
            emotion.addPositiveState(this.felicidad);
        });

        if (!this.ultBuff || !this.ultBuffTurn === 0) combatManager.nextCharactersTurn();
        else if (this.ultBuff) this.ultBuffTurn = (this.ultBuffTurn + 1) % 3;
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

    healAlterningBuffOn()
    {
        this.alternateHealBuff = true;
        this.alternateHeal = 0;
        this.allyHealingBuff = 1.15;
        this.selfHealingBuff = 1.1;
    }
    doubleHealBuffOn()
    {
        this.doubleHealBuff = true;
    }
    healDmgBuffOn()
    {
        this.healDmgBuff = true;
    }
    aOEDmgBuffOn()
    {
        this.aOEDmg = true;
        this.skills[0] = "Inflige daño a todos los enemigos."
    }
    ultBuffOn()
    {
        this.ultBuff = true;
        this.ultBuffTurn = 0;
    }

    healAlly(ally)
    {
        if (ally !== this && this.alternateHeal === 0) ally.gainHealthFlat(this.healing * this.allyHealingBuff);
        else if (this.alternateHeal === 1) ally.gainHealthFlat(this.healing * this.selfHealingBuff);
        else ally.gainHealthFlat(this.healing);

        if (this.alternateHealBuff) this.alternateHeal = -(this.alternateHeal - 1);

        ally.removeAllNegativeState();
        combatManager.nextCharactersTurn();
        hud.loseCraizinessPercentage(20);
    }
}