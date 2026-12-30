import Alegria from '../CharactersOnBattle/Emotions/Alegria.js';
import Tristeza from '../CharactersOnBattle/Emotions/Tristeza.js';
import Miedo from '../CharactersOnBattle/Emotions/Miedo.js';
import Ira from '../CharactersOnBattle/Emotions/Ira.js';
import Mod from '../Mod.js'
import { panelManager } from './PanelManager.js';
/**
 * Clase que se encarga de manejar datos del juego
 */
class GameManager
{
    constructor()
    {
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
        this.inventory = []; 
        this.maxInventory = 0;
        this.curentpos = 0;
        // Numero de salas hasta el proximo cmbate
        this.salasParaCombate = Phaser.Math.Between(3, 5);

        this.mods = [];

        this.emotionMods;

        this.boss = false;
    }
    isPause(){
        return this.pause;
    }
    changeUnPause(){
        this.pause = false;
    }
    changePause(){
        this.pause = true;
    }
    //Metodo para añadir objetos al inventario
    saveInventory(inventory){
        if(this.inventory.length < 5){
            this.inventory.push(inventory);
            return true;
        }
        else{
            return false;
        }
    }
    //Metodo para obtener el array del inventario
    getInventory(){
        return this.inventory;
    }
    //Metodo que borra y recoloca el array 
    deleteInventoryPos(pos){
        this.inventory.splice(pos,1);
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
            this.emotionsQueue.push(new Tristeza(scene, 'tristeza', 400, 20, 60, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Tristeza(scene, 'tristeza', 400, 20, 60, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[1] = true;
        }
        else if (emotion === "Miedo"){
            this.emotionsQueue.push(new Miedo(scene, 'miedo', 400, 30, 80, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Miedo(scene, 'miedo', 400, 30, 80, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[2] = true;
        }
        else{
            this.emotionsQueue.push(new Ira(scene, 'ira', 400, 30, 20, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Ira(scene, 'ira', 400, 30, 20, this.nextCharacterIndex));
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
            this.emotionsQueue.push(new Tristeza(scene, 'tristeza', 400, 30, 60, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Tristeza(scene, 'tristeza', 400, 30, 60, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[1] = true;
            this.emotionUnlocked[1] = true;
            this.emocionSalvada = true;
        }
        else if (emotion === 'miedo' && !this.emotionAvailable[2]){
            this.emotionsQueue.push(new Miedo(scene, 'miedo', 400, 30, 80, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Miedo(scene, 'miedo', 400, 30, 80, this.nextCharacterIndex));
            this.nextCharacterIndex++;
            this.emotionAvailable[2] = true;
            this.emotionUnlocked[2] = true;
            this.emocionSalvada = true;
        }
        else if (emotion === 'ira' && !this.emotionAvailable[3]) {
            this.emotionsQueue.push(new Ira(scene, 'ira', 400, 30, 20, this.nextCharacterIndex));
            this.emotionsAliveQueue.push(new Ira(scene, 'ira', 400, 30, 20, this.nextCharacterIndex));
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
        this.emotionsQueue = [];
        this.emotionsAliveQueue = [];
        this.nextCharacterIndex = 0;
        this.emotionAvailable = [false, false, false, false];
        this.enemiesQueue = [];
        //Creamos el array de las salas visitadas
        this.salasvisitadas = [];
    }
    // Cambia la lista de enemigos del siguiente combate por una que le das por parametro
    SetEmotionsQueue(emotions, storedEmotions)
    {
        this.emotionsAliveQueue = emotions;
        storedEmotions.forEach(emotion => {
            this.emotionsAliveQueue.push(emotion);
        });
        let emotionFound = [!this.emotionAvailable[0], !this.emotionAvailable[1], !this.emotionAvailable[2], !this.emotionAvailable[3]];
        let auxEmotionsQueue = [];
        
        // Comprobamos y guardamos que emociones estan en el array nuevo
        emotions.forEach(emocion => {
            auxEmotionsQueue.push(emocion);
            emotionFound[emocion.codedType] = true;
        });

        // Ponemos la vida de las emociones antiguas que no estan en el nuevo array a 0 
        this.emotionsQueue.forEach(emocion => {
            if (!emotionFound[emocion.codedType]) {
                emocion.Health = 0;
                auxEmotionsQueue.push(emocion);
            }
        });
        // Guardamos tambien las emociones muertas
        this.emotionsQueue = auxEmotionsQueue;
    }
    // Cambia la lista de enemigos del siguiente combate por una que le das por parametro
    SetEnemiesQueue(enemies)
    {
        this.enemiesQueue = enemies; // NOTA : solo sirve para HUD, mejor pasarlo a HUD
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
    aumentaCombatesRealizados(){
        this.combatesRealizados += 1;
        this.emocionSalvada = false;

        if (this.combatesRealizados === 8) this.boss = true;
        else if (this.boss) panelManager.addVictoryPanel();
    }
    getCombatesRealizados()
    {
        return this.combatesRealizados;
    }
    getBoss()
    {
        return this.boss
    }
    tocaSalvarEmocion(){
        let combatesSuficientes = (this.combatesRealizados == 3 || this.combatesRealizados == 5 || this.combatesRealizados == 7);
        let emocionYaSalvada = this.emocionSalvada;

        return (combatesSuficientes && !emocionYaSalvada);
    }

    addMod(mod)
    {
        this.mods.push(mod);
    }
    popMod(mod)
    {
        const index = this.mods.indexOf(mod);
        this.mods[index] = this.mods[this.mods.length - 1];
        this.mods.pop();
    }
    containsMod(Mod){
        
        return this.mods.includes(Mod);
    }
    updateMods()
    {
        this.mods.forEach(mod => {
            mod.onCombatEnd();
        });
    }
}
    export const gameManager = new GameManager();