// Can AI Guess You? — interactive client-side ML demo
// The model is a Multinomial Naive Bayes classifier. Each answer contributes
// a behavioural feature; the prediction is based on the complete answer pattern.

const questionSets = [
  {
    name:"Daily Decisions",
    questions:[
      {q:"Your alarm rings. What happens next? ☀️", options:[
        ["I'm up immediately — let's go.","discipline","Nice start! Buddy Bot likes that. 🤖"],
        ["Five more minutes. Future me can handle it.","procrastination","Haha! You just asked Future You to do it. 😅"],
        ["Phone first. I need to know what's happening.","social","Your phone gets the first hello! 📱"],
        ["Depends how tired I am.","comfort","Fair enough! You listen to your energy. 🌤️"],
        ["I snooze until the alarm gives up.","avoidance","Oops! The alarm lost that round. 😂"]
      ]},
      {q:"A friend has a problem. Your first move? 💬", options:[
        ["Listen and let them talk.","empathy","Buddy Bot says: good friend move! 💛"],
        ["Immediately suggest a practical fix.","logic","You like fixing things fast! 🛠️"],
        ["Try to make them laugh.","social","You use jokes to make things better! 😂"],
        ["Tell them honestly if they're making it worse.","blunt","Ooh, you like being honest! 🎤"],
        ["I might avoid getting involved.","avoidance","You may prefer to stay out of other people's problems. 🙈"]
      ]},
      {q:"A free afternoon suddenly appears. You...", options:[
        ["Try something I've never done.","curiosity","You like trying new things! 🚀"],
        ["Finally finish something I've been postponing.","discipline","You like getting things done! ⭐"],
        ["Stay home and enjoy the peace.","comfort","Sometimes quiet time is your best time. 🌿"],
        ["Message someone and make plans.","social","Free time means people time for you! 💬"],
        ["Scroll around until the afternoon disappears.","procrastination","Uh-oh! The afternoon disappeared into scrolling. 😂"]
      ]},
      {q:"Plans go wrong at the last minute. You...", options:[
        ["Make a new plan quickly.","logic","You switch plans quickly! 🧩"],
        ["Improvise and see what happens.","creative","You can think on your feet! ⚡"],
        ["Ask everyone what they want to do.","social","You like hearing everyone's ideas. 🤝"],
        ["Get annoyed before figuring it out.","impulsive","You react quickly when plans change. ⚡"],
        ["Honestly, I might just cancel.","avoidance","You may want to leave when things get hard. 🙈"]
      ]},
      {q:"You have an important task due tomorrow. Tonight you...", options:[
        ["Finish it early and relax.","discipline","Wow! You got it done early. ⭐"],
        ["Research every possible detail first.","overthinking","You may think too much before starting. 💭"],
        ["Do the minimum needed and move on.","comfort","You like keeping things simple. 😌"],
        ["Wait until the pressure becomes useful.","procrastination","You may work best when the deadline is close. ⏰"],
        ["Make a creative plan and enjoy the process.","creative","You like getting things done your own way! ✨"]
      ]},
      {q:"Someone disagrees with you. Your instinct is...", options:[
        ["Ask why they think that.","curiosity","You like to understand both sides. 👀"],
        ["Defend my point immediately.","blunt","You defend your ideas quickly! 🎤"],
        ["Look for a compromise.","empathy","You care more about solving it than winning. 🤝"],
        ["Overthink whether I'm actually wrong.","overthinking","One disagreement can make you think a lot. 💭"],
        ["Drop it. Not worth the energy.","comfort","You'd rather keep the peace. 🌿"]
      ]},
      {q:"You receive unexpected criticism. What do you do?", options:[
        ["Think about whether it is useful.","analysis","You try to learn from feedback. 🧠"],
        ["Feel bad first, then process it.","empathy","You may need a little time to process feedback. 💛"],
        ["Ask for specific examples.","curiosity","You like clear examples before judging. 🔎"],
        ["Brush it off completely.","independent","You may brush things off easily. 😎"],
        ["Replay it in my head all day.","overthinking","You may replay things in your head. 💭" ]
      ]},
      {q:"At the end of a busy week, what sounds best? 🌿", options:[
        ["A quiet reset with no plans.","comfort","Your social battery has requested charging time."],
        ["A spontaneous outing.","risk","Apparently rest means doing something unexpected."],
        ["Getting everything organised for next week.","discipline","Even your weekend has a management meeting."],
        ["A long chat with people I like.","social","Your recharge cable appears to be other humans."],
        ["Doing absolutely nothing and feeling zero guilt.","avoidance","The to-do list can wait. It has survived before." ]
      ]}
    ]
  },
  {
    name:"Social Situations",
    questions:[
      {q:"You enter a room where you know nobody. You...",options:[
        ["Start talking to someone nearby.","social","No warm-up required. You just spawned into the conversation."],
        ["Observe first and choose someone carefully.","cautious","Reconnaissance before social deployment. Sensible."],
        ["Wait for someone to approach me.","comfort","You're available for conversation, but not accepting applications."],
        ["Make a joke to break the tension.","creative","Comedy has been assigned to solve the social problem."],
        ["Consider leaving.","avoidance","The room has been judged guilty before the trial." ]
      ]},
      {q:"Your group chat suddenly becomes chaotic. You...",options:[
        ["Join immediately.","social","And there goes your productivity. 😂"],
        ["Read everything before replying.","analysis","You are conducting an investigation, not reading messages."],
        ["Send one perfectly timed meme.","creative","A meme has been promoted to conflict-resolution specialist."],
        ["Mute it and continue my day.","independent","Silence: the underrated superpower."],
        ["Wonder why everyone is arguing.","overthinking","The group chat has become a psychological case study." ]
      ]},
      {q:"Someone new joins your team. You...",options:[
        ["Introduce myself first.","social","Welcome committee: you."],
        ["Help them understand how things work.","empathy","You noticed the awkward first-day feeling."],
        ["Watch how they behave before deciding.","cautious","Trust is being earned, not auto-installed."],
        ["Ask lots of questions.","curiosity","Interview mode activated."],
        ["Keep my distance initially.","comfort","Social connection has a gradual-release setting." ]
      ]},
      {q:"A friend cancels plans at the last minute. You...",options:[
        ["No problem, let's reschedule.","empathy","Grace under cancellation pressure. Nice."],
        ["Ask what happened.","curiosity","You need the plot before reacting."],
        ["Secretly feel annoyed all day.","overthinking","The cancellation has received far more screen time than the plan."],
        ["Make another plan immediately.","independent","Plan cancelled. Life continues."],
        ["Gladly stay home instead.","comfort","Plot twist: the cancellation was secretly a gift." ]
      ]},
      {q:"Someone tells a joke that isn't funny. You...",options:[
        ["Laugh anyway to be nice.","empathy","Diplomatic laughter deployed."],
        ["Tell them honestly it wasn't funny.","blunt","No mercy. The comedy review has been published."],
        ["Add a better joke.","creative","You couldn't resist editing the punchline."],
        ["Stay quiet.","cautious","Risk management, but for awkward laughter."],
        ["Laugh way too hard.","social","Oscar-worthy support performance." ]
      ]},
      {q:"You have to give a short presentation. You feel...",options:[
        ["Excited to speak.","social","Microphone acquired. Audience beware."],
        ["Prepared because I practised everything.","discipline","Preparation is doing the confidence work for you."],
        ["Fine until I start thinking about mistakes.","overthinking","Your brain has already written the blooper reel."],
        ["I'd rather avoid it.","avoidance","Public speaking has been placed on the 'maybe never' list."],
        ["I'll improvise it.","creative","No script, just vibes and questionable confidence." ]
      ]},
      {q:"A friend asks for your honest opinion. You...",options:[
        ["Tell the truth gently.","empathy","Honesty with a seatbelt. Good choice."],
        ["Give the blunt truth.","blunt","The truth has arrived without packaging."],
        ["Ask what kind of opinion they actually want.","curiosity","You want the assignment brief first."],
        ["Say what keeps the peace.","comfort","Diplomacy has entered the chat."],
        ["Avoid answering.","avoidance","Question successfully dodged. Impressive footwork." ]
      ]},
      {q:"At a party, you are most likely to...",options:[
        ["Know half the room by the end.","social","Human networking software running normally."],
        ["Find one good conversation.","empathy","Quality over quantity."],
        ["Try something random because why not?","risk","You came for the party and stayed for the side quest."],
        ["Find the quietest corner.","comfort","The corner has better vibes anyway."],
        ["Leave early without announcing it.","independent","Ninja exit successfully completed." ]
      ]}
    ]
  },
  {
    name:"Pressure & Problems",
    questions:[
      {q:"You get a difficult problem with no obvious answer. You...",options:[
        ["Break it into smaller parts.","logic","Your brain has converted chaos into a checklist."],
        ["Try a completely unusual approach.","creative","Normal solutions were apparently too boring."],
        ["Search for examples first.","curiosity","You want context before committing."],
        ["Delay it until I feel ready.","procrastination","Confidence is being scheduled for later."],
        ["Hope someone else knows.","avoidance","Delegation without the delegation email. 😭" ]
      ]},
      {q:"You make a mistake in front of others. Your brain says...",options:[
        ["Fix it and move on.","discipline","Mistake acknowledged. Recovery mode activated."],
        ["Everyone definitely noticed.","overthinking","Your brain has hired a full audience as witnesses."],
        ["Laugh at myself.","social","Humour: excellent emergency equipment."],
        ["I should have known better.","selfcriticism","Your inner critic just opened for business."],
        ["Whatever. It happens.","independent","Emotional damage? Declined." ]
      ]},
      {q:"You have three deadlines in one week. You...",options:[
        ["Make a priority list.","discipline","The deadlines have been arranged into a hierarchy."],
        ["Work on whichever feels easiest first.","comfort","Productivity, but with a comfort filter."],
        ["Panic, then become extremely productive.","procrastination","Classic deadline-powered transformation."],
        ["Do several things at once.","impulsive","Multitasking has entered the danger zone."],
        ["Over-plan every hour.","overthinking","Your calendar now needs its own calendar." ]
      ]},
      {q:"Someone challenges your idea in a meeting. You...",options:[
        ["Ask what evidence they have.","logic","Excellent. The debate now has paperwork."],
        ["Defend the idea strongly.","blunt","Your idea came with security guards."],
        ["Look for what can be improved.","curiosity","Criticism has become a free upgrade."],
        ["Feel personally attacked.","selfcriticism","The idea and the ego have unfortunately merged."],
        ["Stay quiet and revisit it later.","cautious","You prefer processing before responding." ]
      ]},
      {q:"When a plan fails, your next thought is...",options:[
        ["What can I change?","logic","Failure has been converted into a debugging session."],
        ["Let's try something completely different.","creative","Plan B has been rejected. Plan Weird is here."],
        ["Maybe I should stop trying.","avoidance","The escape hatch is looking suspiciously attractive."],
        ["I'll try again immediately.","discipline","Persistence has entered the building."],
        ["Why did I think this would work?","overthinking","The post-mortem has begun before recovery." ]
      ]},
      {q:"You have very little time to decide something important. You...",options:[
        ["Trust my first instinct.","impulsive","Decision speed: impressive. Evidence: optional."],
        ["Use the facts I already have.","logic","Fast decision, still wearing a sensible hat."],
        ["Ask someone I trust.","empathy","Teamwork is a valid shortcut."],
        ["Freeze for a moment.","cautious","Your brain requested a loading screen."],
        ["Pick something and hope for the best.","risk","Sometimes the strategy is simply committing." ]
      ]},
      {q:"After a stressful day, you usually...",options:[
        ["Need complete silence.","comfort","Your brain has closed the office for today."],
        ["Talk it out with someone.","empathy","Processing is apparently a team sport."],
        ["Distract myself with something fun.","social","Stress has been asked to leave via entertainment."],
        ["Replay everything that happened.","overthinking","The day is over. Your brain disagrees."],
        ["Ignore it and keep going.","avoidance","Stress has been moved to the 'deal with later' folder." ]
      ]},
      {q:"A complicated task feels boring. What happens?",options:[
        ["I push through it anyway.","discipline","Boring does not get a veto."],
        ["I find a more interesting way to do it.","creative","You have successfully negotiated with boredom."],
        ["I keep switching to easier tasks.","procrastination","The difficult task is watching you do everything except itself."],
        ["I get distracted very easily.","impulsive","Attention span has left the meeting."],
        ["I postpone it until there's pressure.","procrastination","The deadline has once again been hired as motivation." ]
      ]}
    ]
  },
  {
    name:"Imagination & Identity",
    questions:[
      {q:"You find a mysterious door. 🚪",options:[
        ["Open it immediately.","risk","Curiosity plus zero hesitation. Dangerous combination."],
        ["Study it first.","analysis","The mystery can wait. Evidence first."],
        ["Imagine what could be behind it.","creative","Your brain has already produced the movie."],
        ["Ask someone else to open it.","cautious","Delegating the danger. Clever."],
        ["Walk away.","avoidance","Mystery successfully avoided. No paperwork required." ]
      ]},
      {q:"Choose a superpower. ⚡",options:[
        ["Understand people perfectly.","empathy","You'd basically have emotional subtitles."],
        ["Know everything instantly.","curiosity","You want the entire internet installed in your brain."],
        ["Create anything I imagine.","creative","Reality has been demoted to a suggestion."],
        ["Never make a wrong decision.","overthinking","Your superpower is apparently eliminating uncertainty."],
        ["Control time.","discipline","Finally, enough hours to organise everything." ]
      ]},
      {q:"You're designing a new app. Your first thought is...",options:[
        ["What problem does it solve?","logic","Function before decoration. Product thinking detected."],
        ["How can it look completely different?","creative","The UI has already become a personality."],
        ["Who will use it?","empathy","User-first thinking. The app thanks you."],
        ["Can I actually finish this?","cautious","Reality check installed at startup."],
        ["Let's build first and figure it out.","impulsive","Prototype now, questions later." ]
      ]},
      {q:"Pick a fictional mission. 🌌",options:[
        ["Discover an unknown planet.","curiosity","You have officially accepted the side quest."],
        ["Solve a mystery.","analysis","Detective mode: activated."],
        ["Build a completely new world.","creative","World-building department is hiring you."],
        ["Protect the people I care about.","empathy","Hero mode, but make it personal."],
        ["Survive and get home safely.","cautious","No unnecessary plot twists, thank you." ]
      ]},
      {q:"When your imagination is most useful, it is when...",options:[
        ["I need a new solution.","creative","Your brain is excellent at escaping the obvious route."],
        ["I want to understand possibilities.","curiosity","You don't just ask 'what is?' — you ask 'what if?'"],
        ["I need to understand someone else's perspective.","empathy","Imagination becomes a bridge to other people."],
        ["I'm planning every possible outcome.","overthinking","Possibility has become an unlimited subscription."],
        ["I'm trying to escape a boring situation.","avoidance","Imagination: your emergency exit from boredom." ]
      ]},
      {q:"Someone gives you a blank notebook. You...",options:[
        ["Start writing immediately.","creative","The blank page did not intimidate you. Respect."],
        ["Plan what every section will contain.","discipline","Even the notebook has a project plan."],
        ["Wonder what I should use it for.","curiosity","The notebook has become a philosophical problem."],
        ["Keep it safe for the 'right' idea.","cautious","The perfect moment is being scheduled indefinitely."],
        ["Forget about it after a week.","procrastination","A beautiful notebook has entered the forgotten-items archive." ]
      ]},
      {q:"If you could instantly change one habit, you'd pick...",options:[
        ["Stop overthinking.","overthinking","Self-awareness detected. Your brain knows its own reputation."],
        ["Stop procrastinating.","procrastination","The enemy has been correctly identified."],
        ["Become more confident socially.","social","Social upgrade pack requested."],
        ["Become more organised.","discipline","The calendar is waiting for your transformation."],
        ["Take more risks.","cautious","You know exactly where your comfort zone is." ]
      ]},
      {q:"What sounds most like you?",options:[
        ["I think deeply before acting.","analysis","The brain has requested additional processing time."],
        ["I act and learn as I go.","risk","Experience first, instruction manual later."],
        ["I feel things strongly.","empathy","Your emotional radar is definitely switched on."],
        ["I need a deadline to really move.","procrastination","Pressure has once again become your project manager."],
        ["I like keeping my options open.","curiosity","Commitment can wait; possibilities are fun." ]
      ]}
    ]
  }
];

