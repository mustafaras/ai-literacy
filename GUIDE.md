# User guide

## Flow
Every scene follows the same order:

1. **Question.** It stays on screen for a few seconds while the tiles draw the section's equation live. Press `→` to move on without waiting.
2. **Scene.** Each `→` moves one step. Scenes with a formula show it at the bottom, with the numbers filled in and the symbols explained.
3. **Science page.** Expressions that build on each other, an everyday example, the limits of the display and the source. `B` skips these pages for the whole presentation.

At the end of the last scene `→` opens the question screen; the display stays alive while you talk with the audience.

Each new section opens with a full-screen cover, which waits until you move on.

## Preparing the class
1. Download `Genesis_V9_Sunum_offline.html` from the [releases page](https://github.com/mustafaras/ai-literacy/releases) and copy it to the computer you will present from.
2. Open it in Chrome or Edge and press `F` for full screen.
3. Try a few scenes on that computer and projector beforehand. If it is slow, add `?az-hareket` (reduced motion) to the end of the address; if 3D does not open at all, add `?2d`.
4. Hand out the `sample-files` folder to participants.
5. For a short presentation, turn the science pages off with `B`. Your choice is remembered.

## Keys
| Key | Action |
|---|---|
| → or Space | Next step |
| ← | Previous step |
| PageDown / PageUp | Next / previous scene |
| Home / End | First / last scene |
| B | Show or skip the science pages |
| N or a digit | Scene finder: go to a scene by number or word, choose a route |
| G | Break and question screen: the tiles draw the seven equations in turn. The same key, Esc or the arrows close it |
| T | Theme: Light → Dark → Emerald |
| F | Full screen |
| P | Pause, resume: scene, music and countdown stop together. The ❚❚ button in the bottom bar does the same |
| W | Presenter view: a second window with notes, the next scene and the time left |
| O | Autoplay |
| S | Narrator, reads the lesson aloud (Turkish version only) |
| M | Quiet background music and transition effects. The music is composed live and does not loop |

**Going to a particular scene:** press `N` or simply type the scene number, then Enter. Words work too, such as “false alarm”. You can also click the counter or the progress line. To open a scene by address, add `#48-1`: the first step of scene 48.

**Theme:** it can also be chosen at the bottom right and is remembered. To open with a particular theme add `?tema=acik` (light), `?tema=koyu` (dark) or `?tema=forge` (emerald). Use the light theme in a bright room.

## Audience questions, peaks and the card
- Once per section the scene stops and asks the audience a question with three options (scenes 8, 33, 48, 83, 92, 116, 159). `→` shows the answer, `←` closes the question.
- In scenes 1, 33, 48, 52 and 164 secondary text fades for a few seconds, the camera moves in and the music rises. Stay silent there too.
- The “Three habits” card is `kart/en/kart.pdf` (A5). The QR code on the final “Your questions” screen opens the card and the course files on a phone.

## Language
The **TR · EN · DE** buttons at the top right change the language; the page reopens on the same scene and your choice is remembered. To open in a particular language add `?dil=en`, `?dil=de` or `?dil=tr` to the end of the address. Join several options with `&`: `?dil=en&tema=koyu`.

- The small sample model was trained on Turkish sentences. In the other languages its words appear in translation; the numbers are the same.
- The sample files exist in three languages: `ornek-dosyalar`, `sample-files`, `beispieldateien`. The records and totals are the same.

## On a phone
- **Holding it sideways works best:** you see the same layout as on a computer.
- **Held upright,** the object is at the top and the text below; the text scrolls down.
- Swiping left or right moves one step forward or back. The arrows at the bottom do the same.
- The three coloured dots at the bottom right change the theme.

<!-- otomatik: node tools/belge.mjs yazar, elle değiştirmeyin -->
## Sections
| Section | Scenes |
|---|---|
| Foundations | 1–14 |
| Learning | 15–38 |
| Language model | 39–69 |
| Risks | 70–86 |
| Choosing a model | 87–101 |
| Managing tools | 102–142 |
| At work | 143–164 |

## Ready-made routes
164 scenes are too many for one session.

- **For everyone, 45 minutes** (science pages off): 1, 3, 4, 7, 14, 39, 42, 48, 55, 70, 75, 80, 81, 83, 86, 90, 144, 145, 149, 159, 162, 164.
- **For managers, 40 minutes** (science pages off): 1, 14, 70, 72, 73, 76, 77, 82, 83, 90, 92, 98, 100, 158, 159, 160, 161, 164.
- **Tools class, 60 minutes:** 1, 87, 90, 91, 94, 164 and 102–139.
- **Science class, 90 minutes** (science pages on): 1, 7, 8, 9, 16, 17, 18, 19, 25, 26, 32, 33, 34, 35, 36, 43, 44, 48, 51, 54, 55, 57, 64, 67, 73, 76, 84, 89, 157, 158, 160, 164.
- **Full course, 7 sessions:** one section per session.

To choose a route in the presentation, press `N` or add `?yol=herkes` (everyone), `?yol=yonetici` (managers), `?yol=arac` (tools) or `?yol=bilim` (science) to the address; the arrow keys then visit only those scenes.

The times are estimates; adjust them to your own pace after the first class.

The tool screens are not live: they need no internet, account or installation. Each key press plays one step, and the back key rewinds it.

## All scenes
### Foundations
| No. | Scene | Question it answers |
|---|---|---|
| 1 | For beginners · AI Literacy | — |
| 2 | Eighty years, nine milestones | When was this idea born? |
| 3 | Four names, one inside another | Do all these names mean the same thing? |
| 4 | Rule or learning? | How does a machine know what to do? |
| 5 | The first program that talked without understanding | Can rules alone hold a conversation? |
| 6 | When does a neuron say “yes”? | What inspired machines that learn? |
| 7 | The artificial neuron | How was that cell put on paper? |
| 8 | One line is not enough | Can one neuron solve any problem? |
| 9 | Without a curve, a network is a single layer | Why does stacking layers help? |
| 10 | When neurons become a network | And if many neurons join up? |
| 11 | A picture is a table of numbers | How do you feed a picture to a network? |
| 12 | A small window looking for edges | How do you find an edge among all these numbers? |
| 13 | The idea that led to a Nobel Prize | Can a network complete a missing shape? |
| 14 | What is a model? | So what exactly is a model? |

### Learning
| No. | Scene | Question it answers |
|---|---|---|
| 15 | One error, one correction | How is a single number corrected? |
| 16 | Learning is walking downhill | With two settings, which way do you go? |
| 17 | How big should a step be? | Can we get downhill faster? |
| 18 | Building speed in a narrow valley | What if the valley is long and narrow? |
| 19 | The error walks backwards | How do you find the culprit among thousands of weights? |
| 20 | We really trained a model | What if we do this hundreds of times? |
| 21 | Bigger, or better read? | Is growing bigger enough to get better? |
| 22 | How many operations to train a model? | What does all this learning add up to? |
| 23 | Do not show the exam in advance | How do we test what it learned? |
| 24 | Memorising is not learning | Is full marks in training a good thing? |
| 25 | Between too simple and too complex | How complex a model is enough? |
| 26 | A reward for simplicity | Can we prevent memorising from the start? |
| 27 | Grouping without being told | What can be learned with no right answers? |
| 28 | Learning by reward | Can you teach with reward alone? |
| 29 | A decision in two questions | Is there a method that shows its reasoning? |
| 30 | Same summary, four different stories | Can we trust summary numbers? |
| 31 | How many samples are enough? | When can you trust an average? |
| 32 | As evidence arrives, belief changes | How sure can we be with little data? |
| 33 | 90% accurate, yet most alarms are wrong | What does 90% accuracy really mean? |
| 34 | Every catch costs a false alarm | What do we win and lose by moving the threshold? |
| 35 | Uncertainty can be measured | Does uncertainty have a unit? |
| 36 | How different are two distributions? | How is the gap between guess and truth measured? |
| 37 | From a general model to one fit for work | How does a general model come to fit our work? |
| 38 | Adapting without changing the whole model | Must everything change to adapt a model? |

### Language model
| No. | Scene | Question it answers |
|---|---|---|
| 39 | Text is split into pieces | How does a model see a sentence? |
| 40 | Letters become bytes first | How are letters stored in a machine? |
| 41 | A few words make up half the text | Does every word occur equally often? |
| 42 | If you look only at the last word | Can we find the next word by counting? |
| 43 | Every word has an address | Can the meaning of a word be numbers? |
| 44 | Closeness is the angle between | How do you measure how close two meanings are? |
| 45 | Position has a signature too | Where does word order come from? |
| 46 | The signature tells distance too | Do signatures reveal the distance between words? |
| 47 | Matrix multiplication: how one cell is made | How do these numbers affect one another? |
| 48 | Attention: whom to listen to? | Which word should a word look at? |
| 49 | Four different looks at one sentence | Is one look enough? |
| 50 | Why is long text expensive? | What does it cost if all look at all? |
| 51 | Transformer block: a main road and two detours | Where does information go after attention? |
| 52 | Let us open the black box | Can we see all the parts together? |
| 53 | The raw score behind a decision | Which numbers produce the final decision? |
| 54 | How does a score become a share? | How does a raw score become a percentage? |
| 55 | The likeliest, or the one drawn? | Does the highest score always win? |
| 56 | Clearing weak candidates off the table | How are nonsense words weeded out? |
| 57 | How many options was the model torn between? | How undecided is the model really? |
| 58 | A sentence, one piece at a time | How do you get from a word to a sentence? |
| 59 | Five answers, one vote | Does asking five times help? |
| 60 | One word, two different paths | How much does context change a word? |
| 61 | Testing the black box by experiment | How do we prove why it decided? |
| 62 | Do not do the same sum twice | Why do long answers cost more? |
| 63 | Not everyone, just the two experts needed | Does the whole model run for every question? |
| 64 | Shrinking numbers by rounding | Does a large model fit on a small machine? |
| 65 | Find the document first, then answer | How does the model use our document? |
| 66 | A picture becomes numbers too | Can the same machine read pictures? |
| 67 | Spoiling a picture on purpose | Why spoil things to learn to create? |
| 68 | From noise to image | And how does it make a picture? |
| 69 | The model’s desk | How much can it keep in mind in one session? |

### Risks
| No. | Scene | Question it answers |
|---|---|---|
| 70 | Fluent but wrong | Is a fluent answer a correct one? |
| 71 | Small errors grow in long work | What does a small error do in long work? |
| 72 | A confident voice is not a correct one | If it sounds sure, should we believe it? |
| 73 | 75% right, but out of how many? | Does the same percentage mean the same trust? |
| 74 | The page that gets lost in a long document | Does it read all of a long document? |
| 75 | Same number, two impressions | Can a true number mislead us? |
| 76 | The total is right, the conclusion backwards | Can a total point us the wrong way? |
| 77 | Unfairness in the data passes into the answer | Where does past injustice go? |
| 78 | A copy of a copy | What if we train on artificial data? |
| 79 | Whichever way the wind blows | Is it telling us what we want to hear? |
| 80 | The command hidden in a document | Can a document it reads give it orders? |
| 81 | A familiar voice is not proof | Is that familiar voice really them? |
| 82 | Never hand over data that is not needed | Which information should I give it? |
| 83 | Three facts, one person | Does deleting the name hide the person? |
| 84 | Blurring a number a little | Can we publish the number and protect the person? |
| 85 | Every answer uses electricity | Does an answer cost the environment? |
| 86 | A lovely report, a wrong total | So what should we trust? |

### Choosing a model
| No. | Scene | Question it answers |
|---|---|---|
| 87 | If the model is the engine, where is the car? | Am I using a model or a tool? |
| 88 | Sixty-four hands at once | How is so much computing done in an instant? |
| 89 | Why don’t a thousand processors run a thousand times faster? | Are more processors always faster? |
| 90 | Weigh the job first, then choose the model | Where do you start when choosing a model? |
| 91 | Three separate dials | Which settings do I control? |
| 92 | Same job, an 80-fold difference | How much does the price of one job vary? |
| 93 | Cheap first, dear if needed | Can it be both cheap and good? |
| 94 | Split a big job and give each part to the right hand | Can one job be split among models? |
| 95 | How do you read a league table? | What does the league table tell me? |
| 96 | Is there something better for the same price? | How do I read price and score together? |
| 97 | New version, old exam | Is the new version better at our work too? |
| 98 | From 9 to 11. Could it be luck? | Is this gain real or chance? |
| 99 | What is a downloadable model? | Can I run a model on my own computer? |
| 100 | Where does my data go? | Where does what I type go? |
| 101 | Which tool for which job? | In the end: which one for which job? |

### Managing tools
| No. | Scene | Question it answers |
|---|---|---|
| 102 | Four doors, one model | Where do I reach a model from? |
| 103 | Chat or project? | A new chat for every job? |
| 104 | Three choices before you start the desktop app | What do I decide when setting up the app? |
| 105 | Does work stop when you close the lid? | Does work go on when I close the lid? |
| 106 | Two jobs, two sessions | Can I run two jobs at once? |
| 107 | A summary ready before you arrive | Can work start before I arrive? |
| 108 | Using the screen is the last resort | Can the agent use my screen as I do? |
| 109 | One folder, one job’s memory | How does the agent find my files? |
| 110 | “Be careful” is not a rule | How do I tell it my rules? |
| 111 | On the same screen as your files | Can I see document and agent together? |
| 112 | Read the plan first, then say “go” | Can I see what it will do beforehand? |
| 113 | Point to the line instead of “look there” | How do I show exactly what I mean? |
| 114 | Do not describe the error, show it | How do I explain an error to it? |
| 115 | The old macro nobody dares touch | How do I take over an old macro without breaking it? |
| 116 | Read both lines before you accept | How do I check what it changed? |
| 117 | Write corrections on the line itself | How do I pass on several corrections? |
| 118 | Same job, four degrees of freedom | How much freedom should I give it? |
| 119 | Undo has limits too | If it goes wrong can I go back? |
| 120 | Your first session on the command line | How do you open the command line? |
| 121 | Six commands cover most of the work | Which commands are enough to know? |
| 122 | Six shortcuts that keep you in the flow | How do I step in while it works? |
| 123 | From screenshot to table | What if all I have is a screenshot? |
| 124 | Summarising is one thing, clearing another | What do I do when a session fills up? |
| 125 | Which command would you say “yes” to? | Which permission deserves a “yes”? |
| 126 | Set up once, run every month | How do I set up a monthly job? |
| 127 | A written rule is one thing, a lock another | Does my written rule really stop it? |
| 128 | Not a request but a lock: the hook | How do I stop it forgetting the rule? |
| 129 | The mode that runs without asking | Can it run without me watching? |
| 130 | Forty files, one line | How do I do one job on forty files? |
| 131 | Explaining it a third time? Write it down | Must I explain the same thing every time? |
| 132 | Four words, four different jobs | Tool, skill, agent: what is the difference? |
| 133 | The model does not do it, it fills in a form | How does a model use a tool? |
| 134 | Try, look, correct | What if the first try fails? |
| 135 | When does splitting the work pay off? | Can big work be shared among helpers? |
| 136 | Four questions when it gets stuck | Where do I look when it gets stuck? |
| 137 | “I did it” is not proof | Should I believe it when it says “done”? |
| 138 | One writes, the other checks | How do I use two tools together? |
| 139 | The chat ends, the work remains | What is left when the session closes? |
| 140 | Six ready jobs for the desktop app | What can I start with on the desktop tomorrow? |
| 141 | Six ready jobs for the IDE | I don’t write code; is an IDE any use to me? |
| 142 | Six ready jobs for the command line | What should I try first on the command line? |

### At work
| No. | Scene | Question it answers |
|---|---|---|
| 143 | Five teams, similar work | Whose work does this help at work? |
| 144 | A good request stands on four legs | How do you write a good request? |
| 145 | Filter, sort and check open requests | First job: what do open requests add up to? |
| 146 | Where are the missing 270 lira? | Why don’t the two lists match? |
| 147 | Which of sixty payments should you look at? | Which payment should I look at first? |
| 148 | Cleaning is not deleting | How do I fix a faulty table without deleting? |
| 149 | Which page is your answer on? | Can it also show where the answer is? |
| 150 | One word changes the deadline | What changed between two versions? |
| 151 | Split one sentence into three | Will the reader understand this letter? |
| 152 | The draft from the model, the signature from you | Can I leave official letters to it? |
| 153 | The message to the right desk | Should it send messages to the right team? |
| 154 | A briefing note from real data | What can I read from a real budget? |
| 155 | How many requests next month? | Can I foresee next month? |
| 156 | Same stops, a third of the distance | Can the same stops be reached by a shorter route? |
| 157 | Why does a queue suddenly explode? | Why does a counter suddenly jam? |
| 158 | Cost sets the threshold | Who sets the alarm threshold, and by what? |
| 159 | Count the checking in your savings | Did I really save time? |
| 160 | Which work needs checking one by one? | Must I read every output? |
| 161 | Six stops from request to approval | How do all the steps flow together? |
| 162 | Solve a job in ten minutes | Can you do it now? |
| 163 | A sky map of the course | Which road did we take today? |
| 164 | Keep the decision yours | Who has the last word? |

## Abbreviations
| Short | In full | Meaning |
|---|---|---|
| AI | Artificial Intelligence | artificial intelligence |
| API | Application Programming Interface | the door through which programs reach the model |
| CLI | Command-Line Interface | command line |
| CSV | Comma-Separated Values | plain table file separated by commas |
| FFN | Feed-Forward Network | feed-forward layer |
| FTC | Federal Trade Commission | US consumer protection agency |
| GB | gigabayt | gigabyte, about a billion bytes |
| GELU | Gaussian Error Linear Unit | activation curve with a soft corner |
| GPT | Generative Pre-trained Transformer | pre-trained Transformer that generates text |
| ID | identity | record number |
| IDE | Integrated Development Environment | program showing files, code and agent together |
| IEA | International Energy Agency | intergovernmental energy body |
| JSON | JavaScript Object Notation | plain data format that programs read |
| KL | Kullback–Leibler | measure of how far two distributions differ |
| KVKK | Kişisel Verilerin Korunması Kanunu | Türkiye’s Personal Data Protection Law, and the authority that enforces it |
| LoRA | Low-Rank Adaptation | adapting with two thin tables |
| MCP | Model Context Protocol | shared rule for connecting models to outside tools |
| NIST | National Institute of Standards and Technology | US standards institute |
| PDF | Portable Document Format | document that looks the same everywhere |
| PUE | Power Usage Effectiveness | a data centre’s total power over its server power |
| ReLU | Rectified Linear Unit | activation curve that sets negatives to zero |
| ROC | Receiver Operating Characteristic | hits and false alarms at every threshold |
| AUC | Area Under the Curve | area under the curve; 0.5 is a coin toss, 1 is perfect |
| SNR | Signal-to-Noise Ratio | signal compared with noise |
| TL | Türk lirası | Turkish lira |
| UTF-8 | Unicode Transformation Format, 8 bit | shared table that turns letters into bytes |
| VS Code | Visual Studio Code | Microsoft’s free code editor |
| XOR | exclusive or | “one or the other, not both” |

<!-- /otomatik -->

## The ten-minute task
Its scene number is in the list above, in the row “Solve a job in ten minutes”.

1. **3 minutes, ask:** have participants write a request for `requests.csv` with aim, context, limits and output.
2. **4 minutes, calculate:** in Excel filter Status = Open, sort by date and add up the amounts: `=SUMIF(D2:D6,"Open",C2:C6)`.
3. **3 minutes, verify:** T-102, T-103, T-104; 3 records, 750 TL.
4. **Extra:** in `quality_error.csv` T-202 appears twice and T-203 has no amount. The total is not finalised and no row is deleted.

Do not let anyone use real or personal data.

If Excel shows a whole row in one cell, import the file with Data > From Text/CSV and choose the comma as the separator.

## Ready requests
Eighteen requests to copy for the desktop app, the IDE and the command line: `sample-files/ready-requests.md`. You can hand them out to participants.

## Keeping it up to date
- **Model names, prices and scores** are from 27.12.2026. When they change, update the `FIYAT`, `ENDEKS` and `BOYUT` tables in `src/deney.ts` and rebuild.
- **If a text changes,** update its English and German in `src/dil/ceviri.json`; `node tools/dil.mjs en` lists what is missing, and the tests warn too.
- **If the scene order changes,** `node tools/belge.mjs` renews all the numbers in this guide.
