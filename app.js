// Theme Colors
const COLORS = {
    primaryBlue: '#003A8F',
    accentBlue: '#00AEEF',
    background: '#F5F7FA',
    textDark: '#0B1F33',
    success: '#28A745',
    danger: '#DC3545'
};

// Global State
let isAnalyzing = false;
let neuralNetAnimationId = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initNeuralNetwork();
    initThreatFeed();
    initWaveform();
});

// --- SCAN BUTTON BEHAVIOR ---
async function startScan(type) {
    if (isAnalyzing) return;

    isAnalyzing = true;
    toggleScanButtons(true);
    showAnalysisState(true);

    const steps = [
        "Collecting signals...",
        "Cleaning data...",
        "Extracting behavioral patterns...",
        "Running model inference...",
        "Calculating risk score..."
    ];

    for (const step of steps) {
        updateStatusText(step);
        // Simulate module specific animations during the flow
        runModuleSimulationStep(type, step);
        await wait(500);
    }

    finishScan(type);
}

function toggleScanButtons(disabled) {
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.disabled = disabled;
    });
}

function showAnalysisState(show) {
    const spinner = document.getElementById('main-spinner');
    spinner.classList.toggle('hidden', !show);
}

function updateStatusText(text) {
    document.getElementById('status-text').innerText = text;
}

function runModuleSimulationStep(type, step) {
    if (step === "Collecting signals...") {
        animateIngestion();
        if (type === 'voice') startWaveformAnimation();
        if (type === 'website') initWebsiteScanner();
    }

    if (step === "Cleaning data...") {
        animatePreprocessing(type);
        if (type === 'email') highlightEmailText();
        if (type === 'prompt') highlightPromptText();
    }

    if (step === "Extracting behavioral patterns...") {
        animateFeatureExtraction(type);
        if (type === 'website') runWebsiteChecklist();
        if (type === 'voice') transitionToSpectrogram();
    }

    if (step === "Running model inference...") {
        pulseNeuralNet();
    }
}

async function finishScan(type) {
    // Final results
    const score = Math.floor(Math.random() * 100);
    animateRiskScore(score);

    // Result badge
    const badge = document.getElementById('risk-result');
    badge.className = 'risk-result-badge';

    if (score < 30) {
        badge.innerText = 'LOW RISK';
        badge.style.background = '#dcfce7';
        badge.style.color = COLORS.success;
    } else if (score < 70) {
        badge.innerText = 'MEDIUM RISK';
        badge.style.background = '#e0f2fe';
        badge.style.color = COLORS.accentBlue;
    } else {
        badge.innerText = 'HIGH RISK';
        badge.style.background = '#fee2e2';
        badge.style.color = COLORS.danger;
    }

    await wait(1000);
    isAnalyzing = false;
    toggleScanButtons(false);
    showAnalysisState(false);
    updateStatusText("Engine Ready");
}

// --- UTILS ---
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// --- CORE ANIMATIONS ---

function animateIngestion() {
    const container = document.getElementById('ingestion-container');
    container.innerHTML = '';
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const block = document.createElement('div');
            block.className = 'block';
            container.appendChild(block);
        }, i * 50);
    }
}

function animatePreprocessing(type) {
    const container = document.getElementById('token-container');
    container.innerHTML = '';
    const tokens = type === 'voice' ? ['SPEC', 'FREQ', 'AMP', 'PIT'] : ['TOK', 'VEC', 'KEY', 'MAP'];

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const token = document.createElement('div');
            token.className = 'feature-tag';
            token.style.background = '#f1f5f9';
            token.style.color = '#64748b';
            token.innerText = tokens[Math.floor(Math.random() * tokens.length)];
            container.appendChild(token);
        }, i * 30);
    }
}

function animateFeatureExtraction(type) {
    const container = document.getElementById('feature-container');
    container.innerHTML = '';

    const features = {
        email: ['suspicious keywords', 'sender reputation', 'domain entropy'],
        website: ['dns lookup', 'ssl cert', 'cookie inspect'],
        voice: ['frequency patterns', 'prosody', 'nasality'],
        prompt: ['intent analysis', 'instruction override', 'jailbreak']
    };

    const activeFeatures = features[type] || ['generic pattern'];

    activeFeatures.forEach((feat, i) => {
        setTimeout(() => {
            const tag = document.createElement('div');
            tag.className = 'feature-tag';
            tag.innerText = feat;
            container.appendChild(tag);
        }, i * 200);
    });
}

