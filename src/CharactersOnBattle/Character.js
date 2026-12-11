import Mod from '../Mod.js'
import State from '../State.js'
/**
 * Clase que representa un personaje
 * @extends Phaser.GameObjects.Sprite
 */

export default class Character extends Phaser.GameObjects.Sprite
{   
    /**
       === ESCENA ===
     * @param {Scene} scene - Escena en la que aparecerá el player
     * @param {string} imgKey - nombre de la imagen que representa al player
     * === STATS BASE===
     * @param {number} baseHealth - Vida base
     * @param {number} baseAttack - Ataque base
     * @param {number} baseSpeed - Velocidad base
     * @param {number} baseactionValue - Valor de acción base
     * === STATS ===
     * @param {number} Health - Vida actual
     * @param {number} Attack - Ataque actual
     * @param {number} Speed - Velocidad actual
     * @param {number} actionValue - Valor de acción actual
     * === CONDICIONES EXTRA ===
     * @param {number} positiveQueue - Array de estados positivos/buffs
     * @param {number} negativeQueue - Array de estados negativos/debuffs
     * @param {number} actionsThisBattle - Nº de veces que ha actuado en el combate actual
     * @param {number} startQueueIndex - Indice inicial en el array de personajes (para saber cual es su barra de vida)
     * @param {number} codedType - Tipo de enemigo codificado: 
     *                             0-alegria, 1-tristeza, 2-miedo, 3-ira, 4-ansiedad, 5-trauma, 6-pesadilla,                          
     *                             7-auravisual, 8-estres, 9-anorexia(Boss1), 10-bipolaridad, 11-psicosis
	 */
    constructor (scene, imgKey, baseHealth, baseAttack, baseSpeed, index, CodedType)
    {
        /* === ESCENA === */
        super(scene, 0, 0, imgKey);
        this.scene.add.existing(this);
        this.setDisplaySize(100,100);
        this.setScale(4);

        /* === STATS BASE === */
        this.baseHealth = baseHealth;
        this.baseAttack = baseAttack;
        this.baseSpeed = baseSpeed;
        this.baseactionValue = 10000 / this.baseSpeed;
        this.baseDamage = 1.00;
        this.baseDamageReceived = 1.00;

        /* === STATS === */
        this.Health = this.baseHealth;
        this.Attack = this.baseAttack;
        this.Speed = this.baseSpeed;
        this.actionValue = 10000 / this.Speed;
        this.damage = 1.00;
        this.damageReceived = 1.00;
        this.slept = false;
        this.protected = false;

        /* === ESTADOS === */
        this.positiveQueue = [];
        this.negativeQueue = [];

        /* === CONDICIONES EXTRA === */
        this.actionsThisBattle = 0;

        /* === Indice de personaje === */
        this.startQueueIndex = index;

        /* === Tipo de personaje codificado === */
        this.codedType = CodedType;
    }

preUpdate(time, delta) 
{
    super.preUpdate(time, delta);
}

    /* === RECIBIR DAÑO === */

    // Pierde vida en relación a un porcentaje
    takeDamagePercentage (damage)
    {
        if (!this.protected)
        {
            this.Health -= this.Health * damage/100;

            if (this.Health < 0) this.Health = 0;
        }
    }
    // Pierde vida en relación a una cantidad fija
    takeDamage (damage)
    {
        if (!this.protected)
        {
            this.scene.tweens.add
            ({
                targets: this.Health,
                Value:this.Health -=damage ,
                alpha: 255,
                duration: 300,
            });
            //this.Health -= damage;
            this.showDamage(damage);

            if (this.Health < 0) this.Health = 0;
        }
    }
    // El personaje se pone de un color por un instante al recibir daño
    flashColor(colorV) 
    {
        this.setTint(colorV);
        this.scene.time.delayedCall(150, () => {this.clearTint();});
    }
    // Enseña el daño recibido
    showDamage(damage) 
    {
        this.flashColor(0xff3333);   

        let damageText = this.scene.add.text
        (
            this.x,
            this.y - 50,
            `-${damage}`,
            {
                fontSize: '24px',
                color: '#ff3333',
                stroke: '#000000',
                strokeThickness: 4
            }
        );

        damageText.setOrigin(0.5);

        this.scene.tweens.add
        ({
            targets: damageText,
            y: damageText.y - 60,
            alpha: 0,
            duration: 800,
        });

        onComplete: () => {damageText.destroy();}
    };
    showMiss() 
    {
        let damageText = this.scene.add.text
        (
            this.x,
            this.y - 50,
            `Fallo`,
            {
                fontSize: '24px',
                color: '#9b9b9b',
                stroke: '#000000',
                strokeThickness: 4
            }
        );

        damageText.setOrigin(0.5);

        this.scene.tweens.add
        ({
            targets: damageText,
            y: damageText.y - 60,
            alpha: 0,
            duration: 800,
        });

        onComplete: () => {damageText.destroy();}
    };

