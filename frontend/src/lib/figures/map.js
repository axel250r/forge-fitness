// Which movement shows each exercise. Only exercises whose movement we really draw are listed;
// anything else returns null and keeps its video. A wrong posture is worse than no picture.
import { MOVES } from './moves.js'

// Exercises that need naming one by one: 'move:base@implement+flags' → ids.
const PICK = {
  'crunch': '0274 3016 3202 3201', 'crunch:over': '0267', 'crunch:reach': '3640', 'crunch:cross@plate': '0832', 'crunchlegs': '0871',
  'situp': '0001 0456 0508 0634 0735 3203 1758', 'situp:over': '3204', 'situp:reach': '0457', 'situp:cross': '3679',
  'crunchball': '0271 0272 2297', 'crunchdecline': '0277 0282 3670', 'bicycle': '0003', 'kneetoelbow': '0262 0443 2312',
  'climber': '2466 0630', 'deadbug': '0276', 'hangknee': '2355 1761 0011 0010', 'hangraise': '2333 0472 0475 0866', 'hangpike': '1764 0473 0474 0476',
  'chairraise': '2963 0826', 'plank': '0464 2135', 'inchworm': '1471 3698', 'legraisehip': '0138 0865', 'vup': '0507', 'tap': '3239 3699 0699',
  'lsit': '3419', 'vsit': '3420', 'tuck:bench': '0570', 'legraise:bench': '0620', 'legraise': '0012 0013', 'reversecrunch': '0872 0484', 'sideplank': '0705',
  'twist': '0687', 'twist@plate': '0846 2371', 'twist:up@plate': '0845', 'twist@ball': '0014',
  'squat': '3119 3132', 'halfsquat': '3221', 'jumpsquat': '3543 0514 0513 3222', 'jump': '1472', 'sissy': '1489 0851', 'split': '2368', 'lunge': '3470 1460', 'pistol': '1476 1759',
  'calf': '1373 1490 1397', 'calfone': '1387', 'calfdonkey': '0284 0833',
  'pullup': '1326 1327 0627 0651 0652 0670 0674 1763 1429 1367 0720 0253 0139 0140 2987 0841',
  'dip': '0251 1430 2363 0814 1755 1767', 'pushup': '0662 1311 3145 1273 1306 0259 0283', 'pushupdecline': '0279', 'pushupincline': '0493 3785 0494 0490',
  'pushupknee': '3211 2398', 'pushupwall': '0659 0658 x303', 'pushupball': '0655', 'benchdip': '0129 0812 0813 1753 0830 1754',
  'reversehyper': '1423 0593', 'reversehyper:ball': '0675 1343', 'bridge': '3013 1422', 'bridgemarch': '3561', 'bridgebench': '3523', 'bridgeone': '3645', 'toetouch': '3212 3231',
  'jack': '3220 3224 3223', 'bear': '3360', 'burpee': '1160 0501', 'burpee@db': '1201', 'marchwall': '3636', 'run': '0685 0684 3656', 'walk': '3666 x314', 'skater': '3361', 'jumprope': '2612', 'bike': '0798 2138', 'ropes': '0128', 'rope': '0680',
  'inverted': '0499 2300 2298 0497 0498 0808', 'gluteham': '3193', 'nordic': '0697 1766 0696 2400', 'legcurlstand': '0795',
  'hyper': '0489 0488', 'hyper:ball': '1314 1333 1334 0835', 'cobra': '1366', 'sidelegraise': '0710 x306', 'sideplank:leg': '1774', 'boxing': '2271',
  'rollout@wheel': '0857', 'rolloutstand@wheel': '0796', 'rollout@bb': '0084', 'rolloutstand@bb': '0103', 'svend@plate': '0856', 'frontraise@plate': '0834', 'svend@ball': '1302', 'slam@ball': '1354',
  'chestmachine': '0577 0576 1301', 'flymachine': '0596', 'dipkneel': '0009 2364 0019', 'pullupkneel': '0015 0017 0572', 'pulldown@cable': '0579 2736 0673', 'dipmachine': '0591 1451',
  'legext': '0585', 'legcurl': '0586', 'legcurl+oneleg': '3195', 'legcurlseat': '0599', 'rowmachine': '0588 1350 1348', 'rowmachine+alt': '0571', 'rowmachine+one': '1313', 'rowtbar': '3200 0606 1349 1351 0574', 'rowtbar+one': '0589',
  'backext': '0573', 'preacher@grip': '0575 1615 0592 1614 1616', 'calfmachine': '0605', 'calfseat@plate': '0594', 'legpresscalf': '2289 0738 1391 1385 2334',
  'crunchmachine': '1452 0595 3760', 'pressmachine': '0587 0603 0869 2318', 'pressmachine+one': '0590', 'reversefly': '0602 0601', 'abdmachine': '0597', 'addmachine': '0598',
  'legpress': '0739 1463 1464 0740', 'hacksled': '0743 0741',
  'cablecrunch@cable': '0175', 'crunchstand@cable': '0226 0874', 'reversecrunch@cable': '0873 0242', 'sidebend@cable': '0222', 'sidebend@db+ng': '0407', 'twiststand@bb': '0112', 'twiststand:seat@bb': '0094', 'windmill@kb': '0530',
  'pullthrough@cable': '0196', 'kickbackleg@cable': '0228', 'hipadd@cable': '0168', 'hipthrustknee@band': '3236', 'crossoverback@cable': '0154 0225', 'extrot@cable': '0235',
  'crossover@cable': '0227 1269 0155', 'crossovermid@cable': '0188', 'crossoverlow@cable': '0179 1270', 'cablepress:seat@cable': '2144', 'cablepress:seat@band': '3124',
  'pushuprow@kb': '0521', 'swing@kb+both': '0549', 'carry@db+ng': '2133', 'curlpress:seat@db': '3547', 'curlpress@db+ng': '3560',
  'rowbench@db+ng': '0292', 'pulldown:kneel@band+one': '0983', 'rowstand@band+one': '0988', 'rowstand@cable': '0234 1717', 'rowhigh@cable': '0208 1324 0213', 'press:seat@band': '3122', 'curl:seat@band': '3123',
  'bridge:bar@bb': '1409', 'sidelunge': '3643', 'sidelunge:back@bb': '1410', 'sumo:back@bb': '0124', 'sumo:back@smith': '3142', 'highpull@bb': '0776', 'pistol:chest@kb': '0544',
  // our own exercises (extra-exercises.js); `still` keeps the final position
  'plank+still': 'x101', 'sideplank+still': 'x102', 'wallsit+still': 'x103', 'deadhang+still': 'x104', 'bridge+still': 'x106', 'superman+still': 'x107', 'vsit+still': 'x108', 'plankhigh+still': 'x109',
  'birddog+still': 'x110', 'split+still': 'x111', 'pushup+still': 'x112', 'calf+still': 'x114', 'squat+still': 'x115',
  // second batch; `an=x_y` says where the band or cable is fixed
  'squat:back@bb': '1461 0063', 'kneesquat@bb': '0102', 'hackbar@bb': '0046', 'sumodl@bb': '0117', 'bridgebench:bar@bb': '3562', 'bradford@bb': '0105', 'bradford:back@bb': '0087', 'situppress@bb': '0071',
  'rowlying@ez': '0248', 'rowlying@db': '1328', 'lyingcurlhang@db': '0350 1661 1662', 'curlsquat@db+ng': '1655', 'legcurldb': '0339', 'jumpsquat:hang@db+ng': '0371', 'calfseatone@db': '0400 1380 1381', 'calfseatone@smith': '1395', 'carryover@db': '3548',
  'squat:front@band+an=0_3': '1004', 'split:front@band+an=38_4': '1001', 'stepup:front@band+an=28_32': '1008', 'stiff@band+an=0_3': '1009 1023 1010', 'shrug@band+an=0_3': '1018', 'bench@band': '1254', 'pullup@band+leg,an=2_218': '0970', 'pulldown:kneel@band': '0974 1013',
  'concentration@band+an=44_4': '0976', 'pullthrough@band': '0991', 'pullapart': '0993', 'wristcurl@band+an=44_4': '0994 1016', 'squatrow@band': '1003', 'crunchstand@band': '1005', 'overheadraise@band+an=0_3': '1017', 'legraise@band+leg,an=-130_14': '1002',
  'rowfloor@band': 'x308 3144', 'legextband@band': '3007', 'abdband': '3006',
  'concentration@cable+an=84_8': '1631 1642', 'curl:squat@cable': '1644', 'rowkneel@cable': '0167', 'rowkneel@cable+one': '0193', 'rowprone@cable': '1318 1322', 'pushdown@cable+alt': '0149', 'pushdown@cable+one': '0231', 'crunchseat@cable': '0212', 'highcurl:ball@cable': '1637', 'latcross@cable': '0153', 'ski@cable': '2142',
  'chestmachineincl': '1299 1479', 'chestmachinedecl': '1300', 'highrow': '0581', 'highrow+one': '1356', 'pullovermachine': '2285', 'lateralmachine': '0584', 'calfdonkey+fist': '1253', 'legpressone': '1425',
  'dipbar': '2462 3313', 'dipscap': '3012', 'floordip': '1399 0815', 'pullupone': '0638 3290', 'pullupl': '3418', 'pullupscap': '0688', 'muscleup': '1401 3312 0558', 'frontlever+still': '3296', 'planche+still': '3299', 'handstand+still': '3302', 'handstand:push': '0471',
  'tap+fist': '3216', 'pushupone': '0725', 'pushuponball': '0663 1701', 'pushuponball:big': '0656 2328', 'pullin': '0650', 'cocoon': '0260', 'flutterprone': '0459 3433', 'lungejump': '3582 3219', 'revplank:leg': '3663',
  'hugknees+still': '1418', 'sphinx+still': '1362', 'calfstretch+still': '1377 1407',
  'hollow+still': 'x105', 'revplank+still': 'x113', 'bridge+slow': 'x204', 'deepsquat+still': 'x205', 'liestill+still': 'x206 x201 x202 x203', 'childpose+still': 'x207 x311', 'squatsupport': 'x304', 'kickbackleg': 'x307', 'calfsupport': 'x313',
  'yraise@db+ng': '3541', 'preacherstand@db': '0428', 'preacherstand@db+one': '0422 1680', 'concentration:ball@db': '0353', 'curlbent@db': '0421 0418', 'curlbentbar@bb': '2414', 'lungecurl@db+ng': '1658', 'pulloverpress@bb': '0022',
  'squat:zercher@bb': '0127 1545', 'squat:ahead@bb': '3194', 'deadlift@cable+an=70_8': '0157', 'calf@band+an=0_3': '1369', 'calfone@band+an=0_3': '0999', 'pulldown@cable+one': '1347', 'shrug+fist': '0604 0580',
  'rowpost': '3166 3158', 'rowpostsquat': '3168', 'squatreach': '1685', 'pikecobra': '3662 3217', 'wallmarch': '0624', 'backlever+still': '3297', 'hackcalf': '1383', 'legpresscalfone': '1392'
}
const picked = {}
for (const [spec, ids] of Object.entries(PICK)) for (const id of ids.split(' ')) picked[id] = spec

