
// CryptoPredictionApplication frontend
// Works with Spring Boot /api/crypto/{symbol} and /api/forecast/{symbol}.

'use strict';

let chart = null;
let forecastChart = null;
let latest = null;
let watchlist = [];
let loading = false;

const el = (id) => document.getElementById(id);

function money(value) {
    if (value === null || value === undefined || value === '') {
        return 'Data unavailable';
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return 'Data unavailable';
    }

    return '$' + number.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: Math.abs(number) < 1 ? 8 : 2
    });
}

function errorMessage(data, fallback) {
    return data?.detail || data?.message || data?.error || fallback;
}

// Watchlist

function readWatchlist() {
    try {
        const saved = JSON.parse(
            localStorage.getItem('crypto-watchlist') || '[]'
        );

        watchlist = Array.isArray(saved)
            ? saved.filter((item) => typeof item === 'string')
            : [];

    } catch (error) {
        console.warn('Watchlist storage unavailable', error);
        watchlist = [];
    }
}

function saveWatchlist() {
    try {
        localStorage.setItem(
            'crypto-watchlist',
            JSON.stringify(watchlist)
        );
    } catch (error) {
        console.warn('Unable to save watchlist', error);
    }
}

function renderWatchlist() {
    const container = el('watchlist');

    container.replaceChildren();

    if (watchlist.length === 0) {
        container.textContent = 'No cryptocurrencies saved yet.';
        return;
    }

    for (const symbol of watchlist) {
        const row = document.createElement('div');
        row.className = 'watch-entry';

        const open = document.createElement('button');
        open.type = 'button';
        open.textContent = symbol;

        open.addEventListener('click', () => {
            el('symbol').value = symbol;
            setView('analysis');
            loadCrypto();
        });

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = 'Remove';

        remove.addEventListener('click', () => {
            watchlist = watchlist.filter(
                (item) => item !== symbol
            );

            saveWatchlist();
            renderWatchlist();
        });

        row.append(open, remove);
        container.append(row);
    }
}

function addWatchlist() {
    if (!latest) {
        el('watchlist').textContent =
            'Analyze a cryptocurrency first.';
        return;
    }

    if (!watchlist.includes(latest.symbol)) {
        watchlist.push(latest.symbol);
        saveWatchlist();
    }

    renderWatchlist();
    setView('watchlist');
}

// Dashboard navigation

const views = {
    overview: [
        'searchPanel',
        'metricsPanel',
        'analysisPanel',
        'forecastPanel',
        'advisorPanel',
        'watchPanel'
    ],

    analysis: [
        'searchPanel',
        'metricsPanel',
        'analysisPanel'
    ],

    watchlist: ['watchPanel'],

    forecast: [
        'searchPanel',
        'metricsPanel',
        'forecastPanel'
    ],

    advisor: [
        'searchPanel',
        'metricsPanel',
        'advisorPanel'
    ]
};

const headings = {
    overview: [
        'CRYPTO INTELLIGENCE / OVERVIEW',
        'Crypto Market Dashboard'
    ],

    analysis: [
        'CRYPTO INTELLIGENCE / ANALYSIS',
        'Crypto Analysis'
    ],

    watchlist: [
        'CRYPTO INTELLIGENCE / WATCHLIST',
        'Your Crypto Watchlist'
    ],

    forecast: [
        'CRYPTO INTELLIGENCE / FORECAST',
        'Crypto Price Prediction'
    ],

    advisor: [
        'CRYPTO INTELLIGENCE / ADVISOR',
        'Crypto Trend Advisor'
    ]
};