    /* === AUMENTO DE VIDA === */

    // Gana vida en relación a un porcentaje
    gainHealthPercentage (amount)
    {
        const actHealth = this.Health;
        this.Health +=this.baseHealth * amount/100;
        if (this.Health > this.baseHealth) this.Health = this.baseHealth;
        this.showHeal(this.Health - actHealth);
    }
    // Gana vida en relación a una cantidad fija
    gainHealthFlat (amount)
    {
        const actHealth = this.Health;
        this.Health += amount;
        if (this.Health > this.baseHealth) this.Health = this.baseHealth;
        this.showHeal(this.Health - actHealth);
    }
    // Enseña la curación recibida
    showHeal(heal) 
    {
        this.flashColor(0x00ff00);   

        let healText = this.scene.add.text
        (
            this.x,
            this.y - 50,
            `+${heal}`,
            {
                fontSize: '24px',
                color: '#3aff33',
                stroke: '#000000',
                strokeThickness: 4
            }
        );

        healText.setOrigin(0.5);

        this.scene.tweens.add
        ({
            targets: healText,
            y: healText.y - 60,
            alpha: 0,
            duration: 800,
        });

        onComplete: () => {healText.destroy();}
    };

    /* === ESTADOS NEGATIVOS/POSITIVOS === */

    addNegativeState(state) // Añadir un estado negativo
    {
        let i = 0;
        while (i < this.negativeQueue.length && this.negativeQueue[i].id != state.id)
        {
            i++;
        }
        if (i == this.negativeQueue.length)
        {
            //this.applyOnlyState(state);
            this.negativeQueue.push(state);
        }
    }
    removeNegativeState(state) // Eliminar un estado negativo específico
    {
        let i = 0;
        while (i < this.negativeQueue.length && this.negativeQueue[i].id != state.id)
        {
            i++;
        }
        if (i != this.negativeQueue.length)
        {
            this.negativeQueue.splice(i, 1);
            //this.unpplyOnlyState(state);
        }
    }
    removeAllNegativeState() // Eliminar todo los estados negativos
    {
        this.negativeQueue.splice(0, this.negativeQueue.length);
    }
    addPositiveState(state) // Añadir un estado positivo
    {
        let i = 0;
        while (i < this.positiveQueue.length && this.positiveQueue[i].id != state.id)
        {
            i++;
        }
        if (i == this.positiveQueue.length)
        {
            this.applyOnlyState(state);
            this.positiveQueue.push(state);
        }
    }
    removePositiveState(state) // Eliminar un estado positivo
    {
        let i = 0;
        while (i < this.positiveQueue.length && this.positiveQueue[i].id != state.id)
        {
            i++;
        }
        if (i != this.positiveQueue.length)
        {
            this.positiveQueue.splice(i, 1);
            this.unpplyOnlyState(state);
        }
    }
    removeAllPositiveState() // Eliminar todos los estados positivos
    {
        this.positiveQueue.splice(0, this.negativeQueue.length);
    }
    removeAllStates() // Eliminar todos los estados
    {
        this.removeAllNegativeState();
        this.removeAllPositiveState();
    }
    findNegativeState(id)
    {
        const found = false;
        let i = 0;

        while (i < this.negativeQueue.length && !found)
        {
            if (this.negativeQueue[i].id == id) found = true;
            else i++;
        }

        return found;
    }
    findPositiveState(id)
    {
        const found = false;
        let i = 0;

        while (i < this.positiveQueue.length && !found)
        {
            if (this.positiveQueue[i].id == id) found = true;
            else i++;
        }

        return found;
    }
    subtractStatesTurns()
    {
        if (this.statesEmpty()) return;
        
        this.positiveQueue.forEach(positiveState => 
        {
            positiveState.onTurnEnd();
            
            if(positiveState.getDuration() === 0)
            {
                this.removePositiveState(positiveState);
                positiveState.destroy();
            }
        });
        this.negativeQueue.forEach(negativeState => 
        {
            negativeState.onTurnEnd();
            
            if(negativeState.getDuration() === 0)
            {
                this.removePositiveState(negativeState);
                negativeState.destroy();
            }
        });
    }
    applyOnlyState(state)
    {
        if(state.isApplied()) return;
        
        if (state.stat == "Attack")
        {
            this.gainDamagePercentage(state.amount);
            state.setApplied(true);
        }
    }
    unpplyOnlyState(state)
    {
        if(!state.isApplied()) return;

        if (state.stat == "Attack")
        {
            this.gainDamagePercentage(-state.amount);
            state.setApplied(false);
        }
    }
    applyStates()
    {
        this.positiveQueue.forEach(positiveState => 
        {
            if(!positiveState.isApplied())
            {
                if (positiveState.stat == "Attack")
                {
                    this.gainDamagePercentage(positiveState.amount);
                    positiveState.setApplied(true);
                }
            }
        });
        this.negativeQueue.forEach(negativeState => 
        {
            if(!negativeState.isApplied())
            {
                if (negativeState.stat == "Attack")
                {
                    this.loseDamagePercentage(negativeState.amount);
                    negativeState.setApplied(true);
                }
            }
        });
    }
    statesEmpty()
    {
        return (this.negativeQueue.length == 0 && this.positiveQueue.length == 0);
    }

