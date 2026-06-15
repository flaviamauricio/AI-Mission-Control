const STORAGE_KEY = "aiMissionControlProgress.v1";

const missions = [
  {
    id: "prompt-alchemist",
    level: 1,
    name: "Prompt Alchemist",
    goal: "Turn vague AI requests into clear prompts.",
    difficulty: "Beginner",
    time: "30-45 minutes",
    tools: "GPT",
    xp: 50,
    skill: "Prompt structure",
    skillArea: "Prompting",
    deliverable: "3 improved prompts saved in prompt-vault.md.",
    steps: [
      "Pick 3 vague tasks.",
      "Rewrite each with Context, Role, Task, Specifications, Quality Criteria, and Response Format.",
      "Ask GPT to critique the prompts.",
      "Improve each prompt."
    ],
    askGpt: "Act as an expert prompt coach. I will give you a rough prompt. Rewrite it using Context, Role, Task, Specifications, Quality Criteria, and Response Format. Then explain what changed and why.",
    askCodex: "I am new to coding. Based on this project idea, tell me what simple script or app could eventually be built from it. Do not write code yet. Explain possible files, inputs, outputs, and difficulty level.",
    checklist: ["Three rough prompts chosen", "Each prompt rewritten with the full structure", "GPT critique saved", "Final prompts saved in prompt-vault.md"],
    reflection: ["Which prompt improved the most?", "What detail did GPT need that you did not include at first?"]
  },
  {
    id: "context-engineer",
    level: 1,
    name: "Context Engineer",
    goal: "Learn how to give AI the right information.",
    difficulty: "Beginner",
    time: "45 minutes",
    tools: "GPT",
    xp: 50,
    skill: "Context engineering",
    skillArea: "Prompting",
    deliverable: "One reusable context pack.",
    steps: ["Choose one task: resume optimization, marketing research, or customer segmentation.", "Create a context pack.", "Ask GPT what context is missing.", "Revise the context pack."],
    askGpt: "You are my AI workflow strategist. Review this context pack. Tell me what context is useful, missing, unnecessary, and how to rewrite it for another AI tool.",
    askCodex: "Turn this context pack into a project README outline with sections for purpose, inputs, outputs, assumptions, and future features.",
    checklist: ["Task selected", "Context pack drafted", "Missing context identified", "Reusable version saved"],
    reflection: ["What context was most useful?", "What context was unnecessary?"]
  },
  {
    id: "ai-skeptic",
    level: 1,
    name: "AI Skeptic",
    goal: "Learn how to evaluate AI outputs critically.",
    difficulty: "Beginner",
    time: "30 minutes",
    tools: "GPT",
    xp: 60,
    skill: "Output evaluation",
    skillArea: "Evaluation & Ethics",
    deliverable: "AI Output Evaluation Checklist.",
    steps: ["Ask GPT for a business recommendation.", "Ask it to identify assumptions and weak points.", "Rewrite the answer into a more trustworthy version."],
    askGpt: "Review your previous answer like a skeptical consultant. Identify claims that need evidence, assumptions, hallucination risks, missing risks, and what should be verified.",
    askCodex: "If this recommendation became a simple business analysis tool, what data inputs would be needed and what checks should the tool perform?",
    checklist: ["Recommendation captured", "Assumptions listed", "Risks listed", "Checklist saved"],
    reflection: ["What would you verify before acting?", "Where did the AI sound confident without evidence?"]
  },
  {
    id: "codex-onboarding-quest",
    level: 2,
    name: "Codex Onboarding Quest",
    goal: "Become comfortable asking Codex to inspect and explain files.",
    difficulty: "Beginner",
    time: "45-60 minutes",
    tools: "Codex",
    xp: 100,
    skill: "Codebase exploration",
    skillArea: "Codex",
    deliverable: "PROJECT_NOTES.md.",
    steps: ["Create a simple project folder.", "Add a small CSV or text file.", "Ask Codex to inspect the folder.", "Ask Codex to explain what exists.", "Ask Codex not to edit anything yet."],
    askGpt: "Explain the difference between asking Codex to inspect, plan, modify, run, test, and review code.",
    askCodex: "Inspect this project folder. Explain what files are here, what each file does, what is missing, and what simple business/productivity tools could be built. Do not modify files yet.",
    checklist: ["Project folder created", "Sample file added", "Codex inspection saved", "PROJECT_NOTES.md created"],
    reflection: ["What did Codex notice that you missed?", "Which command felt most useful?"]
  },
  {
    id: "first-script-builder",
    level: 2,
    name: "First Script Builder",
    goal: "Build your first simple business script.",
    difficulty: "Beginner",
    time: "60-90 minutes",
    tools: "Codex",
    xp: 100,
    skill: "AI-assisted coding",
    skillArea: "Codex",
    deliverable: "Working CSV cleaner.",
    steps: ["Create a messy job_tracker.csv.", "Ask Codex to create a cleaning script.", "Run it.", "Ask Codex to fix errors."],
    askGpt: "Explain CSV cleaning to me as a business student with limited coding experience.",
    askCodex: "Build a beginner-friendly Python script that cleans job_tracker.csv. Remove duplicates, standardize company names, standardize status values, fill missing notes with 'No notes', and save job_tracker_cleaned.csv. Explain the plan before editing.",
    checklist: ["Messy CSV created", "Cleaner script created", "Script runs", "Cleaned CSV generated"],
    reflection: ["What was confusing about running the script?", "What data cleanup rule helped most?"]
  },
  {
    id: "explain-like-product-manager",
    level: 2,
    name: "Explain Like I'm a Product Manager",
    goal: "Learn to explain technical work in business language.",
    difficulty: "Beginner",
    time: "30-45 minutes",
    tools: "Codex",
    xp: 80,
    skill: "Technical translation",
    skillArea: "Business Workflows",
    deliverable: "README and LinkedIn bullet.",
    steps: ["Use a script you built.", "Ask Codex to explain it for a beginner, product manager, and recruiter.", "Ask Codex to create a README."],
    askGpt: "Turn this project into a concise LinkedIn portfolio bullet.",
    askCodex: "Explain this script in three ways: beginner, product manager, and recruiter. Then create a README.md.",
    checklist: ["Script selected", "Three explanations written", "README created", "LinkedIn bullet drafted"],
    reflection: ["Which explanation was clearest?", "How would you describe the business value?"]
  },
  {
    id: "resume-keyword-scanner",
    level: 3,
    name: "Resume Keyword Scanner",
    goal: "Build a tool that compares a resume to a job description.",
    difficulty: "Intermediate",
    time: "90-120 minutes",
    tools: "GPT, Codex",
    xp: 150,
    skill: "Business tool building",
    skillArea: "Business Workflows",
    deliverable: "Resume keyword scanner.",
    steps: ["Ask GPT to define the product spec.", "Ask Codex to build a Python script.", "Use resume.txt and job_description.txt.", "Output matched keywords, missing keywords, and suggestions."],
    askGpt: "Create a product specification for a beginner-friendly resume keyword scanner.",
    askCodex: "Build resume_keyword_scanner.py. Inputs: resume.txt and job_description.txt. Outputs: matched keywords, missing keywords, simple match score, and suggestions saved to resume_report.txt.",
    checklist: ["Product spec drafted", "Inputs created", "Scanner script runs", "Report generated"],
    reflection: ["Which missing keywords mattered?", "What would make the score more trustworthy?"]
  },
  {
    id: "competitive-analysis-table-generator",
    level: 3,
    name: "Competitive Analysis Table Generator",
    goal: "Build a competitor comparison tool.",
    difficulty: "Intermediate",
    time: "90 minutes",
    tools: "GPT, Codex",
    xp: 120,
    skill: "Strategy workflow design",
    skillArea: "Business Workflows",
    deliverable: "Competitive analysis report.",
    steps: ["Pick 3-5 companies.", "Ask GPT to design the analysis framework.", "Create competitors.csv.", "Ask Codex to generate a comparison report."],
    askGpt: "Design a competitive analysis framework for a marketing or strategy project.",
    askCodex: "Create a Python script that reads competitors.csv and generates competitor_analysis.md with a cleaned comparison table, simple score, and strategic summary.",
    checklist: ["Companies selected", "Framework written", "competitors.csv created", "competitor_analysis.md generated"],
    reflection: ["Which comparison dimension was most useful?", "What data should be verified?"]
  },
  {
    id: "content-calendar-mini-app",
    level: 3,
    name: "Content Calendar Mini App",
    goal: "Build a content calendar generator.",
    difficulty: "Intermediate",
    time: "2 hours",
    tools: "GPT, Codex",
    xp: 150,
    skill: "Marketing automation",
    skillArea: "Automation",
    deliverable: "Content calendar generator.",
    steps: ["Ask GPT to brainstorm content pillars.", "Create content_pillars.csv.", "Ask Codex to build a generator.", "Output content_calendar.csv and content_calendar.md."],
    askGpt: "Create content pillars for a personal brand focused on business, marketing, AI learning, career pivoting, and job search.",
    askCodex: "Build a content calendar generator with inputs content_pillars.csv, start date, and number of weeks. Outputs: content_calendar.csv and content_calendar.md.",
    checklist: ["Content pillars drafted", "CSV created", "Generator built", "Calendar outputs created"],
    reflection: ["Which pillar feels easiest to post about?", "What would make the calendar practical?"]
  },
  {
    id: "debugging-detective",
    level: 4,
    name: "Debugging Detective",
    goal: "Learn how to debug with Codex.",
    difficulty: "Intermediate",
    time: "60 minutes",
    tools: "Codex",
    xp: 120,
    skill: "Error diagnosis",
    skillArea: "Codex",
    deliverable: "Fixed script and debugging notes.",
    steps: ["Take one script.", "Break something intentionally.", "Run it.", "Copy the error.", "Ask Codex to diagnose before fixing."],
    askGpt: "Teach me a simple debugging mindset for working with Codex.",
    askCodex: "I ran this script and got this error. Do not fix it immediately. First explain what it means, identify the likely root cause, suggest fixes, and tell me which fix is safest. Then apply the safest fix.",
    checklist: ["Error reproduced", "Diagnosis saved", "Fix applied", "Debugging notes saved"],
    reflection: ["What did the error message reveal?", "What was the safest fix?"]
  },
  {
    id: "code-reviewer-mode",
    level: 4,
    name: "Code Reviewer Mode",
    goal: "Review Codex's work critically.",
    difficulty: "Intermediate",
    time: "45-60 minutes",
    tools: "Codex",
    xp: 100,
    skill: "Critical review",
    skillArea: "Evaluation & Ethics",
    deliverable: "Code review checklist.",
    steps: ["Pick a script.", "Ask Codex to review it.", "Ask for risks, edge cases, and improvements.", "Apply only what you understand."],
    askGpt: "Explain how to review AI-generated code when I have limited coding experience.",
    askCodex: "Act as a code reviewer. Review this project for bugs, edge cases, readability, security/privacy issues, business logic issues, and beginner-friendliness. Do not edit anything yet.",
    checklist: ["Script selected", "Review completed", "Risks captured", "Checklist saved"],
    reflection: ["Which recommendation mattered most?", "Which change did you skip and why?"]
  },
  {
    id: "testing-arena",
    level: 4,
    name: "Testing Arena",
    goal: "Learn basic testing with Codex.",
    difficulty: "Intermediate",
    time: "90 minutes",
    tools: "Codex",
    xp: 150,
    skill: "Testing",
    skillArea: "Evaluation & Ethics",
    deliverable: "Test file and passing tests.",
    steps: ["Choose one script.", "Ask Codex to create tests.", "Run the tests.", "Fix failures.", "Ask Codex what the tests protect against."],
    askGpt: "Explain software testing using a business analogy.",
    askCodex: "Create simple tests for this script. Explain each test, include normal cases and edge cases, and tell me how to run the tests.",
    checklist: ["Script selected", "Tests created", "Tests run", "Failures fixed"],
    reflection: ["Which test caught the most important issue?", "What edge case surprised you?"]
  },
  {
    id: "job-search-command-center",
    level: 5,
    name: "Job Search Command Center",
    goal: "Build a job application tracker with automation.",
    difficulty: "Intermediate",
    time: "2-3 hours",
    tools: "GPT, Codex",
    xp: 180,
    skill: "Career workflow automation",
    skillArea: "Automation",
    deliverable: "Weekly job report generator.",
    steps: ["Ask GPT to design fields.", "Create job_applications.csv.", "Ask Codex to generate a weekly report.", "Add follow-up logic."],
    askGpt: "Design a job search tracking system for someone applying to business, marketing, strategy, consulting, and tech-adjacent roles.",
    askCodex: "Build a Python tool that reads job_applications.csv and generates weekly_job_report.md with totals, status summary, roles needing follow-up, high-priority companies, and suggested next actions.",
    checklist: ["Fields designed", "CSV created", "Report generator built", "Follow-up logic works"],
    reflection: ["Which status helped you prioritize?", "What would you automate next?"]
  },
  {
    id: "email-response-assistant",
    level: 5,
    name: "Email Response Assistant",
    goal: "Build a tool that drafts professional emails.",
    difficulty: "Intermediate",
    time: "90 minutes",
    tools: "GPT, Codex",
    xp: 150,
    skill: "Communication automation",
    skillArea: "Automation",
    deliverable: "Email draft generator.",
    steps: ["Create email scenarios.", "Ask GPT to define tone rules.", "Ask Codex to build a template generator.", "Test different tones."],
    askGpt: "Create tone guidelines for professional but natural recruiter, networking, and hiring manager emails.",
    askCodex: "Build a simple email draft generator with inputs: recipient name, situation, key message, and tone. Output subject line and email body.",
    checklist: ["Scenarios created", "Tone rules written", "Generator built", "Drafts tested"],
    reflection: ["Which tone felt most natural?", "What details made the email stronger?"]
  },
  {
    id: "simple-dashboard-builder",
    level: 5,
    name: "Simple Dashboard Builder",
    goal: "Create a basic dashboard from CSV data.",
    difficulty: "Intermediate/Advanced",
    time: "2-3 hours",
    tools: "Codex",
    xp: 180,
    skill: "Data visualization",
    skillArea: "Business Workflows",
    deliverable: "Basic dashboard.",
    steps: ["Choose a dataset.", "Ask Codex to inspect the data.", "Generate summary metrics.", "Create charts or dashboard files."],
    askGpt: "Help me decide which metrics are meaningful for this dataset from a business perspective.",
    askCodex: "Inspect this CSV and build a simple dashboard with key metrics, simple charts, and clear explanations.",
    checklist: ["Dataset chosen", "Data inspected", "Metrics generated", "Dashboard created"],
    reflection: ["Which metric told the clearest story?", "What chart was easiest to understand?"]
  },
  {
    id: "agent-workflow-designer",
    level: 6,
    name: "Agent Workflow Designer",
    goal: "Design a multi-agent workflow.",
    difficulty: "Intermediate",
    time: "60-90 minutes",
    tools: "GPT",
    xp: 120,
    skill: "Agent decomposition",
    skillArea: "Agents",
    deliverable: "Agent workflow map.",
    steps: ["Pick a business task.", "Break it into agent roles.", "Define input, task, output, and quality checks.", "Add human approval checkpoints."],
    askGpt: "Help me design a multi-agent workflow for this task using Planner, Researcher, Builder, Tester, Reviewer, and Final Editor.",
    askCodex: "Based on this agent workflow, identify which parts could be automated with code and which should remain human-reviewed.",
    checklist: ["Task chosen", "Agent roles defined", "Quality checks added", "Human checkpoints added"],
    reflection: ["Which agent role was most important?", "Where should a human approve the work?"]
  },
  {
    id: "codex-subagent-review",
    level: 6,
    name: "Codex Subagent Review",
    goal: "Use subagents to review a project.",
    difficulty: "Advanced",
    time: "90 minutes",
    tools: "Codex",
    xp: 180,
    skill: "Parallel review",
    skillArea: "Agents",
    deliverable: "Multi-agent review report.",
    steps: ["Choose one project.", "Ask Codex to spawn specialized reviewers.", "Review the consolidated report.", "Apply selected fixes."],
    askGpt: "Help me interpret this multi-agent review. Which recommendations are truly important and which are optional?",
    askCodex: "Review this project using subagents. Spawn one subagent for beginner readability, bugs and edge cases, business usefulness, data/privacy risks, and documentation quality. Do not edit files yet.",
    checklist: ["Project selected", "Subagent review completed", "Recommendations sorted", "Selected fixes applied"],
    reflection: ["Which reviewer gave the best advice?", "What did you decide not to change?"]
  },
  {
    id: "business-research-agent-team",
    level: 6,
    name: "Business Research Agent Team",
    goal: "Design an agent workflow for marketing or strategy research.",
    difficulty: "Advanced",
    time: "90-120 minutes",
    tools: "GPT, Codex",
    xp: 150,
    skill: "AI research workflow",
    skillArea: "Agents",
    deliverable: "Reusable business research workflow.",
    steps: ["Pick a market.", "Design agents.", "Define output format.", "Create reusable templates."],
    askGpt: "Create a multi-agent workflow for competitive analysis in an industry.",
    askCodex: "Create a folder structure and markdown templates for this research workflow.",
    checklist: ["Market picked", "Agents designed", "Output format defined", "Templates created"],
    reflection: ["Which task should be automated first?", "Where could research quality fail?"]
  },
  {
    id: "personal-ai-assistant-blueprint",
    level: 7,
    name: "Personal AI Assistant Blueprint",
    goal: "Design your own AI assistant system.",
    difficulty: "Advanced",
    time: "2 hours",
    tools: "GPT, Codex",
    xp: 180,
    skill: "System design",
    skillArea: "Agents",
    deliverable: "Personal assistant blueprint.",
    steps: ["Define what the assistant should help with.", "Separate tasks into modules.", "Define data needed.", "Decide what should be automated and what needs approval."],
    askGpt: "Help me design a personal AI assistant for my career pivot into business, marketing, strategy, consulting, and tech-adjacent roles.",
    askCodex: "Create a prototype project structure for this personal AI assistant. Include folders, sample data files, README, and placeholder scripts.",
    checklist: ["Assistant purpose defined", "Modules listed", "Data needs identified", "Prototype structure created"],
    reflection: ["What should remain human-approved?", "Which module would you build first?"]
  },
  {
    id: "from-prompt-to-product-spec",
    level: 7,
    name: "From Prompt to Product Spec",
    goal: "Turn a vague idea into a product-ready specification.",
    difficulty: "Advanced",
    time: "90 minutes",
    tools: "GPT, Codex",
    xp: 150,
    skill: "AI product thinking",
    skillArea: "Business Workflows",
    deliverable: "MVP product spec.",
    steps: ["Choose one idea.", "Ask GPT to write a product spec.", "Ask Codex to critique feasibility.", "Revise into MVP, v2, and future features."],
    askGpt: "Turn this idea into a product specification with user problem, target user, MVP features, inputs, outputs, user flow, data model, edge cases, risks, success metrics, and future features.",
    askCodex: "Review this product spec as a technical builder. Tell me what is feasible for a beginner MVP and what is too complex.",
    checklist: ["Idea chosen", "Product spec drafted", "Feasibility critique completed", "MVP and future features separated"],
    reflection: ["What feature belongs in v2?", "What risk should be handled in the MVP?"]
  },
  {
    id: "ai-workflow-audit",
    level: 7,
    name: "AI Workflow Audit",
    goal: "Audit one workflow for quality, ethics, and reliability.",
    difficulty: "Advanced",
    time: "90 minutes",
    tools: "GPT, Codex",
    xp: 150,
    skill: "Responsible AI evaluation",
    skillArea: "Evaluation & Ethics",
    deliverable: "AI workflow audit report.",
    steps: ["Pick one workflow.", "Identify data used and risks.", "Ask GPT to audit it.", "Ask Codex to check technical risks."],
    askGpt: "Audit this AI workflow for privacy risks, bias risks, hallucination risks, over-automation risks, human review points, and trustworthiness.",
    askCodex: "Review this project for technical reliability and data safety. Look for hardcoded private data, unsafe file handling, missing validation, poor error handling, and fragile assumptions.",
    checklist: ["Workflow selected", "Data and risks listed", "GPT audit completed", "Codex technical review completed"],
    reflection: ["What risk was most serious?", "Where should human review happen?"]
  }
];

