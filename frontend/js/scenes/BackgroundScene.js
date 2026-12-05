// Phaser jest ładowany globalnie z CDN w index.html; klasa bazowa posiada bezpieczny fallback dla trybu offline/testów.
const BaseScene = globalThis.Phaser?.Scene || class {};

export class BackgroundScene extends BaseScene {
  constructor(onReady) {
    super({ key: 'BackgroundScene' });
    this.onReady = onReady;
  }

  create() {
    this.drawBg();
    this.dungeonProgress = 0;
    this.dungeonHeight = this.scale.height < 600 ? 64 : 112;
    this.createDungeonPlaceholder();
    this.drawDungeon();
    this.loadDungeonAssets();
    this.scale.on('resize', () => {
      this.dungeonHeight = this.scale.height < 600 ? 64 : 112;
      this.drawBg();
      this.drawDungeon();
    });
    this.onReady?.(this);
  }

  createDungeonPlaceholder() {
    const palette = [
      { body: 0x36b8aa, leg: 0x173b4a, armOffset: 0 },
      { body: 0x36b8aa, leg: 0x173b4a, armOffset: 3 },
      { body: 0x36b8aa, leg: 0x173b4a, armOffset: 0 },
      { body: 0x36b8aa, leg: 0x173b4a, armOffset: -3 }
    ];

    palette.forEach((colors, index) => {
      const pixels = this.make.graphics({ x: 0, y: 0, add: false });
      pixels.fillStyle(0x20283a, 1);
      pixels.fillRect(21, 48, 24, 5);
      pixels.fillStyle(0xe8b985, 1);
      pixels.fillRect(24, 8, 16, 15);
      pixels.fillStyle(0x332b39, 1);
      pixels.fillRect(22, 6, 20, 8);
      pixels.fillStyle(colors.body, 1);
      pixels.fillRect(21, 23, 22, 18);
      pixels.fillStyle(0x173b4a, 1);
      pixels.fillRect(18 + colors.armOffset, 25, 5, 16);
      pixels.fillRect(41 - colors.armOffset, 25, 5, 16);
      pixels.fillStyle(colors.leg, 1);
      pixels.fillRect(24 + (index % 2 ? 3 : 0), 41, 7, 11);
      pixels.fillRect(34 - (index % 2 ? 3 : 0), 41, 7, 11);
      pixels.generateTexture(`dungeon-player-placeholder-${index}`, 64, 64);
      pixels.destroy();
    });

    this.anims.create({
      key: 'dungeon-player-walk-placeholder',
      frames: [0, 1, 2, 3].map(index => ({
        key: `dungeon-player-placeholder-${index}`
      })),
      frameRate: 8,
      repeat: -1
    });
    this.player = this.add.sprite(48, 0, 'dungeon-player-placeholder-0')
      .setOrigin(0.5, 1)
      .setDepth(3)
      .play('dungeon-player-walk-placeholder');
  }

  async loadDungeonAssets() {
    let availability;
    try {
      const response = await fetch('/api/game-assets');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      availability = await response.json();
    } catch (error) {
      console.warn('Nie udało się sprawdzić assetów lochu; pozostają grafiki zastępcze.', error);
      return;
    }

    if (availability.dungeonBackground) {
      this.load.image('dungeon-background', 'assets/game/dungeon/background.png');
    }
    const animationSets = [
      { name: 'run', animations: availability.playerAnimations?.running },
      { name: 'idle', animations: availability.playerAnimations?.idle }
    ];
    animationSets.forEach(({ name, animations }) => {
      Object.entries(animations || {}).forEach(([direction, frames]) => {
        if (!Array.isArray(frames)) return;
        frames.forEach((framePath, index) => {
          this.load.image(`dungeon-player-${name}-${direction}-${index}`, framePath);
        });
      });
    });
    if (availability.playerWalk) {
      this.load.spritesheet('dungeon-player-walk', 'assets/game/characters/player/walk.png', {
        frameWidth: 64,
        frameHeight: 64
      });
    }
    if (this.load.list.size === 0) return;

    this.load.once('complete', () => {
      if (this.textures.exists('dungeon-background')) {
        this.drawDungeon();
      }
      let hasRunAnimation = false;
      animationSets.forEach(({ name, animations }) => {
        Object.entries(animations || {}).forEach(([direction, frames]) => {
          if (!Array.isArray(frames) || frames.length === 0) return;

          this.anims.create({
            key: `dungeon-player-${name}-${direction}`,
            frames: frames.map((_, index) => ({
              key: `dungeon-player-${name}-${direction}-${index}`
            })),
            frameRate: name === 'run' ? 10 : 6,
            repeat: -1
          });
          if (name === 'run') hasRunAnimation = true;
        });
      });
      if (!hasRunAnimation && this.textures.exists('dungeon-player-walk')) {
        this.anims.create({
          key: 'dungeon-player-walk',
          frames: this.anims.generateFrameNumbers('dungeon-player-walk'),
          frameRate: 8,
          repeat: -1
        });
      }
      this.playIdle();
      this.drawDungeon();
    });
    this.load.start();
  }

