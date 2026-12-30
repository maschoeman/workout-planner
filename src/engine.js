/* Workout engine: exercise library, generator, schedule and progression. No DOM in here. */
var Engine = (() => {
  const More = typeof Library !== 'undefined' ? Library : require('./library.js');
  // id | name | pattern | muscle | equipment (+ = all needed, / = any one of these) | level 1-3 | flags | cue
  // flags: c compound, t timed (seconds), u per side, b bodyweight (no load),
  //        k loads the knee, l loads the lower back, s loads the shoulder
  const RAW = `
back-squat|Barbell back squat|squat|Quads|bar+rack|2|ckl|Brace, sit between your hips, drive the floor away.
front-squat|Barbell front squat|squat|Quads|bar+rack|3|ck|Elbows high, chest up, knees track over toes.
goblet-squat|Goblet squat|squat|Quads|db|1|ck|Hold one dumbbell at your chest, elbows inside your knees.
kb-goblet|Kettlebell goblet squat|squat|Quads|kb|1|ck|Hold the horns, stay tall, sit straight down.
leg-press|Leg press|squat|Quads|legpress|1|c|Lower until your hips are about to tuck, then press.
air-squat|Bodyweight squat, slow lower|squat|Quads||1|cbk|Three seconds down, one second pause, stand up.
box-squat|Sit-to-stand squat|squat|Quads||1|cb|Tap a chair lightly and stand without rocking.
band-squat|Banded squat|squat|Quads|band|1|ck|Stand on the band, hold it at your shoulders.
split-squat|Bodyweight split squat|lunge|Quads||1|cbuk|Long stance, drop the back knee straight down.
db-lunge|Dumbbell reverse lunge|lunge|Quads|db|1|cuk|Step back softly, push through the front heel.
bulgarian|Bulgarian split squat|lunge|Quads|db+bench/incl/box|2|cuk|Back foot on the bench, front shin close to vertical.
step-up|Dumbbell step-up|lunge|Glutes|db+box/bench|1|cuk|Push through the top foot, no bounce off the floor.
kb-lunge|Kettlebell reverse lunge|lunge|Quads|kb|1|cuk|Hold the bell at your chest and step back.
bar-lunge|Barbell walking lunge|lunge|Quads|bar|3|cukl|Short pause at the bottom of each step.
glute-step|Low step-up|lunge|Glutes||1|cbu|Use a sturdy low step and stand all the way up.
deadlift|Barbell deadlift|hinge|Hamstrings|bar|2|cl|Bar over mid-foot, flat back, push the floor away.
rdl|Barbell Romanian deadlift|hinge|Hamstrings|bar|2|cl|Hips back, soft knees, stop at a strong stretch.
db-rdl|Dumbbell Romanian deadlift|hinge|Hamstrings|db|1|cl|Slide the dumbbells down your thighs, hips back.
kb-swing|Kettlebell swing|hinge|Glutes|kb|2|cl|Snap the hips, let the arms float.
kb-dead|Kettlebell deadlift|hinge|Hamstrings|kb|1|cl|Bell between your ankles, stand tall.
pull-through|Cable pull-through|hinge|Glutes|cable|1|c|Rope between your legs, finish by squeezing your glutes.
band-rdl|Banded Romanian deadlift|hinge|Hamstrings|band|1|c|Stand on the band and push your hips back.
sl-rdl|Single-leg Romanian deadlift|hinge|Hamstrings||1|cbu|Reach long, hips level, touch a wall for balance.
hip-thrust|Barbell hip thrust|glute|Glutes|bar+bench/incl|2|c|Chin tucked, ribs down, full squeeze at the top.
db-thrust|Dumbbell hip thrust|glute|Glutes|db+bench/incl|1|c|Dumbbell across your hips, pause at the top.
glute-bridge|Glute bridge|glute|Glutes||1|b|Heels close, squeeze for two seconds at the top.
sl-bridge|Single-leg glute bridge|glute|Glutes||2|bu|Keep your hips level throughout.
leg-curl|Machine leg curl|ham|Hamstrings|legcurl|1||Control the way back for three seconds.
slide-curl|Sliding leg curl|ham|Hamstrings||2|b|Heels on a towel, hips up, slide out slowly.
bridge-walk|Hamstring bridge walkout|ham|Hamstrings||1|b|From a bridge, walk your heels out and back.
band-curl|Banded leg curl|ham|Hamstrings|band|1||Anchor the band low, curl your heels in.
leg-ext|Machine leg extension|quadiso|Quads|legext|1|k|Pause for one second at the top.
wall-sit|Wall sit|quadiso|Quads||1|btk|Thighs near parallel, back flat on the wall.
calf-raise|Standing calf raise|calf|Calves||1|b|Full stretch, full height, pause at both ends.
db-calf|Dumbbell calf raise|calf|Calves|db|1||Use a step so your heels can drop.
machine-calf|Machine calf raise|calf|Calves|calfm|1||Slow stretch, strong finish.
bench-press|Barbell bench press|hpush|Chest|bar+rack+bench/incl|2|cs|Shoulder blades pinned, bar to lower chest.
db-bench|Dumbbell bench press|hpush|Chest|db+bench/incl|1|cs|Elbows about 45 degrees from your sides.
incline-db|Incline dumbbell press|hpush|Chest|db+incl|1|cs|Bench at 30 degrees, press up and slightly in.
floor-press|Dumbbell floor press|hpush|Chest|db|1|c|Pause with your upper arms on the floor.
machine-press|Machine chest press|hpush|Chest|chestm|1|c|Handles level with mid-chest.
push-up|Push-up|hpush|Chest||1|cb|Straight line from head to heels.
incline-push|Hands-raised push-up|hpush|Chest||1|cb|Hands on a sturdy table, body in one line.
decline-push|Feet-raised push-up|hpush|Chest||2|cbs|Feet on a chair, ribs tucked.
band-press|Banded chest press|hpush|Chest|band|1|c|Band around your back, press forward.
cable-fly|Cable fly|chestiso|Chest|cable|1||Slight elbow bend, hug a barrel.
db-fly|Dumbbell fly|chestiso|Chest|db+bench/incl|2|s|Stop level with your chest.
ohp|Barbell overhead press|vpush|Shoulders|bar+rack|2|csl|Squeeze your glutes, press, head through.
db-press|Seated dumbbell press|vpush|Shoulders|db+incl|1|cs|Stop at ear height, press up without arching.
db-press-st|Standing dumbbell press|vpush|Shoulders|db|1|cs|Ribs down, press in a slight arc.
kb-press|Single-arm kettlebell press|vpush|Shoulders|kb|2|csu|Wrist straight, forearm vertical.
machine-ohp|Machine shoulder press|vpush|Shoulders|shoulderm|1|cs|Set the seat so the handles start at ear height.
landmine|Landmine press|vpush|Shoulders|bar+land|1|cu|Lean in and press up and away. Easy on shoulders.
pike-push|Pike push-up|vpush|Shoulders||2|cbs|Hips high, head travels between your hands.
band-ohp|Banded overhead press|vpush|Shoulders|band|1|cs|Stand on the band, press without arching.
bar-row|Barbell row|hpull|Back|bar|2|cl|Torso still, pull to your lower ribs.
db-row|One-arm dumbbell row|hpull|Back|db|1|cu|Hand supported, pull your elbow to your hip.
chest-row|Chest-supported dumbbell row|hpull|Back|db+incl|1|c|Chest on an incline bench, no swinging.
cable-row|Seated cable row|hpull|Back|rowm/cable|1|c|Tall chest, pull to your navel.
kb-row|Kettlebell row|hpull|Back|kb|1|cu|Hinge, brace, row without twisting.
band-row|Banded row|hpull|Back|band|1|c|Anchor at chest height, squeeze your shoulder blades.
prone-row|Prone W pull|hpull|Back||1|b|Face down, lift your chest slightly, pull elbows to ribs.
pull-up|Pull-up|vpull|Back|pull|3|cb|Start from a dead hang, chest to the bar.
chin-up|Chin-up|vpull|Back|pull|2|cb|Palms facing you, full range.
neg-pull|Slow-lowering pull-up|vpull|Back|pull|1|cb|Step up to the top, lower for five seconds.
lat-pull|Lat pulldown|vpull|Back|latm|1|c|Pull your elbows down to your back pockets.
band-pulldown|Banded pulldown|vpull|Back|band|1|c|Anchor high, pull to your collarbones.
db-pullover|Dumbbell pullover|vpull|Back|db+bench/incl|2|s|Ribs down, long arms, feel your lats stretch.
prone-pull|Prone lat pull|vpull|Back||1|b|Face down, reach long, pull elbows down to your sides.
lateral|Dumbbell lateral raise|delt|Shoulders|db|1||Lead with your elbows, stop at shoulder height.
cable-lat|Cable lateral raise|delt|Shoulders|cable|1|u|Light weight, no shrugging.
band-lat|Banded lateral raise|delt|Shoulders|band|1||Slow lower, constant tension.
face-pull|Cable face pull|reardelt|Shoulders|cable|1||Pull towards your eyebrows, thumbs back.
rear-fly|Dumbbell rear fly|reardelt|Shoulders|db|1||Hinge over, move only at the shoulder.
band-apart|Band pull-apart|reardelt|Shoulders|band|1||Straight arms, squeeze behind you.
prone-y|Prone Y raise|reardelt|Shoulders||1|b|Thumbs up, lift from your shoulder blades.
db-curl|Dumbbell curl|bi|Biceps|db|1||Elbows still, turn your palms up.
hammer|Hammer curl|bi|Biceps|db|1||Thumbs up all the way.
bar-curl|Barbell curl|bi|Biceps|bar/ezbar|1||No swinging. Lower for three seconds.
cable-curl|Cable curl|bi|Biceps|cable|1||Step back so the cable stays tight.
band-bi|Banded curl|bi|Biceps|band|1||Stand on the band, slow lower.
pushdown|Cable pushdown|tri|Triceps|cable|1||Elbows pinned, lock out fully.
oh-ext|Overhead dumbbell extension|tri|Triceps|db|1|s|Elbows forward, deep stretch.
skull|Lying dumbbell extension|tri|Triceps|db+bench/incl|2||Lower beside your ears.
close-push|Close-hand push-up|tri|Triceps||2|cb|Hands under your chest, elbows back.
band-tri|Banded pushdown|tri|Triceps|band|1||Anchor high, finish with straight arms.
plank|Plank|core|Core||1|bt|Squeeze glutes, pull elbows towards toes.
side-plank|Side plank|core|Core||1|btu|Hips high, straight line.
dead-bug|Dead bug|core|Core||1|bu|Lower back stays flat on the floor.
bird-dog|Bird dog|core|Core||1|bu|Reach long and keep your hips square.
hollow|Hollow hold|core|Core||2|btl|Lower back pressed down, arms long.
leg-raise|Hanging knee raise|core|Core|pull|2|b|Curl your pelvis up, no swinging.
pallof|Pallof press|core|Core|cable|1|u|Press out and resist the twist.
cable-crunch|Cable crunch|core|Core|cable|1||Curl your ribs towards your hips.
band-pallof|Banded Pallof press|core|Core|band|1|u|Press out, stay square.
mtn-climb|Mountain climbers|cond|Conditioning||1|bt|Hands under shoulders, quick light feet.
jacks|Jumping jacks|cond|Conditioning||1|btk|Easy rhythm, soft landings.
step-jack|Step jacks|cond|Conditioning||1|bt|Low impact: step out side to side, arms up.
burpee|Burpee|cond|Conditioning||2|btkl|Steady pace you can repeat every round.
shadow|Shadow boxing|cond|Conditioning||1|bt|Stay light on your feet, breathe with each punch.
high-knees|High knees|cond|Conditioning||1|btk|Tall posture, quick contacts.
kb-swing-t|Timed kettlebell swings|cond|Conditioning|kb|2|tl|Crisp hips. Stop when they slow down.
rower|Rowing machine|cond|Conditioning|rower|1|bt|Legs, body, arms. Hard but repeatable.
bike|Exercise bike intervals|cond|Conditioning|bike|1|bt|Fast legs, moderate resistance.
incline-walk|Fast incline walk|cond|Conditioning|tread|1|bt|Steep and brisk, hands off the rails.
trap-dead|Trap bar deadlift|hinge|Hamstrings|trap|1|c|Stand in the middle, chest up, push the floor away.
smith-squat|Smith machine squat|squat|Quads|smith|1|ck|Feet slightly forward, sit straight down.
hack-squat|Hack squat machine|squat|Quads|hack|2|ck|Back flat on the pad, slow lower.
trx-squat|Suspension squat|squat|Quads|trx|1|cb|Hold the straps lightly and sit back.
smith-lunge|Smith machine split squat|lunge|Quads|smith|2|cuk|Long stance, drop the back knee straight down.
box-step|Box step-up|lunge|Glutes|box|1|cbu|Push through the whole top foot, slow on the way down.
back-ext|Back extension|hinge|Hamstrings|hyper|1|b|Fold at the hips and squeeze your glutes to rise.
ball-curl|Stability ball leg curl|ham|Hamstrings|ball|1|b|Hips high, pull the ball towards you.
trx-curl|Suspension leg curl|ham|Hamstrings|trx|2|b|Heels in the straps, hips up, curl in.
hip-abd|Hip abduction machine|glute|Glutes|abduct|1||Push out, pause, and return slowly.
mini-bridge|Banded glute bridge|glute|Glutes|mini|1|b|Band above your knees, push out as you lift.
mini-walk|Banded side walk|glute|Glutes|mini|1|bu|Stay low, small steps, constant tension.
cable-kick|Cable glute kickback|glute|Glutes|cable|1|u|Hinge slightly and sweep your leg back.
smith-calf|Smith machine calf raise|calf|Calves|smith|1||Full stretch, pause at the top.
smith-bench|Smith machine bench press|hpush|Chest|smith+bench/incl|1|cs|Bar to lower chest, elbows about 45 degrees.
incline-bar|Incline barbell press|hpush|Chest|bar+rack+incl|2|cs|Bar to upper chest, shoulder blades pinned.
dip|Dip|hpush|Chest|dip|2|cbs|Lean forward slightly, stop at a comfortable depth.
trx-push|Suspension push-up|hpush|Chest|trx|2|cb|Keep the straps still and your body in one line.
cable-press|Standing cable press|hpush|Chest|cable|1|c|Split stance, press forward without twisting.
pec-deck|Pec deck fly|chestiso|Chest|pec|1||Slight elbow bend, squeeze for one second.
smith-ohp|Smith machine shoulder press|vpush|Shoulders|smith+incl|1|cs|Bar to chin height, press up.
arnold|Arnold press|vpush|Shoulders|db+incl|2|cs|Start with palms facing you and turn as you press.
trx-row|Suspension row|hpull|Back|trx|1|cb|Body straight, pull your chest to the handles.
smith-row|Smith bar inverted row|hpull|Back|smith|1|cb|Set the bar at waist height, pull your chest to it.
rack-row|Racked bar inverted row|hpull|Back|bar+rack|1|cb|Bar at waist height in the rack, chest to the bar.
assist-pull|Assisted pull-up machine|vpull|Back|apull|1|cb|Use less help as you get stronger.
cable-down|Cable straight-arm pulldown|vpull|Back|cable|1||Arms long, sweep the bar to your thighs.
plate-raise|Weight plate front raise|delt|Shoulders|plate|1||Raise to eye level without swinging.
kb-high|Kettlebell high pull|delt|Shoulders|kb|2|cs|Hips first, elbows high and wide.
rear-pec|Reverse pec deck|reardelt|Shoulders|pec|1||Sweep back with long arms.
trx-y|Suspension Y raise|reardelt|Shoulders|trx|2|b|Arms long, rise into a Y shape.
ez-curl|EZ bar curl|bi|Biceps|ezbar|1||Elbows still, slow lower.
incline-curl|Incline dumbbell curl|bi|Biceps|db+incl|2||Arms hang behind you, no swinging.
kb-curl|Kettlebell curl|bi|Biceps|kb|1||Hold the sides of the handle, elbows still.
trx-bi|Suspension curl|bi|Biceps|trx|1|b|Lean back, elbows high, curl to your forehead.
ez-skull|EZ bar lying extension|tri|Triceps|ezbar+bench/incl|2||Lower behind your head, elbows still.
bench-dip|Bench dip|tri|Triceps|bench/box|1|bs|Hips close to the bench, elbows back.
kb-ext|Overhead kettlebell extension|tri|Triceps|kb|1|s|Hold the handle, elbows forward.
trx-tri|Suspension triceps extension|tri|Triceps|trx|1|b|Lean in, bend only at the elbows.
ab-wheel|Ab wheel rollout|core|Core|wheel|2|bl|Ribs down, go only as far as your back stays flat.
ball-crunch|Stability ball crunch|core|Core|ball|1|b|Lower back on the ball, curl up slowly.
ball-stir|Stability ball stir the pot|core|Core|ball|2|bt|Plank on the ball, draw small circles.
kb-carry|Kettlebell carry|core|Core|kb|1|tu|Walk tall and do not lean.
db-carry|Dumbbell carry|core|Core|db|1|t|Heavy dumbbells, short steps, tall posture.
trx-knee|Suspension knee tuck|core|Core|trx|2|b|Feet in the straps, pull your knees in.
rope-skip|Skipping rope|cond|Conditioning|rope|1|btk|Small jumps, turn the rope with your wrists.
tread-run|Treadmill intervals|cond|Conditioning|tread|2|btk|Fast but controlled, step off safely between rounds.
elliptical|Elliptical intervals|cond|Conditioning|ellip|1|bt|Push and pull with your arms too.
stairs|Stepmill or stair climber|cond|Conditioning|stairs|1|btk|Whole foot on the step, light hands.
ski-erg|Ski erg|cond|Conditioning|ski|1|bt|Hinge and drive down with your core.
box-tap|Box toe taps|cond|Conditioning|box|1|bt|Quick light taps, stay on the balls of your feet.`;

  const LIB = {};
  // Muscles that help, by movement. The main muscle is left out.
  const HELP = { squat:['Glutes','Core'], lunge:['Glutes','Hamstrings','Quads'], hinge:['Glutes','Hamstrings','Lower back'], glute:['Hamstrings'], ham:['Calves'], hpush:['Triceps','Shoulders'], vpush:['Triceps','Core'],
    hpull:['Biceps','Forearms'], vpull:['Biceps','Forearms'], chestiso:['Shoulders'], reardelt:['Back'], bi:['Forearms'], tri:[], shrug:['Forearms'], lowback:['Glutes'], full:['Quads','Glutes','Shoulders','Back'], core:[], cond:['Quads','Calves'] };
  [...RAW.trim().split('\n').map(l => l.split('|')), ...More.MORE].forEach(([id, name, pat, muscle, eq, lv, fl, cue, extra]) => {
    LIB[id] = { ...(extra ? { extra:true } : {}), id, name, pat, muscle, eq: eq ? eq.split('+') : [], lv: +lv, cue,
      compound: fl.includes('c'), timed: fl.includes('t'), side: fl.includes('u'),
      body: fl.includes('b'), avoid: ['k', 'l', 's'].filter(f => fl.includes(f)), sec: (HELP[pat] || []).filter(m => m !== muscle) };
  });

  const PAT = { squat:'Squat', lunge:'Single leg', hinge:'Hip hinge', glute:'Glutes', ham:'Hamstrings', quadiso:'Quads',
    calf:'Calves', hpush:'Horizontal press', chestiso:'Chest fly', vpush:'Overhead press', hpull:'Row', vpull:'Pulldown',
    delt:'Side shoulder', reardelt:'Rear shoulder', bi:'Biceps', tri:'Triceps', core:'Core', cond:'Conditioning', adduct:'Inner thighs', shrug:'Shrugs', lowback:'Lower back', fore:'Forearms', full:'Full body', other:'Your own' };

  const KIT = {
    'Free weights': { bar:'Barbell', rack:'Squat rack', db:'Dumbbells', kb:'Kettlebells', ezbar:'EZ curl bar', trap:'Trap bar', plate:'Loose weight plates', land:'Landmine attachment', medball:'Medicine ball' },
    'Benches and supports': { bench:'Flat bench', incl:'Adjustable bench', box:'Box or step', ball:'Stability ball', preachb:'Preacher bench' },
    'Bars, straps and bands': { pull:'Pull-up bar', dip:'Dip bars', trx:'Suspension straps', band:'Long resistance bands', mini:'Mini loop bands', wheel:'Ab wheel' },
    'Cables and machines': { cable:'Cable pulley', latm:'Lat pulldown', rowm:'Seated row', chestm:'Chest press', pec:'Pec deck', shoulderm:'Shoulder press', apull:'Assisted pull-up',
      smith:'Smith machine', legpress:'Leg press', hack:'Hack squat', legext:'Leg extension', legcurl:'Leg curl', calfm:'Calf raise', abduct:'Hip abduction', adductm:'Hip adduction', latraise:'Lateral raise', bicepm:'Biceps curl', tricepm:'Triceps press', crunchm:'Ab crunch', hyper:'Back extension bench' },
    'Cardio': { tread:'Treadmill', bike:'Exercise bike', airbike:'Assault or air bike', rower:'Rowing machine', ellip:'Elliptical', stairs:'Stepmill or stair climber', ski:'Ski erg', rope:'Skipping rope' } };
  // Other names people use for equipment and exercises, for the search box.
  const ALSO = { bar:'olympic bar', rack:'power rack cage', db:'dumbell db', kb:'kettle bell', ezbar:'ez-bar curl bar', trap:'hex bar', land:'land mine t-bar', medball:'med ball slam ball', incl:'incline bench', box:'plyo box stepper bench', ball:'swiss ball gym ball exercise ball', preachb:'scott bench',
    pull:'pullup chinup bar', dip:'parallel bars dip station captains chair', trx:'trx suspension trainer rings', band:'theraband tube resistance band', mini:'booty band loop', wheel:'ab roller',
    cable:'cable machine crossover functional trainer', latm:'lat pull down machine pulldown', rowm:'row machine low row', chestm:'chest press machine hammer strength', pec:'pec fly machine chest fly butterfly peck deck', shoulderm:'shoulder press machine overhead', apull:'assisted chin dip machine gravitron', smith:'smiths machine',
    legpress:'leg press machine sled', hack:'hack squat machine', legext:'leg extension machine quad', legcurl:'hamstring curl machine lying seated', calfm:'calf machine', abduct:'abductor machine outer thigh', adductm:'adductor machine inner thigh', latraise:'side raise machine', bicepm:'arm curl machine', tricepm:'tricep extension machine', crunchm:'abdominal machine', hyper:'hyperextension roman chair ghd',
    tread:'tread mill running machine run walk jog', bike:'stationary spin bike spinning cycle cycling upright recumbent watt bike', airbike:'assault airbike echo bike fan bike airdyne', rower:'rower row erg concept 2 rowerg ergometer', ellip:'cross trainer crosstrainer eliptical arc trainer', stairs:'step mill stairmaster stairclimber stair master step machine stepper stairs', ski:'skierg ski machine concept 2', rope:'jump rope skip rope' };
  const words = e => [e.name, e.muscle, e.muscle === 'Conditioning' ? 'cardio' : '', PAT[e.pat], ...(e.eq || []).flatMap(q => q.split('/').flatMap(o => [EQUIP[o], ALSO[o]]))].filter(Boolean).join(' ').toLowerCase();
  // Does a search fit the text? near also allows a typing mistake or two in longer words.
  function finds(q, text, near) {
    const t = text.split(/[^a-z0-9]+/), off = (a, b) => { let p = [], c = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const o = p; p = c; c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], o[j - 2] + 1); } } return c[b.length]; };
    return q.toLowerCase().split(/[^a-z0-9]+/).every(w => t.some(x => x.includes(w)) || (near && w.length > 3 && t.some(x => x[0] === w[0] && off(w, x) <= (w.length > 6 ? 2 : 1))));
  }
  const EQUIP = Object.assign({}, ...Object.values(KIT));
  const FULL = Object.keys(EQUIP).filter(k => !['trap','land','hack','ski','abduct','medball','preachb','adductm','latraise','bicepm','tricepm','crunchm'].includes(k));
  const PRESETS = { full:['Full gym', FULL], home:['Dumbbell home gym', ['db','incl','band','mini','pull']], garage:['Garage gym', ['bar','rack','db','incl','plate','pull','band']], none:['Bodyweight only', []] };
  // The first version had eight broad equipment types and one place. Turn that into places.
  const OLD = { bar:['bar','rack'], db:['db'], bench:['bench','incl'], kb:['kb'], band:['band'], pull:['pull'], cardio:['tread','bike','rower'],
    cable:['cable','latm','rowm','legpress','legext','legcurl','calfm','chestm','shoulderm'] };
  const upgrade = p => !p || p.places ? p : (({ equip, ...r }) => ({ ...r, dayPlace:{}, places:[
    { id:'gym', name:'Gym', equip:[...new Set((equip || []).flatMap(q => OLD[q] || []))], max:{} },
    { id:'home', name:'Home gym', equip:[...PRESETS.home[1]], max:{}, guess:true }] }))(p);
  const placeOf = (p, id) => p.places.find(x => x.id === id) || p.places[0];
  const at = (p, id) => { const x = placeOf(p, id); return { ...p, equip:x.equip, max:x.max || {}, place:x.id }; };
  const GOALS = {
    muscle:  { name:'Build muscle',    c:{ sets:3, lo:8,  hi:12, rest:90 },  i:{ sets:3, lo:10, hi:15, rest:60 } },
    strength:{ name:'Get stronger',    c:{ sets:4, lo:4,  hi:6,  rest:150 }, i:{ sets:3, lo:8,  hi:12, rest:75 } },
    fit:     { name:'Lose fat, get fit', c:{ sets:3, lo:10, hi:15, rest:60 }, i:{ sets:3, lo:12, hi:15, rest:45 } },
    health:  { name:'Stay healthy',    c:{ sets:2, lo:8,  hi:12, rest:75 },  i:{ sets:2, lo:10, hi:15, rest:60 } } };

  // Slots are in priority order: a short session keeps the first ones.
  const FOCUS = {
    fullA: { name:'Full body A', slots:['squat','hpush','hpull','core','hinge','delt','bi','calf'] },
    fullB: { name:'Full body B', slots:['hinge','vpush','vpull','core','lunge','tri','reardelt','bi'] },
    fullC: { name:'Full body C', slots:['lunge','hpull','hpush','core','glute','vpush','tri','calf'] },
    full:  { name:'Full body',   slots:['squat','hpush','hpull','hinge','core','vpush','lunge','bi','tri'] },
    upperA:{ name:'Upper body A', slots:['hpush','hpull','vpush','vpull','bi','tri','reardelt','chestiso'] },
    upperB:{ name:'Upper body B', slots:['vpull','vpush','hpull','hpush','delt','tri','bi','reardelt'] },
    upper: { name:'Upper body',  slots:['hpush','hpull','vpush','vpull','delt','bi','tri','chestiso'] },
    lowerA:{ name:'Lower body A', slots:['squat','hinge','core','lunge','ham','calf','quadiso'] },
    lowerB:{ name:'Lower body B', slots:['hinge','lunge','core','glute','squat','calf','ham'] },
    lower: { name:'Lower body',  slots:['squat','hinge','lunge','core','ham','calf','glute'] },
    push:  { name:'Push',        slots:['hpush','vpush','delt','tri','chestiso','core','hpush'] },
    pull:  { name:'Pull',        slots:['vpull','hpull','reardelt','bi','hpull','core','bi'] },
    legs:  { name:'Legs',        slots:['squat','hinge','lunge','ham','calf','core','glute'] },
    core:  { name:'Core',        slots:['core','core','core','core','glute','core'] },
    cond:  { name:'Conditioning', slots:['cond','cond','cond','core','cond','cond','core'] } };
  const SPLIT = { 1:['full'], 2:['fullA','fullB'], 3:['fullA','fullB','fullC'], 4:['upperA','lowerA','upperB','lowerB'],
    5:['push','pull','legs','upper','lower'], 6:['push','pull','legs','push','pull','legs'],
    7:['push','pull','legs','cond','upper','lower','core'] };
  const ONEOFF = ['full','upper','lower','push','pull','legs','core','cond'];

  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const fits = (e, equip) => e.eq.every(q => q.split('/').some(o => equip.includes(o)));
  const uses = (e, q) => e.eq.some(x => x.split('/').includes(q));
  const usable = (e, p) => fits(e, p.equip) && e.lv <= p.level && !e.avoid.some(a => p.avoid.includes(a));

  const setTime = (x, e) => (e.timed ? x.lo : 35) * (e.side ? 1.8 : 1) + x.rest;
  // An exercise linked to the next one is a superset: no rest between the two, only a short change-over.
  const minutes = (items, lib = LIB) => Math.round((300 + items.reduce((s, x, i) => s + 30 + x.sets * (setTime(x, lib[x.id] || {}) - (x.link && items[i + 1] ? x.rest - 10 : 0)), 0)) / 60);
  // The run of linked exercises that item i belongs to, as [first, last].
  const group = (items, i) => { let a = i, b = i; while (a > 0 && items[a - 1].link) a--; while (items[b].link && b < items.length - 1) b++; return [a, b]; };
  // Pair up smaller moves that do not get in each other's way.
  function pair(items, lib = LIB) {
    const out = items.map(({ link, ...x }) => x);
    for (let i = 1; i < out.length - 1; i++) {
      const a = lib[out[i].id], b = lib[out[i + 1].id]; if (!a || !b || a.pat === 'cond' || b.pat === 'cond') continue;
      if (a.muscle !== b.muscle && !(a.compound && b.compound && a.pat !== 'hpush' && a.pat !== 'vpush') && !a.sec.includes(b.muscle) && !b.sec.includes(a.muscle)) { const n = Math.max(out[i].sets, out[i + 1].sets); out[i].link = true; out[i].sets = out[i + 1].sets = n; i++; }
    }
    return out;
  }

  function dose(e, goal) {
    const g = GOALS[goal];
    if (e.pat === 'cond') return { id:e.id, sets:4, lo:40, hi:40, rest:20 };
    if (e.timed) return { id:e.id, sets:Math.min(3, g.i.sets), lo:30, hi:60, rest:45 };
    const d = e.compound && !e.body ? g.c : g.i;
    if (e.pat === 'core') return { id:e.id, sets:Math.min(3, g.i.sets), lo:8, hi:15, rest:45 };
    if (e.body && e.compound) return { id:e.id, sets:g.c.sets, lo:Math.max(5, g.c.lo - 2), hi:15, rest:Math.min(90, g.c.rest) };
    return { id:e.id, ...d };
  }

  const listed = m => { const l = m.map((x, i) => i ? x.toLowerCase() : x); return l.length > 3 ? `${l.slice(0, 2).join(', ')} and ${l.length - 2} more` : l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0]; };
  // focus: a key of FOCUS, or a list of muscles from BODY.
  function build(focus, p, seed, used = new Set()) {
    const own = Array.isArray(focus) ? BODY.filter(m => focus.includes(m)) : null, pats = new Set();
    const r = rng(seed), items = [], mine = new Set(), budget = p.minutes + 3;
    const pick = pat => {
      const c = Object.values(LIB).filter(e => (own ? e.muscle === pat : e.pat === pat) && !mine.has(e.id) && usable(e, p));
      if (!c.length) return null;
      const score = e => r() * 1.6 - (e.extra ? .5 : 0) + (used.has(e.id) ? -1.5 : 0) + (!e.eq.length ? 0 : !e.body || pat === 'cond' ? 1.4 : uses(e, 'pull') || uses(e, 'dip') || uses(e, 'apull') ? 1.1 : .3) + (e.compound ? .4 : 0)
        + (p.goal === 'strength' && uses(e, 'bar') ? 1.2 : 0) + (e.lv === p.level ? .3 : 0)
        + (own && pats.has(e.pat) ? -1.2 : 0) + (own && e.compound && !items.some(x => LIB[x.id].muscle === pat) ? .8 : 0);
      return c.map(e => [score(e), e]).sort((a, b) => b[0] - a[0])[0][1];
    };
    // Chosen muscles take turns, so a short session still reaches each of them.
    let slots = own ? Array(own.length === 1 ? 5 : own.length === 2 ? 4 : own.length === 3 ? 3 : 2).fill(own).flat() : FOCUS[focus].slots;
    if (!own && p.goal === 'fit' && !['cond','core'].includes(focus)) slots = [...slots.slice(0, 3), 'cond', ...slots.slice(3)];
    for (const pat of slots) {
      const e = pick(pat); if (!e) continue;
      const x = dose(e, p.goal);
      if (minutes([...items, x]) > budget) {
        x.sets = 2;
        if (items.length < 3) { items.forEach(i => i.sets = Math.min(i.sets, 2)); }
        else if (minutes([...items, x]) > budget) continue;
      }
      items.push(x); mine.add(e.id); used.add(e.id); pats.add(e.pat);
    }
    // Spare time becomes extra sets on the main lifts, up to five each.
    for (let n = 0; n < 2; n++) for (const x of items) {
      if (x.sets < 5 && minutes(items) + setTime(x, LIB[x.id]) / 60 <= p.minutes) x.sets++;
    }
    // Per-side moves can overrun a very short session: trim rest before giving up.
    for (let n = 0; n < 4 && minutes(items) > p.minutes + 4; n++) items.forEach(x => x.rest = Math.max(45, Math.round(x.rest * .8 / 5) * 5));
    const order = i => { const e = LIB[i.id]; return e.pat === 'cond' ? 3 : e.pat === 'core' ? 2 : e.compound ? 0 : 1; };
    if (focus !== 'cond') items.sort((a, b) => order(a) - order(b));
    return own ? { id: uid(), name: listed(own), focus: null, muscles: own, items, place: p.place } : { id: uid(), name: FOCUS[focus].name, focus, items, place: p.place };
  }

  // The same workout with other equipment: keep what fits, replace the rest like for like.
  const NEAR = { squat:['lunge'], lunge:['squat'], hinge:['glute','ham'], glute:['hinge'], ham:['hinge','glute'], quadiso:['squat','lunge'], hpush:['vpush','chestiso'], chestiso:['hpush'],
    vpush:['hpush','delt'], hpull:['vpull','reardelt'], vpull:['hpull'], delt:['vpush','reardelt'], reardelt:['hpull'], bi:['hpull'], tri:['hpush'], calf:[], core:[], cond:[] };
  function adapt(w, p, lib = LIB) {
    const have = new Set(w.items.map(x => x.id)); let changed = 0;
    const items = w.items.map(x => {
      const e = lib[x.id]; if (!e || fits(e, p.equip)) return x;
      changed++;
      for (const pat of [e.pat, ...(NEAR[e.pat] || [])]) {
        const c = Object.values(LIB).filter(n => n.pat === pat && !have.has(n.id) && usable(n, p)).sort((a, b) => (b.eq.length > 0) - (a.eq.length > 0) || (b.compound === e.compound) - (a.compound === e.compound) || b.lv - a.lv)[0];
        if (c) { have.add(c.id); const d = dose(c, p.goal); return { ...(c.timed === e.timed && c.body === e.body ? x : d), id:c.id, sets:x.sets, ...(x.link ? { link:true } : {}) }; }
      }
      return null;
    }).filter(Boolean);
    return { ...w, items, place:p.place, changed };
  }

  function makePlan(p, seed, start) {
    const days = [...p.days].sort((a, b) => a - b), keys = SPLIT[days.length], used = new Set(), workouts = [], week = {};
    const seen = {};
    days.forEach((d, i) => {
      const k = keys[i], w = build(k, at(p, p.dayPlace?.[d]), seed + i * 101, used);
      if (keys.filter(q => q === k).length > 1) { seen[k] = (seen[k] || 0) + 1; w.name += ' ' + seen[k]; }
      workouts.push(w); week[d] = w.id;
    });
    return { workouts, week, moves: {}, start, seed };
  }

  // Dates are local calendar strings, YYYY-MM-DD. Weekdays run 0 = Monday to 6 = Sunday.
  const ds = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const add = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
  const dow = s => (pd(s).getDay() + 6) % 7;
  const monday = s => add(s, -dow(s));
  const planned = (plan, date) => {
    if (!plan || date < plan.start) return null;
    const id = date in plan.moves ? plan.moves[date] : plan.week[dow(date)];
    return id && plan.workouts.find(w => w.id === id) || null;
  };

  const conv = (v, from, to) => from === to || v == null ? v : from === 'kg' ? Math.round(v * 2.20462 / 2.5) * 2.5 : Math.round(v / 2.20462 * 2) / 2;
  const step = (e, u) => { const lb = u === 'lb';
    if (uses(e, 'kb')) return lb ? 9 : 4;
    if (['bar','smith','trap','ezbar'].some(q => uses(e, q))) return ['squat','hinge','glute'].includes(e.pat) ? (lb ? 10 : 5) : (lb ? 5 : 2.5);
    if (uses(e, 'db')) return lb ? 5 : 2;
    return lb ? 5 : 2.5; };
  const oneRM = (w, r) => r < 1 || !w ? 0 : r === 1 ? w : w * (1 + Math.min(r, 15) / 30);

  // What to aim for next, from the last time this exercise was done. logs: newest first.
  function target(x, e, logs, u, today, place, easy) {
    let t = aim(x, e, place ? [...logs.filter(l => l.place === place.id), ...logs.filter(l => l.place !== place.id)] : logs, u, today);
    if (easy && t.w) { const st = step(e, u); t = { ...t, w:Math.max(st, Math.round(t.w * .9 / st) * st), r:x.lo, why:'Lighter first week of a new block' }; }
    const kind = ['db','kb','bar'].find(q => uses(e, q)), m = kind && place?.max?.[kind], max = m ? conv(m, place.max.u || u, u) : null;
    if (max && t.w > max) { const heavy = t.last.w >= max; return { ...t, w:max, r:heavy ? Math.min(30, Math.max(x.hi, Math.min(...t.last.sets.map(s => s.r)) + 1)) : x.hi, why:'Your heaviest here, so add reps' }; }
    return t;
  }
  // A reason noted with an exercise (n) says why it went differently, so a short set is not read as lost strength.
  function aim(x, e, logs, u, today) {
    for (const l of logs) {
      const h = l.items?.find(i => i.id === x.id && i.sets.some(s => !s.k)); if (!h) continue;
      const sets = h.sets.filter(s => !s.k), w = conv(Math.max(...sets.map(s => s.w || 0)), l.u, u) || null;
      const top = sets.filter(s => !w || conv(s.w, l.u, u) === w), low = Math.min(...top.map(s => s.r));
      const last = { date:l.date, w, sets:sets.map(s => ({ w:conv(s.w, l.u, u), r:s.r })) };
      const full = sets.length >= x.sets && top.length === sets.length;
      const days = (pd(today) - pd(l.date)) / 864e5;
      if (w && days > 21) { const st = step(e, u); return { w: Math.max(st, Math.floor(w * .9 / st) * st), r: x.lo, last, why:'Lighter after a break' }; }
      const st1 = step(e, u), why = h.n?.r;
      if (why === 'pain') return { w, r: Math.max(1, Math.min(low, x.hi)), last, why:`No increase: you noted ${h.n.a ? h.n.a.toLowerCase() + ' ' : ''}pain last time` };
      if (why === 'heavy' && w) return { w: Math.max(st1, w - st1), r: x.lo, last, why:'Lighter: it was too heavy last time' };
      if (why && (low < x.lo || sets.length < x.sets)) { const before = aim(x, e, logs.filter(o => o !== l), u, today); return before.last && (!w || before.w) ? { ...before, last, why:'Your usual target. Last time had a reason' } : { w, r: x.lo, last, why:'Same weight. Last time had a reason' }; }
      if (w && low < x.lo - 2 && l.effort !== 'hard') { const st = step(e, u); return { w: Math.max(st, Math.floor(oneRM(w, low) / (1 + x.lo / 30) / st) * st), r: x.lo, last, why:'Lighter, for more reps' }; }
      if (l.effort === 'hard') return { w, r: Math.min(x.hi, Math.max(low, 1)), last, why:'Repeat, last time was hard' };
      if (e.timed) return { w, r: Math.min(x.hi, low + 5), last, why: low < x.hi ? '5 seconds longer' : 'Hold steady' };
      if (w && full && low >= x.hi) return { w: w + step(e, u), r: x.lo, last, why:'Heavier: you hit every rep' };
      return { w, r: Math.max(x.lo, Math.min(x.hi, low + 1)), last, why: low < x.hi ? 'One more rep than last time' : 'Hold steady' };
    }
    return { w: null, r: x.lo, last: null, why: e.body ? 'Stop with 2 good reps left' : 'Pick a weight you could lift 2 more times' };
  }

  function bests(logs, u) { // oldest first in, best estimated max per exercise out
    const b = {};
    [...logs].sort((a, z) => a.at - z.at).forEach(l => (l.items || []).forEach(i => i.sets.filter(s => !s.k).forEach(s => {
      const v = oneRM(conv(s.w, l.u, u), s.r); if (v && (!b[i.id] || v > b[i.id].v + .01)) b[i.id] = { v, w:conv(s.w, l.u, u), r:s.r, date:l.date }; })));
    return b;
  }
  const alts = (id, p, lib = LIB) => { const e = lib[id]; return Object.values(lib).filter(x => x.id !== id && x.pat === e.pat && (x.own || usable(x, p))); };

  // ---------- Warm-up and cool-down ----------
  const MOVES = More.moves;
  function warm(items, lib = LIB) {
    const pats = [...new Set(items.map(x => lib[x.id]?.pat).filter(Boolean))], n = m => m.fits.filter(f => pats.includes(f)).length;
    const best = Object.values(MOVES).filter(m => m.when === 'w' && n(m)).sort((a, b) => n(b) - n(a)).slice(0, 5);
    return ['w-march', ...best.map(m => m.id)];
  }
  function cool(items, lib = LIB) {
    const mus = {}; items.forEach(x => { const e = lib[x.id]; if (e) { mus[e.muscle] = (mus[e.muscle] || 0) + x.sets; (e.sec || []).forEach(m => mus[m] = (mus[m] || 0) + x.sets * .3); } });
    const left = { ...mus }, out = [];
    while (out.length < 5) { const s = m => Object.keys(left).reduce((t, k) => t + (m.fits.includes(k) ? left[k] : 0), 0);
      const m = Object.values(MOVES).filter(m => m.when === 'c' && !out.includes(m.id)).sort((a, b) => s(b) - s(a))[0]; if (!m || !s(m)) break;
      out.push(m.id); for (const k in left) if (m.fits.includes(k)) left[k] *= .15; if (Math.max(...Object.values(left)) < .5) break; }
    return out;
  }
  const moveTime = ids => ids.reduce((t, id) => t + MOVES[id].s * (MOVES[id].side ? 2 : 1) + 5, 0);

  // ---------- Recovery, load, calories ----------
  const BODY = ['Chest','Back','Shoulders','Biceps','Triceps','Forearms','Core','Lower back','Glutes','Quads','Hamstrings','Inner thighs','Calves'];
  const rpeOf = l => l.rpe || { easy:3, ok:6, hard:9 }[l.effort] || (l.kind === 'act' ? 4 : 6);
  // How ready each muscle is, 0 to 100. An estimate: more hard sets need more hours, up to four days.
  function recovery(logs, now, lib = LIB) {
    const tired = Object.fromEntries(BODY.map(m => [m, 0]));
    for (const l of logs) {
      const h = (now - l.at) / 36e5; if (h > 100 || h < 0 || l.kind === 'act') continue;
      const sets = {}, k = .6 + rpeOf(l) / 15;
      (l.items || []).forEach(i => { const e = lib[i.id] || i, n = i.sets.filter(s => s.k !== 'w').length; for (const m of e.muscle === 'Conditioning' ? [] : [e.muscle]) sets[m] = (sets[m] || 0) + n; (e.sec || []).forEach(m => sets[m] = (sets[m] || 0) + n * .4); });
      for (const m in sets) if (m in tired) { const s = sets[m] * k, need = Math.min(96, 20 + s * 6); tired[m] += Math.min(100, 15 + s * 9) * Math.max(0, 1 - h / need); }
    }
    return Object.fromEntries(BODY.map(m => [m, Math.round(100 - Math.min(100, tired[m]))]));
  }
  // The focus whose muscles are most rested, with full body last because it needs all of them.
  function rested(rec) {
    const F = { push:['Chest','Shoulders','Triceps'], pull:['Back','Biceps'], legs:['Quads','Hamstrings','Glutes'], upper:['Chest','Back','Shoulders'], full:['Chest','Back','Quads','Hamstrings'] };
    const s = Object.entries(F).map(([k, m]) => [k, Math.min(...m.map(x => rec[x]))]); if (s.every(x => x[1] >= 85)) return ['full', s[4][1]];
    return s.sort((a, b) => b[1] - a[1])[0];
  }
  const load = l => Math.round(l.mins * rpeOf(l)); // minutes times effort out of 10
  const MET = { Walk:3.5, Cycle:7, Swim:6, Sport:7, Yoga:2.5, Hike:6, Other:4 };
  function kcal(l, kg) {
    if (!kg) return 0; const speed = l.km && l.mins ? l.km / (l.mins / 60) : 0;
    const met = l.kind === 'act' ? (l.name === 'Run' ? (speed ? Math.min(16, Math.max(6, speed)) : 9) : l.name === 'Cycle' && speed ? (speed < 16 ? 4 : speed < 20 ? 6.8 : speed < 25 ? 8 : 10) : MET[l.name] || 4) : l.hiit ? 8 : rpeOf(l) >= 9 ? 6 : rpeOf(l) >= 5 ? 5 : 3.5;
    return Math.round(met * 3.5 * kg / 200 * l.mins / 5) * 5;
  }
  const volume = (l, u) => (l.items || []).reduce((t, i) => t + i.sets.reduce((q, s) => q + (s.k === 'w' ? 0 : (s.w ? exact(s.w, l.u, u) : 0) * s.r), 0), 0);
  const exact = (v, from, to) => from === to || !from ? v : from === 'kg' ? v * 2.20462 : v / 2.20462;

  // ---------- A plan that rebuilds itself ----------
  // Lifts that have not improved over the last four sessions.
  function stalled(plan, logs, u, lib = LIB) {
    const ids = [...new Set(plan.workouts.filter(w => !w.oneoff).flatMap(w => w.items.map(x => x.id)))];
    return ids.filter(id => { const e = lib[id]; if (!e || e.timed) return false;
      const h = logs.filter(l => l.items).map(l => [l, l.items.find(i => i.id === id)]).filter(x => x[1]?.sets.some(s => !s.k) && (!x[1].n || x[1].n.r === 'heavy')).slice(0, 6)
        .map(([l, i]) => Math.max(...i.sets.filter(s => !s.k).map(s => s.w ? oneRM(exact(s.w, l.u, u), s.r) : e.body ? s.r : 0)));
      return h.length >= 5 && Math.max(...h.slice(0, 4)) <= Math.max(...h.slice(4)) * 1.005 && Math.max(...h) > 0; });
  }
  const BLOCK = 42;
  function review(plan, logs, u, today, lib = LIB) {
    const since = plan.block || plan.start; if (!since || today < since || (plan.snooze && today < plan.snooze)) return null;
    const days = (pd(today) - pd(since)) / 864e5, own = new Set(plan.workouts.filter(w => !w.oneoff).map(w => w.id)), mine = logs.filter(l => l.date >= since && own.has(l.wid)), stuck = stalled(plan, mine, u, lib);
    if (days >= BLOCK && mine.length >= 8) return { why:'block', weeks:Math.floor(days / 7), stuck };
    if (stuck.length >= 2 || (stuck.length && days >= 21)) return { why:'stuck', stuck };
    const last = mine.slice(0, 3); if (last.length === 3 && last.every(l => l.effort === 'hard')) return { why:'tired', stuck };
    return null;
  }
  // The next block: stalled lifts and smaller moves change, lifts that still improve stay, reps shift, and the first week is lighter.
  const SHIFT = [[0, 0], [-2, -2], [2, 3]];
  function refresh(plan, p, r, seed, today, lib = LIB) {
    const n = (plan.blockNo || 0) + 1, rnd = rng(seed), changes = [], out = JSON.parse(JSON.stringify(plan)), stuck = new Set(r.stuck), swapped = {};
    for (const w of out.workouts) { if (w.oneoff) continue; const q = at(p, w.place), have = new Set(w.items.map(x => x.id));
      w.items = w.items.map(x => { const e = lib[x.id]; if (!e || e.own) return x; let c = e;
        if (stuck.has(e.id) || (r.why === 'block' && !e.compound && e.pat !== 'cond' && rnd() < .6)) {
          const o = swapped[e.id] ? [LIB[swapped[e.id]]] : Object.values(LIB).filter(a => a.pat === e.pat && a.id !== e.id && !have.has(a.id) && usable(a, q) && a.timed === e.timed && !!a.eq.length === !!e.eq.length).sort((a, b) => (b.compound === e.compound) - (a.compound === e.compound) || rnd() - .5);
          if (o[0] && !have.has(o[0].id)) { c = o[0]; swapped[e.id] = c.id; have.add(c.id); changes.push([w.name, e.id, c.id]); } }
        const y = { ...x, id:c.id }; if (r.why !== 'tired' && !c.timed && !c.body && c.pat !== 'core') { const d = dose(c, p.goal), s = SHIFT[n % 3]; y.lo = Math.max(3, d.lo + s[0]); y.hi = Math.max(y.lo + 2, d.hi + s[1]); }
        return y; }); }
    out.block = today; out.blockNo = r.why === 'tired' ? n - 1 : n; out.easy = add(today, 6); delete out.snooze;
    return { plan:out, changes };
  }

  // ---------- Looking back ----------
  function streak(logs, goal, upTo) { // longest run of weeks with at least `goal` workouts
    const wk = {}; logs.forEach(l => { if (l.kind !== 'act') { const m = monday(l.date); wk[m] = (wk[m] || 0) + 1; } });
    let best = 0, run = 0, m = Object.keys(wk).sort()[0]; while (m && m <= upTo) { run = wk[m] >= goal ? run + 1 : 0; best = Math.max(best, run); m = add(m, 7); } return best;
  }
  function span(logs, from, to, u, kg) { // totals for the dates from..to
    const L = logs.filter(l => l.date >= from && l.date <= to), lift = L.filter(l => l.kind !== 'act');
    return { n:lift.length, acts:L.length - lift.length, mins:L.reduce((s, l) => s + l.mins, 0), sets:lift.reduce((s, l) => s + l.items.reduce((q, i) => q + i.sets.filter(x => x.k !== 'w').length, 0), 0),
      vol:lift.reduce((s, l) => s + volume(l, u), 0), load:L.reduce((s, l) => s + load(l), 0), kcal:L.reduce((s, l) => s + kcal(l, typeof kg === 'function' ? kg(l.date) : kg), 0), km:L.reduce((s, l) => s + (l.km || 0), 0) };
  }
  function records(logs, u) { // every time a lift beat its earlier best
    const b = {}, out = []; [...logs].sort((a, z) => a.at - z.at).forEach(l => (l.items || []).forEach(i => { const v = Math.max(0, ...i.sets.filter(s => !s.k && s.w).map(s => oneRM(exact(s.w, l.u, u), s.r))); if (!v) return; if (b[i.id] && v > b[i.id] * 1.001) out.push({ id:i.id, date:l.date, v, was:b[i.id] }); b[i.id] = Math.max(b[i.id] || 0, v); })); return out;
  }
  function year(logs, y, u, goal, lib = LIB, kg) {
    const L = logs.filter(l => l.date.startsWith(y + '-')), lift = L.filter(l => l.kind !== 'act'), t = span(L, y + '-01-01', y + '-12-31', u, kg), tally = f => { const c = {}; f(c); return Object.entries(c).sort((a, b) => b[1] - a[1]); };
    const count = (c, k, n = 1) => c[k] = (c[k] || 0) + n;
    const fav = tally(c => lift.forEach(l => l.items.forEach(i => count(c, i.id, i.sets.length)))), mus = tally(c => lift.forEach(l => l.items.forEach(i => { const m = (lib[i.id] || i).muscle; if (BODY.includes(m)) count(c, m, i.sets.length); })));
    const months = tally(c => L.forEach(l => count(c, +l.date.slice(5, 7) - 1))), days = tally(c => L.forEach(l => count(c, dow(l.date)))), pr = records(logs, u).filter(r => r.date.startsWith(y + '-'));
    const first = {}, gain = {}; [...lift].sort((a, b) => a.at - b.at).forEach(l => l.items.forEach(i => { const v = Math.max(0, ...i.sets.filter(s => !s.k && s.w).map(s => oneRM(exact(s.w, l.u, u), s.r))); if (v) { first[i.id] ??= v; gain[i.id] = Math.max(gain[i.id] || 0, v - first[i.id]); } }));
    return { ...t, fav, mus, months, days, pr, streak:streak(L, goal, y + '-12-31'), gain:Object.entries(gain).filter(g => g[1] > 0).sort((a, b) => b[1] - a[1]).map(([id, v]) => ({ id, v, from:first[id] })), low:BODY.filter(m => !['Forearms','Inner thighs','Lower back'].includes(m)).map(m => [m, mus.find(x => x[0] === m)?.[1] || 0]).sort((a, b) => a[1] - b[1])[0] };
  }

  return { listed, words, finds, MOVES, ROUTINES:More.routines, BODY, warm, cool, moveTime, group, pair, recovery, rested, rpeOf, load, kcal, volume, exact, stalled, review, refresh, streak, span, records, year, LIB, PAT, KIT, EQUIP, PRESETS, upgrade, placeOf, at, fits, uses, adapt, GOALS, FOCUS, SPLIT, ONEOFF, uid, usable, minutes, dose, build, makePlan, ds, pd, add, dow, monday, planned, conv, step, oneRM, target, bests, alts };
})();
if (typeof module !== 'undefined') module.exports = Engine;