const bosses = [
  {
    id: "career-automation-boss",
    level: "Boss",
    name: "Career Automation Boss",
    goal: "Build a mini career operating system.",
    difficulty: "Advanced",
    time: "Half day",
    tools: "GPT, Codex",
    xp: 250,
    skill: "Career operating system",
    skillArea: "Automation",
    deliverable: "Career automation system.",
    requirements: ["Job tracker CSV", "Weekly report generator", "Resume keyword scanner", "Email draft templates", "README"],
    steps: ["Gather the career tools you built.", "Connect the inputs and outputs.", "Write one README that explains the full workflow.", "Run the system with sample data."],
    askGpt: "Help me package these career automation tools into one clear workflow for a portfolio project.",
    askCodex: "Review this career automation system. Identify missing files, broken steps, and improvements needed before I show it in a portfolio.",
    checklist: ["All required files present", "Sample run completed", "README written", "Portfolio summary drafted"],
    reflection: ["What part saves the most time?", "What would make this useful every week?"]
  },
  {
    id: "marketing-analyst-boss",
    level: "Boss",
    name: "Marketing Analyst Boss",
    goal: "Create a mini marketing analysis system.",
    difficulty: "Advanced",
    time: "Half day",
    tools: "GPT, Codex",
    xp: 250,
    skill: "Marketing analysis system",
    skillArea: "Business Workflows",
    deliverable: "Marketing analysis report.",
    requirements: ["Competitor dataset", "Customer segments", "Content calendar", "Dashboard or markdown report", "Strategy recommendation summary"],
    steps: ["Choose a market or brand.", "Prepare the required datasets.", "Generate the analysis outputs.", "Write a strategy summary."],
    askGpt: "Help me turn this marketing analysis into a clear executive recommendation.",
    askCodex: "Inspect this marketing analysis project and improve the report structure, data checks, and README.",
    checklist: ["Datasets created", "Report generated", "Recommendation written", "README updated"],
    reflection: ["Which insight was most useful?", "What data would improve confidence?"]
  },
  {
    id: "agent-orchestration-boss",
    level: "Boss",
    name: "Agent Orchestration Boss",
    goal: "Use an agent/subagent workflow to improve one project.",
    difficulty: "Advanced",
    time: "Half day",
    tools: "GPT, Codex",
    xp: 250,
    skill: "Agent orchestration",
    skillArea: "Agents",
    deliverable: "Improved project.",
    requirements: ["Planner agent", "Coder agent", "Tester agent", "Reviewer agent", "Final human-approved improvement plan"],
    steps: ["Choose a project.", "Define the agent roles.", "Run or simulate the review workflow.", "Apply only approved improvements."],
    askGpt: "Help me decide which agent recommendations are important enough to apply now.",
    askCodex: "Use specialized review passes for planning, code, tests, documentation, and risk. Then consolidate the findings into a human-approved improvement plan.",
    checklist: ["Agent roles defined", "Review completed", "Improvement plan written", "Selected changes applied"],
    reflection: ["Which role caught the most valuable issue?", "What should remain human-controlled?"]
  },
  {
    id: "final-capstone-project",
    level: "Final Boss",
    name: "Final Capstone Project",
    goal: "Build a small but impressive AI-assisted toolkit for business, marketing, strategy, consulting, and tech-adjacent roles.",
    difficulty: "Advanced",
    time: "Multi-session",
    tools: "GPT, Codex",
    xp: 500,
    skill: "AI-powered career and business toolkit",
    skillArea: "Evaluation & Ethics",
    deliverable: "AI-Powered Career & Business Toolkit.",
    requirements: ["Working project folder", "Sample input data", "At least one generated output", "README", "Testing checklist", "Portfolio/LinkedIn description", "Reflection"],
    steps: ["Choose Career Command Center, Marketing Strategy Lab, or Personal AI Productivity Assistant.", "Build the smallest complete version.", "Run it with sample data.", "Create documentation and a portfolio description.", "Reflect on what worked and what to improve."],
    askGpt: "Help me shape this capstone into a portfolio-ready story with clear business value.",
    askCodex: "Review this capstone project for completeness, beginner-friendly documentation, tests, privacy risks, and portfolio readiness.",
    checklist: ["Option selected", "Working folder built", "Sample output generated", "README and testing checklist complete", "Reflection written"],
    reflection: ["What skill are you proudest of?", "What would you improve in version 2?"]
  }
];

