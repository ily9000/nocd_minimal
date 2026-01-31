// App State
let state = {
    onboarded: false,
    struggle: null,
    currentEpisode: {
        type: null,
        distress: 5,
        startTime: null
    },
    episodes: []
};

// Load state from localStorage
function loadState() {
    const saved = localStorage.getItem('ocd-support-state');
    if (saved) {
        state = JSON.parse(saved);
        if (state.onboarded) {
            showScreen('screen-home');
        }
    }
}

// Save state to localStorage
function saveState() {
    localStorage.setItem('ocd-support-state', JSON.stringify(state));
}

// Screen navigation
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Onboarding: Select struggle
function selectStruggle(struggle) {
    state.struggle = struggle;
    showEducation(struggle);
}

// Education content based on struggle type
const educationContent = {
    'intrusive-thoughts': `
        <h3>About intrusive thoughts</h3>
        <p>Everyone has weird, scary, or disturbing thoughts sometimes. The difference with OCD is that your brain gets <span class="highlight">stuck</span> on them.</p>
        <p>The thoughts feel so real and urgent. But here's the truth:</p>
        <div class="key-point">
            <p>The content of intrusive thoughts means nothing about who you are. OCD attacks what you care about most.</p>
        </div>
        <p>The problem isn't the thoughts. It's what you do next: analyzing, checking, seeking reassurance, trying to "figure it out."</p>
        <p>Those responses are <span class="highlight">compulsions</span>. And they make OCD stronger.</p>
    `,
    'rumination': `
        <h3>About rumination</h3>
        <p>Rumination feels like problem-solving. It feels productive. Your brain says "if I just think about this enough, I'll figure it out."</p>
        <p>But it's a trap.</p>
        <div class="key-point">
            <p>Rumination is a mental compulsion. It feeds the OCD cycle and keeps you stuck.</p>
        </div>
        <p>You can't think your way out of OCD. The more you analyze, the more material OCD has to work with.</p>
        <p>Recovery means learning to <span class="highlight">stop engaging</span> with the thoughts, even when it feels unbearable.</p>
    `,
    'reassurance': `
        <h3>About reassurance seeking</h3>
        <p>When OCD spikes, you desperately want someone to tell you it's okay. That you're not a bad person. That the thing you fear won't happen.</p>
        <p>And it helps... for about 5 minutes.</p>
        <div class="key-point">
            <p>Reassurance is a compulsion. Each time you seek it, you teach your brain that the doubt was valid and dangerous.</p>
        </div>
        <p>Real recovery means sitting with <span class="highlight">uncertainty</span>. Not knowing for sure. And being okay with that.</p>
        <p>It's one of the hardest parts of OCD recovery. But it's essential.</p>
    `,
    'anxiety': `
        <h3>When you're overwhelmed</h3>
        <p>OCD anxiety is brutal. It can feel like you're going to lose control, go crazy, or that something terrible is about to happen.</p>
        <p>But here's what's actually true:</p>
        <div class="key-point">
            <p>Anxiety cannot hurt you. It peaks and then it falls. Every single time.</p>
        </div>
        <p>Your brain is sending a false alarm. The danger isn't real, but the feelings are.</p>
        <p>The goal isn't to make anxiety disappear. It's to <span class="highlight">let it be there</span> without doing compulsions.</p>
    `
};

function showEducation(struggle) {
    document.getElementById('education-content').innerHTML = educationContent[struggle];
    showScreen('screen-education');
}

function completeOnboarding() {
    state.onboarded = true;
    saveState();
    showScreen('screen-home');
}

// Episode handling
function startEpisode() {
    state.currentEpisode = {
        type: null,
        distress: 5,
        startTime: new Date().toISOString()
    };
    showScreen('screen-episode-start');
}

function selectEpisodeType(type) {
    state.currentEpisode.type = type;
    showScreen('screen-episode-rate');
}

function updateDistressLabel(value) {
    document.getElementById('distress-label').textContent = value;
    state.currentEpisode.distress = parseInt(value);
}

