import Alegria from '../CharactersOnBattle/Emotions/Alegria.js';
import Tristeza from '../CharactersOnBattle/Emotions/Tristeza.js';
/**
 * Clase que se encarga de manejar datos del juego
 */
class GameManager
{
    constructor()
    {
        this.Craiziness = 0;
        this.emotionsQueue = [];

        this.emotionUnlocked = [true, true, false, false];
        this.enemiesQueue = [];
        // Creamos el array de las salas visitadas
        this.salasvisitadas = [];
        // Numero de salas hasta el proximo cmbate
        this.salasParaCombate = Phaser.Math.Between(3, 5);
    }
    initEmotions(scene){
        this.emotionsQueue = [];
        let characterIndex = 0;
        // Creamos las emociones
        this.emotionsQueue.push(new Alegria(scene, 'alegria', 400, 30, 100, characterIndex))
        characterIndex++;
        this.emotionsQueue.push(new Tristeza(scene, 'alegria', 400, 30, 100, characterIndex))
        characterIndex++;
    }
    reset(){
        this.Craiziness = 0;
        this.emotionAlive = [true, true, true, true];
        this.emotionLifePercentage = [1, 1, 1, 1];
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
    createEmotionsQueue(scene)
    {
        let returnQueue = [];

        this.emotionsQueue.forEach(emotion =>
        {
            let newEmotion = new emotion.constructor(
                scene,
                emotion.texture.key,
                emotion.baseHealth,
                emotion.baseAttack,
                emotion.baseSpeed,
                emotion.startQueueIndex,
                emotion.codedType
            );

            newEmotion.Health = emotion.Health;
            newEmotion.Attack = emotion.Attack;
            newEmotion.Speed = emotion.Speed;
            newEmotion.actionValue = emotion.actionValue;

            returnQueue.push(newEmotion);
        });

    return returnQueue;
    }
    EmotionsQueue(){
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