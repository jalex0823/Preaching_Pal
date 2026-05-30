export interface PlankResult {
  name: string;
  pass: boolean;
  note: string;
}

export interface TensionPoint {
  type: string;
  detected: boolean;
  resolution: string;
}

export interface MetaphorHit {
  name: string;
  triggered: boolean;
  recommendation: string;
}

export interface AuditReport {
  wordCount: number;
  startingPointPass: boolean;
  startingPointNote: string;
  planks: PlankResult[];
  inquiryOfSubmission: boolean;
  balanceScore: "Low" | "Medium" | "High";
  balanceNote: string;
  indispensabilityFlag: boolean;
  ventilationRatio: number;
  ventilationWarning: boolean;
  tensionPoints: TensionPoint[];
  metaphorHits: MetaphorHit[];
  climaxAuthenticity: "Power (Spirit)" | "Performance (Biceps)" | "Unclear";
  climaxNote: string;
  scriptureIntegrity: { citation: boolean; integration: boolean; note: string };
  correctives: string[];
  overallSummary: string;
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function containsAny(text: string, terms: string[]): boolean {
  const lower = text.toLowerCase();
  return terms.some((t) => lower.includes(t.toLowerCase()));
}

export function runAudit(sermonText: string): AuditReport {
  const wordCount = countWords(sermonText);
  const correctives: string[] = [];

  // ── 2.1 Starting Point Gatekeeper ─────────────────────────────────────────
  const newBirthTerms = [
    "born again", "new birth", "john 3", "born of the spirit",
    "born of water", "ye must be born", "nicodemus", "regenerat",
  ];
  const socialGospelTerms = [
    "social gospel", "institutional member", "join the church",
    "put your name on the roll", "name on the roll", "financially secure",
    "educated", "membership", "good standing",
  ];
  const hasNewBirth = containsAny(sermonText, newBirthTerms);
  const hasSocialGospel = containsAny(sermonText, socialGospelTerms);

  let startingPointPass = hasNewBirth;
  let startingPointNote = "";
  if (!hasNewBirth && hasSocialGospel) {
    startingPointPass = false;
    startingPointNote =
      "Sermon emphasizes institutional membership or social standing without the New Birth prerequisite. This is 'Sliding into the Congregation.'";
    correctives.push(
      "You might have a name on the roll, but you're just sliding into the congregation. Return to John 3—you must be born again to enter the Kingdom."
    );
  } else if (!hasNewBirth) {
    startingPointPass = false;
    startingPointNote =
      "No clear New Birth (John 3) language detected. The non-negotiable entry point is absent.";
    correctives.push(
      "You might have a name on the roll, but you're just sliding into the congregation. Return to John 3—you must be born again to enter the Kingdom."
    );
  } else {
    startingPointNote = "New Birth language detected. Starting point gatekeeper passed.";
  }

  // ── 2.2 Plank Integrity ───────────────────────────────────────────────────
  const liftingJesusTerms = [
    "lift jesus", "lifted up", "john 12", "exalt christ", "exalt jesus",
    "draw all men", "draw all people", "exaltation", "lifting jesus",
  ];
  const humanPersonalityTerms = [
    "jesse jackson", "martin luther king", "henry lions",
    "j. alfred smith", "j alfred smith",
  ];
  const loveCommandTerms = [
    "love one another", "john 13", "as i have loved", "commandment of love",
    "love command",
  ];

  const plankNewBirth: PlankResult = {
    name: "The New Birth (John 3)",
    pass: hasNewBirth,
    note: hasNewBirth
      ? "Fundamental spiritual transformation referenced."
      : "Absent. Membership on a roll does not equal entry into the Kingdom.",
  };

  const liftingJesus = containsAny(sermonText, liftingJesusTerms);
  const humanOverEmphasis = containsAny(sermonText, humanPersonalityTerms);
  const liftingNote = !liftingJesus
    ? "No exaltation of Christ detected. The sermon must lift Jesus (John 12:32) as the central figure."
    : humanOverEmphasis
    ? "Human personality references detected (Jesse Jackson, MLK, Henry Lions, J. Alfred Smith). Verify these do not eclipse the central figure of Jesus."
    : "Christ is exalted. No problematic personality over-emphasis detected.";

  const plankLiftingJesus: PlankResult = {
    name: "Lifting Jesus (John 12:32)",
    pass: liftingJesus,
    note: liftingNote,
  };

  const hasLoveCommand = containsAny(sermonText, loveCommandTerms);
  const plankLove: PlankResult = {
    name: "The Commandment of Love (John 13:34)",
    pass: hasLoveCommand,
    note: hasLoveCommand
      ? "Mandate to 'love one another' using Christ's pattern detected."
      : "Absent. The primary identifying mark of the believer is missing.",
  };

  const planks = [plankNewBirth, plankLiftingJesus, plankLove];

  // ── 2.3 Inquiry of Submission ─────────────────────────────────────────────
  const inquiryTerms = [
    "lord what wilt thou", "what wilt thou have me",
    "what would you have me", "acts 9:6", "acts 9",
    "inquiry of submission", "what wilt thou",
  ];
  const inquiryOfSubmission = containsAny(sermonText, inquiryTerms);
  if (!inquiryOfSubmission) {
    correctives.push(
      "The sermon does not drive the listener to the inquiry of Acts 9:6: 'Lord, what wilt thou have me to do?' A preoccupying agenda is indicated rather than spiritual intentionality."
    );
  }

  // ── 3.1 Tension Detection ─────────────────────────────────────────────────
  const tensionPoints: TensionPoint[] = [
    {
      type: "Denominational (Baptist vs. AME/CME/Pentecostal)",
      detected: containsAny(sermonText, [
        "baptist", "ame", "cme", "pentecostal", "denomination",
        "methodist", "episcopal",
      ]),
      resolution: "Return to 'The Church' / Universal Fellowship — the body of Christ transcends all denominational labels.",
    },
    {
      type: "Institutional (Pulpit vs. Deacons)",
      detected: containsAny(sermonText, [
        "deacon", "pulpit", "skirmish", "internal conflict", "board",
        "trustee", "politics in the church",
      ]),
      resolution: "Submit to Christ as the 'Main Root.' Internal skirmishing is resolved only through submission to divine authority.",
    },
    {
      type: "Familial (Parents vs. Children)",
      detected: containsAny(sermonText, [
        "parent", "children", "child", "family", "mother", "father",
        "son", "daughter", "generation",
      ]),
      resolution: "The inquiry of Acts 9:6 / Submission to Divine Will over human family patterns.",
    },
    {
      type: "Political (Capital vs. White House)",
      detected: containsAny(sermonText, [
        "capital", "white house", "congress", "senate", "president",
        "government", "political", "washington",
      ]),
      resolution: "Recognition of 'Heavenly Citizenship' — earthly authority is temporary; divine authority is eternal.",
    },
  ];

  // ── 3.2 Imbalance / Indispensability ─────────────────────────────────────
  const iMeCount = (sermonText.match(/\b(I|me|my|myself)\b/gi) ?? []).length;
  const iMeDensity = wordCount > 0 ? iMeCount / wordCount : 0;
  const indispensabilityFlag = iMeDensity > 0.04;

  const passedPlanks = planks.filter((p) => p.pass).length;

  let balanceScore: "Low" | "Medium" | "High" = "High";
  const balanceDeductions =
    (indispensabilityFlag ? 2 : 0) +
    (!startingPointPass ? 2 : 0) +
    (3 - passedPlanks) +
    (!inquiryOfSubmission ? 1 : 0);

  if (balanceDeductions >= 5) balanceScore = "Low";
  else if (balanceDeductions >= 2) balanceScore = "Medium";

  const balanceNote =
    balanceScore === "Low"
      ? "Significant imbalance detected. The sermon is leaning without scriptural equilibrium."
      : balanceScore === "Medium"
      ? "Some instability detected. The 'Internal Gyro' requires attention."
      : "Sermon maintains thematic stability. The believer who is 'leaning or teetering' will find equilibrium here.";

  if (indispensabilityFlag) {
    correctives.push(
      "You are acting like you are indispensable. Stick your finger in a glass of water and pull it out. If it doesn't leave a hole, get back to the Word and find your balance."
    );
  }

  // ── 5.1 Ventilation Ratio ─────────────────────────────────────────────────
  const metaphorTerms = [
    "like a", "as a", "as if", "imagine", "picture", "like the",
    "just like", "think of", "illustration", "story", "oak tree",
    "tap root", "filling station", "garage", "insurance", "highway",
    "red sea", "finger in a glass",
  ];
  const metaphorHitCount = metaphorTerms.reduce((acc, t) => {
    const re = new RegExp(t, "gi");
    return acc + (sermonText.match(re)?.length ?? 0);
  }, 0);
  const ventilationRatio = wordCount > 0 ? (metaphorHitCount / wordCount) * 500 : 0;
  const ventilationWarning = wordCount > 500 && ventilationRatio < 1;

  if (ventilationWarning) {
    correctives.push(
      "Your sermon is getting stuffy and the windows are down. You need some ventilation. Pull into the Spiritual Filling Station before your listeners run out of gas."
    );
  }

  // ── 5.2 Daniels Metaphor Library ─────────────────────────────────────────
  const metaphorHits: MetaphorHit[] = [
    {
      name: "The Oak Tree (Tap Root)",
      triggered:
        containsAny(sermonText, ["shallow", "unsupported", "surface", "thin"]),
      recommendation:
        "Recommend the 'Tap Root' — which goes deep into mother earth for food — when a sermon feels unsupported or shallow. Drive deeper into the Word of the Lord so the tree can actually live.",
    },
    {
      name: "The Spiritual Filling Station",
      triggered: containsAny(sermonText, [
        "week", "travel", "journey", "tired", "weary", "refill", "empty",
      ]),
      recommendation:
        "Recommend when the text describes the 'week-long travel' of the believer and the need for a 'Refill.' The believer needs to pull in before they run out of gas.",
    },
    {
      name: "The Spiritual Garage",
      triggered: containsAny(sermonText, [
        "overhaul", "repair", "broken", "worn", "wear and tear", "fix",
        "automobile", "car",
      ]),
      recommendation:
        "Recommend when the believer's 'automobile' (life) needs an 'Overhaul' due to spiritual wear and tear. Pull into the Spiritual Garage.",
    },
    {
      name: "The Insurance Agency (Old Folk Pension Plan)",
      triggered: containsAny(sermonText, [
        "security", "supply", "needs", "provision", "philippians 4",
        "my god shall supply", "pension",
      ]),
      recommendation:
        "Suggest the 'Old Folk Pension Plan' (My God will supply all of your needs — Philippians 4:19). Remind the preacher: the Premium was already paid at Calvary.",
    },
    {
      name: "The First Highway",
      triggered: containsAny(sermonText, [
        "red sea", "obstacle", "obstacle course", "barrier", "construction",
        "impossible", "way through", "highway",
      ]),
      recommendation:
        "Suggest when discussing life's 'Red Sea' obstacles, framing God as being in the 'Construction Business.' He builds a highway in the wilderness.",
    },
  ];

  // ── 6. Climax Evaluation ──────────────────────────────────────────────────
  const shoutMarkers = [
    "yeah", "i know he will", "he's been a mother for me",
    "do you know him", "early sunday morning", "still small voice",
    "can i get a witness",
  ];
  const performanceMarkers = [
    "my biceps", "strength of arms", "muscle", "volume", "shout louder",
    "performance",
  ];
  const hasShoutMarkers = containsAny(sermonText, shoutMarkers);
  const hasPerformanceMarkers = containsAny(sermonText, performanceMarkers);

  let climaxAuthenticity: "Power (Spirit)" | "Performance (Biceps)" | "Unclear" = "Unclear";
  let climaxNote = "";

  if (hasShoutMarkers && inquiryOfSubmission) {
    climaxAuthenticity = "Power (Spirit)";
    climaxNote =
      "Rhythmic affirmations and Inquiry of Submission present. Climax reflects the 'Still Small Voice' of divine assurance.";
  } else if (hasPerformanceMarkers || (!inquiryOfSubmission && hasShoutMarkers)) {
    climaxAuthenticity = "Performance (Biceps)";
    climaxNote =
      "Climax relies on volume or 'tuning' without a preceding Inquiry of Submission (Acts 9:6). This is Form without Substance — Strength of Biceps rather than Strength of the Spirit.";
    correctives.push(
      "Your climax is form without substance. The 'Still Small Voice' of the Spirit cannot be replaced by the strength of biceps. Anchor the celebration to the Inquiry of Submission before you tune."
    );
  } else {
    climaxNote =
      "Climax pattern unclear. Look for the transition from analytical teaching to staccato, rhythmic celebration grounded in the Word.";
  }

  // ── 4. Scripture Integrity ────────────────────────────────────────────────
  const citationTerms = [
    "romans 10:9", "acts 9:6", "matthew 16:18", "john 3", "john 12:32",
    "john 13:34", "philippians 4:19",
  ];
  const integrationTerms = [
    "apply", "everyday life", "rome", "government of rome",
    "heavenly citizenship", "earthly", "eternal authority", "gates of hell",
  ];
  const hasCitation = containsAny(sermonText, citationTerms);
  const hasIntegration = containsAny(sermonText, integrationTerms);
  const scriptureIntegrity = {
    citation: hasCitation,
    integration: hasIntegration,
    note:
      hasCitation && hasIntegration
        ? "Scripture is both cited and integrated into everyday life. Gold Standard benchmarks met."
        : hasCitation
        ? "Scripture is cited but contextual application to everyday life is thin. Bridge belief to proof."
        : "No gold-standard scripture citations detected. The sermon lacks verifiable anchor texts.",
  };

  if (!hasCitation) {
    correctives.push(
      "Your branches are spreading but your Tap Root is dry. You need to go deeper into the Word of the Lord so the tree can actually live."
    );
  }

  // ── Overall Summary ───────────────────────────────────────────────────────
  const passedAll = planks.every((p) => p.pass);
  const overallSummary =
    passedAll && startingPointPass && inquiryOfSubmission && balanceScore !== "Low"
      ? "This sermon meets the foundational requirements of the Preaching Algorithm. The Planks of Revival are intact, the New Birth is the entry point, and the Inquiry of Submission is present. Proceed with confidence — and keep the windows open."
      : "This sermon requires corrective attention before it can fully function as a gospel-centered word. Review the Plank Integrity failures and apply the corrective actions below. The church — not a church — demands nothing less.";

  return {
    wordCount,
    startingPointPass,
    startingPointNote,
    planks,
    inquiryOfSubmission,
    balanceScore,
    balanceNote,
    indispensabilityFlag,
    ventilationRatio: Math.round(ventilationRatio * 10) / 10,
    ventilationWarning,
    tensionPoints,
    metaphorHits,
    climaxAuthenticity,
    climaxNote,
    scriptureIntegrity,
    correctives,
    overallSummary,
  };
}