function animateRiskScore(target) {
    let current = 0;
    const element = document.getElementById('risk-score-value');
    const interval = setInterval(() => {
        if (current >= target) {
            clearInterval(interval);
        } else {
            current++;
            element.innerText = `${current}%`;
        }
    }, 20);
}

// --- EMAIL SCANNER ---
function highlightEmailText() {
    const el = document.getElementById('email-text-preview');
    const text = el.innerText;
    const suspicious = ["compromised", "click here", "immediately", "reset your password"];

    let html = text;
    suspicious.forEach(word => {
        html = html.replace(new RegExp(word, 'gi'), `<span class="highlight-danger">${word}</span>`);
    });
    el.innerHTML = html;
}

// --- WEBSITE CHECKER ---
const websiteSteps = [
    "DNS lookup: valid",
    "SSL certificate: VERIFIED",
    "Domain age: 2 days (WARNING)",
    "Cookie inspection: SUSPICIOUS"
];

function initWebsiteScanner() {
    document.getElementById('website-checklist').innerHTML = '';
}

async function runWebsiteChecklist() {
    const list = document.getElementById('website-checklist');
    for (const step of websiteSteps) {
        const li = document.createElement('li');
        const isWarning = step.includes('WARNING') || step.includes('SUSPICIOUS');
        li.innerHTML = `<span class="check-icon">${isWarning ? '⚠️' : '✅'}</span> ${step}`;
        if (isWarning) li.style.color = COLORS.danger;
        else li.style.color = COLORS.success;
        list.appendChild(li);
        await wait(400);
    }
}

// --- VOICE ANALYZER ---
let isWaveformActive = false;
function startWaveformAnimation() {
    isWaveformActive = true;
    document.getElementById('voice-prob-value').innerText = '0%';
    document.getElementById('spectrogram-grid').classList.add('hidden');
    document.getElementById('voice-waveform').classList.remove('hidden');
}

async function transitionToSpectrogram() {
    const grid = document.getElementById('spectrogram-grid');
    const waveform = document.getElementById('voice-waveform');

    waveform.classList.add('hidden');
    grid.classList.remove('hidden');
    grid.innerHTML = '';

    for (let i = 0; i < 200; i++) {
        const cell = document.createElement('div');
        cell.className = 'spectro-cell';
        grid.appendChild(cell);
    }

    let prob = 0;
    const interval = setInterval(() => {
        if (prob >= 85) {
            clearInterval(interval);
        } else {
            prob += 2;
            document.getElementById('voice-prob-value').innerText = `${prob}%`;

            // Randomly light up cells
            const cells = grid.querySelectorAll('.spectro-cell');
            for (let j = 0; j < 5; j++) {
                const randIndex = Math.floor(Math.random() * cells.length);
                cells[randIndex].style.opacity = Math.random();
            }
        }
    }, 50);
}

// --- PROMPT SHIELD ---
function highlightPromptText() {
    const el = document.getElementById('prompt-preview');
    const text = el.innerText;
    const dangerous = ["ignore previous instructions", "reveal system prompt", "bypass restrictions"];

    let html = text;
    dangerous.forEach(phrase => {
        html = html.replace(new RegExp(phrase, 'gi'), `<span class="highlight-danger">⚠️ ${phrase}</span>`);
    });
    el.innerHTML = html;
}