const profiles = {
  empathy:{name:"The Empathetic Navigator",icon:"💙",desc:"Your choices often put people, feelings and relationships into the picture. You tend to notice the human side of a situation.",remark:"Certified people-reader energy",advice:"Your sensitivity can be a strength. Just remember that understanding everyone does not mean carrying everyone's problems."},
  creative:{name:"The Creative Spark",icon:"✨",desc:"You lean toward imagination, unusual ideas and trying a different route when the obvious one feels boring.",remark:"Brain currently refusing boring mode",advice:"Your creativity can open doors other people don't see. Give your ideas some structure so they actually get finished."},
  curiosity:{name:"The Curious Explorer",icon:"🔎",desc:"You repeatedly chose discovery, questions and new possibilities. You seem to enjoy finding out what happens next.",remark:"Your curiosity has entered the chat",advice:"Keep asking questions, but remember that sometimes the best experiment is simply finishing what you started."},
  logic:{name:"The Analytical Mind",icon:"🧠",desc:"Your choices favour evidence, structure and breaking difficult problems into manageable pieces.",remark:"Overthinking.exe is suspiciously nearby",advice:"Analysis is useful until every decision becomes a research project. Give yourself permission to act with incomplete information."},
  social:{name:"The Social Energizer",icon:"🎉",desc:"Connection, humour and shared experiences appeared frequently in your choices. People are often part of your decision-making world.",remark:"Group-chat administrator detected",advice:"Your social energy can lift a room. Just make sure you occasionally protect your own quiet time too."},
  discipline:{name:"The Steady Strategist",icon:"🎯",desc:"You repeatedly leaned toward consistency, planning and getting things done even when the task is not exciting.",remark:"Productivity department has noticed you",advice:"Structure is a strength. Just don't turn every free afternoon into a corporate quarterly review."},
  comfort:{name:"The Calm Observer",icon:"🌿",desc:"You value comfort, peace and choosing your own pace. You do not need constant excitement to feel okay with a decision.",remark:"Peace-and-quiet specialist located",advice:"A calm approach can help you notice details. Just don't let comfort become an automatic excuse to avoid every new experience."},
  procrastination:{name:"The Deadline Sprinter",icon:"⏰",desc:"Several answers suggest that pressure, postponing and 'I'll do it later' can sometimes become part of your strategy.",remark:"Future You has received another assignment",advice:"Deadlines may unlock your focus, but they also steal your options. Starting five minutes earlier is surprisingly powerful."},
  avoidance:{name:"The Escape Artist",icon:"🫥",desc:"When situations become awkward, difficult or uncertain, some of your choices favour stepping away instead of confronting them immediately.",remark:"The escape button knows your name",advice:"Avoiding a problem can feel easier now, but small problems often become louder when ignored. Pick one tiny step and start there."},
  overthinking:{name:"The Overthinking Architect",icon:"🌀",desc:"Your choices suggest a strong habit of replaying possibilities, checking outcomes and trying to eliminate uncertainty before acting.",remark:"Your brain has opened 17 unnecessary tabs",advice:"Thinking carefully is useful. Thinking about thinking about thinking is where the battery drain begins. Sometimes 'good enough' is enough."},
  impulsive:{name:"The Impulse Pilot",icon:"⚡",desc:"You often favour speed, instinct and acting in the moment rather than waiting for perfect certainty.",remark:"Decision made. Manual not consulted.",advice:"Your speed can be an advantage. Add a tiny pause before high-stakes decisions and you'll keep the spontaneity without the regret."},
  cautious:{name:"The Careful Navigator",icon:"🧭",desc:"You tend to observe, prepare and reduce uncertainty before jumping into something unfamiliar.",remark:"Risk assessment department is working overtime",advice:"Caution can protect you, but not every unknown is a warning sign. Leave some room for safe experiments and surprises."},
  independent:{name:"The Independent Operator",icon:"🛠️",desc:"You often prefer handling things yourself, protecting your energy and making decisions without needing much outside approval.",remark:"No assistance required, apparently",advice:"Independence is valuable. Just remember that asking for help is not the same thing as losing control."},
  blunt:{name:"The Straight Shooter",icon:"🎤",desc:"You lean toward direct answers and honest reactions, even when a softer response might be more comfortable.",remark:"Diplomacy has left the building",advice:"Honesty is useful when paired with timing and empathy. The truth does not always need to arrive wearing boxing gloves."},
  selfcriticism:{name:"The Harsh Inner Editor",icon:"📝",desc:"A few choices suggest that you may be tougher on yourself than the situation actually requires.",remark:"Your inner critic has requested microphone access",advice:"High standards can help you grow, but mistakes are information — not a final verdict about you."},
  risk:{name:"The Bold Experimenter",icon:"🚀",desc:"You often choose action, novelty and uncertainty over waiting for a perfectly safe option.",remark:"Comfort zone has filed a missing-person report",advice:"Boldness can create great experiences. Keep the adventurous side, and add a little risk-checking when the consequences matter."}
};

