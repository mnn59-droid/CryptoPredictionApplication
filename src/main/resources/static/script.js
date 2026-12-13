// StockMarketPrediction frontend
// Works with Spring Boot /api/stock/{symbol} and /api/forecast/{symbol}.

'use strict';

let chart = null;
let forecastChart = null;
let latest = null;
let watchlist = [];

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
        maximumFractionDigits: 2
    });
}

function errorMessage(data, fallback) {
    return data?.detail || data?.message || data?.error || fallback;
}

function readWatchlist() {
    try {
        const saved = JSON.parse(localStorage.getItem('stock-watchlist') || '[]');
        watchlist = Array.isArray(saved) ? saved.filter((item) => typeof item === 'string') : [];
    } catch (error) {
    } catch (error) {
        console.waen('watchlist storage unabailable', error);
        watchlist = [];
    }
    }
    function renderWatchlist() {
    const container = el('watchlist')
        container.replaceChildren();
    if (watchlist.length === 0) {
        container.textContext = 'No stocks saved yet.';
        return;}
    for (const row = document.createElement('div');
         row.className = 'watch-entry';
         const open = document .createelement('button);' +
             'open.type ="button"
            savewatchlist();
         renderWatchlist();
    });
         row.append(open, remove);
         container.append(row);
    }
    const headings = {
    overview : ['market intelligence / overview', 'market dashboard']
        analysis: ['market intelligence / analysis', stock analysys]
        analysis: ['searchPanel', 'metricsPanel', 'analysisPanel', 'forecastPanel', 'advisorPanel'],
        watchlist: ['watchPanel'],
        forecast: ['searchPanel', 'metricsPanel', 'forecastPanel'],
        advisor: ['searchPanel', 'metricsPanel', 'advisorPanel']
    };

const headings = {
    overview: ['MARKET INTELLIGENCE / OVERVIEW', 'Market Dashboard'],
    analysis: ['MARKET INTELLIGENCE / ANALYSIS', 'Stock Analysis'],
    watchlist: ['MARKET INTELLIGENCE / WATCHLIST', 'Your Watchlist'],
    forecast: ['MARKET INTELLIGENCE / FORECAST', 'Stock Prediction'],
    advisor: ['MARKET INTELLIGENCE / ADVISOR', 'Buy / Sell Advisor']
};

const selected = views[view] ? view : 'overview';

for (const id of ['searchPanel', 'metricsPanel', 'analysisPanel', 'advisorPanel', 'forecastPanel', 'watchPanel']) {
    el(id).hidden = !views[selected].includes(id);
}

