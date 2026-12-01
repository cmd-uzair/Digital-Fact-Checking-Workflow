// ================================================================
// Digital Fact-Checking Workflow - JavaScript examples (Unit IV)
// ================================================================
// This file only demonstrates language fundamentals.
// It does not interact with the web page.
//
// Sections:
//   1. Variables and constants
//   2. Operators
//   3. String methods
//   4. Objects
//   5. Arrays
//   6. Functions
//   7. Arrow functions (map and find)
//   8. Scope
//   9. Conditions (if / else)
//  10. Array methods (push and pop)
//  11. Extra calculations
// ================================================================


// ----------------------------------------------------------------
// 1. VARIABLES AND CONSTANTS
// ----------------------------------------------------------------
// const = a value that never gets reassigned
// let   = a value that can change later
// These hold the basic data types: strings, numbers, and booleans.

const projectName = "Digital Fact-Checking Workflow";   // string
const reviewerName = "Aisha Mehta";                     // string
const articleCount = 24;                                // number
const evidenceReviewComplete = true;                    // boolean

let claimsAwaitingReview = 18;                          // can be changed later


// ----------------------------------------------------------------
// 2. OPERATORS
// ----------------------------------------------------------------
// Arithmetic (/ *), comparison (>), and logical (&& !) operators
// are used here to create summary values.

const claimCount = 86;
const supportedCount = 52;

// Divide, multiply by 100 for a percentage, then round to a whole number
const verifiedPercent = Math.round((supportedCount / claimCount) * 100);

// Comparison: is the number of waiting claims greater than 0?
const hasPendingWork = claimsAwaitingReview > 0;

// Logical: true only if there IS pending work AND the evidence review is NOT complete
const needsAttention = hasPendingWork && !evidenceReviewComplete;


// ----------------------------------------------------------------
// 3. STRING METHODS
// ----------------------------------------------------------------
// Strings have built-in methods to clean, change, and search text.

const articleTitle = "  A closer look at the 2024 Atlantic season  ";

const cleanTitle = articleTitle.trim();                    // removes spaces at both ends
const upperProjectName = projectName.toUpperCase();        // converts to capital letters
const titleMentionsSeason = cleanTitle.includes("season"); // true if the text contains "season"


// ----------------------------------------------------------------
// 4. OBJECTS
// ----------------------------------------------------------------
// An object groups related data as key: value pairs.
// Here we have one article, one claim, and one piece of evidence.

const article = {
  title: cleanTitle,
  publisher: "Northline Journal",
  status: "In review"
};

const firstClaim = {
  id: "CLM-024",
  statement: "The Atlantic basin saw 18 named storms in 2024.",
  status: "Supported",
  reviewer: reviewerName
};

const firstEvidence = {
  title: "2024 Atlantic season summary",
  organization: "NOAA",
  type: "Supporting",
  year: 2024
};

// Objects can be updated after they are created.
article.status = "Ready for approval";                                  // change an existing value
firstClaim.comment = "The claim matches the cited season summary.";     // add a new property


// ----------------------------------------------------------------
// 5. ARRAYS
// ----------------------------------------------------------------
// An array is a list. These arrays hold several claim and evidence objects.

const claims = [
  firstClaim,
  {
    id: "CLM-025",
    statement: "The season had the highest landfall count on record.",
    status: "Partially supported",
    reviewer: reviewerName
  },
  {
    id: "CLM-026",
    statement: "Storm damage exceeded $200 billion.",
    status: "Unverified",
    reviewer: reviewerName
  },
  {
    id: "CLM-027",
    statement: "The published storm total conflicts with the official summary.",
    status: "Contradicted",
    reviewer: "Jonah Reed"
  },
  {
    id: "CLM-028",
    statement: "The source lacks details to assess this comparison.",
    status: "Insufficient evidence",
    reviewer: "Leah Chen"
  }
];

const evidenceRecords = [
  firstEvidence,
  {
    title: "North Atlantic weather summary",
    organization: "National Hurricane Center",
    type: "Contextual",
    year: 2025
  }
];


// ----------------------------------------------------------------
// 6. FUNCTIONS
// ----------------------------------------------------------------
// A function takes inputs (parameters) and returns a result.
// This one counts how many claims have a given status.

function countByStatus(claimList, statusName) {
  // filter() keeps only the claims whose status matches
  const matchingClaims = claimList.filter(function (claim) {
    return claim.status === statusName;
  });

  // The number of matching claims is the answer
  return matchingClaims.length;
}


// ----------------------------------------------------------------
// 7. ARROW FUNCTIONS (map and find)
// ----------------------------------------------------------------
// Arrow functions are a shorter way to write functions: (input) => output
// Note: filter() was already shown inside countByStatus above.

// map() builds a NEW array: here, a list of just the claim IDs
const claimIds = (claimList) => claimList.map((claim) => claim.id);

// find() returns the FIRST claim whose id matches
const findClaim = (claimList, claimId) => claimList.find((claim) => claim.id === claimId);

// Using the functions above
const sampleIds = claimIds(claims);                          // ["CLM-024", "CLM-025", ...]
const selectedClaim = findClaim(claims, "CLM-024");          // the first claim object
const supportedClaims = countByStatus(claims, "Supported");  // 1
const unverifiedClaims = countByStatus(claims, "Unverified"); // 1


// ----------------------------------------------------------------
// 8. SCOPE
// ----------------------------------------------------------------
// Variables declared inside a function are LOCAL: they exist only
// inside that function and cannot be used outside it.

function makeSummary(claimList) {
  const total = claimList.length;
  const supported = countByStatus(claimList, "Supported");

  // If there are no claims, avoid dividing by zero
  const percent = total === 0 ? 0 : Math.round((supported / total) * 100);

  // Return a new object containing the results
  return {
    totalClaims: total,
    supportedClaims: supported,
    supportedPercent: percent
  };
}

const reviewSummary = makeSummary(claims);


// ----------------------------------------------------------------
// 9. CONDITIONS (if / else if / else)
// ----------------------------------------------------------------
// Conditions choose a message based on the sample data.

let reviewMessage;

if (claimsAwaitingReview === 0) {
  reviewMessage = "No claims are waiting for review.";
} else if (claimsAwaitingReview < 10 || evidenceReviewComplete) {
  // || means "or": only one side needs to be true
  reviewMessage = "Claims are in progress; the evidence check is complete.";
} else {
  reviewMessage = "Prioritize the pending evidence review.";
}


// ----------------------------------------------------------------
// 10. ARRAY METHODS: push AND pop
// ----------------------------------------------------------------
// push() adds an item to the END of an array.
// pop()  removes the LAST item and gives it back.

const queueExample = ["CLM-024", "CLM-025"];

queueExample.push("CLM-026");                // queue is now: CLM-024, CLM-025, CLM-026
const lastQueueItem = queueExample.pop();    // removes "CLM-026" -> queue is back to 2 items


// ----------------------------------------------------------------
// 11. EXTRA CALCULATIONS AND STRING CHECKS
// ----------------------------------------------------------------

const evidenceCount = evidenceRecords.length;                                       // 2
const claimHasStormCount = selectedClaim.statement.includes("18 named storms");     // true
const combinedRecordCount = articleCount + claims.length;                           // 24 + 5 = 29