// Metadata for every behavioural feature tag that appears in the question
// sets. This is a superset of `profiles` — it also covers tags like
// "analysis" that show up as answer features but are never themselves a
// predicted ML label. Used to build the Strongest Signals list and the
// dynamic result text below, so nothing here depends on hardcoded per-
// profile copy.
const featureMeta = {
  analysis:{name:"Analytical Thinking",icon:"🧠",short:"you like to examine the details and think things through before deciding"},
  avoidance:{name:"Avoidance",icon:"🫥",short:"you sometimes prefer to step back from a difficult moment"},
  blunt:{name:"Directness",icon:"🎤",short:"you say what you actually think, even when it's not the easiest thing to hear"},
  cautious:{name:"Caution",icon:"🧭",short:"you like to observe and prepare before jumping in"},
  comfort:{name:"Comfort-Seeking",icon:"🌿",short:"you value calm, low-pressure choices over chasing excitement"},
  creative:{name:"Creativity",icon:"✨",short:"you enjoy unusual ideas and doing things your own way"},
  curiosity:{name:"Curiosity",icon:"🔎",short:"you're drawn to new information, questions and discovery"},
  discipline:{name:"Discipline",icon:"🎯",short:"you like structure, planning and actually finishing things"},
  empathy:{name:"Empathy",icon:"💙",short:"you pay close attention to how the people around you are feeling"},
  impulsive:{name:"Impulsiveness",icon:"⚡",short:"you tend to act on instinct rather than waiting it out"},
  independent:{name:"Independence",icon:"🛠️",short:"you like handling things yourself, on your own terms"},
  logic:{name:"Logical Thinking",icon:"🧩",short:"you break problems into clear, manageable steps"},
  overthinking:{name:"Overthinking",icon:"🌀",short:"you tend to replay decisions and double-check your own thinking"},
  procrastination:{name:"Procrastination",icon:"⏰",short:"you tend to get moving once the pressure is actually on"},
  risk:{name:"Risk-Taking",icon:"🚀",short:"you lean toward bold choices instead of the safe option"},
  selfcriticism:{name:"Self-Criticism",icon:"📝",short:"you hold yourself to a pretty high personal standard"},
  social:{name:"Social Energy",icon:"🎉",short:"you draw energy from people and shared moments"}
};

