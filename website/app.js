// Main Application Logic
let charts = {};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    loadDashboard();
    initializeSearch();
    initializeModals();
    initializeCurrentVotingTabs();
    updateSyncStatus();
    // Update sync status every 30 seconds
    setInterval(updateSyncStatus, 30000);
});

// Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            showSection(target);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Load section data
        switch(sectionId) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'current-voting':
                loadCurrentVoting();
                break;
            case 'users':
                loadTopVoters();
                break;
            case 'gauges':
                loadGauges();
                break;
            case 'trends':
                loadTrends();
                break;
            case 'bribes':
                loadBribes();
                break;
        }
    }
}

// Dashboard
async function loadDashboard() {
    try {
        const data = await executeQuery(DashboardQueries.getOverview);
        
        // Update stats
        document.getElementById('totalUsers').textContent = 
            formatNumber(data.totalUsers?.aggregate?.count || 0, 0);
        document.getElementById('totalGauges').textContent = 
            formatNumber(data.totalGauges?.aggregate?.count || 0, 0);
        document.getElementById('totalVotes').textContent = 
            formatNumber(data.totalVotes?.aggregate?.count || 0, 0);
        document.getElementById('totalBribes').textContent = 
            formatNumber(data.totalBribes?.aggregate?.count || 0, 0);
        
        // Calculate total vote weight (veAERO)
        const totalVoteWeight = data.totalGauges?.aggregate?.sum?.totalWeight || '0';
        document.getElementById('totalVoteWeight').textContent = 
            formatAERO(totalVoteWeight);
        
        // Calculate average vote weight per user
        const userCount = data.totalUsers?.aggregate?.count || 0;
        const avgWeight = userCount > 0 ? 
            (BigInt(totalVoteWeight) / BigInt(userCount)).toString() : '0';
        document.getElementById('avgVoteWeight').textContent = 
            formatAERO(avgWeight);
        
        // Render top gauges chart
        renderTopGaugesChart(data.topGauges || [], totalVoteWeight);
        
        // Render recent votes
        renderRecentVotes(data.recentVotes || []);
        
        // Calculate insights
        calculateDashboardInsights(data);
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showError('Failed to load dashboard data');
    }
}

function calculateDashboardInsights(data) {
    const gauges = data.topGauges || [];
    const totalWeight = data.totalGauges?.aggregate?.sum?.totalWeight || '0';
    
    // Vote power distribution insight
    if (gauges.length > 0) {
        const top3Weight = gauges.slice(0, 3).reduce((sum, g) => 
            sum + BigInt(g.totalWeight || '0'), BigInt(0));
        const top3Percentage = calculateVotePowerPercentage(top3Weight.toString(), totalWeight);
        document.getElementById('votePowerInsight').textContent = 
            `Top 3 gauges control ${top3Percentage}% of total vote weight`;
    }
    
    // Top gauges insight
    if (gauges.length > 0) {
        const topGauge = gauges[0];
        const topGaugePercentage = calculateVotePowerPercentage(
            topGauge.totalWeight || '0', 
            totalWeight
        );
        document.getElementById('topGaugesInsight').textContent = 
            `${formatAddress(topGauge.address)} leads with ${topGaugePercentage}% of votes`;
    }
}

function renderTopGaugesChart(gauges, totalWeight = '0') {
    const ctx = document.getElementById('topGaugesChart');
    if (!ctx) return;
    
    if (charts.topGauges) {
        charts.topGauges.destroy();
    }
    
    const labels = gauges.map((g, i) => `Gauge ${i + 1}`);
    const weights = gauges.map(g => {
        const weight = BigInt(g.totalWeight || '0');
        return Number(weight) / 1e18;
    });
    
    // Calculate percentages for tooltip
    const total = BigInt(totalWeight || '0');
    const percentages = gauges.map(g => {
        const weight = BigInt(g.totalWeight || '0');
        return total > 0 ? (Number(weight) / Number(total) * 100).toFixed(2) : '0';
    });
    
    charts.topGauges = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Vote Weight (veAERO)',
                data: weights,
                backgroundColor: 'rgba(99, 102, 241, 0.8)',
                borderColor: 'rgba(99, 102, 241, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const index = context.dataIndex;
                            const weight = weights[index];
                            const percentage = percentages[index];
                            return [
                                `Weight: ${weight.toFixed(2)} veAERO`,
                                `Share: ${percentage}%`
                            ];
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                },
                x: {
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                }
            }
        }
    });
}

