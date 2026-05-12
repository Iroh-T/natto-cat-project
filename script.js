// --- ДИНАМИЧЕСКИЙ CSS ДЛЯ ЗМЕЙ, БОССА, ДИАЛОГА, УКУСА И НОВЫХ ФИЧ ---
if (!document.getElementById('snake-styles')) {
    let style = document.createElement('style'); style.id = 'snake-styles';
    style.innerHTML = `
        .snake-head { width: 36px; height: 36px; background-color: #2ecc71; border-radius: 12px 12px 4px 4px; position: absolute; z-index: 10; transition: left 0.1s linear, top 0.1s linear, transform 0.1s linear; display:flex; justify-content:center; align-items:flex-start; margin: 2px; box-shadow: inset 0 0 8px rgba(0,0,0,0.2);}
        .snake-head::before, .snake-head::after { content: ''; width: 6px; height: 6px; background: #000; border-radius: 50%; margin-top: 6px; box-shadow: 0 0 2px #fff; }
        .snake-head::before { margin-right: 4px; }
        .snake-tail { width: 28px; height: 28px; background-color: #27ae60; border-radius: 50%; position: absolute; z-index: 9; transition: left 0.1s linear, top 0.1s linear; margin: 6px; box-shadow: inset 0 0 10px rgba(0,0,0,0.4); }
        .great-snake-head { width: 50px; height: 50px; background-color: #1abc9c; border-radius: 12px; position: absolute; z-index: 20; transition: left 0.1s linear, top 0.1s linear; box-shadow: 0 0 15px #1abc9c; }
        .great-snake-head::before, .great-snake-head::after { content: ''; position: absolute; width: 10px; height: 10px; background: #fff; border-radius: 50%; top: 10px; box-shadow: inset 0 0 5px #000; }
        .great-snake-head::before { left: 10px; } .great-snake-head::after { right: 10px; }
        .great-snake-body { width: 40px; height: 40px; background-color: #16a085; border-radius: 50%; position: absolute; z-index: 19; transition: left 0.1s linear, top 0.1s linear; margin: 5px; box-shadow: inset 0 0 10px rgba(0,0,0,0.5); }
        .rabbit.dark-green { background-color: #1e824c; box-shadow: 0 0 10px rgba(30, 130, 76, 0.8); }
        .rabbit.dark-green::before, .rabbit.dark-green::after { background-color: #1e824c; }
        #dialog-box { position: absolute; top: 10%; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.85); border: 3px solid #27ae60; padding: 25px; color: white; z-index: 2000; text-align: center; border-radius: 15px; font-size: 24px; font-family: sans-serif; text-shadow: 1px 1px 2px #000; }
        
        .bite-effect { position: absolute; width: 60px; height: 60px; z-index: 100; pointer-events: none; }
        .bite-effect::before, .bite-effect::after { content: ''; position: absolute; width: 100%; height: 30px; background-image: linear-gradient(to bottom, transparent, #fff); border-top: 4px solid #fff; border-radius: 50% 50% 0 0; filter: drop-shadow(0 0 10px #e74c3c); animation: chomp-top 0.4s ease-in forwards; left:0; top:-10px; }
        .bite-effect::after { background-image: linear-gradient(to top, transparent, #fff); border-top: none; border-bottom: 4px solid #fff; border-radius: 0 0 50% 50%; top: 40px; animation: chomp-bot 0.4s ease-in forwards; }
        @keyframes chomp-top { 0% { transform: translateY(-40px); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(0px); opacity: 0; } }
        @keyframes chomp-bot { 0% { transform: translateY(40px); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(0px); opacity: 0; } }
        
        .player-biting { animation: player-lunge 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) forwards !important; z-index: 100 !important; }
        @keyframes player-lunge { 0% { transform: scale(1); } 50% { transform: scale(1.4); filter: drop-shadow(0 0 20px #e74c3c) brightness(1.5); } 100% { transform: scale(1); } }

        /* Элементы: Подушка, Синий портал, Вода, Пар */
        .pillow { width: 36px; height: 36px; background-color: #e056fd; border-radius: 8px; position: absolute; z-index: 4; box-shadow: 0 0 10px #be2edd; transition: 0.3s; margin: 2px; }
        .pillow.lit { background-color: #f6e58d; box-shadow: 0 0 20px #f9ca24, 0 0 40px #f0932b; animation: pulse-berry 1s infinite alternate; }
        .portal.blue-portal { background: radial-gradient(circle, #3498db, #2980b9, #2c3e50); box-shadow: 0 0 20px #3498db; }
        .water { width: 40px; height: 40px; background-color: rgba(52, 152, 219, 0.7); position: absolute; z-index: 5; transition: top 0.1s linear, left 0.1s linear; box-shadow: inset 0 0 10px rgba(255,255,255,0.3); border-radius: 4px; }
        .steam { width: 40px; height: 40px; background-color: rgba(236, 240, 241, 0.8); position: absolute; z-index: 12; border-radius: 50%; animation: flash-attack 0.5s ease-out; }
        
        /* Эффекты абилок */
        .smoke-cloud { width: 40px; height: 40px; background-color: rgba(189, 195, 199, 0.7); position: absolute; z-index: 25; border-radius: 10px; animation: pulse 2s infinite alternate; }
        .poison-cloud { width: 40px; height: 40px; background-color: rgba(155, 89, 182, 0.8); position: absolute; z-index: 25; border-radius: 10px; animation: flash-attack 0.5s ease-out; }
        .laser-beam { position: absolute; background-color: #f1c40f; z-index: 30; box-shadow: 0 0 15px #f39c12; transition: opacity 0.2s; border-radius: 5px; }
        .mega-boom { position: absolute; background: radial-gradient(circle, #e74c3c, transparent); z-index: 35; border-radius: 50%; animation: flash-attack 0.4s ease-out forwards; }
        .blue-boom { position: absolute; background: radial-gradient(circle, #3498db, transparent); width: 120px; height: 120px; transform: translate(-40px, -40px); z-index: 35; border-radius: 50%; animation: flash-attack 0.3s ease-out forwards; }
        .boom { position: absolute; background: radial-gradient(circle, #e67e22, transparent); width: 80px; height: 80px; transform: translate(-20px, -20px); z-index: 35; border-radius: 50%; animation: flash-attack 0.3s ease-out forwards; }
        @keyframes flash-attack { 0% { transform: scale(0.5); opacity: 1; } 100% { transform: scale(1.2); opacity: 0; } }
    `;
    document.head.appendChild(style);
}

let wildDesc = document.querySelector('#select-wild p');
if (wildDesc) wildDesc.innerHTML = 'Сп. 1: Взрыв (1 🌶️)<br>Сп. 2: Поедание (2 🌶️)';
let capyDesc = document.querySelector('#select-coffeebara p');
if (capyDesc) capyDesc.innerHTML = 'Сп. 1: Кофе (1 🌶️)<br>Пассивка: Беск. ХП от кофе';
// ---------------------------------

const modeSelect = document.getElementById('mode-select');
const menu = document.getElementById('menu');
const gameArea = document.getElementById('game-area');
let board = document.getElementById('game-board'); 
const cameraView = document.getElementById('camera-view'); 
const scoreElement = document.getElementById('score');
const ammoElement = document.getElementById('ammo');
const menuStatus = document.getElementById('menu-status');
const bossUI = document.getElementById('boss-ui');
const bossHpFill = document.getElementById('boss-hp-fill');
const bossTitleCard = document.getElementById('boss-title-card');

const step = 40;
const ROOM_WIDTH = 25;
const NUM_PROC_ROOMS = 3; 
let cols = (ROOM_WIDTH * NUM_PROC_ROOMS) + 20; 
const rows = 15; 

board.style.width = (cols * step) + 'px';
board.style.height = (rows * step) + 'px';

let score = 0;
let abilityAmmo = 0; 
let grid = []; 
let candies = []; 
let peppers = []; 
let rabbits = [];
let snakes = []; 
let rocks = []; 
let coffees = []; 
let phantoms = []; 
let activeSmokes = []; 
let activePoisons = [];
let waters = []; 

// МЕТРОИДВАНИЯ: Переменные сохранения
let roomsState = {};
let currentRoomName = null;
let respawnPoint = null;

let portal = { x: 0, y: 0, element: null, active: false, isEscape: false, isSnakePhase: false, isGreatSnakePhase: false, isFinalMazePhase: false, isLakePhase: false };
let bluePortal = { x: 0, y: 0, active: false, element: null, targetFunc: null };
let goldenBerry = { x: 0, y: 0, element: null, active: false };
let pillow = { x: 0, y: 0, active: false, element: null, isLit: false }; 

let cameraX = 0; let cameraY = 0;
let keysHeld = {}; 

let isTutorial = false; 
let biteUnlocked = false; 
let inBossRoom = false;
let isPhase1 = false;
let isSnakePhase = false;
let isGreatSnakeRoom = false;

let boss = { active: false, x: 0, y: 0, hp: 20, maxHp: 20, phase: 1, element: null, state: 'idle' };
let bossMusicTimer = null;

let alliesAccepted = false;
let dialogueActive = false;
let postBossDialogActive = false;
let alliesSpawned = false;
let bossSnakesSpawned = 0;
let greenRabbits = [];
let greatBoss = { active: false, hp: 30, maxHp: 30, phase: 1, body: [], elements: [], state: 'idle', chaseSteps: 0, allyTimer: null };

// ====== СИНТЕЗАТОР ЗВУКОВ ======
let audioCtx;
function initAudio() { if (!audioCtx) { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } }
function playSound(effect) {
    if (!audioCtx) return;
    const playTone = (f1, f2, type, dur, vol) => { let osc = audioCtx.createOscillator(); let gain = audioCtx.createGain(); osc.type = type; osc.connect(gain); gain.connect(audioCtx.destination); osc.frequency.setValueAtTime(f1, audioCtx.currentTime); if (f2) osc.frequency.exponentialRampToValueAtTime(f2, audioCtx.currentTime + dur); gain.gain.setValueAtTime(vol, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur); osc.start(); osc.stop(audioCtx.currentTime + dur); };
    const playBloop = (timeOffset, freq) => { let osc = audioCtx.createOscillator(); let gain = audioCtx.createGain(); osc.type = 'sine'; osc.connect(gain); gain.connect(audioCtx.destination); osc.frequency.setValueAtTime(freq, audioCtx.currentTime + timeOffset); osc.frequency.exponentialRampToValueAtTime(freq * 1.5, audioCtx.currentTime + timeOffset + 0.1); gain.gain.setValueAtTime(0, audioCtx.currentTime + timeOffset); gain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + timeOffset + 0.02); gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + timeOffset + 0.1); osc.start(audioCtx.currentTime + timeOffset); osc.stop(audioCtx.currentTime + timeOffset + 0.1); };
    const playNoise = (dur, type) => { let bufferSize = audioCtx.sampleRate * dur; let buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate); let data = buffer.getChannelData(0); for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1; let noise = audioCtx.createBufferSource(); noise.buffer = buffer; let filter = audioCtx.createBiquadFilter(); filter.type = (type === 'smoke') ? 'bandpass' : 'lowpass'; if (type === 'smoke') { filter.frequency.setValueAtTime(1000, audioCtx.currentTime); filter.frequency.linearRampToValueAtTime(200, audioCtx.currentTime + dur); } else if (type === 'boom' || type === 'boss_hit') { filter.frequency.setValueAtTime(800, audioCtx.currentTime); filter.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + dur); } else if (type === 'super_boom') { filter.frequency.setValueAtTime(1200, audioCtx.currentTime); filter.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + dur); } else if (type === 'dig') { filter.frequency.setValueAtTime(400, audioCtx.currentTime); filter.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + dur); } let gain = audioCtx.createGain(); let startVol = (type === 'super_boom') ? 1.0 : (type === 'boss_hit' ? 0.7 : 0.5); gain.gain.setValueAtTime(startVol, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur); noise.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination); noise.start(); noise.stop(audioCtx.currentTime + dur); };

    switch(effect) {
        case 'pew': playTone(880, 110, 'square', 0.15, 0.2); break;
        case 'super_pew': playTone(1200, 100, 'sawtooth', 0.25, 0.3); playTone(600, 50, 'square', 0.25, 0.3); break;
        case 'boom': playNoise(0.6, 'boom'); break; case 'super_boom': playNoise(1.5, 'super_boom'); break;
        case 'invis': playTone(300, 900, 'sine', 0.4, 0.3); break;
        case 'heal': playTone(440, 440, 'sine', 0.1, 0.2); setTimeout(() => playTone(554, 554, 'sine', 0.1, 0.2), 100); setTimeout(() => playTone(659, 880, 'sine', 0.3, 0.2), 200); break;
        case 'smoke': playNoise(0.8, 'smoke'); break; case 'brew': playBloop(0, 300); playBloop(0.15, 400); playBloop(0.3, 500); break; case 'dig': playNoise(0.5, 'dig'); break;
        case 'boss_hit': playTone(150, 50, 'sawtooth', 0.3, 0.5); playNoise(0.3, 'boss_hit'); break; case 'boss_beam': playTone(1200, 200, 'square', 0.3, 0.4); break; case 'boss_tp': playTone(600, 1200, 'sine', 0.2, 0.3); break; case 'boss_roar': playNoise(1.5, 'super_boom'); playTone(150, 50, 'sawtooth', 1.0, 0.5); break; 
    }
}
function speakCoffeebara() { if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); let msg = new SpeechSynthesisUtterance('кафевара'); msg.lang = 'ru-RU'; msg.pitch = 1.6; msg.rate = 1.3; msg.volume = 0.7; window.speechSynthesis.speak(msg); } }

function startBossMusic(theme = 'golden') { 
    if (!audioCtx) return; 
    let notes = []; let noteSpeed = 250; let oscType = 'square';
    if (theme === 'golden') { notes = [{f: 146.83, d: 0.15}, {f: 146.83, d: 0.15}, {f: 174.61, d: 0.15}, {f: 220.00, d: 0.3}, {f: 207.65, d: 0.3}]; } 
    else { notes = [{f: 98.00, d: 0.3}, {f: 103.83, d: 0.3}, {f: 130.81, d: 0.6}, {f: 98.00, d: 0.3}, {f: 92.50, d: 0.6}]; noteSpeed = 350; oscType = 'sawtooth'; }
    
    let pos = 0; clearInterval(bossMusicTimer); 
    bossMusicTimer = setInterval(() => { 
        if((boss.hp <= 0 && greatBoss.hp <= 0) || greatBoss.state === 'finishing' || greatBoss.state === 'dead' || greatBoss.state === 'cleared') { clearInterval(bossMusicTimer); return; } 
        let note = notes[pos]; let osc = audioCtx.createOscillator(); let gain = audioCtx.createGain(); 
        osc.type = oscType; osc.connect(gain); gain.connect(audioCtx.destination); 
        osc.frequency.setValueAtTime(note.f, audioCtx.currentTime); gain.gain.setValueAtTime(0.15, audioCtx.currentTime); 
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + note.d); 
        osc.start(); osc.stop(audioCtx.currentTime + note.d); 
        pos = (pos + 1) % notes.length; 
    }, noteSpeed); 
}

// ====== ЛОГИКА ВЫБОРА ======
let numPlayers = 1; let p1SelectedType = null; let p2SelectedType = null; let players = [];
document.getElementById('btn-tutorial').addEventListener('click', () => { initAudio(); numPlayers = 1; isTutorial = true; showCharacterSelect(); });
document.getElementById('btn-1p').addEventListener('click', () => { initAudio(); numPlayers = 1; isTutorial = false; showCharacterSelect(); });
document.getElementById('btn-2p').addEventListener('click', () => { initAudio(); numPlayers = 2; isTutorial = false; showCharacterSelect(); });

function showCharacterSelect() { modeSelect.classList.add('hidden'); menu.classList.remove('hidden'); if (isTutorial) { menuStatus.innerText = "ОБУЧЕНИЕ: Выбери героя для тренировки!"; } else if (numPlayers === 1) { menuStatus.innerText = "ОДИНОЧНАЯ ИГРА: Выбери героя (Стрелочки + E(Z), Q(X))"; } else { menuStatus.innerText = "КООПЕРАТИВ: Игрок 1(Стрелки + 2/0, 3/Ctrl) | Игрок 2(WASD + E/Z, Q/X)"; } }
document.getElementById('select-wild').addEventListener('click', () => handleCharSelect('wild')); document.getElementById('select-marsh').addEventListener('click', () => handleCharSelect('marsh')); document.getElementById('select-smoke').addEventListener('click', () => handleCharSelect('smoke')); document.getElementById('select-jiji').addEventListener('click', () => handleCharSelect('jiji')); document.getElementById('select-coffeebara').addEventListener('click', () => handleCharSelect('coffeebara')); 

function handleCharSelect(type) { if (numPlayers === 1) { p1SelectedType = type; startGame(); } else { p1SelectedType = type; checkCoopStart(); } }
function checkCoopStart() { let t1 = p1SelectedType ? p1SelectedType.toUpperCase() : "Ждет выбора..."; let t2 = p2SelectedType ? p2SelectedType.toUpperCase() : "Ждет клавишу (1-5)"; menuStatus.innerText = `Игрок 1: ${t1} | Игрок 2: ${t2}`; if (p1SelectedType && p2SelectedType) { setTimeout(startGame, 500); } }

function startGame() {
    menu.classList.add('hidden'); gameArea.classList.remove('hidden');
    if (isTutorial) biteUnlocked = true; 

    if (numPlayers === 1) { players.push(createPlayer(1, p1SelectedType, 0, 0, { up:'ArrowUp', down:'ArrowDown', left:'ArrowLeft', right:'ArrowRight', a1:['e', 'z'], a1Ru:['у', 'я'], a2:['q', 'x'], a2Ru:['й', 'ч'] })); } 
    else { players.push(createPlayer(1, p1SelectedType, 0, 0, { up:'ArrowUp', down:'ArrowDown', left:'ArrowLeft', right:'ArrowRight', a1:['2', '0'], a1Ru:[], a2:['3', 'control'], a2Ru:[] })); players.push(createPlayer(2, p2SelectedType, 0, 1, { up:'w', down:'s', left:'a', right:'d', upRu:'ц', downRu:'ы', leftRu:'ф', rightRu:'в', a1:['e', 'z'], a1Ru:['у', 'я'], a2:['q', 'x'], a2Ru:['й', 'ч'] })); }
    
    if (isTutorial) { switchRoom('tutorial', initTutorialWorld); } else { switchRoom('world0', createWorld); }

    updateHPUI(); if (!isTutorial) { spawnRabbits(); } 
    let itemsToSpawn = isTutorial ? 0 : (numPlayers === 1 ? 20 : 30); for(let i=0; i < itemsToSpawn; i++) spawnItem(); 
    drawAll(); startGravityTimer(); startRabbitTimer();
}

function updateAmmoUI() { ammoElement.innerText = Number.isInteger(abilityAmmo) ? abilityAmmo : abilityAmmo.toFixed(1); }
function updateHPUI() { let getHpStr = (p) => { let h = ""; for(let i=0; i<p.hp; i++) h += "❤️"; if (p.halfHp === 1 && (p.hp < 3 || p.type === 'coffeebara')) h += "☕"; return h || "💀"; }; document.getElementById('hp-p1').innerText = `Игрок 1: ${getHpStr(players[0])}`; if (numPlayers === 2 && players[1]) { document.getElementById('hp-p2').innerText = `Игрок 2: ${getHpStr(players[1])}`; document.getElementById('hp-p2').classList.remove('hidden'); } }

