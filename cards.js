const DEFAULT_CARDS = [
  {
    "front": "Make a choice",
    "back": "Give yourself genuine options. Pick the route that feels least demanding, most interesting, or simply possible right now.",
    "custom": false
  },
  {
    "front": "Remove the pressure",
    "back": "Drop the requirement to perform. Replace ‘I have to’ with ‘I could’, ‘I might’, or ‘I’m allowed not to’.",
    "custom": false
  },
  {
    "front": "Make the entry point tiny",
    "back": "Shrink the first action until it barely feels like starting: open the document, find the page, or read one sentence.",
    "custom": false
  },
  {
    "front": "Try a tiny timescale",
    "back": "Experiment for 2–5 minutes. You are not promising to continue when the time is up.",
    "custom": false
  },
  {
    "front": "Simplify",
    "back": "Remove decisions, materials, tabs, steps, or expectations until only the easiest next action remains.",
    "custom": false
  },
  {
    "front": "Prioritise one thing",
    "back": "Ignore the whole mountain for now. What is the one thing that matters most, or would make everything else easier?",
    "custom": false
  },
  {
    "front": "Make a deliberately bad first draft",
    "back": "Your first attempt is allowed to be rough, incomplete, wrong, ugly or badly phrased. It only needs to exist.",
    "custom": false
  },
  {
    "front": "Externalise your brain",
    "back": "Put reminders, instructions, questions, deadlines and next steps somewhere visible instead of holding them in working memory.",
    "custom": false
  },
  {
    "front": "Regulate before productivity",
    "back": "Before trying harder, change your state. Rest, eat, drink, stretch, walk, shower, use music, or find sensory comfort.",
    "custom": false
  },
  {
    "front": "Use a gentle transition",
    "back": "Don’t demand an instant switch. Give yourself a buffer, a transition cue, or an easy intermediate activity.",
    "custom": false
  },
  {
    "front": "Turn commands into invitations",
    "back": "Try: ‘I could explore some course material.’ ‘I wonder what I could get down on paper.’ ‘What would I actually like to engage with?’",
    "custom": false
  },
  {
    "front": "Preserve the right to stop",
    "back": "You can stop whenever you want. Beginning does not create an obligation to keep going.",
    "custom": false
  },
  {
    "front": "No commitment. Just investigate.",
    "back": "Have a little look. Open the notes. Browse the chapter. See what happens without promising to accomplish anything.",
    "custom": false
  },
  {
    "front": "Permission to do nothing",
    "back": "For the next 15 minutes, studying is completely optional. You may engage, ignore the materials, rest, doodle or do nothing.",
    "custom": false
  },
  {
    "front": "Read one paragraph",
    "back": "Not the chapter. Not the topic. Just one paragraph, with permission to stop afterwards.",
    "custom": false
  },
  {
    "front": "Watch something about it",
    "back": "Try a short explanatory video or another visual explanation instead of insisting on reading.",
    "custom": false
  },
  {
    "front": "Listen instead of read",
    "back": "Try a lecture recording, audio notes, or text-to-speech. Changing format still counts as engaging with the material.",
    "custom": false
  },
  {
    "front": "Browse, don’t study",
    "back": "Open the lecture slides, diagrams or notes and simply look through them. No requirement to remember anything.",
    "custom": false
  },
  {
    "front": "Ask three questions",
    "back": "Write three things you’re curious about, confused by, sceptical about, or would like explained.",
    "custom": false
  },
  {
    "front": "Find one interesting thing",
    "back": "Forget comprehensive coverage. Look for one surprising fact, example, argument or connection.",
    "custom": false
  },
  {
    "front": "Explain it to an imaginary student",
    "back": "Teach the idea aloud to someone who knows nothing about it. Notice where your explanation becomes uncertain.",
    "custom": false
  },
  {
    "front": "Highlight a mystery",
    "back": "Find one thing you don’t understand and mark it. Identifying the gap is useful work.",
    "custom": false
  },
  {
    "front": "Do one practice question",
    "back": "Pick a single question. Treat it as an experiment, not the beginning of a compulsory revision session.",
    "custom": false
  },
  {
    "front": "Swap obligation for curiosity",
    "back": "Instead of ‘What must I learn?’, ask ‘What could I investigate?’ Curiosity can be an alternative route into engagement.",
    "custom": false
  },
  {
    "front": "What’s weird about this subject?",
    "back": "Find the strangest result, assumption, exception, example or implication you can.",
    "custom": false
  },
  {
    "front": "What if this theory were wrong?",
    "back": "Look for what would change, what evidence challenges it, or what an opposing explanation might say.",
    "custom": false
  },
  {
    "front": "What don’t I understand yet?",
    "back": "Choose one point of confusion. You do not need to understand the entire topic at once.",
    "custom": false
  },
  {
    "front": "Can I find this in real life?",
    "back": "Look for an everyday, current, personal or concrete example of the idea.",
    "custom": false
  },
  {
    "front": "Argue against it",
    "back": "What is the strongest or most interesting argument against this theory, claim or interpretation?",
    "custom": false
  },
  {
    "front": "Explain it from zero",
    "back": "Could you explain the idea to someone with absolutely no background knowledge? Start with plain language.",
    "custom": false
  },
  {
    "front": "Build a study-location menu",
    "back": "List several possible environments: sofa, library, café, outdoors, standing desk, quiet room, shared study area. Choose rather than obey.",
    "custom": false
  },
  {
    "front": "Build a study-activity menu",
    "back": "Keep several routes available: read, listen, watch, draw, annotate, quiz yourself, talk aloud, research, or practise.",
    "custom": false
  },
  {
    "front": "Make the first step physical",
    "back": "Move before you think: put the book on the desk, plug in the laptop, find the headphones, pick up the pen, open the page.",
    "custom": false
  },
  {
    "front": "Prepare a staging area",
    "back": "Make the next action obvious before you stop: leave the textbook open, notes ready, webpage open, and a specific next-step note visible.",
    "custom": false
  },
  {
    "front": "Leave breadcrumbs for future you",
    "back": "Don’t write ‘continue studying’. Write the exact next action, such as ‘read the next two paragraphs and find the definition’.",
    "custom": false
  },
  {
    "front": "Use body doubling",
    "back": "Work near someone else without turning them into a supervisor. Try a friend, café, library, quiet video call or virtual co-working session.",
    "custom": false
  },
  {
    "front": "Change your physical state",
    "back": "Try movement as an entry point: walk while listening, stand to read, pace while thinking, or use a whiteboard.",
    "custom": false
  },
  {
    "front": "Try a micro-session",
    "back": "Work for only 2–5 minutes if that feels manageable. Continuing is optional.",
    "custom": false
  },
  {
    "front": "Try an open-ended session",
    "back": "Start without deciding how long you have to continue. Check in with yourself later.",
    "custom": false
  },
  {
    "front": "Stop at a natural boundary",
    "back": "Let one paragraph, one video, one question or one small activity be a complete session.",
    "custom": false
  },
  {
    "front": "Reverse Pomodoro",
    "back": "Take the break first. Regulate or rest, then see whether a short burst of engagement feels possible.",
    "custom": false
  },
  {
    "front": "Choose an activity, not a duration",
    "back": "Work until one small, concrete activity is complete rather than committing to a block of time.",
    "custom": false
  },
  {
    "front": "Bribe your brain gently",
    "back": "What would make this activity nicer or easier to approach: a favourite drink, music, company, movement, novelty or comfort?",
    "custom": false
  },
  {
    "front": "Capacity check",
    "back": "What looks like procrastination can sometimes mean your available capacity is already exhausted. Consider whether recovery is the useful next step.",
    "custom": false
  },
  {
    "front": "Rest can support engagement",
    "back": "Rest is not automatically avoidance. Sometimes genuine recovery is what makes later engagement possible.",
    "custom": false
  },
  {
    "front": "This moment is a fresh start",
    "back": "You do not have to carry the morning, yesterday or last week into this attempt. Begin from where you are now.",
    "custom": false
  },
  {
    "front": "Separate the learning activity",
    "back": "Choose the actual cognitive job: reading, understanding, remembering, revising, planning, researching, note-taking or exam practice.",
    "custom": false
  },
  {
    "front": "Reading feels impossible? Listen.",
    "back": "Use text-to-speech or audio when visual reading is creating too much friction.",
    "custom": false
  },
  {
    "front": "Understanding feels impossible? Watch.",
    "back": "Try an explanatory video, diagram or visual walkthrough instead of rereading the same text.",
    "custom": false
  },
  {
    "front": "Remembering? Make a few flashcards.",
    "back": "Create only a small handful. You do not need to transform the whole module into cards.",
    "custom": false
  },
  {
    "front": "Revising? Retrieve, don’t reread.",
    "back": "Answer a question or explain a concept without looking at your notes, then check what you missed.",
    "custom": false
  },
  {
    "front": "Essay planning? Talk first.",
    "back": "Speak your ideas into a voice recorder or speech-to-text tool. Turn useful pieces into an outline afterwards.",
    "custom": false
  },
  {
    "front": "Research? Find one paper.",
    "back": "Your task is not ‘research the assignment’. Find one potentially interesting or useful source.",
    "custom": false
  },
  {
    "front": "Note-taking? Annotate what exists.",
    "back": "Add comments, questions or highlights to lecture slides instead of creating perfect notes from scratch.",
    "custom": false
  },
  {
    "front": "Exam prep? Explain one concept aloud.",
    "back": "Pick one idea and teach it verbally. No full revision session required.",
    "custom": false
  },
  {
    "front": "Switch activities when stuck",
    "back": "Difficulty with one format does not mean studying is over. Change from reading to listening, drawing, speaking, testing or researching.",
    "custom": false
  },
  {
    "front": "Minimum viable studying",
    "back": "Choose today’s level: Sandbox for very low capacity, Average for moderate engagement, or Beast for high-capacity work. Every level counts.",
    "custom": false
  },
  {
    "front": "Use active learning",
    "back": "Ask questions, explain aloud, draw diagrams, make mind maps, use flashcards, test yourself, compare theories or teach someone else.",
    "custom": false
  },
  {
    "front": "Friendly competition",
    "back": "If competition energises you, use a willing study buddy for a light-hearted challenge. Keep it playful rather than pressurising.",
    "custom": false
  },
  {
    "front": "Secret Study Rival",
    "back": "Invent a harmless imaginary rival and turn studying into a game. The aim is stimulation, not self-criticism.",
    "custom": false
  },
  {
    "front": "Study incorrectly on purpose",
    "back": "Make ugly notes. Use bullet points. Leave gaps. Misunderstand things temporarily. Create the incomplete version first.",
    "custom": false
  },
  {
    "front": "Create the Hell No! version.",
    "back": "Rainbow background. Dinosaur border. Comic Sans. Inexplicable references to Stranger Things, and inappropriate rap lyrics. Go wild. The first draft is just for you. Just remember to edit it thoroughly...",
    "custom": false
  },
  {
    "front": "The first attempt only needs to exist",
    "back": "Improvement belongs to later. Right now, existence beats quality.",
    "custom": false
  },
  {
    "front": "Add stimulation",
    "back": "Experiment with background music, colourful stationery, visual explanations, talking aloud, quizzes, novelty or switching activity types.",
    "custom": false
  },
  {
    "front": "Reverse scheduling",
    "back": "Instead of deciding when you must start, decide when you’d like to have an opportunity to engage.",
    "custom": false
  },
  {
    "front": "Use a three-choice menu",
    "back": "Keep three possible study activities available and choose whichever feels least objectionable right now.",
    "custom": false
  },
  {
    "front": "Pair the task with something pleasant",
    "back": "Combine an unappealing activity with a favourite drink, comfortable setting, music, movement or other supportive stimulus.",
    "custom": false
  },
  {
    "front": "Inject novelty",
    "back": "Change the location, stationery, format, resource or method when an activity starts to feel stale.",
    "custom": false
  },
  {
    "front": "Use supportive accountability",
    "back": "Arrange a friendly check-in with someone who will not pressure, judge or supervise you.",
    "custom": false
  },
  {
    "front": "Set real fake deadlines.",
    "back": "You’re not fooled by self-imposed deadlines. Send that first draft to someone by an agreed date so you don’t have to pull an all-nighter for the real deadline.",
    "custom": false
  },
  {
    "front": "Follow your interest first",
    "back": "Begin with whichever part of the subject genuinely catches your attention, even if it isn’t the official beginning.",
    "custom": false
  },
  {
    "front": "Prepare before you need to perform",
    "back": "Make materials easy to access in advance so starting later requires fewer decisions and less searching.",
    "custom": false
  },
  {
    "front": "Protect transition buffers",
    "back": "Leave space between activities. You are not required to switch instantly from resting, travelling, eating or socialising into focused work.",
    "custom": false
  },
  {
    "front": "Protect demand-free recovery",
    "back": "Deliberately keep some time in which you are not expected to achieve, improve or catch up.",
    "custom": false
  },
  {
    "front": "Use voice notes",
    "back": "Talk through ideas rather than forcing everything through writing. Organise the useful material afterwards if needed.",
    "custom": false
  },
  {
    "front": "Work with your actual energy",
    "back": "Choose the format, intensity and environment that fit the capacity you have today, not the capacity you think you should have.",
    "custom": false
  },
  {
    "front": "Start with what matters now",
    "back": "You do not have to catch up on everything before moving forward. Choose the most useful current priority.",
    "custom": false
  },
  {
    "front": "Choose an activity, not a target",
    "back": "Pick something you can engage with, rather than setting an outcome you must achieve.",
    "custom": false
  },
  {
    "front": "Recognise engagement as progress",
    "back": "Opening, exploring, questioning, listening, annotating or attempting are all forms of progress, even when little gets completed.",
    "custom": false
  },
  {
    "front": "Create the Defiant version",
    "back": "How would you do this if you refused to follow the expected method? Try the unconventional route that preserves your autonomy.",
    "custom": false
  },
  {
    "front": "Use an Alter Ego",
    "back": "Temporarily approach the task as a character, detective, lecturer, critic or researcher. Let the role change how the task feels.",
    "custom": false
  },
  {
    "front": "Speed Run",
    "back": "How long should it take to do this? Challenge yourself to do it in half the time. Set a timer and Go!",
    "custom": false
  },
  {
   "front": "Be a Hero",
    "back": "You are the Main Character. You can do Hard Things. Tough it out. Bit by bit, 30 seconds at a time if you have to. Roar. Hurl yourself at it. You got this. You are a Hero.",
    "custom": false
  },
  {
    "front": "Fuel",
    "back": "Have you eaten today? Drunk enough water? If you're starving and dehydrated, your brain isn't going to work properly",
    "custom": false
  },
  {
    "front": "But I'm bored...",
    "back": "If you're bored, make it harder. Do it faster, do it in a different language, take it to the next level, rewrite the textbook, illustrate the slides, do it standing on one leg",
  },
  {
    "front": "Stop fighting it",
    "back": "Instead of fighting your brain and trying/failing to push through in a white knuckle hell ride, try asking your brain what it wants. What does it need in order to make this happen?",
  }
];