function setView(view) {
    const selected = views[view] ? view : 'overview';

    for (const id of [
        'searchPanel',
        'metricsPanel',
        'analysisPanel',
        'advisorPanel',
        'forecastPanel',
        'watchPanel'
    ]) {
        el(id).hidden = !views[selected].includes(id);
    }

    for (const button of document.querySelectorAll('[data-view]')) {
        const active = button.dataset.view === selected;

        button.classList.toggle('active', active);

        button.setAttribute(
            'aria-current',
            active ? 'page' : 'false'
        );
    }

    document.querySelector('header .eyebrow').textContent =
        headings[selected][0];

    document.querySelector('header h1').textContent =
        headings[selected][1];

    el('status').hidden = selected === 'watchlist';

    if (latest &&
        (selected === 'analysis' || selected === 'overview')) {

        requestAnimationFrame(() => drawChart(activeRange()));
    }

    if (forecastChart &&
        (selected === 'forecast' || selected === 'overview')) {

        requestAnimationFrame(() => forecastChart.resize());
    }
}

// Historical price chart

function activeRange() {
    return Number(
        document.querySelector('.range.active')?.dataset.count || 30
    );
}

function movingAverage(points, index) {
    if (index < 19) {
        return null;
    }

    const window = points.slice(index - 19, index + 1);

    const sum = window.reduce(
        (total, point) => total + Number(point.close),
        0
    );

    return sum / 20;
}

function drawChart(count) {
    if (!latest || typeof Chart === 'undefined') {
        return;
    }

    const all = latest.points;
    const points = all.slice(-count);

    const average = all.map(
        (point, index) => movingAverage(all, index)
    ).slice(-count);

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(el('chart'), {
        type: 'line',

        data: {
            labels: points.map((point) => point.date),

            datasets: [
                {
                    label: 'Closing price',
                    data: points.map(
                        (point) => Number(point.close)
                    ),
                    borderColor: '#40d9a5',
                    backgroundColor: 'rgba(64,217,165,.09)',
                    fill: true,
                    tension: 0.22,
                    pointRadius: 0,
                    borderWidth: 2.5
                },

                {
                    label: '20-day SMA',
                    data: average,
                    borderColor: '#f2b66d',
                    borderDash: [5, 5],
                    pointRadius: 0,
                    borderWidth: 1.5
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: 'index'
            },

            plugins: {
                legend: { display: false },

                tooltip: {
                    callbacks: {
                        label: (context) =>
                            context.dataset.label + ': ' +
                            money(context.parsed.y)
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: '#8194af',
                        maxTicksLimit: 7
                    },

                    grid: { display: false }
                },

                y: {
                    ticks: {
                        color: '#8194af',
                        callback: (value) => money(value)
                    },

                    grid: { color: '#23334a' }
                }
            }
        }
    });
}

// Load cryptocurrency data from Spring Boot

async function loadCrypto() {
    if (loading) {
        return;
    }

    const symbol = el('symbol').value.trim().toUpperCase();

    if (!/^[A-Z0-9.\-]{1,15}$/.test(symbol)) {
        el('status').textContent =
            'Enter a valid cryptocurrency symbol.';
        return;
    }

    loading = true;

    el('search').disabled = true;
    el('predictButton').disabled = true;

    el('status').textContent =
        'Loading ' + symbol + ' historical prices...';

    try {
        const response = await fetch(
            '/api/crypto/' + encodeURIComponent(symbol)
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                errorMessage(data, 'Unable to retrieve crypto data')
            );
        }

        if (!Array.isArray(data.points) || !data.points.length) {
            throw new Error('No historical prices available.');
        }

        latest = data;

        el('symbol').value = data.symbol;

        el('forecastResults').hidden = true;

        if (forecastChart) {
            forecastChart.destroy();
            forecastChart = null;
        }

        el('forecastStatus').textContent =
            'Ready to forecast ' + data.symbol + '.';

        el('status').textContent =
            (data.source || 'Historical data') +
            ' · As of ' + data.asOf;

        el('price').textContent = money(data.price);
        el('high').textContent = money(data.high);
        el('low').textContent = money(data.low);
        el('sma').textContent = money(data.sma20);

        const change = Number(data.change);
        const percent = Number(data.changePercent);

        const changeLabel =
            Number.isFinite(change) && Number.isFinite(percent)

            ? (change >= 0 ? '+' : '') +
              change.toFixed(2) + ' USD (' +
              (percent >= 0 ? '+' : '') +
              percent.toFixed(2) + '%) vs previous close'

            : 'Daily change unavailable';

        el('change').textContent = changeLabel;

        el('change').className =
            change >= 0 ? 'positive' : 'negative';

        el('chartSymbol').textContent = data.symbol;

        el('asof').textContent =
            'Daily closing prices · as of ' + data.asOf;

        el('trend').textContent =
            (data.trend || 'Unknown') + ' historical trend';

        el('analysis').textContent =
            data.analysis || 'Historical analysis unavailable.';

        el('advisorStatus').textContent =
            'Ready to analyze ' + data.symbol + '.';

        el('advisorResult').replaceChildren();

        drawChart(activeRange());

    } catch (error) {
        el('status').textContent =
            'Unable to load ' + symbol + ': ' + error.message +
            (latest ? ' Showing previous data for ' + latest.symbol + '.' : '');

        if (latest) {
            el('symbol').value = latest.symbol;
        }

    } finally {
        loading = false;
        el('search').disabled = false;
        el('predictButton').disabled = false;
    }
}