function renderRecentVotes(votes) {
    const container = document.getElementById('recentVotesList');
    if (!container) return;
    
    if (votes.length === 0) {
        container.innerHTML = '<p class="loading">No recent votes found</p>';
        return;
    }
    
    container.innerHTML = votes.map(vote => `
        <div class="vote-item">
            <div class="vote-info">
                <strong>User:</strong> 
                <a href="#" class="address-link" onclick="showUserProfile('${vote.user_id}'); return false;">
                    ${formatAddress(vote.user_id)}
                </a>
                <br>
                <strong>Gauge:</strong> 
                <a href="#" class="address-link" onclick="showGaugeProfile('${vote.gauge_id}'); return false;">
                    ${formatAddress(vote.gauge_id)}
                </a>
                <br>
                <strong>Vote Weight:</strong> ${formatAERO(vote.weight)} veAERO
                <br>
                <strong>Direction:</strong> ${vote.direction === 1 ? '✅ Vote' : vote.direction === -1 ? '❌ Abstain' : '⚪ Neutral'}
            </div>
            <div class="vote-meta">
                <div>${formatTimestamp(vote.timestamp)}</div>
                <div>${formatEpoch(vote.timestamp)}</div>
                <div>
                    <a href="https://basescan.org/tx/${vote.txHash}" target="_blank" class="address-link">
                        View TX
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Top Voters
async function loadTopVoters(filter = 'count') {
    try {
        let query;
        if (filter === 'weight') {
            query = UserQueries.getTopVotersByWeight(50);
        } else {
            query = UserQueries.getTopVoters(50);
        }
        
        const data = await executeQuery(query);
        const aggregates = data.VoteAggregate || [];
        
        // Group by user_id
        const userMap = new Map();
        aggregates.forEach(agg => {
            if (!userMap.has(agg.user_id)) {
                userMap.set(agg.user_id, {
                    user_id: agg.user_id,
                    totalVoteCount: 0,
                    totalWeight: BigInt(0),
                    latestVoteAt: 0,
                    gaugeCount: 0
                });
            }
            const user = userMap.get(agg.user_id);
            user.totalVoteCount += Number(agg.voteCount);
            user.totalWeight = user.totalWeight + BigInt(agg.totalWeight);
            if (Number(agg.latestVoteAt) > user.latestVoteAt) {
                user.latestVoteAt = Number(agg.latestVoteAt);
            }
            user.gaugeCount++;
        });
        
        const users = Array.from(userMap.values())
            .sort((a, b) => {
                if (filter === 'weight') {
                    return b.totalWeight > a.totalWeight ? 1 : -1;
                }
                return b.totalVoteCount - a.totalVoteCount;
            })
            .slice(0, 20);
        
        renderTopVotersTable(users);
        
    } catch (error) {
        console.error('Error loading top voters:', error);
        showError('Failed to load top voters');
    }
}

function renderTopVotersTable(users) {
    const tbody = document.getElementById('topVotersTableBody');
    if (!tbody) return;
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="loading">No voters found</td></tr>';
        return;
    }
    
        // Calculate total weight for percentage calculation
        const totalWeight = users.reduce((sum, u) => sum + u.totalWeight, BigInt(0));
        
        tbody.innerHTML = users.map((user, index) => {
            const votePowerPercentage = calculateVotePowerPercentage(
                user.totalWeight.toString(), 
                totalWeight.toString()
            );
            return `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <a href="#" class="address-link" onclick="showUserProfile('${user.user_id}'); return false;">
                        ${formatAddress(user.user_id)}
                    </a>
                </td>
                <td>${user.totalVoteCount}</td>
                <td>${formatAERO(user.totalWeight.toString())}</td>
                <td>${votePowerPercentage}%</td>
                <td>${user.gaugeCount}</td>
                <td>${formatTimestamp(user.latestVoteAt)}</td>
                <td>
                    <button class="btn-primary" onclick="showUserProfile('${user.user_id}')">
                        View Profile
                    </button>
                </td>
            </tr>
        `;
        }).join('');
}

// Initialize filter buttons for top voters
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('#users .filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            loadTopVoters(filter);
        });
    });
});

// Gauges
async function loadGauges() {
    try {
        const data = await executeQuery(GaugeQueries.getTopGauges(50));
        const gauges = data.Gauge || [];
        
        // Get total weight for percentage calculation
        const totalWeightQuery = `
            query GetTotalWeight {
                Gauge_aggregate {
                    aggregate {
                        sum {
                            totalWeight
                        }
                    }
                }
            }
        `;
        const totalData = await executeQuery(totalWeightQuery);
        const totalWeight = totalData.Gauge_aggregate?.aggregate?.sum?.totalWeight || '0';
        
        renderGaugesTable(gauges, totalWeight);
        
    } catch (error) {
        console.error('Error loading gauges:', error);
        showError('Failed to load gauges');
    }
}

function renderGaugesTable(gauges, totalWeight) {
    const tbody = document.getElementById('gaugesTableBody');
    if (!tbody) return;
    
    if (gauges.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="loading">No gauges found</td></tr>';
        return;
    }
    
    // Get unique voters count for each gauge (would need additional query)
    // For now, using placeholder
    
    tbody.innerHTML = gauges.map((gauge, index) => {
        const voteShare = calculateVotePowerPercentage(
            gauge.totalWeight || '0',
            totalWeight
        );
        return `
            <tr>
                <td>${index + 1}</td>
                <td>
                    <a href="#" class="address-link" onclick="showGaugeProfile('${gauge.id}'); return false;">
                        ${formatAddress(gauge.address)}
                    </a>
                </td>
                <td>${formatAERO(gauge.totalWeight || '0')}</td>
                <td><strong>${voteShare}%</strong></td>
                <td>-</td>
                <td>-</td>
                <td>${gauge.pool_id ? formatAddress(gauge.pool_id) : '-'}</td>
                <td>
                    <button class="btn-primary" onclick="showGaugeProfile('${gauge.id}')">
                        View Details
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Trends
async function loadTrends(range = '7d') {
    try {
        const now = Math.floor(Date.now() / 1000);
        let startTime = now - (7 * 24 * 60 * 60); // 7 days default
        
        switch(range) {
            case '24h':
                startTime = now - (24 * 60 * 60);
                break;
            case '7d':
                startTime = now - (7 * 24 * 60 * 60);
                break;
            case '30d':
                startTime = now - (30 * 24 * 60 * 60);
                break;
            case 'all':
                startTime = 0;
                break;
        }
        
        // Load voting activity
        const query = `
            query GetVotingActivity {
                Vote(
                    where: {timestamp: {_gte: "${startTime}"}}
                    order_by: {timestamp: asc}
                    limit: 1000
                ) {
                    timestamp
                    weight
                    direction
                    gauge_id
                    user_id
                }
            }
        `;
        
        const data = await executeQuery(query);
        const votes = data.Vote || [];
        
        renderVotingTrendsChart(votes);
        renderVoteDirectionChart(votes);
        
    } catch (error) {
        console.error('Error loading trends:', error);
        showError('Failed to load trends');
    }
}

function renderVotingTrendsChart(votes) {
    const ctx = document.getElementById('votingTrendsChart');
    if (!ctx) return;
    
    if (charts.votingTrends) {
        charts.votingTrends.destroy();
    }
    
    // Group by day
    const dailyData = {};
    votes.forEach(vote => {
        const date = new Date(Number(vote.timestamp) * 1000);
        const day = date.toISOString().split('T')[0];
        if (!dailyData[day]) {
            dailyData[day] = { count: 0, weight: BigInt(0) };
        }
        dailyData[day].count++;
        dailyData[day].weight = dailyData[day].weight + BigInt(vote.weight);
    });
    
    const labels = Object.keys(dailyData).sort();
    const counts = labels.map(day => dailyData[day].count);
    
    charts.votingTrends = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Votes per Day',
                data: counts,
                borderColor: 'rgba(99, 102, 241, 1)',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#cbd5e1'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                },
                x: {
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                }
            }
        }
    });
}

function renderVoteDirectionChart(votes) {
    const ctx = document.getElementById('voteDirectionChart');
    if (!ctx) return;
    
    if (charts.voteDirection) {
        charts.voteDirection.destroy();
    }
    
    const positive = votes.filter(v => v.direction === 1).length;
    const negative = votes.filter(v => v.direction === -1).length;
    const neutral = votes.filter(v => v.direction === 0).length;
    
    charts.voteDirection = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Positive', 'Negative', 'Neutral'],
            datasets: [{
                data: [positive, negative, neutral],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(148, 163, 184, 0.8)'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#cbd5e1'
                    }
                }
            }
        }
    });
}

// Initialize time range buttons
document.addEventListener('DOMContentLoaded', () => {
    const timeBtns = document.querySelectorAll('#trends .time-btn');
    timeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            timeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const range = btn.getAttribute('data-range');
            loadTrends(range);
        });
    });
});

// Bribes
async function loadBribes() {
    try {
        const data = await executeQuery(BribeQueries.getBribeStats);
        
        // Display counts (not amounts) for total deposits/claims
        document.getElementById('totalDeposits').textContent = 
            formatNumber(data.deposits?.aggregate?.count || 0, 0);
        document.getElementById('totalClaims').textContent = 
            formatNumber(data.claims?.aggregate?.count || 0, 0);
        
        // Get bribes over time for chart
        const now = Math.floor(Date.now() / 1000);
        const startTime = now - (90 * 24 * 60 * 60); // Last 90 days
        const bribesOverTimeData = await executeQuery(BribeQueries.getBribesOverTime(startTime, now));
        const allBribes = bribesOverTimeData.Bribe || [];
        
        // Render all charts
        renderEpochRewardsChart(allBribes);
        renderBribeClaimsChart(allBribes);
        renderBribeTimelineChart(allBribes);
        
        // Render bribes table
        renderBribesTable(data.recentBribes || []);
        
    } catch (error) {
        console.error('Error loading bribes:', error);
        showError('Failed to load bribe data');
    }
}

