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
        // Numero de combates realizados
        this.emocionSalvada = false;
        this.combatesRealizados = 0; 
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
    getUnsavedEmotions(){
        let lockedEmotions = [];
        
        if (!this.emotionAvailable[0]) lockedEmotions.push('alegria');
            
        if (!this.emotionAvailable[1]) lockedEmotions.push('tristeza');
            
        if (!this.emotionAvailable[2]) lockedEmotions.push('miedo');
            
        if (!this.emotionAvailable[3]) lockedEmotions.push('ira');
        
        return lockedEmotions;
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
        if (emotion === 'alegria' && !this.emotionAvailable[0]){
            this.emotionsQueue.push(new Alegria(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Alegria(scene, 'alegria', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[0] = true;
            this.emotionUnlocked[0] = true;
            this.emocionSalvada = true;
        }
        else if (emotion === 'tristeza' && !this.emotionAvailable[1]){
            this.emotionsQueue.push(new Tristeza(scene, 'tristeza', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Tristeza(scene, 'tristeza', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[1] = true;
            this.emotionUnlocked[1] = true;
            this.emocionSalvada = true;
        }
        else if (emotion === 'miedo' && !this.emotionAvailable[2]){
            this.emotionsQueue.push(new Miedo(scene, 'miedo', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Miedo(scene, 'miedo', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[2] = true;
            this.emotionUnlocked[2] = true;
            this.emocionSalvada = true;
        }
        else if (emotion === 'ira' && !this.emotionAvailable[3]) {
            this.emotionsQueue.push(new Ira(scene, 'ira', 400, 30, 100, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Ira(scene, 'ira', 400, 30, 100, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[3] = true;
            this.emotionUnlocked[3] = true;
            this.emocionSalvada = true;
        }
    }
    reset(){
        this.emocionSalvada = false;
        this.combatesRealizados = 0;
        this.Craiziness = 0;
>>>>>>> dd3609d155b2bf76f90cd07b3863e7ba9c5ad96a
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
    aumentaCombatesRealizados(){
        this.combatesRealizados += 1;
        this.emocionSalvada = false;
    }
    tocaSalvarEmocion(){
        let combatesSuficientes = (this.combatesRealizados == 3 || this.combatesRealizados == 5 || this.combatesRealizados == 7);
        let emocionYaSalvada = this.emocionSalvada;

        return (combatesSuficientes && !emocionYaSalvada);
    }
}
    export const gameManager = new GameManager();