// ====== МЕТРОИДВАНИЯ: СИСТЕМА СОХРАНЕНИЯ ======
function switchRoom(roomName, initFunc) {
    if (currentRoomName) {
        roomsState[currentRoomName] = {
            grid, candies, peppers, rabbits, snakes, rocks, coffees, phantoms, activeSmokes, activePoisons, waters, greenRabbits,
            boss, greatBoss, portal, bluePortal, goldenBerry, pillow,
            htmlBoard: board, cols, rows, scoreText: scoreElement.innerText
        };
        if (board) board.style.display = 'none';
    }

    currentRoomName = roomName;

    if (roomsState[roomName]) {
        let s = roomsState[roomName];
        grid = s.grid; candies = s.candies; peppers = s.peppers; rabbits = s.rabbits; snakes = s.snakes; rocks = s.rocks;
        coffees = s.coffees; phantoms = s.phantoms; activeSmokes = s.activeSmokes; activePoisons = s.activePoisons; waters = s.waters; greenRabbits = s.greenRabbits;
        boss = s.boss; greatBoss = s.greatBoss; portal = s.portal; bluePortal = s.bluePortal; goldenBerry = s.goldenBerry; pillow = s.pillow;
        cols = s.cols;
        board = s.htmlBoard;
        board.style.display = 'block';
        scoreElement.innerText = s.scoreText;

        players.forEach(p => { if(p.hp > 0) board.appendChild(p.element); });
        drawAll();
    } else {
        if (board && currentRoomName !== 'tutorial') { board.style.display = 'none'; }
        board = document.createElement('div');
        board.id = 'game-board-' + roomName;
        board.style.position = 'absolute'; board.style.top = '0'; board.style.left = '0'; board.style.backgroundColor = '#1a2530';
        board.style.transition = 'transform 0.1s linear'; board.style.transformOrigin = '0 0';
        document.getElementById('camera-view').appendChild(board);

        grid = []; candies = []; peppers = []; rabbits = []; snakes = []; rocks = []; coffees = []; phantoms = []; activeSmokes = []; activePoisons = []; waters = []; greenRabbits = [];
        initFunc();
        players.forEach(p => { board.appendChild(p.element); });
    }
    updateCamera();
}


function takeDamage(p) {
    if (p.hp <= 0 || p.invulnerable || p.isGhostMode || p.isUnderground || p.devGodMode) return;
    p.hp--; updateHPUI();
    if (p.hp <= 0) { 
        p.element.style.display = 'none'; 
        let allDead = players.every(player => player.hp <= 0); 
        if (allDead) { 
            if (respawnPoint) {
                setTimeout(() => {
                    playSound('heal');
                    switchRoom(respawnPoint.roomName, respawnPoint.initFunc);
                    players.forEach((pl) => {
                        pl.hp = 3; pl.halfHp = 0;
                        pl.x = respawnPoint.x; 
                        pl.y = respawnPoint.y;
                        dig(pl.x, pl.y);
                        pl.element.style.display = 'block';
                        pl.element.style.filter = 'none';
                        pl.invulnerable = true; pl.element.classList.add('invulnerable');
                        setTimeout(() => { pl.invulnerable = false; pl.element.classList.remove('invulnerable'); }, 2000);
                    });
                    updateHPUI(); drawAll(); updateCamera();
                }, 1000);
            } else {
                setTimeout(() => { alert(`Все игроки погибли!\nСчет: ${score}`); location.reload(); }, 100); 
            }
        } 
    } 
    else { 
        p.invulnerable = true; p.element.classList.add('invulnerable'); 
        setTimeout(() => { if (p.hp > 0) { p.invulnerable = false; p.element.classList.remove('invulnerable'); } }, 2000); 
    }
}

function damageRabbit(rabbit, amt=1) {
    rabbit.hp -= amt;
    if (rabbit.hp <= 0) {
        rabbit.element.remove(); dropLoot(rabbit.x, rabbit.y, 6); score += 5; 
        scoreElement.innerText = (inBossRoom || isPhase1 || isSnakePhase || isGreatSnakeRoom || portal.isFinalMazePhase || portal.isLakePhase) ? scoreElement.innerText : score; 
        checkPortalSpawn(); return true;
    } else {
        rabbit.element.style.filter = 'brightness(2) contrast(2)'; setTimeout(() => { if(rabbit.element) rabbit.element.style.filter = 'none'; }, 200); return false;
    }
}

function damageSnake(snake, amt=1) {
    snake.hp -= amt;
    if (snake.hp <= 0) {
        snake.headEl.remove(); snake.tailEl.remove();
        dropLoot(snake.headX, snake.headY, 4); score += 10;
        scoreElement.innerText = (inBossRoom || isPhase1 || isSnakePhase || isGreatSnakeRoom || portal.isFinalMazePhase || portal.isLakePhase) ? scoreElement.innerText : score; 
        return true;
    } else {
        snake.headEl.style.filter = 'brightness(2) contrast(2)'; snake.tailEl.style.filter = 'brightness(2) contrast(2)';
        setTimeout(() => { if(snake.headEl) snake.headEl.style.filter = 'none'; if(snake.tailEl) snake.tailEl.style.filter = 'none'; }, 200); 
        return false;
    }
}

function hasCoffee(p) { return p.coffeeEndTime && p.coffeeEndTime > Date.now(); }

// ====== ДИАЛОГИ ======
function showCampDialog() {
    dialogueActive = true;
    let dEl = document.createElement('div');
    dEl.id = 'dialog-box';
    dEl.innerHTML = "Эй, жужи! Эта Великая Змея терроризирует нас.<br>Мы готовы пойти с вами и отвлечь её в бою!<br><br>Принять помощь? (Нажми <b>Y</b> - Да, <b>N</b> - Нет)";
    document.body.appendChild(dEl);
}
function closeDialog() { dialogueActive = false; let dEl = document.getElementById('dialog-box'); if (dEl) dEl.remove(); }

function showPostBossDialog() {
    postBossDialogActive = true;
    let dEl = document.createElement('div'); dEl.id = 'dialog-box';
    dEl.innerHTML = "Зеленые кролики: Это была славная битва! Прощайте, жужи!<br><br><span style='color:#f1c40f'><i>(Открыта новая способность: УКУС! Нажмите ВЛЕВО+ВПРАВО)</i></span><br><br>(Нажми любую клавишу для перехода в Глубины)";
    document.body.appendChild(dEl);
}

// ====== ГЕНЕРАЦИЯ МИРОВ ======

function initWorld0() {
    inBossRoom = false; isPhase1 = false; isSnakePhase = false; isGreatSnakeRoom = false; portal.isFinalMazePhase = false;
    bossUI.classList.add('hidden');
    scoreElement.innerText = `Счет: ${score} / 30`;

    cols = (ROOM_WIDTH * NUM_PROC_ROOMS) + 20; board.style.width = (cols * step) + 'px';
    let doors = []; for(let i=0; i < NUM_PROC_ROOMS - 1; i++) doors.push(Math.floor(Math.random() * (rows - 4)) + 2);
    
    for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
            let roomIndex = Math.floor(x / ROOM_WIDTH); let finalRoomStart = ROOM_WIDTH * NUM_PROC_ROOMS;
            if (x > 0 && (x + 1) % ROOM_WIDTH === 0 && x < finalRoomStart) { let doorY = doors[roomIndex]; grid[y][x] = (y === doorY || y === doorY + 1) ? 1 : 2; }
            else if (x === finalRoomStart - 1) { let doorY = doors[NUM_PROC_ROOMS - 1]; grid[y][x] = (y === doorY || y === doorY + 1) ? 1 : 2; }
            else if (x >= finalRoomStart) { if (x === finalRoomStart + 5 || x === finalRoomStart + 10 || x === finalRoomStart + 15) { grid[y][x] = 0; } else if (x >= cols - 3) { grid[y][x] = 1; } else { grid[y][x] = 1; } } 
            else {
                if (x < 2 && y < 2) { grid[y][x] = 1; } 
                else {
                    let targetDoorY = (roomIndex < NUM_PROC_ROOMS - 1) ? doors[roomIndex] : doors[NUM_PROC_ROOMS - 2];
                    let isHorizontalSafety = (y === targetDoorY || y === targetDoorY + 1); let isVerticalSafety = (x % ROOM_WIDTH === 1 || x % ROOM_WIDTH === 2); 
                    if (isHorizontalSafety || isVerticalSafety) { grid[y][x] = 1; } 
                    else {
                        let rand = Math.random(); let wallChance = 0.01 + (roomIndex * 0.02); let rockChance = wallChance + 0.06; 
                        if (rand < wallChance) { grid[y][x] = 2; } else if (rand < rockChance) { grid[y][x] = 0; let rockEl = document.createElement('div'); rockEl.classList.add('rock'); board.appendChild(rockEl); rocks.push({ x: x, y: y, element: rockEl, falling: false }); } else { grid[y][x] = 1; }
                    }
                }
            }
            if (grid[y][x] === 2) { let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.id = `wall-${x}-${y}`; wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } 
            else if (grid[y][x] === 1) { let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); }
            let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg);
        }
    }
    
    players.forEach(p => { p.x = cols - 4; p.y = Math.floor(rows/2); p.element.style.display = 'block'; p.element.style.filter = 'none'; dig(p.x, p.y); });
    updateHPUI();
    for(let i=0; i < 20; i++) spawnItem();
    spawnRabbits();
    portal.active = false; checkPortalSpawn();
}

function initTutorialWorld() {
    cols = 25; board.style.width = (cols * step) + 'px'; scoreElement.innerText = "ОБУЧЕНИЕ"; document.getElementById('ammo-counter').innerText = "Собери перцы и нажми E/Q! (Открыт Укус: A+D)";
    for (let y = 0; y < rows; y++) { grid[y] = []; for (let x = 0; x < cols; x++) { grid[y][x] = 1; if (x === cols - 1 && y === Math.floor(rows / 2)) { } else if (Math.random() < 0.1) { grid[y][x] = 2; let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.id = `wall-${x}-${y}`; wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } else { let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg); } } }
    for(let i=0; i<10; i++) { let px = 2 + i; let py = 2; let pepperEl = document.createElement('div'); pepperEl.classList.add('pepper'); board.appendChild(pepperEl); peppers.push({ x: px, y: py, element: pepperEl }); }
    portal.x = cols - 2; portal.y = Math.floor(rows / 2); portal.active = true; let pEl = document.createElement('div'); pEl.classList.add('portal'); board.appendChild(pEl); portal.element = pEl;
}

function createWorld() {
    inBossRoom = false; isPhase1 = false; isSnakePhase = false; isGreatSnakeRoom = false; portal.isFinalMazePhase = false; portal.isLakePhase = false;
    bossUI.classList.add('hidden');
    scoreElement.innerText = `Счет: ${score} / 30`;

    let doors = []; for(let i=0; i < NUM_PROC_ROOMS - 1; i++) doors.push(Math.floor(Math.random() * (rows - 4)) + 2);
    for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
            let roomIndex = Math.floor(x / ROOM_WIDTH); let finalRoomStart = ROOM_WIDTH * NUM_PROC_ROOMS;
            if (x > 0 && (x + 1) % ROOM_WIDTH === 0 && x < finalRoomStart) { let doorY = doors[roomIndex]; grid[y][x] = (y === doorY || y === doorY + 1) ? 1 : 2; }
            else if (x === finalRoomStart - 1) { let doorY = doors[NUM_PROC_ROOMS - 1]; grid[y][x] = (y === doorY || y === doorY + 1) ? 1 : 2; }
            else if (x >= finalRoomStart) { if (x === finalRoomStart + 5 || x === finalRoomStart + 10 || x === finalRoomStart + 15) { grid[y][x] = 0; } else if (x >= cols - 3) { grid[y][x] = 1; } else { grid[y][x] = 1; } } 
            else {
                if (x < 2 && y < 2) { grid[y][x] = 1; } 
                else {
                    let targetDoorY = (roomIndex < NUM_PROC_ROOMS - 1) ? doors[roomIndex] : doors[NUM_PROC_ROOMS - 2];
                    let isHorizontalSafety = (y === targetDoorY || y === targetDoorY + 1); let isVerticalSafety = (x % ROOM_WIDTH === 1 || x % ROOM_WIDTH === 2); 
                    if (isHorizontalSafety || isVerticalSafety) { grid[y][x] = 1; } 
                    else {
                        let rand = Math.random(); let wallChance = 0.01 + (roomIndex * 0.02); let rockChance = wallChance + 0.06; 
                        if (rand < wallChance) { grid[y][x] = 2; } else if (rand < rockChance) { grid[y][x] = 0; let rockEl = document.createElement('div'); rockEl.classList.add('rock'); board.appendChild(rockEl); rocks.push({ x: x, y: y, element: rockEl, falling: false }); } else { grid[y][x] = 1; }
                    }
                }
            }
            if (grid[y][x] === 2) { let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.id = `wall-${x}-${y}`; wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } 
            else if (grid[y][x] === 1) { let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); }
            let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg);
        }
    }
    players.forEach(p => { p.x = 2; p.y = Math.floor(rows/2); dig(p.x, p.y); });
}

function initPostBossRooms() {
    inBossRoom = false; isPhase1 = true; isSnakePhase = false; isGreatSnakeRoom = false; 
    scoreElement.innerText = "ТАЙНЫЙ ЛАБИРИНТ: ЧАСТЬ 1"; bossUI.classList.add('hidden');

    cols = ROOM_WIDTH * 2; board.style.width = (cols * step) + 'px';
    let doors = []; for(let i=0; i < 1; i++) doors.push(Math.floor(Math.random() * (rows - 4)) + 2);
    
    for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
            let roomIndex = Math.floor(x / ROOM_WIDTH);
            if (x > 0 && (x + 1) % ROOM_WIDTH === 0 && x !== cols - 1) { let doorY = doors[roomIndex]; grid[y][x] = (y === doorY || y === doorY + 1) ? 1 : 2; } 
            else {
                if (x < 2 && y < 2) { grid[y][x] = 1; } else {
                    let targetDoorY = (roomIndex < 1) ? doors[roomIndex] : doors[0];
                    let isHorizontalSafety = (y === targetDoorY || y === targetDoorY + 1); let isVerticalSafety = (x % ROOM_WIDTH === 1 || x % ROOM_WIDTH === 2); 
                    if (isHorizontalSafety || isVerticalSafety) { grid[y][x] = 1; } else { 
                        let rand = Math.random(); let wallChance = 0.05 + (roomIndex * 0.03); let rockChance = wallChance + 0.10; 
                        if (rand < wallChance) { grid[y][x] = 2; } else if (rand < rockChance) { grid[y][x] = 0; let rockEl = document.createElement('div'); rockEl.classList.add('rock'); board.appendChild(rockEl); rocks.push({ x: x, y: y, element: rockEl, falling: false }); } else { grid[y][x] = 1; } 
                    }
                }
            }
            if (grid[y][x] === 2) { let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.id = `wall-${x}-${y}`; wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } 
            else if (grid[y][x] === 1) { let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); }
            let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg);
        }
    }
    
    players.forEach(p => { p.x = 2; p.y = Math.floor(rows/2); p.hp = 3; p.halfHp = 0; p.element.style.display = 'block'; p.element.style.filter = 'none'; dig(p.x, p.y); });
    updateHPUI();

    portal.x = cols - 2; portal.y = Math.floor(rows / 2); portal.active = true; portal.isSnakePhase = true; portal.isEscape = false; portal.isGreatSnakePhase = false; portal.isFinalMazePhase = false; portal.isLakePhase = false;
    let pEl = document.createElement('div'); pEl.classList.add('portal'); board.appendChild(pEl); portal.element = pEl;

    bluePortal.x = 2; bluePortal.y = Math.floor(rows / 2) + 1;
    bluePortal.active = true; bluePortal.targetFunc = () => switchRoom('world0', initWorld0);
    let bpEl = document.createElement('div'); bpEl.classList.add('portal', 'blue-portal'); board.appendChild(bpEl); bluePortal.element = bpEl;
    
    for(let i=0; i<3; i++) spawnSingleRabbit(5, ROOM_WIDTH - 2, 'white'); spawnSingleRabbitPostGame(5, ROOM_WIDTH - 2, 'blue'); 
    for(let i=0; i<2; i++) spawnSingleRabbit(ROOM_WIDTH + 5, (ROOM_WIDTH*2) - 2, 'black'); for(let i=0; i<2; i++) spawnSingleRabbitPostGame(ROOM_WIDTH + 5, (ROOM_WIDTH*2) - 2, 'blue');

    for(let i=0; i < 20; i++) {
        let rx, ry; do { rx = Math.floor(Math.random() * (cols - 4)) + 2; ry = Math.floor(Math.random() * rows); } while (grid[ry][rx] === 2 || rocks.some(ro=>ro.x===rx && ro.y===ry));
        if (Math.random() > 0.3) { 
            if (Math.random() < 0.10) { let coffeeEl = document.createElement('div'); coffeeEl.classList.add('coffee-cup'); board.appendChild(coffeeEl); coffees.push({ x: rx, y: ry, element: coffeeEl }); }
            else { let candyEl = document.createElement('div'); candyEl.classList.add('candy'); board.appendChild(candyEl); candies.push({ x: rx, y: ry, element: candyEl }); }
        } else { let pepperEl = document.createElement('div'); pepperEl.classList.add('pepper'); board.appendChild(pepperEl); peppers.push({ x: rx, y: ry, element: pepperEl }); }
    } 
}