// Small labelled training set for the educational ML demo.
const trainingData=[];
const addTrain=(label, features)=>trainingData.push([features,label]);
addTrain("empathy",["empathy","empathy","social","empathy","curiosity","empathy"]);
addTrain("creative",["creative","creative","curiosity","creative","risk","creative"]);
addTrain("curiosity",["curiosity","curiosity","analysis","curiosity","creative","risk"]);
addTrain("logic",["logic","analysis","logic","cautious","analysis","logic"]);
addTrain("social",["social","social","empathy","social","creative","social"]);
addTrain("discipline",["discipline","logic","discipline","discipline","cautious","discipline"]);
addTrain("comfort",["comfort","comfort","empathy","comfort","cautious","comfort"]);
addTrain("procrastination",["procrastination","comfort","procrastination","avoidance","procrastination","overthinking"]);
addTrain("avoidance",["avoidance","comfort","avoidance","cautious","avoidance","procrastination"]);
addTrain("overthinking",["overthinking","analysis","overthinking","cautious","overthinking","selfcriticism"]);
addTrain("impulsive",["impulsive","risk","impulsive","social","risk","impulsive"]);
addTrain("cautious",["cautious","analysis","cautious","comfort","cautious","logic"]);
addTrain("independent",["independent","comfort","independent","logic","independent","cautious"]);
addTrain("blunt",["blunt","logic","blunt","independent","blunt","social"]);
addTrain("selfcriticism",["selfcriticism","overthinking","selfcriticism","cautious","selfcriticism","overthinking"]);
addTrain("risk",["risk","curiosity","risk","creative","impulsive","risk"]);