for (const button of document.querySelectorAll('[data-view]')) {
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
    requestanimationframe(()
}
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

function movingAverage(points, index) {
    if (index < 19) {
        return null;
    }

    const window = points.slice(index - 19, index + 1);
    const sum = window.reduce((total, point) => total + Number(point.close), 0);

    return sum / 20;
}

function drawChart(count) {
    if (!latest || typeof Chart === 'undefined') {
        return;
    }

    const all = latest.points;
    const points = all.slice(-count); //count() takes some elements away from the array and provides us with an new array.
    const average = all.map((point, index) => movingAverage(all, index)).slice(-count);
    // slicking some parts of the values or figures from the trend line and showing only the essentials figures of the moving average.

    if (chart) { //it unmounts the current chart, so that we can remount a new chart.
        chart.destroy();
    }

    chart = new Chart(el('chart'), {
        type: 'line',
        data: {
            labels: points.map((point) => point.date),
            datasets: [
                {
                    label: "Closing price"
                    data: points.map((point) => Number(point.close)),
                    borderColor: '340d9a5;,
                    backgroundColor: 'rgba(64,217,165,.09)',
                    fill: true,
                    tension; 0.22,
                    pointRadius: 0,
                    boundWidth: 2.5,
                },
                {label: '20-session SMA',
                    data: average,
                    borderColor: '#f2b66d',
                {
                    label: '20-session SMA',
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
            interaction: { intersect: false, mode: 'index' },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (context) => context.dataset.label + ': ' + money(context.parsed.y)
                    }
                    // by mking intersect false means the treadlines are not going to intersect with eacg we do not have any intersecting lines. keep the chart more organized.
                }
            },
            scales: {
                x: {
                    ticks: { color: '#8194af', maxTicksLimit: 7 },
                    grid: { display: false }
                },
                y: {
                    ticks: { color: '#8194af', callback: (value) => money(value) },
                    grid: { color: '#23334a' }
                }
            }
        }
    });

}
    async function loadStock() {
        //java script is a single thread unction. By implementing async func<- it holds the other threads from running so that a racing condition does not take place.
        // here it will only load the stock whereas the other threads may not.
    }
        const symbol = el('symbol').value.trim().toUpperCase();
        if (!/^[A-Z0-9.\-]{1,15}$/.test(symbol)) {
            el('status').textContent = 'Enter a valid stock symbol.';
            return;
        }

        el('search').disabled = true;
        el('status').textContent = 'Loading ' + symbol + ' historical prices...';
    }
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
        ? (change >= 0 ? '+' : '') + change.toFixed(2) + ' USD (' + (percent >= 0 ? '+' : '') + percent.toFixed(2) + '%) vs previous close'
        : 'Daily change unavailable';

    el('change').textContent = changeLabel;
    el('change').className = change >= 0 ? 'positive' : 'negative';
    el('chartSymbol').textContent = data.symbol;
    el('asof').textContent = 'Daily closing prices · as of ' + data.asOf;
    el('trend').textContent = (data.trend || 'Unknown') + ' historical trend';
    el('analysis').textContent = data.analysis || 'Historical analysis unavailable.';
    el('volume').textContent = Number(data.volume).toLocaleString('en-US');
    el('date').textContent = data.asOf;
    drawChart(activeRange());
    } catch (error) {
        el('status').textContent = 'Unable to load ' + symbol + ': ' + error.message;
    } finally {
        el('search').disabled = false;
    }
    }

    // Built-in reference directory; actual stock prices come from the backend.
// Built-in reference directory; actual stock prices come from the backend.
const companies = [
    ['AAPL', 'Apple', 'Technology'],
    ['MSFT', 'Microsoft', 'Technology'],
    ['NVDA', 'NVIDIA', 'Technology'],
    ['GOOGL', 'Alphabet', 'Technology'],
    ['META', 'Meta Platforms', 'Technology'],
    ['ORCL', 'Oracle', 'Technology'],
    ['CRM', 'Salesforce', 'Technology'],
    ['ADBE', 'Adobe', 'Technology'],
    ['IBM', 'IBM', 'Technology'],
    ['INTC', 'Intel', 'Technology'],
    ['AMD', 'Advanced Micro Devices', 'Technology'],
    ['CSCO', 'Cisco', 'Technology'],
    ['AVGO', 'Broadcom', 'Technology'],
    ['PLTR', 'Palantir', 'Technology'],
    ['AMZN', 'Amazon', 'Consumer'],
    ['TSLA', 'Tesla', 'Consumer'],
    ['WMT', 'Walmart', 'Consumer'],
    ['COST', 'Costco', 'Consumer'],
    ['HD', 'Home Depot', 'Consumer'],
    ['MCD', "McDonald's", 'Consumer'],
    ['NKE', 'Nike', 'Consumer'],
    ['SBUX', 'Starbucks', 'Consumer'],
    ['DIS', 'Walt Disney', 'Media'],
    ['NFLX', 'Netflix', 'Media'],
    ['CMCSA', 'Comcast', 'Media'],
    ['JPM', 'JPMorgan Chase', 'Financials'],
    ['BAC', 'Bank of America', 'Financials'],
    ['WFC', 'Wells Fargo', 'Financials'],
    ['SLB', 'SLB', 'Energy'],
    ['CAT', 'Caterpillar', 'Industrials'],
    ['BA', 'Boeing', 'Industrials'],
    ['GE', 'GE Aerospace', 'Industrials'],
    ['UPS', 'UPS', 'Industrials'],
    ['HON', 'Honeywell', 'Industrials'],
    ['DE', 'Deere', 'Industrials'],
    ['LMT', 'Lockheed Martin', 'Industrials'],
    ['KO', 'Coca-Cola', 'Consumer Staples'],
    ['PEP', 'PepsiCo', 'Consumer Staples'],
    ['PG', 'Procter & Gamble', 'Consumer Staples'],
    ['CL', 'Colgate-Palmolive', 'Consumer Staples'],
    ['NEE', 'NextEra Energy', 'Utilities'],
    ['DUK', 'Duke Energy', 'Utilities'],
    ['SO', 'Southern Company', 'Utilities'],
    ['AMT', 'American Tower', 'Real Estate'],
    ['PLD', 'Prologis', 'Real Estate']
];