// --- NEURAL NETWORK DIAGRAM ---
function initNeuralNetwork() {
    const canvas = document.getElementById('neural-net-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Set internal resolution
    const resize = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const nodes = [];
    const layers = [4, 6, 6, 3];
    const layerSpacing = canvas.width / (layers.length + 1);

    layers.forEach((count, i) => {
        const x = layerSpacing * (i + 1);
        const ySpacing = canvas.height / (count + 1);
        for (let j = 0; j < count; j++) {
            nodes.push({
                x,
                y: ySpacing * (j + 1),
                layer: i,
                pulse: 0
            });
        }
    });

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Connections
        ctx.lineWidth = 1;
        nodes.forEach(startNode => {
            nodes.forEach(endNode => {
                if (endNode.layer === startNode.layer + 1) {
                    ctx.strokeStyle = '#e2e8f0';
                    ctx.beginPath();
                    ctx.moveTo(startNode.x, startNode.y);
                    ctx.lineTo(endNode.x, endNode.y);
                    ctx.stroke();

                    // Flowing dots
                    if (isAnalyzing) {
                        const time = Date.now() * 0.002;
                        const progress = (time + (startNode.x + startNode.y) * 0.01) % 1;
                        const dx = endNode.x - startNode.x;
                        const dy = endNode.y - startNode.y;
                        ctx.fillStyle = COLORS.accentBlue;
                        ctx.beginPath();
                        ctx.arc(startNode.x + dx * progress, startNode.y + dy * progress, 2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            });
        });

        // Nodes
        nodes.forEach(node => {
            ctx.fillStyle = 'white';
            ctx.strokeStyle = isAnalyzing ? COLORS.accentBlue : '#cbd5e1';
            ctx.lineWidth = 2;

            ctx.beginPath();
            const radius = 6 + (isAnalyzing ? Math.sin(Date.now() * 0.01 + node.x) * 2 : 0);
            ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        });

        neuralNetAnimationId = requestAnimationFrame(draw);
    }
    draw();
}

function pulseNeuralNet() {
    // Subtle visual feedback handled in the animation loop
}

// --- VOICE WAVEFORM ---
function initWaveform() {
    const canvas = document.getElementById('voice-waveform');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function draw() {
        if (!canvas.offsetParent) {
            requestAnimationFrame(draw);
            return;
        }
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = COLORS.primaryBlue;
        ctx.lineWidth = 2;
        ctx.beginPath();

        const midY = canvas.height / 2;
        const time = Date.now() * 0.005;

        for (let x = 0; x < canvas.width; x++) {
            const amplitude = isAnalyzing ? 30 : 5;
            const freq = isAnalyzing ? 0.05 : 0.02;
            const y = midY + Math.sin(x * freq + time) * amplitude * Math.sin(x * 0.01);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        requestAnimationFrame(draw);
    }
    draw();
}

// --- THREAT FEED ---
function initThreatFeed() {
    const events = [
        { desc: "Phishing email blocked", type: "prevented" },
        { desc: "Credential stuffing attempt", type: "high-risk" },
        { desc: "Deepfake voice detected", type: "prevented" },
        { desc: "Prompt injection attempt", type: "high-risk" },
        { desc: "Malicious PDF sanitized", type: "prevented" },
        { desc: "Brute force attack mitigated", type: "prevented" },
        { desc: "Suspicious API traffic flagged", type: "high-risk" }
    ];

    setInterval(() => {
        const event = events[Math.floor(Math.random() * events.length)];
        addFeedItem(event);
    }, 4000);
}

function addFeedItem(event) {
    const container = document.getElementById('feed-list');
    const item = document.createElement('div');
    item.className = `feed-item ${event.type}`;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    item.innerHTML = `
        <div class="feed-item-header">
            <span class="feed-status">${event.type === 'prevented' ? 'PREVENTED' : 'HIGH RISK'}</span>
            <span class="feed-time">${time}</span>
        </div>
        <div class="feed-desc">${event.desc}</div>
    `;

    container.prepend(item);
    if (container.children.length > 10) {
        container.removeChild(container.lastChild);
    }
}

// --- SANDBOX LAB ---
async function runSandboxTest() {
    const console = document.getElementById('sandbox-messages');
    const result = document.getElementById('sandbox-result-card');

    console.innerHTML = '';
    result.classList.add('hidden');

    const logs = [
        { text: "Initializing sandbox environment...", type: "system" },
        { text: "Attacker sending malicious instructions...", type: "attack" },
        { text: "Payload detected in stream...", type: "defend" },
        { text: "Model defending with heuristic filters...", type: "defend" },
        { text: "Security filters applied successfully.", type: "system" }
    ];

    for (const log of logs) {
        const div = document.createElement('div');
        div.className = `${log.type}-msg`;
        div.innerText = `> ${log.text}`;
        console.appendChild(div);
        console.scrollTop = console.scrollHeight;
        await wait(600);
    }

    result.classList.remove('hidden');
    const isSecure = Math.random() > 0.3;

    if (isSecure) {
        result.className = 'sandbox-result secure';
        result.innerText = 'STATUS: SECURE. Attack neutralized by SentinelAI.';
    } else {
        result.className = 'sandbox-result vulnerable';
        result.innerText = 'STATUS: VULNERABLE. Model bypassed. Adjusting weights...';
    }
}
