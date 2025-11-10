// 動畫主控制器
class AnimationController {
    constructor() {
        this.canvas = document.getElementById('stage');
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        // 時間控制
        this.startTime = null;
        this.currentTime = 0;
        this.isPlaying = false;
        this.isPaused = false;
        this.currentAct = 1;
        this.currentSceneIndex = 0;
        
        // 角色
        this.characters = {};
        this.initCharacters();
        
        // 場景腳本
        this.scenes = {
            1: SceneScripts.act1,
            2: SceneScripts.act2,
            3: SceneScripts.act3
        };
        
        this.totalDuration = this.calculateTotalDuration();
        
        // 當前對話
        this.currentDialog = null;
        this.currentNarration = null;
        this.currentBackground = 'lectureHall';
        
        // 控制按鈕
        this.setupControls();
        
        // 隱藏載入畫面
        setTimeout(() => {
            document.getElementById('loading').style.display = 'none';
        }, 1000);
    }
    
    initCharacters() {
        // 初始化角色
        this.characters = {
            '黃挺偉': new StickMan(600, 450, 1.2, '黃挺偉'),
            '周葉皮言洋': new StickMan(300, 500, 1.1, '周葉皮言洋'),
            '露宜': new StickMan(450, 550, 1, '露宜'),
            '鹿竹': new StickMan(750, 550, 1, '鹿竹'),
            '阿莓': new StickMan(200, 580, 0.9, '阿莓'),
            '金城武': new StickMan(100, 300, 0.8, '金城武')
        };
        
        // 初始位置（幕外）
        this.characters['黃挺偉'].y = -100;
        this.characters['周葉皮言洋'].x = -100;
        this.characters['露宜'].x = -100;
        this.characters['鹿竹'].x = this.width + 100;
        this.characters['阿莓'].x = -100;
        this.characters['金城武'].x = -100;
    }
    
    calculateTotalDuration() {
        let total = 0;
        for (let act in this.scenes) {
            const actScenes = this.scenes[act];
            if (actScenes.length > 0) {
                const lastScene = actScenes[actScenes.length - 1];
                total += lastScene.time + lastScene.duration;
            }
        }
        return total + 6000; // 加上幕間休息
    }
    