function initSnakeRooms() {
    inBossRoom = false; isPhase1 = false; isSnakePhase = true; isGreatSnakeRoom = false; portal.isLakePhase = false;
    scoreElement.innerText = "ТАЙНЫЙ ЛАБИРИНТ: ЛОГОВО ЗМЕЙ"; bossUI.classList.add('hidden');

    cols = ROOM_WIDTH * 3; board.style.width = (cols * step) + 'px';
    let doors = []; for(let i=0; i < 2; i++) doors.push(Math.floor(Math.random() * (rows - 4)) + 2); 
    
    for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
            let roomIndex = Math.floor(x / ROOM_WIDTH);
            if (x > 0 && (x + 1) % ROOM_WIDTH === 0 && x !== cols - 1) { let doorY = doors[roomIndex]; grid[y][x] = (y === doorY || y === doorY + 1) ? 1 : 2; } 
            else {
                if (x < 2 && y < 2) { grid[y][x] = 1; } else {
                    let targetDoorY = (roomIndex < 2) ? doors[roomIndex] : doors[1];
                    let isHorizontalSafety = (y === targetDoorY || y === targetDoorY + 1); let isVerticalSafety = (x % ROOM_WIDTH === 1 || x % ROOM_WIDTH === 2); 
                    if (isHorizontalSafety || isVerticalSafety) { grid[y][x] = 1; } else { 
                        let rand = Math.random(); let wallChance = 0.05 + (roomIndex * 0.03); let rockChance = wallChance + 0.10; 
                        if (rand < wallChance) { grid[y][x] = 2; } else if (rand < rockChance) { grid[y][x] = 0; let rockEl = document.createElement('div'); rockEl.classList.add('rock'); board.appendChild(rockEl); rocks.push({ x: x, y: y, element: rockEl, falling: false }); } else { grid[y][x] = 1; } 
                    }
                }
            }
            if (grid[y][x] === 2) { let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.id = `wall-${x}-${y}`; wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } 
            else if (grid[y][x] === 1) { let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); }
            let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg);
        }
    }
    
    players.forEach(p => { p.x = 2; p.y = Math.floor(rows/2); p.hp = 3; p.halfHp = 0; p.element.style.display = 'block'; p.element.style.filter = 'none'; dig(p.x, p.y); });
    updateHPUI();

    portal.x = cols - 2; portal.y = Math.floor(rows / 2); portal.active = true; portal.isGreatSnakePhase = true; portal.isSnakePhase = false; portal.isEscape = false; portal.isFinalMazePhase = false;
    let pEl = document.createElement('div'); pEl.classList.add('portal'); board.appendChild(pEl); portal.element = pEl;
    
    bluePortal.x = 2; bluePortal.y = Math.floor(rows / 2) + 1;
    bluePortal.active = true; bluePortal.targetFunc = () => switchRoom('postBoss', initPostBossRooms);
    let bpEl = document.createElement('div'); bpEl.classList.add('portal', 'blue-portal'); board.appendChild(bpEl); bluePortal.element = bpEl;

    for(let i=0; i<2; i++) spawnSingleRabbit(5, ROOM_WIDTH - 2, 'white'); spawnSnake(5, ROOM_WIDTH - 2);
    for(let i=0; i<2; i++) spawnSingleRabbit(ROOM_WIDTH + 5, (ROOM_WIDTH*2) - 2, 'black'); spawnSnake(ROOM_WIDTH + 5, (ROOM_WIDTH*2) - 2); spawnSnake(ROOM_WIDTH + 5, (ROOM_WIDTH*2) - 2);
    spawnSingleRabbitPostGame(ROOM_WIDTH*2 + 5, (ROOM_WIDTH*3) - 2, 'blue');
    for(let i=0; i<2; i++) spawnSingleRabbit(ROOM_WIDTH*2 + 5, (ROOM_WIDTH*3) - 2, 'black');
    spawnSnake(ROOM_WIDTH*2 + 5, (ROOM_WIDTH*3) - 2); spawnSnake(ROOM_WIDTH*2 + 5, (ROOM_WIDTH*3) - 2); spawnSnake(ROOM_WIDTH*2 + 5, (ROOM_WIDTH*3) - 2);

    for(let i=0; i < 30; i++) {
        let rx, ry; do { rx = Math.floor(Math.random() * (cols - 4)) + 2; ry = Math.floor(Math.random() * rows); } while (grid[ry][rx] === 2 || rocks.some(ro=>ro.x===rx && ro.y===ry));
        if (Math.random() > 0.3) { 
            if (Math.random() < 0.10) { let coffeeEl = document.createElement('div'); coffeeEl.classList.add('coffee-cup'); board.appendChild(coffeeEl); coffees.push({ x: rx, y: ry, element: coffeeEl }); }
            else { let candyEl = document.createElement('div'); candyEl.classList.add('candy'); board.appendChild(candyEl); candies.push({ x: rx, y: ry, element: candyEl }); }
        } else { let pepperEl = document.createElement('div'); pepperEl.classList.add('pepper'); board.appendChild(pepperEl); peppers.push({ x: rx, y: ry, element: pepperEl }); }
    } 
}

function initGreatSnakeRoom(bossAlreadyDead = false) {
    inBossRoom = false; isPhase1 = false; isSnakePhase = false; isGreatSnakeRoom = true; portal.isFinalMazePhase = false; portal.isLakePhase = false;
    scoreElement.innerText = "ФИНАЛ: ЛОГОВО"; 
    
    if (greatBoss.state === 'cleared') { bossAlreadyDead = true; }

    if (!bossAlreadyDead) {
        bossUI.classList.remove('hidden');
        document.getElementById('boss-name-ui').innerText = "🐍 ВЕЛИКАЯ ЗМЕЯ 🐍";
    } else {
        bossUI.classList.add('hidden');
    }

    cols = 25; board.style.width = (cols * step) + 'px';
    for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
             if (x===0 || x===cols-1 || y===0 || y===rows-1) { grid[y][x] = 2; let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } 
             else { grid[y][x] = 1; let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg); }
        }
    }

    bluePortal.x = 2; bluePortal.y = Math.floor(rows / 2) + 1;
    bluePortal.active = true; bluePortal.targetFunc = () => switchRoom('snakeRooms', initSnakeRooms);
    let bpEl = document.createElement('div'); bpEl.classList.add('portal', 'blue-portal'); board.appendChild(bpEl); bluePortal.element = bpEl;

    greatBoss.hp = 30; greatBoss.phase = 1; greatBoss.body = [{x:20,y:7}, {x:21,y:7}, {x:22,y:7}];
    greatBoss.elements = []; greatBoss.active = false; bossSnakesSpawned = 0; greatBoss.state = 'idle';
    clearInterval(greatBoss.allyTimer);
    
    if (bossAlreadyDead) {
        greatBoss.hp = 0; greatBoss.state = 'cleared'; 
        portal.x = cols - 2; portal.y = Math.floor(rows / 2); portal.active = true; 
        
        portal.isFinalMazePhase = true; portal.isLakePhase = false; 
        portal.isEscape = false; portal.isGreatSnakePhase = false; portal.isSnakePhase = false; 
        
        let pEl = document.createElement('div'); pEl.classList.add('portal'); board.appendChild(pEl); portal.element = pEl;
        
        if (!pillow.active) { pillow.x = 20; pillow.y = Math.floor(rows / 2); pillow.active = true; pillow.isLit = false; }
        let pillEl = document.createElement('div'); pillEl.classList.add('pillow'); board.appendChild(pillEl); pillow.element = pillEl;
        return;
    }

    players.forEach(p => { p.x = 2; p.y = Math.floor(rows/2); dig(p.x, p.y); p.element.style.display = 'block'; });

    greatBoss.body.forEach((part, i) => {
        let el = document.createElement('div');
        el.classList.add(i===0 ? 'great-snake-head' : 'great-snake-body');
        board.appendChild(el); greatBoss.elements.push(el);
    });

    if (alliesAccepted) {
        let spawnAlly = () => {
            if (greatBoss.active && greatBoss.hp > 0 && greatBoss.state !== 'finishing' && greenRabbits.length < 5) {
                let rx = 1; let ry = Math.floor(Math.random() * (rows - 4)) + 2;
                let rel = document.createElement('div'); rel.classList.add('rabbit', 'dark-green');
                board.appendChild(rel); greenRabbits.push({x: rx, y: ry, element: rel, hp: 1});
            }
        };
        for(let i=0; i<3; i++) { let rx = 3 + i; let ry = 5 + (i%2); let rel = document.createElement('div'); rel.classList.add('rabbit', 'dark-green'); board.appendChild(rel); greenRabbits.push({x: rx, y: ry, element: rel, hp: 1}); dig(rx, ry); }
        greatBoss.allyTimer = setInterval(spawnAlly, 3500); 
    }

    let checkActivation = setInterval(() => {
        if (players.some(p => p.hp > 0 && p.x >= 10)) {
            clearInterval(checkActivation); greatBoss.active = true; 
            playSound('boss_roar'); bossTitleCard.innerText = "ВЕЛИКАЯ ЗМЕЯ"; bossTitleCard.classList.remove('hidden');
            setTimeout(() => bossTitleCard.classList.add('show-title'), 50);
            setTimeout(() => { bossTitleCard.classList.remove('show-title'); setTimeout(()=>bossTitleCard.classList.add('hidden'), 1500); }, 2000);
            startBossMusic('snake'); greatBossAILoop(); bossRoomHazards(); 
        }
    }, 200);
}

function initFinalMazeRooms() {
    inBossRoom = false; isPhase1 = false; isSnakePhase = false; isGreatSnakeRoom = false; portal.isLakePhase = false;
    scoreElement.innerText = "ГЛУБИНЫ: ГНЕЗДО"; bossUI.classList.add('hidden');

    cols = ROOM_WIDTH * 3; board.style.width = (cols * step) + 'px';
    
    for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
            let isCorridor = (y >= 5 && y <= 9); 
            if (x > 0 && (x + 1) % ROOM_WIDTH === 0 && x !== cols - 1) { grid[y][x] = isCorridor ? 1 : 2; } 
            else {
                if (x < 2 && y < 2) { grid[y][x] = 1; } 
                else if (isCorridor) { grid[y][x] = 1; }
                else {
                    let rand = Math.random(); let wallChance = 0.05; let rockChance = 0.15; 
                    if (rand < wallChance) { grid[y][x] = 2; } else if (rand < rockChance) { grid[y][x] = 0; let rockEl = document.createElement('div'); rockEl.classList.add('rock'); board.appendChild(rockEl); rocks.push({ x: x, y: y, element: rockEl, falling: false }); } else { grid[y][x] = 1; } 
                }
            }
            if (grid[y][x] === 2) { let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.id = `wall-${x}-${y}`; wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } 
            else if (grid[y][x] === 1) { let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg); }
        }
    }
    
    players.forEach(p => { p.x = 2; p.y = Math.floor(rows/2); p.hp = 3; p.halfHp = 0; p.element.style.display = 'block'; p.element.style.filter = 'none'; dig(p.x, p.y); });
    updateHPUI();

    bluePortal.x = 2; bluePortal.y = Math.floor(rows / 2) + 1;
    bluePortal.active = true; bluePortal.targetFunc = () => switchRoom('greatSnake', () => initGreatSnakeRoom(true));
    let bpEl = document.createElement('div'); bpEl.classList.add('portal', 'blue-portal'); board.appendChild(bpEl); bluePortal.element = bpEl;

    portal.x = cols - 2; portal.y = Math.floor(rows / 2); portal.active = true; 
    portal.isLakePhase = true; portal.isFinalMazePhase = false;
    let pEl = document.createElement('div'); pEl.classList.add('portal'); board.appendChild(pEl); portal.element = pEl;
    
    for(let r=0; r<3; r++) {
        let startX = r * ROOM_WIDTH + 5; let endX = (r+1) * ROOM_WIDTH - 2;
        for(let i=0; i<6; i++) spawnSnake(startX, endX);
        for(let i=0; i<3; i++) spawnSingleRabbit(startX, endX, 'black');
        spawnSingleRabbitPostGame(startX, endX, 'blue');
    }

    for(let i=0; i < 40; i++) {
        let rx, ry; do { rx = Math.floor(Math.random() * (cols - 4)) + 2; ry = Math.floor(Math.random() * rows); } while (grid[ry][rx] === 2 || rocks.some(ro=>ro.x===rx && ro.y===ry));
        if (Math.random() > 0.3) { 
            if (Math.random() < 0.10) { let coffeeEl = document.createElement('div'); coffeeEl.classList.add('coffee-cup'); board.appendChild(coffeeEl); coffees.push({ x: rx, y: ry, element: coffeeEl }); }
            else { let candyEl = document.createElement('div'); candyEl.classList.add('candy'); board.appendChild(candyEl); candies.push({ x: rx, y: ry, element: candyEl }); }
        } else { let pepperEl = document.createElement('div'); pepperEl.classList.add('pepper'); board.appendChild(pepperEl); peppers.push({ x: rx, y: ry, element: pepperEl }); }
    } 
}

function initLakeRooms() {
    inBossRoom = false; isPhase1 = false; isSnakePhase = false; isGreatSnakeRoom = false; 
    scoreElement.innerText = "ТАЙНЫ ОЗЕРА"; bossUI.classList.add('hidden');
    
    cols = ROOM_WIDTH * 3; board.style.width = (cols * step) + 'px';
    let doors = []; for(let i=0; i < 2; i++) doors.push(Math.floor(Math.random() * (rows - 4)) + 2);
    
    for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
            let roomIndex = Math.floor(x / ROOM_WIDTH);
            if (x > 0 && (x + 1) % ROOM_WIDTH === 0 && x !== cols - 1) { let doorY = doors[roomIndex]; grid[y][x] = (y === doorY || y === doorY + 1) ? 1 : 2; } 
            else {
                if (y < 4 && x > 1 && x < cols - 2) { 
                    grid[y][x] = 0; 
                } 
                else if (x < 2 && y > Math.floor(rows/2)-2 && y < Math.floor(rows/2)+2) { grid[y][x] = 0; } 
                else {
                    let rand = Math.random(); let wallChance = 0.05 + (roomIndex * 0.03); let rockChance = wallChance + 0.10; 
                    if (rand < wallChance) { grid[y][x] = 2; } else if (rand < rockChance) { grid[y][x] = 0; let rockEl = document.createElement('div'); rockEl.classList.add('rock'); board.appendChild(rockEl); rocks.push({ x: x, y: y, element: rockEl, falling: false }); } else { grid[y][x] = 1; } 
                }
            }
            if (grid[y][x] === 2) { let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } 
            else if (grid[y][x] === 1) { let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg); }
        }
    }
    
    players.forEach(p => { p.x = 2; p.y = Math.floor(rows/2); p.element.style.display = 'block'; p.element.style.filter = 'none'; dig(p.x, p.y); });
    updateHPUI();

    for(let i=0; i < 80; i++) {
        let wx = Math.floor(Math.random() * (cols - 4)) + 2;
        let wy = Math.floor(Math.random() * 4);
        if (grid[wy][wx] === 0 && !rocks.some(r=>r.x===wx && r.y===wy)) {
            let wEl = document.createElement('div'); wEl.classList.add('water'); board.appendChild(wEl);
            waters.push({x: wx, y: wy, element: wEl, hp: 1});
        }
    }

    bluePortal.x = 2; bluePortal.y = Math.floor(rows / 2) + 1; bluePortal.active = true; 
    bluePortal.targetFunc = () => switchRoom('finalMaze', initFinalMazeRooms);
    let bpEl = document.createElement('div'); bpEl.classList.add('portal', 'blue-portal'); board.appendChild(bpEl); bluePortal.element = bpEl;
    
    goldenBerry.x = cols - 2; goldenBerry.y = Math.floor(rows / 2); goldenBerry.active = true; 
    let gbEl = document.createElement('div'); gbEl.classList.add('golden-berry'); board.appendChild(gbEl); goldenBerry.element = gbEl;

    for(let r=0; r<3; r++) {
        let startX = r * ROOM_WIDTH + 5; let endX = (r+1) * ROOM_WIDTH - 2;
        for(let i=0; i<2; i++) spawnSnake(startX, endX);
        spawnSingleRabbitPostGame(startX, endX, 'blue');
    }

    for(let i=0; i < 20; i++) {
        let rx, ry; do { rx = Math.floor(Math.random() * (cols - 4)) + 2; ry = Math.floor(Math.random() * rows); } while (grid[ry][rx] === 2 || rocks.some(ro=>ro.x===rx && ro.y===ry));
        if (Math.random() > 0.3) { 
            if (Math.random() < 0.10) { let coffeeEl = document.createElement('div'); coffeeEl.classList.add('coffee-cup'); board.appendChild(coffeeEl); coffees.push({ x: rx, y: ry, element: coffeeEl }); }
            else { let candyEl = document.createElement('div'); candyEl.classList.add('candy'); board.appendChild(candyEl); candies.push({ x: rx, y: ry, element: candyEl }); }
        } else { let pepperEl = document.createElement('div'); pepperEl.classList.add('pepper'); board.appendChild(pepperEl); peppers.push({ x: rx, y: ry, element: pepperEl }); }
    }
}

function spawnSingleRabbitPostGame(minX, maxX, type) {
    let rx, ry; do { rx = Math.floor(Math.random() * (maxX - minX + 1)) + minX; ry = Math.floor(Math.random() * rows); } while (grid[ry][rx] === 2 || rocks.some(r=>r.x===rx && r.y===ry));
    for(let j=0; j<8; j++) { grid[ry][rx] = 0; let b = document.getElementById(`dirt-${rx}-${ry}`); if (b) b.style.display = 'none'; let dirs = [{dx:0,dy:-1},{dx:1,dy:0},{dx:0,dy:1},{dx:-1,dy:0}]; let rndDir = dirs[Math.floor(Math.random()*4)]; let nx = rx + rndDir.dx; let ny = ry + rndDir.dy; if (nx >= minX && nx <= maxX && ny > 0 && ny < rows-1 && grid[ny][nx] !== 2 && !rocks.some(r=>r.x===nx && r.y===ny)) { rx = nx; ry = ny; } }
    let rabbitEl = document.createElement('div'); rabbitEl.classList.add('rabbit', type); 
    if (type === 'blue') rabbitEl.innerHTML = `<div class="r-eye"></div><div class="r-eye"></div>`;
    board.appendChild(rabbitEl); rabbits.push({ x: rx, y: ry, element: rabbitEl, dir: 1, type: type, hp: (type === 'blue' ? 3 : 1), isGuardian: false }); 
}

function spawnSnake(minX, maxX) {
    let hx, hy; do { hx = Math.floor(Math.random() * (maxX - minX + 1)) + minX; hy = Math.floor(Math.random() * rows); } while (!isCellSafeForEntity(hx, hy, true));
    let tx = hx, ty = hy - 1; 
    let headEl = document.createElement('div'); headEl.classList.add('snake-head');
    let tailEl = document.createElement('div'); tailEl.classList.add('snake-tail');
    board.appendChild(tailEl); board.appendChild(headEl);
    snakes.push({ headX: hx, headY: hy, tailX: tx, tailY: ty, hp: 2, headEl: headEl, tailEl: tailEl, dir: 1, hasWall: false });
}

function checkPortalSpawn() { 
    if (isTutorial || isPhase1 || isSnakePhase || isGreatSnakeRoom || portal.isFinalMazePhase || portal.isLakePhase) return;
    if (score >= 30 && !portal.active && !inBossRoom) { portal.x = cols - 2; portal.y = Math.floor(rows / 2); portal.active = true; let pEl = document.createElement('div'); pEl.classList.add('portal'); board.appendChild(pEl); portal.element = pEl; alert("Появился Портал! Войдите в него, чтобы сразиться с Хранителем!"); } 
}

function createPlayer(id, type, startX, startY, keys) {
    let el = document.createElement('div'); el.classList.add('player-char');
    if (type === 'coffeebara') { el.classList.add('is-coffeebara'); el.innerHTML = `<div class="capy-ear left"></div><div class="capy-ear right"></div><div class="capy-eye left"></div><div class="capy-eye right"></div><div class="capy-snout"></div>`; } 
    else { if (type === 'wild') el.classList.add('is-wild'); if (type === 'marsh') el.classList.add('is-marsh'); if (type === 'smoke') el.classList.add('is-smoke'); if (type === 'jiji') el.classList.add('is-jiji'); el.innerHTML = `<div class="ear left"></div><div class="ear right"></div><div class="eye left"><div class="pupil"></div></div><div class="eye right"><div class="pupil"></div></div><div class="nose"></div><div class="mouth"></div><div class="whisker left top"></div><div class="whisker left bottom"></div><div class="whisker right top"></div><div class="whisker right bottom"></div>`; }
    board.appendChild(el);
    return { id: id, type: type, hp: 3, halfHp: 0, invulnerable: false, x: startX, y: startY, lastDir: {dx: 1, dy: 0}, coffeeEndTime: 0, isUnderground: false, element: el, keys: keys, canMove: true, isGhostMode: false, cooldownA1: false, cooldownA2: false, cooldownBite: false, devGodMode: false, ghostTimeout: null, flickerTimeout: null, moveTimer: null };
}

function spawnRabbits() { 
    let base = numPlayers === 1 ? 2 : 3;
    for(let i=0; i<base; i++) spawnSingleRabbit(0, ROOM_WIDTH - 2, 'white'); for(let i=0; i<base; i++) spawnSingleRabbit(ROOM_WIDTH, (ROOM_WIDTH*2) - 2, 'white'); 
    for(let i=0; i<base+1; i++) spawnSingleRabbit(ROOM_WIDTH*2, (ROOM_WIDTH*3) - 2, 'white'); spawnSingleRabbit(ROOM_WIDTH*2, (ROOM_WIDTH*3) - 2, 'black'); 
}

