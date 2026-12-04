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
        this.Craiziness = 0;
        this.emotionsQueue = [];
        this.enemiesQueue = [];
        //Creamos el array de las salas visitadas
        this.salasvisitadas = [];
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
    setCraizines(Craiziness){
        this.Craiziness = Craiziness;
    }
    getCraiziness(){
        return this.Craiziness;
    }
    AddSala(sala){
        this.salasvisitadas.push(sala);
    }
    SalaAnteriorA(indice){
        return this.salasvisitadas[this.salasvisitadas.length - 2];
    }
    NumSalasVisitadas(){
        return this.salasvisitadas.length;
    }
    SalaEnIndice(indice){
        return this.salasvisitadas[indice];
    }
    ResetSalasVisitadas(){
        this.salasvisitadas.length = 0;
    }
}