function renderEpochRewardsChart(bribes) {
    const ctx = document.getElementById('bribeActivityChart');
    if (!ctx) return;
    
    if (charts.bribeActivity) {
        charts.bribeActivity.destroy();
    }
    
    // Filter for claims and deposits
    const claims = bribes.filter(b => b.action === 'claim');
    const deposits = bribes.filter(b => b.action === 'deposit');
    
    // Group by epoch
    const epochClaims = {};
    const epochDeposits = {};
    
    claims.forEach(bribe => {
        const epoch = getEpochNumber(bribe.timestamp);
        if (epoch !== null) {
            if (!epochClaims[epoch]) {
                epochClaims[epoch] = BigInt(0);
            }
            epochClaims[epoch] = epochClaims[epoch] + BigInt(bribe.amount || '0');
        }
    });
    
    deposits.forEach(bribe => {
        const epoch = getEpochNumber(bribe.timestamp);
        if (epoch !== null) {
            if (!epochDeposits[epoch]) {
                epochDeposits[epoch] = BigInt(0);
            }
            epochDeposits[epoch] = epochDeposits[epoch] + BigInt(bribe.amount || '0');
        }
    });
    
    // Get all epochs and sort
    const allEpochs = [...new Set([
        ...Object.keys(epochClaims).map(Number),
        ...Object.keys(epochDeposits).map(Number)
    ])].sort((a, b) => a - b);
    
    if (allEpochs.length === 0) {
        ctx.parentElement.innerHTML = '<p class="loading">No bribe data available</p>';
        return;
    }
    
    const labels = allEpochs.map(e => `Epoch ${e}`);
    const claimsData = allEpochs.map(e => {
        const amount = epochClaims[e] || BigInt(0);
        return Number(amount) / 1e18;
    });
    const depositsData = allEpochs.map(e => {
        const amount = epochDeposits[e] || BigInt(0);
        return Number(amount) / 1e18;
    });
    
    charts.bribeActivity = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Rewards Claimed',
                    data: claimsData,
                    backgroundColor: 'rgba(16, 185, 129, 0.8)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Bribes Deposited',
                    data: depositsData,
                    backgroundColor: 'rgba(99, 102, 241, 0.8)',
                    borderColor: 'rgba(99, 102, 241, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#cbd5e1'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed.y;
                            return `${context.dataset.label}: ${value.toFixed(4)} tokens`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                },
                x: {
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                }
            }
        }
    });
}

function renderBribeClaimsChart(bribes) {
    const ctx = document.getElementById('bribeClaimsChart');
    if (!ctx) return;
    
    if (charts.bribeClaims) {
        charts.bribeClaims.destroy();
    }
    
    // Filter for claims only
    const claims = bribes.filter(b => b.action === 'claim');
    
    if (claims.length === 0) {
        ctx.parentElement.innerHTML = '<p class="loading">No claim data available</p>';
        return;
    }
    
    // Group by epoch
    const epochClaims = {};
    const epochClaimCounts = {};
    
    claims.forEach(bribe => {
        const epoch = getEpochNumber(bribe.timestamp);
        if (epoch !== null) {
            if (!epochClaims[epoch]) {
                epochClaims[epoch] = BigInt(0);
                epochClaimCounts[epoch] = 0;
            }
            epochClaims[epoch] = epochClaims[epoch] + BigInt(bribe.amount || '0');
            epochClaimCounts[epoch]++;
        }
    });
    
    // Get all epochs and sort
    const allEpochs = Object.keys(epochClaims).map(Number).sort((a, b) => a - b);
    
    const labels = allEpochs.map(e => `Epoch ${e}`);
    const claimsData = allEpochs.map(e => {
        const amount = epochClaims[e] || BigInt(0);
        return Number(amount) / 1e18;
    });
    const claimCounts = allEpochs.map(e => epochClaimCounts[e] || 0);
    
    charts.bribeClaims = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Total Claimed (tokens)',
                    data: claimsData,
                    borderColor: 'rgba(16, 185, 129, 1)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true,
                    yAxisID: 'y'
                },
                {
                    label: 'Number of Claims',
                    data: claimCounts,
                    borderColor: 'rgba(99, 102, 241, 1)',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    labels: {
                        color: '#cbd5e1'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            if (context.datasetIndex === 0) {
                                return `Total Claimed: ${context.parsed.y.toFixed(4)} tokens`;
                            } else {
                                return `Number of Claims: ${context.parsed.y}`;
                            }
                        }
                    }
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    beginAtZero: true,
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    beginAtZero: true,
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        drawOnChartArea: false,
                    },
                },
                x: {
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                }
            }
        }
    });
}

function renderBribeTimelineChart(bribes) {
    const ctx = document.getElementById('bribeTimelineChart');
    if (!ctx) return;
    
    if (charts.bribeTimeline) {
        charts.bribeTimeline.destroy();
    }
    
    if (bribes.length === 0) {
        ctx.parentElement.innerHTML = '<p class="loading">No bribe timeline data available</p>';
        return;
    }
    
    // Group by day
    const dailyData = {};
    
    bribes.forEach(bribe => {
        const date = new Date(Number(bribe.timestamp) * 1000);
        const day = date.toISOString().split('T')[0];
        
        if (!dailyData[day]) {
            dailyData[day] = {
                deposits: BigInt(0),
                claims: BigInt(0),
                depositCount: 0,
                claimCount: 0
            };
        }
        
        if (bribe.action === 'deposit') {
            dailyData[day].deposits = dailyData[day].deposits + BigInt(bribe.amount || '0');
            dailyData[day].depositCount++;
        } else if (bribe.action === 'claim') {
            dailyData[day].claims = dailyData[day].claims + BigInt(bribe.amount || '0');
            dailyData[day].claimCount++;
        }
    });
    
    // Sort by date
    const sortedDays = Object.keys(dailyData).sort();
    
    const labels = sortedDays;
    const depositsData = sortedDays.map(day => Number(dailyData[day].deposits) / 1e18);
    const claimsData = sortedDays.map(day => Number(dailyData[day].claims) / 1e18);
    const depositCounts = sortedDays.map(day => dailyData[day].depositCount);
    const claimCounts = sortedDays.map(day => dailyData[day].claimCount);
    
    charts.bribeTimeline = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Bribes Deposited (tokens)',
                    data: depositsData,
                    borderColor: 'rgba(99, 102, 241, 1)',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Rewards Claimed (tokens)',
                    data: claimsData,
                    borderColor: 'rgba(16, 185, 129, 1)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Deposit Events',
                    data: depositCounts,
                    borderColor: 'rgba(139, 92, 246, 0.5)',
                    backgroundColor: 'rgba(139, 92, 246, 0.05)',
                    tension: 0.4,
                    borderDash: [5, 5],
                    yAxisID: 'y1'
                },
                {
                    label: 'Claim Events',
                    data: claimCounts,
                    borderColor: 'rgba(34, 197, 94, 0.5)',
                    backgroundColor: 'rgba(34, 197, 94, 0.05)',
                    tension: 0.4,
                    borderDash: [5, 5],
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    labels: {
                        color: '#cbd5e1'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            if (context.datasetIndex < 2) {
                                return `${context.dataset.label}: ${context.parsed.y.toFixed(4)} tokens`;
                            } else {
                                return `${context.dataset.label}: ${context.parsed.y} events`;
                            }
                        }
                    }
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    beginAtZero: true,
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        color: '#334155'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    beginAtZero: true,
                    ticks: {
                        color: '#cbd5e1'
                    },
                    grid: {
                        drawOnChartArea: false,
                    },
                },
                x: {
                    ticks: {
                        color: '#cbd5e1',
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        color: '#334155'
                    }
                }
            }
        }
    });
}

