/**
 * Clase que se encarga de manejar datos del juego
 */
class GameManager
{
    constructor()
    {
        this.Craiziness = 0;
        this.emotionsQueue = [];
        this.enemiesQueue = [];
        // Creamos el array de las salas visitadas
        this.salasvisitadas = [];
        // Numero de salas hasta el proximo cmbate
        this.salasParaCombate = Phaser.Math.Between(3, 5);
    }
    reset(){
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
    AddCraiziness(Craiziness){
        this.Craiziness += Craiziness;
        if (this.Craiziness < 0) this.Craiziness = 0;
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
    TocaSalaCombate(){
        return this.salasvisitadas.length > this.salasParaCombate;
    }
    SalaEnIndice(indice){
        return this.salasvisitadas[indice];
    }
    ResetSalasVisitadas(){
        // Numero de salas hasta el proximo cmbate
        this.salasParaCombate = Phaser.Math.Between(3, 5);
        this.salasvisitadas.length = 0;
    }
}
    export const gameManager = new GameManager();