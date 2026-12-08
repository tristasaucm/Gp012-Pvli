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
        this.emotionsAliveQueue = [];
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
            this.emotionsAliveQueue.push(new Alegria(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[0] = true;
        }
        else if (emotion === "Tristeza"){
            this.emotionsQueue.push(new Tristeza(scene, 'tristeza', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Tristeza(scene, 'tristeza', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[1] = true;
        }
        else if (emotion === "Miedo"){
            this.emotionsQueue.push(new Miedo(scene, 'miedo', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Miedo(scene, 'miedo', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[2] = true;
        }
        else{
            this.emotionsQueue.push(new Ira(scene, 'ira', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Ira(scene, 'ira', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[3] = true;
        }
    }
    saveEmotion(emotion, scene){
        // Creamos la emocion elegida
        if (emotion === "Alegria" && !this.emotionAvailable[0]){
            this.emotionsQueue.push(new Alegria(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Alegria(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[0] = true;
            this.emotionUnlocked[0] = true;
        }
        else if (emotion === "Tristeza" && !this.emotionAvailable[1]){
            this.emotionsQueue.push(new Tristeza(scene, 'tristeza', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Tristeza(scene, 'tristeza', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[1] = true;
            this.emotionUnlocked[1] = true;
        }
        else if (emotion === "Miedo" && !this.emotionAvailable[2]){
            this.emotionsQueue.push(new Miedo(scene, 'miedo', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Miedo(scene, 'miedo', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[2] = true;
            this.emotionUnlocked[2] = true;
        }
        else if (!this.emotionAvailable[3]) {
            this.emotionsQueue.push(new Ira(scene, 'ira', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Ira(scene, 'ira', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[3] = true;
            this.emotionUnlocked[3] = true;
        }
    }
    reset(){
        this.Craiziness = 0;
        this.emotionsQueue = [];
        this.emotionsAliveQueue = [];
        this.nextCharacterIndex = 0;
        this.emotionAvailable = [false, false, false, false];
        this.enemiesQueue = [];
        //Creamos el array de las salas visitadas
        this.salasvisitadas = [];
    }
    // Cambia la lista de enemigos del siguiente combate por una que le das por parametro
    SetEmotionsQueue(emotions)
    {
        this.emotionsAliveQueue = emotions;
        let emotionFound = [!this.emotionAvailable[0], !this.emotionAvailable[1], !this.emotionAvailable[2], !this.emotionAvailable[3]];
        let auxEmotionsQueue = [];
        for (let j = 0; j < emotions.length; j++)
        {

        }
        emotions.forEach(emocion => {
            auxEmotionsQueue.push(emocion);

            if (emocion instanceof Alegria) emotionFound[0] = true;

            else if (emocion instanceof Tristeza) emotionFound[1] = true;

            else if (emocion instanceof Miedo) emotionFound[2] = true;

            else if (emocion instanceof Ira) emotionFound[3] = true;

        });
        this.emotionsQueue.forEach(emocion => {
            if (emocion instanceof Alegria && !emotionFound[0]){
                emocion.gainHealthPercentage(-emocion.getCurrentHealthPercentage());
                auxEmotionsQueue.push(emocion);
            }
            else if (emocion instanceof Tristeza && !emotionFound[1]){
                emocion.gainHealthPercentage(-emocion.getCurrentHealthPercentage());
                auxEmotionsQueue.push(emocion);
            }
            else if (emocion instanceof Miedo && !emotionFound[2]){
                emocion.gainHealthPercentage(-emocion.getCurrentHealthPercentage());
                auxEmotionsQueue.push(emocion);
            }
            else if (emocion instanceof Ira && !emotionFound[3]){
                emocion.gainHealthPercentage(-emocion.getCurrentHealthPercentage());
                auxEmotionsQueue.push(emocion);
            }
        });
        this.emotionsQueue = auxEmotionsQueue;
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
        for (let i = 0; i < this.emotionsAliveQueue.length; i++)
        {
            let newEmotion = new this.emotionsAliveQueue[i].constructor(
                scene,
                this.emotionsAliveQueue[i].texture.key,
                this.emotionsAliveQueue[i].baseHealth,
                this.emotionsAliveQueue[i].baseAttack,
                this.emotionsAliveQueue[i].baseSpeed,
                this.emotionsAliveQueue[i].startQueueIndex,
                this.emotionsAliveQueue[i].codedType
            );
            newEmotion.Health = this.emotionsAliveQueue[i].Health;
            newEmotion.Attack = this.emotionsAliveQueue[i].Attack;
            newEmotion.Speed = this.emotionsAliveQueue[i].Speed;
            newEmotion.actionValue = this.emotionsAliveQueue[i].actionValue;

            // Posicionamos las emociones
            newEmotion.setPosition(100 + 150*i, 350);
            returnQueue.push(newEmotion)
        }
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
        return this.salasvisitadas.length >= this.salasParaCombate;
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