function renderBribesTable(bribes) {
    const tbody = document.getElementById('bribesTableBody');
    if (!tbody) return;
    
    if (bribes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="loading">No bribes found</td></tr>';
        return;
    }
    
    tbody.innerHTML = bribes.map(bribe => `
        <tr>
            <td>
                <a href="#" class="address-link" onclick="showGaugeProfile('${bribe.gauge_id}'); return false;">
                    ${formatAddress(bribe.gauge_id)}
                </a>
            </td>
            <td>
                <a href="https://basescan.org/address/${bribe.token}" target="_blank" class="address-link">
                    ${formatAddress(bribe.token)}
                </a>
            </td>
            <td>${formatAERO(bribe.amount)}</td>
            <td>
                <span class="badge ${bribe.action === 'deposit' ? 'badge-success' : 'badge-info'}">
                    ${bribe.action}
                </span>
            </td>
            <td>${formatAddress(bribe.depositor || bribe.claimer || '-')}</td>
            <td>${formatEpoch(bribe.timestamp)}</td>
            <td>${formatTimestamp(bribe.timestamp)}</td>
            <td>
                <a href="https://basescan.org/tx/${bribe.txHash}" target="_blank" class="address-link">
                    View TX
                </a>
            </td>
        </tr>
    `).join('');
}

// Search
function initializeSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

async function performSearch() {
    const input = document.getElementById('searchInput');
    const searchType = document.querySelector('input[name="searchType"]:checked').value;
    const query = input.value.trim();
    const results = document.getElementById('searchResults');
    
    if (!query) {
        results.innerHTML = '<p class="loading">Please enter a search query</p>';
        return;
    }
    
    results.innerHTML = '<p class="loading">Searching...</p>';
    
    try {
        if (searchType === 'user') {
            const data = await executeQuery(UserQueries.searchUsers(query));
            renderUserSearchResults(data.User || []);
        } else if (searchType === 'gauge') {
            const data = await executeQuery(GaugeQueries.searchGauges(query));
            renderGaugeSearchResults(data.Gauge || []);
        } else if (searchType === 'transaction') {
            const data = await executeQuery(TransactionQueries.getTransactionDetails(query));
            renderTransactionSearchResults(data);
        }
    } catch (error) {
        console.error('Search error:', error);
        results.innerHTML = '<p class="loading">Search failed. Please try again.</p>';
    }
}