function spawnSingleRabbit(minX, maxX, type) {
    let rx, ry; do { rx = Math.floor(Math.random() * (maxX - minX + 1)) + minX; ry = Math.floor(Math.random() * rows); } while (grid[ry][rx] === 2 || (rx < 5 && ry < 5) || rocks.some(r=>r.x===rx && r.y===ry));
    let cx = rx; let cy = ry;
    for(let j=0; j<8; j++) { grid[cy][cx] = 0; let b = document.getElementById(`dirt-${cx}-${cy}`); if (b) b.style.display = 'none'; let dirs = [{dx:0,dy:-1},{dx:1,dy:0},{dx:0,dy:1},{dx:-1,dy:0}]; let rndDir = dirs[Math.floor(Math.random()*4)]; let nx = cx + rndDir.dx; let ny = cy + rndDir.dy; if (nx >= minX && nx <= maxX && ny > 0 && ny < rows-1 && grid[ny][nx] !== 2 && !rocks.some(r=>r.x===nx && r.y===ny)) { cx = nx; cy = ny; } }
    let rabbitEl = document.createElement('div'); rabbitEl.classList.add('rabbit'); if (type === 'black') { rabbitEl.classList.add('black'); rabbitEl.innerHTML = `<div class="r-eye"></div><div class="r-eye"></div>`; } board.appendChild(rabbitEl); rabbits.push({ x: rx, y: ry, element: rabbitEl, dir: 1, minX: minX, maxX: maxX, type: type, hp: 1, isGuardian: false }); 
}

function dig(x, y) { 
    if (grid[y][x] === 1) { 
        grid[y][x] = 0; 
        let blocks = document.querySelectorAll(`#dirt-${x}-${y}`); 
        blocks.forEach(b => { if (board.contains(b)) b.style.display = 'none'; }); 
    } 
}

function checkGameOver() {
    rabbits.forEach(rabbit => {
        let isStunned = activeSmokes.some(s => s.x === rabbit.x && s.y === rabbit.y); if (isStunned) return;
        players.forEach(p => { if (p.hp > 0 && !p.isGhostMode && !p.isUnderground && p.x === rabbit.x && p.y === rabbit.y) { takeDamage(p); } });
    });
    snakes.forEach(snake => {
        players.forEach(p => { if (p.hp > 0 && !p.isGhostMode && !p.isUnderground && ((p.x === snake.headX && p.y === snake.headY) || (p.x === snake.tailX && p.y === snake.tailY))) { takeDamage(p); } });
    });
    if (boss.active && boss.hp > 0) { players.forEach(p => { if (p.hp > 0 && !p.isGhostMode && !p.isUnderground && p.x === boss.x && p.y === boss.y) takeDamage(p); }); }
}

function dropLoot(startX, startY, count) {
    for (let i = 0; i < count; i++) {
        let nx, ny; let attempts = 0;
        do { nx = startX + Math.floor(Math.random() * 5) - 2; ny = startY + Math.floor(Math.random() * 5) - 2; attempts++; } 
        while ((nx < 0 || nx >= cols || ny < 0 || ny >= rows || grid[ny][nx] === 2 || rocks.some(r=>r.x===nx && r.y===ny)) && attempts < 10);
        if (attempts >= 10) { do { nx = Math.floor(Math.random() * cols); ny = Math.floor(Math.random() * rows); } while (grid[ny][nx] === 2 || rocks.some(r=>r.x===nx && r.y===ny)); }
        
        if (Math.random() < 0.10) { let coffeeEl = document.createElement('div'); coffeeEl.classList.add('coffee-cup'); board.appendChild(coffeeEl); coffees.push({ x: nx, y: ny, element: coffeeEl }); }
        else { let candyEl = document.createElement('div'); candyEl.classList.add('candy'); board.appendChild(candyEl); candies.push({ x: nx, y: ny, element: candyEl }); }
    } drawAll();
}

// ====== БОСС АРЕНА ======
function initBossRoom() {
    inBossRoom = true; scoreElement.innerText = "АРЕНА"; bossUI.classList.remove('hidden');
    document.getElementById('boss-name-ui').innerText = "✨ ЗОЛОТОЙ КРОЛИК ✨";
    
    cols = 25; board.style.width = (cols * step) + 'px';
    for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
             if (x===0 || x===cols-1 || y===0 || y===rows-1) { grid[y][x] = 2; let wallBlock = document.createElement('div'); wallBlock.classList.add('wall'); wallBlock.style.left = (x * step) + 'px'; wallBlock.style.top = (y * step) + 'px'; board.appendChild(wallBlock); } 
             else { grid[y][x] = 1; let dirtBlock = document.createElement('div'); dirtBlock.classList.add('dirt'); dirtBlock.id = `dirt-${x}-${y}`; dirtBlock.style.left = (x * step) + 'px'; dirtBlock.style.top = (y * step) + 'px'; board.appendChild(dirtBlock); let dirtBg = document.createElement('div'); dirtBg.classList.add('dirt-bg'); dirtBg.style.left = (x * step) + 'px'; dirtBg.style.top = (y * step) + 'px'; board.appendChild(dirtBg); }
        }
    }
    
    players.forEach(p => { p.x = 2; p.y = Math.floor(rows/2); dig(p.x, p.y); });
    let bEl = document.createElement('div'); bEl.classList.add('boss-rabbit'); bEl.innerHTML = `<div class="r-eye"></div><div class="r-eye"></div>`; board.appendChild(bEl);
    boss = { active: false, x: 20, y: Math.floor(rows/2), hp: 20, maxHp: 20, phase: 1, element: bEl, state: 'idle' };
    drawAll();
    
    let checkActivation = setInterval(() => {
        if (players.some(p => p.hp > 0 && p.x >= 10)) {
            clearInterval(checkActivation); boss.active = true; 
            playSound('boss_roar'); bossTitleCard.innerText = "ЗОЛОТОЙ КРОЛИК"; bossTitleCard.classList.remove('hidden');
            setTimeout(() => bossTitleCard.classList.add('show-title'), 50);
            setTimeout(() => { bossTitleCard.classList.remove('show-title'); setTimeout(()=>bossTitleCard.classList.add('hidden'), 1500); }, 2000);
            startBossMusic('golden'); bossAILoop(); bossRoomHazards(); 
        }
    }, 200);
}

function showWarning(x, y, w, h, duration, typeClass) {
    let warn = document.createElement('div'); warn.classList.add(typeClass); warn.style.left = (x * step) + 'px'; warn.style.top = (y * step) + 'px'; warn.style.width = (w * step) + 'px'; warn.style.height = (h * step) + 'px'; board.appendChild(warn); setTimeout(() => warn.remove(), duration);
}

function doGoldenDamageArea(startX, startY, w, h) {
    let effect = document.createElement('div'); effect.classList.add(w === 1 || h === 1 ? 'golden-beam' : 'golden-boom'); effect.style.left = (startX * step) + 'px'; effect.style.top = (startY * step) + 'px'; effect.style.width = (w * step) + 'px'; effect.style.height = (h * step) + 'px'; board.appendChild(effect); setTimeout(() => effect.remove(), 300);
    players.forEach(p => { if (p.hp > 0 && !p.isGhostMode && !p.isUnderground && p.x >= startX && p.x < startX + w && p.y >= startY && p.y < startY + h) { takeDamage(p); } });
    phantoms.forEach(ph => { if (!ph.invulnerable && ph.x >= startX && ph.x < startX + w && ph.y >= startY && ph.y < startY + h) { ph.hp = 0; ph.element.remove(); } });
    phantoms = phantoms.filter(ph => ph.hp > 0);
}

function bossAILoop() {
    if (!boss.active || boss.hp <= 0 || boss.state === 'stunned') { if (boss.hp > 0) setTimeout(bossAILoop, 1000); return; }
    let targets = [...players.filter(p => p.hp > 0), ...phantoms.filter(ph => ph.type === 'distract')]; if (targets.length === 0) return; 
    let target = targets[Math.floor(Math.random() * targets.length)]; let rand = Math.random();
    
    if (rand < 0.25) {
        let tx = Math.floor(Math.random() * (cols - 4)) + 2; let ty = Math.floor(Math.random() * (rows - 4)) + 2; showWarning(tx, ty, 1, 1, 330, 'warning-tp'); boss.state = 'attacking';
        setTimeout(() => { if(boss.hp>0 && boss.state !== 'stunned') { boss.x = tx; boss.y = ty; playSound('boss_tp'); boss.state = 'idle'; drawAll(); } }, 330);
    } else if (rand < 0.55) {
        let ex = Math.max(1, Math.min(boss.x - 2, cols - 6)); let ey = Math.max(1, Math.min(boss.y - 2, rows - 6)); showWarning(ex, ey, 5, 5, 500, 'warning-aoe'); boss.state = 'attacking';
        setTimeout(() => { if(boss.hp>0 && boss.state !== 'stunned') { doGoldenDamageArea(ex, ey, 5, 5); playSound('super_boom'); boss.state = 'idle'; } }, 500);
    } else if (rand < 0.80 || boss.phase === 1) {
        let dirX = target.x > boss.x ? 1 : (target.x < boss.x ? -1 : 0); let dirY = target.y > boss.y ? 1 : (target.y < boss.y ? -1 : 0); if (dirX !== 0 && dirY !== 0) dirY = 0; if (dirX === 0 && dirY === 0) dirX = 1;
        let bx = dirX === 1 ? boss.x + 1 : (dirX === -1 ? boss.x - 7 : boss.x); let by = dirY === 1 ? boss.y + 1 : (dirY === -1 ? boss.y - 7 : boss.y); let w = dirX !== 0 ? 7 : 1; let h = dirY !== 0 ? 7 : 1;
        showWarning(bx, by, w, h, 250, 'warning-beam'); boss.state = 'attacking';
        setTimeout(() => { if(boss.hp>0 && boss.state !== 'stunned') { doGoldenDamageArea(bx, by, w, h); playSound('boss_beam'); boss.state = 'idle'; } }, 250);
    } else {
        showWarning(boss.x - 1, boss.y - 1, 3, 3, 500, 'warning-tp'); boss.state = 'attacking';
        setTimeout(() => { if(boss.hp>0 && boss.state !== 'stunned') { playSound('boss_tp'); if (boss.phase === 2) { spawnSingleRabbit(2, cols-2, 'white'); } else if (boss.phase === 3) { if (Math.random() < 0.5) spawnSingleRabbit(Math.max(2, boss.x-2), Math.min(cols-2, boss.x+2), 'black'); else { spawnSingleRabbit(2, cols-2, 'white'); spawnSingleRabbit(2, cols-2, 'white'); } } boss.state = 'idle'; } }, 500);
    }
    setTimeout(bossAILoop, 2200 - (boss.phase * 400));
}

function bossRoomHazards() {
    if (!inBossRoom && !isGreatSnakeRoom) return;
    setInterval(() => {
        if ((inBossRoom && (!boss.active || boss.hp <= 0)) || (isGreatSnakeRoom && (!greatBoss.active || greatBoss.hp <= 0 || greatBoss.state === 'finishing' || greatBoss.state === 'dead' || greatBoss.state === 'cleared'))) return;
        
        if (rocks.length < 4) { let rx = Math.floor(Math.random() * (cols - 4)) + 2; if (grid[1][rx] === 0 && !rocks.some(r=>r.x===rx && r.y===1)) { let rockEl = document.createElement('div'); rockEl.classList.add('rock'); board.appendChild(rockEl); rocks.push({ x: rx, y: 1, element: rockEl, falling: true }); } }
        if (peppers.length < 3) { let px = Math.floor(Math.random() * (cols - 4)) + 2; let py = Math.floor(Math.random() * (rows - 4)) + 2; let pepperEl = document.createElement('div'); pepperEl.classList.add('pepper'); board.appendChild(pepperEl); peppers.push({ x: px, y: py, element: pepperEl }); }
        
        if (isGreatSnakeRoom) {
            if (candies.length < 4) { 
                let cx = Math.floor(Math.random() * (cols - 4)) + 2; let cy = Math.floor(Math.random() * (rows - 4)) + 2; 
                let candyEl = document.createElement('div'); candyEl.classList.add('candy'); board.appendChild(candyEl); candies.push({ x: cx, y: cy, element: candyEl }); 
            }
            if (coffees.length < 1 && Math.random() < 0.3) { 
                let cx = Math.floor(Math.random() * (cols - 4)) + 2; let cy = Math.floor(Math.random() * (rows - 4)) + 2; 
                let coffeeEl = document.createElement('div'); coffeeEl.classList.add('coffee-cup'); board.appendChild(coffeeEl); coffees.push({ x: cx, y: cy, element: coffeeEl }); 
            }
        }
    }, 3000);
}

function damageBoss(amount) {
    if (!boss.active || boss.hp <= 0 || boss.state === 'stunned') return;
    boss.hp -= amount; playSound('boss_hit'); bossHpFill.style.width = (boss.hp / boss.maxHp * 100) + '%';
    if (boss.hp === 11 && boss.phase === 1) { 
        boss.phase = 2; boss.state = 'stunned'; boss.element.classList.add('boss-stunned'); 
        setTimeout(() => { if(boss.hp>0) { boss.state = 'idle'; boss.element.classList.remove('boss-stunned'); } }, 3000); 
    } 
    else if (boss.hp <= 5 && boss.phase === 2) { boss.phase = 3; } 
    else if (boss.hp <= 0) { 
        boss.element.remove(); boss.active = false; clearInterval(bossMusicTimer); playSound('heal');
        players.forEach(p => { p.hp = 3; p.element.style.display = 'block'; }); updateHPUI();
        for(let i=0; i<9; i++) { let px = Math.min(cols-2, Math.max(1, boss.x + Math.floor(Math.random()*5)-2)); let py = Math.min(rows-2, Math.max(1, boss.y + Math.floor(Math.random()*5)-2)); let pepperEl = document.createElement('div'); pepperEl.classList.add('pepper'); board.appendChild(pepperEl); peppers.push({ x: px, y: py, element: pepperEl }); }
        portal.x = cols - 2; portal.y = boss.y; portal.active = true; portal.isEscape = true; portal.isGreatSnakePhase = false; let pEl = document.createElement('div'); pEl.classList.add('portal'); board.appendChild(pEl); portal.element = pEl;
        bossTitleCard.innerHTML = "ТАЙНЫЙ ПУТЬ"; bossTitleCard.classList.remove('hidden'); setTimeout(() => bossTitleCard.classList.add('show-title'), 50); setTimeout(() => { bossTitleCard.classList.remove('show-title'); setTimeout(()=>bossTitleCard.classList.add('hidden'), 1500); }, 2000);
    }
}

// ====== ВЕЛИКАЯ ЗМЕЯ ======

function damageGreatBoss(amt) {
    if (!greatBoss.active || greatBoss.hp <= 0) return;
    if (greatBoss.state === 'finishing' || greatBoss.state === 'dead' || greatBoss.state === 'cleared') return;
    
    greatBoss.hp -= amt; playSound('boss_hit'); bossHpFill.style.width = (greatBoss.hp / greatBoss.maxHp * 100) + '%';
    if (greatBoss.hp <= 10 && greatBoss.phase === 1) greatBoss.phase = 2;
    
    if (greatBoss.hp <= 0) {
        greatBoss.hp = 0;
        greatBoss.state = 'finishing';
        bossHpFill.style.width = '0%';
        clearInterval(greatBoss.allyTimer); 
        
        rabbits.forEach(r => r.element.remove()); rabbits = [];
        snakes.forEach(s => { s.headEl.remove(); s.tailEl.remove(); }); snakes = [];
        phantoms.forEach(ph => ph.element.remove()); phantoms = [];
        greenRabbits.forEach(g => g.element.remove()); greenRabbits = [];
        
        let centerY = Math.floor(rows / 2);
        let headX = 16;
        greatBoss.body.length = 0; 
        for(let i=0; i<4; i++) { greatBoss.body.push({x: headX + i, y: centerY}); }
        
        greatBoss.elements.forEach(e => e.remove()); greatBoss.elements = [];
        greatBoss.body.forEach((b, i) => {
            let el = document.createElement('div');
            el.classList.add(i===0 ? 'great-snake-head' : 'great-snake-body');
            el.style.filter = 'grayscale(100%) brightness(1.5)';
            board.appendChild(el); greatBoss.elements.push(el);
        });

        players.forEach((p, idx) => {
            if (p.hp > 0) {
                p.x = 14; p.y = centerY + (idx === 0 ? 0 : 1);
                p.canMove = false; clearTimeout(p.moveTimer);
                p.lastDir = {dx: 1, dy: 0}; 
                p.element.classList.remove('coffee-aura', 'underground', 'invisible-mode'); 
            }
        });
        
        drawAll(); 
        
        bossTitleCard.innerHTML = "ВРЕМЯ УКУСА!<br><span style='font-size:40px'>Зажмите ВЛЕВО и ВПРАВО</span>";
        bossTitleCard.style.color = "#e74c3c"; bossTitleCard.style.textShadow = "0 0 20px #fff, 0 0 50px #c0392b";
        bossTitleCard.classList.remove('hidden');
        setTimeout(() => bossTitleCard.classList.add('show-title'), 50);
        playSound('boss_roar');
    }
}

function executeGreatSnake() {
    greatBoss.state = 'dead';
    bossTitleCard.classList.remove('show-title');
    bossTitleCard.classList.add('hidden');
    
    players.forEach(pl => { if(pl.hp > 0) { pl.element.classList.add('player-biting'); } });
    
    let head = greatBoss.body[0];
    let biteEl = document.createElement('div');
    biteEl.classList.add('bite-effect');
    biteEl.style.left = ((head.x * step) - 10) + 'px';
    biteEl.style.top = ((head.y * step) - 10) + 'px';
    board.appendChild(biteEl);
    
    playSound('super_boom');
    
    setTimeout(() => {
        greatBoss.elements.forEach(e => {
            let boom = document.createElement('div'); boom.classList.add('mega-boom');
            boom.style.left = e.style.left; boom.style.top = e.style.top;
            board.appendChild(boom); setTimeout(() => boom.remove(), 400); e.remove();
        });
        greatBoss.active = false; clearInterval(bossMusicTimer);
        playSound('super_boom'); setTimeout(() => playSound('super_boom'), 200); setTimeout(() => playSound('boss_roar'), 400);
        
        bossTitleCard.innerHTML = "ФАТАЛЬНЫЙ УКУС!";
        bossTitleCard.classList.remove('hidden');
        setTimeout(() => bossTitleCard.classList.add('show-title'), 50);

        pillow.x = head.x - 2; 
        pillow.y = head.y;
        pillow.active = true; pillow.isLit = false;
        let pEl = document.createElement('div'); pEl.classList.add('pillow');
        board.appendChild(pEl); pillow.element = pEl;
        drawAll();

        setTimeout(() => {
            bossTitleCard.innerHTML = "ЗМЕЯ ПОВЕРЖЕНА!";
            bossTitleCard.style.color = "#2ecc71";
            bossTitleCard.style.textShadow = "0 0 20px #fff, 0 0 50px #27ae60";
            setTimeout(() => { 
                bossTitleCard.classList.add('hidden');
                biteUnlocked = true; 
                showPostBossDialog();
            }, 2500);
        }, 2000);
    }, 350);
}

function moveGreatBossTo(nx, ny) {
    let hitPlayer = false;
    players.forEach(p => { 
        if (p.hp>0 && p.x===nx && p.y===ny && !p.isGhostMode && !p.isUnderground && !p.devGodMode) { takeDamage(p); hitPlayer = true; } 
        else if (p.hp>0 && p.x===nx && p.y===ny && p.isUnderground) { 
            playSound('boom'); damageGreatBoss(0.5); 
            let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (nx * step) + 'px'; boom.style.top = (ny * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300);
        }
    });
    phantoms.forEach(ph => { if(ph.x===nx && ph.y===ny){ if(!ph.invulnerable){ ph.hp=0; ph.element.remove(); } damageGreatBoss(1); } });

    let newBody = [{x: nx, y: ny}];
    for(let i=0; i<greatBoss.body.length-1; i++){ newBody.push({x: greatBoss.body[i].x, y: greatBoss.body[i].y}); }
    let tail = greatBoss.body[greatBoss.body.length-1];

    if (hitPlayer) {
        newBody.push(tail);
        let el = document.createElement('div'); el.classList.add('great-snake-body');
        board.appendChild(el); greatBoss.elements.push(el);
    }
    greatBoss.body = newBody;
}

