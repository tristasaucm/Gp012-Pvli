import Alegria from '../CharactersOnBattle/Emotions/Alegria.js';
import Tristeza from '../CharactersOnBattle/Emotions/Tristeza.js';
import Miedo from '../CharactersOnBattle/Emotions/Miedo.js';
import Ira from '../CharactersOnBattle/Emotions/Ira.js';
/**
 * Clase que se encarga de manejar datos del juego
 */
class GameManager
{
    constructor()
    {
        this.nextCharacterIndex = 0;
        this.Craiziness = 0;
        this.emotionsQueue = [];
        this.emotionUnlocked = [true, false, false, false];
        this.emotionAvailable = [false, false, false, false];

        this.enemiesQueue = [];
        // Creamos el array de las salas visitadas
        this.salasvisitadas = [];
        // Numero de salas hasta el proximo cmbate
        this.salasParaCombate = Phaser.Math.Between(3, 5);
    }
    getUnlockedEmotions(){
        let unlockedEmotions = [];
        
        if (this.emotionUnlocked[0] && !this.emotionAvailable[0]) unlockedEmotions.push("Alegria");
            
        if (this.emotionUnlocked[1] && !this.emotionAvailable[1]) unlockedEmotions.push("Tristeza");
            
        if (this.emotionUnlocked[2] && !this.emotionAvailable[2]) unlockedEmotions.push("Miedo");
            
        if (this.emotionUnlocked[3] && !this.emotionAvailable[3]) unlockedEmotions.push("Ira");
        
        return unlockedEmotions;
    }
    getEmotionsAvailable(){
        return this.emotionAvailable;
    }
    selectFirstEmotion(emotion, scene){
        this.emotionAvailable = [false, false, false, false];

        // Creamos la emocion elegida
        if (emotion === "Alegria"){
            this.emotionsQueue.push(new Alegria(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[0] = true;
        }
        else if (emotion === "Tristeza"){
            this.emotionsQueue.push(new Tristeza(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[1] = true;
        }
        else if (emotion === "Miedo"){
            this.emotionsQueue.push(new Miedo(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[2] = true;
        }
        else{
            this.emotionsQueue.push(new Ira(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[3] = true;
        }
    }
    saveEmotion(scene, index){
        if (index === 0){
            if (!this.emotionAvailable[index])
            {
                this.emotionsQueue.push(new Alegria(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
                this.nextCharacterIndex++;
            }
            this.emotionUnlocked[index] = true;
            this.emotionAvailable[index] = true;
        }
        else if (index === 1){
            if (!this.emotionAvailable[index])
            {
                this.emotionsQueue.push(new Tristeza(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
                this.nextCharacterIndex++;
            }
            this.emotionUnlocked[index] = true;
            this.emotionAvailable[index] = true;
        }
        else if (index === 2){
            if (!this.emotionAvailable[index])
            {
                this.emotionsQueue.push(new Miedo(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
                this.nextCharacterIndex++;
            }
            this.emotionUnlocked[index] = true;
            this.emotionAvailable[index] = true;
        }
        else{
            if (!this.emotionAvailable[index])
            {
                this.emotionsQueue.push(new Ira(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
                this.nextCharacterIndex++;
            }
            this.emotionUnlocked[index] = true;
            this.emotionAvailable[index] = true;
        }
    }
    reset(){
        this.Craiziness = 0;
        this.emotionsQueue = [];
        this.nextCharacterIndex = 0;
        this.emotionAvailable = [false, false, false, false];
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
        for (let i = 0; i < this.emotionsQueue.length; i++)
        {
            if (this.emotionUnlocked[i])
            {
                let newEmotion = new this.emotionsQueue[i].constructor(
                    scene,
                    this.emotionsQueue[i].texture.key,
                    this.emotionsQueue[i].baseHealth,
                    this.emotionsQueue[i].baseAttack,
                    this.emotionsQueue[i].baseSpeed,
                    this.emotionsQueue[i].startQueueIndex,
                    this.emotionsQueue[i].codedType
                );

                newEmotion.Health = this.emotionsQueue[i].Health;
                newEmotion.Attack = this.emotionsQueue[i].Attack;
                newEmotion.Speed = this.emotionsQueue[i].Speed;
                newEmotion.actionValue = this.emotionsQueue[i].actionValue;

                returnQueue.push(newEmotion);
            }
            
        }
        return returnQueue;
    }
    EmotionsQueue(){
        let returnQueue = [];
        for (let i = 0; i < this.emotionsQueue.length; i++)
        {
            if (this.emotionUnlocked[i])
            {
                returnQueue.push(this.emotionsQueue[i]);
            }
        }
        return returnQueue;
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