// Built-in cryptocurrency reference directory.
// Actual prices come from the backend.

const companies = [
    ['BTC', 'Bitcoin', 'Digital Currency'],
    ['ETH', 'Ethereum', 'Smart Contracts'],
    ['SOL', 'Solana', 'Smart Contracts'],
    ['XRP', 'XRP', 'Payments'],
    ['DOGE', 'Dogecoin', 'Meme Coins'],
    ['ADA', 'Cardano', 'Smart Contracts'],
    ['BNB', 'BNB', 'Smart Contracts'],
    ['LTC', 'Litecoin', 'Digital Currency'],
    ['BCH', 'Bitcoin Cash', 'Digital Currency'],
    ['AVAX', 'Avalanche', 'Smart Contracts'],
    ['DOT', 'Polkadot', 'Interoperability'],
    ['LINK', 'Chainlink', 'Oracle Networks'],
    ['XLM', 'Stellar', 'Payments'],
    ['TRX', 'TRON', 'Smart Contracts'],
    ['SHIB', 'Shiba Inu', 'Meme Coins'],
    ['ATOM', 'Cosmos', 'Interoperability'],
    ['UNI', 'Uniswap', 'DeFi'],
    ['AAVE', 'Aave', 'DeFi'],
    ['USDT', 'Tether', 'Stablecoins'],
    ['USDC', 'USD Coin', 'Stablecoins']
];

function initializeDirectory() {
    const sector = el('sector');

    const industries = [
        ...new Set(companies.map((company) => company[2]))
    ].sort();

    for (const industry of industries) {
        const option = document.createElement('option');

        option.value = industry;
        option.textContent = industry;

        sector.append(option);
    }

    sector.addEventListener('change', renderCompanies);

    el('companySearch').addEventListener(
        'input',
        renderCompanies
    );

    renderCompanies();
}

function renderCompanies() {
    const term =
        el('companySearch').value.trim().toLowerCase();

    const industry = el('sector').value;
    const container = el('companyList');

    container.replaceChildren();

    const matches = companies.filter((company) => {
        const sectorMatches =
            industry === 'all' || company[2] === industry;

        const textMatches =
            company[0].toLowerCase().includes(term) ||
            company[1].toLowerCase().includes(term);

        return sectorMatches && textMatches;
    });

    for (const [ticker, name, category] of matches) {
        const button = document.createElement('button');
        const title = document.createElement('strong');
        const detail = document.createElement('small');

        button.type = 'button';
        button.className = 'company-item';

        title.textContent = ticker + ' · ' + name;
        detail.textContent = category;

        button.append(title, detail);

        button.addEventListener('click', () => {
            el('symbol').value = ticker;

            setView('analysis');
            loadCrypto();
        });

        container.append(button);
    }

    if (matches.length === 0) {
        container.textContent =
            'No cryptocurrencies match your search.';
    }
}