function greatBossAILoop() {
    if (!greatBoss.active || greatBoss.hp <= 0 || greatBoss.state === 'finishing' || greatBoss.state === 'dead' || greatBoss.state === 'cleared') return;

    if (greatBoss.state === 'chasing' && greatBoss.chaseSteps > 0) {
        greatBoss.chaseSteps--;
        let head = greatBoss.body[0];
        let targets = [...players.filter(p=>p.hp>0), ...phantoms, ...greenRabbits];
        if (targets.length > 0) {
            targets.sort((a,b) => (Math.abs(a.x-head.x)+Math.abs(a.y-head.y)) - (Math.abs(b.x-head.x)+Math.abs(b.y-head.y)));
            let t = targets[0];
            let dx = Math.sign(t.x - head.x); let dy = Math.sign(t.y - head.y);
            if (dx !== 0 && dy !== 0) { if(Math.random()<0.5) dy=0; else dx=0; }
            let nx = head.x + dx; let ny = head.y + dy;
            if (nx>0 && nx<cols-1 && ny>0 && ny<rows-1) { moveGreatBossTo(nx, ny); }
        }
        if (greatBoss.chaseSteps <= 0) greatBoss.state = 'idle';
        setTimeout(greatBossAILoop, 300);
        return;
    }

    if (greatBoss.phase === 2 && bossSnakesSpawned < 5 && Math.random() < 0.4) {
        spawnSnake(2, cols-3); bossSnakesSpawned++; playSound('boss_tp');
        setTimeout(greatBossAILoop, 1000);
        return;
    }

    let r = Math.random();
    if (r < 0.5) {
        let head = greatBoss.body[0];
        let targets = [...players.filter(p=>p.hp>0), ...phantoms, ...greenRabbits];
        if (targets.length === 0) { setTimeout(greatBossAILoop, 1000); return; }
        let t = targets[Math.floor(Math.random()*targets.length)];
        let isHoriz = Math.abs(t.x - head.x) > Math.abs(t.y - head.y);
        let dist = isHoriz ? Math.abs(t.x - head.x) : Math.abs(t.y - head.y);
        dist = Math.min(dist + 2, 8); 
        let dx = isHoriz ? Math.sign(t.x - head.x) : 0; let dy = isHoriz ? 0 : Math.sign(t.y - head.y);

        let startX = head.x; let startY = head.y;
        let w = dx !== 0 ? dist : 1; let h = dy !== 0 ? dist : 1;
        let wx = dx === 1 ? head.x + 1 : (dx === -1 ? head.x - dist : head.x);
        let wy = dy === 1 ? head.y + 1 : (dy === -1 ? head.y - dist : head.y);

        showWarning(wx, wy, w, h, 500, 'warning-beam');
        greatBoss.state = 'attacking';

        setTimeout(() => {
            if (greatBoss.hp <= 0 || greatBoss.state === 'finishing') return;
            playSound('super_boom');
            for(let i=1; i<=dist; i++){
                let nx = startX + dx*i; let ny = startY + dy*i;
                if (nx<=0 || nx>=cols-1 || ny<=0 || ny>=rows-1) break;
                moveGreatBossTo(nx, ny);
            }
            greatBoss.state = 'idle'; setTimeout(greatBossAILoop, 500);
        }, 500);
        return;
    } else {
        greatBoss.state = 'chasing'; greatBoss.chaseSteps = 5;
        setTimeout(greatBossAILoop, 300);
        return;
    }
}


// ====== ЛОГИКА СПОСОБНОСТЕЙ ======

function castBite(p) {
    if (p.cooldownBite) return;
    setPlayerCooldown(p, 'bite', 1000); 
    
    playSound('boss_hit'); 
    
    let dmg = 0.5; let color = '#fff';
    if(p.type === 'wild') { dmg = 1.5; color = '#e67e22'; }
    if(p.type === 'marsh') { dmg = 0.75; color = '#fff'; }
    if(p.type === 'smoke') { dmg = 0.5; color = '#95a5a6'; }
    if(p.type === 'jiji') { dmg = 1.0; color = '#f1c40f'; }
    if(p.type === 'coffeebara') { dmg = 0.75; color = '#8d6e63'; }
    
    p.element.classList.add('player-biting');
    setTimeout(() => p.element.classList.remove('player-biting'), 300);

    let dirX = p.lastDir.dx; let dirY = p.lastDir.dy;
    if(dirX === 0 && dirY === 0) dirX = 1;
    let range = hasCoffee(p) ? 2 : 1;
    
    let hitCells = [];
    for(let d = 1; d <= range; d++) {
        let cx = p.x + dirX * d; let cy = p.y + dirY * d;
        hitCells.push({x: cx, y: cy});
        if(dirX !== 0) { hitCells.push({x: cx, y: cy - 1}); hitCells.push({x: cx, y: cy + 1}); } 
        else { hitCells.push({x: cx - 1, y: cy}); hitCells.push({x: cx + 1, y: cy}); }
    }
    
    let entitiesBitten = 0; 
    
    hitCells.forEach(cell => {
        let ex = cell.x; let ey = cell.y;
        if(ex >= 0 && ex < cols && ey >= 0 && ey < rows) {
            let bFx = document.createElement('div');
            bFx.style.position = 'absolute'; bFx.style.width = step+'px'; bFx.style.height = step+'px';
            bFx.style.left = (ex*step)+'px'; bFx.style.top = (ey*step)+'px';
            bFx.style.backgroundColor = color; bFx.style.opacity = '0.4'; bFx.style.borderRadius = '50%';
            bFx.style.zIndex = '90';
            board.appendChild(bFx); setTimeout(() => bFx.remove(), 150);

            let waterHit = waters.findIndex(w => w.x === ex && w.y === ey);
            if (waterHit !== -1) { entitiesBitten++; waters[waterHit].element.remove(); waters.splice(waterHit, 1); playSound('brew'); }

            rabbits.forEach(r => { if(r.x === ex && r.y === ey) { damageRabbit(r, dmg); entitiesBitten++; } });
            snakes.forEach(s => { if((s.headX === ex && s.headY === ey) || (s.tailX === ex && s.tailY === ey)) { damageSnake(s, dmg); entitiesBitten++; } });
            if(boss.active && boss.x === ex && boss.y === ey) { damageBoss(dmg); entitiesBitten++; }
            if(greatBoss.active && greatBoss.body.some(b => b.x === ex && b.y === ey)) { damageGreatBoss(dmg); entitiesBitten++; }
        }
    });
    
    if (entitiesBitten > 0) {
        abilityAmmo += (0.5 * entitiesBitten);
        updateAmmoUI();
    }
    
    rabbits = rabbits.filter(r => r.hp > 0); snakes = snakes.filter(s => s.hp > 0);
}

function wildEat(p) {
    if (abilityAmmo < 2 || p.cooldownA2) return; 
    abilityAmmo -= 2; updateAmmoUI(); setPlayerCooldown(p, 'a2', 2000);
    playSound('brew'); 
    
    let isVisible = (ix, iy) => {
        let dx = ix - p.x; let dy = iy - p.y;
        let dirX = p.lastDir.dx; let dirY = p.lastDir.dy;
        if (dirX === 0 && dirY === 0) dirX = 1; 
        
        if (Math.abs(dx) > 7 || Math.abs(dy) > 7) return false;

        if (dirX === 1 && dx > 0 && Math.abs(dy) <= dx) return true;
        if (dirX === -1 && dx < 0 && Math.abs(dy) <= Math.abs(dx)) return true;
        if (dirY === 1 && dy > 0 && Math.abs(dx) <= dy) return true;
        if (dirY === -1 && dy < 0 && Math.abs(dx) <= Math.abs(dy)) return true;
        return false;
    };
    
    let eatItem = (arr, callback) => {
        for (let i = arr.length - 1; i >= 0; i--) {
            let item = arr[i];
            if (isVisible(item.x, item.y)) {
                callback(item);
                let boom = document.createElement('div'); boom.classList.add('blue-boom'); 
                boom.style.left = (item.x*step)+'px'; boom.style.top = (item.y*step)+'px'; 
                board.appendChild(boom); setTimeout(() => boom.remove(), 300);
                item.element.remove(); arr.splice(i, 1);
            }
        }
    };

    eatItem(candies, () => { score++; scoreElement.innerText = (inBossRoom || isPhase1 || isSnakePhase || isGreatSnakeRoom || portal.isFinalMazePhase || portal.isLakePhase) ? scoreElement.innerText : score; checkPortalSpawn(); });
    eatItem(peppers, () => { abilityAmmo++; updateAmmoUI(); });
    eatItem(coffees, () => { 
        playSound('heal'); 
        if(p.type === 'coffeebara' || p.hp < 3) { p.halfHp = (p.halfHp || 0) + 1; if(p.halfHp >= 2) { p.hp++; p.halfHp = 0; } updateHPUI(); }
        let buffDur = 14000; p.coffeeEndTime = Date.now() + buffDur; 
        p.element.classList.add('coffee-aura'); 
        setTimeout(() => { if (!hasCoffee(p)) p.element.classList.remove('coffee-aura'); }, buffDur); 
    });
}

function handleAbility(p, keyType) {
    if (p.hp <= 0) return; 
    if (p.type === 'wild') { if (keyType === 'a1') explode(p); if (keyType === 'a2') wildEat(p); } 
    else if (p.type === 'marsh') { if (keyType === 'a1') toggleGhostMode(p); if (keyType === 'a2') castHeal(p); } 
    else if (p.type === 'smoke') { if (keyType === 'a1') castSmokeScreen(p); if (keyType === 'a2') castPoisonSmoke(p); }
    else if (p.type === 'jiji') { if (keyType === 'a1') shootLaser(p); if (keyType === 'a2') castPhantoms(p); } 
    else if (p.type === 'coffeebara') { if (keyType === 'a1') castBrewCoffee(p); if (keyType === 'a2') castDig(p); } 
}

function setPlayerCooldown(p, type, timeMs) {
    if (type === 'a1') p.cooldownA1 = true; if (type === 'a2') p.cooldownA2 = true; if (type === 'bite') p.cooldownBite = true;
    p.element.style.filter = 'brightness(0.4)'; 
    setTimeout(() => { if (type === 'a1') p.cooldownA1 = false; if (type === 'a2') p.cooldownA2 = false; if (type === 'bite') p.cooldownBite = false; if (!p.cooldownA1 && !p.cooldownA2 && !p.cooldownBite && p.hp > 0) p.element.style.filter = 'none'; }, timeMs);
}

function doMegaExplosion(cx, cy) {
    let radius = 5; let hitGreatBoss = false;
    let effect = document.createElement('div'); effect.classList.add('mega-boom'); effect.style.left = ((cx-radius) * step) + 'px'; effect.style.top = ((cy-radius) * step) + 'px'; effect.style.width = (radius*2 * step) + 'px'; effect.style.height = (radius*2 * step) + 'px'; board.appendChild(effect); setTimeout(() => effect.remove(), 400);
    let hitSnakes = new Set();
    for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
            let ex = cx + dx; let ey = cy + dy;
            if (ex >= 0 && ex < cols && ey >= 0 && ey < rows) {
                if (boss.active && ex === boss.x && ey === boss.y) damageBoss(2);
                if (isGreatSnakeRoom && greatBoss.active) { if (greatBoss.body.some(b => b.x === ex && b.y === ey)) hitGreatBoss = true; }
                rabbits.forEach(r => { if (ex === r.x && ey === r.y) damageRabbit(r, 3); });
                snakes.forEach(s => { if ((s.headX === ex && s.headY === ey) || (s.tailX === ex && s.tailY === ey)) hitSnakes.add(s); });
                rocks = rocks.filter(rock => { if (rock.x === ex && rock.y === ey) { rock.element.remove(); return false; } return true; });
                if (grid[ey][ex] === 1) { dig(ex, ey); } else if (grid[ey][ex] === 2 && !inBossRoom && !isGreatSnakeRoom) { grid[ey][ex] = 0; let wall = document.getElementById(`wall-${ex}-${ey}`); if (wall) wall.remove(); }
            }
        }
    }
    if (hitGreatBoss) damageGreatBoss(3);
    hitSnakes.forEach(s => damageSnake(s, 3));
    rabbits = rabbits.filter(r => r.hp > 0); snakes = snakes.filter(s => s.hp > 0);
}

function explode(p) {
    if (abilityAmmo <= 0 || p.cooldownA1) return; abilityAmmo--; updateAmmoUI(); setPlayerCooldown(p, 'a1', 2500);
    
    let radius = hasCoffee(p) ? 3 : 1; let hitBoss = false; let hitPoison = false; let hitSnakes = new Set(); let hitGreatBoss = false;
    
    for (let dy = -radius; dy <= radius; dy++) { for (let dx = -radius; dx <= radius; dx++) { let ex = p.x + dx; let ey = p.y + dy; if (activePoisons.some(ps => ps.x === ex && ps.y === ey)) { hitPoison = true; } } }
    if (hitPoison) { playSound('super_boom'); activePoisons = []; doMegaExplosion(p.x, p.y); } 
    else {
        if (hasCoffee(p)) { playSound('super_boom'); } else { playSound('boom'); }
        for (let dy = -radius; dy <= radius; dy++) {
            for (let dx = -radius; dx <= radius; dx++) {
                if (dx === 0 && dy === 0) continue; let ex = p.x + dx; let ey = p.y + dy;
                if (ex >= 0 && ex < cols && ey >= 0 && ey < rows) {
                    if (boss.active && ex === boss.x && ey === boss.y) hitBoss = true;
                    if (isGreatSnakeRoom && greatBoss.active) { if (greatBoss.body.some(b => b.x === ex && b.y === ey)) hitGreatBoss = true; }
                    rabbits.forEach(r => { if (ex === r.x && ey === r.y) damageRabbit(r, 2); });
                    snakes.forEach(s => { if ((s.headX === ex && s.headY === ey) || (s.tailX === ex && s.tailY === ey)) hitSnakes.add(s); });
                    rocks = rocks.filter(rock => { if (rock.x === ex && rock.y === ey) { rock.element.remove(); return false; } return true; });
                    let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (ex * step) + 'px'; boom.style.top = (ey * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300);
                    if (grid[ey][ex] === 1) { dig(ex, ey); } else if (grid[ey][ex] === 2 && !inBossRoom && !isGreatSnakeRoom) { grid[ey][ex] = 0; let wall = document.getElementById(`wall-${ex}-${ey}`); if (wall) { wall.remove(); } }
                }
            }
        }
        if (hitBoss) damageBoss(2); 
        if (hitGreatBoss) damageGreatBoss(2);
        hitSnakes.forEach(s => damageSnake(s, 2));
        rabbits = rabbits.filter(r => r.hp > 0); snakes = snakes.filter(s => s.hp > 0);
    }
}

function castSmokeScreen(p) {
    if (abilityAmmo < 1 || p.cooldownA1) return; abilityAmmo -= 1; updateAmmoUI(); setPlayerCooldown(p, 'a1', 1000); playSound('smoke');
    let rSmoke = hasCoffee(p) ? 5 : 3; 
    for (let dy = -rSmoke; dy <= rSmoke; dy++) { 
        for (let dx = -rSmoke; dx <= rSmoke; dx++) { 
            let sx = p.x + dx; let sy = p.y + dy; 
            if (sx >= 0 && sx < cols && sy >= 0 && sy < rows) { 
                let cloud = document.createElement('div'); cloud.classList.add('smoke-cloud'); 
                cloud.style.left = (sx * step) + 'px'; cloud.style.top = (sy * step) + 'px'; 
                board.appendChild(cloud); 
                let smokeObj = { x: sx, y: sy, element: cloud }; 
                activeSmokes.push(smokeObj); 
                setTimeout(() => { cloud.remove(); activeSmokes = activeSmokes.filter(s => s !== smokeObj); }, 5000); 
            } 
        } 
    }
}

function castPoisonSmoke(p) {
    if (abilityAmmo < 3 || p.cooldownA2) return; abilityAmmo -= 3; updateAmmoUI(); setPlayerCooldown(p, 'a2', 3000); playSound('smoke');
    let rPoison = hasCoffee(p) ? 4 : 2; let hitBoss = false; let hitSnakes = new Set(); let hitGreatBoss = false;
    for (let dy = -rPoison; dy <= rPoison; dy++) { for (let dx = -rPoison; dx <= rPoison; dx++) { let px = p.x + dx; let py = p.y + dy; if (px >= 0 && px < cols && py >= 0 && py < rows) { if (boss.active && px === boss.x && py === boss.y) hitBoss = true; if (isGreatSnakeRoom && greatBoss.active) { if (greatBoss.body.some(b => b.x === px && b.y === py)) hitGreatBoss = true; } let pObj = {x:px, y:py}; activePoisons.push(pObj); let cloud = document.createElement('div'); cloud.classList.add('poison-cloud'); cloud.style.left = (px * step) + 'px'; cloud.style.top = (py * step) + 'px'; board.appendChild(cloud); setTimeout(() => { cloud.remove(); activePoisons = activePoisons.filter(a => a !== pObj); }, 400); rabbits.forEach(r => { if (r.x === px && r.y === py) damageRabbit(r); }); snakes.forEach(s => { if ((s.headX === px && s.headY === py) || (s.tailX === px && s.tailY === py)) hitSnakes.add(s); }); } } }
    if (hitBoss) damageBoss(1); if (hitGreatBoss) damageGreatBoss(1); hitSnakes.forEach(s => damageSnake(s, 1));
    rabbits = rabbits.filter(r => r.hp > 0); snakes = snakes.filter(s => s.hp > 0);
}

