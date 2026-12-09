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
     * @param {nombre} skills // Habilidades del personaje
     * 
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
        this.skills = [
            { nombre: "Ataque básico"}, 
            { nombre: "Habilidad"},
            { nombre: "Definitiva"}
        ]

        this.healing = baseHealth * 0.20;

        this.alternateHealBuff = false;
        this.allyHealingBuff = 1;
        this.selfHealingBuff = 1;

        this.doubleHealBuff = false;
    }
    // Inflige daño a un enemigo. (Baja la barra de “locura”)
    BasicAttack(scene)
    {
        combatManager.chooseTarget(enemy => 
            {
                enemy.takeDamage(this.Attack);
                combatManager.nextCharactersTurn();
                hud.gainCrazinessPercentage(20);
            },
            scene.enemiesQueue);
    }
    // Cura a un aliado y elimina los estados negativos que tenga. (Sube la barra de “locura”)
    Skill(scene)
    {
        if (!this.doubleHealBuff) combatManager.chooseTarget(ally => 
            {
                this.healAlly(ally);
            },
            scene.emotionsQueue);

        else scene.emotionssQueue.forEach(ally =>
            {
                this.healAlly(ally);
            },
            scene.emotionsQueue);
    }
    // Adelanta la acción de todos los aliados y les aplica “felicidad” aumentando el daño que hacen.  (Sube la barra de “locura”)
    Ultimate(scene)
    {
        this.felicidad = new State('Felicidad', 'Attack', 50, 3);
        scene.emotionsQueue.forEach(emotion => {
            emotion.setAV(0);
            emotion.addPositiveState(this.felicidad);
            combatManager.nextCharactersTurn();
        });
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