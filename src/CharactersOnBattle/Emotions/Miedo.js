import Character from '../Character.js';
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
        super(scene, imgKey, baseHealth, baseAttack, baseSpeed, index);
        this.skills = [
            { nombre: "Ataque básico"}, 
            { nombre: "Habilidad"},
            { nombre: "Definitiva"}
        ]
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
        else if (this.valentiaMissBuff && cargasValentiaIni === 1) this.attackBuff = 1.5;
        else this.attackBuff = 1;
    }
    Skill(scene)
    {
        if (this.cargaValentia < 2) this.cargaValentia++;
    }
    Ultimate(scene)
    {
        if (this.cargaValentia == 2)
        {
            scene.enemiesQueue.forEach(enemy => {
                enemy.takeDamage(this.Attack);
                enemy.addNegativeState();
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