function shootLaser(p) {
    if (abilityAmmo < 1 || p.cooldownA1) return; abilityAmmo -= 1; updateAmmoUI(); setPlayerCooldown(p, 'a1', 1000); 
    if (hasCoffee(p)) { playSound('super_pew'); } else { playSound('pew'); }
    let dir = p.lastDir; let maxLen = hasCoffee(p) ? 999 : 5; let beamLength = 0; let isTriple = false; let hitSnakes = new Set(); let hitGreatBoss = false;

    let applyLaserDmg = (lx, ly) => {
        if (lx < 0 || lx >= cols || ly < 0 || ly >= rows) return;
        if (grid[ly][lx] === 2 && !inBossRoom && !isGreatSnakeRoom) { grid[ly][lx] = 0; let wall = document.getElementById(`wall-${lx}-${ly}`); if (wall) wall.remove(); } else if (grid[ly][lx] === 1) { dig(lx, ly); }
        rocks = rocks.filter(rock => { if (rock.x === lx && rock.y === ly) { rock.element.remove(); return false; } return true; });
        rabbits.forEach(r => { if (r.x === lx && r.y === ly) damageRabbit(r); });
        snakes.forEach(s => { if ((s.headX === lx && s.headY === ly) || (s.tailX === lx && s.tailY === ly)) hitSnakes.add(s); });
        if (boss.active && lx === boss.x && ly === boss.y) damageBoss(1);
        if (isGreatSnakeRoom && greatBoss.active) { if (greatBoss.body.some(b => b.x === lx && b.y === ly)) hitGreatBoss = true; }
    };

    for (let i = 1; i <= maxLen; i++) {
        let tx = p.x + dir.dx * i; let ty = p.y + dir.dy * i;
        if (tx < 0 || tx >= cols || ty < 0 || ty >= rows) break; beamLength++;
        if (!isTriple) { let cIdx = coffees.findIndex(c => c.x === tx && c.y === ty); if (cIdx !== -1) { isTriple = true; playSound('super_pew'); } }
        applyLaserDmg(tx, ty);
        if (isTriple) { let perpX = Math.abs(dir.dy); let perpY = Math.abs(dir.dx); applyLaserDmg(tx + perpX, ty + perpY); applyLaserDmg(tx - perpX, ty - perpY); }
    }
    if (hitGreatBoss) damageGreatBoss(1);
    hitSnakes.forEach(s => damageSnake(s, 1));
    rabbits = rabbits.filter(r => r.hp > 0); snakes = snakes.filter(s => s.hp > 0);
    
    if (beamLength > 0) {
        let laserEl = document.createElement('div'); laserEl.classList.add('laser-beam');
        let lWidth = isTriple ? (dir.dy !== 0 ? (step*3)+'px' : (beamLength*step)+'px') : (dir.dy !== 0 ? '10px' : (beamLength*step)+'px');
        let lHeight = isTriple ? (dir.dx !== 0 ? (step*3)+'px' : (beamLength*step)+'px') : (dir.dx !== 0 ? '10px' : (beamLength*step)+'px');
        let offX = isTriple && dir.dy !== 0 ? -step : 15; let offY = isTriple && dir.dx !== 0 ? -step : 15;
        if (dir.dx === 1) { laserEl.style.left = (p.x * step + step) + 'px'; laserEl.style.top = (p.y * step + offY) + 'px'; } 
        else if (dir.dx === -1) { laserEl.style.left = ((p.x - beamLength) * step + step) + 'px'; laserEl.style.top = (p.y * step + offY) + 'px'; } 
        else if (dir.dy === 1) { laserEl.style.left = (p.x * step + offX) + 'px'; laserEl.style.top = (p.y * step + step) + 'px'; } 
        else if (dir.dy === -1) { laserEl.style.left = (p.x * step + offX) + 'px'; laserEl.style.top = ((p.y - beamLength) * step + step) + 'px'; }
        laserEl.style.width = lWidth; laserEl.style.height = lHeight; board.appendChild(laserEl); setTimeout(() => { laserEl.style.opacity = '0'; }, 150); setTimeout(() => { laserEl.remove(); }, 350);
    }
}

