<<<<<<< HEAD
// CryptoMarketPrediction frontend
// Works with Spring Boot /api/crypto/{symbol} and /api/forecast/{symbol}.

'use strict';
=======

// CryptoPredictionApplication frontend
// Works with Spring Boot /api/crypto/{symbol} and /api/forecast/{symbol}.

'use strict';

>>>>>>> 96c7763efcc6c8377b880be82d891fc734fbd197
let chart = null;
let forecastChart = null;
let latest = null;
let watchlist = [];
<<<<<<< HEAD
const el = (id) => document.getElementById(id);
function money(value){
    if (value === null || value === undefined || value === '') {
        return 'Data unavailable';
    }
    const number = Number(value);
    if (!Number.isFinite(number)) {
        return 'Data unavailable';
    }
    return '$' + number.toLocaleString('en-US', {
        minimumFractionDigits: decimals(number),
        maximumFractionDigits: decimals(number),
    });
}
// coins under $1 (DOGE, XRP, ADA) need more decimal places than 2
function decimals(number) {
    return Math.abs(number) < 1 ? 6 : 2;
}
function errorMessage(data, fallback){
    return data?.detail || data?.message || data?.error || fallback;
}
function readWatchlist(){
    try{
        const saved = JSON.parse(localStorage.getItem('crypto-watchlist') || '[]');
        watchlist =Array.isArray(saved) ? saved.filter((item) => typeof item === 'string') : [];
    }catch(error){
=======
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
>>>>>>> 96c7763efcc6c8377b880be82d891fc734fbd197
        console.warn('Watchlist storage unavailable', error);
        watchlist = [];
    }
}
<<<<<<< HEAD
function saveWatchlist(){
    try{
        localStorage.setItem('crypto-watchlist', JSON.stringify(watchlist));
    }catch(error){
        console.warn('Watchlist could not be saved', error);
    }
}
function renderWatchlist(){
    const container = el('watchlist');
    container.replaceChildren();
    if(watchlist.length === 0){
        container.textContent = 'No coins saved yet.';
        return;
    }
    for(const symbol of watchlist){
        const row = document.createElement('div');
        row.className = 'watch-entry';
        const open = document.createElement('button');
        open.type = 'button';
        open.textContent = symbol + ' ↗';
        open.addEventListener('click', () => {
            el('symbol').value = symbol;
            setView('analysis');
            loadStock();
        });
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'remove-stock';
        remove.textContent = 'Remove '+ symbol;
        remove.addEventListener('click', () => {
            watchlist = watchlist.filter((item) => item !== symbol);
            saveWatchlist();
            renderWatchlist();
        });
=======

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

>>>>>>> 96c7763efcc6c8377b880be82d891fc734fbd197
        row.append(open, remove);
        container.append(row);
    }
}
<<<<<<< HEAD
function setView(view){
    const views = {
        overview : ['searchPanel', 'metricsPanel', 'analysisPanel', 'advisorPanel', 'forecastPanel', 'watchPanel'],
        analysis : ['searchPanel', 'metricsPanel', 'analysisPanel', 'forecastPanel', 'advisorPanel'],
        watchlist : ['watchPanel'],
        forecast : ['searchPanel', 'metricsPanel', 'forecastPanel'],
        advisor : ['searchPanel', 'metricsPanel', 'advisorPanel']

    };
    const headings = {
        overview :['CRYPTO INTELLIGENCE / OVERVIEW', 'Crypto Dashboard'],
        analysis :['CRYPTO INTELLIGENCE / ANALYSIS', 'Coin Analysis'],
        watchlist :['CRYPTO INTELLIGENCE / WATCHLIST', 'Your Watchlist'],
        forecast :['CRYPTO INTELLIGENCE / FORECAST', 'Crypto Price Prediction'],
        advisor :['CRYPTO INTELLIGENCE / ADVISOR', 'Buy / Sell Advisor']
    };
    const selected = views[view] ? view : 'overview';
    for (const id of ['searchPanel', 'metricsPanel', 'analysisPanel', 'advisorPanel', 'forecastPanel', 'watchPanel']){
        el(id).hidden = !views[selected].includes(id);
    }
    for (const button of document.querySelectorAll('[data-view]')){
        const active = button.dataset.view === selected;
        button.classList.toggle('active', active);
        button.setAttribute('aria-current', active ? 'page' : 'false');
    }
    document.querySelector('header .eyebrow').textContent = headings[selected][0];
    document.querySelector('header h1').textContent = headings[selected][1];
    el('status').hidden = selected === 'watchlist';
    if (latest && (selected === 'analysis' || selected === 'overview')) {
        requestAnimationFrame(() => drawChart(activeRange()));
    }
    if (forecastChart && (selected === 'forecast' || selected === 'overview')) {
        requestAnimationFrame(() => forecastChart.resize());
    }
}
function activeRange() {
    return Number(document.querySelector('.range.active')?.dataset.count || 30);
}
=======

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