const allItems = [...missions, ...bosses];
const skills = ["Prompting", "Codex", "Automation", "Agents", "Business Workflows", "Evaluation & Ethics"];

const badgeRules = [
  { name: "Prompt Apprentice", description: "Complete Prompt Alchemist.", test: completed => completed.has("prompt-alchemist") },
  { name: "Codex Explorer", description: "Complete Codex Onboarding Quest.", test: completed => completed.has("codex-onboarding-quest") },
  { name: "First Build", description: "Complete First Script Builder.", test: completed => completed.has("first-script-builder") },
  { name: "Bug Hunter", description: "Complete Debugging Detective or Testing Arena.", test: completed => completed.has("debugging-detective") || completed.has("testing-arena") },
  { name: "Career Ops Manager", description: "Complete Job Search Command Center or Career Automation Boss.", test: completed => completed.has("job-search-command-center") || completed.has("career-automation-boss") },
  { name: "Agent Architect", description: "Complete Agent Workflow Designer or Agent Orchestration Boss.", test: completed => completed.has("agent-workflow-designer") || completed.has("agent-orchestration-boss") },
  { name: "AI Workflow Designer", description: "Complete Personal AI Assistant Blueprint or From Prompt to Product Spec.", test: completed => completed.has("personal-ai-assistant-blueprint") || completed.has("from-prompt-to-product-spec") },
  { name: "Responsible AI Operator", description: "Complete AI Skeptic or AI Workflow Audit.", test: completed => completed.has("ai-skeptic") || completed.has("ai-workflow-audit") },
  { name: "Final Boss Completed", description: "Complete the Final Capstone Project.", test: completed => completed.has("final-capstone-project") }
];

