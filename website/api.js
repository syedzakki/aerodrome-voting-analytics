// API Configuration
const API_CONFIG = {
    endpoint: 'http://localhost:8080/v1/graphql',
    adminSecret: 'testing'
};

// Helper function to format addresses
function formatAddress(address) {
    if (!address) return '-';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Helper function to format large numbers (with decimal adjustment)
function formatNumber(num, decimals = 18) {
    if (!num || num === '-') return '-';
    const n = typeof num === 'string' ? BigInt(num) : BigInt(num);
    
    // Convert from wei/smallest unit to human-readable format
    const divisor = BigInt(10 ** decimals);
    const wholePart = n / divisor;
    const fractionalPart = n % divisor;
    
    // Convert to decimal number
    const decimalValue = Number(wholePart) + Number(fractionalPart) / Number(divisor);
    
    // Format with appropriate precision
    if (decimalValue === 0) return '0';
    if (decimalValue < 0.0001) return '< 0.0001';
    if (decimalValue < 1) return decimalValue.toFixed(4);
    if (decimalValue < 1000) return decimalValue.toFixed(2);
    if (decimalValue < 1000000) return (decimalValue / 1000).toFixed(2) + 'K';
    if (decimalValue < 1000000000) return (decimalValue / 1000000).toFixed(2) + 'M';
    return (decimalValue / 1000000000).toFixed(2) + 'B';
}

// Helper function to format AERO/veAERO amounts (18 decimals)
function formatAERO(num) {
    return formatNumber(num, 18);
}

// Helper function to format vote weight (18 decimals)
function formatVoteWeight(num) {
    return formatNumber(num, 18);
}

// Helper function to format timestamp
function formatTimestamp(timestamp) {
    if (!timestamp) return '-';
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleString();
}

// Helper function to get epoch number from timestamp (Aerodrome epochs are weekly)
function getEpochNumber(timestamp) {
    if (!timestamp) return null;
    // Aerodrome epochs start from a specific date - adjust this to the actual start date
    // For now, using a placeholder - you may need to adjust based on actual Aerodrome epoch start
    const epochStart = 1690848000; // Placeholder - adjust to actual Aerodrome epoch 0 start
    const epochDuration = 7 * 24 * 60 * 60; // 7 days in seconds
    const epochNumber = Math.floor((Number(timestamp) - epochStart) / epochDuration);
    return epochNumber;
}

// Helper function to format epoch info
function formatEpoch(timestamp) {
    const epoch = getEpochNumber(timestamp);
    if (epoch === null) return '-';
    return `Epoch ${epoch}`;
}

// Helper function to calculate vote power percentage
function calculateVotePowerPercentage(userWeight, totalWeight) {
    if (!userWeight || !totalWeight || totalWeight === '0' || totalWeight === 0) return '0.00';
    const user = typeof userWeight === 'string' ? BigInt(userWeight) : BigInt(userWeight);
    const total = typeof totalWeight === 'string' ? BigInt(totalWeight) : BigInt(totalWeight);
    if (total === BigInt(0)) return '0.00';
    const percentage = (Number(user) / Number(total)) * 100;
    return percentage.toFixed(2);
}

// GraphQL query executor
async function executeQuery(query, variables = {}) {
    try {
        const response = await fetch(API_CONFIG.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-hasura-admin-secret': API_CONFIG.adminSecret
            },
            body: JSON.stringify({
                query,
                variables
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        
        if (result.errors) {
            console.error('GraphQL errors:', result.errors);
            throw new Error(result.errors[0].message);
        }

        return result.data;
    } catch (error) {
        console.error('Query execution error:', error);
        throw error;
    }
}

// Dashboard Queries
const DashboardQueries = {
    getOverview: `
        query GetDashboardOverview {
            totalUsers: User_aggregate {
                aggregate {
                    count
                }
            }
            totalGauges: Gauge_aggregate {
                aggregate {
                    count
                    sum {
                        totalWeight
                    }
                }
            }
            totalVotes: Vote_aggregate {
                aggregate {
                    count
                    sum {
                        weight
                    }
                }
            }
            totalBribes: Bribe_aggregate {
                aggregate {
                    count
                    sum {
                        amount
                    }
                }
            }
            recentVotes: Vote(
                order_by: {timestamp: desc}
                limit: 10
            ) {
                id
                user_id
                gauge_id
                weight
                timestamp
                txHash
                blockNumber
            }
            topGauges: Gauge(
                order_by: {totalWeight: desc}
                limit: 10
            ) {
                id
                address
                totalWeight
            }
        }
    `,

    getTopGauges: `
        query GetTopGauges {
            Gauge(
                order_by: {totalWeight: desc}
                limit: 10
            ) {
                id
                address
                totalWeight
            }
        }
    `
};

// User Queries
const UserQueries = {
    getTopVoters: (limit = 20) => `
        query GetTopVoters {
            VoteAggregate(
                order_by: {voteCount: desc}
                limit: ${limit}
            ) {
                user_id
                gauge_id
                voteCount
                totalWeight
                latestVoteAt
            }
        }
    `,

    getTopVotersByWeight: (limit = 20) => `
        query GetTopVotersByWeight {
            VoteAggregate(
                order_by: {totalWeight: desc}
                limit: ${limit}
            ) {
                user_id
                gauge_id
                totalWeight
                voteCount
                latestVoteAt
            }
        }
    `,

    getUserProfile: (userId) => `
        query GetUserProfile {
            user: User(where: {id: {_eq: "${userId}"}}) {
                id
                address
                createdAt
                updatedAt
            }
            totalVotes: Vote_aggregate(where: {user_id: {_eq: "${userId}"}}) {
                aggregate {
                    count
                    sum {
                        weight
                    }
                    avg {
                        weight
                    }
                    max {
                        timestamp
                        blockNumber
                        weight
                    }
                    min {
                        timestamp
                        blockNumber
                    }
                }
            }
            positiveVotes: Vote_aggregate(
                where: {user_id: {_eq: "${userId}"}, direction: {_eq: 1}}
            ) {
                aggregate {
                    count
                    sum {
                        weight
                    }
                }
            }
            negativeVotes: Vote_aggregate(
                where: {user_id: {_eq: "${userId}"}, direction: {_eq: -1}}
            ) {
                aggregate {
                    count
                    sum {
                        weight
                    }
                }
            }
            gaugeBreakdown: VoteAggregate(
                where: {user_id: {_eq: "${userId}"}}
                order_by: {voteCount: desc}
            ) {
                gauge_id
                voteCount
                totalWeight
                latestVoteAt
            }
            recentActivity: Vote(
                where: {user_id: {_eq: "${userId}"}}
                order_by: {timestamp: desc}
                limit: 20
            ) {
                id
                gauge_id
                weight
                direction
                timestamp
                txHash
                blockNumber
            }
        }
    `,

    searchUsers: (pattern) => `
        query SearchUsers {
            User(
                where: {address: {_ilike: "%${pattern}%"}}
                limit: 20
            ) {
                id
                address
                createdAt
            }
        }
    `
};

// Gauge Queries
const GaugeQueries = {
    getTopGauges: (limit = 20) => `
        query GetTopGauges {
            Gauge(
                order_by: {totalWeight: desc}
                limit: ${limit}
            ) {
                id
                address
                totalWeight
                pool_id
                createdAt
                updatedAt
            }
        }
    `,

    getGaugeProfile: (gaugeId) => `
        query GetGaugeProfile {
            gauge: Gauge(where: {id: {_eq: "${gaugeId}"}}) {
                id
                address
                totalWeight
                pool_id
                createdAt
                updatedAt
            }
            voteStats: Vote_aggregate(where: {gauge_id: {_eq: "${gaugeId}"}}) {
                aggregate {
                    count
                    sum {
                        weight
                    }
                    avg {
                        weight
                    }
                    max {
                        timestamp
                        blockNumber
                    }
                    min {
                        timestamp
                        blockNumber
                    }
                }
            }
            uniqueVoters: VoteAggregate(
                where: {gauge_id: {_eq: "${gaugeId}"}}
                order_by: {totalWeight: desc}
            ) {
                user_id
                voteCount
                totalWeight
                latestVoteAt
            }
            recentVotes: Vote(
                where: {gauge_id: {_eq: "${gaugeId}"}}
                order_by: {timestamp: desc}
                limit: 20
            ) {
                id
                user_id
                weight
                direction
                timestamp
                txHash
                blockNumber
            }
            bribes: Bribe(
                where: {gauge_id: {_eq: "${gaugeId}"}}
                order_by: {timestamp: desc}
                limit: 20
            ) {
                id
                token
                amount
                action
                depositor
                claimer
                timestamp
                txHash
            }
        }
    `,

    searchGauges: (pattern) => `
        query SearchGauges {
            Gauge(
                where: {address: {_ilike: "%${pattern}%"}}
                limit: 20
            ) {
                id
                address
                totalWeight
                pool_id
            }
        }
    `
};

// Transaction Queries
const TransactionQueries = {
    getTransactionDetails: (txHash) => `
        query GetTransactionDetails {
            votes: Vote(
                where: {txHash: {_eq: "${txHash}"}}
                order_by: {logIndex: asc}
            ) {
                id
                user_id
                gauge_id
                weight
                direction
                timestamp
                blockNumber
                logIndex
            }
            bribes: Bribe(
                where: {txHash: {_eq: "${txHash}"}}
                order_by: {logIndex: asc}
            ) {
                id
                gauge_id
                token
                amount
                action
                timestamp
                blockNumber
                logIndex
            }
            attachments: GaugeAttachment(
                where: {txHash: {_eq: "${txHash}"}}
                order_by: {logIndex: asc}
            ) {
                id
                user_id
                gauge_id
                action
                timestamp
                blockNumber
                logIndex
            }
        }
    `
};

// Bribe Queries
const BribeQueries = {
    getBribeStats: `
        query GetBribeStats {
            deposits: Bribe_aggregate(
                where: {action: {_eq: "deposit"}}
            ) {
                aggregate {
                    count
                    sum {
                        amount
                    }
                }
            }
            claims: Bribe_aggregate(
                where: {action: {_eq: "claim"}}
            ) {
                aggregate {
                    count
                    sum {
                        amount
                    }
                }
            }
            recentBribes: Bribe(
                order_by: {timestamp: desc}
                limit: 50
            ) {
                id
                gauge_id
                token
                amount
                action
                depositor
                claimer
                timestamp
                txHash
            }
        }
    `,

    getBribesOverTime: (startTime, endTime) => `
        query GetBribesOverTime {
            Bribe(
                where: {
                    timestamp: {_gte: "${startTime}", _lte: "${endTime}"}
                }
                order_by: {timestamp: asc}
            ) {
                id
                gauge_id
                token
                amount
                action
                depositor
                claimer
                timestamp
                txHash
            }
        }
    `,

    getUserBribes: (userId) => `
        query GetUserBribes {
            Bribe(
                where: {
                    _or: [
                        {depositor: {_eq: "${userId}"}},
                        {claimer: {_eq: "${userId}"}}
                    ]
                }
                order_by: {timestamp: asc}
            ) {
                id
                gauge_id
                token
                amount
                action
                depositor
                claimer
                timestamp
                txHash
            }
        }
    `
};

// Current Voting Queries
const CurrentVotingQueries = {
    getCurrentVotingData: () => {
        const now = Math.floor(Date.now() / 1000);
        const sevenDaysAgo = now - (7 * 24 * 60 * 60);
        return `
            query GetCurrentVotingData {
                # Get latest block number
                Vote(
                    limit: 1
                    order_by: {blockNumber: desc}
                ) {
                    blockNumber
                    timestamp
                }
                
                # Get all gauges with current votes
                Gauge(
                    order_by: {totalWeight: desc}
                ) {
                    id
                    address
                    totalWeight
                    pool_id
                    createdAt
                    updatedAt
                }
                
                # Get total voting power (sum of all gauge weights)
                Gauge_aggregate {
                    aggregate {
                        sum {
                            totalWeight
                        }
                    }
                }
                
                # Get votes for current epoch (last 7 days)
                Vote_aggregate(
                    where: {
                        timestamp: {_gte: "${sevenDaysAgo}"}
                    }
                ) {
                    aggregate {
                        count
                        sum {
                            weight
                        }
                    }
                }
                
                # Get unique voters for current epoch
                VoteAggregate(
                    where: {
                        latestVoteAt: {_gte: "${sevenDaysAgo}"}
                    }
                ) {
                    user_id
                    gauge_id
                    totalWeight
                    voteCount
                }
            }
        `;
    },

    getGaugeVotes: (gaugeId) => {
        const now = Math.floor(Date.now() / 1000);
        const sevenDaysAgo = now - (7 * 24 * 60 * 60);
        const fourteenDaysAgo = now - (14 * 24 * 60 * 60);
        return `
            query GetGaugeVotes {
                # Current epoch votes (last 7 days)
                currentVotes: Vote_aggregate(
                    where: {
                        gauge_id: {_eq: "${gaugeId}"}
                        timestamp: {_gte: "${sevenDaysAgo}"}
                    }
                ) {
                    aggregate {
                        count
                        sum {
                            weight
                        }
                    }
                }
                
                # Positive votes
                positiveVotes: Vote_aggregate(
                    where: {
                        gauge_id: {_eq: "${gaugeId}"}
                        direction: {_eq: 1}
                        timestamp: {_gte: "${sevenDaysAgo}"}
                    }
                ) {
                    aggregate {
                        count
                        sum {
                            weight
                        }
                    }
                }
                
                # Negative votes (abstains)
                negativeVotes: Vote_aggregate(
                    where: {
                        gauge_id: {_eq: "${gaugeId}"}
                        direction: {_eq: -1}
                        timestamp: {_gte: "${sevenDaysAgo}"}
                    }
                ) {
                    aggregate {
                        count
                        sum {
                            weight
                        }
                    }
                }
                
                # Last epoch votes (7-14 days ago)
                lastEpochVotes: Vote_aggregate(
                    where: {
                        gauge_id: {_eq: "${gaugeId}"}
                        timestamp: {
                            _gte: "${fourteenDaysAgo}"
                            _lt: "${sevenDaysAgo}"
                        }
                    }
                ) {
                    aggregate {
                        count
                        sum {
                            weight
                        }
                    }
                }
                
                # Unique voters for this gauge
                uniqueVoters: VoteAggregate(
                    where: {gauge_id: {_eq: "${gaugeId}"}}
                    order_by: {totalWeight: desc}
                ) {
                    user_id
                    totalWeight
                    voteCount
                }
            }
        `;
    },

    getAllVoters: `
        query GetAllVoters {
            VoteAggregate(
                order_by: {totalWeight: desc}
            ) {
                user_id
                gauge_id
                totalWeight
                voteCount
                latestVoteAt
            }
        }
    `,

    getCurrentEpochVoters: () => {
        const now = Math.floor(Date.now() / 1000);
        const sevenDaysAgo = now - (7 * 24 * 60 * 60);
        return `
            query GetCurrentEpochVoters {
                VoteAggregate(
                    where: {
                        latestVoteAt: {_gte: "${sevenDaysAgo}"}
                    }
                ) {
                    user_id
                    gauge_id
                    totalWeight
                    latestVoteAt
                }
            }
        `;
    },

    getLastEpochVotes: (gaugeId) => {
        const now = Math.floor(Date.now() / 1000);
        const sevenDaysAgo = now - (7 * 24 * 60 * 60);
        const fourteenDaysAgo = now - (14 * 24 * 60 * 60);
        return `
            query GetLastEpochVotes {
                Vote(
                    where: {
                        gauge_id: {_eq: "${gaugeId}"}
                        timestamp: {
                            _gte: "${fourteenDaysAgo}"
                            _lt: "${sevenDaysAgo}"
                        }
                    }
                ) {
                    user_id
                    weight
                    direction
                    timestamp
                }
            }
        `;
    }
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        executeQuery,
        DashboardQueries,
        UserQueries,
        GaugeQueries,
        TransactionQueries,
        BribeQueries,
        CurrentVotingQueries,
        formatAddress,
        formatNumber,
        formatTimestamp
    };
}