    /* === ESTADO DEL PERSONAJE === */

    // Devuelve si el personaje sigo vivo o no
    isAlive()
    {
        return this.Health > 0
    }
    getBaseSpeed()
    {
        return this.baseSpeed;
    }
    getCurrentSpeed()
    {
        return this.Speed;
    }
    getCurrentHealth()
    {
        return this.Health;
    }
    getCurrentHealthPercentage()
    {
        return this.Health/this.baseHealth;
    }
    getIsFullHealth()
    {
        return this.Health == this.baseHealth;
    }
    getBaseAV()  //  AV = Action Value
    {
        return this.baseactionValue;
    }
    getCurrentAV()
    {
        return this.actionValue;
    }
    setAV(amount)
    {
        this.actionValue += amount;
        if(this.actionValue < 0) this.actionValue = 0;
    }
    setAVto0()
    {
        this.actionValue = 0;
    }
    getactionsThisBattle()
    {
        return this.actionsThisBattle;
    }
    actionCompleted()
    {
        this.actionsThisBattle++;
    }
    getIndex()
    {
        return this.startQueueIndex;
    }
    setIndex(amount)
    {
        this.startQueueIndex = amount;
    }
    getCodedType()
    {
        return this.codedType;
    }


    /* === STATS BASE === */

    modifyBaseHealthFlat(amount)
    {
       
        this.baseHealth += amount;
    }
    modifyBaseHealthPerc(amount)
    {
       
        this.baseHealth *= amount;
    }

    modifyBaseAttackFlat(amount)
    {
       
        this.baseAttack += amount;
    }
    modifyBaseAttackPerc(amount)
    {
       
        this.baseAttack *= amount;
    }

    modifyBaseSpeedFlat(amount)
    {
      
        this.baseSpeed += amount;
    }
    modifyBaseSpeedPerc(amount)
    {
        this.baseSpeed *= amount;
    }
    modifyBaseActionValue(amount)
    {
        this.baseactionValue += amount;
    }

    modifyBaseDamage(amount)
    {
        this.baseDamage *= amount;
    }

    modifyBaseDamageReceived(amount)
    {
        this.baseDamageReceived *= amount;
    }

    /* === STATS === */

