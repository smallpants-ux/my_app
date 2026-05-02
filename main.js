import * as THREE from 'three';

/**
 * Mood Palette Journal - Main Application Logic
 * Handles navigation, state management, and Three.js visuals.
 */

class MoodApp {
    constructor() {
        this.views = ['home-view', 'journal-view', 'abstract-view', 'calendar-view'];
        this.currentView = 'home-view';
        this.mood = 'calm';
        
        this.moodColors = {
            joy: new THREE.Color(0xffe066),
            sadness: new THREE.Color(0x4dabf7),
            anger: new THREE.Color(0xff6b6b),
            calm: new THREE.Color(0x96f2d7),
            fear: new THREE.Color(0xb197fc)
        };

        this.init();
    }

    init() {
        // DOM Elements
        this.elements = {
            navHome: document.getElementById('nav-home'),
            navCalendar: document.getElementById('nav-calendar'),
            startBtn: document.getElementById('start-journaling'),
            finishBtn: document.getElementById('finish-journal'),
            saveBtn: document.getElementById('save-entry'),
            backBtn: document.getElementById('back-to-editor'),
            downloadBtn: document.getElementById('download-art'),
            journalInput: document.getElementById('journal-input'),
            moodLabel: document.getElementById('mood-label'),
            canvas: document.getElementById('canvas')
        };

        this.initThreeJS();
        this.setupEventListeners();
        this.updateView();
    }

    initThreeJS() {
        const canvas = this.elements.canvas;
        if (!canvas) return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        this.renderer = new THREE.WebGLRenderer({ 
            canvas, 
            antialias: true, 
            preserveDrawingBuffer: true 
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);

        const geometry = new THREE.PlaneGeometry(2, 2);
        this.material = new THREE.ShaderMaterial({
            uniforms: {
                u_time: { value: 0 },
                u_color1: { value: this.moodColors.calm.clone() },
                u_color2: { value: new THREE.Color(0xffffff) },
                u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
            },
            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform float u_time;
                uniform vec3 u_color1;
                uniform vec3 u_color2;
                uniform vec2 u_resolution;
                varying vec2 vUv;

                float noise(vec2 p) {
                    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
                }

                void main() {
                    vec2 st = gl_FragCoord.xy / u_resolution.xy;
                    float d1 = distance(st, vec2(0.5 + sin(u_time * 0.4) * 0.3, 0.5 + cos(u_time * 0.3) * 0.3));
                    float d2 = distance(st, vec2(0.5 + cos(u_time * 0.5) * 0.2, 0.5 + sin(u_time * 0.4) * 0.2));
                    
                    vec3 color = mix(u_color1, u_color2, d1 * 0.5 + d2 * 0.5);
                    color += noise(vUv * 400.0) * 0.04;

                    gl_FragColor = vec4(color, 1.0);
                }
            `
        });

        const mesh = new THREE.Mesh(geometry, this.material);
        this.scene.add(mesh);

        const animate = (time) => {
            this.material.uniforms.u_time.value = time * 0.001;
            this.renderer.render(this.scene, this.camera);
            this.requestID = requestAnimationFrame(animate);
        };
        animate(0);

        window.addEventListener('resize', () => {
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.material.uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
        });
    }

    setupEventListeners() {
        this.elements.navHome.addEventListener('click', () => this.switchView('home-view'));
        this.elements.navCalendar.addEventListener('click', () => this.switchView('calendar-view'));
        this.elements.startBtn.addEventListener('click', () => this.switchView('journal-view'));
        
        this.elements.finishBtn.addEventListener('click', () => {
            this.switchView('abstract-view');
        });

        if (this.elements.saveBtn) {
            this.elements.saveBtn.addEventListener('click', () => {
                alert('일기가 저장되었습니다 (시뮬레이션)');
                this.switchView('home-view');
            });
        }

        this.elements.backBtn.addEventListener('click', () => this.switchView('journal-view'));

        this.elements.downloadBtn.addEventListener('click', () => {
            const link = document.createElement('a');
            link.download = `mood-art-${new Date().toISOString().slice(0, 10)}.png`;
            link.href = this.renderer.domElement.toDataURL();
            link.click();
        });

        let timeout;
        this.elements.journalInput.addEventListener('input', (e) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                this.analyzeSentiment(e.target.value);
            }, 500);
        });
    }

    switchView(viewId) {
        if (!this.views.includes(viewId)) return;
        this.currentView = viewId;
        this.updateView();
    }

    updateView() {
        this.views.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.toggle('active', id === this.currentView);
        });

        if (this.currentView === 'calendar-view') {
            this.renderCalendar();
        }
    }

    analyzeSentiment(text) {
        if (!text.trim()) {
            this.elements.moodLabel.textContent = '글을 기다리고 있어요...';
            return;
        }

        const keywords = {
            joy: ['행복', '기쁨', '좋다', '사랑', '감사', 'joy', 'happy', 'love'],
            sadness: ['슬픔', '우울', '눈물', '힘들다', 'sad', 'blue', 'lonely'],
            anger: ['화남', '짜증', '분노', '스트레스', 'angry', 'mad', 'stress'],
            fear: ['무섭다', '두렵다', '불안', 'scared', 'fear', 'anxious'],
            calm: ['평온', '차분', '여유', 'calm', 'peace', 'relax']
        };

        let counts = { joy: 0, sadness: 0, anger: 0, fear: 0, calm: 0 };
        let found = false;

        for (const [mood, list] of Object.entries(keywords)) {
            list.forEach(word => {
                if (text.includes(word)) {
                    counts[mood]++;
                    found = true;
                }
            });
        }

        const mood = found 
            ? Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b)
            : 'calm';
        
        this.applyMood(mood);
    }

    applyMood(mood) {
        this.mood = mood;
        const targetColor = this.moodColors[mood];
        
        // Lerp color in shader (simplified simulation)
        if (this.material) {
            this.material.uniforms.u_color1.value.copy(targetColor);
        }

        this.elements.moodLabel.textContent = `현재 감정: ${mood.toUpperCase()}`;
    }

    renderCalendar() {
        const grid = document.getElementById('calendar-grid');
        if (!grid) return;
        grid.innerHTML = '';
        for (let i = 1; i <= 31; i++) {
            const day = document.createElement('div');
            day.style.cssText = `
                aspect-ratio: 1;
                background: var(--glass-bg);
                backdrop-filter: var(--glass-blur);
                border: 1px solid var(--glass-border);
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.8rem;
                color: var(--text-secondary);
            `;
            day.textContent = i;
            grid.appendChild(day);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new MoodApp();
});