// Cryptocurrency trend advisor

function advisorReply(question) {
    const text = question.toLowerCase();

    const caution =
        'Educational information only; not personalized financial advice or a trade recommendation.';

    if (/hello|^hi\b|help/.test(text)) {
        return 'Ask about cryptocurrency trends, buying, selling, holding, risk or moving averages. ' +
            caution;
    }

    if (!latest) {
        return 'Load a cryptocurrency first. ' + caution;
    }

    const price = Number(latest.price);
    const average = Number(latest.sma20);
    const percent = Number(latest.changePercent);

    const relation = price > average
        ? 'above'
        : price < average
        ? 'below'
        : 'equal to';

    const snapshot =
        latest.symbol + ' closed at ' + money(price) +
        ' on ' + latest.asOf + ', ' +
        relation + ' its moving average (' +
        money(average) + '). Previous-day change: ' +
        (Number.isFinite(percent)
            ? percent.toFixed(2) + '%'
            : 'unavailable') + '.';

    if (/buy|purchase|entry|invest/.test(text)) {
        return snapshot +
            '\n\nBUY CHECKLIST: Examine the project, adoption, token supply, liquidity and downside risk. A rising trend alone is not a reason to buy.\n\n' +
            caution;
    }

    if (/sell|exit|profit|stop.loss/.test(text)) {
        return snapshot +
            '\n\nSELL CHECKLIST: Consider volatility, liquidity, taxes and investment objectives. A falling trend alone is not a reason to sell.\n\n' +
            caution;
    }

    if (/hold|wait/.test(text)) {
        return snapshot +
            '\n\nHOLD CHECKLIST: Consider risk tolerance, project fundamentals and time horizon.\n\n' +
            caution;
    }

    if (/risk|safe|loss|volatil|diversif/.test(text)) {
        return snapshot +
            '\n\nRISKS: Cryptocurrency prices can fluctuate significantly. Consider volatility, liquidity, security and the limitations of historical data.\n\n' +
            caution;
    }

    return snapshot + '\n\n' +
        latest.analysis + '\n\n' + caution;
}

function addChat(message, role) {
    const item = document.createElement('div');

    item.className = 'chatmsg ' + role;
    item.textContent = message;
    item.style.whiteSpace = 'pre-wrap';

    el('advisorResult').append(item);
}

function handleAdvisor(event) {
    event.preventDefault();

    const question = el('advisorQuestion').value.trim();

    if (!question) {
        return;
    }

    el('advisorResult').replaceChildren();

    addChat(question, 'user');
    addChat(advisorReply(question), 'assistant');

    el('advisorStatus').textContent =
        'Educational analysis generated.';

    el('advisorQuestion').value = '';
}

// Cryptocurrency price prediction

function normalizePredictions(result) {
    return Array.isArray(result.predictions)
        ? result.predictions
        : [];
}

async function generateForecast() {
    if (!latest || loading) {
        el('forecastStatus').textContent =
            'Load a cryptocurrency first.';
        return;
    }

    const symbol = latest.symbol;
    const horizon = Number(el('forecastDays').value);

    el('predictButton').disabled = true;
    el('forecastResults').hidden = true;

    el('forecastStatus').textContent =
        'Generating ' + horizon +
        '-day forecast for ' + symbol + '...';

    try {
        const response = await fetch(
            '/api/forecast/' +
            encodeURIComponent(symbol) +
            '?horizon=' + horizon
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                errorMessage(result, 'Forecast unavailable')
            );
        }

        if (latest?.symbol !== symbol || loading) {
            return;
        }

        const predictions = normalizePredictions(result);

        if (!predictions.length) {
            throw new Error('No predictions returned.');
        }

        el('forecastMAE').textContent =
            money(result.validationMAE);

        el('baselineMAE').textContent =
            money(result.naiveValidationMAE);

        el('forecastWarning').textContent =
            result.warning || 'Experimental educational forecast.';

        el('forecastResults').hidden = false;

        renderForecastTable(predictions);
        drawForecastChart(predictions);

        el('forecastStatus').textContent =
            symbol + ' · ' + result.model +
            ' · As of ' + result.asOf;

    } catch (error) {
        el('forecastStatus').textContent =
            'Unable to generate forecast: ' + error.message;

    } finally {
        el('predictButton').disabled = loading;
    }
}

