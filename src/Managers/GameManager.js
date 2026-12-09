/**
 * Clase que se encarga de manejar datos del juego
 */
export default class GameManager
{
    static Instance = null;

    constructor(game)
    {
        if (GameManager.Instance) return GameManager.Instance;

        this.game = game;

        GameManager.Instance = this;
        this.emotionsQueue = [];
        this.enemiesQueue = [];
    }
    // Cambia la lista de enemigos del siguiente combate por una que le das por parametro
    SetEmotionsQueue(emotions)
    {
        this.emotionsQueue = emotions;
    }
    // Cambia la lista de enemigos del siguiente combate por una que le das por parametro
    SetEnemiesQueue(enemies)
    {
        this.enemiesQueue = enemies;
    }
    // Devuelve la lista de emociones 
    EmotionsQueue()
    {
        return this.emotionsQueue;
    }
    // Devuelve la lista de enemigos del siguiente combate
    EnemiesQueue()
    {
        return this.enemiesQueue;
    }
    
}