    modifyHealthFlat(amount)
    {
        this.Health += amount;
    }
    modifyHealthPerc(amount)
    {
        this.Health *= amount;
    }

    modifyAttackFlat(amount)
    {
        this.Attack += amount;
    }
    modifyAttackPerc(amount)
    {
        this.Attack *= amount;
    }

    modifySpeedFlat(amount)
    {
        this.Speed += amount;
    }
    modifySpeedPerc(amount)
    {
        this.Speed *= amount;
    }

    modifyActionValue(amount)
    {
        this.actionValue += amount;
        if(this.actionValue < 0) this.actionValue = 0;
    }

    modifyDamage(amount)
    {
        this.damage *= amount;
    }

    modifyDamageReceived(amount)
    {
        this.damageReceived *= amount;
    }

    onTurnStart()
    {
        this.positiveQueue.forEach(positiveState =>
        {
            if (!positiveState.isApplied() && !positiveState.isOnTurnEnd())
            {
                this[`apply${positiveState.getID()}`](positiveState);
                positiveState.modifyDuration(-1);
            }
            if (positiveState.getDuration() === 0)
            {
                let i = this.positiveQueue.indexOf(positiveState);
                this.positiveQueue.splice(i, 1);
                this[`unapply${positiveState.getID()}`](positiveState);
            }
        });
        this.negativeQueue.forEach(negativeState =>
        {
            if (!negativeState.isApplied() && !negativeState.isOnTurnEnd())
            {
                this[`apply${negativeState.getID()}`](negativeState);
                negativeState.modifyDuration(-1);
            }
            if (negativeState.getDuration() === 0)
            {
                let i = this.negativeQueue.indexOf(negativeState);
                this.negativeQueue.splice(i, 1);
                this[`unapply${negativeState.getID()}`](negativeState);
            }
        });
    }
    onTurnEnd()
    {
        this.positiveQueue.forEach(positiveState =>
        {
            if (!positiveState.isApplied() && positiveState.isOnTurnEnd())
            {
                this[`apply${positiveState.getID()}`](positiveState);
                positiveState.modifyDuration(-1);
            }
            if (positiveState.getDuration() === 0)
            {
                let i = this.positiveQueue.indexOf(positiveState);
                this.positiveQueue.splice(i, 1);
                this[`unapply${positiveState.getID()}`](positiveState);
            }
        });
        this.negativeQueue.forEach(negativeState =>
        {
            if (!negativeState.isApplied() && !negativeState.isOnTurnEnd())
            {
                this[`apply${negativeState.getID()}`](negativeState);
                negativeState.modifyDuration(-1);
            }
            if (negativeState.getDuration() === 0)
            {
                let i = this.negativeQueue.indexOf(negativeState);
                this.negativeQueue.splice(i, 1);
                this[`unapply${negativeState.getID()}`](negativeState);
            }
        });
    }

    applyHappiness(state)
    {
        this.modifyDamage(state.getAmount());
        this.modifyDamageReceived(state.getAmount());
    }
    applyDepression(state)
    {
        this.modifyDamage(state.getAmount());
        this.modifyDamageReceived(state.getAmount());
    }
    applyPoison(state)
    {
        this.gainHealthPercentage(-state.getAmount());
    }
    applySleepy()
    {
        this.slept = true;
    }
    applyPsychoticEffect(state)
    {
        this.setPrecission(state.getAmount() * state.getStacks());
    }
    applyVomit()
    {
        this.protected = true;
    }

    unapplyHappiness(state)
    {
        this.modifyDamage(1/state.getAmount());
        this.modifyDamageReceived(1/state.getAmount());
    }
    unapplyDepression(state)
    {
        this.modifyDamage(1/state.getAmount());
        this.modifyDamageReceived(1/state.getAmount());
    }
    unapplyPoison(state)
    {
        
    }
    unapplySleepy()
    {
        this.slept = false;
    }
    unapplyPsychoticEffect(state)
    {
        this.setPrecission(state.getAmount() * state.getStacks());
    }
    unapplyVomit()
    {
        this.protected = false;
    }

    getSlept()
    {
        return this.slept;
    }
    
}