const IMP = { dumbbell: 'db', barbell: 'bb', 'olympic barbell': 'bb', 'trap bar': 'bb', 'ez barbell': 'ez', kettlebell: 'kb', cable: 'cable', band: 'band', 'smith machine': 'smith' }
// Variants with a twist, prop or grip the figures do not show.
const NOT = /bosu|step ?up single|stork|leg raised|twist|rotat|tennis|zottman|with support|v sit|bowling|squat(ting)? curl|curl squat|landmine|jefferson|zercher|side deadlift|on knees|iron cross|around world|bradford|w-press|scott|cross-over lateral|rocking|reverse calf|toe raise|assisted|hip extension|one leg fly|stepbox|bottoms up|windmill advanced|stance|skier|behind head$|band one arm overhead|kneeling bicep/

// The rest follow their name. Returns a spec string or null.
function byName(ex, imp) {
  const n = ex.n.toLowerCase(), has = r => r.test(n), tg = ex.tg
  if (has(NOT)) return null
  const ball = has(/exercise ball|stability ball/), seat = has(/seated/), inc = has(/incline/), dec = has(/decline/), free = imp === 'db' || imp === 'bb' || imp === 'ez' || imp === 'kb'
  const base = ball ? 'ball' : seat ? 'seat' : has(/kneeling/) ? 'kneel' : 'stand'
  const load = imp === 'bb' || imp === 'smith' ? 'back' : imp === 'kb' ? 'chest' : 'hang'
  const pressOn = () => ball ? 'benchball' : inc ? 'incline' : dec ? 'decline' : has(/floor/) ? 'benchfloor' : 'bench'
  // Olympic-style lifts read the same whatever muscle they are filed under.
  if (free) {
    if (has(/thruster/)) return 'thruster'
    if (has(/clean and (press|jerk)/)) return 'cleanpress'
    if (has(/hang clean/)) return 'hangclean'
    if (has(/snatch(?! pull)/)) return 'snatch'
    if (has(/(power|barbell|dumbbell|two arm) clean$/)) return 'clean'
    if (has(/push press|jerk/)) return 'pushpress'
  }
  if (tg === 'forearms' || has(/wrist curl/)) return !has(/wrist curl/) || imp === 'band' ? null : has(/standing/) ? (imp === 'cable' ? null : 'wristback') : 'wristcurl'
  if (tg === 'biceps') {
    if (has(/lunge|squat|over incline|standing.*(preacher|concentration)|arm blaster.*x|pulldown|step/)) return null
    if (has(/concentration/)) return imp === 'db' && !ball ? 'concentration' : null
    if (has(/preacher|peacher/)) return ball || has(/lying/) ? null : 'preacher'
    if (has(/spider|prone/)) return 'spider'
    if (has(/lying|supine/)) return imp === 'cable' ? 'lyingcurl' : null
    if (has(/overhead curl|high curl/)) return imp === 'cable' && !ball ? 'highcurl' + (seat ? ':seat' : '') : null
    if (has(/incline/)) return imp === 'db' ? 'curl:incl' : null
    return has(/drag/) ? 'dragcurl' : has(/curl/) ? 'curl:' + base : null
  }
  if (tg === 'delts') {
    if (has(/lying|carry|cuban|t-raise|y-raise|to the side|side press|front lateral|lateral to front|pirate|supine|shoulder rotation/)) return null
    if (has(/upright row/)) return imp === 'cable' ? null : 'upright'
    if (has(/rear|reverse fly/)) return has(/row/) ? (imp === 'cable' || imp === 'band' ? 'facepull:' + (base === 'seat' ? 'stand' : base) : inc ? null : 'row') : has(/incline|one arm|support/) || imp !== 'db' ? null : 'rearfly'
    if (inc) return null
    if (has(/front|forward|alternate raise|front shoulder/) && has(/raise/)) return has(/above head|over head/) ? 'overheadraise' : 'frontraise:' + base
    if (has(/raise/)) return imp === 'band' ? null : 'lateral' + (seat ? ':seat' : '')
    if (has(/behind/)) return 'pressbehind:' + (seat ? 'back' : 'stand')
    return has(/press/) ? 'press:' + (seat || has(/arnold/) ? 'back' : 'stand') : has(/seated alternate shoulder/) ? 'press:back' : null
  }
  if (tg === 'triceps') {
    if (has(/push-?up|lunge|tate|elbow press|across face|concentration|kneeling|side triceps|pin press|to skull|face press|dip/)) return null
    if (has(/kickback|bent over/)) return ball || inc ? null : 'kickback:' + (seat ? 'seat' : 'bent')
    if (has(/pushdown/)) return 'pushdown'
    if (has(/press/) && !has(/french/)) return pressOn()
    if (has(/lying|skull|supine/) || ((dec || inc) && has(/extension/))) return 'skull:' + (ball ? 'ball' : dec ? 'decline' : inc ? 'incline' : has(/floor/) ? 'floor' : 'flat')
    if (imp === 'cable') return has(/overhead/) ? 'ohextcable' : null
    return has(/extension|french/) && free ? 'ohext:' + (ball ? 'ball' : seat || has(/on bench/) ? 'seat' : 'stand') : null
  }
  if (tg === 'pectorals' || tg === 'lats') {
    if (has(/push-?up|one leg|front raise|to press|kayak|crossover|cross-over|floor fly/)) return null
    if (has(/pullover/)) return inc ? null : 'pullover:' + (ball ? 'ball' : dec ? 'decline' : 'flat')
    if (has(/straight arm/) && imp === 'cable') return 'straightpull'
    if (has(/pulldown/)) return imp === 'band' ? null : has(/behind|rear/) ? 'pulldownbehind' : 'pulldown'
    if (has(/fly/) || has(/breeding/)) return imp === 'db' ? 'fly:' + (ball ? 'ball' : 'flat') : null
    return has(/press/) && imp !== 'band' ? pressOn() : null
  }
  if (tg === 'upper back') {
    if (has(/plank|raise|rear delt|lying|slam/)) return null
    if (inc) return imp === 'cable' ? null : 'rowprone'
    if (imp === 'cable') return has(/bent over/) ? 'row' : seat ? 'rowseat' : null
    return has(/row/) && imp !== 'band' ? 'row' : null
  }
  if (tg === 'traps') return has(/shrug/) && !inc && !dec && imp !== 'cable' && imp !== 'band' ? 'shrug' : null
  if (tg === 'calves') return imp === 'cable' || imp === 'band' || ball || has(/on a dumbbell/) ? null : seat ? (has(/one leg/) ? null : 'calfseat') : (has(/one leg|single leg|standing leg/) ? 'calfone:' : 'calf:') + load
  if (tg === 'abs') return imp === 'kb' && has(/windmill$/) ? 'windmill' : null
  if (['glutes', 'quads', 'hamstrings', 'spine'].includes(tg)) {
    if (imp === 'band' || imp === 'cable') return null
    if (has(/good morning/)) return seat ? 'goodmorningseat' : 'goodmorning'
    if (has(/single leg deadlift/)) return 'onelegdl'
    if (has(/romanian/)) return 'rdl'
    if (has(/stiff|straight leg/)) return 'stiff'
    if (has(/rack pull/)) return 'rackpull'
    if (has(/deadlift/)) return has(/sumo/) ? null : 'deadlift'
    if (has(/plyo|supported|hack|frankenstein|side split|step-up |jump step|jerk|sprint|kneeling|pass through|contralateral|get up|full squat \(back/)) return null
    if (has(/goblet/)) return 'squat:chest'
    if (has(/front.*squat|front chest/)) return has(/bench/) ? 'boxsquat:front' : 'squat:front'
    if (has(/overhead squat/)) return 'squat:over'
    if (has(/jump squat/)) return 'jumpsquat:' + load
    if (has(/bench squat|chair squat/)) return 'boxsquat:' + load
    if (has(/single leg split/)) return 'bulgarian:' + load
    if (has(/split squat/)) return 'split:' + load
    if (has(/rear lunge/)) return 'rearlunge:' + load
    if (has(/lunge/)) return 'lunge:' + load
    if (has(/step-up$/)) return 'stepup:' + load
    if (has(/one leg|single leg/)) return 'pistol:' + load
    return has(/squat/) ? 'squat:' + load : null
  }
  return null
}

// Whose route is drawn when there is no load to follow: the hips, the shoulders, or nobody's.
const ROUTE = [
  ['hip', /^(squat|halfsquat|jumpsquat|jump$|boxsquat|pistol|split|lunge$|rearlunge|bulgarian|stepup|sissy|sidelunge|sumo$|bridge(bench|one)?$|hacksled|hipthrust)/],
  ['sh', /^(pullup|pushup(?!row)|dip|benchdip|floordip|inverted|nordic|gluteham|muscleup|rope$|rowpost|handstand|backext|crunch|situp|hyper|cobra|goodmorning)/],
  ['no', /^(burpee|inchworm|twiststand|bear|plank|bridgemarch)/]
]
const cache = new Map()
// { spec, m } for an exercise, or null. `m` is ready for engine.js.
export function figureFor(ex) {
  if (!ex || ex.custom) return null
  if (cache.has(ex.id)) return cache.get(ex.id)
  let out = null
  const pre = picked[ex.id], imp0 = IMP[ex.eq], spec = pre || (imp0 && byName(ex, imp0))
  if (spec) {
    const [, mv, b, im, fl] = spec.match(/^(\w+)(?::(\w+))?(?:@(\w+))?(?:\+(.*))?$/)
    const n = ex.n.toLowerCase(), m = { ...MOVES[mv](b === 'flat' || b === 'stand' && mv !== 'curl' ? undefined : b), tg: ex.tg, imp: im || (pre ? undefined : imp0) }
    ;(fl || '').split(',').filter(Boolean).forEach(k => { if (k.startsWith('an=')) m.an = k.slice(3).split('_').map(Number); else m[k] = 1 })
    if (!pre) {
      if (/one arm|single arm|one hand/.test(n) || m.imp === 'cable' && mv === 'lateral') m.one = 1
      if (/alternat|seesaw/.test(n)) m.alt = 1
      if (m.imp === 'db' && (/hammer|neutral|palms?[ -]in|parallel|kickback/.test(n))) m.ng = 1
      if (m.imp === 'db' && /^(split|lunge|rearlunge|bulgarian|stepup|calf|calfone|squat|boxsquat|pistol)$/.test(mv) && b === 'hang') { m.ng = 1; m.ga = 0 }
      if ((m.imp === 'cable' || m.imp === 'band') && !m.an) m.an = m.imp === 'band' ? [0, 3] : [-44, 8]
      // one weight held with both hands
      if (/goblet|pullover/.test(n) || mv === 'ohext' && m.imp === 'db' && !m.one) m.both = 1
    }
    m.tr = ROUTE.find(r => r[1].test(mv))?.[0]
    out = { spec, m }
  }
  cache.set(ex.id, out)
  return out
}
