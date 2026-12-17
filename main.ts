// Cold Email Formula Any Sales Team Can Send
// One reusable formula, at most 1000 characters: subject variants,
// a personalized opener with clear placeholders, one call to action,
// and follow-ups a rep can copy, fill in, and send for any product.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = `SUBJECTS (pick one):
1. {{first_name}}, quick idea for {{company}}
2. {{pain_point}} at {{company}}?
3. {{company}} + {{specific_result}} in {{timeframe}}

Hi {{first_name}} — saw {{trigger: launch / hire / post}} at {{company}}. Teams like {{peer_company}} usually hit {{pain_point}} right after.

We help {{team}} get {{outcome}} in {{timeframe}} without {{usual_cost}}: {{product}} {{one_mechanism}}, so you can {{proof_metric}}.

Worth a look? Reply "send" and I'll share a 3-bullet teardown for {{company}} — no deck, and no pitch call unless you ask.

— {{your_name}}, {{your_company}}
P.S. If {{pain_point}} isn't yours, tell me who owns it and I'll close the loop.

FOLLOW-UP (day 3):
{{first_name}}, floating this up — want the 3-bullet teardown for {{company}}, or should I close the loop? Either answer helps.

BREAKUP (day 7):
Last note from me: if {{outcome}} matters this quarter, reply "send". If not, I'll step back and check in next quarter.`;

if (formula.length > 1000) {
  throw new Error(`formula is ${formula.length} characters, over the 1000 limit`);
}
for (const needed of ["SUBJECTS", "{{first_name}}", "Reply", "FOLLOW-UP"]) {
  if (!formula.includes(needed)) throw new Error(`formula is missing ${needed}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula + "\n", "utf8");
console.log(formula);
console.log(`(${formula.length}/1000 characters)`);