>>>>>>> 96c7763efcc6c8377b880be82d891fc734fbd197
function movingAverage(points, index) {
    if (index < 19) {
        return null;
    }
<<<<<<< HEAD
    const window = points.slice(index - 19, index + 1);
    const sum = window.reduce((total, point) => total + Number(point.close), 0);
    return sum / 20;
}
=======

    const window = points.slice(index - 19, index + 1);

    const sum = window.reduce(
        (total, point) => total + Number(point.close),
        0
    );

    return sum / 20;
}

>>>>>>> 96c7763efcc6c8377b880be82d891fc734fbd197
function drawChart(count) {
    if (!latest || typeof Chart === 'undefined') {
        return;
    }
<<<<<<< HEAD
    const all = latest.points;
    const points = all.slice(-count);
    const average = all.map((point, index) => movingAverage(all, index)).slice(-count);
    if (chart) {
        chart.destroy();
    }
    chart = new Chart(el('chart'), {
        type: 'line',
        data: {
            labels: points.map((point) => point.date),
            datasets: [{
                label: 'Closing price',
                data: points.map((point) => Number(point.close)),
                borderColor: '#f7a531',
                backgroundColor: 'rgba(247,165,49,.09)',
                fill: true,
                tension: 0.22,
                pointRadius: 0,
                borderWidth: 2.5,
            },
                {
                    label: '20-day SMA',
                    data: average,
                    borderColor: '#8f8cff',
                    borderDash: [5, 5],
                    pointRadius: 0,
                    borderWidth: 1.5,
                }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {intersect: false, mode: 'index'},
            plugins: {
                legend: {display: false},
                tooltip: {
                    callbacks: {
                        label: (context) => context.dataset.label + ': ' + money(context.parsed.y)
                    }
                }
            },
            scales: {
                x: {
                    ticks: {color: '#8194af', maxTicksLimit: 7},
                    grid: {display: false}
                },
                y: {
                    ticks: {color: '#8194af', callback: (value) => money(value)},
                    grid: {color: '#23334a'}
                }
            }
        }
    });
}
async function loadStock() {
    const symbol = el('symbol').value.trim().toUpperCase();

    if(!/^[A-Z0-9]{2,10}$/.test(symbol)) {
        el('status').textContent = 'Enter a valid coin symbol, e.g. BTC';
        return;
    }
    el('search').disabled = true;
    el('status').textContent = 'Loading...'+ symbol + ' Historical prices';

    try {
        const response = await fetch('/api/crypto/' + encodeURIComponent(symbol));
        const data = await response.json();

        if (!response.ok) {
            throw new Error(errorMessage(data, 'Unable to load crypto data'));
        }
        if (!Array.isArray(data.points) || data.points.length === 0) {
            throw new Error('The crypto API returned no historical prices');
        }
        latest = data;
        el('forecastResults').hidden = true;
        el('forecastStatus').textContent = 'Ready to forecast ' + data.symbol + '.';
        el('status').textContent = (data.source || 'Historical data') + ' · As of ' + data.asOf;
        el('price').textContent = money(data.price);
        el('high').textContent = money(data.high);
        el('low').textContent = money(data.low);
        el('sma').textContent = money(data.sma20);
        const change = Number(data.change);
        const percent = Number(data.changePercent);
        const changeLabel = Number.isFinite(change) && Number.isFinite(percent)
            ? (change >= 0 ? '+' : '') + change.toFixed(decimals(change)) + ' USD (' + (percent >= 0 ? '+' : '') + percent.toFixed(2)
            + '%) vs previous price'
            : 'Daily change unavailable.';
        el('change').textContent = changeLabel;
        el('change').className = change >= 0 ? 'positive' : 'negative';
        el('chartSymbol').textContent = data.symbol;
        el('asof').textContent = 'Daily closing prices · as of ' + data.asOf;
        el('trend').textContent = (data.trend || 'Unknown') + ' historical trend';
        el('analysis').textContent = data.analysis || 'Historical analysis unavailable.';
        drawChart(activeRange());
    } catch (error){
        el('status').textContent = 'Unable to load ' + symbol + ': ' + error.message;
    }finally{
        el('search').disabled = false;
    }
}
const companies =[
    ['BTC', 'Bitcoin', 'Store of value'],
    ['LTC', 'Litecoin', 'Store of value'],
    ['BCH', 'Bitcoin Cash', 'Store of value'],
    ['ETH', 'Ethereum', 'Smart contracts'],
    ['SOL', 'Solana', 'Smart contracts'],
    ['ADA', 'Cardano', 'Smart contracts'],
    ['AVAX', 'Avalanche', 'Smart contracts'],
    ['DOT', 'Polkadot', 'Smart contracts'],
    ['XRP', 'XRP', 'Payments'],
    ['XLM', 'Stellar', 'Payments'],
    ['TRX', 'TRON', 'Payments'],
    ['BNB', 'BNB', 'Exchange tokens'],
    ['LINK', 'Chainlink', 'DeFi'],
    ['UNI', 'Uniswap', 'DeFi'],
    ['DOGE', 'Dogecoin', 'Meme coins'],
    ['SHIB', 'Shiba Inu', 'Meme coins']
];
function initializeDirectory() {
    const sector = el('sector');
    const industries = [...new Set(companies.map((company) => company[2]))].sort();
    for (const industry of industries) {
        const option = document.createElement('option');
        option.value = industry;
        option.textContent = industry;
        sector.append(option);}
    sector.addEventListener('change', renderCompanies);
    el('companySearch').addEventListener('input', renderCompanies);
    renderCompanies();}
function renderCompanies() {//renderCompanies() display the companies
    const term = el('companySearch').value.trim().toLowerCase();
    const industry = el('sector').value;
    const container = el('companyList');
    container.replaceChildren();
    const matches = companies.filter((company) => {
        const sectorMatches = industry === 'all' || company[2] === industry;
        const textMatches = company[0].toLowerCase().includes(term) || company[1].toLowerCase().includes(term);
        return sectorMatches && textMatches;
    });
    for (const [ticker, name, category] of matches) {
        const button = document.createElement('button');
        const title = document.createElement('strong');//Strong make the title bold
        const detail = document.createElement('small');
        button.type = 'button';
        button.className = 'company-item';
        title.textContent = ticker + ' · ' + name;
        detail.textContent = category;
        button.append(title, detail);
        button.addEventListener('click', () => {
            el('symbol').value = ticker;
            setView('analysis');
            loadStock();});
        container.append(button);
    }
    if (matches.length === 0) {
        container.textContent = 'No companies match your search.';
    }
}
function addChat(message, role) {//chatbot
    const item = document.createElement('div');
    item.className = 'chatmsg ' + role;
    item.textContent = message;
    el('chatMessages').append(item);
    el('chatMessages').scrollTop = el('chatMessages').scrollHeight;
}
function advisorReply(question) {
    const text = question.toLowerCase();
    const caution = 'Educational information only; not personalized financial advice or a trade recommendation.';
    if (/hello|^hi\b|help/.test(text)) {
        return 'Ask about buying, selling, holding, risk, or moving averages. Load a coin for coin-specific observations. '
            + caution;
    }
    if (!latest) {
        return 'Load a coin first to receive historical-data analysis. ' + caution;}
    const price = Number(latest.price);
    const average = Number(latest.sma20);
    const percent = Number(latest.changePercent);
    const relation = price > average ? 'above' : price < average ? 'below' : 'equal to';
    const snapshot = latest.symbol + ' closed at ' + money(price) + ' on ' + latest.asOf + ', '
        + relation + ' its moving average (' + money(average) + '). Previous-day change: '
        + (Number.isFinite(percent) ? percent.toFixed(2) + '%' : 'unavailable') + '.';
    if (/buy|purchase|entry|invest/.test(text)) {
        return snapshot + '\nBUY CHECKLIST: Examine the project and its use case, liquidity, exchange and custody risk, diversification, and downside risk. A rising trend alone is not a reason to buy.\n' + caution;
    }
    if (/sell|exit|profit|stop.loss/.test(text)) {
        return snapshot + '\nSELL CHECKLIST: Revisit your investment thesis, concentration, taxes on crypto gains, and liquidity needs. A falling trend alone is not a reason to sell.\n' + caution;
    }
    if (/hold|wait/.test(text)) {
        return snapshot + '\nHOLD CHECKLIST: Reassess investment objectives, the project\'s progress, risk tolerance, and time horizon.\n' + caution;
    }
    if (/risk|safe|loss|volatil|diversif/.test(text)) {
        return snapshot +
            '\nRISKS: Crypto prices are far more volatile than stocks and trade 24/7. Consider volatility, exchange and wallet security, regulation, concentration, and the limits of delayed data.\n' + caution;
    }
    if (/trend|average|sma|technical|predict|forecast|up|down/.test(text)) {
        return snapshot + '\nTREND: ' + latest.trend + '. The moving average is a historical indicator, not a reliable future-price forecast.\n' + caution;
    }//From 361<- will be in the Canvas and also CSS
    return snapshot + '\nAsk about buying, selling, holding, risk, or the historical trend. ' + caution;
}
// Accept either the original ForecastService JSON or the simpler ForecastController JSON.
// Crypto trades every day, so fallback dates do not skip weekends.
function normalizePredictions(result, lastDate) {
    const entries = Array.isArray(result.predictions)
        ? result.predictions
        : Array.isArray(result.forecast)
            ? result.forecast
            : [];

    const start = new Date(lastDate + 'T12:00:00');
    let cursor = new Date(start);

    function nextWeekday() {
        cursor.setDate(cursor.getDate() + 1);

        const year = cursor.getFullYear();
        const month = String(cursor.getMonth() + 1).padStart(2, '0');
        const day = String(cursor.getDate()).padStart(2, '0');
        return year + '-' + month + '-' + day;
    }

    return entries.map((entry) => {
        const date = nextWeekday();
        const rawPrice = entry.predictedClose ?? entry.predictedPrice;
        const price = rawPrice === null || rawPrice === undefined || rawPrice === ''
            ? NaN
            : Number(rawPrice);

        return {
            date: entry.date || date,
            predictedClose: Number.isFinite(price) ? price : null
        };
    });
}

function buildForecastTable(predictions) {
    const table = document.createElement('table');
    table.className = 'prediction-table';

    const heading = document.createElement('tr');

    for (const title of ['Future day', 'Predicted closing price']) {
        const cell = document.createElement('th');
        cell.textContent = title;
        heading.append(cell);
    }

    table.append(heading);

    for (const prediction of predictions) {
        const row = document.createElement('tr');
        const dateCell = document.createElement('td');
        const priceCell = document.createElement('td');
        dateCell.textContent = prediction.date;
        priceCell.textContent = money(prediction.predictedClose);
        row.append(dateCell, priceCell);
        table.append(row);
    }

    el('forecastTable').replaceChildren(table);
}

function drawForecast(predictions) {
    if (typeof Chart === 'undefined') {
        throw new Error('Chart.js did not load. Check your internet connection.');
    }

    const history = latest.points.slice(-30);
    const labels = history.map((point) => point.date).concat(predictions.map((point) => point.date));
    const actual = history.map((point) => Number(point.close)).concat(Array(predictions.length).fill(null));
    const predicted = Array(history.length - 1).fill(null)
        .concat([Number(history[history.length - 1].close)])
        .concat(predictions.map((point) => point.predictedClose));

    if (forecastChart) {
        forecastChart.destroy();
    }

    forecastChart = new Chart(el('forecastChart'), {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Historical close',
                    data: actual,
                    borderColor: '#f7a531',
                    pointRadius: 0,
                    borderWidth: 2
                },
                {
                    label: 'Experimental forecast',
                    data: predicted,
                    borderColor: '#8f8cff',
                    borderDash: [7, 4],
                    pointRadius: 3,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: '#b7c7dd' } }
            },
            scales: {
                x: {
                    ticks: { color: '#8194af', maxTicksLimit: 8 },
                    grid: { display: false }
                },
                y: {
                    ticks: { color: '#8194af' },
=======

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

>>>>>>> 96c7763efcc6c8377b880be82d891fc734fbd197
                    grid: { color: '#23334a' }
                }
            }
        }
    });
}

