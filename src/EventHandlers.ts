/*
 * Event handlers for Aerodrome voting indexer
 * Maps contract events to our custom schema entities
 */
import {
  Voter,
} from "generated";
import { User, Gauge, Pool, Vote, Bribe, VoteAggregate } from "generated";

// Helper function to get or create User
async function getOrCreateUser(address: string, timestamp: bigint, context: any): Promise<User> {
  let user = await context.User.get(address);
  if (!user) {
    user = {
      id: address,
      address: address,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    await context.User.set(user);
  } else {
    const updatedUser: User = {
      ...user,
      updatedAt: timestamp,
    };
    await context.User.set(updatedUser);
  }
  return user || await context.User.get(address);
}

// Helper function to get or create Gauge
async function getOrCreateGauge(address: string, timestamp: bigint, context: any): Promise<Gauge> {
  let gauge = await context.Gauge.get(address);
  if (!gauge) {
    gauge = {
      id: address,
      address: address,
      totalWeight: BigInt(0),
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    await context.Gauge.set(gauge);
  } else {
    const updatedGauge: Gauge = {
      ...gauge,
      updatedAt: timestamp,
    };
    await context.Gauge.set(updatedGauge);
  }
  return gauge || await context.Gauge.get(address);
}

// Helper function to get or create Pool
async function getOrCreatePool(address: string, timestamp: bigint, context: any): Promise<Pool> {
  let pool = await context.Pool.get(address);
  if (!pool) {
    pool = {
      id: address,
      address: address,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    await context.Pool.set(pool);
  } else {
    const updatedPool: Pool = {
      ...pool,
      updatedAt: timestamp,
    };
    await context.Pool.set(updatedPool);
  }
  return pool || await context.Pool.get(address);
}

// Helper function to update VoteAggregate
async function updateVoteAggregate(
  userAddress: string,
  gaugeAddress: string,
  weight: bigint,
  timestamp: bigint,
  context: any
): Promise<void> {
  const aggregateId = `${userAddress}-${gaugeAddress}`;
  let aggregate = await context.VoteAggregate.get(aggregateId);
  
  if (!aggregate) {
    aggregate = {
      id: aggregateId,
      user_id: userAddress,
      gauge_id: gaugeAddress,
      totalWeight: BigInt(0),
      voteCount: BigInt(0),
      latestVoteAt: timestamp,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  } else {
    aggregate = {
      ...aggregate,
      updatedAt: timestamp,
      latestVoteAt: timestamp > aggregate.latestVoteAt ? timestamp : aggregate.latestVoteAt,
      totalWeight: aggregate.totalWeight + weight,
      voteCount: aggregate.voteCount + BigInt(1),
    };
  }
  
  await context.VoteAggregate.set(aggregate);
}

// Helper to get transaction hash
function getTxHash(event: any): string {
  // Transaction hash should be available after adding field_selection in config
  if (event.transaction && (event.transaction as any).hash) {
    return (event.transaction as any).hash;
  }
  // Fallback: use block hash + log index if transaction hash not available
  return `${event.block.hash}-${event.logIndex}`;
}

// Handle Voted event
Voter.Voted.handler(async ({ event, context }) => {
  const timestamp = BigInt(event.block.timestamp);
  const blockNumber = BigInt(event.block.number);
  const txHash = getTxHash(event);
  const logIndex = BigInt(event.logIndex);
  const voteId = `${txHash}-${logIndex}`;

  // Get or create user and gauge
  const user = await getOrCreateUser(event.params.voter, timestamp, context);
  const gauge = await getOrCreateGauge(event.params.pool, timestamp, context); // pool is the gauge address in Aerodrome

  // Create vote entity
  const vote: Vote = {
    id: voteId,
    user_id: user.id,
    gauge_id: gauge.id,
    weight: event.params.weight,
    direction: event.params.weight > BigInt(0) ? 1 : -1,
    timestamp: timestamp,
    txHash: txHash,
    blockNumber: blockNumber,
    logIndex: logIndex,
    createdAt: timestamp,
  };
  await context.Vote.set(vote);

  // Update gauge total weight using spread operator
  const updatedGauge: Gauge = {
    ...gauge,
    totalWeight: gauge.totalWeight + event.params.weight,
    updatedAt: timestamp,
  };
  await context.Gauge.set(updatedGauge);

  // Update vote aggregate
  await updateVoteAggregate(event.params.voter, event.params.pool, event.params.weight, timestamp, context);
});

// Handle Abstained event
Voter.Abstained.handler(async ({ event, context }) => {
  const timestamp = BigInt(event.block.timestamp);
  const blockNumber = BigInt(event.block.number);
  const txHash = getTxHash(event);
  const logIndex = BigInt(event.logIndex);
  const voteId = `${txHash}-${logIndex}`;

  const user = await getOrCreateUser(event.params.voter, timestamp, context);
  const gauge = await getOrCreateGauge(event.params.pool, timestamp, context);

  // Abstain is treated as a vote with negative weight
  const vote: Vote = {
    id: voteId,
    user_id: user.id,
    gauge_id: gauge.id,
    weight: -event.params.weight, // Negative weight for abstain
    direction: -1,
    timestamp: timestamp,
    txHash: txHash,
    blockNumber: blockNumber,
    logIndex: logIndex,
    createdAt: timestamp,
  };
  await context.Vote.set(vote);

  // Update gauge total weight (subtract) using spread operator
  const updatedGauge: Gauge = {
    ...gauge,
    totalWeight: gauge.totalWeight - event.params.weight,
    updatedAt: timestamp,
  };
  await context.Gauge.set(updatedGauge);

  // Update vote aggregate
  await updateVoteAggregate(event.params.voter, event.params.pool, -event.params.weight, timestamp, context);
});

// Handle GaugeCreated event
Voter.GaugeCreated.handler(async ({ event, context }) => {
  const timestamp = BigInt(event.block.timestamp);

  // Create gauge
  const gauge = await getOrCreateGauge(event.params.gauge, timestamp, context);
  
  // Create or update pool
  const pool = await getOrCreatePool(event.params.pool, timestamp, context);
  
  // Link gauge to pool using spread operator
  const updatedGauge: Gauge = {
    ...gauge,
    pool_id: pool.id,
    updatedAt: timestamp,
  };
  await context.Gauge.set(updatedGauge);
});

// Handle GaugeKilled event
Voter.GaugeKilled.handler(async ({ event, context }) => {
  const timestamp = BigInt(event.block.timestamp);
  const gauge = await getOrCreateGauge(event.params.gauge, timestamp, context);
  // You might want to add a status field to track killed gauges
  const updatedGauge: Gauge = {
    ...gauge,
    updatedAt: timestamp,
  };
  await context.Gauge.set(updatedGauge);
});

// Handle GaugeRevived event
Voter.GaugeRevived.handler(async ({ event, context }) => {
  const timestamp = BigInt(event.block.timestamp);
  const gauge = await getOrCreateGauge(event.params.gauge, timestamp, context);
  // You might want to add a status field to track revived gauges
  const updatedGauge: Gauge = {
    ...gauge,
    updatedAt: timestamp,
  };
  await context.Gauge.set(updatedGauge);
});

// Handle NotifyReward event (for bribe tracking)
Voter.NotifyReward.handler(async ({ event, context }) => {
  const timestamp = BigInt(event.block.timestamp);
  const blockNumber = BigInt(event.block.number);
  const txHash = getTxHash(event);
  const logIndex = BigInt(event.logIndex);
  const bribeId = `${txHash}-${logIndex}`;

  const gauge = await getOrCreateGauge(event.params.reward, timestamp, context); // reward address might be the gauge

  const bribe: Bribe = {
    id: bribeId,
    gauge_id: gauge.id,
    token: event.params.reward, // Adjust based on actual event structure
    amount: event.params.amount,
    depositor: event.params.sender,
    claimer: undefined,
    action: "deposit",
    timestamp: timestamp,
    txHash: txHash,
    blockNumber: blockNumber,
    logIndex: logIndex,
    createdAt: timestamp,
  };
  await context.Bribe.set(bribe);
});

// Handle DistributeReward event
Voter.DistributeReward.handler(async ({ event, context }) => {
  const timestamp = BigInt(event.block.timestamp);
  const blockNumber = BigInt(event.block.number);
  const txHash = getTxHash(event);
  const logIndex = BigInt(event.logIndex);
  const bribeId = `${txHash}-${logIndex}`;

  const gauge = await getOrCreateGauge(event.params.gauge, timestamp, context);

  const bribe: Bribe = {
    id: bribeId,
    gauge_id: gauge.id,
    token: event.params.gauge, // Adjust based on actual event structure
    amount: event.params.amount,
    depositor: undefined,
    claimer: event.params.sender,
    action: "claim",
    timestamp: timestamp,
    txHash: txHash,
    blockNumber: blockNumber,
    logIndex: logIndex,
    createdAt: timestamp,
  };
  await context.Bribe.set(bribe);
});