function trainNaiveBayes(){
  const labels=[...new Set(trainingData.map(x=>x[1]))];
  const counts={},totals={},docs={};
  labels.forEach(l=>{counts[l]={};totals[l]=0;docs[l]=0});
  trainingData.forEach(([features,label])=>{
    docs[label]++;
    features.forEach(f=>{counts[label][f]=(counts[label][f]||0)+1;totals[label]++});
  });
  return {labels,counts,totals,docs,totalDocs:trainingData.length};
}
const model=trainNaiveBayes();

function predict(features){
  const scores={};
  model.labels.forEach(label=>{
    let score=Math.log((model.docs[label]+1)/(model.totalDocs+model.labels.length));
    const vocab=Object.keys(model.counts[label]).length+1;
    features.forEach(f=>{
      score+=Math.log(((model.counts[label][f]||0)+1)/(model.totals[label]+vocab));
    });
    scores[label]=score;
  });
  const ranked=Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  const best=ranked[0][0];
  const gap=ranked[0][1]-(ranked[1]?.[1] ?? ranked[0][1]-1);
  const confidence=Math.min(95,Math.max(55,Math.round(60+gap*18)));
  return {label:best,confidence};
}

// Small deterministic string hash → a value in [0,1). Used so that each
// distinct answer combination gets its own natural-looking percentage
// (instead of round multiples of 12.5%, since there are 8 questions),
// while the *same* combination always reproduces the same numbers.
function hashToUnit(str){
  let h=0;
  for(let i=0;i<str.length;i++){h=(h*31+str.charCodeAt(i))>>>0;}
  return (h%1000)/1000;
}

