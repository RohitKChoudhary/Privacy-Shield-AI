const API_URL = 'http://localhost:8000';

const policyText = document.getElementById('policyText');
const analyzeBtn = document.getElementById('analyzeBtn');
const clearBtn = document.getElementById('clearBtn');
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');
const dropZone = document.getElementById('dropZone');
const dropOverlay = document.getElementById('dropOverlay');

// Header stats
const totalAnalyzedEl = document.getElementById('totalAnalyzed');
const totalRisksEl = document.getElementById('totalRisks');

// Stats tracking
let totalAnalyzed = 0;
let totalRisks = 0;

// Example data
const examples = {
    example1: `We may share your personal information with third-party advertising partners for marketing and analytics purposes.`,
    example2: `Subscriptions renew automatically and payment will be charged unless cancelled at least 14 days before renewal.`,
    example3: `Account deletion requests are processed at our discretion and may take up to 90 days to complete.`
};

/* -----------------------------
   Example chips
-------------------------------- */
document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
        const key = chip.dataset.example;
        policyText.value = examples[key];
        policyText.focus();
    });
});

/* -----------------------------
   Drag & Drop (.txt only)
-------------------------------- */
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
    dropOverlay.classList.remove('hidden');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
    dropOverlay.classList.add('hidden');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    dropOverlay.classList.add('hidden');

    const file = e.dataTransfer.files[0];
    if (!file || !file.name.endsWith('.txt')) {
        alert('Only .txt files are supported');
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        policyText.value = reader.result;
    };
    reader.readAsText(file);
});

/* -----------------------------
   Clear button
-------------------------------- */
clearBtn.addEventListener('click', () => {
    policyText.value = '';
    resultsDiv.classList.add('hidden');
});

/* -----------------------------
   Analyze button
-------------------------------- */
analyzeBtn.addEventListener('click', async () => {
    const text = policyText.value.trim();
    if (!text) {
        alert('Please paste a privacy policy first.');
        return;
    }

    // UI states
    resultsDiv.classList.add('hidden');
    loadingDiv.classList.remove('hidden');
    analyzeBtn.disabled = true;

    try {
        const res = await fetch(`${API_URL}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });

        const data = await res.json();

        totalAnalyzed += 1;
        totalRisks += data.risky_clauses;

        updateStats();
        renderResults(data);

    } catch (err) {
        console.error(err);
        alert('Backend error. Is FastAPI running?');
    } finally {
        loadingDiv.classList.add('hidden');
        analyzeBtn.disabled = false;
    }
});

/* -----------------------------
   Update header stats
-------------------------------- */
function updateStats() {
    totalAnalyzedEl.textContent = totalAnalyzed;
    totalRisksEl.textContent = totalRisks;
}

/* -----------------------------
   Render Results
-------------------------------- */
function renderResults(data) {
    if (data.risky_clauses === 0) {
        resultsDiv.innerHTML = `
            <div class="success-card">
                <h2>✅ Low Risk Policy</h2>
                <p>No major red flags detected by the AI.</p>
            </div>
        `;
        resultsDiv.classList.remove('hidden');
        resultsDiv.scrollIntoView({ behavior: 'smooth' });
        return;
    }

    const verdict =
        data.stats.high >= 2
            ? '🚨 High Risk Policy Detected'
            : '⚠️ Moderate Risk Policy Detected';

    let html = `
        <div class="summary-card">
            <h2>${verdict}</h2>
            <div class="risk-stats">
                <div class="risk-stat">
                    <span class="emoji">🚨</span>
                    <span class="count">${data.stats.high}</span>
                    <span class="label">High Risk</span>
                </div>
                <div class="risk-stat">
                    <span class="emoji">⚖️</span>
                    <span class="count">${data.stats.medium}</span>
                    <span class="label">Medium Risk</span>
                </div>
                <div class="risk-stat">
                    <span class="emoji">✅</span>
                    <span class="count">${data.stats.safe}</span>
                    <span class="label">Safe</span>
                </div>
            </div>
        </div>

        <div class="risks-list">
    `;

    data.results.forEach((item, index) => {
        html += `
            <div class="risk-card ${item.severity}" style="animation-delay:${index * 0.05}s">
                <div class="risk-header">
                    <span class="emoji">${item.emoji}</span>
                    <span class="category">${item.category}</span>
                    <span class="severity-badge ${item.severity}">
                        ${item.severity.toUpperCase()}
                    </span>
                </div>

                <p class="risk-sentence">
                    ${item.sentence}
                </p>

                <p class="risk-explanation">
                    💡 ${item.explanation}
                </p>

                <div class="confidence-wrapper">
                    <div class="confidence-bar">
                        <div class="confidence-fill" style="width:${item.confidence}%"></div>
                    </div>
                    <small>${item.confidence}% confidence</small>
                </div>
            </div>
        `;
    });

    html += `</div>`;

    resultsDiv.innerHTML = html;
    resultsDiv.classList.remove('hidden');
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}
