/* Exercise drawings. Each is a jointed figure with two positions; the page moves it between them.
   Units: a 200 wide board, floor at y 143. Side views face right.
   A pose is hip, shoulder (or a torso angle), hands and feet; knees and elbows are worked out. */
var Figures = (() => {
  const More = typeof Library !== 'undefined' ? Library : require('./library.js');
  const TORSO = 44, LEG = 29, ARM = 20.5, FLOOR = 143;
  const rad = d => d * Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t, mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
  // Two bones from a towards b; side picks which way the joint bends.
  function bend(a, b, l, side) {
    let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || .01; const m = 2 * l - .05;
    if (d > m) { b = [a[0] + dx / d * m, a[1] + dy / d * m]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = m; }
    const h = Math.sqrt(Math.max(0, l * l - d * d / 4));
    return [[a[0] + dx / 2 + dy / d * h * side, a[1] + dy / 2 - dx / d * h * side], b];
  }
  // ---- Poses. H hip, T torso angle (0 upright, + forward) or S shoulder point, h hand from the shoulder or P hand point,
  // F foot, G far foot, g far hand from the shoulder, Q far hand point, k / e bend side for knee / elbow, toe.
  const up = { H:[100,82], T:2, F:[100,140] };
  const lie = { H:[108,100], S:[66,99], F:[134,140] }, sit = { H:[90,104], T:0, F:[124,140] };
  const two = (base, a, b) => [{ ...base, ...a }, { ...base, ...b }];
  const squat = (h, h2 = h) => two(up, { h }, { H:[82,113], T:30, h:h2 });
  const lunge = (h) => two({ F:[120,140], T:4, h }, { H:[98,85], G:[80,137] }, { H:[94,112], G:[60,137] });
  const plank = { F:[36,138], H:[90,112], S:[132,99], P:[134,139] };
  const press = b => two(b, { P:[70,61] }, { P:[80,86] });
  const POSE = {
    squatBack: squat([-3,5]), squatFront: squat([14,2]), squatChest: squat([13,12]), squatFree: squat([4,38], [38,4]), squatStrap: two(up, { P:[138,52] }, { H:[80,113], T:18, P:[128,62] }),
    squatBox: two(up, { h:[4,38] }, { H:[72,108], T:28, h:[36,8] }), wallsit: two({ H:[66,112], T:0, F:[95,140], h:[10,36] }, {}, { h:[14,34] }),
    legpress: two({ H:[78,116], S:[46,88], P:[80,112] }, { F:[126,82] }, { F:[108,96] }), hack: two({ F:[112,140], h:[10,8] }, { H:[84,92], T:-28 }, { H:[70,118], T:-28 }),
    legext: two({ ...sit, H:[84,98], h:[4,38] }, { F:[116,126] }, { F:[141,96] }), legcurl: two({ ...sit, H:[84,98], h:[4,38] }, { F:[141,98] }, { F:[108,127] }),
    lungeSide: lunge([2,39]), lungeBack: lunge([-3,5]), lungeChest: lunge([13,12]), lungeFree: lunge([14,24]),
    bulgarian: two({ F:[122,140], G:[58,109], h:[2,39] }, { H:[96,86], T:4 }, { H:[92,112], T:12 }),
    step: two({ F:[132,115], h:[2,39] }, { H:[102,85], T:12, G:[92,140] }, { H:[130,58], T:2, G:[116,108] }),
    dead: two(up, { h:[5,39] }, { H:[78,100], T:54, P:[110,117] }), trap: two(up, { h:[2,39] }, { H:[80,106], T:42, P:[104,117] }),
    rdl: two(up, { h:[5,39] }, { H:[78,88], T:68, P:[110,113] }), swing: two(up, { h:[39,-2] }, { H:[80,92], T:62, P:[84,104] }),
    pullthrough: two(up, { h:[10,38] }, { H:[80,90], T:66, P:[82,102] }),
    slrdl: two({ F:[104,140] }, { H:[102,82], T:4, h:[6,38], G:[96,139] }, { H:[98,84], T:80, h:[0,39], G:[42,76] }),
    backext: two({ H:[100,92], F:[58,130], h:[10,8] }, { T:125 }, { T:50 }),
    bridge: two({ S:[58,134], F:[132,139], P:[96,140] }, { H:[101,135] }, { H:[97,115] }), slbridge: two({ S:[58,134], F:[128,139], P:[96,140] }, { H:[101,135], G:[156,118] }, { H:[97,115], G:[148,88] }),
    thrust: two({ S:[60,103], F:[134,140], P:[94,104] }, { H:[96,127] }, { H:[103,104], P:[96,98] }),
    ballcurl: two({ S:[56,134], H:[96,113], P:[90,140] }, { F:[152,116] }, { F:[126,112] }), slidecurl: two({ S:[56,134], H:[97,117], P:[90,140] }, { F:[152,139] }, { F:[126,139] }),
    strapcurl: two({ S:[56,134], H:[96,114], P:[90,140] }, { F:[152,112] }, { F:[126,108] }), standcurl: two({ ...up, G:[98,140], h:[14,22] }, { F:[104,139] }, { F:[66,108] }),
    kick: two({ H:[98,84], T:22, F:[102,140], h:[30,16] }, { G:[100,136] }, { G:[50,112] }),
    calf: two({ h:[2,39] }, { H:[100,84], T:0, F:[100,141], toe:[111,143] }, { H:[102,75], T:0, F:[103,132], toe:[112,142] }),
    bench: press(lie), incline: two({ H:[102,108], S:[72,76], F:[134,140] }, { P:[84,38] }, { P:[90,66] }), floor: two({ S:[64,134], H:[106,136], F:[136,139] }, { P:[68,95] }, { P:[78,120] }),
    chestm: two(sit, { h:[14,14] }, { h:[39,8] }), standpress: two({ H:[98,84], T:8, F:[116,140], G:[82,138] }, { h:[12,14] }, { h:[40,4] }),
    pushup: two(plank, {}, { H:[92,126], S:[136,120] }), pushHands: two({ F:[36,138], P:[138,112] }, { H:[86,102], S:[124,78] }, { H:[90,114], S:[134,96] }),
    pushFeet: two({ F:[36,108], P:[134,139] }, { H:[92,101], S:[134,99] }, { H:[92,114], S:[136,121] }), pike: two({ F:[62,137], P:[138,139] }, { H:[92,88], S:[120,104] }, { H:[92,90], S:[126,121] }),
    dip: two({ P:[106,90] }, { S:[104,50], H:[98,94], F:[80,130] }, { S:[112,74], H:[98,114], F:[72,133] }), benchdip: two({ P:[74,106], F:[142,140] }, { S:[82,68], H:[92,110] }, { S:[80,86], H:[92,128] }),
    ohp: two(up, { h:[11,1] }, { h:[3,-40] }), ohpSit: two(sit, { h:[11,1] }, { h:[3,-40] }), landmine: two({ H:[96,84], T:8, F:[112,140], G:[82,138] }, { h:[14,4] }, { h:[31,-25] }),
    row: two({ H:[78,91], T:60, F:[98,140] }, { h:[2,39] }, { h:[-10,16] }), rowOne: two({ H:[78,91], T:64, F:[92,140], Q:[126,107] }, { h:[-2,39] }, { h:[-12,16] }),
    rowChest: two({ H:[78,110], S:[110,80], F:[52,140] }, { h:[2,39] }, { h:[-10,15] }), rowSit: two({ H:[70,118], F:[122,127] }, { T:14, P:[116,94] }, { T:-6, P:[84,100] }),
    rowStand: two({ ...up, F:[106,140], G:[92,140] }, { h:[39,6] }, { h:[4,20] }), rowBar: two({ F:[154,140], P:[78,66] }, { S:[64,103], H:[104,119] }, { S:[72,80], H:[108,106] }),
    rowStrap: two({ F:[118,140] }, { H:[92,90], S:[66,55], P:[104,48] }, { H:[98,85], S:[80,45], P:[90,60] }), curlStrap: two({ F:[118,140] }, { H:[92,90], S:[66,55], P:[105,46] }, { H:[96,86], S:[74,48], P:[84,34] }),
    yStrap: two({ F:[118,140] }, { H:[92,90], S:[66,55], P:[104,48] }, { H:[98,85], S:[80,45], P:[98,8] }),
    proneW: two({ H:[92,136], F:[36,139] }, { S:[134,134], P:[172,138] }, { S:[133,125], P:[146,118] }), pronePull: two({ H:[92,136], F:[36,139] }, { S:[134,134], P:[173,136] }, { S:[133,127], P:[112,126] }), proneY: two({ H:[92,136], F:[36,139] }, { S:[134,134], P:[172,139] }, { S:[133,127], P:[169,110] }),
    pullup: two({ P:[102,27] }, { S:[98,66], H:[95,109], F:[70,132] }, { S:[92,40], H:[88,83], F:[64,107] }), kneeraise: two({ P:[102,25], S:[99,65] }, { H:[97,108], F:[82,140] }, { H:[102,107], F:[132,118] }),
    pulldown: two({ ...sit, H:[88,106], F:[118,140] }, { h:[14,-37] }, { T:-8, h:[14,-2] }), straightdown: two({ ...up, H:[94,83], T:16 }, { h:[36,-17] }, { h:[4,40] }),
    pullover: two(lie, { P:[70,60] }, { P:[30,84] }), front: two(up, { h:[5,39] }, { h:[40,0] }), highpull: two({ ...up, e:1 }, { h:[8,38] }, { h:[14,4] }),
    facepull: two({ ...up, G:[90,140], F:[108,140], e:1 }, { h:[39,-6] }, { h:[10,-10] }), rearfly: two({ H:[78,91], T:62, F:[98,140], e:1 }, { h:[2,39] }, { h:[22,14], g:[-26,2] }),
    curl: two(up, { h:[5,39] }, { h:[15,3] }), curlIncline: two({ H:[100,106], S:[76,69], F:[132,140] }, { h:[-2,39] }, { h:[13,4] }),
    pushdown: two({ ...up, T:8 }, { h:[17,12] }, { h:[6,40] }), overhead: two(up, { h:[-14,-9] }, { h:[2,-40] }), skull: two(lie, { P:[69,60] }, { P:[50,80] }), strapTri: two({ F:[52,139] }, { H:[86,92], S:[112,57], P:[140,84] }, { H:[92,97], S:[122,66], P:[132,58] }),
    plank: two({ F:[36,138], S:[130,110], P:[150,139] }, { H:[88,119] }, { H:[88,115] }), sideplank: two({ F:[36,138], S:[130,110], P:[150,139], g:[0,-40] }, { H:[88,126] }, { H:[88,116] }),
    deadbug: two({ S:[62,134], H:[104,136] }, { F:[138,106], G:[138,106], P:[64,95], Q:[64,95] }, { F:[162,130], G:[138,106], P:[64,95], Q:[26,120] }),
    birddog: two({ H:[88,108], S:[130,101], F:[60,139], P:[132,140] }, { G:[62,139], Q:[134,140] }, { G:[31,98], Q:[168,88] }),
    hollow: two({ S:[64,128], H:[106,136] }, { F:[162,122], P:[28,114] }, { F:[162,118], P:[27,110] }), pallof: two(up, { h:[11,18] }, { h:[40,6] }),
    kneelcrunch: two({ H:[88,109], F:[60,139] }, { T:10, h:[12,-8] }, { H:[84,111], T:72, h:[6,-6] }), wheel: two({ F:[44,139] }, { H:[74,110], S:[108,84], P:[118,122] }, { H:[98,121], S:[139,108], P:[172,130] }),
    ballcrunch: two({ H:[104,106], F:[136,140], h:[-5,-10] }, { S:[62,104] }, { S:[67,82] }), stir: two({ F:[36,138], H:[84,111] }, { S:[122,88], P:[138,107] }, { S:[126,88], P:[146,107] }),
    tuck: two({ S:[132,99], P:[134,139] }, { F:[34,114], H:[90,108] }, { F:[74,118], H:[94,92] }), walk: two({ H:[100,83], T:3, h:[2,39] }, { F:[118,139], G:[80,136] }, { F:[82,136], G:[116,139] }),
    climber: two(plank, { G:[108,136] }, { F:[108,136], G:[36,138] }), burpee: two({ P:[134,139] }, { H:[90,112], S:[132,99], F:[36,138] }, { H:[92,100], S:[126,99], F:[104,139] }),
    box: two({ H:[98,86], T:6, F:[112,140], G:[84,137] }, { h:[14,-2], g:[40,-3] }, { h:[40,-3], g:[14,-2] }), knees: two({ H:[100,80], T:3 }, { F:[100,139], G:[108,108], h:[14,12], g:[-12,28] }, { F:[108,108], G:[100,139], h:[-12,28], g:[14,12] }),
    erg: two({ F:[136,122] }, { H:[106,118], T:24, P:[158,92] }, { H:[80,118], T:-18, P:[86,96] }), bike: two({ H:[82,82], T:26, P:[136,72] }, { F:[116,130], G:[98,106] }, { F:[98,106], G:[116,130] }),
    run: two({ H:[100,80], T:9 }, { F:[122,132], G:[70,124], h:[-14,22], g:[20,14] }, { F:[70,124], G:[122,132], h:[20,14], g:[-14,22] }), climb: two({ H:[94,74], T:12, P:[136,72] }, { F:[116,112], G:[90,130] }, { F:[92,128], G:[116,110] }),
    ellip: two({ H:[96,72], T:5 }, { F:[118,126], G:[76,130], P:[118,64], Q:[134,70] }, { F:[76,130], G:[118,126], P:[134,70], Q:[118,64] }), ski: two(up, { H:[100,82], T:6, h:[24,-32] }, { H:[86,96], T:44, h:[-16,34] }),
    boxtap: two({ H:[94,82], T:5 }, { F:[122,114], G:[92,139], h:[-12,28], g:[16,14] }, { F:[92,139], G:[122,114], h:[16,14], g:[-12,28] }), skip: two({ T:2, h:[14,30] }, { H:[100,83], F:[100,140] }, { H:[100,72], F:[98,128] })
  };
  Object.assign(POSE, {
    jump: two({ T:2 }, { H:[82,112], T:32, F:[100,140], h:[-16,30] }, { H:[100,66], F:[100,122], h:[8,-36] }), hingeBack: two(up, { h:[-3,5] }, { H:[78,88], T:66, h:[-6,-1] }),
    pronecurl: two({ H:[98,108], S:[58,104], P:[52,132] }, { F:[152,110] }, { F:[126,64] }), nordic: two({ F:[60,139] }, { H:[88,109], T:4, h:[12,12] }, { H:[103,121], T:58, h:[22,14] }),
    kneepush: two({ F:[62,139], P:[134,139] }, { H:[94,115], S:[130,99] }, { H:[96,125], S:[134,121] }), kneelpull: two({ H:[88,109], F:[60,139], T:4 }, { h:[16,-37] }, { h:[13,4] }),
    hang: two({ P:[102,25] }, { S:[100,65], H:[98,108], F:[82,137] }, { S:[100,63], H:[98,106], F:[82,135] }), shrug: two({ H:[100,82], F:[100,140] }, { S:[101.5,39], P:[106,78] }, { S:[101.5,34], P:[106,73] }),
    superman: two({ H:[92,136] }, { S:[134,135], F:[36,139], P:[174,138] }, { S:[133,125], F:[36,126], P:[171,112] }), seatcurl: two({ ...sit, T:14 }, { h:[14,37] }, { h:[18,2] }), kickback: two({ H:[78,91], T:58, F:[98,140] }, { h:[-12,17] }, { h:[-38,6] }),
    wrist: two({ ...sit, T:22 }, { h:[27,29] }, { h:[28,22] }), crunch: two({ H:[104,136], F:[134,139], h:[-3,-10] }, { S:[61,134] }, { S:[69,115] }), revcrunch: two({ S:[60,134], P:[92,141] }, { H:[102,136], F:[136,106] }, { H:[100,127], F:[112,84] }),
    bicycle: two({ H:[102,136], S:[68,116], h:[-3,-10] }, { F:[126,112], G:[158,124] }, { F:[158,124], G:[126,112] }), twist: two({ H:[90,134], T:-32, F:[126,130] }, { h:[34,16] }, { h:[4,34] }), leglower: two({ S:[60,134], H:[103,136], P:[90,141] }, { F:[108,79] }, { F:[158,122] }),
    vup: two({ H:[100,136] }, { S:[57,134], F:[157,136], P:[18,132] }, { S:[74,101], F:[136,91], P:[112,88] }), toesbar: two({ P:[102,25], S:[99,65] }, { H:[97,108], F:[82,137] }, { H:[100,108], F:[136,64] }), captain: two({ P:[106,90], S:[104,51], H:[101,94] }, { F:[84,132] }, { F:[132,112] }),
    plankhigh: two(plank, { G:[36,138] }, { G:[36,138], Q:[122,112] }), chop: two({ ...up, F:[108,140], G:[90,140] }, { h:[-28,-26] }, { h:[28,28], T:12 }), seatcrunch: two(sit, { T:-6, h:[14,2] }, { T:34, h:[16,8] }), bear: two({ S:[130,101], P:[132,140], F:[62,138] }, { H:[88,105] }, { H:[88,103] }),
    thruster: two({ F:[100,140] }, { H:[82,113], T:28, h:[14,2] }, { H:[100,82], T:2, h:[3,-40] }), clean: two({ F:[100,140] }, { H:[79,101], T:52, h:[2,39] }, { H:[99,84], T:0, h:[14,3] }), snatch: two({ F:[100,140] }, { H:[79,103], T:54, h:[2,39] }, { H:[100,82], T:0, h:[4,-40] }),
    inchworm: two({ F:[44,139] }, { H:[62,86], S:[92,112], P:[90,140] }, { H:[95,112], S:[136,99], P:[138,139] }), boxjump: two({}, { H:[74,110], T:34, F:[92,140], h:[-16,30] }, { H:[136,68], T:14, F:[140,115], h:[34,-6] }), slam: two({ F:[100,140] }, { H:[100,82], T:0, h:[4,-40] }, { H:[80,106], T:46, h:[24,32] }),
    squatreach: two({ F:[100,140] }, { H:[82,113], T:26, h:[26,28] }, { H:[100,82], T:0, h:[5,-40] }), hipshinge: two(up, { h:[-2,34] }, { H:[78,88], T:60, h:[-28,20] }), legswing: two({ H:[100,82], T:2, F:[100,140], P:[136,60] }, { G:[68,124] }, { G:[142,112] }), armswing: two(up, { h:[-10,38] }, { h:[6,-40] }),
    squatBoxBack: two(up, { h:[-3,5] }, { H:[72,108], T:28, h:[-3,5] }), stepBack: two({ F:[132,115], h:[-3,5] }, { H:[102,85], T:12, G:[92,140] }, { H:[130,58], T:2, G:[116,108] }),
    tib: two({ H:[66,84], T:-3, F:[78,139], h:[2,39] }, { toe:[88,141] }, { toe:[86,130] }), presscalf: two({ H:[78,116], S:[46,88], P:[80,112] }, { F:[122,82] }, { F:[126,78] }),
    quadstretch: two({ H:[100,82], T:2, F:[104,140], g:[32,18] }, { G:[82,104], P:[80,96] }, { G:[78,96], P:[76,90] }), hipflexor: two({ F:[126,140], G:[58,138], h:[10,32] }, { H:[88,106], T:4 }, { H:[100,110], T:-4 }), seatfold: two({ H:[70,133], F:[128,138] }, { T:4, h:[28,24] }, { T:46, h:[24,20] }),
    figure4: two({ S:[56,134], H:[99,136] }, { F:[134,122], G:[124,102], P:[88,118] }, { F:[126,106], G:[116,92], P:[90,112] }), calfstretch: two({ F:[114,140], G:[60,138], P:[136,62] }, { H:[90,88], T:14 }, { H:[96,90], T:18 }), child: two({ F:[54,139] }, { H:[80,114], S:[118,112], P:[132,140] }, { H:[64,121], S:[106,128], P:[146,140] }),
    overheadstretch: two(up, { h:[-6,-14] }, { h:[-11,-6] }), cobra: two({ H:[88,136], F:[32,139], P:[128,140] }, { S:[130,130] }, { S:[122,107] }), forearm: two(up, { h:[40,2], g:[34,10] }, { h:[40,-2], g:[37,2] })
  });
  POSE.inclinePress = two({ H:[102,108], S:[72,76], F:[134,140] }, { P:[84,38] }, { P:[90,66] });
  // Front views: hip height, hand (out, down) from the shoulder, foot (out, y).
  const FRONT = {
    lateral:[[82,[6,38],[9,140]],[82,[39,2],[9,140]]], apart:[[82,[8,8],[9,140]],[82,[39,0],[9,140]]], fly:[[82,[39,2],[10,140]],[82,[-9,20],[10,140]]], lyingfly:[[84,[39,-3],[12,140]],[84,[-8,6],[12,140]]],
    pec:[[104,[33,4],[13,140]],[104,[-8,8],[13,140]]], reverse:[[104,[-7,6],[13,140]],[104,[38,2],[13,140]]], abduct:[[104,[8,36],[7,140]],[104,[8,36],[34,138]]],
    jacks:[[82,[6,38],[7,140]],[84,[16,-37],[30,138]]], stepjack:[[82,[6,38],[7,140]],[84,[30,-26],[22,139]]], upright:[[82,[6,38],[9,140]],[82,[9,6],[9,140]]], adduct:[[104,[8,36],[34,138]],[104,[8,36],[7,140]]], open:[[82,[-4,16],[9,140]],[82,[39,0],[9,140]]], hug:[[82,[-10,14],[9,140]],[82,[-20,10],[9,140]]],
    door:[[82,[24,-16],[12,140]],[84,[30,-20],[12,140]]], butterfly:[[129,[4,24],[5,139]],[130,[4,25],[11,140]]], sidewalk:[[92,[4,24],[10,140]],[92,[4,24],[27,140]]] };

  // Exercise: pose, what is held, what is around. Things around: name or name:x,y for a cable, band or strap anchor.
  const MAP = {}; `
back-squat|squatBack|bar|rack;front-squat|squatFront|bar|rack;goblet-squat|squatChest|db;kb-goblet|squatChest|kb;leg-press|legpress||legpress;air-squat|squatFree;box-squat|squatBox||chair;band-squat|squatChest||band:100,143
split-squat|lungeFree;db-lunge|lungeSide|db;bulgarian|bulgarian|db|lowbench;step-up|step|db|box;kb-lunge|lungeChest|kb;bar-lunge|lungeBack|bar;glute-step|step||box
deadlift|dead|bar;rdl|rdl|bar;db-rdl|rdl|db;kb-swing|swing|kb;kb-dead|trap|kb;pull-through|pullthrough||cable:14,128;band-rdl|rdl||band:100,143;sl-rdl|slrdl
hip-thrust|thrust|hipbar|backbench;db-thrust|thrust|hipdb|backbench;glute-bridge|bridge||mat;sl-bridge|slbridge||mat;leg-curl|legcurl||legseat;slide-curl|slidecurl||mat;bridge-walk|slidecurl||mat;band-curl|standcurl||bandfoot:176,138;leg-ext|legext||legseat;wall-sit|wallsit||wall
calf-raise|calf;db-calf|calf|db;machine-calf|calf||yoke
bench-press|bench|bar|flat;db-bench|bench|db|flat;incline-db|inclinePress|db|inc;floor-press|floor|db|mat;machine-press|chestm|handle|seat;push-up|pushup;incline-push|pushHands||table;decline-push|pushFeet||footbox;band-press|standpress||band:14,60
cable-fly|F.fly|handle|cables;db-fly|F.lyingfly|db|topbench
ohp|ohp|bar;db-press|ohpSit|db|seat;db-press-st|ohp|db;kb-press|ohp|kb;machine-ohp|ohpSit|handle|seat;landmine|landmine||land;pike-push|pike;band-ohp|ohp||band:100,143
bar-row|row|bar;db-row|rowOne|db|midbench;chest-row|rowChest|db|prone;cable-row|rowSit||rowseat cable:188,96;kb-row|row|kb;band-row|rowStand||band:188,58;prone-row|proneW||mat
pull-up|pullup|bar0|hang;chin-up|pullup|bar0|hang;neg-pull|pullup|bar0|hang;lat-pull|pulldown|bar0|seatlow cable:104,4;band-pulldown|pulldown||seatlow band:104,4;db-pullover|pullover|db|flat;prone-pull|pronePull||mat
lateral|F.lateral|db;cable-lat|F.lateral|handle|cablelow;band-lat|F.lateral||bandfeet;face-pull|facepull||cable:188,34;rear-fly|rearfly|db;band-apart|F.apart||bandhands;prone-y|proneY||mat
db-curl|curl|db;hammer|curl|db;bar-curl|curl|bar;cable-curl|curl||cable:176,136;band-bi|curl||band:100,143;pushdown|pushdown||cable:150,8;oh-ext|overhead|db;skull|skull|db|flat;close-push|pushup;band-tri|pushdown||band:150,8
plank|plank||mat;side-plank|sideplank||mat;dead-bug|deadbug||mat;bird-dog|birddog||mat;hollow|hollow||mat;leg-raise|kneeraise|bar0|hang;pallof|pallof|handle|cable:8,56;cable-crunch|kneelcrunch||cable:150,8;band-pallof|pallof||band:8,56
mtn-climb|climber;jacks|F.jacks;step-jack|F.stepjack;burpee|burpee;shadow|box;high-knees|knees;kb-swing-t|swing|kb;rower|erg||rower;bike|bike||bike;incline-walk|walk||treadup
trap-dead|trap|bar;smith-squat|squatBack|bar|rail;hack-squat|hack||hack;trx-squat|squatStrap||strap:160,4;smith-lunge|lungeBack|bar|rail;box-step|step||box;back-ext|backext||hyper;ball-curl|ballcurl||football mat;trx-curl|strapcurl||strapfoot:140,4 mat
hip-abd|F.abduct||frontseat;mini-bridge|bridge||mini mat;mini-walk|F.sidewalk||minifront;cable-kick|kick||cablefoot:188,138;smith-calf|calf|backbar|rail
smith-bench|bench|bar|flat rail;incline-bar|inclinePress|bar|inc;dip|dip||dipbars;trx-push|pushHands||strap:150,4;cable-press|standpress||cable:12,62;pec-deck|F.pec|handle|frontseat;smith-ohp|ohpSit|bar|seat;arnold|ohpSit|db|seat
trx-row|rowStrap||strap:168,4;smith-row|rowBar|bar0|barpost;rack-row|rowBar|bar0|barpost;assist-pull|pullup|bar0|hang kneepad;cable-down|straightdown||cable:176,10;plate-raise|front|plate;kb-high|highpull|kb;rear-pec|F.reverse|handle|frontseat;trx-y|yStrap||strap:168,4
ez-curl|curl|bar;incline-curl|curlIncline|db|incback;kb-curl|curl|kb;trx-bi|curlStrap||strap:168,4;ez-skull|skull|bar|flat;bench-dip|benchdip||dipbench;kb-ext|overhead|kb;trx-tri|strapTri||strap:176,4
ab-wheel|wheel|wheel|mat;ball-crunch|ballcrunch||backball;ball-stir|stir||handball;kb-carry|walk|kb;db-carry|walk|db;trx-knee|tuck||strapfoot:46,4
rope-skip|skip||rope;tread-run|run||tread;elliptical|ellip||ellip;stairs|climb||stairs;ski-erg|ski||skierg;box-tap|boxtap||box`.trim().split(/[;\n]/).forEach(l => { const [id, p, held, near] = l.split('|'); MAP[id] = { p, held:held || '', near:(near || '').split(' ').filter(Boolean) }; });
  for (const [id, , , , , , , , p, held, near] of More.MORE) MAP[id] = { p, held:held || '', near:(near || '').split(' ').filter(Boolean) };
  for (const m of Object.values(More.moves)) MAP[m.id] = { p:m.p, held:m.held, near:m.near.split(' ').filter(Boolean) };
  const LIKE = { Quads:'air-squat', Hamstrings:'db-rdl', Glutes:'glute-bridge', Calves:'calf-raise', Chest:'push-up', Back:'db-row', Shoulders:'db-press-st', Biceps:'db-curl', Triceps:'oh-ext', Core:'plank', Conditioning:'jacks', 'Lower back':'superman', Forearms:'wrist-curl', 'Inner thighs':'adductor', 'Full body':'db-thruster' };
  const pick = e => MAP[e?.id] || MAP[e?.look] || MAP[LIKE[e?.muscle]] || MAP['shadow'];

  // ---- Drawing ----
  const n = v => Math.round(v * 10) / 10, W = '#fff', FAR = '#eba3ad', DK = '#1a1415', STEEL = '#f0c9ce', Y = '#ffcd00', DEEP = '#8d0a1f', KIT = '#33232a';
  // Colours per kind of training, like the plates in a gym: [light, dark, floor, far limbs]
  const GROUND = { legs:['#e4253f', '#b20c2a', '#8d0a1f', '#eba3ad'], push:['#ff7432', '#de430d', '#a83007', '#ffc6ab'], pull:['#9c2a6d', '#68124a', '#470a31', '#dca9c8'], core:['#ee3f7d', '#bf1656', '#8a0c3b', '#f9b3cb'], cardio:['#4a63e6', '#2638ad', '#1a267f', '#b3bdf5'], move:['#14a091', '#08706a', '#04504b', '#a3dbd4'] };
  const KINDS = { Chest:'push', Shoulders:'push', Triceps:'push', Back:'pull', Biceps:'pull', Forearms:'pull', 'Lower back':'pull', Core:'core', Conditioning:'cardio', 'Full body':'cardio', '':'move' }, kind = e => KINDS[e?.muscle ?? ''] || 'legs';
  const line = (a, b, w, c, x = '') => `<path d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}" stroke="${c}" stroke-width="${w}" ${x}/>`;
  const poly = (ps, w, c) => `<path d="M${ps.map(p => n(p[0]) + ' ' + n(p[1])).join('L')}" stroke="${c}" stroke-width="${w}"/>`;
  const dot = (p, r, c, x = '') => `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${r}" fill="${c}" stroke="none" ${x}/>`;
  const box = (x, y, w, h, c, r = 3) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${c}" stroke="none"/>`;
  const between = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  function held(kind, p, big) {
    if (kind === 'bar') return dot(p, 16, DK, 'fill-opacity=".3"') + `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="15" stroke="${DK}" stroke-width="5"/>` + dot(p, 3.6, DK);
    if (kind === 'bar0') return dot(p, 5.5, DK) + dot(p, 2, STEEL);
    if (kind === 'db') return box(p[0] - 11, p[1] - 5.5, 7, 11, DK, 2) + box(p[0] + 4, p[1] - 5.5, 7, 11, DK, 2) + line([p[0] - 5, p[1]], [p[0] + 5, p[1]], 3, STEEL);
    if (kind === 'kb') return `<path d="M${n(p[0] - 5)} ${n(p[1] + 7)}V${n(p[1] + 1)}Q${n(p[0])} ${n(p[1] - 5)} ${n(p[0] + 5)} ${n(p[1] + 1)}V${n(p[1] + 7)}" stroke="${DK}" stroke-width="3"/>` + dot([p[0], p[1] + 12], 8.5, DK);
    if (kind === 'plate') return dot(p, 12, DK) + dot(p, 3, STEEL);
    if (kind === 'wheel') return dot([p[0], p[1] + 2], 11, DK) + dot([p[0], p[1] + 2], 4, STEEL);
    if (kind === 'ball') return dot([p[0] + 3, p[1] - 3], 10, DK);
    if (kind === 'handle') return line([p[0], p[1] - 6], [p[0], p[1] + 6], 4.5, DK);
    return '';
  }
  function around(list, j, front) { // [behind the figure, in front of it]
    let a = '', b = '';
    for (const s of list) {
      const [k, at] = s.split(':'), q = at?.split(',').map(Number), P = j.hand;
      if (k === 'cable') { const x = q[0], inward = x > 100 ? -1 : 1; if (q[1] < 12) a += box(x - 30, 0, 60, 5, DK) + box(x - 3, -22, 6, 23, DK, 1); else a += box(x + (x > 100 ? 1 : -7), -22, 6, FLOOR + 22, DK, 1); a += dot(q, 5, DK); b += line([q[0] + inward * 2, q[1]], P, 1.8, STEEL); }
      if (k === 'band') b += line(q, P, 3, Y) + (q[1] < FLOOR ? dot(q, 3.5, DK) : '');
      if (k === 'strap') { a += line(q, P, 2.6, Y); b += line([P[0] - 4, P[1] + 1], [P[0] + 4, P[1] + 1], 4, DK); }
      if (k === 'strapfoot') a += line(q, j.foot, 2.6, Y); if (k === 'cablefoot') { a += box(q[0], 60, 6, FLOOR - 60, DK, 1); b += line(q, j.far, 1.8, STEEL); } if (k === 'bandfoot') { a += box(q[0], 110, 6, FLOOR - 110, DK, 1); b += line(q, j.foot, 3, Y); }
      if (k === 'rack') a += box(60, 26, 5, FLOOR - 26, DEEP, 1) + box(48, FLOOR - 4, 30, 4, DEEP, 1); if (k === 'rail') a += box(P[0] - 2 < 90 ? 96 : 100, -22, 3.5, FLOOR + 22, DEEP, 1);
      if (k === 'flat') a += box(44, 107, 74, 8, DK) + box(54, 114, 5, 29, DK, 1) + box(102, 114, 5, 29, DK, 1); if (k === 'lowbench') a += box(34, 114, 40, 7, DK) + box(42, 120, 5, 23, DK, 1) + box(62, 120, 5, 23, DK, 1);
      if (k === 'backbench') a += box(30, 111, 34, 8, DK) + box(42, 118, 6, 25, DK, 1); if (k === 'midbench') a += box(112, 110, 60, 7, DK) + box(122, 116, 5, 27, DK, 1) + box(158, 116, 5, 27, DK, 1); if (k === 'dipbench') a += box(36, 109, 44, 8, DK) + box(44, 116, 5, 27, DK, 1) + box(68, 116, 5, 27, DK, 1);
      if (k === 'inc' || k === 'incback') a += line([98, 118], [62, 76], 8, DK) + box(94, 114, 26, 7, DK) + box(100, 120, 5, 23, DK, 1); if (k === 'prone') a += line([80, 122], [116, 90], 8, DK) + box(94, 116, 5, 27, DK, 1);
      if (k === 'seat' || k === 'seatlow') a += (k === 'seat' ? line([79, 108], [79, 56], 7, DK) : '') + box(72, 112, 34, 7, DK) + box(86, 118, 6, 25, DK, 1); if (k === 'seatlow') b += box(108, 92, 14, 7, DK); if (k === 'legseat') { a += line([72, 102], [70, 52], 7, DK) + box(66, 106, 40, 7, DK) + box(80, 112, 6, 31, DK, 1); b += dot([j.foot[0] + 4, j.foot[1] - 7], 5.5, DK); }
      if (k === 'legpress') { a += line([84, 126], [36, 88], 8, DK) + box(56, 126, 6, 17, DK, 1); b += line([j.foot[0] - 4, j.foot[1] - 20], [j.foot[0] + 18, j.foot[1] + 12], 6, DK); a += line([96, 140], [168, 70], 4, DEEP); }
      if (k === 'hack') a += line([88, 143], [28, 30], 7, DK) + line([j.hip[0] - 8, j.hip[1] + 6], [j.sh[0] - 8, j.sh[1]], 7, DEEP); if (k === 'chair') a += box(48, 118, 36, 6, DK) + box(52, 123, 4, 20, DK, 1) + box(77, 123, 4, 20, DK, 1) + box(48, 84, 4, 38, DK, 1);
      if (k === 'box') a += box(116, 119, 48, 24, DK); if (k === 'footbox') a += box(14, 113, 34, 30, DK); if (k === 'table') a += box(122, 116, 50, 7, DK) + box(130, 122, 5, 21, DK, 1) + box(160, 122, 5, 21, DK, 1);
      if (k === 'wall') a += box(44, -22, 11, FLOOR + 22, DEEP, 0); if (k === 'mat') a += box(20, 142, 164, 4, Y, 2); if (k === 'yoke') b += box(j.sh[0] - 9, j.sh[1] - 7, 18, 6, DK) + box(150, 10, 5, FLOOR - 10, DEEP, 1) + line([150, j.sh[1] - 4], [j.sh[0] + 6, j.sh[1] - 4], 4, DK);
      if (k === 'stool') a += box(72, 112, 34, 7, DK) + box(86, 118, 6, 25, DK, 1); if (k === 'pronebench') a += box(40, 112, 78, 7, DK) + box(50, 118, 5, 25, DK, 1) + box(104, 118, 5, 25, DK, 1);
      if (k === 'wallr') a += box(138, -22, 11, FLOOR + 22, DEEP, 0); if (k === 'farwall') a += box(170, -22, 11, FLOOR + 22, DEEP, 0); if (k === 'posts') a += box(44, -22, 9, FLOOR + 22, DEEP, 0) + box(147, -22, 9, FLOOR + 22, DEEP, 0);
      if (k === 'hang') { a += box(100, -22, 4, 49, DEEP, 1); } if (k === 'kneepad') a += box(j.knee[0] - 16, j.knee[1] + 5, 30, 6, DK) + box(150, 20, 5, FLOOR - 20, DEEP, 1) + line([j.knee[0] + 8, j.knee[1] + 8], [150, j.knee[1] + 8], 4, DK);
      if (k === 'dipbars') a += line([82, 93], [140, 93], 5, DK) + box(132, 93, 5, 50, DK, 1); if (k === 'barpost') a += box(75, 66, 5, FLOOR - 66, DEEP, 1); if (k === 'hyper') a += line([84, 104], [112, 92], 9, DK) + line([98, 98], [92, 143], 5, DK) + line([92, 143], [46, 136], 5, DK) + dot([54, 122], 5, DK);
      if (k === 'land') { b += line(P, [192, 141], 4.5, STEEL) + dot([192, 140], 4, DK) + line([P[0] - 2, P[1]], [P[0] + 7, P[1] + 5], 13, DK); } if (k === 'rowseat') a += box(52, 126, 60, 6, DK) + box(62, 131, 5, 12, DK, 1) + line([128, 112], [134, 138], 6, DK);
      if (k === 'football') a += dot([140, 128], 15, DK); if (k === 'backball') a += dot([88, 124], 19, DK); if (k === 'handball') a += dot([142, 125], 18, DK); if (k === 'mini') b += line([j.knee[0] - 5, j.knee[1] + 7], [j.knee[0] + 7, j.knee[1] + 7], 4, Y);
      if (k === 'rower') a += box(56, 128, 116, 5, DK) + line([140, 110], [146, 130], 6, DK) + dot([170, 116], 15, DK) + box(j.hip[0] - 11, j.hip[1] + 7, 22, 5, DEEP); if (k === 'rower') b += line([164, 108], P, 1.8, STEEL);
      if (k === 'bike') a += dot([150, 122], 19, DK) + dot([150, 122], 12, DEEP) + poly([[82, 94], [92, 118], [148, 122], [136, 76]], 5, DK) + box(72, 90, 24, 6, DK) + dot([107, 118], 6, DEEP) + line([92, 118], [80, 143], 5, DK);
      if (k === 'tread') a += box(40, 141, 124, 6, DK) + line([160, 142], [168, 80], 5, DK) + line([168, 80], [152, 78], 5, DK); if (k === 'treadup') a += line([44, 146], [160, 143], 6, DK) + line([160, 142], [168, 74], 5, DK) + line([168, 74], [150, 72], 5, DK);
      if (k === 'ellip') a += line([60, 136], [150, 130], 6, DK) + line([148, 140], [140, 50], 5, DK) + box(56, 139, 110, 5, DK) + dot([52, 128], 14, DEEP); if (k === 'stairs') a += box(74, 134, 34, 9, DK, 1) + box(104, 117, 34, 26, DK, 1) + box(134, 100, 30, 43, DK, 1) + line([140, 100], [140, 72], 4, DK); if (k === 'skierg') { a += box(164, -22, 7, FLOOR + 22, DK, 1) + dot([164, 10], 6, DK); b += line([162, 10], P, 1.8, STEEL); }
      if (k === 'rope') b += `<path d="M${n(P[0])} ${n(P[1])}Q${n(P[0] + 40)} ${n(lerp(-60, 170, j.t))} ${n(P[0] - 22)} ${n(lerp(-22, 147, j.t))}Q${n(P[0] - 70)} ${n(lerp(-40, 160, j.t))} ${n(P[0])} ${n(P[1])}" stroke="${Y}" stroke-width="2.4"/>`;
      if (k === 'cables') { a += box(6, -22, 6, FLOOR + 22, DK, 1) + box(188, -22, 6, FLOOR + 22, DK, 1); b += line([12, 20], j.other, 1.8, STEEL) + line([188, 20], P, 1.8, STEEL); } if (k === 'cableslow') { a += box(6, -22, 6, FLOOR + 22, DK, 1) + box(188, -22, 6, FLOOR + 22, DK, 1); b += line([12, 134], j.other, 1.8, STEEL) + line([188, 134], P, 1.8, STEEL); } if (k === 'cablelow') { a += box(6, -22, 6, FLOOR + 22, DK, 1); b += line([12, 136], P, 1.8, STEEL); }
      if (k === 'topbench') a += box(82, 8, 36, 98, DK, 6); if (k === 'frontseat') a += box(82, 44, 36, 62, DK, 6) + box(78, 108, 44, 8, DK) + box(96, 115, 8, 28, DK, 1);
      if (k === 'bandfeet') b += line([100, 142], P, 3, Y) + line([100, 142], j.other, 3, Y); if (k === 'bandhands') b += line(P, j.other, 3.4, Y); if (k === 'minifront') b += line(between(j.knee, j.foot, .1), between(j.knee2, j.foot2, .1), 4.5, Y);
    }
    return [a, b];
  }
  // The working muscle, as a yellow stripe on the body.
  function muscle(m, j) {
    const s = (a, b, w = 5) => line(a, b, w, Y), off = (a, b, d) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[1] - a[1]) / l * d, y = -(b[0] - a[0]) / l * d; return [between(a, b, .22).map((v, i) => v + (i ? y : x)), between(a, b, .8).map((v, i) => v + (i ? y : x))]; };
    const F = j.front, both = f => F ? f(j.sh, j.elbow, j.hand, j.hip, j.knee, j.foot) + f(j.sh2, j.elbow2, j.other, j.hip2, j.knee2, j.foot2) : f(j.sh, j.elbow, j.hand, j.hip, j.knee, j.foot);
    if (m === 'Quads') return both((a, b, c, h, k) => s(...off(h, k, F ? 0 : 3))); if (m === 'Hamstrings') return both((a, b, c, h, k) => s(...off(h, k, -3)));
    if (m === 'Calves') return both((a, b, c, h, k, f) => s(...off(k, f, -2.4), 4.5)); if (m === 'Glutes') return F ? dot(j.hip, 5, Y) + dot(j.hip2, 5, Y) : dot([j.hip[0] - 3.5 * j.nx, j.hip[1] - 3.5 * j.ny], 6.5, Y);
    if (m === 'Shoulders') return both(a => dot(a, 5.2, Y)); if (m === 'Biceps') return both((a, b) => s(...off(a, b, 1.8), 4.6)); if (m === 'Triceps') return both((a, b) => s(...off(a, b, -1.8), 4.6));
    if (m === 'Forearms') return both((a, b, c) => s(...off(b, c, 1.4), 4.4)); if (m === 'Inner thighs') return both((a, b, c, h, k) => s(...off(h, k, 0)));
    if (m === 'Full body') return F ? '' : s(...off(j.hip, j.knee, 3)) + dot(j.sh, 5.2, Y);
    if (F) return m === 'Chest' ? s([91, j.sh[1] + 9], [97, j.sh[1] + 9], 9) + s([103, j.sh[1] + 9], [109, j.sh[1] + 9], 9) : m === 'Core' ? s([100, j.sh[1] + 18], [100, j.sh[1] + 34], 9) : '';
    const t = (a, b, d) => { const p = between(j.sh, j.hip, a), q = between(j.sh, j.hip, b); return s([p[0] + j.nx * d, p[1] + j.ny * d], [q[0] + j.nx * d, q[1] + j.ny * d], 6); };
    return m === 'Chest' ? t(.14, .36, 5) : m === 'Back' ? t(.12, .6, -5) : m === 'Core' ? t(.45, .85, 5) : m === 'Lower back' ? t(.6, .95, -5) : '';
  }
  const HEAD = p => dot(p, 9.6, W), HAIR = (p, from, to) => { const q = a => [p[0] + Math.cos(a) * 7.6, p[1] + Math.sin(a) * 7.6], a = q(from), b = q(to); return `<path d="M${n(a[0])} ${n(a[1])}A7.6 7.6 0 ${Math.abs(to - from) > Math.PI ? 1 : 0} 0 ${n(b[0])} ${n(b[1])}" fill="${KIT}" stroke="${KIT}" stroke-width="2.6"/>`; };
  // Clothes: shorts, a waistband and shoes.
  const shorts = (h, k, w, c) => line(h, between(h, k, .5), w, c);
  function side(f, t) {
    const [A, B] = POSE[f.p], g = (k, or) => { const a = A[k] ?? or, b = B[k] ?? or; return a && b ? Array.isArray(a) ? mix(a, b, t) : lerp(a, b, t) : null; };
    const H = g('H'), sho = q => q.S || [q.H[0] + Math.sin(rad(q.T)) * TORSO, q.H[1] - Math.cos(rad(q.T)) * TORSO];
    let S = A.S || B.S ? mix(sho(A), sho(B), t) : (() => { const a = lerp(A.T, B.T, t); return [H[0] + Math.sin(rad(a)) * TORSO, H[1] - Math.cos(rad(a)) * TORSO]; })();
    const e = A.e || -1, k = A.k || 1, one = (q, rel, abs) => q[abs] || (q[rel] && sho(q).map((v, i) => v + q[rel][i])), hp = (rel, abs) => { const r = A[rel] && B[rel] && !B[abs] && !A[abs]; if (r) return g(rel).map((v, i) => v + S[i]); const a = one(A, rel, abs), b = one(B, rel, abs); return a && b ? mix(a, b, t) : a || b; };
    const [elbow, hand] = bend(S, hp('h', 'P'), ARM, e), [knee, foot] = bend(H, g('F'), LEG, k), fs = [S[0] + 3, S[1]], fh = [H[0] + 3, H[1]];
    const Q = hp('g', 'Q'), [e2, h2] = bend(fs, Q || [hand[0] + 4, hand[1]], ARM, e), G = g('G'), [k2, f2] = bend(fh, G || [foot[0] + 5, foot[1]], LEG, k);
    const L = Math.hypot(S[0] - H[0], S[1] - H[1]) || 1, ux = (S[0] - H[0]) / L, uy = (S[1] - H[1]) / L, nx = -uy, ny = ux; // n points to the chest
    const head = [S[0] + ux * 15 + nx * 2.5, S[1] + uy * 15 + ny * 2.5], toe = (a, kn) => { const x = a[0] - kn[0], y = a[1] - kn[1], l = Math.hypot(x, y) || 1; return a[1] > 126 && y > 4 ? [a[0] + 10, Math.min(a[1] + 1.5, 142)] : [a[0] + (y / l) * 9 + x / l * 2, Math.min(141, a[1] - (x / l) * 9 + y / l * 2)]; };
    const tt = g('toe') || toe(foot, knee), j = { sh:S, elbow, hand, hip:H, knee, foot, far:f2, nx, ny, t }, [bg, fg] = around(f.near, j);
    const brow = Math.atan2(uy * .75 + ny * .66, ux * .75 + nx * .66);
    const bar = f.p.endsWith('Back') && f.held === 'bar' || f.held === 'backbar', hold = f.held === 'hipbar' ? held('bar', [H[0] + 4, H[1] - 13]) : f.held === 'hipdb' ? held('db', [H[0] + 3, H[1] - 12]) : bar ? held('bar', [S[0] - nx * 6 + ux * 3, S[1] - ny * 6 + uy * 3]) : held(f.held, hand);
    return bg + poly([fh, k2, f2], 9, FAR) + line(f2, toe(f2, k2), 6.5, KIT) + shorts(fh, k2, 10, '#1f1418') + poly([fs, e2, h2], 7.5, FAR) + poly([H, knee], 12, W) + poly([knee, foot], 9.5, W) + line(foot, tt, 7.4, KIT)
      + poly([H, S], 17, W) + shorts(H, knee, 13.6, KIT) + dot(H, 7.8, KIT) + line(S, head, 8, W) + HEAD(head) + HAIR(head, brow - .15, brow - 3) + muscle(f.m, j) + (bar || f.held.startsWith('hip') ? hold : '') + fg + poly([S, elbow], 8.6, '#f7dade') + poly([elbow, hand], 7.4, '#f7dade') + (/Biceps|Triceps|Shoulders|Forearms|Full/.test(f.m) ? muscle(f.m, j) : '') + dot(hand, 4.4, W) + (bar || f.held.startsWith('hip') ? '' : hold);
  }
  function face(f, t) {
    const [A, B] = FRONT[f.p.slice(2)], hy = lerp(A[0], B[0], t), h = mix(A[1], B[1], t), ft = mix(A[2], B[2], t), sy = hy - TORSO, up = h[1] < -12;
    const half = s => { const S = [100 + 14 * s, sy + 2], H = [100 + 7 * s, hy], [el, ha] = bend(S, [S[0] + h[0] * s, S[1] + h[1]], ARM, up ? s : -s), [kn, fo] = bend(H, [100 + ft[0] * s, ft[1]], LEG, s); return { S, H, el, ha, kn, fo }; };
    const r = half(1), l = half(-1), j = { front:true, t, sh:r.S, elbow:r.el, hand:r.ha, hip:r.H, knee:r.kn, foot:r.fo, sh2:l.S, elbow2:l.el, other:l.ha, hip2:l.H, knee2:l.kn, foot2:l.fo }, [bg, fg] = around(f.near, j);
    const limbs = q => poly([q.H, q.kn, q.fo], 10, W) + line(q.fo, [q.fo[0] + (q.fo[0] > 100 ? 5 : -5), q.fo[1] + 1], 7.4, KIT), arms = q => poly([q.S, q.el, q.ha], 7.8, '#f7dade') + dot(q.ha, 4.4, W) + held(f.held, q.ha);
    return bg + limbs(l) + limbs(r) + `<path d="M88 ${n(sy + 4)}L112 ${n(sy + 4)}L107 ${n(hy)}L93 ${n(hy)}Z" fill="${W}" stroke="${W}" stroke-width="8"/>` + shorts(l.H, l.kn, 11.6, KIT) + shorts(r.H, r.kn, 11.6, KIT) + line([94, hy - 1], [106, hy - 1], 10, KIT) + line([100, sy], [100, sy - 12], 8, W) + HEAD([100, sy - 14]) + HAIR([100, sy - 14], -.25, -2.9) + (/Chest|Core|Back/.test(f.m) ? muscle(f.m, j) : '') + fg + arms(l) + arms(r) + (/Chest|Core|Back/.test(f.m) ? '' : muscle(f.m, j));
  }
  const inner = (e, t, g) => { const f = { ...pick(e), m:e.muscle }, c = GROUND[g || kind(e)], out = (f.p.startsWith('F.') ? face : side)(f, t); return out.replaceAll(DEEP, c[2]).replaceAll(FAR, c[3]); };
  // g: the colour group; left out, it follows the muscle.
  const svg = (e, live, label = '', g = kind(e)) => `<svg class="fig g-${g}${live ? ' live' : ''}" viewBox="${live ? '0 -22 200 172' : '28 -4 152 154'}" fill="none" stroke-linecap="round" stroke-linejoin="round" data-fig="${String(e.id).replace(/[^\w-]/g, '')}" data-g="${g}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><circle cx="104" cy="74" r="${live ? 74 : 62}" fill="#fff" fill-opacity=".1"/><path d="M-300 143H500V150H-300Z" fill="${GROUND[g][2]}"/><ellipse cx="102" cy="144.5" rx="66" ry="3" fill="#000" fill-opacity=".22"/><g>${inner(e, live ? 0 : .8, g)}</g></svg>`;
  return { svg, inner, MAP, pick, kind, GROUND };
})();
if (typeof module !== 'undefined') module.exports = Figures;