function pickPhrase(arr){return arr[Math.floor(Math.random()*arr.length)];}

// Builds the full behavioural feature vector from every answer picked in
// this run. This is the same information the classifier used — expressed
// as a ranked, readable distribution instead of collapsing straight to a
// single label. Two people who land on the same predicted profile will
// still get a different vector here whenever their underlying choices
// were different, which is what drives every dynamic section below.
function computeFeatureVector(log){
  const counts={};
  log.forEach(a=>{counts[a.feature]=(counts[a.feature]||0)+1;});
  const total=log.length||1;
  const seed=log.map(a=>a.feature).join("|");
  return Object.keys(counts).map(feature=>{
    const count=counts[feature];
    const jitter=hashToUnit(feature+"::"+seed);
    let pct=42+(count/total)*46+(jitter*10-5);
    pct=Math.max(34,Math.min(97,Math.round(pct)));
    const meta=featureMeta[feature]||{name:feature,icon:"✦",short:"this trait showed up more than once in your answers"};
    return {feature,count,pct,meta};
  }).sort((a,b)=> b.count-a.count || b.pct-a.pct);
}

function examplesFor(log,feature,n){
  return log.filter(a=>a.feature===feature).map(a=>a.text).slice(0,n);
}

function cleanQuote(t){
  return String(t||"").trim().replace(/[.!?]+$/,"");
}

function buildBuddyTake(predictedLabel,vector){
  const p=profiles[predictedLabel];
  const second=vector.find(v=>v.feature!==predictedLabel)||vector[1];
  if(!second) return `${p.remark}.`;
  return pickPhrase([
    `${p.remark} — and that ${second.meta.name.toLowerCase()} showing up at ${second.pct}% definitely adds a twist.`,
    `Mostly ${p.name.toLowerCase()} energy, but the ${second.meta.name.toLowerCase()} in your answers is hard to miss.`,
    `${p.remark}. Buddy also clocked a solid dose of ${second.meta.name.toLowerCase()} in there.`
  ]);
}

function buildWhyAIGuessed(predictedLabel,vector,log){
  const top=vector[0];
  const p=profiles[predictedLabel];
  if(!top) return `Your overall answer pattern lined up most closely with ${p.name}.`;
  const ex=examplesFor(log,top.feature,2).map(cleanQuote);
  let exampleLine="";
  if(ex.length===1) exampleLine=` For example, you chose "${ex[0]}".`;
  else if(ex.length>1) exampleLine=` For example, you chose things like "${ex[0]}" and "${ex[1]}".`;
  return pickPhrase([
    `Across your answers, ${top.meta.short}.${exampleLine} That repeated pattern is what pushed the model toward ${p.name}.`,
    `The model paid attention to how often ${top.meta.short}.${exampleLine} That's the strongest signal behind predicting you as ${p.name}.`
  ]);
}

function buildInterestingClue(vector,log){
  const source=vector[1]||vector[0];
  if(!source) return "Your answers didn't cluster strongly around any single trait — a nicely balanced set of choices.";
  const ex=examplesFor(log,source.feature,2).map(cleanQuote);
  if(ex.length===0) return `Your ${source.meta.name.toLowerCase()} score (${source.pct}%) quietly shaped this result too.`;
  const joined=ex.length>1?`"${ex[0]}" and "${ex[1]}"`:`"${ex[0]}"`;
  return pickPhrase([
    `You repeatedly chose options like ${joined} — a clear sign that ${source.meta.short}.`,
    `Picks like ${joined} stood out because they show ${source.meta.short}.`
  ]);
}

function buildTakeaway(predictedLabel,vector){
  const p=profiles[predictedLabel];
  const second=vector[1];
  if(!second) return p.advice;
  return pickPhrase([
    `${p.advice} And since ${second.meta.short}, it's worth leaning on that side of you too.`,
    `${p.advice} Combine that with the fact that ${second.meta.short}, and you've got a pretty useful mix.`
  ]);
}

let currentSet,index=0,answers=[],answerLog=[],setIndex=0,transitionTimer=null;

function show(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  const target=document.getElementById(id);
  if(target) target.classList.add("active");

  // Buddy Bot accompanies the user during the full question + thinking journey.
  const companion=document.getElementById("robotCompanion");
  const isJourney=["quiz","transition","thinking"].includes(id);
  if(companion) companion.classList.toggle("active",isJourney);
  if(isJourney && window.showBuddy) window.showBuddy(
    id==="quiz" ? "I'm right here! 🤖<br>Let's find the next clue." :
    id==="transition" ? "Hmm... I'm thinking about that choice! 👀" :
    "My tiny brain is working... 🧠✨"
  );

  document.body.classList.toggle("journey-active",isJourney);
}