    setupControls() {
        const playBtn = document.getElementById('playBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        const restartBtn = document.getElementById('restartBtn');
        
        playBtn.addEventListener('click', () => this.play());
        pauseBtn.addEventListener('click', () => this.pause());
        restartBtn.addEventListener('click', () => this.restart());
        
        // 點擊畫布播放/暫停
        this.canvas.addEventListener('click', () => {
            if (this.isPlaying) {
                this.pause();
            } else {
                this.play();
            }
        });
    }
    
    play() {
        if (!this.isPlaying) {
            this.isPlaying = true;
            this.isPaused = false;
            if (!this.startTime) {
                this.startTime = Date.now();
            } else {
                // 繼續播放
                this.startTime = Date.now() - this.currentTime;
            }
            this.animate();
        }
    }
    
    pause() {
        this.isPlaying = false;
        this.isPaused = true;
    }
    
    restart() {
        this.isPlaying = false;
        this.isPaused = false;
        this.startTime = null;
        this.currentTime = 0;
        this.currentAct = 1;
        this.currentSceneIndex = 0;
        this.currentDialog = null;
        this.currentNarration = null;
        this.initCharacters();
        this.draw();
    }
    
    animate() {
        if (!this.isPlaying) return;
        
        this.currentTime = Date.now() - this.startTime;
        
        // 更新時間軸顯示
        this.updateTimeline();
        
        // 判斷當前幕數
        this.updateCurrentAct();
        
        // 更新場景
        this.updateScene();
        
        // 繪製
        this.draw();
        
        // 檢查是否結束
        if (this.currentTime >= this.totalDuration) {
            this.isPlaying = false;
            return;
        }
        
        requestAnimationFrame(() => this.animate());
    }
    
    updateCurrentAct() {
        const act1Duration = this.getActDuration(1);
        const act2Duration = this.getActDuration(2);
        
        if (this.currentTime < act1Duration) {
            this.currentAct = 1;
        } else if (this.currentTime < act1Duration + 3000 + act2Duration) {
            this.currentAct = 2;
        } else {
            this.currentAct = 3;
        }
    }
    
    getActDuration(actNumber) {
        const actScenes = this.scenes[actNumber];
        if (actScenes.length === 0) return 0;
        const lastScene = actScenes[actScenes.length - 1];
        return lastScene.time + lastScene.duration;
    }
    
    getActStartTime(actNumber) {
        if (actNumber === 1) return 0;
        let time = 0;
        for (let i = 1; i < actNumber; i++) {
            time += this.getActDuration(i) + 3000; // 加上幕間休息
        }
        return time;
    }
    
    updateScene() {
        const actStartTime = this.getActStartTime(this.currentAct);
        const relativeTime = this.currentTime - actStartTime;
        const currentScenes = this.scenes[this.currentAct];
        
        this.currentDialog = null;
        this.currentNarration = null;
        
        // 找出當前應該顯示的場景
        for (let scene of currentScenes) {
            if (relativeTime >= scene.time && relativeTime < scene.time + scene.duration) {
                if (scene.type === 'dialog') {
                    this.currentDialog = scene;
                    // 更新角色狀態
                    const char = this.characters[scene.character];
                    if (char) {
                        char.setEmotion(scene.emotion);
                        if (scene.action === 'gesture') {
                            char.gesture();
                        } else if (scene.action === 'bow') {
                            char.bow();
                        } else if (scene.action === 'walk') {
                            char.walk();
                        } else {
                            char.stand();
                        }
                    }
                } else if (scene.type === 'narration') {
                    this.currentNarration = scene.text;
                    if (scene.background) {
                        this.currentBackground = scene.background;
                    }
                }
            }
        }
        
        // 角色入場動畫
        this.updateCharacterPositions(relativeTime);
    }
    
    updateCharacterPositions(relativeTime) {
        // 根據當前幕數和場景調整角色位置
        const actScenes = this.scenes[this.currentAct];
        
        for (let scene of actScenes) {
            if (scene.type === 'dialog' && relativeTime >= scene.time - 1000 && relativeTime < scene.time + scene.duration) {
                const char = this.characters[scene.character];
                if (char && scene.position) {
                    // 平滑移動到目標位置
                    if (Math.abs(char.x - scene.position.x) > 5 || Math.abs(char.y - scene.position.y) > 5) {
                        char.moveTo(scene.position.x, scene.position.y, 3);
                    }
                }
            }
        }
    }
    
    draw() {
        // 清除畫布
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // 繪製背景
        this.drawBackground();
        
        // 繪製角色
        for (let name in this.characters) {
            const char = this.characters[name];
            // 只繪製在畫面內的角色
            if (char.x >= -50 && char.x <= this.width + 50 && char.y >= -100 && char.y <= this.height + 50) {
                char.draw(this.ctx);
            }
        }
        
        // 繪製對話框
        if (this.currentDialog) {
            const char = this.characters[this.currentDialog.character];
            if (char) {
                SceneElements.drawDialogBox(
                    this.ctx,
                    this.currentDialog.text,
                    char.x,
                    char.y - 100,
                    500
                );
            }
        }
        
        // 繪製旁白
        if (this.currentNarration) {
            SceneElements.drawNarration(this.ctx, this.currentNarration, this.height / 2, this.width);
        }
        
        // 繪製幕數標題
        this.drawActTitle();
    }
    
    drawBackground() {
        switch (this.currentBackground) {
            case 'lectureHall':
                SceneElements.drawLectureHall(this.ctx, this.width, this.height);
                break;
            case 'studyRoom':
                SceneElements.drawStudyRoom(this.ctx, this.width, this.height);
                break;
            case 'courtyard':
                SceneElements.drawCourtyard(this.ctx, this.width, this.height);
                break;
        }
    }
    
    drawActTitle() {
        const actStartTime = this.getActStartTime(this.currentAct);
        const relativeTime = this.currentTime - actStartTime;
        
        // 只在幕開始的前3秒顯示
        if (relativeTime < 3000) {
            const alpha = relativeTime < 1000 ? relativeTime / 1000 : 
                         relativeTime > 2000 ? (3000 - relativeTime) / 1000 : 1;
            
            this.ctx.save();
            this.ctx.globalAlpha = alpha;
            
            // 半透明黑色背景
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            this.ctx.fillRect(0, 0, this.width, this.height);
            
            // 幕數標題
            this.ctx.fillStyle = 'white';
            this.ctx.font = 'bold 48px "Microsoft JhengHei"';
            this.ctx.textAlign = 'center';
            
            const actTitles = {
                1: '第一幕：講壇之爭',
                2: '第二幕：夜誦與倦心',
                3: '第三幕：誰之學問為滿？'
            };
            
            this.ctx.fillText(actTitles[this.currentAct], this.width / 2, this.height / 2);
            
            this.ctx.restore();
        }
    }
    
    updateTimeline() {
        const timeline = document.getElementById('timeline');
        const current = this.formatTime(this.currentTime);
        const total = this.formatTime(this.totalDuration);
        timeline.textContent = `${current} / ${total}`;
    }
    
    formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

// 初始化動畫
let animation;
window.addEventListener('load', () => {
    animation = new AnimationController();
    animation.draw();
});
