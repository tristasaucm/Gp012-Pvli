import {gameManager} from './GameManager.js';
import {hud} from '../Hud.js';
import {panelManager} from '../Managers/PanelManager.js';
class CombatManager{
/**
	 * 
	 * @param {Scene} scene // Tener un puntero a todos los atributos de la escena de combate
     * 
	 */
	constructor()
    {
    	this.charactersQueue = [];
		this.emotionsQueue = [];
		this.enemiesQueue = [];
		this.rndPerc = new Phaser.Math.RandomDataGenerator();  // Generador de números aleatorios de Phaser
    }
	init(characters, emotions, enemies, storedEnemies, storedEmotions)
	{
		this.charactersQueue = characters;
		this.emotionsQueue = emotions;
		this.enemiesQueue = enemies;
		this.storedEnemiesQueue = storedEnemies;
		this.storedEmotionsQueue = storedEmotions;
	}
	actualTurn()
	{
		console.log (this.charactersQueue);   // NOTA : LIMPIAR LOS CONSOLE LOG

		// Actualiza los estados de comienzo de turno
		this.charactersQueue[0].onTurnStart()

		if (this.charactersQueue[0].isEnemy())  // Vemos si el personaje más rapido es un enemigo (si no, será siempre una emoción)
		{
			console.log ("[TURNO ENEMIGO]");	// NOTA : LIMPIAR LOS CONSOLE LOG
			// Se deshabilitan los botones de habilidades
			hud.disableSkillButtons();
			// Si tienen el estado "Dormido" no actúan
			if (!this.charactersQueue[0].getSlept()) this.charactersQueue[0].action(this.emotionsQueue, this.enemiesQueue); // NOTA : GETSLEPT DEBERIA IR EN EL CHARACTER
			else this.nextCharactersTurn(); // NOTA : ESTA FUNCIÓN ESTÁ DISPERSADA POR TODO EL CÓDIGO Y NO DEBERÍA SER ASÍ
		}
		else
		{
			console.log ("[TURNO JUGADOR]");	// NOTA : LIMPIAR LOS CONSOLE LOG
			if (!this.charactersQueue[0].getSlept()) this.changeAndShowButtonSkills();
			else this.nextCharactersTurn();
		}
		hud.updateTurnsUI(this.charactersQueue);
	}
	
