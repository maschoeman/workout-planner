/* Exercise content: extra exercises, how-to steps, stretches and ready-made routines. Data only. */
var Library = (() => {
  // Same columns as RAW in engine.js, then the drawing: pose | what is held | what is around.
  const MORE = `
pause-squat|Barbell pause squat|squat|Quads|bar+rack|3|ckl|Stay tight in the pause, no bouncing.|squatBack|bar|rack
bar-box-squat|Barbell box squat|squat|Quads|bar+rack+box|2|ckl|Touch the box softly and keep your back tight.|squatBoxBack|bar|chair
db-front-squat|Dumbbell front squat|squat|Quads|db|2|ck|Rest one end of each dumbbell on your shoulders.|squatFront|db
kb-front-squat|Kettlebell front squat|squat|Quads|kb|2|ck|Elbows tucked, forearms upright, stay tall.|squatFront|kb
land-squat|Landmine squat|squat|Quads|bar+land|1|c|Hold the end of the bar at your chest and sit back a little.|squatChest||land
plate-squat|Plate goblet squat|squat|Quads|plate|1|ck|Hug the plate to your chest and stay upright.|squatChest|plate
cyclist-squat|Heels-raised squat|squat|Quads|plate|1|cbk|Heels on a plate, knees travel forward, chest up.|squatFree
tempo-goblet|Slow goblet squat|squat|Quads|db/kb|1|ck|Four slow seconds on the way down.|squatChest|db
jump-squat|Jump squat|squat|Quads||2|cbk|Land softly and reset before the next jump.|jump
bar-split|Barbell split squat|lunge|Quads|bar+rack|2|cukl|Feet hip-width apart, drop straight down.|lungeBack|bar|rack
bar-revlunge|Barbell reverse lunge|lunge|Quads|bar+rack|2|cukl|Step back under control, front heel stays down.|lungeBack|bar|rack
bar-stepup|Barbell step-up|lunge|Glutes|bar+rack+box|3|cukl|Pick a height that keeps your hips level.|stepBack|bar|box
db-walk-lunge|Dumbbell walking lunge|lunge|Quads|db|2|cuk|Long, quiet steps with a tall chest.|lungeSide|db
db-split|Dumbbell split squat|lunge|Quads|db|1|cuk|Feet stay planted, the back knee drops straight down.|lungeSide|db
walk-lunge|Walking lunge|lunge|Quads||1|cbuk|Push through the front heel into the next step.|lungeFree
rev-lunge|Reverse lunge|lunge|Quads||1|cbu|Step back softly, front shin nearly upright.|lungeFree
trx-lunge|Suspension reverse lunge|lunge|Quads|trx|1|cbuk|Use the straps for balance, not to pull yourself up.|squatStrap||strap:160,4
kb-stepup|Kettlebell step-up|lunge|Glutes|kb+box/bench|1|cuk|Stand all the way up before you step down.|step|kb|box
sumo-dead|Sumo deadlift|hinge|Glutes|bar|2|cl|Wide stance, knees out, chest tall.|dead|bar
stiff-dead|Stiff-leg deadlift|hinge|Hamstrings|bar|3|cl|Knees nearly straight, back flat, stop at the stretch.|rdl|bar
good-morning|Barbell good morning|hinge|Hamstrings|bar+rack|3|cl|Start light. Push your hips back with a flat back.|hingeBack|bar|rack
trap-rdl|Trap bar Romanian deadlift|hinge|Hamstrings|trap|2|cl|Handles close to your legs, hips back.|rdl|bar
db-dead|Dumbbell deadlift|hinge|Hamstrings|db|1|cl|Dumbbells beside your feet, push the floor away.|trap|db
db-sumo|Dumbbell sumo squat|squat|Glutes|db|1|c|Wide stance, one dumbbell hangs between your legs.|trap|db
db-slrdl|Dumbbell single-leg deadlift|hinge|Hamstrings|db|2|cu|Hips level, long back leg.|slrdl|db
kb-slrdl|Kettlebell single-leg deadlift|hinge|Hamstrings|kb|2|cu|Hold the bell in the hand opposite the standing leg.|slrdl|kb
kb-rdl|Kettlebell Romanian deadlift|hinge|Hamstrings|kb|1|cl|Bell close to your legs, hips back.|rdl|kb
cable-rdl|Cable Romanian deadlift|hinge|Hamstrings|cable|1|c|Face the pulley and let it pull your hips into the hinge.|rdl||cable:188,138
band-gm|Banded good morning|hinge|Hamstrings|band|1|c|Band under your feet and behind your neck, hips back.|hingeBack||band:100,143
db-swing|Dumbbell swing|hinge|Glutes|db|1|cl|Hold one end, snap your hips.|swing|db
hip-hinge|Bodyweight good morning|hinge|Hamstrings||1|b|Hands behind your head, push your hips to the wall behind you.|hingeBack
smith-rdl|Smith machine Romanian deadlift|hinge|Hamstrings|smith|1|cl|Bar brushes your thighs all the way.|rdl|bar|rail
bar-bridge|Barbell glute bridge|glute|Glutes|bar|1|c|Pad the bar and pause at the top.|bridge|hipbar|mat
db-bridge|Dumbbell glute bridge|glute|Glutes|db|1|c|Hold the dumbbell still on your hips.|bridge|hipdb|mat
sl-thrust|Single-leg hip thrust|glute|Glutes|bench/box|2|bu|Shoulders on the bench, hips stay level.|thrust||backbench
smith-thrust|Smith machine hip thrust|glute|Glutes|smith+bench|1|c|Pad the bar, tuck your chin, squeeze at the top.|thrust|hipbar|backbench
frog-pump|Frog pump|glute|Glutes||1|b|Soles together, knees wide, short strong squeezes.|bridge||mat
donkey-kick|Donkey kick|glute|Glutes||1|bu|Push your heel to the ceiling without arching.|birddog||mat
band-kick|Banded kickback|glute|Glutes|mini|1|bu|Loop at your ankles, sweep back slowly.|kick
clam|Banded clamshell|glute|Glutes|mini|1|bu|Heels together, open the top knee, hips still.|F.abduct
nordic|Nordic curl, slow lower|ham|Hamstrings||3|b|Anchor your heels firmly and lower as slowly as you can.|nordic||mat
db-legcurl|Dumbbell leg curl|ham|Hamstrings|db+bench|2||Grip the dumbbell between your feet, lower slowly.|pronecurl||pronebench
adductor|Hip adduction machine|adduct|Inner thighs|adductm|1||Squeeze in, pause, return slowly.|F.adduct||frontseat
sumo-body|Wide-stance squat|squat|Quads||1|cb|Toes out, knees follow your toes.|squatFree
step-down|Slow step-down|quadiso|Quads|box|1|bu|Lower one heel to the floor over three seconds.|step||box
sl-ext|Single-leg extension|quadiso|Quads|legext|1|ku|Lighter than you think. Pause at the top.|legext||legseat
sl-calf|Single-leg calf raise|calf|Calves||2|bu|Touch a wall for balance only.|calf
bar-calf|Barbell calf raise|calf|Calves|bar+rack|2||Slow and tall, no knee bend.|calf|backbar|rack
kb-calf|Kettlebell calf raise|calf|Calves|kb|1||Pause at the top of every rep.|calf|kb
press-calf|Leg press calf raise|calf|Calves|legpress|1||Knees soft, press through the balls of your feet.|presscalf||legpress
tib-raise|Wall shin raise|calf|Calves||1|b|Back on the wall, pull your toes up high.|tib||wall
pause-bench|Paused bench press|hpush|Chest|bar+rack+bench|3|cs|One still second on the chest, then drive.|bench|bar|flat
bar-floor|Barbell floor press|hpush|Chest|bar+rack|2|c|Upper arms rest on the floor for a moment.|floor|bar|mat
neutral-bench|Palms-in dumbbell press|hpush|Chest|db+bench/incl|1|c|Palms face each other, elbows close to your sides.|bench|db|flat
squeeze-press|Dumbbell squeeze press|hpush|Chest|db+bench/incl|1|c|Press the dumbbells together the whole time.|bench|db|flat
kb-floor|Kettlebell floor press|hpush|Chest|kb|1|c|Wrist straight, bell resting on your forearm.|floor|kb|mat
smith-incline|Smith machine incline press|hpush|Chest|smith+incl|1|cs|Bar to upper chest, shoulder blades pinned.|inclinePress|bar|inc
wide-push|Wide push-up|hpush|Chest||1|cb|Hands wider than your shoulders, body in one line.|pushup
diamond-push|Diamond push-up|tri|Triceps||3|cb|Thumbs and first fingers touch under your chest.|pushup
knee-push|Kneeling push-up|hpush|Chest||1|cb|Straight line from knees to head.|kneepush||mat
band-push|Banded push-up|hpush|Chest|band|2|cb|Band across your upper back, ends under your hands.|pushup
low-fly|Low-to-high cable fly|chestiso|Chest|cable|1||Sweep up and in, like lifting a big bowl.|F.fly|handle|cableslow
incline-fly|Incline dumbbell fly|chestiso|Chest|db+incl|2|s|Slight elbow bend, open only to a comfortable stretch.|F.lyingfly|db|topbench
band-fly|Banded chest fly|chestiso|Chest|band|1||Anchor behind you, bring your hands together in front.|F.fly||bandhands
plate-press|Standing plate squeeze press|chestiso|Chest|plate|1||Squeeze the plate between your palms as you press.|pallof|plate
push-press|Barbell push press|vpush|Shoulders|bar+rack|3|csl|Short dip, strong legs, then press.|ohp|bar
seated-ohp|Seated barbell press|vpush|Shoulders|bar+rack+incl|2|cs|Back on the pad, bar passes close to your face.|ohpSit|bar|seat
z-press|Dumbbell floor-seated press|vpush|Shoulders|db|3|cs|Sit tall on the floor with straight legs.|ohpSit|db
db-push-press|Dumbbell push press|vpush|Shoulders|db|2|cs|Dip, drive and finish with straight arms.|ohp|db
kb-seesaw|Kettlebell double press|vpush|Shoulders|kb|3|cs|Ribs down, biceps finish beside your ears.|ohp|kb
trx-pike|Suspension pike|core|Core|trx|3|b|Lift your hips high with straight legs.|tuck||strapfoot:46,4
cable-ohp|Cable overhead press|vpush|Shoulders|cable|1|csu|Stand tall and do not lean away.|ohp||cable:14,138
wall-slide|Wall slide|reardelt|Shoulders||1|b|Forearms stay on the wall as they slide up.|ohp
pendlay|Dead-stop barbell row|hpull|Back|bar|3|cl|The bar rests on the floor between reps.|row|bar
under-row|Underhand barbell row|hpull|Back|bar|2|cl|Palms up, elbows close, pull to your navel.|row|bar
tbar-row|T-bar row|hpull|Back|bar+land|2|cl|Flat back, pull the handle to your chest.|row|bar
two-db-row|Two-dumbbell row|hpull|Back|db|2|cl|Hinge and hold still, pull both elbows back.|row|db
smith-bent|Smith machine row|hpull|Back|smith|1|cl|Torso still, bar to your lower ribs.|row|bar|rail
sl-cable-row|One-arm cable row|hpull|Back|cable|1|cu|Reach long, then pull your elbow past your ribs.|rowStand||cable:188,58
band-seat-row|Seated banded row|hpull|Back|band|1|c|Band around your feet, sit tall.|rowSit||band:128,122
renegade|Plank dumbbell row|hpull|Back|db|3|cu|Feet wide, hips square to the floor.|pushup|db
towel-row|Doorway towel row|hpull|Back||1|cb|Use a solid door frame or post. Lean back and row.|rowStand
wide-pull|Wide-grip pull-up|vpull|Back|pull|3|cb|Hands wide, chest towards the bar.|pullup|bar0|hang
neutral-pull|Close-grip pulldown|vpull|Back|latm|1|c|Palms face each other, elbows down to your ribs.|pulldown|bar0|seatlow cable:104,4
under-pull|Underhand pulldown|vpull|Back|latm|1|c|Shoulder-width grip, palms facing you.|pulldown|bar0|seatlow cable:104,4
kneel-pull|Kneeling cable pulldown|vpull|Back|cable|1|cu|Kneel tall and pull your elbow to your pocket.|kneelpull||cable:120,4
band-pull|Band-assisted pull-up|vpull|Back|pull+band|1|cb|Foot or knee in the band, full range.|pullup|bar0|hang
dead-hang|Dead hang|vpull|Back|pull|1|bt|Long arms, shoulders active, steady breathing.|hang|bar0|hang
band-straight|Banded straight-arm pulldown|vpull|Back|band|1||Arms long, sweep the band to your thighs.|straightdown||band:176,10
bar-shrug|Barbell shrug|shrug|Back|bar|1||Lift your shoulders straight up, pause, lower slowly.|shrug|bar
db-shrug|Dumbbell shrug|shrug|Back|db|1||Shoulders to your ears, no rolling.|shrug|db
kb-shrug|Kettlebell shrug|shrug|Back|kb|1||Tall posture, one-second pause at the top.|shrug|kb
trap-shrug|Trap bar shrug|shrug|Back|trap|1||Arms stay long, only your shoulders move.|shrug|bar
superman|Superman hold|lowback|Lower back||1|bt|Lift arms, chest and legs a little and breathe.|superman||mat
superman-rep|Superman raise|lowback|Lower back||1|b|Small lift, one-second pause, no jerking.|superman||mat
weighted-ext|Weighted back extension|lowback|Lower back|hyper+plate|2|l|Hug the plate, stop when your body is straight.|backext|plate|hyper
db-front-raise|Dumbbell front raise|delt|Shoulders|db|1||Raise to shoulder height without swinging.|front|db
upright-row|Dumbbell upright row|delt|Shoulders|db|2|s|Elbows lead and stop at shoulder height.|F.upright|db
lean-lateral|Leaning lateral raise|delt|Shoulders|db|2|u|Hold a post, lean away, raise slowly.|F.lateral|db
lat-machine|Lateral raise machine|delt|Shoulders|latraise|1||Push with your elbows, not your hands.|F.lateral||frontseat
band-front|Banded front raise|delt|Shoulders|band|1||Stand on the band, raise to eye level.|front||band:100,143
incline-rear|Chest-supported rear fly|reardelt|Shoulders|db+incl|1||Chest on the bench, arms sweep out wide.|rearfly|db
cable-rear|Cable rear fly|reardelt|Shoulders|cable|2||Cross the cables and open your arms.|F.apart|handle|cables
band-face|Banded face pull|reardelt|Shoulders|band|1||Pull to your eyebrows, elbows high.|facepull||band:188,34
trx-face|Suspension face pull|reardelt|Shoulders|trx|2|b|Body straight, hands to your ears.|rowStrap||strap:168,4
preacher|Preacher curl|bi|Biceps|preachb+ezbar/bar/db|1||Upper arms stay on the pad. Do not bounce at the bottom.|curl|bar
conc-curl|Concentration curl|bi|Biceps|db|1|u|Sit, elbow against your inner thigh.|seatcurl|db|stool
zottman|Rotating curl|bi|Biceps|db|2||Curl palms up, lower palms down.|curl|db
rev-curl|Reverse curl|fore|Forearms|bar/ezbar|1||Palms down, wrists straight.|curl|bar
cable-hammer|Rope hammer curl|bi|Biceps|cable|1||Thumbs up, elbows still.|curl||cable:176,136
curl-machine|Biceps curl machine|bi|Biceps|bicepm|1||Full stretch at the bottom, slow return.|seatcurl||stool
drag-curl|Barbell drag curl|bi|Biceps|bar|2||Slide the bar up your body, elbows go back.|curl|bar
close-bench|Close-grip bench press|tri|Triceps|bar+rack+bench/incl|2|c|Hands shoulder-width apart, elbows close.|bench|bar|flat
oh-cable|Overhead cable extension|tri|Triceps|cable|1|s|Face away, elbows forward, stretch fully.|overhead||cable:14,40
db-kickback|Dumbbell kickback|tri|Triceps|db|1||Hinge, pin your elbows, straighten your arms.|kickback|db
sl-pushdown|One-arm pushdown|tri|Triceps|cable|1|u|Elbow still, lock out fully.|pushdown||cable:150,8
tri-machine|Triceps press machine|tri|Triceps|tricepm|1||Elbows close, press to straight arms.|chestm|handle|seat
band-oh|Banded overhead extension|tri|Triceps|band|1|s|Stand on the band, elbows by your ears.|overhead||band:92,143
wrist-curl|Dumbbell wrist curl|fore|Forearms|db|1||Forearms on your thighs, move only your wrists.|wrist|db|stool
wrist-ext|Reverse wrist curl|fore|Forearms|db|1||Palms down, light weight, slow reps.|wrist|db|stool
plate-pinch|Plate pinch hold|fore|Forearms|plate|1|t|Pinch the smooth sides and stand tall.|walk|plate
wrist-bar|Barbell wrist curl|fore|Forearms|bar|1||Let the bar roll to your fingers, then curl it back.|wrist|bar|stool
crunch|Crunch|core|Core||1|b|Ribs towards hips, neck relaxed.|crunch||mat
rev-crunch|Reverse crunch|core|Core||1|b|Lift your hips off the floor, no swinging.|revcrunch||mat
bicycle|Bicycle crunch|core|Core||1|b|Slow turns, elbow towards the opposite knee.|bicycle||mat
twist|Seated twist|core|Core||1|b|Lean back a little and turn your ribs.|twist||mat
db-twist|Weighted seated twist|core|Core|db/kb/plate/medball|2|l|Turn your chest, not just your arms.|twist|db|mat
leg-lower|Lying leg raise|core|Core||2|bl|Lower back stays on the floor. Bend your knees if it lifts.|leglower||mat
v-up|V-up|core|Core||3|bl|Hands and feet meet over your hips.|vup||mat
toes-bar|Toes to bar|core|Core|pull|3|b|Control the way down, no swinging.|toesbar|bar0|hang
captain|Captain's chair knee raise|core|Core|dip|2|b|Curl your pelvis up at the top.|captain||dipbars
rkc|Hard-style plank|core|Core||2|bt|Squeeze everything as hard as you can.|plank||mat
plank-tap|Plank shoulder taps|core|Core||2|b|Feet wide, hips still.|plankhigh
plank-walk|Plank walk-up|core|Core||2|b|Forearms to hands, one arm at a time.|plankhigh
side-dip|Side plank hip lift|core|Core||2|bu|Lower your hips a little, then lift high.|sideplank||mat
woodchop|Cable woodchop|core|Core|cable|1|u|Turn from your ribs and hips together.|chop|handle|cable:8,10
band-chop|Banded woodchop|core|Core|band|1|u|Arms long, turn smoothly.|chop||band:8,10
crunch-machine|Ab crunch machine|core|Core|crunchm|1||Curl your ribs down, slow return.|seatcrunch||seat
suitcase|One-sided carry|core|Core|db/kb|1|tu|Walk tall and do not lean to the weight.|walk|kb
bar-roll|Barbell rollout|core|Core|bar+plate|3|bl|Ribs down, roll only as far as you can control.|wheel|wheel|mat
bear|Bear hold|core|Core||1|bt|Knees hover just above the floor, back flat.|bear||mat
thruster|Barbell thruster|full|Full body|bar+rack|3|cskl|One smooth move from squat to press.|thruster|bar
db-thruster|Dumbbell thruster|full|Full body|db|2|csk|Let your legs drive the press.|thruster|db
kb-thruster|Kettlebell thruster|full|Full body|kb|2|csk|Stand up fast and let the bell float up.|thruster|kb
power-clean|Power clean|full|Full body|bar|3|cl|Learn this one with a coach first. Bar close, fast elbows.|clean|bar
db-high|Dumbbell high pull|delt|Shoulders|db|2|cs|Hips first, elbows high and wide.|highpull|db
db-clean|Dumbbell clean|full|Full body|db|2|cl|Jump the weight up, catch it softly at your shoulders.|clean|db
kb-clean|Kettlebell clean|full|Full body|kb|2|clu|Keep the bell close so it does not bang your wrist.|clean|kb
db-snatch|Dumbbell snatch|full|Full body|db|3|clsu|One fast move from floor to overhead.|snatch|db
kb-snatch|Kettlebell snatch|full|Full body|kb|3|clsu|Hips first, punch through at the top.|snatch|kb
clean-press|Dumbbell clean and press|full|Full body|db|2|cls|Pause at your shoulders before you press.|snatch|db
wall-ball|Wall ball|full|Full body|medball|2|ck|Catch it in the squat, throw as you stand.|thruster|ball|farwall
squat-jack|Squat jacks|cond|Conditioning||2|btk|Stay low, soft feet.|F.sidewalk
skater|Skater steps|cond|Conditioning||1|bt|Side to side, land softly on one leg.|F.sidewalk
jump-lunge|Jumping lunges|cond|Conditioning||3|btk|Land softly in the lunge each time.|lungeFree
plank-jack|Plank jacks|cond|Conditioning||2|bt|Hips low, quick feet.|plankhigh
inchworm|Inchworm walkout|cond|Conditioning||1|bt|Walk your hands out to a plank and back.|inchworm
butt-kick|Heel flicks|cond|Conditioning||1|bt|Quick heels towards your hips.|run
squat-thrust|Squat thrusts|cond|Conditioning||1|bt|A burpee without the jump.|burpee
box-jump|Box jump|cond|Conditioning|box|2|btk|Land softly and step down.|boxjump||box
ball-slam|Ball slam|cond|Conditioning|medball|1|tl|Reach tall, slam hard, use your hips.|slam|ball
air-bike|Assault bike intervals|cond|Conditioning|airbike|1|bt|Push and pull with your arms too.|bike||bike
march|Fast marching|cond|Conditioning||1|bt|Knees to hip height, swing your arms.|knees`;

  // What to do, by movement. Shared by every exercise with the same drawing.
  const DO = `
squatBack squatFront squatChest>Breathe in, bend your knees and hips together and sit down until your thighs are about level.>Push the floor away and breathe out as you stand up.
squatFree>Breathe in, sit your hips down and back, arms forward for balance.>Push through your whole foot and stand up tall.
squatBox squatBoxBack>Reach your hips back and lower slowly until you touch.>Stay tight, lean slightly forward and stand up without rocking.
squatStrap>Lean back a little and sit down while the straps keep you balanced.>Push through your heels to stand. Use your arms as little as you can.
jump>Dip into a half squat with your arms back.>Jump up, land softly on bent knees and settle before the next one.
legpress>Bend your knees and let the platform come down until just before your hips tuck under.>Press through your whole foot. Stop just before your knees lock.
hack>Bend your knees and slide down until your thighs are about level with the platform.>Push through your whole foot to come up.
legext>Straighten your knees until your legs are level. Hold for one second.>Lower slowly, over about three seconds.
legcurl standcurl pronecurl>Bend your knees and pull your heels towards you. Hold for one second.>Return slowly, over about three seconds.
lungeSide lungeBack lungeChest lungeFree>Lower until your back knee is just above the floor and your front thigh is about level.>Push through your front heel to come back up.
bulgarian>Lower straight down until your front thigh is about level.>Push through your front heel to stand up.
step stepBack>Lean slightly forward and push through the top foot until you stand tall.>Lower yourself slowly. Do not drop.
wallsit>Slide down until your thighs are nearly level with the floor.>Hold and keep breathing. Push up the wall when you finish.
dead>Pull the slack out of the bar, brace, and push the floor away.>Stand tall, then push your hips back and lower the bar along your legs.
trap>Brace, push the floor away and stand up tall.>Push your hips back and lower the weight under control.
rdl hingeBack>Soften your knees and push your hips straight back until you feel a stretch behind your thighs.>Drive your hips forward and stand tall. Do not lean back.
swing>Hinge and let the weight swing back between your legs.>Snap your hips forward so the weight floats to chest height, then let it fall back.
pullthrough>Push your hips back and let the rope travel between your legs.>Drive your hips forward and squeeze your glutes.
slrdl>Hinge on one leg while the other reaches long behind you.>Pull yourself upright with the standing leg.
backext>Fold forward at your hips with a flat back.>Squeeze your glutes and rise until your body is straight, no further.
bridge slbridge>Push through your heels and lift your hips until your body is straight from knees to shoulders.>Squeeze for a moment, then lower slowly.
thrust>Push through your heels and lift your hips until your thighs and body are level.>Squeeze for a moment, then lower with control.
ballcurl slidecurl strapcurl>Lift your hips, then pull your heels towards you.>Straighten your legs slowly and keep your hips up.
nordic>Keep a straight line from knees to head and lean forward as slowly as you can.>Catch yourself with your hands and push back up to the start.
kick>Brace and sweep one leg back until your glute is tight.>Return slowly without swinging.
calf>Rise as high as you can onto the balls of your feet. Pause.>Lower slowly until you feel a stretch in your calves.
bench inclinePress floor>Breathe in and lower the weight with your elbows about 45 degrees from your sides.>Press up until your arms are straight and breathe out.
chestm standpress>Brace and press forward until your arms are straight.>Let your hands come back slowly to the start.
pushup pushHands pushFeet kneepush>Bend your elbows and lower your whole body in one straight line.>Push the floor away until your arms are straight.
pike>Bend your elbows and lower your head towards the floor between your hands.>Push back up until your arms are straight.
dip benchdip>Bend your elbows and lower until your upper arms are about level, or earlier if your shoulders ask for it.>Press up until your arms are straight.
F.fly F.pec F.lyingfly>Open your arms wide with a slight bend in your elbows until you feel a gentle stretch.>Bring your hands together in a wide arc and squeeze your chest.
ohp ohpSit landmine>Tighten your stomach and glutes and press up until your arms are straight.>Lower slowly back to shoulder height.
row rowOne rowChest rowSit rowStand rowBar rowStrap>Pull your elbows back and squeeze your shoulder blades together.>Straighten your arms slowly until you feel a stretch.
proneW pronePull proneY>Lift your chest and arms slightly off the floor and move your arms from your shoulder blades.>Lower slowly and relax for a moment.
pullup>Pull your shoulders down, then drive your elbows to your ribs until your chin passes the bar.>Lower yourself all the way under control.
hang>Hang with long arms and pull your shoulders slightly away from your ears.>Breathe slowly and step down before your grip fails.
pulldown kneelpull>Pull your shoulders down, then bring your elbows to your sides.>Let your arms go long again, slowly.
straightdown>With nearly straight arms, sweep your hands down to your thighs.>Let them rise slowly until you feel your back stretch.
pullover>Lower the weight behind your head with nearly straight arms until you feel a stretch.>Pull it back over your chest.
shrug>Lift your shoulders straight up towards your ears. Hold for one second.>Lower slowly and let them stretch.
superman>Lift your arms, chest and legs a little way off the floor.>Look at the floor and keep breathing, then lower gently.
F.lateral F.upright highpull front>Raise your arms until your elbows reach shoulder height.>Lower slowly, over about three seconds.
facepull rearfly F.reverse F.apart yStrap>Move your arms out and back and squeeze your shoulder blades.>Return slowly and keep tension.
curl curlIncline seatcurl curlStrap>Bend your elbows and curl up. Keep your upper arms still.>Lower slowly until your arms are straight.
pushdown overhead skull kickback strapTri>Straighten your elbows fully. Keep your upper arms still.>Bend your elbows slowly until you feel a stretch.
wrist>Curl your hands up by moving only your wrists.>Lower slowly for a full stretch.
F.abduct>Push your knees apart as far as is comfortable. Hold for a second.>Return slowly.
F.adduct>Squeeze your knees together. Hold for a second.>Open slowly until you feel a light stretch.
F.sidewalk>Take a step out to the side and stay low.>Bring the other foot in with control and repeat.
plank sideplank bear>Tighten your stomach and glutes and lift into position.>Hold a straight, still body and keep breathing.
plankhigh>Tighten your stomach and keep your body in one line.>Move slowly enough that your hips stay still.
deadbug>Press your lower back into the floor and slowly lower one arm and the opposite leg.>Return and change sides.
birddog>Reach one leg back, and the opposite arm forward if you can, without tipping.>Hold for a moment, return and repeat.
hollow>Press your lower back down and lift your shoulders and legs a little.>Hold and breathe. Bend your knees if your back lifts.
kneeraise captain toesbar>Curl your pelvis up and bring your legs up in front of you.>Lower slowly without swinging.
pallof>Press your hands straight out and do not let your body turn.>Bring them back to your chest slowly.
chop>Turn through your ribs and hips and pull across your body with long arms.>Return slowly without letting the weight pull you.
crunch ballcrunch kneelcrunch seatcrunch>Breathe out and curl your ribs towards your hips.>Uncurl slowly and keep tension.
revcrunch leglower vup>Bring your legs up by tightening your lower stomach.>Lower slowly. Stop before your lower back arches.
bicycle twist>Turn your ribs to one side, then to the other.>Breathe out on each turn and move slowly.
wheel>Roll forward slowly while your stomach stays tight.>Pull back with your stomach before your lower back sags.
stir>Move your forearms in small slow circles.>Keep your hips still and change direction halfway.
tuck>Pull your legs in towards your chest.>Straighten back to a plank slowly.
walk>Walk tall with short, even steps.>Keep breathing and keep your shoulders level.
thruster>Sit into a squat with the weight at your shoulders.>Stand up fast and use that drive to press overhead. Lower and repeat.
clean>Push the floor away, then extend your hips fast and keep the weight close.>Catch it at your shoulders on soft knees, stand tall, then lower it with control.
snatch>Push the floor away and extend your hips fast, with the weight close to you.>Finish with a straight arm overhead, pause, then lower with control.
climber run knees>Drive one knee up, then switch quickly.>Find a rhythm you can keep for the whole interval.
burpee>Hands down, jump or step your feet back to a plank.>Bring your feet back in, stand up tall and repeat.
inchworm>Fold forward, put your hands down and walk them out to a plank.>Walk your hands back to your feet and stand up.
box boxtap skip F.jacks F.stepjack>Start easy and find a steady rhythm.>Stay light on your feet and keep breathing until the time is up.
boxjump>Bend your knees, swing your arms and jump onto the box.>Land softly, stand tall and step back down.
slam>Lift the ball overhead with straight arms.>Slam it down in front of you, squat to pick it up and repeat.
erg>Push with your legs, then lean back slightly and pull the handle to your ribs.>Straighten your arms, lean forward and bend your knees to return.
bike climb ellip>Start easy for a few seconds, then build to your working pace.>Slow down gradually when the time is up.
ski>Reach tall, then drive the handles down with your stomach and hips.>Stand up tall again and repeat with a steady rhythm.`;

  // How to set up, by exercise. The built-in exercises first, then the extra ones.
  const SETUP = `
back-squat:Set the bar at mid-chest height in the rack. Rest it on your upper back and step back, feet shoulder-width apart.
front-squat:Rest the bar on the front of your shoulders with your elbows high. Step back, feet shoulder-width apart.
goblet-squat:Hold one dumbbell upright against your chest. Feet a little wider than your shoulders.
kb-goblet:Hold the kettlebell by the sides of its handle at your chest. Feet a little wider than your shoulders.
leg-press:Sit with your back flat on the pad and your feet shoulder-width apart on the platform. Release the safety.
air-squat:Stand with your feet shoulder-width apart, toes slightly out.
box-squat:Stand in front of a steady chair, feet hip-width apart.
band-squat:Stand on the band with both feet and hold the ends at your shoulders.
split-squat:Take a long step forward and keep both feet where they are.
db-lunge:Stand tall with a dumbbell in each hand. Step one foot back.
bulgarian:Hold the dumbbells and put the top of your back foot on a bench behind you.
step-up:Stand in front of a box with a dumbbell in each hand. Put one whole foot on the box.
kb-lunge:Hold the kettlebell at your chest and step one foot back.
bar-lunge:Rest the bar on your upper back in clear space. Take a long step forward.
glute-step:Stand in front of a sturdy low step. Put one whole foot on it.
deadlift:Stand with the bar over the middle of your feet. Grip it just outside your knees, chest up, back flat.
rdl:Stand tall and hold the bar in front of your thighs.
db-rdl:Stand tall with the dumbbells in front of your thighs.
kb-swing:Put the bell an arm's length in front of you. Hinge and grip it with both hands.
kb-dead:Stand with the bell between your ankles. Bend down with a flat back and grip it.
pull-through:Set the pulley low. Face away, hold the rope between your legs and step forward.
band-rdl:Stand on the band and hold it with straight arms.
sl-rdl:Stand on one leg near a wall you can touch.
hip-thrust:Sit with your shoulder blades against a bench and roll the padded bar over your hips. Feet flat.
db-thrust:Rest your shoulder blades on a bench and hold the dumbbell on your hips. Feet flat.
glute-bridge:Lie on your back with your knees bent and your heels close to your hips.
sl-bridge:Lie on your back with your knees bent, then lift one foot off the floor.
leg-curl:Line your knees up with the machine's pivot. The pad sits just above your heels.
slide-curl:Lie on your back with your heels on a towel or sliders on a smooth floor.
bridge-walk:Lie on your back, knees bent, and lift your hips.>Walk your heels away from you in small steps while your hips stay up.>Walk them back in, then lower your hips.
band-curl:Fix the band low in front of you and loop it around your ankle or heel. Hold something steady.
leg-ext:Line your knees up with the machine's pivot. The pad sits just above your feet.
wall-sit:Lean your back against a wall and step your feet forward.
calf-raise:Stand on the edge of a step with your heels free. Hold something for balance.
db-calf:Hold dumbbells and stand on a step with your heels free.
machine-calf:Put your shoulders under the pads and the balls of your feet on the step.
bench-press:Lie with your eyes under the bar and your feet flat. Grip a little wider than your shoulders and lift the bar out. Use the safety bars or a spotter.
db-bench:Sit with the dumbbells on your thighs, lie back and bring them to your chest. Feet flat.
incline-db:Set the bench to about 30 degrees. Lie back with the dumbbells at your shoulders.
floor-press:Lie on the floor with your knees bent and the dumbbells above your chest.
machine-press:Set the seat so the handles are level with the middle of your chest.
push-up:Hands a little wider than your shoulders, legs straight, body in one line.
incline-push:Put your hands on a sturdy table or bench and step your feet back.
decline-push:Put your feet on a chair or step and your hands on the floor.
band-press:Pass the band behind your back and hold the ends at your chest.
cable-fly:Set both pulleys at shoulder height. Stand in the middle, one foot forward.
db-fly:Lie on a bench with the dumbbells above your chest, palms facing each other.
ohp:Take the bar from the rack at shoulder height, hands just outside your shoulders.
db-press:Sit with your back against the pad and the dumbbells at ear height.
db-press-st:Stand with the dumbbells at your shoulders.
kb-press:Hold the bell at your shoulder, resting on your forearm, wrist straight.
machine-ohp:Set the seat so the handles start at about ear height.
landmine:Fix one end of the bar on the floor. Hold the other end at your shoulder, one foot forward.
pike-push:Start in a push-up position, walk your feet in and lift your hips high.
band-ohp:Stand on the band and hold the ends at your shoulders.
bar-row:Hold the bar, hinge until your chest faces the floor and keep your back flat.
db-row:Put one hand on a bench or your knee and let the dumbbell hang from the other.
chest-row:Lie face down on an incline bench and let the dumbbells hang.
cable-row:Sit tall with your knees slightly bent and hold the handle with long arms.
kb-row:Hinge forward with one hand on your knee and let the bell hang.
band-row:Fix the band at chest height, hold both ends and step back.
prone-row:Lie face down with your arms stretched out in front of you.
pull-up:Hold the bar a little wider than your shoulders, palms away from you.
chin-up:Hold the bar at shoulder width, palms facing you.
neg-pull:Stand on a box so your chin is above the bar.>Lift your feet and lower yourself for five slow seconds.>Step back onto the box and start again at the top.
lat-pull:Fix your thighs under the pad and hold the bar a little wider than your shoulders.
band-pulldown:Fix the band high, sit or kneel, and hold the ends with long arms.
db-pullover:Lie on a bench and hold one dumbbell above your chest with both hands.
prone-pull:Lie face down with your arms long in front of you.
lateral:Stand tall with a dumbbell in each hand at your sides.
cable-lat:Set the pulley low and stand side-on. Hold the handle in your far hand.
band-lat:Stand on the band and hold the ends at your sides.
face-pull:Set the rope at face height, hold it with your thumbs towards you and step back.
rear-fly:Hinge forward with a flat back and let the dumbbells hang.
band-apart:Hold the band in front of your chest with straight arms.
prone-y:Lie face down with your arms in a Y shape, thumbs up.
db-curl:Stand tall with a dumbbell in each hand, elbows by your sides.
hammer:Stand with the dumbbells at your sides, palms facing in.
bar-curl:Hold the bar at shoulder width, palms up, elbows by your sides.
cable-curl:Set the pulley low, hold the bar and step back a little.
band-bi:Stand on the band and hold the ends, palms up.
pushdown:Set the pulley high and hold the bar or rope with your elbows at your sides.
oh-ext:Hold one dumbbell overhead with both hands.
skull:Lie on a bench with the dumbbells above your shoulders, palms facing in.
close-push:Put your hands under your chest, closer than your shoulders.
band-tri:Fix the band high and hold it with your elbows at your sides.
plank:Put your elbows under your shoulders and your feet behind you.
side-plank:Lie on your side with your elbow under your shoulder and your legs long.
dead-bug:Lie on your back with your arms up and your knees above your hips.
bird-dog:Go on your hands and knees, hands under your shoulders.
hollow:Lie on your back with your arms and legs long.
leg-raise:Hang from a bar with long arms.
pallof:Set the pulley at chest height and stand side-on. Hold the handle at your chest.
cable-crunch:Kneel facing a high pulley and hold the rope beside your head.
band-pallof:Fix the band at chest height and stand side-on. Hold it at your chest.
mtn-climb:Start in a push-up position.
jacks:Stand tall with your arms at your sides.
step-jack:Stand tall with your arms at your sides.
burpee:Stand with space in front and behind you.
shadow:Stand with one foot forward, knees soft and hands up by your face.
high-knees:Stand tall with your elbows bent.
kb-swing-t:Put the bell an arm's length in front of you. Hinge and grip it with both hands.
rower:Strap your feet in and hold the handle with long arms, knees bent.
bike:Set the saddle so your knee stays slightly bent at the bottom.
incline-walk:Set a steep incline and a brisk speed. Clip on the safety cord.
trap-dead:Stand in the middle of the bar. Grip the handles, chest up, back flat.
smith-squat:Set the bar on your upper back and your feet slightly in front of it. Turn the bar to unlock it.
hack-squat:Put your back and shoulders on the pads and your feet shoulder-width apart. Release the safety.
trx-squat:Hold the straps at chest height and step back until they are tight.
smith-lunge:Set the bar on your upper back and take a long stance. Turn the bar to unlock it.
box-step:Stand in front of a steady box and put one whole foot on it.
back-ext:Set the pad just below your hips so you can fold forward. Hook your heels in.
ball-curl:Lie on your back with your heels on the ball.
trx-curl:Lie on your back with your heels in the straps.
hip-abd:Sit back in the machine with the pads on the outside of your knees.
mini-bridge:Put the loop just above your knees and lie on your back, knees bent.
mini-walk:Put the loop just above your knees and bend into a shallow squat.
cable-kick:Fix the ankle strap to a low pulley. Hold the frame and lean slightly forward.
smith-calf:Stand on a step under the bar, bar on your upper back, heels free.
smith-bench:Set the bench so the bar comes down to your lower chest. Turn the bar to unlock it.
incline-bar:Set the bench to about 30 degrees in the rack. Use the safety bars or a spotter.
dip:Support yourself on the bars with straight arms.
trx-push:Hold the handles and lean forward with straight arms. Walk back to make it harder.
cable-press:Set the pulleys at chest height and face away, one foot forward.
pec-deck:Set the seat so the handles are at chest height.
smith-ohp:Set an upright bench so the bar comes down in front of your face.
arnold:Sit with the dumbbells in front of your shoulders, palms facing you.
trx-row:Hold the handles, lean back and keep your body straight. Walk forward to make it harder.
smith-row:Set the bar at waist height. Hang underneath it with straight arms and a straight body.
rack-row:Set the bar at waist height in the rack. Hang underneath it with a straight body.
assist-pull:Choose how much help you want, hold the bar and kneel on the pad.
cable-down:Set the pulley high. Step back and lean forward slightly with long arms.
plate-raise:Hold the plate by its sides in front of your thighs.
kb-high:Hold the bell with both hands and hinge slightly.
rear-pec:Sit facing the pad with your arms long in front of you.
trx-y:Hold the handles with long arms and lean back slightly.
ez-curl:Hold the angled grips, palms up, elbows by your sides.
incline-curl:Set the bench to about 50 degrees. Sit back and let your arms hang.
kb-curl:Hold the kettlebell by the sides of its handle.
trx-bi:Hold the handles with your palms up and lean back.
ez-skull:Lie on a bench with the bar above your shoulders.
bench-dip:Sit on the edge of a bench, hands beside your hips, and slide forward off it.
kb-ext:Hold the bell overhead with both hands.
trx-tri:Hold the handles in front of you and lean forward.
ab-wheel:Kneel on a mat with the wheel under your shoulders.
ball-crunch:Sit on the ball and roll forward until your lower back is supported.
ball-stir:Put your forearms on the ball and step your feet back into a plank.
kb-carry:Pick the bell up with a flat back and stand tall.
db-carry:Pick up heavy dumbbells with a flat back and stand tall.
trx-knee:Start in a push-up position with your feet in the straps.
rope-skip:Hold the handles at hip height with your elbows close.
tread-run:Clip on the safety cord and build up to your speed.
elliptical:Stand on the pedals and hold the moving handles.
stairs:Step on, hold the rails lightly and choose a slow speed first.
ski-erg:Stand facing the machine and hold the handles above your head.
box-tap:Stand close to a low box.
pause-squat:Set up as for a normal back squat, with less weight than usual.>Sit down and stay still at the bottom for two seconds.>Push the floor away and stand up.
bar-box-squat:Put a box behind you at about knee height. Rest the bar on your upper back.
db-front-squat:Hold the dumbbells at your shoulders with your elbows forward.
kb-front-squat:Hold one or two kettlebells at your shoulders, resting on your forearms.
land-squat:Fix one end of the bar on the floor. Hold the other end at your chest with both hands.
plate-squat:Hold the plate against your chest with both arms.
cyclist-squat:Put your heels on a weight plate, feet close together.
tempo-goblet:Hold the weight at your chest, feet a little wider than your shoulders.
jump-squat:Stand with your feet hip-width apart on a floor with some give.
bar-split:Rest the bar on your upper back and take a long step forward.
bar-revlunge:Rest the bar on your upper back, stand tall and step one foot back.
bar-stepup:Rest the bar on your upper back and put one whole foot on a low box.
db-walk-lunge:Stand tall with a dumbbell in each hand in clear space. Take a long step forward.
db-split:Hold the dumbbells at your sides and take a long step forward.
walk-lunge:Stand tall in clear space and take a long step forward.
rev-lunge:Stand tall with your hands on your hips and step one foot back.
trx-lunge:Hold the straps at chest height and step one foot back.
kb-stepup:Hold the bell and put one whole foot on a box.
sumo-dead:Stand wide with your toes out. Grip the bar between your knees with a flat back.
stiff-dead:Stand tall with the bar in front of your thighs, knees almost straight.
good-morning:Rest a light bar on your upper back, feet hip-width apart.
trap-rdl:Stand tall in the middle of the bar and hold the handles.
db-dead:Stand with a dumbbell beside each foot. Bend down with a flat back and grip them.
db-sumo:Stand wide with your toes out and hold one dumbbell with both hands.
db-slrdl:Hold a dumbbell and stand on one leg.
kb-slrdl:Hold the bell and stand on the opposite leg.
kb-rdl:Stand tall and hold the bell in front of your thighs.
cable-rdl:Set the pulley low, face it and hold the bar with long arms.
band-gm:Stand on the band and pass it behind your neck, across your upper back.
db-swing:Hold one end of a dumbbell with both hands, feet shoulder-width apart.
hip-hinge:Stand with your feet hip-width apart and your hands behind your head.
smith-rdl:Stand tall with the bar in front of your thighs. Turn it to unlock it.
bar-bridge:Lie on the floor, knees bent, with the padded bar over your hips.
db-bridge:Lie on your back, knees bent, and hold a dumbbell on your hips.
sl-thrust:Rest your shoulder blades on a bench and lift one foot off the floor.
smith-thrust:Rest your shoulder blades on a bench with the padded bar over your hips.
frog-pump:Lie on your back, put the soles of your feet together and let your knees fall open.
donkey-kick:Go on your hands and knees and keep one knee bent.
band-kick:Put the loop around your ankles and hold something steady.
clam:Put the loop above your knees and lie on your side with your knees bent.
nordic:Kneel on a mat and fix your heels under something that will not move, or ask someone to hold them.
db-legcurl:Lie face down on a bench and hold a light dumbbell between your feet.
adductor:Sit back in the machine with the pads on the inside of your knees.
sumo-body:Stand wide with your toes turned out.
step-down:Stand on a box on one leg, with the other foot beside it in the air.>Bend the standing knee and lower your free heel to the floor over three seconds.>Touch lightly and stand back up.
sl-ext:Sit as for the leg extension and use one leg.
sl-calf:Stand on one foot on the edge of a step, heel free.
bar-calf:Rest the bar on your upper back and stand tall.
kb-calf:Hold the bells at your sides and stand on a step with your heels free.
press-calf:Put only the balls of your feet on the lower edge of the leg press platform.>Press the platform away with your toes.>Let your heels come back slowly for a stretch.
tib-raise:Lean your back on a wall with your feet a step in front of you.>Pull your toes up towards your shins as high as you can.>Lower them slowly.
pause-bench:Set up as for a normal bench press, with less weight. Use the safety bars or a spotter.>Lower the bar and hold it still on your chest for one second.>Press up until your arms are straight.
bar-floor:Lie on the floor in the rack with the bar above your chest.
neutral-bench:Lie on a bench with the dumbbells above your chest, palms facing each other.
squeeze-press:Lie on a bench and press two dumbbells against each other above your chest.
kb-floor:Lie on the floor with your knees bent and the bells above your chest.
smith-incline:Set the bench to about 30 degrees under the bar. Turn the bar to unlock it.
wide-push:Put your hands wider than your shoulders, body in one line.
diamond-push:Put your hands together under your chest so your thumbs and first fingers touch.
knee-push:Kneel on a mat, hands a little wider than your shoulders.
band-push:Pass the band across your upper back and hold the ends under your hands.
low-fly:Set both pulleys low. Stand in the middle, one foot forward, palms up.
incline-fly:Set the bench to about 30 degrees and hold the dumbbells above your chest.
band-fly:Fix the band behind you at chest height and hold the ends with your arms wide.
plate-press:Hold a plate between your palms at your chest.>Squeeze the plate and press it straight out.>Keep squeezing as you bring it back.
push-press:Hold the bar at your shoulders, feet hip-width apart.>Dip a few centimetres and drive up hard with your legs.>Press the bar overhead, then lower it to soft knees.
seated-ohp:Set the bench upright in the rack and the bar at shoulder height.
z-press:Sit on the floor with your legs straight and the dumbbells at your shoulders.
db-push-press:Hold the dumbbells at your shoulders, feet hip-width apart.>Dip a few centimetres and drive up hard with your legs.>Press overhead, then lower to soft knees.
kb-seesaw:Hold two bells at your shoulders, resting on your forearms.
trx-pike:Start in a push-up position with your feet in the straps.>Lift your hips high and pull your feet in with straight legs.>Lower back to a plank slowly.
cable-ohp:Set the pulley low and hold the handle at your shoulder.
wall-slide:Stand with your back or forearms on a wall, elbows bent.>Slide your arms up as high as you can without losing contact.>Slide down and squeeze your shoulder blades.
pendlay:Stand over the bar and hinge until your back is level. Grip the bar on the floor.
under-row:Hold the bar with your palms up and hinge forward with a flat back.
tbar-row:Fix one end of the bar on the floor. Straddle it, hinge and hold the handle.
two-db-row:Hold two dumbbells and hinge until your chest faces the floor.
smith-bent:Hold the bar and hinge forward with a flat back.
sl-cable-row:Set the pulley at chest height and hold the handle in one hand.
band-seat-row:Sit with your legs long, loop the band around your feet and hold the ends.
renegade:Start in a push-up position with your hands on two dumbbells.>Pull one dumbbell to your ribs without turning your hips.>Put it down softly and change sides.
towel-row:Pass a towel around a solid post, hold both ends and lean back.
wide-pull:Hold the bar well outside your shoulders, palms away from you.
neutral-pull:Fix the close handle and sit with your thighs under the pad.
under-pull:Hold the bar at shoulder width with your palms facing you.
kneel-pull:Set the pulley high and kneel in front of it with one arm long.
band-pull:Loop the band over the bar and put one foot or knee in it.
dead-hang:Hold the bar at shoulder width and step off the box.
band-straight:Fix the band high and step back with long arms.
bar-shrug:Hold the bar in front of your thighs with straight arms.
db-shrug:Hold the dumbbells at your sides.
kb-shrug:Hold the bells at your sides.
trap-shrug:Stand in the middle of the bar and hold the handles with straight arms.
superman:Lie face down with your arms long in front of you.
superman-rep:Lie face down with your arms long in front of you.
weighted-ext:Set the pad just below your hips and hold a plate at your chest.
db-front-raise:Hold the dumbbells in front of your thighs.
upright-row:Hold the dumbbells in front of your thighs, palms towards you.
lean-lateral:Hold a post with one hand, lean away and hold a dumbbell in the other.
lat-machine:Set the seat so your shoulders line up with the machine's pivot.
band-front:Stand on the band and hold the ends in front of your thighs.
incline-rear:Lie face down on an incline bench and let the dumbbells hang.
cable-rear:Set both pulleys at shoulder height and hold the opposite cable in each hand.
band-face:Fix the band at face height, hold both ends and step back.
trx-face:Hold the handles with long arms and lean back.
preacher:Rest your upper arms on the sloped pad and hold the weight, palms up.
conc-curl:Sit with your knees apart and rest your elbow on your inner thigh.
zottman:Stand with the dumbbells at your sides.>Curl up with your palms up, then turn them down at the top.>Lower slowly with your palms facing down.
rev-curl:Hold the bar at shoulder width with your palms down.
cable-hammer:Fix a rope to the low pulley and hold it with your thumbs up.
curl-machine:Set the seat so your elbows line up with the machine's pivot.
drag-curl:Hold the bar against your thighs, palms up.
close-bench:Lie on the bench and hold the bar at shoulder width. Use the safety bars or a spotter.
oh-cable:Face away from the pulley and hold the rope behind your head.
db-kickback:Hinge forward with your elbows bent and pinned to your sides.
sl-pushdown:Set the pulley high and hold the handle in one hand, elbow at your side.
tri-machine:Set the seat so the handles are level with your lower chest.
band-oh:Stand on the band and hold it behind your head.
wrist-curl:Sit and rest your forearms on your thighs, palms up.
wrist-ext:Sit and rest your forearms on your thighs, palms down.
plate-pinch:Pinch two smooth plates together with your fingers.>Stand tall and squeeze.>Hold for the set time and put them down with a flat back.
wrist-bar:Sit and rest your forearms on your thighs, holding the bar palms up.
crunch:Lie on your back with your knees bent and your hands light behind your head.
rev-crunch:Lie on your back with your knees above your hips.
bicycle:Lie on your back with your hands light behind your head and your legs off the floor.
twist:Sit with your knees bent and lean back until your stomach works.
db-twist:Sit with your knees bent, hold a weight at your chest and lean back a little.
leg-lower:Lie on your back with your legs long and your hands under your hips.
v-up:Lie on your back with your arms and legs long.
toes-bar:Hang from a bar with long arms.
captain:Support yourself on your forearms or on the bars with straight arms.
rkc:Put your elbows under your shoulders, a little further forward than usual.
plank-tap:Start in a push-up position with your feet wide.>Lift one hand and touch the opposite shoulder.>Change hands without rocking your hips.
plank-walk:Start in a forearm plank.>Push up onto one hand, then the other.>Go back down to your forearms, one arm at a time.
side-dip:Start in a side plank on your forearm.>Lower your hips slowly towards the floor.>Lift them as high as you can.
woodchop:Set the pulley high and stand side-on. Hold the handle with both hands.
band-chop:Fix the band high and stand side-on. Hold it with both hands.
crunch-machine:Set the seat so the pads rest on your upper chest or arms.
suitcase:Pick up one weight with a flat back and stand tall.
bar-roll:Kneel behind a bar with round plates and hold it at shoulder width.
bear:Go on your hands and knees and lift your knees just off the floor.
thruster:Hold the bar on the front of your shoulders, feet shoulder-width apart.
db-thruster:Hold the dumbbells at your shoulders, feet shoulder-width apart.
kb-thruster:Hold the bell or bells at your shoulders, feet shoulder-width apart.
power-clean:Stand over the bar as for a deadlift, hands just outside your knees.
db-high:Hold the dumbbells in front of your thighs and hinge slightly.
db-clean:Let the dumbbells hang beside your legs and hinge slightly.
kb-clean:Put the bell between your feet and hinge to grip it with one hand.
db-snatch:Put a dumbbell between your feet and grip it with one hand, back flat.
kb-snatch:Swing the bell once between your legs to start.
clean-press:Let the dumbbells hang beside your legs and hinge slightly.
wall-ball:Stand an arm's length from a wall with the ball at your chest.
squat-jack:Stand in a half squat with your hands at your chest.>Jump or step your feet out wide.>Bring them back in and stay low.
skater:Stand on one leg with the knee soft.>Push off to the side and land on the other leg.>Balance for a moment, then go back.
jump-lunge:Start in a lunge with both knees bent.>Jump and switch legs in the air.>Land softly and go straight into the next one.
plank-jack:Start in a push-up position.>Jump or step your feet out wide.>Bring them back in and keep your hips low.
inchworm:Stand tall with space in front of you.
butt-kick:Stand tall with your elbows bent.
squat-thrust:Stand with space behind you.
box-jump:Stand a short step away from a steady box. Start with a low one.
ball-slam:Stand with your feet shoulder-width apart and a ball that does not bounce.
air-bike:Set the saddle so your knee stays slightly bent at the bottom.
march:Stand tall with your elbows bent.`;

  // Warm-up (w) and cool-down (c) moves: id | name | when | movement patterns or muscles | seconds | u per side | how | drawing
  const MOVES = `
w-march|March on the spot|w|all|60||Start easy and lift your knees higher as you warm up.|knees
w-jacks|Step jacks|w|cond core|45||Step out side to side and swing your arms up.|F.stepjack
w-squat|Squat and reach|w|squat lunge quadiso full|40||Sit down slowly, then stand up and reach overhead.|squatreach
w-hinge|Hip hinge|w|hinge glute ham lowback full|40||Hands on your hips. Push them back until your thighs stretch, then stand.|hipshinge
w-legswing|Leg swings|w|squat hinge lunge glute ham adduct|25|u|Hold a wall and swing one leg forward and back, a little higher each time.|legswing||wallr
w-lunge|Step-back lunges|w|lunge squat glute|40||Step back, bend both knees gently and change legs.|lungeFree
w-bridge|Glute bridges|w|glute hinge ham|40||Lift your hips, squeeze, and lower slowly.|bridge||mat
w-calf|Slow calf raises|w|calf cond|30||Rise high, pause, and lower slowly.|calf
w-arms|Arm swings|w|hpush vpush hpull vpull delt reardelt|30||Swing both arms up overhead and back down.|armswing
w-open|Arm openers|w|hpush chestiso reardelt hpull shrug|30||Open your arms wide, then bring them together in front of you.|F.open
w-wall|Raised push-ups|w|hpush vpush tri chestiso|30||Hands on a table or wall. Easy, slow push-ups.|pushHands||table
w-proney|Lying W pulls|w|hpull vpull reardelt bi|30||Lie face down and pull your elbows to your ribs.|proneW||mat
w-inch|Walk-outs|w|core hinge vpush full|40||Fold forward, walk your hands out to a plank and walk back.|inchworm
w-bird|Bird dog|w|core lowback glute|25|u|Reach your opposite arm and leg long. Move slowly.|birddog||mat
c-quad|Standing thigh stretch|c|Quads Conditioning|30|u|Hold your foot behind you with your knees together. Hold a wall if you need to.|quadstretch
c-hipflex|Kneeling hip stretch|c|Quads Glutes Core|30|u|Kneel on one knee, squeeze that glute and ease your hips forward.|hipflexor||mat
c-ham|Seated forward reach|c|Hamstrings Conditioning Calves|40||Sit with long legs and reach forward from your hips.|seatfold||mat
c-glute|Figure-four stretch|c|Glutes Hamstrings|30|u|Lie down, put one ankle on the other knee and pull the thigh in.|figure4||mat
c-calf|Wall calf stretch|c|Calves Conditioning|30|u|Hands on a wall, back leg long, heel down.|calfstretch||wallr
c-frog|Seated knees-out stretch|c|Inner thighs|40||Sit with the soles of your feet together and let your knees drop.|F.butterfly
c-chest|Doorway chest stretch|c|Chest Shoulders Biceps|30||Put your forearms on a door frame and lean through gently.|F.door||posts
c-child|Child's pose|c|Back Lower back Shoulders Full body|40||Sit back towards your heels and reach your arms long.|child||mat
c-hug|Upper back hug|c|Shoulders Back|30||Wrap your arms around yourself and breathe into your upper back.|F.hug
c-tri|Overhead arm stretch|c|Triceps Shoulders|25|u|Drop one hand behind your head and press the elbow back gently.|overheadstretch
c-cobra|Lying chest lift|c|Core Chest|30||Lie face down and press your chest up. Keep your hips on the floor.|cobra||mat
c-arm|Forearm stretch|c|Biceps Forearms|25|u|Arm long, palm away, pull your fingers back gently.|forearm`;

  // Ready-made: name | group | level | about | exercises as id sets low-high rest, with + to pair with the next one
  const ROUTINES = `
Big three|Gym strength|2|Squat, bench and row for heavy, simple strength.|back-squat 5 5-5 150;bench-press 5 5-5 150;bar-row 5 5-5 120
Deadlift day|Gym strength|2|One heavy pull, then the muscles that support it.|deadlift 4 4-6 180;front-squat 3 5-8 120;lat-pull 3 8-10 90;back-ext 3 10-15 60;plank 3 30-60 45
Press day|Gym strength|2|Overhead and bench strength with shoulder balance.|ohp 5 4-6 150;close-bench 3 6-8 120;chest-row 3 8-10 90;face-pull 3 12-15 60
Heavy legs|Gym strength|2|Low reps for squat and hinge.|back-squat 5 3-5 180;rdl 4 6-8 120;leg-press 3 8-10 90;machine-calf 3 10-15 60
First day in the gym|Gym strength|1|Machines and simple moves, easy to learn.|leg-press 3 10-12 90;machine-press 3 10-12 75;cable-row 3 10-12 75;leg-curl 2 12-15 60;lat-pull 2 10-12 75;plank 2 20-40 45
Chest and triceps|Gym muscle|2|A classic push session for size.|bench-press 4 6-10 120;incline-db 3 8-12 90;cable-fly 3 12-15 60;pushdown 3 10-15 60+;oh-ext 3 10-15 60
Back and biceps|Gym muscle|2|Rows, pulldowns and curls.|lat-pull 4 8-12 90;bar-row 3 8-10 90;cable-row 3 10-12 75;face-pull 2 12-15 60;incline-curl 3 10-12 60+;hammer 3 10-12 60
Shoulders and arms|Gym muscle|2|Side shoulders, biceps and triceps in pairs.|db-press 4 8-12 90;lateral 4 12-15 45;rear-fly 3 12-15 45;ez-curl 3 8-12 60+;ez-skull 3 8-12 60;cable-hammer 2 12-15 45+;sl-pushdown 2 12-15 45
Legs for size|Gym muscle|2|Lots of work for thighs and glutes.|smith-squat 4 8-12 120;leg-press 3 10-15 90;rdl 3 8-12 90;leg-ext 3 12-15 45+;leg-curl 3 12-15 60;machine-calf 4 10-15 45
Glutes first|Gym muscle|1|Hip thrusts, hinges and side work.|hip-thrust 4 8-12 90;db-rdl 3 10-12 75;bulgarian 3 8-12 75;cable-kick 3 12-15 45;hip-abd 3 15-20 45
Upper body pump|Gym muscle|1|Push and pull in pairs, so you rest less.|machine-press 3 10-15 60+;cable-row 3 10-15 60;machine-ohp 3 10-15 60+;lat-pull 3 10-15 60;cable-curl 3 12-15 45+;pushdown 3 12-15 45
Full body with dumbbells|Dumbbells|1|Everything in one session with one pair.|goblet-squat 3 10-12 75;floor-press 3 8-12 75;db-row 3 8-12 60;db-rdl 3 10-12 75;db-press-st 2 8-12 60;dead-bug 2 8-12 45
Dumbbell upper body|Dumbbells|1|Chest, back, shoulders and arms at home.|db-bench 4 8-12 75;chest-row 4 8-12 75;db-press 3 8-12 75;lateral 3 12-15 45;db-curl 3 10-12 45+;oh-ext 3 10-12 45
Dumbbell legs|Dumbbells|1|Single-leg work that makes light weights feel heavy.|bulgarian 3 8-12 75;db-rdl 4 10-12 75;goblet-squat 3 12-15 60;db-thrust 3 10-15 60;db-calf 3 12-20 45
Dumbbell power circuit|Dumbbells|2|Fast full-body lifts with short rest.|db-thruster 4 8-10 45;db-snatch 3 6-8 45;renegade 3 6-10 45;db-swing 3 12-15 45;db-walk-lunge 3 10-12 60
Arms in 20 minutes|Dumbbells|1|Four moves in two pairs.|db-curl 3 10-12 45+;oh-ext 3 10-12 45;hammer 3 10-12 45+;db-kickback 3 12-15 45
Kettlebell basics|Kettlebells|1|Learn the hinge, squat, row and carry.|kb-dead 3 10-12 60;kb-goblet 3 8-12 60;kb-row 3 8-12 60;kb-floor 3 8-12 60;suitcase 3 30-40 45
Kettlebell flow|Kettlebells|2|Swings, cleans and presses for strength and lungs.|kb-swing 5 12-15 45;kb-clean 3 6-8 60;kb-press 3 5-8 60;kb-front-squat 3 8-10 60;kb-high 3 10-12 45
Hotel room|No equipment|1|Twenty-five minutes with no kit at all.|air-squat 3 12-20 45;push-up 3 6-15 45;rev-lunge 3 8-12 45;prone-row 3 10-15 45;glute-bridge 3 12-20 45;plank 3 30-45 30
Bodyweight strength|No equipment|2|Harder versions, slower reps.|split-squat 4 10-15 60;decline-push 4 6-12 60;sl-bridge 3 8-12 45;pike-push 3 5-10 60;slide-curl 3 6-10 60;hollow 3 20-40 45
Quiet neighbours|No equipment|1|No jumping, no noise.|box-squat 3 10-15 45;incline-push 3 8-15 45;glute-bridge 3 12-15 45;bird-dog 3 8-12 30;wall-sit 3 30-45 45;step-jack 3 40-40 20
Band workout|Bands|1|A whole session with one long band.|band-squat 3 12-15 60;band-press 3 10-15 60;band-row 3 10-15 60;band-rdl 3 12-15 60;band-apart 3 12-20 45;band-pallof 3 10-12 45
Strap session|Suspension straps|1|Your body weight, any level, anywhere to hang a strap.|trx-squat 3 12-15 45;trx-row 4 8-12 60;trx-push 3 8-12 60;trx-curl 3 8-12 60;trx-bi 2 10-12 45;trx-knee 3 8-12 45
Pull-up builder|Bars|1|Three ways to get to your first or next pull-up.|neg-pull 4 3-5 90;band-pulldown 3 10-12 60;dead-hang 3 20-40 60;prone-pull 3 10-15 45;hammer 3 10-12 45
Core in 15 minutes|Core|1|Resist, reach and curl.|dead-bug 3 8-12 30;side-plank 2 20-40 30;rev-crunch 3 10-15 30;bird-dog 2 8-12 30;plank 2 30-60 30
Strong core|Core|2|Loaded and hanging work.|leg-raise 3 8-12 60;pallof 3 10-12 45;cable-crunch 3 10-15 45;ab-wheel 3 6-10 60;db-carry 3 30-40 45
Healthy back|Core|1|Gentle strength for your trunk, glutes and upper back.|bird-dog 3 8-12 30;glute-bridge 3 12-15 45;side-plank 2 20-30 30;superman-rep 2 8-12 45;prone-y 3 10-15 45;hip-hinge 2 12-15 30
Desk posture|Core|1|Upper back, hips and chest after a day of sitting.|band-apart 3 12-20 30;wall-slide 3 10-12 30;face-pull 3 12-15 45;glute-bridge 3 12-15 30;split-squat 2 8-12 45;dead-bug 2 8-12 30
Cardio at home|Cardio|1|Low impact and no kit.|step-jack 4 40-40 20;shadow 4 40-40 20;march 4 40-40 20;inchworm 3 40-40 20;skater 4 40-40 20
Hard intervals|Cardio|2|Short, fast rounds.|burpee 4 30-30 30;mtn-climb 4 30-30 30;high-knees 4 30-30 30;squat-thrust 4 30-30 30;plank-jack 4 30-30 30
Rower and weights|Cardio|2|Rowing between simple lifts.|rower 5 60-60 60;goblet-squat 3 12-15 45;push-up 3 8-15 45;db-row 3 10-12 45;kb-swing 3 15-20 45
Support your running|Cardio|1|Single-leg strength, calves and trunk.|db-split 3 8-12 60;sl-rdl 3 8-12 45;sl-calf 3 10-15 45;step-up 3 8-12 60;side-plank 2 20-40 30;mini-walk 2 10-15 30`;

  const rows = t => t.trim().split('\n').map(l => l.split('|'));
  const steps = {}, act = {};
  DO.trim().split('\n').forEach(l => { const [p, a, b] = l.split('>'); p.split(' ').forEach(k => act[k] = [a, b]); });
  SETUP.trim().split('\n').forEach(l => { const i = l.indexOf(':'); steps[l.slice(0, i)] = l.slice(i + 1).split('>'); });
  const moves = Object.fromEntries(rows(MOVES).map(([id, name, when, fits, s, u, cue, p, held, near]) => [id, { id, name, when, fits:when === 'w' ? fits.split(' ') : fits, s:+s, side:u === 'u', cue, p, held:held || '', near:near || '', muscle:'', timed:true, move:true }]));
  const routines = rows(ROUTINES).map(([name, group, lv, about, list], i) => ({ id:'r' + i, name, group, lv:+lv, about,
    items:list.split(';').map(x => { const link = x.endsWith('+'), [id, sets, r, rest] = x.replace('+', '').split(' '), [lo, hi] = r.split('-'); return { id, sets:+sets, lo:+lo, hi:+hi, rest:+rest, ...(link ? { link:true } : {}) }; }) }));
  return { MORE:rows(MORE), act, steps, moves, routines };
})();
if (typeof module !== 'undefined') module.exports = Library;