function renderForecastTable(predictions) {
    const container = el('forecastTable');

    container.replaceChildren();

    const table = document.createElement('table');

    const head = table.createTHead();
    const header = head.insertRow();

    for (const label of ['Date', 'Predicted closing price']) {
        const cell = document.createElement('th');

        cell.textContent = label;
        header.append(cell);
    }

    const body = table.createTBody();

    for (const prediction of predictions) {
        const row = body.insertRow();

        row.insertCell().textContent = prediction.date;

        row.insertCell().textContent =
            money(prediction.predictedClose);
    }

    container.append(table);
}

function drawForecastChart(predictions) {
    if (!latest || typeof Chart === 'undefined') {
        return;
    }

    const historical = latest.points.slice(-30);

    const labels = [
        ...historical.map((point) => point.date),
        ...predictions.map((point) => point.date)
    ];

    const actual = [
        ...historical.map((point) => Number(point.close)),
        ...predictions.map(() => null)
    ];

    const forecast = [
        ...historical.slice(0, -1).map(() => null),
        Number(historical[historical.length - 1].close),
        ...predictions.map(
            (point) => Number(point.predictedClose)
        )
    ];

    if (forecastChart) {
        forecastChart.destroy();
    }

    forecastChart = new Chart(el('forecastChart'), {
        type: 'line',

        data: {
            labels: labels,

            datasets: [
                {
                    label: 'Historical closing price',
                    data: actual,
                    borderColor: '#40d9a5',
                    tension: 0.22,
                    pointRadius: 0,
                    borderWidth: 2
                },

                {
                    label: 'Predicted closing price',
                    data: forecast,
                    borderColor: '#f2b66d',
                    borderDash: [5, 5],
                    tension: 0,
                    pointRadius: 3,
                    borderWidth: 2
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: 'index'
            },

            plugins: {
                legend: {
                    labels: { color: '#8194af' }
                },

                tooltip: {
                    callbacks: {
                        label: (context) =>
                            context.dataset.label + ': ' +
                            money(context.parsed.y)
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: '#8194af',
                        maxTicksLimit: 8
                    },

                    grid: { display: false }
                },

                y: {
                    ticks: {
                        color: '#8194af',
                        callback: (value) => money(value)
                    },

                    grid: { color: '#23334a' }
                }
            }
        }
    });
}

// Initialize dashboard event listeners

el('search').addEventListener('click', loadCrypto);

el('symbol').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        loadCrypto();
    }
});

for (const button of document.querySelectorAll('[data-symbol]')) {
    button.addEventListener('click', () => {
        el('symbol').value = button.dataset.symbol;
        loadCrypto();
    });
}

for (const button of document.querySelectorAll('[data-view]')) {
    button.addEventListener('click', () => {
        setView(button.dataset.view);
    });
}

for (const button of document.querySelectorAll('.range')) {
    button.addEventListener('click', () => {
        for (const range of document.querySelectorAll('.range')) {
            range.classList.remove('active');
        }

        button.classList.add('active');

        drawChart(Number(button.dataset.count));
    });
}

el('addWatchlist').addEventListener('click', addWatchlist);

el('predictButton').addEventListener('click', generateForecast);

el('advisorForm').addEventListener('submit', handleAdvisor);

readWatchlist();
renderWatchlist();
initializeDirectory();
setView('overview');
loadCrypto();