const levelThresholds = [0, 150, 350, 650, 1000, 1400, 1900, 2500, 3250];

let progress = loadProgress();
let selectedMissionId = localStorage.getItem("aiMissionControlSelected") || missions[0].id;

const elements = {
  currentXp: document.querySelector("#currentXp"),
  currentLevel: document.querySelector("#currentLevel"),
  completedCount: document.querySelector("#completedCount"),
  badgeCount: document.querySelector("#badgeCount"),
  nextLevelText: document.querySelector("#nextLevelText"),
  levelProgressBar: document.querySelector("#levelProgressBar"),
  recommendedLevel: document.querySelector("#recommendedLevel"),
  recommendedMission: document.querySelector("#recommendedMission"),
  missionBoard: document.querySelector("#missionBoard"),
  bossBoard: document.querySelector("#bossBoard"),
  missionDetails: document.querySelector("#missionDetails"),
  detailTitle: document.querySelector("#detailTitle"),
  detailMeta: document.querySelector("#detailMeta"),
  badgeBoard: document.querySelector("#badgeBoard"),
  skillTree: document.querySelector("#skillTree"),
  levelFilter: document.querySelector("#levelFilter"),
  exportProgress: document.querySelector("#exportProgress"),
  importProgress: document.querySelector("#importProgress"),
  resetAllProgress: document.querySelector("#resetAllProgress")
};