function initializeDirectory() {
    const sector = el('sector');
    const industries = [...new Set(companies.map((company) => company[2]))].sort();

    for (const industry of industries) {
        const option = document.createElement('option');
        option.value = industry;
        option.textContent = industry;
        sector.append(option);
    }

    sector.addEventListener('change', renderCompanies);
    el('companySearch').addEventListener('input', renderCompanies);
    renderCompanies();
}

function renderCompanies() {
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
        const title = document.createElement('strong');
        const detail = document.createElement('small');

        button.type = 'button';
        button.className = 'company-item';
        title.textContent = ticker + ' · ' + name;
        detail.textContent = category;
        button.append(title, detail);
        function add
        detail.textContent = category;
        button.append(title, detail);
        button.addEventListener('click', () => {
            el('symbol').value = ticker;
            setView('analysis');
            loadStock();
        });
        container.append(button);
    }

    if (matches.length === 0) {
        container.textContent = 'No companies match your search.';
    }
}

function addChat(message, role) {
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
        return 'Ask about buying, selling, holding, risk, or moving averages. Load a stock for company-specific observations. ' + caution;
    }

    if (!latest) {
        return 'Load a stock first to receive historical-data analysis. ' + caution;
    }

    const price = Number(latest.price);
    const average = Number(latest.sma20);
    const percent = Number(latest.changePercent);
    const relation = price > average ? 'above' :
    const average = Number(latest.sma20);
    const percent = Number(latest.changePercent);
    const relation = price > average ? 'above' : price < average ? 'below' : 'equal to';
    const average = Number(latest.sma20);
    const percent = Number(latest.changePercent);
    const relation = price > average ? 'above' : price < average ? 'below' : 'equal to';

    const snapshot = latest.symbol + ' closed at ' + money(price) + ' on ' + latest.asOf + ', '
        + relation + ' its moving average (' + money(average) + '). Previous-session change: '
        + (Number.isFinite(percent) ? percent.toFixed(2) + '%' : 'unavailable') + '.';

    if (/buy|purchase|entry|invest/.test(text)) {
        return snapshot + '\nBUY CHECKLIST: Examine valuation, earnings, financial health, diversification, and downside risk. A rising trend alone is not a reason to buy.\n' + caution;
    }

    if (/sell|exit|profit|stop.loss/.test(text)) {
        return snapshot + '\nSELL CHECKLIST: Revisit your investment thesis, concentration, taxes, and liquidity needs. A falling trend alone is not a reason to sell.\n' + caution;
    }

    if (/hold|wait/.test(text)) {
        return snapshot + '\nHOLD CHECKLIST: Reassess investment objectives, fundamentals, risk tolerance, and time horizon.\n' + caution;
    }

    if (/risk|safe|loss|volatil|diversif/.test(text)) {
        return snapshot + '\nRISKS: Prices can fall unexpectedly. Consider company fundamentals, volatility, concentration, and the limits of delayed data.\n' + caution;
    }

    //accept either the original ForecastService JSON or the simpler forecastControllet JSOM.
function normalizePredictions(results, lastData) {
    const entries = Array.inArray(result.predictions)
    ? result.predictions
        
}