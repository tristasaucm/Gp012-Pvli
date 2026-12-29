/*
 * Botones simples de texto con tweens
 * @extends Phaser.GameObjects.Text
*/
export default class Button extends Phaser.GameObjects.Text {
    constructor(scene, x, y, texto, size, onClick, { color = "#2266aa", colorHover = "#4488dd" } = {}){
        const estiloBase = {
            fontSize: size,
            color: "#ffffff",
            backgroundColor: color,
            padding: { x: 10, y: 10 },
            align: "center"
        };
        super(scene, x, y, texto, estiloBase);
        scene.add.existing(this);

        this.setOrigin(0.5).setInteractive({ useHandCursor: true }).setScrollFactor(0,0);
        this.on("pointerover", () => {
            this.setStyle({ backgroundColor: colorHover });
            scene.tweens.add
            ({
                targets: this,
                scale: 1.2,
                alpha: 255,
                duration: 100,
            });
        });
        this.on("pointerout", () => {
            this.setStyle({ backgroundColor: color });
            scene.tweens.add
            ({
                targets: this,
                scale: 1,
                alpha: 255,
                duration: 100,
            });
        });
        this.on("pointerdown", () => {
            this.setStyle({ backgroundColor: color });
            scene.tweens.add
            ({
                targets: this,
                scale: 1,
                alpha: 255,
                duration: 50,
                onComplete: () => {
                    onClick();
                }
            });
        });
    }
}