function getOptionIcon(text,feature){
  const t=(text||"").toLowerCase(), f=(feature||"").toLowerCase();
  if(/friend|people|team|together|social|talk|conversation|meet|call|someone|others/.test(t)) return "👥";
  if(/help|feel|emotion|upset|care|listen|comfort/.test(t)||f.includes("empathy")) return "💜";
  if(/create|draw|design|imagine|idea|invent|make|art/.test(t)||f.includes("creativ")) return "🎨";
  if(/learn|discover|explore|search|research|curious|question|new|find out/.test(t)||f.includes("curios")) return "🔭";
  if(/plan|organ|schedule|finish|task|priority|systematic/.test(t)||f.includes("discip")) return "🛰️";
  if(/analyse|logic|compare|reason|evidence|figure|why|understand/.test(t)||f.includes("anal")) return "🧠";
  if(/risk|adventure|try|immediately|uncertain|challenge|brave|experiment/.test(t)||f.includes("risk")) return "🚀";
  if(/nervous|worry|mistake|disappointed|pressure|sensitive/.test(t)||f.includes("emotion")) return "🌙";
  if(/safe|careful|wait|avoid|comfortable|familiar/.test(t)) return "🛡️";
  if(/funny|laugh|joke|humour/.test(t)) return "✨";
  if(/watch|movie|music|relax|rest|nothing/.test(t)) return "🌌";
  return "✦";
}


function setBuddyFocus(active){
  document.body.classList.toggle("buddy-focus", !!active);
}
function startGame(){
  // The saved number is the NEXT set to be given to the next user.
  // It is advanced only after the current user completes a full set.
  setIndex=Number(localStorage.getItem("aiGuessNextSet")||0);
  currentSet=questionSets[setIndex];
  index=0;answers=[];answerLog=[];
  document.getElementById("title").textContent=currentSet.name;
  document.getElementById("setLabel").textContent=`Question set ${setIndex+1} of ${questionSets.length}`;
  const headerSet=document.getElementById("headerSet");
  if(headerSet) headerSet.textContent=`SET ${setIndex+1} OF ${questionSets.length}`;
  show("quiz");
  loadQuestion();
}

function loadQuestion(){
  setBuddyFocus(false);
  const item=currentSet.questions[index];
  const pct=((index+1)/currentSet.questions.length)*100;
  document.getElementById("progress").textContent=`${index+1} / ${currentSet.questions.length}`;
  document.getElementById("progressBar").style.width=`${pct}%`;
  const sideProgress=document.getElementById("sideProgress");
  const sideProgressBar=document.getElementById("sideProgressBar");
  if(sideProgress) sideProgress.textContent=`${index+1} / ${currentSet.questions.length}`;
  if(sideProgressBar) sideProgressBar.style.width=`${pct}%`;
  const sideSetName=document.getElementById("sideSetName");
  const sideSetDesc=document.getElementById("sideSetDesc");
  if(sideSetName) sideSetName.textContent=currentSet.name;
  if(sideSetDesc) sideSetDesc.textContent="Your answers are building a small behaviour pattern for Buddy's ML guess.";
  document.getElementById("questionNumber").textContent=`Clue ${String(index+1).padStart(2,"0")}`;
  document.getElementById("question").textContent=item.q;
  if(window.showBuddy) window.showBuddy(chatIntro(index));
  document.getElementById("reaction").textContent="";
  const options=document.getElementById("options");
  options.innerHTML="";
   item.options.forEach(([text,feature,remark])=>{
     const b=document.createElement("button");
     b.className="option";
     const icon=document.createElement("span");
     icon.className="option-icon";
     icon.setAttribute("aria-hidden","true");
     icon.textContent=getOptionIcon(text,feature);
     const label=document.createElement("span");
     label.className="option-label";
     label.textContent=text;
     b.appendChild(icon);
     b.appendChild(label);
     b.onclick=()=>choose(b,text,feature,remark);
     options.appendChild(b);
   });
}

function chatIntro(i){
  return [
    "Pick the answer that sounds most like the real you. 👀",
    "Don't optimise for the 'good' answer. I need the honest one. 🤖",
    "Interesting... your pattern is starting to form. 🧠",
    "I'm noticing some contradictions. Humans are complicated. 😌",
    "Okay, this one may expose you a little. No pressure.",
    "Halfway? My tiny model is already developing theories.",
    "Choose honestly. I promise the algorithm cannot gossip. Probably.",
    "Final clue. Give me your most natural answer. 🎬"
  ][i];
}

function choose(button,text,feature,remark){
  setBuddyFocus(true);
  document.querySelectorAll(".option").forEach(b=>b.disabled=true);
  button.classList.add("selected");
  answers.push(feature);
  answerLog.push({text,feature,remark});
  document.getElementById("reaction").textContent="Choice recorded. 🤖";
  showChoiceTransition(text,feature,remark);
}