function loadProgress() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return { statuses: {}, updatedAt: new Date().toISOString() };
  }

  try {
    const parsed = JSON.parse(stored);
    return {
      statuses: parsed.statuses && typeof parsed.statuses === "object" ? parsed.statuses : {},
      updatedAt: parsed.updatedAt || new Date().toISOString()
    };
  } catch {
    return { statuses: {}, updatedAt: new Date().toISOString() };
  }
}

function saveProgress() {
  progress.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress, null, 2));
}

function getStatus(id) {
  return progress.statuses[id] || "Not Started";
}

function setStatus(id, status) {
  if (status === "Not Started") {
    delete progress.statuses[id];
  } else {
    progress.statuses[id] = status;
  }
  saveProgress();
  render();
}

function getCompletedSet() {
  return new Set(Object.entries(progress.statuses).filter(([, status]) => status === "Completed").map(([id]) => id));
}

function getStats() {
  const completed = getCompletedSet();
  const xp = allItems.reduce((total, item) => completed.has(item.id) ? total + item.xp : total, 0);
  const unlockedBadges = badgeRules.filter(badge => badge.test(completed));
  return { completed, xp, unlockedBadges };
}

function getLevelFromXp(xp) {
  let level = 1;
  for (let index = 1; index < levelThresholds.length; index += 1) {
    if (xp >= levelThresholds[index]) {
      level = index + 1;
    }
  }
  return Math.min(level, 8);
}