<<<<<<< HEAD
async function generateForecast() {
    if (!latest) {
        el('forecastStatus').textContent = 'Load a coin first.';
        return;
    }

    const symbol = latest.symbol;
    const days = Number(el('forecastDays').value);
    el('predictButton').disabled = true;
    el('forecastStatus').textContent = 'Calculating forecast...';

    try {
        const url = '/api/forecast/' + encodeURIComponent(symbol) + '?days=' + days;
        const response = await fetch(url);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(errorMessage(result, 'Forecast endpoint unavailable'));
        }

        if (!latest || latest.symbol !== symbol) {
            throw new Error('The selected coin changed. Generate the forecast again.');
        }

        const predictions = normalizePredictions(result, result.asOf || latest.asOf);

        if (predictions.length === 0) {
            throw new Error('The backend returned no forecast rows.');
        }

        const valid = predictions.filter((item) => item.predictedClose !== null);

        if (valid.length === 0) {
            throw new Error('The backend returned no numeric predicted prices. Check the forecast JSON.');
        }

        el('forecastResults').hidden = false;
        el('forecastMAE').textContent = money(result.validationMAE);
        el('baselineMAE').textContent = money(result.naiveValidationMAE);
        el('forecastWarning').textContent = (result.method || result.model || 'Linear regression') + '. ' + (result.warning || result.disclaimer || 'Educational estimates only; not financial advice.');

        buildForecastTable(predictions);
        drawForecast(predictions);

        el('forecastStatus').textContent = 'Forecast for ' + symbol + ' · based on historical data as of ' + (result.asOf || latest.asOf) + ' · not live';
    } catch (error) {
        el('forecastStatus').textContent = 'Forecast unavailable: ' + error.message;
    } finally {
=======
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
>>>>>>> 96c7763efcc6c8377b880be82d891fc734fbd197
        el('predictButton').disabled = false;
    }
}

