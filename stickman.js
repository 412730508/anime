// 火柴人角色類別
class StickMan {
    constructor(x, y, scale = 1, name = '') {
        this.x = x;
        this.y = y;
        this.scale = scale;
        this.name = name;
        this.headRadius = 15 * scale;
        this.bodyLength = 50 * scale;
        this.armLength = 35 * scale;
        this.legLength = 40 * scale;
        
        // 動畫參數
        this.armAngle = 0;
        this.legAngle = 0;
        this.headTilt = 0;
        this.bodyTilt = 0;
        
        // 動作狀態
        this.isWalking = false;
        this.isBowing = false;
        this.isGesturing = false;
        this.emotion = 'neutral'; // neutral, happy, angry, sad
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.bodyTilt);
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 3 * this.scale;
        ctx.lineCap = 'round';
        
        // 頭部
        ctx.beginPath();
        ctx.arc(0, -this.bodyLength - this.headRadius, this.headRadius, 0, Math.PI * 2);
        ctx.stroke();
        
        // 表情
        this.drawFace(ctx);
        
        // 身體
        ctx.beginPath();
        ctx.moveTo(0, -this.bodyLength);
        ctx.lineTo(0, 0);
        ctx.stroke();
        
        // 手臂
        this.drawArms(ctx);
        
        // 腿部
        this.drawLegs(ctx);
        
        ctx.restore();
        
        // 名字標籤
        if (this.name) {
            ctx.fillStyle = '#34495e';
            ctx.font = `${12 * this.scale}px "Microsoft JhengHei"`;
            ctx.textAlign = 'center';
            ctx.fillText(this.name, this.x, this.y + 60 * this.scale);
        }
    }
    
    drawFace(ctx) {
        const headY = -this.bodyLength - this.headRadius;
        ctx.fillStyle = '#2c3e50';
        
        // 眼睛
        ctx.beginPath();
        ctx.arc(-5 * this.scale, headY - 2 * this.scale, 2 * this.scale, 0, Math.PI * 2);
        ctx.arc(5 * this.scale, headY - 2 * this.scale, 2 * this.scale, 0, Math.PI * 2);
        ctx.fill();
        
        // 嘴巴依據情緒
        ctx.beginPath();
        ctx.lineWidth = 2 * this.scale;
        if (this.emotion === 'happy') {
            ctx.arc(0, headY + 2 * this.scale, 6 * this.scale, 0.2, Math.PI - 0.2);
        } else if (this.emotion === 'angry') {
            ctx.moveTo(-6 * this.scale, headY + 8 * this.scale);
            ctx.lineTo(6 * this.scale, headY + 8 * this.scale);
        } else if (this.emotion === 'sad') {
            ctx.arc(0, headY + 12 * this.scale, 6 * this.scale, Math.PI + 0.2, -0.2);
        } else {
            ctx.moveTo(-5 * this.scale, headY + 5 * this.scale);
            ctx.lineTo(5 * this.scale, headY + 5 * this.scale);
        }
        ctx.stroke();
    }
    
    drawArms(ctx) {
        ctx.beginPath();
        // 左臂
        ctx.moveTo(0, -this.bodyLength * 0.7);
        ctx.lineTo(
            -Math.sin(this.armAngle) * this.armLength,
            -this.bodyLength * 0.7 + Math.cos(this.armAngle) * this.armLength
        );
        
        // 右臂
        ctx.moveTo(0, -this.bodyLength * 0.7);
        ctx.lineTo(
            Math.sin(this.armAngle) * this.armLength,
            -this.bodyLength * 0.7 + Math.cos(this.armAngle) * this.armLength
        );
        ctx.stroke();
    }
    
    drawLegs(ctx) {
        ctx.beginPath();
        // 左腿
        ctx.moveTo(0, 0);
        ctx.lineTo(
            -Math.sin(this.legAngle) * this.legLength,
            Math.cos(this.legAngle) * this.legLength
        );
        
        // 右腿
        ctx.moveTo(0, 0);
        ctx.lineTo(
            Math.sin(this.legAngle) * this.legLength,
            Math.cos(this.legAngle) * this.legLength
        );
        ctx.stroke();
    }
    
    // 動畫動作
    walk(speed = 0.1) {
        this.isWalking = true;
        this.armAngle = Math.sin(Date.now() * speed) * 0.5;
        this.legAngle = Math.sin(Date.now() * speed) * 0.3;
    }
    
    bow() {
        this.isBowing = true;
        this.bodyTilt = 0.3;
    }
    
    stand() {
        this.isWalking = false;
        this.isBowing = false;
        this.armAngle = 0;
        this.legAngle = 0;
        this.bodyTilt = 0;
    }
    
    gesture() {
        this.armAngle = -0.8;
    }
    
    moveTo(targetX, targetY, speed = 2) {
        const dx = targetX - this.x;
        const dy = targetY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > speed) {
            this.x += (dx / distance) * speed;
            this.y += (dy / distance) * speed;
            this.walk();
            return false;
        } else {
            this.x = targetX;
            this.y = targetY;
            this.stand();
            return true;
        }
    }
    
    setEmotion(emotion) {
        this.emotion = emotion;
    }
}

