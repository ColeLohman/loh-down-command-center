const byId = id => document.getElementById(id);
const stages = [...document.querySelectorAll("nav button")];
let step = 0;
let corrected = false;

function render() {
  const count = corrected ? 8 : 12;
  const scenes = [
    ["Email & knowledge ingestion", "A pilot is not an order.",
     "An equipment maker mentions Axis Nine in a field update. The ingestion agent extracts the reported deployments and keeps the missing commercial terms visible.",
     corrected ? "Source 02 / corrected" : "Source 01 / field update",
     count + " pilot installations. No order volumes disclosed."],
    ["Idea analyst", "Where does it fit?",
     "Axis Nine supplies the cameras that guide a robot's grip. The relationship map connects it to motion controls and system integrators without assuming they share a contract.",
     "Private company / limited disclosure",
     count + " pilots link the supplier to a theme. Revenue contribution remains unknown."],
    ["Evaluation framework", corrected ? "The old review is stale." : "What did we verify?",
     corrected ? "The source changed from 12 pilots to 8. The old summary still says 12. Its input fingerprint no longer matches, even though the summary itself has not changed." :
     "The reviewed note says 12 pilots. Its recorded input, instructions and output match this example. A matching record does not prove that the company is right.",
     corrected ? "Recheck required" : "Original review / unchanged",
     corrected ? "Retain the original record. Rebuild the note and review the new version." : "Apply the correction to see why a previous review cannot be reused."],
    ["Portfolio manager / human decision", "What would change my mind?",
     "I want to see a pilot turn into a paid deployment. I would ask the analyst to find a named customer, contract terms and evidence of repeat orders.",
     corrected ? "Hold / reconcile source first" : "Watch / evidence incomplete",
     corrected ? "The original note is stale. Resolve the four-pilot discrepancy before relying on it." : "Keep the idea under review. Do not turn pilot counts into a revenue forecast."]
  ];
  const scene = scenes[step];
  ["owner","title","copy","label","detail"].forEach((id,i) => byId(id).textContent = scene[i]);
  stages.forEach((button,i) => button.setAttribute("aria-pressed", String(i === step)));
  byId("change").textContent = corrected ? "Undo correction" : "Apply correction";
  byId("change").setAttribute("aria-pressed", String(corrected));
  byId("next").textContent = step === 3 ? "Restart" : "Next step →";
  renderMap();
}
stages.forEach((button,i) => button.onclick = () => { step = i; render(); });
byId("change").onclick = () => { corrected = !corrected; step = 2; position = 0; render(); };
byId("next").onclick = () => {
  step = (step + 1) % stages.length;
  if (!step) { corrected = false; position = 0; }
  render();
};

// The map and the case study share a source revision, not a live workflow.
const roles = [
  ["Ingestion", 20, 13, "Email & knowledge ingestion", "What did the source actually say?",
    "A field update from an equipment maker.", "12 installations labeled as pilots, with no order volume."],
  ["Coordinator", 50, 45, "Council Coordinator", "Who needs to answer the next question?",
    "A source note with a missing commercial detail.", "A request to identify the supplier’s role and test the link to revenue."],
  ["Idea analyst", 80, 13, "Idea Analyst", "What can we infer about the supply chain?",
    "A camera supplier named in a field update.", "A link to machine vision, not evidence of an exclusive supply agreement."],
  ["Model & deck", 84, 45, "Model & Deck Builder", "Should the forecast change?",
    "Pilot count, but no price or conversion rate.", "No new revenue estimate. Flag contract terms as a missing input."],
  ["Portfolio", 82, 77, "Portfolio Manager", "What would justify another look?",
    "An unpriced opportunity with limited disclosure.", "Watch for a named customer and repeat orders. No trade instruction."],
  ["Sentinel", 16, 45, "Platform Risk Sentinel", "Does the review still match the evidence?",
    "A 12-pilot note bound to the original source.", "The versions match. This does not certify the supplier’s claims."],
  ["Cole", 50, 88, "Human review", "Is the evidence strong enough to act on?",
    "An open commercial question and the review record.", "Keep the idea on watch. Ask for evidence of a paid deployment."],
  ["Historian", 18, 77, "Documentarian", "Did the platform change?",
    "An example of an existing review process.", "No new capability to log. The research decision stays in decision memory."]
];
const changes = [
  ["A correction to the original field update.", "8 installations, not 12. Preserve both versions."],
  ["A discrepancy between the source and the note.", "Route the revised count to the analyst. Keep the old review on file."],
  ["A corrected count of 8 pilots.", "The supplier’s role is unchanged. Replace the count in the research note."],
  ["A revised note, still without pricing.", "Refresh the supporting exhibit; keep revenue unmodeled."],
  ["The revised exhibit and missing contract evidence.", "Keep the conversion question open. A correction is not a cancellation."],
  ["The original review says 12. The new source says 8.", "Flag the stale input before relying on the old review."],
  ["A corrected note and a flagged prior review.", "Require a fresh comparison before using the revised note."],
  ["A routine correction to company research.", "No release note. A change to the validation rules would merit one."]
];
const originalPath = [0,1,2,3,4,5,6,7];
const revisedPath = [0,5,1,2,3,4,6,7];
const chart = document.querySelector(".chart");
let position = 0;
const nodes = roles.map(([label,x,y], id) => {
  const button = document.createElement("button");
  button.textContent = label;
  button.style.left = x + "%";
  button.style.top = y + "%";
  button.onclick = () => {
    position = (corrected ? revisedPath : originalPath).indexOf(id);
    renderMap();
  };
  chart.append(button);
  return button;
});

function renderMap() {
  const path = corrected ? revisedPath : originalPath;
  const id = path[position];
  const next = path[position + 1];
  const [,x,y,name,question,input,output] = roles[id];
  const [received,returned] = corrected ? changes[id] : [input,output];
  byId("phase").textContent = "STEP 0" + (position + 1) + " / 08";
  byId("role").textContent = name;
  byId("question").textContent = question;
  byId("received").textContent = received;
  byId("returned").textContent = returned;
  byId("recipient").textContent = next === undefined ? "End of example" : roles[next][3];
  byId("original").setAttribute("aria-pressed", String(!corrected));
  byId("revision").setAttribute("aria-pressed", String(corrected));
  nodes.forEach((node,i) => {
    node.setAttribute("aria-pressed", String(i === id));
    node.classList.toggle("target", i === next);
  });
  const bend = id === 4 && next === 5 ? "Q36 80" : "L";
  byId("wire").setAttribute("d", next === undefined ? "" :
    `M${x} ${y} ${bend}${bend === "L" ? "" : " "}${roles[next][1]} ${roles[next][2]}`);
  byId("previous").disabled = !position;
  byId("forward").textContent = next === undefined ? "Replay" : "Next handoff →";
}
byId("previous").onclick = () => { position--; renderMap(); };
byId("forward").onclick = () => { position = (position + 1) % roles.length; renderMap(); };
for (const mode of ["original","revision"]) {
  byId(mode).onclick = () => {
    corrected = mode === "revision";
    step = corrected ? 2 : 0;
    position = 0;
    render();
  };
}
render();