// Guided support content
const guideContent = {
    'intrusive': [
        {
            title: "First, take a breath",
            text: "You're having an intrusive thought. It feels awful and urgent. That's okay. You're safe right now."
        },
        {
            title: "This is OCD",
            text: "The thought is not a reflection of who you are. OCD targets what you care about most. That's why it hurts so much."
        },
        {
            title: "Don't engage",
            text: "Your brain wants you to analyze it, figure it out, or prove it's not true. That's the trap. You don't need to do any of that."
        },
        {
            title: "Let it be there",
            text: "The thought can exist in your mind without you doing anything about it. You don't have to push it away or solve it."
        },
        {
            title: "You can handle this",
            text: "The discomfort is temporary. It will pass. Let's ride out this wave together."
        }
    ],
    'ruminating': [
        {
            title: "You're stuck in a loop",
            text: "Rumination feels like you're getting somewhere. You're not. It's a hamster wheel designed by OCD."
        },
        {
            title: "There is no answer",
            text: "OCD questions don't have satisfying answers. The more you look, the more doubt you'll find. That's how it works."
        },
        {
            title: "Stop. Seriously.",
            text: "I know it feels impossible. But continuing to analyze will only make this worse. You have to interrupt the loop."
        },
        {
            title: "Redirect your attention",
            text: "You don't need to clear your mind. Just shift focus to something external: what you can see, hear, or touch right now."
        },
        {
            title: "Accept the uncertainty",
            text: "Maybe the thing is true. Maybe it's not. You don't need to know right now. Let's sit with that."
        }
    ],
    'reassurance': [
        {
            title: "You want reassurance",
            text: "I get it. You want someone to tell you it's okay. That the thing you fear isn't real. That relief would feel so good."
        },
        {
            title: "But you know the truth",
            text: "Reassurance only works for a few minutes. Then the doubt comes back. Usually stronger."
        },
        {
            title: "This is your moment",
            text: "Right now, you have a choice. Seek reassurance and feed the OCD. Or sit with the uncertainty and weaken it."
        },
        {
            title: "Uncertainty is okay",
            text: "You don't need to know for sure. Nobody knows anything for sure. That's just life. You can handle not knowing."
        },
        {
            title: "Be proud",
            text: "Not seeking reassurance is one of the hardest things you can do. If you can resist right now, you're winning."
        }
    ],
    'urge': [
        {
            title: "The urge is strong",
            text: "Your brain is screaming at you to do the compulsion. It feels like you HAVE to. Like something terrible will happen if you don't."
        },
        {
            title: "That's a lie",
            text: "Nothing bad will happen if you don't do the compulsion. OCD is a false alarm system. The danger is not real."
        },
        {
            title: "Sit with the discomfort",
            text: "Yes, it's uncomfortable. Yes, it feels urgent. But discomfort won't hurt you. The compulsion will make OCD stronger."
        },
        {
            title: "The urge will pass",
            text: "If you don't act on it, the urge will peak and then fade. It might take a few minutes. That's okay."
        },
        {
            title: "This is how you heal",
            text: "Every time you resist a compulsion, you're rewiring your brain. You're teaching it that the alarm was false. This is ERP. This is recovery."
        }
    ]
};

let currentGuideStep = 0;

function startGuidedSupport() {
    currentGuideStep = 0;
    renderGuideStep();
    showScreen('screen-episode-guide');
}

function renderGuideStep() {
    const steps = guideContent[state.currentEpisode.type];
    const step = steps[currentGuideStep];

    document.getElementById('guide-content').innerHTML = `
        <h3>${step.title}</h3>
        <p>${step.text}</p>
    `;

    const btn = document.getElementById('guide-next-btn');
    if (currentGuideStep >= steps.length - 1) {
        btn.textContent = "Continue";
        btn.onclick = () => showScreen('screen-episode-wave');
    } else {
        btn.textContent = "Next";
        btn.onclick = nextGuideStep;
    }
}

function nextGuideStep() {
    currentGuideStep++;
    renderGuideStep();
}

// Timer
let timerInterval = null;
let timerSeconds = 120;
let timerRunning = false;

