export const QNA_CONFIG = {
  questionId: "QNA-AS-001",
  question: "Should we intervene early in asymptomatic aortic stenosis?",
  choices: [
    { id: "CHOICE-AS-001", label: "Yes, with TAVR or SAVR", shortLabel: "Yes, with TAVR or SAVR", statKey: "yes_tavr_savr" },
    { id: "CHOICE-AS-002", label: "Yes, with SAVR favored over TAVR", shortLabel: "Yes, with SAVR favored over TAVR", statKey: "yes_savr_favored" },
    { id: "CHOICE-AS-003", label: "No, clinical surveillance is more appropriate", shortLabel: "No, clinical surveillance is more appropriate", statKey: "no_surveillance" },
  ],
  formId: "1",
  questionnaireId: "75654",
  siteId: 2001,
};

export const DEBATE_CONTENT = {
  title: "Does Asymptomatic Aortic Stenosis Warrant Early Intervention?",
  subtitle: "Recent calls for a paradigm shift in care sparked debate. What do you think?",
  debateId: "aortic-stenosis-debate",
  yesArguments: [
    {
      title: "Data from RCTs support early intervention",
      points: [
        "The EARLY TAVR trial demonstrated that transcatheter aortic valve replacement in asymptomatic patients with severe aortic stenosis led to a lower rate of the composite of death, stroke, or unplanned hospitalization for cardiovascular causes compared to clinical surveillance.",
      ],
    },
    {
      title: "Aortic stenosis is a progressive disease",
      points: [
        "Left untreated, severe aortic stenosis carries a poor prognosis once symptoms develop. Early intervention may prevent irreversible myocardial damage and preserve cardiac function before decompensation occurs.",
      ],
    },
    {
      title: "There is little harm from intervening early",
      points: [
        "With advances in valve technology and procedural techniques, the risks of TAVR and SAVR have decreased significantly. The procedural mortality for TAVR is now below 1% in many centers.",
      ],
    },
    {
      title: "The line between symptomatic and asymptomatic is blurry",
      points: [
        "Many patients classified as 'asymptomatic' may have subtle symptoms that they attribute to aging or deconditioning. Exercise testing often reveals symptoms in patients who report being asymptomatic at rest.",
      ],
    },
    {
      title: "Severe AS is undertreated",
      points: [
        "Studies suggest that a significant proportion of patients with severe aortic stenosis who meet guideline criteria for intervention do not receive timely treatment, leading to preventable morbidity and mortality.",
      ],
    },
  ],
  noArguments: [
    {
      title: "The current data are not sufficient to support early intervention",
      points: [
        "While the EARLY TAVR trial showed benefits, questions remain about long-term outcomes and whether the results are generalizable to all patient populations with asymptomatic severe aortic stenosis.",
      ],
    },
    {
      title: "Valve durability issues mean patients will need repeat intervention",
      points: [
        "Bioprosthetic valve degeneration is a real concern, particularly for younger patients. Early intervention means earlier valve failure and the potential need for repeat procedures, with their associated risks.",
      ],
    },
    {
      title: "There is potential harm from intervening early",
      points: [
        "Every procedure carries risks including stroke, vascular complications, pacemaker implantation, and paravalvular leak. These risks may not be justified when a patient is truly asymptomatic and can be safely monitored.",
      ],
    },
    {
      title: "Guidelines with clear definitions are needed first",
      points: [
        "Clear definitions of what constitutes \"severe\" and \"asymptomatic\" are needed before widespread adoption of early intervention.",
      ],
    },
    {
      title: "We should wait for more data",
      points: [
        "Longer-term follow-up from ongoing trials and real-world registries will better inform the risk-benefit ratio of early intervention versus clinical surveillance in this population.",
      ],
    },
  ],
  yesPosition: {
    title: "Early Intervention Is Best",
    summaries: [
      {
        title: "Authors of a review paper in JACC suggest TAVR or SAVR for patients older than 75 years, and propose waiting for more data before making final recommendations for younger patients.",
        content: "",
      },
      {
        title: "Some surgeons who favor early intervention do not consider the two approaches equivalent given there are more long-term data supporting surgery than percutaneous intervention.",
        content: "",
      },
    ],
  },
  noPosition: {
    title: "Clinical Surveillance Is More Appropriate",
    summaries: [
      {
        title: "Guidelines with clear definitions are needed first",
        content: "Clear definitions of what constitutes \"severe\" and \"asymptomatic\" are needed before widespread adoption of early intervention.",
      },
    ],
  },
  references: [
    "Lindman BR, Braunwald E, Pellikka PA. Aortic valve replacement for asymptomatic severe aortic stenosis\u2014the time has come. JAMA Cardiol. 2025;10(4):305-306. doi:10.1001/jamacardio.2024.5648",
    "Kang D-H, Park S-J, Lee S-A, et al. Early surgery or conservative care for asymptomatic aortic stenosis. N Engl J Med. 2020;382:111-119. doi:10.1056/NEJMoa1912846",
    "Beerkens FJ, Tang GHL, Kini AS, et al. Transcatheter aortic valve replacement beyond severe aortic stenosis: JACC state-of-the-art review. JACC. 2025 Mar;85(9):944-964. doi:10.1016/j.jacc.2024.11.051",
  ],
  relatedArticles: [
    { title: "FDA Approves TAVR in Asymptomatic Severe Stenosis", url: "#" },
    { title: "Asymptomatic Aortic Stenosis: 'Time to Act' or Not So Fast?", url: "#" },
    { title: "TAVR Beats Surveillance for Asymptomatic Aortic Stenosis", url: "#" },
    { title: "EARLY TAVR: A Positive Trial That Fails to Inform Clinical Decisions", url: "#" },
    { title: "Transcatheter Aortic Valve Replacement Beyond Severe Aortic Stenosis", url: "#" },
  ],
};