// 場景元素繪製函數
const SceneElements = {
    // 繪製書院講堂
    drawLectureHall(ctx, width, height) {
        // 背景
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, '#f5e6d3');
        gradient.addColorStop(1, '#d4c5b0');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        // 木質地板
        ctx.fillStyle = '#8b6f47';
        ctx.fillRect(0, height - 100, width, 100);
        
        // 地板紋理
        ctx.strokeStyle = '#6b5437';
        ctx.lineWidth = 2;
        for (let i = 0; i < width; i += 50) {
            ctx.beginPath();
            ctx.moveTo(i, height - 100);
            ctx.lineTo(i, height);
            ctx.stroke();
        }
        
        // 講壇
        ctx.fillStyle = '#a0826d';
        ctx.fillRect(width / 2 - 100, height - 200, 200, 100);
        ctx.strokeStyle = '#6b5437';
        ctx.lineWidth = 3;
        ctx.strokeRect(width / 2 - 100, height - 200, 200, 100);
        
        // 牌匾
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(width / 2 - 150, 50, 300, 80);
        ctx.strokeStyle = '#654321';
        ctx.lineWidth = 5;
        ctx.strokeRect(width / 2 - 150, 50, 300, 80);
        
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 36px "Microsoft JhengHei"';
        ctx.textAlign = 'center';
        ctx.fillText('露義書院', width / 2, 100);
        
        // 窗戶
        for (let i = 0; i < 3; i++) {
            const x = 100 + i * 400;
            ctx.fillStyle = '#87ceeb';
            ctx.fillRect(x, 200, 120, 150);
            ctx.strokeStyle = '#654321';
            ctx.lineWidth = 4;
            ctx.strokeRect(x, 200, 120, 150);
            
            // 窗格
            ctx.beginPath();
            ctx.moveTo(x + 60, 200);
            ctx.lineTo(x + 60, 350);
            ctx.moveTo(x, 275);
            ctx.lineTo(x + 120, 275);
            ctx.stroke();
        }
    },
    
    // 繪製書舍
    drawStudyRoom(ctx, width, height) {
        // 夜色背景
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, '#1a1a2e');
        gradient.addColorStop(1, '#2d3561');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        // 地板
        ctx.fillStyle = '#4a4a4a';
        ctx.fillRect(0, height - 100, width, 100);
        
        // 書桌
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(width / 2 - 200, height - 250, 400, 20);
        ctx.fillRect(width / 2 - 190, height - 250, 20, 150);
        ctx.fillRect(width / 2 + 170, height - 250, 20, 150);
        
        // 書籍
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = ['#8b4513', '#a0522d', '#6b4423'][i % 3];
            ctx.fillRect(width / 2 - 150 + i * 40, height - 270, 30, 40);
            ctx.strokeStyle = '#3e2723';
            ctx.lineWidth = 2;
            ctx.strokeRect(width / 2 - 150 + i * 40, height - 270, 30, 40);
        }
        
        // 蠟燭光暈
        const glowGradient = ctx.createRadialGradient(width / 2, height - 220, 0, width / 2, height - 220, 150);
        glowGradient.addColorStop(0, 'rgba(255, 223, 0, 0.3)');
        glowGradient.addColorStop(1, 'rgba(255, 223, 0, 0)');
        ctx.fillStyle = glowGradient;
        ctx.fillRect(0, 0, width, height);
        
        // 蠟燭
        ctx.fillStyle = '#fff8dc';
        ctx.fillRect(width / 2 - 10, height - 250, 20, 30);
        
        // 火焰
        ctx.beginPath();
        ctx.moveTo(width / 2, height - 270);
        ctx.bezierCurveTo(
            width / 2 - 10, height - 260,
            width / 2 - 10, height - 250,
            width / 2, height - 220
        );
        ctx.bezierCurveTo(
            width / 2 + 10, height - 250,
            width / 2 + 10, height - 260,
            width / 2, height - 270
        );
        const flameGradient = ctx.createLinearGradient(0, height - 270, 0, height - 220);
        flameGradient.addColorStop(0, '#ff6b00');
        flameGradient.addColorStop(0.5, '#ffa500');
        flameGradient.addColorStop(1, '#ffff00');
        ctx.fillStyle = flameGradient;
        ctx.fill();
        
        // 月光從窗戶灑入
        ctx.fillStyle = 'rgba(200, 220, 255, 0.1)';
        ctx.beginPath();
        ctx.moveTo(50, 100);
        ctx.lineTo(200, 100);
        ctx.lineTo(300, height - 100);
        ctx.lineTo(100, height - 100);
        ctx.fill();
    },
    
    // 繪製庭院
    drawCourtyard(ctx, width, height) {
        // 夜空
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, '#0a0e27');
        gradient.addColorStop(1, '#1a2456');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        // 星星
        ctx.fillStyle = 'white';
        for (let i = 0; i < 50; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height * 0.6;
            const size = Math.random() * 2;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 月亮
        ctx.fillStyle = '#f4f1de';
        ctx.beginPath();
        ctx.arc(width - 150, 100, 50, 0, Math.PI * 2);
        ctx.fill();
        
        // 地面
        ctx.fillStyle = '#3a5f3a';
        ctx.fillRect(0, height - 150, width, 150);
        
        // 石板路
        ctx.fillStyle = '#808080';
        for (let i = 0; i < 8; i++) {
            ctx.fillRect(width / 2 - 50 + (i % 2) * 10, height - 140 + i * 20, 100, 15);
        }
        
        // 燈籠
        for (let i = 0; i < 3; i++) {
            const x = 200 + i * 400;
            // 燈籠光暈
            const lanternGlow = ctx.createRadialGradient(x, 180, 0, x, 180, 80);
            lanternGlow.addColorStop(0, 'rgba(255, 100, 100, 0.4)');
            lanternGlow.addColorStop(1, 'rgba(255, 100, 100, 0)');
            ctx.fillStyle = lanternGlow;
            ctx.fillRect(x - 80, 100, 160, 160);
            
            // 燈籠
            ctx.fillStyle = '#ff4444';
            ctx.beginPath();
            ctx.ellipse(x, 180, 30, 40, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#8b0000';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // 吊線
            ctx.strokeStyle = '#654321';
            ctx.beginPath();
            ctx.moveTo(x, 100);
            ctx.lineTo(x, 140);
            ctx.stroke();
        }
    },
    
    // 繪製對話框
    drawDialogBox(ctx, text, x, y, width = 400) {
        // 對話框背景
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 3;
        
        const lines = this.wrapText(ctx, text, width - 40);
        const boxHeight = lines.length * 30 + 40;
        
        // 圓角矩形
        this.roundRect(ctx, x - width / 2, y - boxHeight - 20, width, boxHeight, 15);
        ctx.fill();
        ctx.stroke();
        
        // 小三角指示
        ctx.beginPath();
        ctx.moveTo(x - 10, y - 20);
        ctx.lineTo(x + 10, y - 20);
        ctx.lineTo(x, y);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.fill();
        ctx.strokeStyle = '#2c3e50';
        ctx.stroke();
        
        // 文字
        ctx.fillStyle = '#2c3e50';
        ctx.font = '18px "Microsoft JhengHei"';
        ctx.textAlign = 'left';
        lines.forEach((line, i) => {
            ctx.fillText(line, x - width / 2 + 20, y - boxHeight + 30 + i * 30);
        });
    },
    
    // 繪製旁白字幕
    drawNarration(ctx, text, y, width) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, y - 40, width, 80);
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px "Microsoft JhengHei"';
        ctx.textAlign = 'center';
        ctx.fillText(text, width / 2, y + 10);
    },
    
    // 工具函數：文字換行
    wrapText(ctx, text, maxWidth) {
        const words = text.split('');
        const lines = [];
        let currentLine = '';
        
        for (let word of words) {
            const testLine = currentLine + word;
            const metrics = ctx.measureText(testLine);
            
            if (metrics.width > maxWidth && currentLine !== '') {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        }
        lines.push(currentLine);
        return lines;
    },
    
    // 工具函數：圓角矩形
    roundRect(ctx, x, y, width, height, radius) {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }
};