	changeAndShowButtonSkills()
	{
		// Mostrar los botones
		hud.enableSkillButtons(this.charactersQueue[0]);

	    /* == BOTÓN BÁSICO == */
	    hud.changeBasicButtonFunction(() => {
	        this.charactersQueue[0].BasicAttack(this);
	    });
	    /* == BOTÓN HABILIDAD == */
	    hud.changeHabilityButtonFunction(() => {
	        this.charactersQueue[0].Skill(this);
	    });
	    /* == BOTÓN DEFINITIVA == */
	    hud.changeDefinitiveButtonFunction(() => { 
	        this.charactersQueue[0].Ultimate(this);  // NOTA : A VECES LAS DEFINITIVAS NO EXISTEN
	    });
		/* == BOTÓN CAMBIO PERSONAJE == */
		hud.changeChangeButtonFunction(() => { 
			hud.updateCambioEmotion(this.storedEmotionsQueue);
			hud.changeChangeEmotionButtonFunction((index) => 
				this.changeEmotion(index));
		});
	}
	// Serie de funciones para calcular el siguiente turno
	nextCharactersTurn()
	{
		// Actualiza el estado del personaje que acaba de actuar
		this.charactersQueue[0].onTurnEnd();
		// Actualiza la barra de vida de todos
		hud.updateHealthBars();
		// Eliminamos los personajes que esten muertos
		this.cleanDeadCharacters(); 
		// Modificamos los aVs de todos los personajes para que la cola avance "virtualmente" (aún no se cambia ninguna posición)
		this.updateaVs();  
		// Ahora sí, se reordena la lista para colocar al que acaba de actuar dónde le toca, y determinar quién actua ahora
		this.resortCharactersQueue();  
		if (this.charactersQueue[0].isEnemy()) hud.setTurnoRival();
		else hud.setTurnoJugador();
		if (!this.enemiesQueue.length == 0 && !this.emotionsQueue.length == 0) this.actualTurn();
		else{
			if(this.enemiesQueue.length == 0) panelManager.addVictoryPanel();
			else panelManager.addLosePanel();
		}
	}
	cleanDeadCharacters()  // NOTA : CAMBIAR TODO
	{
		// Funcion auxiliar para procesar cualquier array de personajes
		const processQueue = (queue) => {  // NOTA : LET MEJOR QUE CONST?
			return queue.filter(character => 
			{
				if (!character.isAlive()) {
					// Destruye el sprite / objeto visual en Phaser para que desaparezca
					if (character.active) { // NOTA : REVISAR ESTA COSA LLAMADA ACTIVE
						
						character.once('animationcomplete', () =>
						{
							if(character.isEnemy())
							{
								this.updateEnemies(character);
							}
							else this.updateEmotion(character);

							character.destroy();
							hud.updateTurnsUI(this.charactersQueue); // NOTA : A LO MEJOR CONVIENE QUITARLO
						});
						character.play(character.dieAnim);
					}
					return false; // Lo elimina del array
				}
				return true; // Lo mantiene en el array si sigue vivo
			});
		};
		
		// Aplicamos la limpieza a todas las colas
		this.enemiesQueue = processQueue(this.enemiesQueue);
		this.emotionsQueue = processQueue(this.emotionsQueue);
		this.charactersQueue = processQueue(this.charactersQueue);
		gameManager.SetEmotionsQueue(this.emotionsQueue, this.storedEmotionsQueue);
		gameManager.SetEnemiesQueue(this.enemiesQueue);
	}
	// Actualiza el action value de todos los personajes
	updateaVs()
	{
		let sus = this.charactersQueue[0].getCurrentAV();  // aV actual del personaje que acaba de actuar
		
		this.charactersQueue.forEach((character) =>  // forEach: por cada 'character' en 'charactersQueue'...
		{
			character.setAV(-sus); // Se le resta el 'sus' de antes al aV de cada personaje
		});

		this.charactersQueue[0].setAV(this.charactersQueue[0].getBaseAV());  // Se reinicia el aV del personaje que acaba de actuar, devolviendo su valor al suyo base
	}
	// Orden de prioridades: aV actual, velocidad actual, enemigo > emoción, y menor nº de acciones en este combate. Si todo esto coincide, se lanza una moneda
	resortCharactersQueue()
	{
		/*
		let i = 0;
		let found = false;

		let first = this.charactersQueue[0];
		
		while ((i + 1) < this.charactersQueue.length && !found)  // La condición está a (i + 1) para que no compare al elemento [0] consigo mismo
		{
			let act = this.charactersQueue[i + 1];

			if (first.getCurrentAV() < act.getCurrentAV()) found = true;  // Compara aVs...
			
			else if (first.getCurrentAV() == act.getCurrentAV())
			{
				if (first.getCurrentSpeed() > act.getCurrentSpeed()) found = true;  // Compara velocidades...
				else if (first.getCurrentSpeed() == act.getCurrentSpeed())
				{
					if (first.isEnemy())  // Mira si 'first' es 'Enemy' y después compara
					{
						if (act.isEnemy())
						{
							if (first.getactionsThisBattle() < act.getactionsThisBattle()) found = true;
							else if (first.getactionsThisBattle() == act.getactionsThisBattle())
							{
								let coinflip = this.rndPerc.frac();
								if (coinflip < 0.5) found = true; 
							}
						}
						else found = true;
                    }
				}
			}if (!found) i++;  // Nunca se comprueba si 'act' tiene más aV que 'first', pero es análogo a que 'found' sea 'false' en este punto del código
		}
		Phaser.Utils.Array.MoveTo(this.charactersQueue, first, i);  // Método de Phaser que "inserta" un elemento de un array en una posición (i) de ese mismo array
		*/
		this.charactersQueue.sort((a, b) => 
		{
			// Ordena por aV
			if (a.getCurrentAV() != b.getCurrentAV())
				return a.getCurrentAV() - b.getCurrentAV();
			// Ordena por velocidad
			if (a.getCurrentSpeed() != b.getCurrentSpeed())
				return b.getCurrentSpeed() - a.getCurrentSpeed();
			// Ordena si es enemigo o aliado
			if (a.isEnemy() != b.isEnemy())
			{
				if (a.isEnemy()) return -1;
				else return 1;
			}
			// Ordena por la cantidad de acciones
			return a.getactionsThisBattle() - b.getactionsThisBattle();

			// NOTA : COIN AQUI
    	});
	}
	chooseTarget(callback, type)
	{
		// Type depende de si se pide elegir un aliado o un enemigo
		type.forEach(target => {

			target.removeAllListeners("pointerdown");
			target.setInteractive();
			// NOTA : target.useHandCursor(true);
			target.once("pointerdown", () => 
			{
				type.forEach(e => 
				{
					e.disableInteractive();
					e.removeAllListeners("pointerdown");
				});
				hud.disableSkillButtons();
				// Emoción usa habilidad sobre el target
				callback(target);
			});
		});
	}
	updateEnemies(enemy)
	{
		if (this.enemiesQueue.length < 3 && this.storedEnemiesQueue.length > 0)
		{
			let x = enemy.x;
			let y = enemy.y;

			this.charactersQueue.push(this.storedEnemiesQueue[0]);
			this.enemiesQueue.push(this.storedEnemiesQueue[0]);

			this.storedEnemiesQueue[0].setPosition(x, y);
			this.storedEnemiesQueue[0].setVisible(true);
			this.storedEnemiesQueue[0].setIndex(enemy.getIndex());
			hud.replaceEnemyHealthBar(enemy.getIndex(), this.storedEnemiesQueue[0]);
			hud.updateHealthBars();
			this.resortCharactersQueue();
			this.storedEnemiesQueue.shift();
		}
	}
	updateEmotion(emotion)
	{
		if (this.emotionsQueue.length < 2 && this.storedEmotionsQueue.length > 0)
		{
			let x = emotion.x;
			let y = emotion.y;

			this.charactersQueue.push(this.storedEmotionsQueue[0]);
			this.emotionsQueue.push(this.storedEmotionsQueue[0]);

			this.storedEmotionsQueue[0].setPosition(x, y);
			this.storedEmotionsQueue[0].setVisible(true);
			this.storedEmotionsQueue[0].setIndex(emotion.getIndex());
			
			hud.updateHealthBars();
			this.resortCharactersQueue();
			this.storedEmotionsQueue.shift();
		}
	}
	changeEmotion(index)
	{
		let x = this.charactersQueue[0].x;
		let y = this.charactersQueue[0].y;

		this.charactersQueue.push(this.storedEmotionsQueue[index]);
		this.emotionsQueue.push(this.storedEmotionsQueue[index]);

		this.storedEmotionsQueue[index].setPosition(x, y);
		this.storedEmotionsQueue[index].setVisible(true);
		this.storedEmotionsQueue[index].setIndex(this.charactersQueue[0].getIndex());

		this.storedEmotionsQueue.splice(index, 1);
		this.storedEmotionsQueue.push(this.charactersQueue[0]);
		this.charactersQueue[0].setVisible(false);
		this.charactersQueue.shift();

		hud.updateCambioEmotion(this.storedEmotionsQueue);
		hud.updateHealthBars();

		this.nextCharactersTurn();
	}
}
export const combatManager = new CombatManager();