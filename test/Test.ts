import assert from "assert";
import { 
  TestHelpers,
  Voter_Abstained
} from "generated";
const { MockDb, Voter } = TestHelpers;

describe("Voter contract Abstained event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for Voter contract Abstained event
  const event = Voter.Abstained.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("Voter_Abstained is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await Voter.Abstained.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualVoterAbstained = mockDbUpdated.entities.Voter_Abstained.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedVoterAbstained: Voter_Abstained = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      voter: event.params.voter,
      pool: event.params.pool,
      tokenId: event.params.tokenId,
      weight: event.params.weight,
      totalWeight: event.params.totalWeight,
      timestamp: event.params.timestamp,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualVoterAbstained, expectedVoterAbstained, "Actual VoterAbstained should be the same as the expectedVoterAbstained");
  });
});