function toggleTimer() {
    const btn = document.getElementById('timer-btn');

    if (timerRunning) {
        clearInterval(timerInterval);
        timerRunning = false;
        btn.textContent = "Resume";
    } else {
        timerRunning = true;
        btn.textContent = "Pause";
        timerInterval = setInterval(() => {
            timerSeconds--;
            updateTimerDisplay();
            if (timerSeconds <= 0) {
                clearInterval(timerInterval);
                timerRunning = false;
                btn.textContent = "Done";
                showScreen('screen-episode-end');
            }
        }, 1000);
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    document.getElementById('wave-timer').textContent =
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function resetTimer() {
    clearInterval(timerInterval);
    timerSeconds = 120;
    timerRunning = false;
    updateTimerDisplay();
    document.getElementById('timer-btn').textContent = "Start";
}

// Episode logging
function logEpisode(result) {
    const episode = {
        ...state.currentEpisode,
        result: result,
        endTime: new Date().toISOString()
    };

    state.episodes.push(episode);
    saveState();

    showEpisodeComplete(result);
}

function showEpisodeComplete(result) {
    const content = document.getElementById('episode-complete-content');

    const messages = {
        'resisted': {
            emoji: '💪',
            title: "You did it.",
            text: "You faced the OCD and didn't give in. That took real strength. Every time you do this, you're rewiring your brain.",
            subtext: "This is how you get better."
        },
        'partial': {
            emoji: '👊',
            title: "Progress, not perfection.",
            text: "You didn't give in completely. That counts. Recovery isn't about being perfect—it's about doing better than before.",
            subtext: "Keep going."
        },
        'gave-in': {
            emoji: '🤝',
            title: "It's okay.",
            text: "OCD is hard. Really hard. One slip doesn't erase your progress. What matters is that you came here and tried.",
            subtext: "Next time, you'll be stronger."
        }
    };

    const msg = messages[result];
    content.innerHTML = `
        <div class="emoji">${msg.emoji}</div>
        <h2>${msg.title}</h2>
        <p class="text">${msg.text}</p>
        <p class="text muted">${msg.subtext}</p>
        <button class="btn primary" onclick="finishEpisode()">Done</button>
    `;

    resetTimer();
    showScreen('screen-episode-complete');
}

function finishEpisode() {
    state.currentEpisode = { type: null, distress: 5, startTime: null };
    showScreen('screen-home');
}

// Progress/Log display
function showLogScreen() {
    renderLog();
    showScreen('screen-log');
}

function renderLog() {
    const container = document.getElementById('log-content');

    if (state.episodes.length === 0) {
        container.innerHTML = '<p class="text muted">No episodes logged yet.</p>';
        return;
    }

    // Stats
    const resisted = state.episodes.filter(e => e.result === 'resisted').length;
    const total = state.episodes.length;

    let html = `
        <div class="stats-summary">
            <div class="stat-card">
                <div class="stat-number">${total}</div>
                <div class="stat-label">Episodes</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${resisted}</div>
                <div class="stat-label">Resisted</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${total > 0 ? Math.round((resisted / total) * 100) : 0}%</div>
                <div class="stat-label">Success</div>
            </div>
        </div>
    `;

    // Recent episodes
    const recent = state.episodes.slice(-5).reverse();
    recent.forEach(episode => {
        const date = new Date(episode.startTime);
        const typeLabels = {
            'intrusive': 'Intrusive thoughts',
            'ruminating': 'Rumination',
            'reassurance': 'Reassurance urge',
            'urge': 'Compulsion urge'
        };
        const resultLabels = {
            'resisted': 'Resisted',
            'partial': 'Partially resisted',
            'gave-in': 'Gave in'
        };

        html += `
            <div class="log-entry ${episode.result}">
                <div class="log-entry-date">${date.toLocaleDateString()} ${date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                <div class="log-entry-type">${typeLabels[episode.type] || episode.type}</div>
                <div class="log-entry-result">${resultLabels[episode.result]} • Distress: ${episode.distress}/10</div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Update the log button to use the function
document.addEventListener('DOMContentLoaded', () => {
    const logBtn = document.querySelector('[onclick="showScreen(\'screen-log\')"]');
    if (logBtn) {
        logBtn.onclick = showLogScreen;
    }
});

// Initialize
loadState();