function castHeal(p) {
    if (abilityAmmo < 2 || p.cooldownA2) return; abilityAmmo -= 2; updateAmmoUI(); setPlayerCooldown(p, 'a2', 1500); playSound('heal'); 
    let blueEye = p.element.querySelector('.eye.right'); if (blueEye) { blueEye.classList.add('eye-flash'); setTimeout(() => blueEye.classList.remove('eye-flash'), 500); }
    
    players.forEach(player => { 
        if (player.hp < 3 || player.type === 'coffeebara') { let wasDead = player.hp <= 0; player.hp++; if (wasDead) { player.element.style.display = 'block'; player.element.style.filter = 'none'; player.x = p.x; player.y = p.y; player.invulnerable = true; player.element.classList.add('invulnerable'); setTimeout(() => { player.invulnerable = false; player.element.classList.remove('invulnerable'); }, 2000); } } 
        player.element.classList.add('healing'); setTimeout(() => player.element.classList.remove('healing'), 600); 
    });
    updateHPUI();

    let dmgRadius = hasCoffee(p) ? 3 : 2; let possibleTargets = [];
    players.forEach(player => {
        if (player.hp > 0) {
            phantoms.forEach(ph => {
                if (Math.abs(ph.x - player.x) <= dmgRadius && Math.abs(ph.y - player.y) <= dmgRadius) {
                    ph.invulnerable = true; ph.element.classList.add('immortal-phantom');
                    setTimeout(() => { ph.invulnerable = false; ph.element.classList.remove('immortal-phantom'); }, 5000);
                }
            });
            for (let dy = -1; dy <= 1; dy++) { for (let dx = -1; dx <= 1; dx++) { let wx = player.x + dx; let wy = player.y + dy; if (wx >= 0 && wx < cols && wy >= 0 && wy < rows) { if (grid[wy][wx] === 2 && !inBossRoom && !isGreatSnakeRoom) { grid[wy][wx] = 0; let wall = document.getElementById(`wall-${wx}-${wy}`); if (wall) wall.remove(); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (wx * step) + 'px'; boom.style.top = (wy * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); } } } }
            if (boss.active && boss.hp > 0 && Math.abs(boss.x - player.x) <= dmgRadius && Math.abs(boss.y - player.y) <= dmgRadius) { if (!possibleTargets.some(t => t.type === 'boss')) possibleTargets.push({type: 'boss'}); }
            if (greatBoss.active && greatBoss.hp > 0) { if (greatBoss.body.some(b => Math.abs(b.x - player.x) <= dmgRadius && Math.abs(b.y - player.y) <= dmgRadius)) { if (!possibleTargets.some(t => t.type === 'greatBoss')) possibleTargets.push({type: 'greatBoss'}); } }
            rabbits.forEach(rabbit => { if (Math.abs(rabbit.x - player.x) <= dmgRadius && Math.abs(rabbit.y - player.y) <= dmgRadius) { if (!possibleTargets.some(t => t.type === 'rabbit' && t.obj === rabbit)) possibleTargets.push({type: 'rabbit', obj: rabbit}); } });
            snakes.forEach(snake => { if ((Math.abs(snake.headX - player.x) <= dmgRadius && Math.abs(snake.headY - player.y) <= dmgRadius) || (Math.abs(snake.tailX - player.x) <= dmgRadius && Math.abs(snake.tailY - player.y) <= dmgRadius)) { possibleTargets.push({type: 'snake', obj: snake}); } });
        }
    });

    if (possibleTargets.length > 0) {
        let hitTarget = possibleTargets[Math.floor(Math.random() * possibleTargets.length)];
        if (hitTarget.type === 'boss') { damageBoss(1); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (boss.x * step) + 'px'; boom.style.top = (boss.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); } 
        else if (hitTarget.type === 'greatBoss') { damageGreatBoss(1); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (greatBoss.body[0].x * step) + 'px'; boom.style.top = (greatBoss.body[0].y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
        else if (hitTarget.type === 'rabbit') { let rabbit = hitTarget.obj; damageRabbit(rabbit, 1); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (rabbit.x * step) + 'px'; boom.style.top = (rabbit.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
        else if (hitTarget.type === 'snake') { let snake = hitTarget.obj; damageSnake(snake, 1); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (snake.headX * step) + 'px'; boom.style.top = (snake.headY * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
    }
    rabbits = rabbits.filter(r => r.hp > 0); snakes = snakes.filter(s => s.hp > 0);
}

function toggleGhostMode(p) { if (p.cooldownA1) return; if (p.isGhostMode) { turnOffGhostMode(p); } else { if (abilityAmmo <= 0) return; abilityAmmo--; updateAmmoUI(); p.isGhostMode = true; p.element.classList.add('invisible-mode'); playSound('invis'); p.flickerTimeout = setTimeout(() => { if (p.isGhostMode) p.element.classList.add('flickering'); }, 2000); let duration = hasCoffee(p) ? 6000 : 3000; p.ghostTimeout = setTimeout(() => { if (p.isGhostMode) turnOffGhostMode(p); }, duration); } }
function turnOffGhostMode(p) { p.isGhostMode = false; p.element.classList.remove('invisible-mode', 'flickering'); clearTimeout(p.ghostTimeout); clearTimeout(p.flickerTimeout); if (grid[p.y][p.x] === 2 || rocks.some(r=>r.x===p.x && r.y===p.y)) { p.hp = 0; takeDamage(p); return; } setPlayerCooldown(p, 'a1', 4000); }

function castPhantoms(p) {
    if (abilityAmmo < 3 || p.cooldownA2) return; abilityAmmo -= 3; updateAmmoUI(); setPlayerCooldown(p, 'a2', 4000); playSound('invis');
    let spawnPhantom = (dx, dy, pType) => { let px = p.x + dx; let py = p.y + dy; if (px < 0 || px >= cols || py < 0 || py >= rows || grid[py][px] === 2 || rocks.some(r=>r.x===px && r.y===py)) { px = p.x; py = p.y; } dig(px, py); let phEl = document.createElement('div'); phEl.classList.add('player-char', 'is-jiji', 'phantom'); phEl.innerHTML = `<div class="ear left"></div><div class="ear right"></div><div class="eye left"><div class="pupil"></div></div><div class="eye right"><div class="pupil"></div></div><div class="nose"></div><div class="mouth"></div><div class="whisker left top"></div><div class="whisker left bottom"></div><div class="whisker right top"></div><div class="whisker right bottom"></div>`; board.appendChild(phEl); phantoms.push({ x: px, y: py, type: pType, hp: 1, element: phEl, invulnerable: false }); };
    spawnPhantom(-1, 0, 'distract'); spawnPhantom(1, 0, 'attack'); drawAll();
}

function castBrewCoffee(p) { if (abilityAmmo < 1 || p.cooldownA1) return; abilityAmmo -= 1; updateAmmoUI(); setPlayerCooldown(p, 'a1', 2000); playSound('brew'); speakCoffeebara(); let coffeeEl = document.createElement('div'); coffeeEl.classList.add('coffee-cup'); board.appendChild(coffeeEl); coffees.push({ x: p.x, y: p.y, element: coffeeEl }); drawAll(); }
function castDig(p) { if (abilityAmmo < 3 || p.cooldownA2) return; abilityAmmo -= 3; updateAmmoUI(); setPlayerCooldown(p, 'a2', 6000); playSound('dig'); p.isUnderground = true; p.element.classList.add('underground'); setTimeout(() => { p.isUnderground = false; p.element.classList.remove('underground'); if (grid[p.y][p.x] === 2 || rocks.some(r => r.x === p.x && r.y === p.y)) { p.hp = 0; takeDamage(p); } }, 4000); }

// ====== Отрисовка и Камера ======

function drawAll() {
    players.forEach(p => { if (p.hp > 0) { let offset = (p.type === 'jiji' || p.type === 'coffeebara') ? 0 : 2; p.element.style.left = (p.x * step + offset) + 'px'; p.element.style.top = (p.y * step + offset) + 'px'; } });
    phantoms.forEach(ph => { ph.element.style.left = (ph.x * step) + 'px'; ph.element.style.top = (ph.y * step) + 'px'; });
    if (boss.active && boss.hp > 0) { boss.element.style.left = (boss.x * step) + 'px'; boss.element.style.top = (boss.y * step) + 'px'; }
    if (greatBoss.active || isGreatSnakeRoom) { greatBoss.body.forEach((b, i) => { let el = greatBoss.elements[i]; if(el){ el.style.left = (b.x * step) + 'px'; el.style.top = (b.y * step) + 'px'; } }); }
    greenRabbits.forEach(gr => { gr.element.style.left = (gr.x * step) + 'px'; gr.element.style.top = (gr.y * step) + 'px'; });
    rocks.forEach(rock => { rock.element.style.left = (rock.x * step) + 'px'; rock.element.style.top = (rock.y * step) + 'px'; });
    waters.forEach(water => { water.element.style.left = (water.x * step) + 'px'; water.element.style.top = (water.y * step) + 'px'; });
    coffees.forEach(coffee => { coffee.element.style.left = (coffee.x * step) + 'px'; coffee.element.style.top = (coffee.y * step) + 'px'; });
    candies.forEach(candy => { candy.element.style.left = (candy.x * step) + 'px'; candy.element.style.top = (candy.y * step) + 'px'; });
    peppers.forEach(pepper => { pepper.element.style.left = (pepper.x * step) + 'px'; pepper.element.style.top = (pepper.y * step) + 'px'; });
    rabbits.forEach(rabbit => { rabbit.element.style.left = (rabbit.x * step) + 'px'; rabbit.element.style.top = (rabbit.y * step) + 'px'; });
    snakes.forEach(snake => { snake.headEl.style.left = (snake.headX * step) + 'px'; snake.headEl.style.top = (snake.headY * step) + 'px'; snake.tailEl.style.left = (snake.tailX * step) + 'px'; snake.tailEl.style.top = (snake.tailY * step) + 'px'; });
    if (portal.active && portal.element) { portal.element.style.left = (portal.x * step) + 'px'; portal.element.style.top = (portal.y * step) + 'px'; }
    if (bluePortal.active && bluePortal.element) { bluePortal.element.style.left = (bluePortal.x * step) + 'px'; bluePortal.element.style.top = (bluePortal.y * step) + 'px'; }
    if (pillow.active && pillow.element) { pillow.element.style.left = (pillow.x * step) + 'px'; pillow.element.style.top = (pillow.y * step) + 'px'; }
    if (goldenBerry.active && goldenBerry.element) { goldenBerry.element.style.left = (goldenBerry.x * step) + 'px'; goldenBerry.element.style.top = (goldenBerry.y * step) + 'px'; }
    updateCamera();
}

function updateCamera() {
    const CAMERA_ZOOM = 1.6; 
    const viewWidth = cameraView.clientWidth / CAMERA_ZOOM; 
    const viewHeight = cameraView.clientHeight / CAMERA_ZOOM;
    
    let alivePlayers = players.filter(p => p.hp > 0); if (alivePlayers.length === 0) return; 
    let focusX = 0, focusY = 0; if (alivePlayers.length === 1) { focusX = alivePlayers[0].x * step; focusY = alivePlayers[0].y * step; } else { focusX = ((alivePlayers[0].x + alivePlayers[1].x) / 2) * step; focusY = ((alivePlayers[0].y + alivePlayers[1].y) / 2) * step; }
    const marginPxX = Math.min(5 * step, viewWidth / 2.5); const marginPxY = Math.min(4 * step, viewHeight / 2.5); 
    
    if (focusX - cameraX > viewWidth - marginPxX) { cameraX = focusX - viewWidth + marginPxX; } else if (focusX - cameraX < marginPxX) { cameraX = focusX - marginPxX; }
    if (focusY - cameraY > viewHeight - marginPxY) { cameraY = focusY - viewHeight + marginPxY; } else if (focusY - cameraY < marginPxY) { cameraY = focusY - marginPxY; }
    
    const maxCameraX = Math.max(0, (cols * step) - viewWidth); const maxCameraY = Math.max(0, (rows * step) - viewHeight);
    cameraX = Math.max(0, Math.min(cameraX, maxCameraX)); cameraY = Math.max(0, Math.min(cameraY, maxCameraY));
    
    board.style.transformOrigin = '0 0';
    board.style.transform = `scale(${CAMERA_ZOOM}) translate(${-cameraX}px, ${-cameraY}px)`;
}
window.addEventListener('resize', updateCamera);

// ====== ГРАВИТАЦИЯ И ВОДА ======

function spawnItem() {
    let newX, newY; do { newX = Math.floor(Math.random() * cols); newY = Math.floor(Math.random() * rows); } while (grid[newY][newX] === 2 || players.some(p => p.hp > 0 && p.x === newX && p.y === newY) || rocks.some(r=>r.x===newX && r.y===newY));
    let rand = Math.random();
    if (rand < 0.33) { let pepperEl = document.createElement('div'); pepperEl.classList.add('pepper'); board.appendChild(pepperEl); peppers.push({ x: newX, y: newY, element: pepperEl }); } 
    else { 
        if (Math.random() < 0.10 && !isTutorial) { let coffeeEl = document.createElement('div'); coffeeEl.classList.add('coffee-cup'); board.appendChild(coffeeEl); coffees.push({ x: newX, y: newY, element: coffeeEl }); }
        else { let candyEl = document.createElement('div'); candyEl.classList.add('candy'); board.appendChild(candyEl); candies.push({ x: newX, y: newY, element: candyEl }); }
    }
    drawAll();
}

function startGravityTimer() {
    setInterval(function() {
        if (isGreatSnakeRoom && (greatBoss.state === 'finishing' || greatBoss.state === 'dead')) return;

        // ФИЗИКА ВОДЫ
        waters.forEach(w => {
            let cx = w.x; let cy = w.y; let ny = cy + 1;
            if (ny < rows && grid[ny][cx] === 0 && !rocks.some(r=>r.x===cx && r.y===ny) && !waters.some(wa=>wa.x===cx && wa.y===ny)) {
                w.y = ny;
            } else if (ny < rows) {
                let lX = cx - 1; let rX = cx + 1;
                let cL = lX >= 0 && grid[cy][lX] === 0 && grid[ny][lX] === 0 && !rocks.some(r=>r.x===lX && (r.y===cy || r.y===ny)) && !waters.some(wa=>wa.x===lX && (wa.y===cy || wa.y===ny));
                let cR = rX < cols && grid[cy][rX] === 0 && grid[ny][rX] === 0 && !rocks.some(r=>r.x===rX && (r.y===cy || r.y===ny)) && !waters.some(wa=>wa.x===rX && (wa.y===cy || wa.y===ny));
                if (cL && cR) { w.x = Math.random() < 0.5 ? lX : rX; w.y = ny; } 
                else if (cL) { w.x = lX; w.y = ny; } 
                else if (cR) { w.x = rX; w.y = ny; }
            }
            
            let killedSomeone = false;
            players.forEach(p => { 
                if (p.hp > 0 && p.x === w.x && p.y === w.y && !p.isGhostMode && !p.invulnerable && !p.devGodMode) { 
                    p.hp = 1; p.halfHp = 0; takeDamage(p); killedSomeone = true; 
                } 
            });
            rabbits.forEach(r => { if (r.hp > 0 && r.x === w.x && r.y === w.y) { damageRabbit(r, 99); killedSomeone = true; } });
            if (killedSomeone) {
                w.hp = 0; w.element.remove();
                let steam = document.createElement('div'); steam.classList.add('steam'); steam.style.left = (w.x * step) + 'px'; steam.style.top = (w.y * step) + 'px'; board.appendChild(steam); setTimeout(() => steam.remove(), 500);
            }
        });
        waters = waters.filter(w => w.hp !== 0);

        coffees.forEach(coffee => { if (coffee.y < rows - 1 && grid[coffee.y + 1][coffee.x] === 0 && !players.some(p => p.hp > 0 && p.x === coffee.x && p.y === coffee.y + 1) && !rocks.some(r=>r.x === coffee.x && r.y === coffee.y + 1)) { coffee.y++; } });
        candies.forEach(candy => { if (candy.y < rows - 1 && grid[candy.y + 1][candy.x] === 0 && !players.some(p => p.hp > 0 && p.x === candy.x && p.y === candy.y + 1) && !rocks.some(r=>r.x === candy.x && r.y === candy.y + 1)) { candy.y++; } });
        peppers.forEach(pepper => { if (pepper.y < rows - 1 && grid[pepper.y + 1][pepper.x] === 0 && !players.some(p => p.hp > 0 && p.x === pepper.x && p.y === pepper.y + 1) && !rocks.some(r=>r.x === pepper.x && r.y === pepper.y + 1)) { pepper.y++; } });
        rocks.sort((a, b) => b.y - a.y); 
        rocks.forEach(rock => {
            let cx = rock.x; let cy = rock.y; let ny = cy + 1;
            if (ny < rows && grid[ny][cx] === 0 && !rocks.some(r => r.x === cx && r.y === ny)) {
                let playerBelow = players.find(p => p.hp > 0 && p.x === cx && p.y === ny && !p.isGhostMode && !p.isUnderground);
                if (playerBelow) { if (rock.falling) { takeDamage(playerBelow); rock.element.remove(); rocks = rocks.filter(r => r !== rock); } else { rock.falling = false; } return; }
                
                let phBelow = phantoms.find(ph => ph.x === cx && ph.y === ny);
                if (phBelow && rock.falling && !phBelow.invulnerable) { phBelow.hp = 0; phBelow.element.remove(); phantoms = phantoms.filter(ph => ph.hp > 0); }

                if (boss.active && boss.x === cx && boss.y === ny) { if (rock.falling) { damageBoss(1); rock.element.remove(); rocks = rocks.filter(r => r !== rock); } else { rock.falling = false; } return; }
                if (greatBoss.active && greatBoss.body.some(b => b.x === cx && b.y === ny)) { if (rock.falling) { damageGreatBoss(1); rock.element.remove(); rocks = rocks.filter(r => r !== rock); } else { rock.falling = false; } return; }

                let rabbitBelow = rabbits.find(r => r.x === cx && r.y === ny);
                if (rabbitBelow) { if (!rabbitBelow.isGuardian && rock.falling) { damageRabbit(rabbitBelow); rock.y = ny; } else { rock.falling = false; } return; }

                let snakeBelow = snakes.find(s => (s.headX === cx && s.headY === ny) || (s.tailX === cx && s.tailY === ny));
                if (snakeBelow) { if (rock.falling) { damageSnake(snakeBelow, 1); rock.y = ny; } else { rock.falling = false; } return; }

                rock.y = ny; rock.falling = true; return;
            }
            let belowIsBlock = ny >= rows || grid[ny][cx] === 2 || rocks.some(r => r.x === cx && r.y === ny);
            if (belowIsBlock && ny < rows) { 
                let leftX = cx - 1; if (leftX >= 0 && grid[cy][leftX] === 0 && !rocks.some(r => r.x === leftX && r.y === cy) && grid[ny][leftX] === 0 && !rocks.some(r => r.x === leftX && r.y === ny)) { rock.x = leftX; rock.y = ny; rock.falling = true; return; }
                let rightX = cx + 1; if (rightX < cols && grid[cy][rightX] === 0 && !rocks.some(r => r.x === rightX && r.y === cy) && grid[ny][rightX] === 0 && !rocks.some(r => r.x === rightX && r.y === ny)) { rock.x = rightX; rock.y = ny; rock.falling = true; return; }
            }
            rock.falling = false;
        }); drawAll();
        rabbits = rabbits.filter(r => r.hp > 0); snakes = snakes.filter(s => s.hp > 0);
    }, 200);
}

// ====== ИИ ======
const DIRS = [ {dx: 0, dy: -1}, {dx: 1, dy: 0}, {dx: 0, dy: 1}, {dx: -1, dy: 0} ];

function isCellSafeForEntity(nx, ny, canDig = false, ignoreSnake = null) { 
    if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) return false; 
    if (grid[ny][nx] === 2) return false; 
    if (portal.active && portal.x === nx && portal.y === ny) return false; 
    if (bluePortal.active && bluePortal.x === nx && bluePortal.y === ny) return false; 
    let hasPlayer = players.some(p => p.hp > 0 && p.x === nx && p.y === ny && !p.isUnderground);
    let hasPhantom = phantoms.some(ph => ph.x === nx && ph.y === ny);
    let hasSnake = snakes.some(s => s !== ignoreSnake && ((s.headX === nx && s.headY === ny) || (s.tailX === nx && s.tailY === ny)));
    let hasGreatSnake = greatBoss.body.some(b => b.x === nx && b.y === ny);
    if (!canDig && grid[ny][nx] !== 0 && !hasPlayer && !hasPhantom && !hasSnake && !hasGreatSnake) return false; 
    if (rocks.some(r => r.x === nx && r.y === ny)) return false; 
    if (hasSnake || hasGreatSnake) return false; 
    return true; 
}

function getPathToClosestEnemy(startX, startY) {
    let queue = [{x: startX, y: startY, path: []}]; let visited = Array(rows).fill(0).map(() => Array(cols).fill(false)); visited[startY][startX] = true;
    while (queue.length > 0) {
        let curr = queue.shift(); 
        let targetRabbit = rabbits.find(r => r.x === curr.x && r.y === curr.y);
        let targetBoss = (boss.active && boss.x === curr.x && boss.y === curr.y);
        let targetSnake = snakes.find(s => (s.headX===curr.x && s.headY===curr.y) || (s.tailX===curr.x && s.tailY===curr.y));
        let targetGreatBoss = (greatBoss.active && greatBoss.body.some(b => b.x === curr.x && b.y === curr.y));
        if (targetRabbit || targetBoss || targetSnake || targetGreatBoss) { return curr.path.length > 0 ? curr.path[0] : null; }
        for (let dir of DIRS) { let nx = curr.x + dir.dx; let ny = curr.y + dir.dy; if (isCellSafeForEntity(nx, ny, true) && !visited[ny][nx]) { visited[ny][nx] = true; queue.push({x: nx, y: ny, path: [...curr.path, {x: nx, y: ny}]}); } }
    } return null; 
}

function getPathToClosestLoot(startX, startY) {
    let queue = [{x: startX, y: startY, path: []}];
    let visited = Array(rows).fill(0).map(() => Array(cols).fill(false));
    visited[startY][startX] = true;
    
    while (queue.length > 0) {
        let curr = queue.shift();
        
        let foundLoot = candies.find(c => c.x === curr.x && c.y === curr.y) ||
                        peppers.find(p => p.x === curr.x && p.y === curr.y) ||
                        coffees.find(c => c.x === curr.x && c.y === curr.y);
                        
        if (foundLoot) return curr.path.length > 0 ? curr.path[0] : null;

        for (let dir of DIRS) {
            let nx = curr.x + dir.dx; let ny = curr.y + dir.dy;
            if (isCellSafeForEntity(nx, ny, false) && !visited[ny][nx]) {
                visited[ny][nx] = true; 
                queue.push({x: nx, y: ny, path: [...curr.path, {x: nx, y: ny}]});
            }
        }
    }
    return null;
}

function getPathToClosestTarget(startX, startY, rabbitType) {
    let queue = [{x: startX, y: startY, path: []}]; let visited = Array(rows).fill(0).map(() => Array(cols).fill(false)); visited[startY][startX] = true;
    while (queue.length > 0) {
        let curr = queue.shift(); 
        let targetPlayer = players.find(p => p.hp > 0 && curr.x === p.x && curr.y === p.y && !p.isGhostMode && !p.isUnderground && !(rabbitType === 'black' && p.type === 'jiji'));
        let targetPhantom = phantoms.find(ph => curr.x === ph.x && curr.y === ph.y); 
        let targetGreen = greenRabbits.find(g => curr.x === g.x && curr.y === g.y);
        if (targetPlayer || targetPhantom || targetGreen) { return curr.path.length > 0 ? curr.path[0] : null; }
        for (let dir of DIRS) { let nx = curr.x + dir.dx; let ny = curr.y + dir.dy; if (isCellSafeForEntity(nx, ny, false) && !visited[ny][nx]) { visited[ny][nx] = true; queue.push({x: nx, y: ny, path: [...curr.path, {x: nx, y: ny}]}); } }
    } return null; 
}

function getPathForSnake(snake) {
    let queue = [{x: snake.headX, y: snake.headY, path: []}]; let visited = Array(rows).fill(0).map(() => Array(cols).fill(false)); visited[snake.headY][snake.headX] = true;
    while (queue.length > 0) {
        let curr = queue.shift(); 
        let targetRabbit = rabbits.find(r => r.x === curr.x && r.y === curr.y);
        let targetJiji = players.find(p => p.hp > 0 && p.type === 'jiji' && curr.x === p.x && curr.y === p.y && !p.isGhostMode && !p.isUnderground);
        let targetGreen = greenRabbits.find(g => curr.x === g.x && curr.y === g.y);
        if (targetRabbit || targetJiji || targetGreen) { return curr.path.length > 0 ? curr.path[0] : null; }
        for (let dir of DIRS) { let nx = curr.x + dir.dx; let ny = curr.y + dir.dy; if (isCellSafeForEntity(nx, ny, false, snake) && !visited[ny][nx]) { visited[ny][nx] = true; queue.push({x: nx, y: ny, path: [...curr.path, {x: nx, y: ny}]}); } }
    } return null; 
}

function doLeftHandRule(rabbit) {
    if (rabbit.hasWall === undefined) rabbit.hasWall = false;
    let leftDir = (rabbit.dir + 3) % 4; let leftNx = rabbit.x + DIRS[leftDir].dx; let leftNy = rabbit.y + DIRS[leftDir].dy;
    if (!isCellSafeForEntity(leftNx, leftNy, false)) rabbit.hasWall = true;
    if (!rabbit.hasWall) {
        let forwardNx = rabbit.x + DIRS[rabbit.dir].dx; let forwardNy = rabbit.y + DIRS[rabbit.dir].dy;
        if (isCellSafeForEntity(forwardNx, forwardNy, false)) { rabbit.x = forwardNx; rabbit.y = forwardNy; } 
        else { rabbit.hasWall = true; rabbit.dir = (rabbit.dir + 1) % 4; } return;
    }
    let checks = [ (rabbit.dir + 3) % 4, rabbit.dir, (rabbit.dir + 1) % 4, (rabbit.dir + 2) % 4 ];
    for (let i = 0; i < checks.length; i++) {
        let checkDir = checks[i]; let nx = rabbit.x + DIRS[checkDir].dx; let ny = rabbit.y + DIRS[checkDir].dy;
        if (isCellSafeForEntity(nx, ny, false)) {
            rabbit.x = nx; rabbit.y = ny; rabbit.dir = checkDir;
            let openSpace = true; for(let d=0; d<4; d++) { if (!isCellSafeForEntity(rabbit.x + DIRS[d].dx, rabbit.y + DIRS[d].dy, false)) { openSpace = false; break; } }
            if (openSpace) rabbit.hasWall = false; break;
        }
    }
}

function doLeftHandRuleSnake(snake) {
    if (snake.hasWall === undefined) snake.hasWall = false;
    let leftDir = (snake.dir + 3) % 4; let leftNx = snake.headX + DIRS[leftDir].dx; let leftNy = snake.headY + DIRS[leftDir].dy;
    if (!isCellSafeForEntity(leftNx, leftNy, false, snake)) snake.hasWall = true;
    if (!snake.hasWall) {
        let forwardNx = snake.headX + DIRS[snake.dir].dx; let forwardNy = snake.headY + DIRS[snake.dir].dy;
        if (isCellSafeForEntity(forwardNx, forwardNy, false, snake)) { return {x: forwardNx, y: forwardNy, dir: snake.dir}; } 
        else { snake.hasWall = true; snake.dir = (snake.dir + 1) % 4; return null; }
    }
    let checks = [ (snake.dir + 3) % 4, snake.dir, (snake.dir + 1) % 4, (snake.dir + 2) % 4 ];
    for (let i = 0; i < checks.length; i++) {
        let checkDir = checks[i]; let nx = snake.headX + DIRS[checkDir].dx; let ny = snake.headY + DIRS[checkDir].dy;
        if (isCellSafeForEntity(nx, ny, false, snake)) {
            let openSpace = true; for(let d=0; d<4; d++) { if (!isCellSafeForEntity(snake.headX + DIRS[d].dx, snake.headY + DIRS[d].dy, false, snake)) { openSpace = false; break; } }
            if (openSpace) snake.hasWall = false; return {x: nx, y: ny, dir: checkDir};
        }
    } return null;
}

function startRabbitTimer() {
    setInterval(function() {
        if (isGreatSnakeRoom && (greatBoss.state === 'finishing' || greatBoss.state === 'dead')) return;

        phantoms.forEach(ph => {
            if (ph.type === 'distract') {
                let nextStep = getPathToClosestLoot(ph.x, ph.y);
                if (nextStep) {
                    ph.x = nextStep.x; ph.y = nextStep.y; dig(ph.x, ph.y);
                } else {
                    let checkDir = Math.floor(Math.random()*4);
                    let nx = ph.x + DIRS[checkDir].dx; let ny = ph.y + DIRS[checkDir].dy;
                    if (isCellSafeForEntity(nx, ny, true)) { ph.x = nx; ph.y = ny; dig(nx,ny); }
                }

                let cIdx = candies.findIndex(c => c.x === ph.x && c.y === ph.y);
                if (cIdx !== -1) { 
                    score++; 
                    scoreElement.innerText = (inBossRoom || isPhase1 || isSnakePhase || isGreatSnakeRoom || portal.isFinalMazePhase || portal.isLakePhase) ? scoreElement.innerText : score; 
                    candies[cIdx].element.remove(); candies.splice(cIdx, 1); playSound('pew'); checkPortalSpawn(); 
                }

                let pIdx = peppers.findIndex(p => p.x === ph.x && p.y === ph.y);
                if (pIdx !== -1) { abilityAmmo++; updateAmmoUI(); peppers[pIdx].element.remove(); peppers.splice(pIdx, 1); playSound('pew'); }

                let cofIdx = coffees.findIndex(c => c.x === ph.x && c.y === ph.y);
                if (cofIdx !== -1) {
                    coffees[cofIdx].element.remove(); coffees.splice(cofIdx, 1); playSound('heal');
                    let jiji = players.find(pl => pl.type === 'jiji' && pl.hp > 0);
                    if (jiji) {
                        jiji.coffeeEndTime = Date.now() + 14000;
                        jiji.element.classList.add('coffee-aura');
                        setTimeout(() => { if (!hasCoffee(jiji)) jiji.element.classList.remove('coffee-aura'); }, 14000);
                    }
                }
            } 
            else if (ph.type === 'attack') { let nextStep = getPathToClosestEnemy(ph.x, ph.y); if (nextStep) { ph.x = nextStep.x; ph.y = nextStep.y; dig(ph.x, ph.y); } }
            
            if (boss.active && ph.x === boss.x && ph.y === boss.y) { playSound('super_boom'); damageBoss(1); if (!ph.invulnerable) { ph.hp = 0; ph.element.remove(); } let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (ph.x * step) + 'px'; boom.style.top = (ph.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
            if (greatBoss.active && greatBoss.body.some(b => b.x === ph.x && b.y === ph.y)) { playSound('super_boom'); damageGreatBoss(1); if (!ph.invulnerable) { ph.hp = 0; ph.element.remove(); } let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (ph.x * step) + 'px'; boom.style.top = (ph.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
            
            snakes.forEach(s => { if ((ph.x === s.headX && ph.y === s.headY) || (ph.x === s.tailX && ph.y === s.tailY)) { if(!ph.invulnerable){ ph.hp = 0; ph.element.remove(); } if(ph.type === 'attack'){ damageSnake(s,1); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (ph.x * step) + 'px'; boom.style.top = (ph.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); } } });
            
            rabbits.forEach(rabbit => {
                if (ph.x === rabbit.x && ph.y === rabbit.y) {
                    if (!ph.invulnerable) { ph.hp = 0; ph.element.remove(); }
                    if (ph.type === 'attack') { playSound('boom'); damageRabbit(rabbit, 1); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (ph.x * step) + 'px'; boom.style.top = (ph.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
                }
            });
        });
        phantoms = phantoms.filter(ph => ph.hp > 0);

        greenRabbits.forEach(gr => {
            if (gr.hp <= 0) return;
            if (greatBoss.active && greatBoss.hp > 0) {
                let head = greatBoss.body[0];
                let dx = Math.sign(head.x - gr.x); let dy = Math.sign(head.y - gr.y);
                if (dx!==0 && dy!==0) { if(Math.random()<0.5) dy=0; else dx=0; }
                let nx = gr.x + dx; let ny = gr.y + dy;
                if (nx>=0 && nx<cols && ny>=0 && ny<rows && grid[ny][nx] !== 2) { gr.x = nx; gr.y = ny; }
                let hitBoss = greatBoss.body.some(b => b.x === gr.x && b.y === gr.y);
                if (hitBoss) { 
                    playSound('boom'); 
                    let isHead = (gr.x === head.x && gr.y === head.y);
                    damageGreatBoss(isHead ? 2 : 1); 
                    let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (gr.x * step) + 'px'; boom.style.top = (gr.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); gr.hp = 0; gr.element.remove(); 
                }
            }
        });
        greenRabbits = greenRabbits.filter(g => g.hp > 0);

        rabbits.forEach(rabbit => {
            if (rabbit.hp <= 0) return;
            if (activeSmokes.some(s => s.x === rabbit.x && s.y === rabbit.y)) return; 
            
            if (rabbit.type === 'blue') {
                if (Math.random() < 0.15) {
                    let bx = rabbit.x; let by = rabbit.y; showWarning(bx - 1, by - 1, 3, 3, 600, 'warning-blue');
                    setTimeout(() => {
                        playSound('boom'); let effect = document.createElement('div'); effect.classList.add('blue-boom'); effect.style.left = ((bx-1) * step) + 'px'; effect.style.top = ((by-1) * step) + 'px'; effect.style.width = (3 * step) + 'px'; effect.style.height = (3 * step) + 'px'; board.appendChild(effect); setTimeout(() => effect.remove(), 300);
                        players.forEach(p => { if (p.hp > 0 && !p.isGhostMode && !p.isUnderground && Math.abs(p.x - bx) <= 1 && Math.abs(p.y - by) <= 1) takeDamage(p); });
                        phantoms.forEach(ph => { if (!ph.invulnerable && Math.abs(ph.x - bx) <= 1 && Math.abs(ph.y - by) <= 1) { ph.hp = 0; ph.element.remove(); } }); phantoms = phantoms.filter(ph => ph.hp > 0);
                        greenRabbits.forEach(gr => { if (Math.abs(gr.x - bx) <= 1 && Math.abs(gr.y - by) <= 1) { gr.hp = 0; gr.element.remove(); } }); greenRabbits = greenRabbits.filter(g => g.hp > 0);
                        snakes.forEach(s => { if ((Math.abs(s.headX - bx) <= 1 && Math.abs(s.headY - by) <= 1) || (Math.abs(s.tailX - bx) <= 1 && Math.abs(s.tailY - by) <= 1)) damageSnake(s, 1); });
                    }, 600);
                } else { doLeftHandRule(rabbit); }
            }
            else if (rabbit.type === 'black') { 
                let nextStep = getPathToClosestTarget(rabbit.x, rabbit.y, rabbit.type); 
                if (nextStep) { rabbit.x = nextStep.x; rabbit.y = nextStep.y; } else { doLeftHandRule(rabbit); }
            } 
            else { doLeftHandRule(rabbit); }
            
            let cIdx = coffees.findIndex(c => c.x === rabbit.x && c.y === rabbit.y);
            if (cIdx !== -1 && !rabbit.isGuardian) { playSound('super_boom'); coffees[cIdx].element.remove(); coffees.splice(cIdx, 1); damageRabbit(rabbit, 1); }

            let uPlayer = players.find(p => p.hp > 0 && p.isUnderground && p.x === rabbit.x && p.y === rabbit.y);
            if (uPlayer && !rabbit.isGuardian) { playSound('boom'); damageRabbit(rabbit, 0.5); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (rabbit.x * step) + 'px'; boom.style.top = (rabbit.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
        });
        
        snakes.forEach(snake => {
            if (snake.hp <= 0) return;
            if (activeSmokes.some(s => (s.x === snake.headX && s.y === snake.headY) || (s.x === snake.tailX && s.y === snake.tailY))) return; 

            let nextStep = getPathForSnake(snake);
            let nextX, nextY, newDir = snake.dir;
            
            if (nextStep) {
                nextX = nextStep.x; nextY = nextStep.y;
                if (nextX > snake.headX) newDir = 1; else if (nextX < snake.headX) newDir = 3; else if (nextY > snake.headY) newDir = 2; else newDir = 0;
            } else {
                let move = doLeftHandRuleSnake(snake);
                if (move) { nextX = move.x; nextY = move.y; newDir = move.dir; }
            }

            if (nextX !== undefined && nextY !== undefined) {
                let hitRabbit = rabbits.find(r => r.x === nextX && r.y === nextY);
                if (hitRabbit) { playSound('boom'); damageRabbit(hitRabbit, 99); } 
                let hitGreen = greenRabbits.find(gr => gr.x === nextX && gr.y === nextY);
                if (hitGreen) { playSound('boom'); hitGreen.hp = 0; hitGreen.element.remove(); greenRabbits = greenRabbits.filter(g => g.hp > 0); } 

                snake.tailX = snake.headX; snake.tailY = snake.headY;
                snake.headX = nextX; snake.headY = nextY;
                snake.dir = newDir;
                
                let rotations = [0, 90, 180, -90]; 
                snake.headEl.style.transform = `rotate(${rotations[snake.dir]}deg)`;
            }

            let cIdx = coffees.findIndex(c => c.x === snake.headX && c.y === snake.headY);
            if (cIdx !== -1) { playSound('super_boom'); coffees[cIdx].element.remove(); coffees.splice(cIdx, 1); damageSnake(snake, 1); }

            let uPlayer = players.find(p => p.hp > 0 && p.isUnderground && ((p.x === snake.headX && p.y === snake.headY) || (p.x === snake.tailX && p.y === snake.tailY)));
            if (uPlayer) { playSound('boom'); damageSnake(snake, 0.5); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (snake.headX * step) + 'px'; boom.style.top = (snake.headY * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
        });

        rabbits = rabbits.filter(r => r.hp > 0); snakes = snakes.filter(s => s.hp > 0);
        
        if (boss.active && boss.hp > 0) {
            let bossCoffeeIdx = coffees.findIndex(c => c.x === boss.x && c.y === boss.y);
            if (bossCoffeeIdx !== -1) { playSound('super_boom'); damageBoss(2); coffees[bossCoffeeIdx].element.remove(); coffees.splice(bossCoffeeIdx, 1); }
            let uPlayer = players.find(p => p.hp > 0 && p.isUnderground && p.x === boss.x && p.y === boss.y);
            if (uPlayer) { damageBoss(0.5); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (boss.x * step) + 'px'; boom.style.top = (boss.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
        }
        drawAll(); checkGameOver(); 
    }, 400); 
}

// ====== УПРАВЛЕНИЕ ИГРОКАМИ ======

window.addEventListener('keyup', function(event) { keysHeld[event.key.toLowerCase()] = false; keysHeld[event.key] = false; });
window.addEventListener('blur', function() { keysHeld = {}; players.forEach(p => { clearTimeout(p.moveTimer); p.canMove = true; }); });

window.addEventListener('keydown', (e) => { 
    // МЕНЮ ЧИТОВ РАЗРАБОТЧИКА (РАБОТАЕТ ВО ВРЕМЯ ИГРЫ)
    if (menu.classList.contains('hidden')) {
        if (e.key === '7') { players.forEach(p => { p.devGodMode = !p.devGodMode; p.element.style.boxShadow = p.devGodMode ? '0 0 20px #2ecc71' : 'none'; }); }
        if (e.key === '8') { abilityAmmo += 50; updateAmmoUI(); players.forEach(p => { p.hp = 3; p.halfHp = 0; }); updateHPUI(); playSound('heal'); }
        if (e.key === '9') { rabbits.forEach(r => r.element.remove()); rabbits = []; snakes.forEach(s => { s.headEl.remove(); s.tailEl.remove(); }); snakes = []; greenRabbits.forEach(gr => gr.element.remove()); greenRabbits = []; if (greatBoss.active) damageGreatBoss(999); if (boss.active) damageBoss(999); playSound('super_boom'); }
        if (e.key === '0') {
            let room = prompt("КУДА ТЕЛЕПОРТИРУЕМСЯ?\\n1 - Начало (Лабиринт)\\n2 - Великая Змея (Бой)\\n3 - Глубины (Гнездо)\\n4 - Тайны Озера (Вода)");
            if (room) {
                players.forEach(p => { p.hp = 3; p.halfHp = 0; p.element.style.display = 'block'; p.canMove = true; }); updateHPUI();
                if (room === '1') switchRoom('world0', createWorld);
                if (room === '2') switchRoom('greatSnake', () => initGreatSnakeRoom(false));
                if (room === '3') switchRoom('finalMaze', initFinalMazeRooms);
                if (room === '4') switchRoom('lakeRooms', initLakeRooms);
            }
        }
    }

    if (menu.classList.contains('hidden') === false) {
        if (numPlayers === 2) { 
            let key = e.key.toLowerCase(); 
            if (key === '1') { p2SelectedType = 'wild'; checkCoopStart(); } 
            if (key === '2') { p2SelectedType = 'marsh'; checkCoopStart(); } 
            if (key === '3') { p2SelectedType = 'smoke'; checkCoopStart(); } 
            if (key === '4') { p2SelectedType = 'jiji'; checkCoopStart(); } 
            if (key === '5') { p2SelectedType = 'coffeebara'; checkCoopStart(); } 
        } 
        return;
    }
    
    if (dialogueActive) {
        let key = e.key.toLowerCase(); 
        if (key === 'y' || key === 'н') { alliesAccepted = true; closeDialog(); players.forEach(pl => attemptMoveP(pl)); }
        else if (key === 'n' || key === 'т') { alliesAccepted = false; closeDialog(); players.forEach(pl => attemptMoveP(pl)); }
        return;
    }
    
    if (postBossDialogActive) {
        postBossDialogActive = false;
        greatBoss.state = 'cleared'; 
        keysHeld = {}; 
        
        let dEl = document.getElementById('dialog-box'); if (dEl) dEl.remove();
        
        portal.x = cols - 2; portal.y = Math.floor(rows / 2); portal.active = true; 
        portal.isFinalMazePhase = true; portal.isEscape = false; portal.isGreatSnakePhase = false; portal.isSnakePhase = false; portal.isLakePhase = false;
        let pEl = document.createElement('div'); pEl.classList.add('portal'); board.appendChild(pEl); portal.element = pEl;
        
        players.forEach(p => {
             p.hp = 3; p.halfHp = 0;
             if(p.element.style.display === 'none') p.element.style.display = 'block';
             p.canMove = true; 
        });
        updateHPUI();
        playSound('heal');
        drawAll(); 
        return;
    }

    if (pillow.active) {
        let p1OnPillow = players[0] && players[0].hp > 0 && players[0].x === pillow.x && players[0].y === pillow.y;
        let p2OnPillow = players[1] && players[1].hp > 0 && players[1].x === pillow.x && players[1].y === pillow.y;
    
        if ((e.key === ' ' && p1OnPillow) || (e.key.toLowerCase() === 'shift' && p2OnPillow) || (e.key === ' ' && p2OnPillow && numPlayers === 1)) {
            let wasFirstTime = !pillow.isLit;
            pillow.isLit = true;
            pillow.element.classList.add('lit');
            playSound('heal');
            
            respawnPoint = { roomName: currentRoomName, x: pillow.x, y: pillow.y, initFunc: () => initGreatSnakeRoom(true) };
            
            players.forEach(p => {
                if (p.hp > 0) {
                    p.hp = 3; p.halfHp = 0;
                    p.element.classList.add('healing');
                    setTimeout(() => p.element.classList.remove('healing'), 600);
                }
            });
            updateHPUI();
            
            if (wasFirstTime) {
                alert("Подушка активирована! Вы всегда можете вернуться сюда для хила и воскрешения.");
            }
            return; 
        }
    }

    if (isGreatSnakeRoom && greatBoss.state === 'finishing') {
        let key = e.key.toLowerCase(); keysHeld[key] = true; keysHeld[e.key] = true;
        let anyAlive = players.filter(pl => pl.hp > 0);
        if (anyAlive.length > 0) {
            let anyBiting = false; 
            anyAlive.forEach(pl => {
                let biting = (keysHeld[pl.keys.left] || keysHeld[pl.keys.leftRu]) && (keysHeld[pl.keys.right] || keysHeld[pl.keys.rightRu]);
                if (biting) anyBiting = true;
            });
            if (anyBiting) { executeGreatSnake(); }
        }
        return;
    }
    
    if (isGreatSnakeRoom && greatBoss.state === 'dead') return; 

    if (e.repeat) return; 
    let key = e.key.toLowerCase(); keysHeld[key] = true; keysHeld[e.key] = true;
    
    players.forEach(p => { 
        if (p.hp > 0 && p.canMove) { 
            let pressLeft = keysHeld[p.keys.left] || keysHeld[p.keys.leftRu];
            let pressRight = keysHeld[p.keys.right] || keysHeld[p.keys.rightRu];
            
            if (pressLeft && pressRight && biteUnlocked) {
                castBite(p);
            } else {
                let pressA1 = p.keys.a1.includes(key) || (p.keys.a1Ru && p.keys.a1Ru.includes(key));
                let pressA2 = p.keys.a2.includes(key) || (p.keys.a2Ru && p.keys.a2Ru.includes(key));
                if (pressA1) handleAbility(p, 'a1'); 
                if (pressA2) handleAbility(p, 'a2'); 
                attemptMoveP(p); 
            }
        } 
    });
});

function attemptMoveP(p) {
    if (p.hp <= 0 || dialogueActive || postBossDialogActive || (isGreatSnakeRoom && (greatBoss.state === 'finishing' || greatBoss.state === 'dead'))) return; 
    let dx = 0, dy = 0; let intentToMove = false;

    let pressLeft = keysHeld[p.keys.left] || keysHeld[p.keys.leftRu];
    let pressRight = keysHeld[p.keys.right] || keysHeld[p.keys.rightRu];
    
    if (pressLeft && pressRight) return; 

    if ((keysHeld[p.keys.up] || keysHeld[p.keys.upRu]) && p.y > 0) { dy = -1; intentToMove = true; }
    else if ((keysHeld[p.keys.down] || keysHeld[p.keys.downRu]) && p.y < rows - 1) { dy = 1; intentToMove = true; }
    else if (pressLeft && p.x > 0) { dx = -1; intentToMove = true; }
    else if (pressRight && p.x < cols - 1) { dx = 1; intentToMove = true; }

    if (dx !== 0 || dy !== 0) { p.lastDir = {dx: dx, dy: dy}; }
    if (!intentToMove) { p.canMove = true; return; }

    let nextX = p.x + dx; let nextY = p.y + dy;

    if (numPlayers === 2) {
        let otherP = players.find(op => op.id !== p.id && op.hp > 0);
        if (otherP) {
            const viewWidthCells = Math.floor(cameraView.clientWidth / step / 1.6); const viewHeightCells = Math.floor(cameraView.clientHeight / step / 1.6);
            if (Math.abs(nextX - otherP.x) > viewWidthCells - 2) return; if (Math.abs(nextY - otherP.y) > viewHeightCells - 2) return;
        }
    }

    p.canMove = false;

    let rockInWay = rocks.find(r => r.x === nextX && r.y === nextY);
    if (rockInWay && !p.isGhostMode && !p.isUnderground) {
        if (dy !== 0) { p.canMove = true; return; } 
        let targetRockX = nextX + dx;
        let cellBehindRockIsEmpty = (targetRockX >= 0 && targetRockX < cols && grid[nextY][targetRockX] === 0 && !rocks.some(r=>r.x===targetRockX && r.y===nextY));
        let snakeBehind = snakes.some(s => (s.headX === targetRockX && s.headY === nextY) || (s.tailX === targetRockX && s.tailY === nextY));
        if (cellBehindRockIsEmpty && !snakeBehind) {
            rockInWay.x = targetRockX; p.x = nextX; p.y = nextY; dig(p.x, p.y);
            if (boss.active && rockInWay.x === boss.x && rockInWay.y === boss.y) { damageBoss(1); rockInWay.element.remove(); rocks = rocks.filter(r => r !== rockInWay); } 
            else if (greatBoss.active && greatBoss.body.some(b => b.x === rockInWay.x && b.y === rockInWay.y)) { damageGreatBoss(1); rockInWay.element.remove(); rocks = rocks.filter(r => r !== rockInWay); }
            else { rockInWay.element.style.left = (rockInWay.x * step) + 'px'; }
            let offset = (p.type === 'jiji' || p.type === 'coffeebara') ? 0 : 2; p.element.style.left = (p.x * step + offset) + 'px'; updateCamera();
        } else { p.canMove = true; return; } 
    } else {
        let isPassable = grid[nextY][nextX] !== 2 || p.isGhostMode || p.isUnderground;
        
        if (!isPassable && p.type === 'smoke' && activeSmokes.some(s => s.x === nextX && s.y === nextY)) {
            isPassable = true;
        }
        
        let hitSnake = snakes.find(s => (s.headX === nextX && s.headY === nextY) || (s.tailX === nextX && s.tailY === nextY));
        if (hitSnake && !p.isGhostMode && !p.isUnderground) isPassable = false;

        if (isPassable) {
            p.x = nextX; p.y = nextY; dig(p.x, p.y); 
            
            if (isSnakePhase && !dialogueActive && !alliesSpawned && portal.isGreatSnakePhase) {
                if (p.x >= ROOM_WIDTH * 2) { showCampDialog(); alliesSpawned = true; p.canMove = true; return; }
            }

            if (p.isUnderground) {
                rabbits = rabbits.filter(rabbit => {
                    if (!rabbit.isGuardian && rabbit.x === p.x && rabbit.y === p.y) { 
                        playSound('boom'); 
                        let killed = damageRabbit(rabbit, 0.5); 
                        let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (p.x * step) + 'px'; boom.style.top = (p.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); 
                        return !killed; 
                    }
                    return true;
                });
                if (hitSnake) { playSound('boom'); damageSnake(hitSnake, 0.5); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (p.x * step) + 'px'; boom.style.top = (p.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
                if (boss.active && boss.hp > 0 && boss.x === p.x && boss.y === p.y) { damageBoss(0.5); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (p.x * step) + 'px'; boom.style.top = (p.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
                if (greatBoss.active && greatBoss.hp > 0 && greatBoss.body.some(b => b.x === p.x && b.y === p.y)) { damageGreatBoss(0.5); let boom = document.createElement('div'); boom.classList.add('boom'); boom.style.left = (p.x * step) + 'px'; boom.style.top = (p.y * step) + 'px'; board.appendChild(boom); setTimeout(() => boom.remove(), 300); }
                
                rabbits = rabbits.filter(r => r.hp > 0);
                snakes = snakes.filter(s => s.hp > 0);
            }

            let bossIsAlive = (boss.active && boss.hp > 0) || (greatBoss.active && greatBoss.hp > 0);

            // ИСПОЛЬЗУЕМ МЕТРОИДВАНИЮ В ПОРТАЛАХ - ЛОГИКА ПРЫЖКОВ
            if (portal.active && p.x === portal.x && p.y === portal.y) { 
                if (bossIsAlive) { p.canMove = true; return; }

                players.forEach(pl => { pl.canMove = true; clearTimeout(pl.moveTimer); });
                keysHeld = {}; 
                
                if (isTutorial) { setTimeout(() => { alert("Поздравляем! Обучение пройдено. Вы готовы к настоящей битве!"); location.reload(); }, 50); return; }
                
                if (portal.isSnakePhase) switchRoom('snakeRooms', initSnakeRooms); 
                else if (portal.isGreatSnakePhase) switchRoom('greatSnake', () => initGreatSnakeRoom());
                else if (portal.isFinalMazePhase) switchRoom('finalMaze', initFinalMazeRooms);
                else if (portal.isLakePhase) switchRoom('lakeRooms', initLakeRooms);
                else if (portal.isEscape) switchRoom('postBoss', initPostBossRooms); 
                else switchRoom('boss', initBossRoom); 

                // Прыгаем на Синий портал
                players.forEach(pl => {
                    if (pl.hp > 0 && bluePortal.active) {
                        pl.x = bluePortal.x;
                        pl.y = bluePortal.y;
                        dig(pl.x, pl.y);
                    }
                });
                drawAll();
                return; 
            }

            if (bluePortal.active && p.x === bluePortal.x && p.y === bluePortal.y) {
                if (bossIsAlive) { p.canMove = true; return; }
                
                players.forEach(pl => { pl.canMove = true; clearTimeout(pl.moveTimer); });
                keysHeld = {};
                if (bluePortal.targetFunc) {
                    bluePortal.targetFunc(); 

                    // Прыгаем на обычный (желтый/фиолетовый) портал
                    players.forEach(pl => {
                        if (pl.hp > 0 && portal.active) {
                            pl.x = portal.x;
                            pl.y = portal.y;
                            dig(pl.x, pl.y);
                        }
                    });
                    drawAll();
                }
                return;
            }

            if (!p.isGhostMode && !p.isUnderground) {
                for (let i = 0; i < candies.length; i++) { let candy = candies[i]; if (p.x === candy.x && p.y === candy.y) { score++; scoreElement.innerText = (inBossRoom || isPhase1 || isSnakePhase || isGreatSnakeRoom || portal.isFinalMazePhase || portal.isLakePhase) ? scoreElement.innerText : score; candy.element.remove(); candies.splice(i, 1); spawnItem(); checkPortalSpawn(); break; } }
                for (let i = 0; i < peppers.length; i++) { let pepper = peppers[i]; if (p.x === pepper.x && p.y === pepper.y) { abilityAmmo++; updateAmmoUI(); pepper.element.remove(); peppers.splice(i, 1); spawnItem(); break; } }
                
                for (let i = 0; i < coffees.length; i++) { 
                    let coffee = coffees[i]; 
                    if (p.x === coffee.x && p.y === coffee.y) { 
                        playSound('heal'); 
                        if (p.type === 'coffeebara') speakCoffeebara(); 
                        
                        if (p.type === 'coffeebara' || p.hp < 3) {
                            p.halfHp = (p.halfHp || 0) + 1;
                            if (p.halfHp >= 2) { p.hp++; p.halfHp = 0; }
                            updateHPUI();
                        }

                        let buffDur = 7000;
                        if (p.type === 'wild') buffDur = 14000;
                        else if (p.type === 'smoke') buffDur = 12000;

                        p.coffeeEndTime = Date.now() + buffDur; 
                        p.element.classList.add('coffee-aura'); 
                        coffee.element.remove(); 
                        coffees.splice(i, 1); 
                        setTimeout(() => { if (!hasCoffee(p)) p.element.classList.remove('coffee-aura'); }, buffDur); 
                        break; 
                    } 
                }
            }
            
            // ЗОЛОТАЯ ЯГОДА - ПОБЕДА
            if (goldenBerry.active && p.x === goldenBerry.x && p.y === goldenBerry.y) {
                 setTimeout(() => { alert("ВЫ ПРОШЛИ ВСЕ ЛАБИРИНТЫ И НАШЛИ ЗОЛОТУЮ ЯГОДУ!\nИГРА ПОЛНОСТЬЮ ПРОЙДЕНА!"); location.reload(); }, 50); 
                 return;
            }

            drawAll(); checkGameOver(); 
        }
    }

    clearTimeout(p.moveTimer);
    let moveDelay = (hasCoffee(p) || p.isUnderground) ? 75 : 150; 
    p.moveTimer = setTimeout(() => { p.canMove = true; if (p.hp > 0 && (keysHeld[p.keys.up] || keysHeld[p.keys.down] || keysHeld[p.keys.left] || keysHeld[p.keys.right] || keysHeld[p.keys.upRu] || keysHeld[p.keys.downRu] || keysHeld[p.keys.leftRu] || keysHeld[p.keys.rightRu])) { attemptMoveP(p); } }, moveDelay); 
}