  playIdle() {
    const idleAnimation = this.anims.exists('dungeon-player-idle-south')
      ? 'dungeon-player-idle-south'
      : this.anims.exists('dungeon-player-idle-east')
        ? 'dungeon-player-idle-east'
        : this.anims.exists('dungeon-player-walk')
          ? 'dungeon-player-walk'
          : 'dungeon-player-walk-placeholder';
    this.player.play(idleAnimation, true);
  }

  drawBg() {
    const W = this.scale.width;
    const H = this.scale.height;
    if (this.bgGraphics) this.bgGraphics.destroy();
    const g = this.add.graphics();
    this.bgGraphics = g;

    g.fillStyle(0x0F1624, 1);
    g.fillRect(0, 0, W, H);

    g.lineStyle(1, 0x1E2D45, 0.38);
    for (let x = 0; x <= W; x += 40) g.lineBetween(x, 0, x, H);
    for (let y = 0; y <= H; y += 40) g.lineBetween(0, y, W, y);

    for (let i = 8; i >= 1; i--) {
      g.fillStyle(0x00A8FF, 0.008 * i);
      g.fillCircle(W / 2, -100, 320 + i * 70);
    }
  }

  drawDungeon(positionPlayer = true) {
    if (!this.player) return;
    if (this.dungeonGraphics) this.dungeonGraphics.destroy();
    if (this.dungeonBackground) this.dungeonBackground.destroy();

    const width = this.scale.width;
    const height = this.scale.height;
    const barTop = height - this.dungeonHeight;
    const graphics = this.add.graphics().setDepth(1);
    this.dungeonGraphics = graphics;
    const hasDungeonBackground = this.textures.exists('dungeon-background');

    if (hasDungeonBackground) {
      this.dungeonBackground = this.add.image(width / 2, barTop + this.dungeonHeight / 2, 'dungeon-background')
        .setDisplaySize(width, this.dungeonHeight)
        .setDepth(0);
    } else {
      graphics.fillStyle(0x090d16, 0.96);
      graphics.fillRect(0, barTop, width, this.dungeonHeight);
      graphics.fillStyle(0x202b3b, 1);
      graphics.fillRect(0, barTop, width, 5);
      graphics.fillStyle(0x34465b, 1);
      if (this.dungeonHeight < 100) {
        for (let x = 0; x < width; x += 48) {
          graphics.fillRect(x, barTop + 12, 34, 5);
          graphics.fillRect(x + 19, barTop + 17, 5, 11);
          graphics.fillRect(x + 8, barTop + 34, 34, 5);
          graphics.fillRect(x + 39, barTop + 39, 5, 11);
          graphics.fillRect(x, barTop + 55, 34, 5);
        }
      } else {
        for (let x = 0; x < width; x += 48) {
          graphics.fillRect(x, barTop + 17, 34, 5);
          graphics.fillRect(x + 19, barTop + 22, 5, 17);
          graphics.fillRect(x + 8, barTop + 43, 34, 5);
          graphics.fillRect(x + 39, barTop + 48, 5, 17);
          graphics.fillRect(x, barTop + 69, 34, 5);
        }
      }
    }
    const compact = this.dungeonHeight < 100;
    graphics.fillStyle(0x00a8ff, 0.16);
    graphics.fillRect(32, height - (compact ? 38 : 42), Math.max(0, width - 64), 3);
    graphics.fillStyle(0x00a8ff, 0.9);
    graphics.fillRect(32, height - (compact ? 38 : 42), Math.max(0, (width - 64) * this.dungeonProgress), 3);

    if (positionPlayer) {
      const playerSize = compact ? 36 : 64;
      this.player.setPosition(
        40 + Math.max(0, width - 80) * this.dungeonProgress,
        height - (compact ? 30 : 34)
      ).setDisplaySize(playerSize, playerSize);
    }
    this.player.setDepth(3);
  }

  updateDungeonProgress(score = 0, maxScore = 100) {
    const nextProgress = Phaser.Math.Clamp(score / maxScore, 0, 1);
    const startX = this.player.x;
    this.dungeonProgress = nextProgress;
    const targetX = 40 + Math.max(0, this.scale.width - 80) * this.dungeonProgress;

    if (this.tweens) this.tweens.killTweensOf(this.player);
    const movement = targetX - startX;
    if (Math.abs(movement) < 1) {
      this.playIdle();
      this.drawDungeon();
      return;
    }

    const direction = movement < 0 ? 'west' : 'east';
    const animationKey = `dungeon-player-run-${direction}`;
    const fallbackAnimation = this.textures.exists('dungeon-player-walk')
      ? 'dungeon-player-walk'
      : 'dungeon-player-walk-placeholder';
    this.player.play(this.anims.exists(animationKey) ? animationKey : fallbackAnimation);
    this.tweens.add({
      targets: this.player,
      x: targetX,
      duration: Math.max(180, Math.abs(targetX - startX) * 12),
      ease: 'Sine.easeInOut',
      onComplete: () => this.playIdle()
    });
    this.drawDungeon(false);
  }

  flashRed() { this.cameras.main.flash(350, 255, 40, 70, false); }
  flashGreen() { this.cameras.main.flash(400, 0, 190, 140, false); }
}