function renderUserSearchResults(users) {
    const results = document.getElementById('searchResults');
    if (users.length === 0) {
        results.innerHTML = '<p class="loading">No users found</p>';
        return;
    }
    
    results.innerHTML = `
        <h3>Found ${users.length} user(s)</h3>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Address</th>
                        <th>Created</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${users.map(user => `
                        <tr>
                            <td>
                                <a href="#" class="address-link" onclick="showUserProfile('${user.id}'); return false;">
                                    ${user.address}
                                </a>
                            </td>
                            <td>${formatTimestamp(user.createdAt)}</td>
                            <td>
                                <button class="btn-primary" onclick="showUserProfile('${user.id}')">
                                    View Profile
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function renderGaugeSearchResults(gauges) {
    const results = document.getElementById('searchResults');
    if (gauges.length === 0) {
        results.innerHTML = '<p class="loading">No gauges found</p>';
        return;
    }
    
    results.innerHTML = `
        <h3>Found ${gauges.length} gauge(s)</h3>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Address</th>
                        <th>Total Weight</th>
                        <th>Pool</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${gauges.map(gauge => `
                        <tr>
                            <td>
                                <a href="#" class="address-link" onclick="showGaugeProfile('${gauge.id}'); return false;">
                                    ${gauge.address}
                                </a>
                            </td>
                            <td>${formatNumber(gauge.totalWeight)}</td>
                            <td>${gauge.pool_id ? formatAddress(gauge.pool_id) : '-'}</td>
                            <td>
                                <button class="btn-primary" onclick="showGaugeProfile('${gauge.id}')">
                                    View Details
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function renderTransactionSearchResults(data) {
    const results = document.getElementById('searchResults');
    const votes = data.votes || [];
    const bribes = data.bribes || [];
    const attachments = data.attachments || [];
    
    if (votes.length === 0 && bribes.length === 0 && attachments.length === 0) {
        results.innerHTML = '<p class="loading">Transaction not found</p>';
        return;
    }
    
    let html = '<h3>Transaction Details</h3>';
    
    if (votes.length > 0) {
        html += '<h4>Votes (' + votes.length + ')</h4><div class="table-container"><table class="data-table"><thead><tr><th>User</th><th>Gauge</th><th>Weight</th><th>Direction</th></tr></thead><tbody>';
        html += votes.map(v => `
            <tr>
                <td>${formatAddress(v.user_id)}</td>
                <td>${formatAddress(v.gauge_id)}</td>
                <td>${formatNumber(v.weight)}</td>
                <td>${v.direction === 1 ? 'Vote' : v.direction === -1 ? 'Abstain' : 'Neutral'}</td>
            </tr>
        `).join('');
        html += '</tbody></table></div>';
    }
    
    results.innerHTML = html;
}

// Modals
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    const closes = document.querySelectorAll('.close');
    
    closes.forEach(close => {
        close.addEventListener('click', () => {
            modals.forEach(modal => modal.style.display = 'none');
        });
    });
    
    window.addEventListener('click', (e) => {
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

async function showUserProfile(userId) {
    const modal = document.getElementById('userModal');
    const content = document.getElementById('userModalContent');
    
    content.innerHTML = '<p class="loading">Loading user profile...</p>';
    modal.style.display = 'block';
    
    try {
        const data = await executeQuery(UserQueries.getUserProfile(userId));
        const user = data.user?.[0];
        const totalVotes = data.totalVotes?.aggregate;
        const positiveVotes = data.positiveVotes?.aggregate;
        const negativeVotes = data.negativeVotes?.aggregate;
        const gaugeBreakdown = data.gaugeBreakdown || [];
        const recentActivity = data.recentActivity || [];
        
        // Calculate vote power percentage
        const totalPlatformWeight = '0'; // Would need to fetch this
        const userTotalWeight = totalVotes?.sum?.weight || '0';
        
        // Get user bribes
        const userBribesData = await executeQuery(BribeQueries.getUserBribes(userId));
        const userBribes = userBribesData.Bribe || [];
        const userDeposits = userBribes.filter(b => b.action === 'deposit' && b.depositor === userId);
        const userClaims = userBribes.filter(b => b.action === 'claim' && b.claimer === userId);
        
        content.innerHTML = `
            <h2>User Profile</h2>
            <div class="stat-card">
                <div class="stat-content">
                    <h3>${user?.address || userId}</h3>
                    <p>Created: ${formatTimestamp(user?.createdAt)}</p>
                </div>
            </div>
            
            <div class="info-banner">
                <p>💡 <strong>Vote Power (veAERO):</strong> Your locked AERO determines your voting power. More veAERO = more influence on reward distribution.</p>
            </div>
            
            <h3>Statistics</h3>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${totalVotes?.count || 0}</h3>
                        <p>Total Votes</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${formatAERO(userTotalWeight)}</h3>
                        <p>Total Vote Weight (veAERO)</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${positiveVotes?.count || 0}</h3>
                        <p>Positive Votes</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${negativeVotes?.count || 0}</h3>
                        <p>Abstains</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${gaugeBreakdown.length}</h3>
                        <p>Gauges Voted</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${formatAERO(positiveVotes?.sum?.weight || '0')}</h3>
                        <p>Positive Vote Weight</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${userDeposits.length}</h3>
                        <p>Bribes Paid</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${userClaims.length}</h3>
                        <p>Rewards Claimed</p>
                    </div>
                </div>
            </div>
            
            <h3>Bribes Paid Over Time</h3>
            <div class="chart-card">
                <canvas id="userBribesChart"></canvas>
            </div>
            
            <h3>Gauge Breakdown</h3>
            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Gauge</th>
                            <th>Vote Count</th>
                            <th>Total Weight</th>
                            <th>Latest Vote</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${gaugeBreakdown.map(g => `
                            <tr>
                                <td>
                                    <a href="#" class="address-link" onclick="showGaugeProfile('${g.gauge_id}'); return false;">
                                        ${formatAddress(g.gauge_id)}
                                    </a>
                                </td>
                                <td>${g.voteCount}</td>
                                <td>${formatAERO(g.totalWeight)}</td>
                                <td>${formatTimestamp(g.latestVoteAt)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            
            <h3>Recent Activity</h3>
            <div class="votes-list">
                ${recentActivity.map(v => `
                    <div class="vote-item">
                        <div class="vote-info">
                            <strong>Gauge:</strong> 
                            <a href="#" class="address-link" onclick="showGaugeProfile('${v.gauge_id}'); return false;">
                                ${formatAddress(v.gauge_id)}
                            </a><br>
                            <strong>Vote Weight:</strong> ${formatAERO(v.weight)} veAERO<br>
                            <strong>Direction:</strong> ${v.direction === 1 ? '✅ Vote' : '❌ Abstain'}<br>
                            <strong>Epoch:</strong> ${formatEpoch(v.timestamp)}
                        </div>
                        <div class="vote-meta">
                            ${formatTimestamp(v.timestamp)}<br>
                            <a href="https://basescan.org/tx/${v.txHash}" target="_blank">View TX</a>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        // Render user bribes chart
        if (userBribes.length > 0) {
            renderUserBribesChart(userBribes, userId);
        }
        
    } catch (error) {
        console.error('Error loading user profile:', error);
        content.innerHTML = '<p class="loading">Failed to load user profile</p>';
    }
}

function renderUserBribesChart(bribes, userId) {
    // Wait for modal to be fully rendered
    setTimeout(() => {
        const ctx = document.getElementById('userBribesChart');
        if (!ctx) return;
        
        // Filter for this user's bribes
        const userDeposits = bribes.filter(b => b.action === 'deposit' && b.depositor === userId);
        const userClaims = bribes.filter(b => b.action === 'claim' && b.claimer === userId);
        
        // Group by epoch
        const epochDeposits = {};
        const epochClaims = {};
        
        userDeposits.forEach(bribe => {
            const epoch = getEpochNumber(bribe.timestamp);
            if (epoch !== null) {
                if (!epochDeposits[epoch]) {
                    epochDeposits[epoch] = BigInt(0);
                }
                epochDeposits[epoch] = epochDeposits[epoch] + BigInt(bribe.amount || '0');
            }
        });
        
        userClaims.forEach(bribe => {
            const epoch = getEpochNumber(bribe.timestamp);
            if (epoch !== null) {
                if (!epochClaims[epoch]) {
                    epochClaims[epoch] = BigInt(0);
                }
                epochClaims[epoch] = epochClaims[epoch] + BigInt(bribe.amount || '0');
            }
        });
        
        // Get all epochs and sort
        const allEpochs = [...new Set([
            ...Object.keys(epochDeposits).map(Number),
            ...Object.keys(epochClaims).map(Number)
        ])].sort((a, b) => a - b);
        
        if (allEpochs.length === 0) {
            ctx.parentElement.innerHTML = '<p class="loading">No bribe activity found</p>';
            return;
        }
        
        const labels = allEpochs.map(e => `Epoch ${e}`);
        const depositsData = allEpochs.map(e => {
            const amount = epochDeposits[e] || BigInt(0);
            return Number(amount) / 1e18;
        });
        const claimsData = allEpochs.map(e => {
            const amount = epochClaims[e] || BigInt(0);
            return Number(amount) / 1e18;
        });
        
        // Destroy existing chart if any
        if (charts.userBribes) {
            charts.userBribes.destroy();
        }
        
        charts.userBribes = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Bribes Paid',
                        data: depositsData,
                        borderColor: 'rgba(99, 102, 241, 1)',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Rewards Claimed',
                        data: claimsData,
                        borderColor: 'rgba(16, 185, 129, 1)',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        labels: {
                            color: '#cbd5e1'
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const value = context.parsed.y;
                                return `${context.dataset.label}: ${value.toFixed(4)} tokens`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#cbd5e1'
                        },
                        grid: {
                            color: '#334155'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#cbd5e1'
                        },
                        grid: {
                            color: '#334155'
                        }
                    }
                }
            }
        });
    }, 100);
}

async function showGaugeProfile(gaugeId) {
    const modal = document.getElementById('gaugeModal');
    const content = document.getElementById('gaugeModalContent');
    
    content.innerHTML = '<p class="loading">Loading gauge profile...</p>';
    modal.style.display = 'block';
    
    try {
        const data = await executeQuery(GaugeQueries.getGaugeProfile(gaugeId));
        const gauge = data.gauge?.[0];
        const voteStats = data.voteStats?.aggregate;
        const uniqueVoters = data.uniqueVoters || [];
        const recentVotes = data.recentVotes || [];
        const bribes = data.bribes || [];
        
        content.innerHTML = `
            <h2>Gauge Profile</h2>
            <div class="stat-card">
                <div class="stat-content">
                    <h3>${gauge?.address || gaugeId}</h3>
                    <p>Pool: ${gauge?.pool_id ? formatAddress(gauge.pool_id) : 'N/A'}</p>
                </div>
            </div>
            
            <div class="info-banner">
                <p>💡 <strong>Reward Strategy:</strong> This gauge's share of total votes determines its share of AERO emissions. Higher vote weight = more rewards for voters at epoch end.</p>
            </div>
            
            <h3>Statistics</h3>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${formatAERO(gauge?.totalWeight || '0')}</h3>
                        <p>Total Vote Weight (veAERO)</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${voteStats?.count || 0}</h3>
                        <p>Total Votes</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${uniqueVoters.length}</h3>
                        <p>Unique Voters</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${bribes.length}</h3>
                        <p>Bribe Transactions</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${formatAERO(voteStats?.sum?.weight || '0')}</h3>
                        <p>Total Vote Weight</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>${formatAERO(voteStats?.avg?.weight || '0')}</h3>
                        <p>Avg Vote Weight</p>
                    </div>
                </div>
            </div>
            
            <h3>Top Voters</h3>
            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Vote Count</th>
                            <th>Total Weight</th>
                            <th>Latest Vote</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${uniqueVoters.slice(0, 10).map(v => {
                            const userShare = calculateVotePowerPercentage(
                                v.totalWeight || '0',
                                gauge?.totalWeight || '0'
                            );
                            return `
                            <tr>
                                <td>
                                    <a href="#" class="address-link" onclick="showUserProfile('${v.user_id}'); return false;">
                                        ${formatAddress(v.user_id)}
                                    </a>
                                </td>
                                <td>${v.voteCount}</td>
                                <td>${formatAERO(v.totalWeight || '0')}</td>
                                <td>${userShare}%</td>
                                <td>${formatTimestamp(v.latestVoteAt)}</td>
                            </tr>
                        `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
            
            <h3>Recent Votes</h3>
            <div class="votes-list">
                ${recentVotes.slice(0, 10).map(v => `
                    <div class="vote-item">
                        <div class="vote-info">
                            <strong>User:</strong> 
                            <a href="#" class="address-link" onclick="showUserProfile('${v.user_id}'); return false;">
                                ${formatAddress(v.user_id)}
                            </a><br>
                            <strong>Vote Weight:</strong> ${formatAERO(v.weight)} veAERO<br>
                            <strong>Direction:</strong> ${v.direction === 1 ? '✅ Vote' : '❌ Abstain'}<br>
                            <strong>Epoch:</strong> ${formatEpoch(v.timestamp)}
                        </div>
                        <div class="vote-meta">
                            ${formatTimestamp(v.timestamp)}<br>
                            <a href="https://basescan.org/tx/${v.txHash}" target="_blank">View TX</a>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } catch (error) {
        console.error('Error loading gauge profile:', error);
        content.innerHTML = '<p class="loading">Failed to load gauge profile</p>';
    }
}

// Utility functions
function showError(message) {
    console.error(message);
    // You can add a toast notification here
}

// Current Voting Page
async function loadCurrentVoting() {
    try {
        // Update sync status
        await updateSyncStatus();
        
        // Load current voting data
        const data = await executeQuery(CurrentVotingQueries.getCurrentVotingData());
        
        const latestBlock = data.Vote?.[0]?.blockNumber || '0';
        const totalVotingPower = data.Gauge_aggregate?.aggregate?.sum?.totalWeight || '0';
        const currentEpochVotes = data.Vote_aggregate?.aggregate || {};
        const castVotingPower = currentEpochVotes.sum?.weight || '0';
        
        // Calculate voting power usage
        const totalPower = BigInt(totalVotingPower);
        const castPower = BigInt(castVotingPower);
        const usagePercentage = totalPower > 0 ? 
            (Number(castPower) / Number(totalPower) * 100).toFixed(2) : '0';
        
        // Update UI
        document.getElementById('totalVotingPower').textContent = formatAERO(totalVotingPower);
        document.getElementById('castVotingPower').textContent = formatAERO(castVotingPower);
        document.getElementById('votingPowerUsage').textContent = `${usagePercentage}%`;
        document.getElementById('activeVoters').textContent = 
            formatNumber(data.VoteAggregate?.length || 0, 0);
        
        // Update progress bar
        const progressBar = document.getElementById('votingPowerProgress');
        if (progressBar) {
            progressBar.style.width = `${usagePercentage}%`;
            progressBar.textContent = `${usagePercentage}%`;
        }
        document.getElementById('votingPowerPercentage').textContent = `${usagePercentage}%`;
        
        // Update epoch info
        const currentEpoch = getEpochNumber(data.Vote?.[0]?.timestamp || Date.now() / 1000);
        document.getElementById('currentEpoch').textContent = `Epoch: ${currentEpoch || '-'}`;
        
        // Calculate time remaining (7 days from epoch start)
        const epochStart = 1690848000; // Adjust to actual Aerodrome epoch 0
        const epochDuration = 7 * 24 * 60 * 60;
        const currentTime = Math.floor(Date.now() / 1000);
        const epochNumber = currentEpoch || 0;
        const epochStartTime = epochStart + (epochNumber * epochDuration);
        const epochEndTime = epochStartTime + epochDuration;
        const timeRemaining = epochEndTime - currentTime;
        const daysRemaining = Math.floor(timeRemaining / (24 * 60 * 60));
        const hoursRemaining = Math.floor((timeRemaining % (24 * 60 * 60)) / (60 * 60));
        document.getElementById('epochTimeRemaining').textContent = 
            `Time remaining: ${daysRemaining}d ${hoursRemaining}h`;
        
        // Load pools with votes
        await loadPoolsWithVotes(data.Gauge || [], totalVotingPower);
        
        // Load prediction data
        await loadPredictions(data.Gauge || [], totalVotingPower);
        
    } catch (error) {
        console.error('Error loading current voting:', error);
        showError('Failed to load current voting data');
    }
}

async function loadPoolsWithVotes(gauges, totalVotingPower) {
    const poolsList = document.getElementById('poolsList');
    if (!poolsList) return;
    
    poolsList.innerHTML = '<p class="loading">Loading pools...</p>';
    
    try {
        const poolsData = await Promise.all(
            gauges.map(async (gauge) => {
                const voteData = await executeQuery(CurrentVotingQueries.getGaugeVotes(gauge.id));
                return {
                    gauge,
                    votes: voteData
                };
            })
        );
        
        // Sort pools
        const sortBy = document.getElementById('poolSort')?.value || 'weight';
        poolsData.sort((a, b) => {
            switch(sortBy) {
                case 'votes':
                    return (b.votes.currentVotes?.aggregate?.count || 0) - 
                           (a.votes.currentVotes?.aggregate?.count || 0);
                case 'weight':
                    return Number(b.gauge.totalWeight || '0') - Number(a.gauge.totalWeight || '0');
                case 'voters':
                    return (b.votes.uniqueVoters?.length || 0) - (a.votes.uniqueVoters?.length || 0);
                default:
                    return 0;
            }
        });
        
        // Filter by search
        const searchTerm = document.getElementById('poolSearch')?.value.toLowerCase() || '';
        const filteredPools = poolsData.filter(p => {
            if (!searchTerm) return true;
            const address = p.gauge.address?.toLowerCase() || '';
            const poolId = p.gauge.pool_id?.toLowerCase() || '';
            return address.includes(searchTerm) || poolId.includes(searchTerm);
        });
        
        renderPoolsList(filteredPools, totalVotingPower);
        
    } catch (error) {
        console.error('Error loading pools:', error);
        poolsList.innerHTML = '<p class="loading">Failed to load pools</p>';
    }
}

function renderPoolsList(poolsData, totalVotingPower) {
    const poolsList = document.getElementById('poolsList');
    if (!poolsList) return;
    
    if (poolsData.length === 0) {
        poolsList.innerHTML = '<p class="loading">No pools found</p>';
        return;
    }
    
    poolsList.innerHTML = poolsData.map(({ gauge, votes }) => {
        const currentVotes = votes.currentVotes?.aggregate || {};
        const positiveVotes = votes.positiveVotes?.aggregate || {};
        const negativeVotes = votes.negativeVotes?.aggregate || {};
        const lastEpochVotes = votes.lastEpochVotes?.aggregate || {};
        
        const totalWeight = BigInt(gauge.totalWeight || '0');
        const positiveWeight = BigInt(positiveVotes.sum?.weight || '0');
        const negativeWeight = BigInt(negativeVotes.sum?.weight || '0');
        const voteShare = calculateVotePowerPercentage(
            gauge.totalWeight || '0',
            totalVotingPower
        );
        
        // Calculate vAPR (simplified - would need actual fee/incentive data)
        const estimatedVAPR = '0.00'; // Placeholder
        
        return `
            <div class="pool-card">
                <div class="pool-header">
                    <div class="pool-info">
                        <div class="pool-name">
                            ${formatAddress(gauge.address)}
                            ${gauge.pool_id ? `(${formatAddress(gauge.pool_id)})` : ''}
                        </div>
                        <div class="pool-meta">
                            <span>TVL: -</span>
                            <span>Type: -</span>
                        </div>
                    </div>
                    <div class="pool-stats">
                        <div class="pool-stat">
                            <div class="pool-stat-label">Total Votes</div>
                            <div class="pool-stat-value">${currentVotes.count || 0}</div>
                        </div>
                        <div class="pool-stat">
                            <div class="pool-stat-label">Vote Weight</div>
                            <div class="pool-stat-value">${formatAERO(gauge.totalWeight || '0')}</div>
                        </div>
                        <div class="pool-stat">
                            <div class="pool-stat-label">Vote Share</div>
                            <div class="pool-stat-value">${voteShare}%</div>
                        </div>
                        <div class="pool-stat">
                            <div class="pool-stat-label">Unique Voters</div>
                            <div class="pool-stat-value">${votes.uniqueVoters?.length || 0}</div>
                        </div>
                    </div>
                </div>
                
                <div class="vote-breakdown">
                    <div class="vote-bar">
                        <div class="vote-bar-label">
                            <span>For</span>
                            <span>${formatAERO(positiveWeight.toString())} (${positiveVotes.count || 0} votes)</span>
                        </div>
                        <div class="vote-bar-fill for" style="width: ${totalWeight > 0 ? (Number(positiveWeight) / Number(totalWeight) * 100) : 0}%">
                            ${totalWeight > 0 ? ((Number(positiveWeight) / Number(totalWeight) * 100).toFixed(1)) : 0}%
                        </div>
                    </div>
                    <div class="vote-bar">
                        <div class="vote-bar-label">
                            <span>Against</span>
                            <span>${formatAERO(negativeWeight.toString())} (${negativeVotes.count || 0} votes)</span>
                        </div>
                        <div class="vote-bar-fill against" style="width: ${totalWeight > 0 ? (Number(negativeWeight) / Number(totalWeight) * 100) : 0}%">
                            ${totalWeight > 0 ? ((Number(negativeWeight) / Number(totalWeight) * 100).toFixed(1)) : 0}%
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

async function loadPredictions(gauges, totalVotingPower) {
    // Load current vs last epoch comparison
    await loadCurrentVsLastEpoch(gauges);
    
    // Load non-voter analysis
    await loadNonVoterAnalysis();
    
    // Load VAPR projections
    await loadVAPRProjections(gauges, totalVotingPower);
}

async function loadCurrentVsLastEpoch(gauges) {
    const content = document.getElementById('currentVsLastContent');
    if (!content) return;
    
    content.innerHTML = '<p class="loading">Loading comparison data...</p>';
    
    try {
        const comparisonData = await Promise.all(
            gauges.slice(0, 20).map(async (gauge) => {
                const voteData = await executeQuery(CurrentVotingQueries.getGaugeVotes(gauge.id));
                return {
                    gauge,
                    current: voteData.currentVotes?.aggregate || {},
                    last: voteData.lastEpochVotes?.aggregate || {}
                };
            })
        );
        
        content.innerHTML = `
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Pool</th>
                        <th>Current Epoch Votes</th>
                        <th>Current Weight</th>
                        <th>Last Epoch Votes</th>
                        <th>Last Weight</th>
                        <th>Change</th>
                    </tr>
                </thead>
                <tbody>
                    ${comparisonData.map(({ gauge, current, last }) => {
                        const currentWeight = BigInt(current.sum?.weight || '0');
                        const lastWeight = BigInt(last.sum?.weight || '0');
                        const weightChange = Number(currentWeight) - Number(lastWeight);
                        const percentChange = Number(lastWeight) > 0 ? 
                            ((weightChange / Number(lastWeight)) * 100).toFixed(2) : '0';
                        const changeClass = weightChange > 0 ? 'positive' : weightChange < 0 ? 'negative' : 'neutral';
                        const changeSymbol = weightChange > 0 ? '↑' : weightChange < 0 ? '↓' : '→';
                        
                        return `
                            <tr>
                                <td>${formatAddress(gauge.address)}</td>
                                <td>${current.count || 0}</td>
                                <td>${formatAERO(currentWeight.toString())}</td>
                                <td>${last.count || 0}</td>
                                <td>${formatAERO(lastWeight.toString())}</td>
                                <td>
                                    <span class="change-indicator ${changeClass}">
                                        ${changeSymbol} ${Math.abs(percentChange)}%
                                    </span>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
    } catch (error) {
        console.error('Error loading comparison:', error);
        content.innerHTML = '<p class="loading">Failed to load comparison data</p>';
    }
}

async function loadNonVoterAnalysis() {
    const content = document.getElementById('nonVotersContent');
    if (!content) return;
    
    content.innerHTML = '<p class="loading">Analyzing non-voters...</p>';
    
    try {
        // Get all voters
        const allVotersData = await executeQuery(CurrentVotingQueries.getAllVoters);
        const allVoters = allVotersData.VoteAggregate || [];
        
        // Get current epoch voters
        const currentEpochData = await executeQuery(CurrentVotingQueries.getCurrentEpochVoters());
        const currentEpochVoters = new Set(
            (currentEpochData.VoteAggregate || []).map(v => v.user_id)
        );
        
        // Find non-voters (voters who haven't voted this epoch)
        const nonVoters = allVoters.filter(v => !currentEpochVoters.has(v.user_id));
        
        // Group non-voters by their last vote
        const nonVotersByLastVote = {};
        nonVoters.forEach(voter => {
            const gaugeId = voter.gauge_id;
            if (!nonVotersByLastVote[gaugeId]) {
                nonVotersByLastVote[gaugeId] = {
                    gauge_id: gaugeId,
                    voters: [],
                    totalWeight: BigInt(0)
                };
            }
            nonVotersByLastVote[gaugeId].voters.push(voter);
            nonVotersByLastVote[gaugeId].totalWeight = 
                nonVotersByLastVote[gaugeId].totalWeight + BigInt(voter.totalWeight || '0');
        });
        
        const sortedNonVoters = Object.values(nonVotersByLastVote)
            .sort((a, b) => Number(b.totalWeight) - Number(a.totalWeight))
            .slice(0, 20);
        
        content.innerHTML = `
            <div class="info-banner">
                <p>📊 <strong>Analysis:</strong> Found ${nonVoters.length} voters who haven't voted this epoch. Below shows where they voted last time.</p>
            </div>
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Last Voted Pool</th>
                        <th>Non-Voters Count</th>
                        <th>Total Vote Weight</th>
                        <th>Predicted Likelihood</th>
                    </tr>
                </thead>
                <tbody>
                    ${sortedNonVoters.map(item => {
                        const likelihood = 'High'; // Simplified - would need more analysis
                        return `
                            <tr>
                                <td>${formatAddress(item.gauge_id)}</td>
                                <td>${item.voters.length}</td>
                                <td>${formatAERO(item.totalWeight.toString())}</td>
                                <td>
                                    <span class="badge badge-info">${likelihood}</span>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
    } catch (error) {
        console.error('Error loading non-voter analysis:', error);
        content.innerHTML = '<p class="loading">Failed to load non-voter analysis</p>';
    }
}

async function loadVAPRProjections(gauges, totalVotingPower) {
    const content = document.getElementById('projectionsContent');
    if (!content) return;
    
    content.innerHTML = '<p class="loading">Calculating projections...</p>';
    
    try {
        // Get non-voters total weight
        const allVotersData = await executeQuery(CurrentVotingQueries.getAllVoters);
        const currentEpochData = await executeQuery(CurrentVotingQueries.getCurrentEpochVoters());
        const currentEpochVoters = new Set(
            (currentEpochData.VoteAggregate || []).map(v => v.user_id)
        );
        
        const nonVotersWeight = (allVotersData.VoteAggregate || [])
            .filter(v => !currentEpochVoters.has(v.user_id))
            .reduce((sum, v) => sum + BigInt(v.totalWeight || '0'), BigInt(0));
        
        content.innerHTML = `
            <div class="info-banner">
                <p>💡 <strong>Projections:</strong> Estimated VAPR if all non-voters (${formatAERO(nonVotersWeight.toString())} veAERO) shift their votes to each pool. Actual VAPR depends on fees, incentives, and total emissions.</p>
            </div>
            <div class="projection-metrics">
                <div class="projection-metric">
                    <div class="projection-metric-label">Non-Voters Weight</div>
                    <div class="projection-metric-value">${formatAERO(nonVotersWeight.toString())}</div>
                </div>
                <div class="projection-metric">
                    <div class="projection-metric-label">Current Total Weight</div>
                    <div class="projection-metric-value">${formatAERO(totalVotingPower)}</div>
                </div>
            </div>
            ${gauges.slice(0, 10).map(gauge => {
                const currentWeight = BigInt(gauge.totalWeight || '0');
                const projectedWeight = currentWeight + nonVotersWeight;
                const projectedShare = calculateVotePowerPercentage(
                    projectedWeight.toString(),
                    (BigInt(totalVotingPower) + nonVotersWeight).toString()
                );
                const currentShare = calculateVotePowerPercentage(
                    gauge.totalWeight || '0',
                    totalVotingPower
                );
                
                return `
                    <div class="projection-card">
                        <h4>${formatAddress(gauge.address)}</h4>
                        <div class="projection-metrics">
                            <div class="projection-metric">
                                <div class="projection-metric-label">Current Share</div>
                                <div class="projection-metric-value">${currentShare}%</div>
                            </div>
                            <div class="projection-metric">
                                <div class="projection-metric-label">Projected Share</div>
                                <div class="projection-metric-value">${projectedShare}%</div>
                            </div>
                            <div class="projection-metric">
                                <div class="projection-metric-label">Change</div>
                                <div class="projection-metric-value">
                                    <span class="change-indicator positive">
                                        +${(Number(projectedShare) - Number(currentShare)).toFixed(2)}%
                                    </span>
                                </div>
                            </div>
                            <div class="projection-metric">
                                <div class="projection-metric-label">Projected vAPR</div>
                                <div class="projection-metric-value">-</div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        `;
    } catch (error) {
        console.error('Error loading projections:', error);
        content.innerHTML = '<p class="loading">Failed to load projections</p>';
    }
}

function initializeCurrentVotingTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    // Initialize pool search and sort
    const poolSearch = document.getElementById('poolSearch');
    const poolSort = document.getElementById('poolSort');
    
    if (poolSearch) {
        poolSearch.addEventListener('input', () => {
            // Reload pools with filter
            const section = document.getElementById('current-voting');
            if (section && section.classList.contains('active')) {
                loadCurrentVoting();
            }
        });
    }
    
    if (poolSort) {
        poolSort.addEventListener('change', () => {
            // Reload pools with new sort
            const section = document.getElementById('current-voting');
            if (section && section.classList.contains('active')) {
                loadCurrentVoting();
            }
        });
    }
}

async function updateSyncStatus() {
    try {
        const query = `
            query GetSyncStatus {
                Vote(
                    limit: 1
                    order_by: {blockNumber: desc}
                ) {
                    blockNumber
                    timestamp
                }
            }
        `;
        const data = await executeQuery(query);
        const blockNumber = data.Vote?.[0]?.blockNumber || '0';
        const syncElement = document.getElementById('syncBlockNumber');
        if (syncElement) {
            syncElement.textContent = `Block: ${formatNumber(blockNumber, 0)}`;
        }
    } catch (error) {
        console.error('Error updating sync status:', error);
    }
}

// Make functions globally available
window.showUserProfile = showUserProfile;
window.showGaugeProfile = showGaugeProfile;