function getNextMission() {
  return missions.find(mission => getStatus(mission.id) !== "Completed") || bosses.find(boss => getStatus(boss.id) !== "Completed") || allItems[allItems.length - 1];
}

function statusClass(status) {
  return status.toLowerCase().replaceAll(" ", "-");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderDashboard() {
  const { completed, xp, unlockedBadges } = getStats();
  const level = getLevelFromXp(xp);
  const currentThreshold = levelThresholds[level - 1] || 0;
  const nextThreshold = levelThresholds[level] || levelThresholds[levelThresholds.length - 1];
  const span = nextThreshold - currentThreshold;
  const progressToNext = span > 0 ? Math.min(100, Math.round(((xp - currentThreshold) / span) * 100)) : 100;
  const recommended = getNextMission();

  elements.currentXp.textContent = xp;
  elements.currentLevel.textContent = level;
  elements.completedCount.textContent = completed.size;
  elements.badgeCount.textContent = unlockedBadges.length;
  elements.nextLevelText.textContent = level >= 8 ? "Max level reached" : `${xp - currentThreshold} / ${span} XP`;
  elements.levelProgressBar.style.width = `${progressToNext}%`;
  elements.recommendedLevel.textContent = typeof recommended.level === "number" ? `Level ${recommended.level}` : recommended.level;
  elements.recommendedMission.textContent = recommended.name;
  elements.recommendedMission.onclick = () => selectMission(recommended.id);
}

function renderLevelFilter() {
  if (elements.levelFilter.options.length > 1) {
    return;
  }

  [...new Set(missions.map(mission => mission.level))].forEach(level => {
    const option = document.createElement("option");
    option.value = String(level);
    option.textContent = `Level ${level}`;
    elements.levelFilter.append(option);
  });
}

function renderMissionCards(items, container, isBoss = false) {
  const fragment = document.createDocumentFragment();
  items.forEach(item => {
    const status = getStatus(item.id);
    const card = document.createElement("article");
    card.className = `mission-card ${statusClass(status)} ${isBoss ? "boss" : ""}`;
    card.innerHTML = `
      <div class="card-topline">
        <span class="tag">${typeof item.level === "number" ? `Level ${item.level}` : item.level}</span>
        <span class="status ${statusClass(status)}">${status}</span>
      </div>
      <h3>${escapeHtml(item.name)}</h3>
      <p class="goal">${escapeHtml(item.goal)}</p>
      <dl class="mission-facts">
        <div><dt>Difficulty</dt><dd>${escapeHtml(item.difficulty)}</dd></div>
        <div><dt>Time</dt><dd>${escapeHtml(item.time)}</dd></div>
        <div><dt>Tools</dt><dd>${escapeHtml(item.tools)}</dd></div>
        <div><dt>XP</dt><dd>${item.xp}</dd></div>
        <div><dt>Skill</dt><dd>${escapeHtml(item.skill)}</dd></div>
        <div><dt>Deliverable</dt><dd>${escapeHtml(item.deliverable)}</dd></div>
      </dl>
      ${item.requirements ? `<ul class="requirements">${item.requirements.map(requirement => `<li>${escapeHtml(requirement)}</li>`).join("")}</ul>` : ""}
      <div class="mission-actions">
        <button class="mission-action secondary" type="button" data-action="select" data-id="${item.id}">Details</button>
        <button class="mission-action" type="button" data-action="start" data-id="${item.id}">Start</button>
        <button class="mission-action" type="button" data-action="complete" data-id="${item.id}">Complete</button>
        <button class="mission-action danger" type="button" data-action="reset" data-id="${item.id}">Reset</button>
      </div>
    `;
    fragment.append(card);
  });
  container.replaceChildren(fragment);
}

function renderMissionBoard() {
  const selectedLevel = elements.levelFilter.value;
  const visibleMissions = selectedLevel === "all" ? missions : missions.filter(mission => String(mission.level) === selectedLevel);
  renderMissionCards(visibleMissions, elements.missionBoard);
  renderMissionCards(bosses, elements.bossBoard, true);
}

function renderDetails() {
  const item = allItems.find(mission => mission.id === selectedMissionId);
  if (!item) {
    const template = document.querySelector("#emptyDetailTemplate");
    elements.missionDetails.replaceChildren(template.content.cloneNode(true));
    elements.detailTitle.textContent = "Select a mission";
    elements.detailMeta.textContent = "No mission selected";
    return;
  }

  elements.detailTitle.textContent = item.name;
  elements.detailMeta.textContent = `${typeof item.level === "number" ? `Level ${item.level}` : item.level} | ${item.xp} XP | ${getStatus(item.id)}`;
  elements.missionDetails.innerHTML = `
    <div class="detail-grid">
      <div class="detail-block">
        <h3>Step-by-step instructions</h3>
        <ol>${item.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
      </div>
      <div class="detail-block">
        <h3>Deliverable checklist</h3>
        <ul>${item.checklist.map(check => `<li>${escapeHtml(check)}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <h3>What to ask GPT</h3>
        <p class="prompt-box">${escapeHtml(item.askGpt)}</p>
      </div>
      <div class="detail-block">
        <h3>What to ask Codex</h3>
        <p class="prompt-box">${escapeHtml(item.askCodex)}</p>
      </div>
      <div class="detail-block">
        <h3>Reflection questions</h3>
        <ul>${item.reflection.map(question => `<li>${escapeHtml(question)}</li>`).join("")}</ul>
      </div>
      <div class="detail-block">
        <h3>Mission controls</h3>
        <div class="mission-actions">
          <button class="mission-action" type="button" data-action="start" data-id="${item.id}">Start Mission</button>
          <button class="mission-action" type="button" data-action="complete" data-id="${item.id}">Complete Mission</button>
          <button class="mission-action danger" type="button" data-action="reset" data-id="${item.id}">Reset Mission</button>
        </div>
      </div>
    </div>
  `;
}

function renderBadges() {
  const { completed } = getStats();
  const fragment = document.createDocumentFragment();
  badgeRules.forEach((badge, index) => {
    const unlocked = badge.test(completed);
    const card = document.createElement("article");
    card.className = `badge-card ${unlocked ? "unlocked" : ""}`;
    card.innerHTML = `
      <div class="badge-icon">${unlocked ? "OK" : index + 1}</div>
      <div>
        <h3>${escapeHtml(badge.name)}</h3>
        <p class="skill-meta">${escapeHtml(badge.description)}</p>
      </div>
    `;
    fragment.append(card);
  });
  elements.badgeBoard.replaceChildren(fragment);
}

function renderSkills() {
  const { completed } = getStats();
  const fragment = document.createDocumentFragment();
  skills.forEach(skill => {
    const related = allItems.filter(item => item.skillArea === skill);
    const finished = related.filter(item => completed.has(item.id)).length;
    const percent = related.length ? Math.round((finished / related.length) * 100) : 0;
    const card = document.createElement("article");
    card.className = "skill-card";
    card.innerHTML = `
      <h3>${escapeHtml(skill)}</h3>
      <div class="progress-track"><div class="progress-fill" style="width: ${percent}%"></div></div>
      <p class="skill-meta">${finished} of ${related.length} related missions complete.</p>
      <div class="meta-row">${related.slice(0, 4).map(item => `<span class="small-tag">${escapeHtml(item.name)}</span>`).join("")}</div>
    `;
    fragment.append(card);
  });
  elements.skillTree.replaceChildren(fragment);
}

function render() {
  renderDashboard();
  renderLevelFilter();
  renderMissionBoard();
  renderDetails();
  renderBadges();
  renderSkills();
}

function selectMission(id) {
  selectedMissionId = id;
  localStorage.setItem("aiMissionControlSelected", id);
  showView("details");
  renderDetails();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showView(viewName) {
  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.view === viewName);
  });
  document.querySelectorAll(".view").forEach(view => {
    view.classList.toggle("active", view.id === `${viewName}View`);
  });
}

function handleAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  const { action, id } = button.dataset;
  if (action === "select") {
    selectMission(id);
  }
  if (action === "start") {
    setStatus(id, "In Progress");
  }
  if (action === "complete") {
    setStatus(id, "Completed");
  }
  if (action === "reset") {
    setStatus(id, "Not Started");
  }
}

function exportProgress() {
  const data = {
    app: "AI Mission Control",
    version: 1,
    exportedAt: new Date().toISOString(),
    progress
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ai-mission-control-progress.json";
  link.click();
  URL.revokeObjectURL(url);
}

function importProgress(file) {
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      const importedProgress = imported.progress || imported;
      if (!importedProgress.statuses || typeof importedProgress.statuses !== "object") {
        throw new Error("Missing statuses");
      }
      progress = {
        statuses: importedProgress.statuses,
        updatedAt: new Date().toISOString()
      };
      saveProgress();
      render();
      alert("Progress imported.");
    } catch {
      alert("That file does not look like AI Mission Control progress JSON.");
    } finally {
      elements.importProgress.value = "";
    }
  };
  reader.readAsText(file);
}

function resetAllProgress() {
  const confirmed = confirm("Reset every mission, boss battle, badge, and XP value?");
  if (!confirmed) {
    return;
  }
  progress = { statuses: {}, updatedAt: new Date().toISOString() };
  saveProgress();
  render();
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => showView(tab.dataset.view));
});

document.body.addEventListener("click", handleAction);
elements.levelFilter.addEventListener("change", renderMissionBoard);
elements.exportProgress.addEventListener("click", exportProgress);
elements.importProgress.addEventListener("change", event => importProgress(event.target.files[0]));
elements.resetAllProgress.addEventListener("click", resetAllProgress);

render();