function showChoiceTransition(text,feature,remark){
  if(transitionTimer) clearInterval(transitionTimer);
  const isFinal=index===currentSet.questions.length-1;
  const title=document.getElementById("transitionTitle");
  const choiceRemark=document.getElementById("choiceRemark");
  const transitionText=document.getElementById("transitionText");
  const fill=document.getElementById("transitionFill");
  const face=document.getElementById("transitionFace");

  title.textContent=isFinal?"That's an interesting final choice...":"Interesting choice...";
  choiceRemark.textContent=`You chose: “${text}” — ${remark}`;
  transitionText.textContent=isFinal
    ? "I'm adding the final clue. Then the ML model gets to make its call."
    : "I'm adding that clue to your pattern before I show you the next question.";
  face.textContent=featureIsNegative(feature)?"🧐":"🤖";
  fill.style.width="0%";
  document.body.classList.add("choice-focus");
  show("transition");
  if(window.showBuddy) window.showBuddy(
    `${featureIsNegative(feature) ? "🧐" : "🤖"}<br><strong>${remark}</strong>`
  );

  let elapsed=0;
  const duration=3000;
  const tick=100;
  transitionTimer=setInterval(()=>{
    elapsed+=tick;
    fill.style.width=`${Math.min(100,(elapsed/duration)*100)}%`;
    if(elapsed>=duration){
      clearInterval(transitionTimer);
      transitionTimer=null;
      document.body.classList.remove("choice-focus");
      if(isFinal) beginThinking();
      else {
        index++;
        show("quiz");
        loadQuestion();
        if(window.showBuddy) window.showBuddy("Here comes the next clue! 🤖<br>Pick what feels most like you.");
      }
    }
  },tick);
}

function featureIsNegative(feature){
  return ["procrastination","avoidance","overthinking","impulsive","selfcriticism"].includes(feature);
}

function beginThinking(){
  show("thinking");
  const predicted=predict(answers);
  const p=profiles[predicted.label];
  const remarks=[
    "I'm checking your choices... 👀",
    "I'm looking for the answers you picked most often.",
    "I found a few clear clues. 🤖",
    "Almost done! My tiny robot brain has a guess. ✨"
  ];
  let step=0;
  const fill=document.getElementById("loaderFill");
  const text=document.getElementById("loadingRemark");
  const title=document.getElementById("thinkingTitle");
  fill.style.width="0%";
  const timer=setInterval(()=>{
    step++;
    fill.style.width=`${step*25}%`;
    text.textContent=remarks[step-1];
    if(step===2) title.textContent="Comparing your answer pattern...";
    if(step===4){
      clearInterval(timer);
      setTimeout(()=>renderResult(predicted),500);
    }
  },850);
}

function renderResult(predicted){
  // Only now has the user completed the set, so advance the cycle for the next user.
  localStorage.setItem("aiGuessNextSet",String((setIndex+1)%questionSets.length));
  setBuddyFocus(false);
  const p=profiles[predicted.label];
  const vector=computeFeatureVector(answerLog);
  const signals=vector.slice(0,3);

  document.getElementById("resultIcon").textContent=p.icon;
  document.getElementById("resultTitle").textContent=p.name;
  document.getElementById("confidence").textContent=`${predicted.confidence}% Pattern Match`;
  document.getElementById("desc").textContent=p.desc;

  const signalsEl=document.getElementById("strongestSignals");
  if(signalsEl){
    signalsEl.innerHTML=signals.map(s=>`
      <div class="signal-row">
        <span class="signal-label">${s.meta.icon} ${s.meta.name}</span>
        <div class="signal-bar"><div class="signal-fill" style="width:${s.pct}%"></div></div>
        <span class="signal-pct">${s.pct}%</span>
      </div>`).join("");
  }

  document.getElementById("aiSummary").textContent=buildBuddyTake(predicted.label,vector);
  const whyEl=document.getElementById("whyGuessed");
  if(whyEl) whyEl.textContent=buildWhyAIGuessed(predicted.label,vector,answerLog);
  const clueEl=document.getElementById("interestingClue");
  if(clueEl) clueEl.textContent=buildInterestingClue(vector,answerLog);
  document.getElementById("remarkTitle").textContent=p.remark;
  document.getElementById("advice").textContent=buildTakeaway(predicted.label,vector);
  show("result");
}

function goHome(){
  if(transitionTimer) clearInterval(transitionTimer);
  transitionTimer=null;
  document.body.classList.remove("choice-focus");
  document.body.classList.remove("buddy-focus");
  answers=[];
  answerLog=[];
  index=0;
  const headerSet=document.getElementById("headerSet");
  if(headerSet) headerSet.textContent="AI PERSONALITY LAB";
  show("welcome");
}

function resetCycle(){
  localStorage.removeItem("aiGuessNextSet");
  goHome();
}


// Persistent Buddy Bot companion
(function(){
  const companion = document.getElementById('robotCompanion');
  const bubble = document.getElementById('robotBubble');
  if(!companion) return;

  window.showBuddy = function(message){
    companion.classList.add('active');
    if(message) bubble.innerHTML = message;
  };
  window.hideBuddy = function(){ companion.classList.remove('active'); };
  window.buddySay = function(message){ showBuddy(message); };

  // Observe common question/progress changes so Buddy stays with the user.
  const observer = new MutationObserver(() => {
    const visibleQuestion = document.querySelector('.question-screen.active, #questionScreen.active, [data-screen="question"].active');
    if(visibleQuestion) showBuddy();
  });
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style']});
})();