<<<<<<< HEAD
// Register all buttons only after the HTML document has loaded.
function initialize() {
    readWatchlist();
    renderWatchlist();
    initializeDirectory();

    for (const button of document.querySelectorAll('[data-view]')) {
        button.addEventListener('click', () => setView(button.dataset.view));
    }

    el('search').addEventListener('click', loadStock);

    el('symbol').addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            loadStock();
        }
    });

    for (const button of document.querySelectorAll('[data-symbol]')) {
        button.addEventListener('click', () => {
            el('symbol').value = button.dataset.symbol;
            loadStock();
        });
    }

    for (const button of document.querySelectorAll('.range')) {
        button.addEventListener('click', () => {
            for (const item of document.querySelectorAll('.range')) {
                item.classList.remove('active');
            }
            button.classList.add('active');
            drawChart(activeRange());
        });
    }

    el('addwatch').addEventListener('click', () => {
        if (!latest) {
            el('status').textContent = 'Load a coin before adding it to the watchlist.';
            return;
        }

        if (!watchlist.includes(latest.symbol)) {
            watchlist.push(latest.symbol);
            saveWatchlist();
            renderWatchlist();
        }
    });

    el('advisorForm').addEventListener('submit', (event) => {
        event.preventDefault();
        const input = el('advisorQuestion');
        const question = input.value.trim();

        if (!question) {
            return;
        }

        addChat(question, 'user');
        addChat(advisorReply(question), 'bot');
        input.value = '';
    });

    for (const button of document.querySelectorAll('[data-prompt]')) {
        button.addEventListener('click', () => {
            setView('advisor');
            addChat(button.dataset.prompt, 'user');
            addChat(advisorReply(button.dataset.prompt), 'bot');
        });
    }

    el('predictButton').addEventListener('click', generateForecast);
    setView('overview');
    loadStock();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}
=======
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
>>>>>>> 96c7763efcc6c8377b880be82d891fc734fbd197
