/**
 * Guofeng Five-Color v2.5 — 24 Solar Terms & Phenology Engine (Zero Dependencies)
 * Automatically resolves the active solar term, recommended mineral theme, and restrained bilingual poetics.
 */

export const SOLAR_TERMS = Object.freeze([
  { id: 'xiaohan', name: '小寒', en: 'Minor Cold', season: '冬', mmdd: '01-05', theme: 'moyun', phenology: '雁北乡 · 鹊始巢 · 雉始雊', poeticZh: '风硬如铁，喜鹊已在枯枝上衔草筑巢。', poeticEn: 'Wind cuts like iron; magpies already stack twigs in bare branches.' },
  { id: 'dahan', name: '大寒', en: 'Major Cold', season: '冬', mmdd: '01-20', theme: 'dunhuang', phenology: '鸡始乳 · 征鸟厉疾 · 水泽腹坚', poeticZh: '冰层冻至最厚，炉火边正好算完旧岁账。', poeticEn: 'Ice locks thickest; by the stove the old year’s books finally close.' },
  { id: 'lichun', name: '立春', en: 'Start of Spring', season: '春', mmdd: '02-04', theme: 'qingci', phenology: '东风解冻 · 蛰虫始振 · 鱼陟负冰', poeticZh: '冻土未全化，河面先松开一道细缝。', poeticEn: 'Ice still holds the bank; one thin seam gives way.' },
  { id: 'yushui', name: '雨水', en: 'Rain Water', season: '春', mmdd: '02-19', theme: 'qingci', phenology: '獭祭鱼 · 鸿雁来 · 草木萌动', poeticZh: '细雨落进旧瓦沟，青苔比人先醒。', poeticEn: 'Fine rain fills the old tile eaves; moss wakes first.' },
  { id: 'jingzhe', name: '惊蛰', en: 'Awakening of Insects', season: '春', mmdd: '03-05', theme: 'qinglv', phenology: '桃始华 · 仓庚鸣 · 鹰化为鸠', poeticZh: '远雷只滚过一声，枝头已悄悄发硬。', poeticEn: 'One low roll of thunder; bare twigs tighten into buds.' },
  { id: 'chunfen', name: '春分', en: 'Spring Equinox', season: '春', mmdd: '03-20', theme: 'qinglv', phenology: '玄鸟至 · 雷乃发声 · 始电', poeticZh: '昼夜平分，光与影在窗台各自退半步。', poeticEn: 'Day and night weigh even; light and shadow split the sill.' },
  { id: 'qingming', name: '清明', en: 'Pure Brightness', season: '春', mmdd: '04-04', theme: 'qingci', phenology: '桐始华 · 田鼠化为鴽 · 虹始见', poeticZh: '新茶刚浮在水面，山色已经洗净。', poeticEn: 'Fresh leaves rise in the cup; the ridge washes clean.' },
  { id: 'guyu', name: '谷雨', en: 'Grain Rain', season: '春', mmdd: '04-20', theme: 'qinglv', phenology: '萍始生 · 鸣鸠拂其羽 · 戴胜降于桑', poeticZh: '雨脚敲在石阶上，春天的账目刚好结清。', poeticEn: 'Rain taps the stone steps—spring settles its final ledger.' },
  { id: 'lixia', name: '立夏', en: 'Start of Summer', season: '夏', mmdd: '05-05', theme: 'qinglv', phenology: '蝼蝈鸣 · 蚯蚓出 · 王瓜生', poeticZh: '树荫落得比昨天沉，风里有了青叶味。', poeticEn: 'Shade drops heavier than yesterday; green leaves scent the wind.' },
  { id: 'xiaoman', name: '小满', en: 'Grain Buds', season: '夏', mmdd: '05-21', theme: 'qinglv', phenology: '苦菜秀 · 靡草死 · 麦秋至', poeticZh: '麦穗将满未满，留三分余地最耐看。', poeticEn: 'Wheat heads nearly full—three parts empty hold the poise.' },
  { id: 'mangzhong', name: '芒种', en: 'Grain in Ear', season: '夏', mmdd: '06-05', theme: 'qinglv', phenology: '螳螂生 · 鵙始鸣 · 反舌无声', poeticZh: '收旧麦、插新秧，忙里自有准星。', poeticEn: 'Old grain cut, new shoots set—haste keeps its own plumb line.' },
  { id: 'xiazhi', name: '夏至', en: 'Summer Solstice', season: '夏', mmdd: '06-21', theme: 'qingci', phenology: '鹿角解 · 蜩始鸣 · 半夏生', poeticZh: '白昼走到顶点，日影反倒缩得最短。', poeticEn: 'Daylight peaks; noon shadows shrink to a coin.' },
  { id: 'xiaoshu', name: '小暑', en: 'Minor Heat', season: '夏', mmdd: '07-07', theme: 'qingci', phenology: '温风至 · 蟋蟀居宇 · 鹰始鸷', poeticZh: '热浪贴地而来，竹帘后还有半寸清凉。', poeticEn: 'Heat hugs the pavement; half an inch of cool holds behind bamboo blinds.' },
  { id: 'dashu', name: '大暑', en: 'Major Heat', season: '夏', mmdd: '07-22', theme: 'dunhuang', phenology: '腐草为萤 · 土润溽暑 · 大雨时行', poeticZh: '骤雨砸透滚烫的砖，暑气在白雾里散开。', poeticEn: 'Downpour hits hot brick; heat lifts off in pale steam.' },
  { id: 'liqiu', name: '立秋', en: 'Start of Autumn', season: '秋', mmdd: '08-07', theme: 'dunhuang', phenology: '凉风至 · 白露降 · 寒蝉鸣', poeticZh: '午后依旧燥热，傍晚那阵风却换了口音。', poeticEn: 'Afternoon stays dry; the evening breeze speaks in a cooler accent.' },
  { id: 'chushu', name: '处暑', en: 'End of Heat', season: '秋', mmdd: '08-23', theme: 'dunhuang', phenology: '鹰乃祭鸟 · 天地始肃 · 禾乃登', poeticZh: '云层退高一尺，天地开始收紧边角。', poeticEn: 'Clouds lift a foot higher; the horizon tightens its corners.' },
  { id: 'bailu', name: '白露', en: 'White Dew', season: '秋', mmdd: '09-07', theme: 'qingci', phenology: '鸿雁来 · 玄鸟归 · 群鸟养羞', poeticZh: '草尖挂住冷露，夜里不再借白天的余温。', poeticEn: 'Cold dew beads the grass; night stops borrowing noon’s warmth.' },
  { id: 'qiufen', name: '秋分', en: 'Autumn Equinox', season: '秋', mmdd: '09-23', theme: 'dunhuang', phenology: '雷始收声 · 蛰虫坯户 · 水始涸', poeticZh: '雷声收卷，江湖水位退回该有的刻度。', poeticEn: 'Thunder packs up; rivers settle back to their honest gauge.' },
  { id: 'hanlu', name: '寒露', en: 'Cold Dew', season: '秋', mmdd: '10-08', theme: 'dunhuang', phenology: '鸿雁来宾 · 雀入大水为蛤 · 菊有黄华', poeticZh: '露水发沉，灯下翻旧账最见真章。', poeticEn: 'Dew turns heavy; under a single lamp old ledgers tell the truth.' },
  { id: 'shuangjiang', name: '霜降', en: 'Frost’s Descent', season: '秋', mmdd: '10-23', theme: 'dunhuang', phenology: '豺乃祭兽 · 草木黄落 · 蛰虫咸俯', poeticZh: '一夜薄霜，把虚浮的绿意全筛了下去。', poeticEn: 'One night of frost sifts out every borrowed green.' },
  { id: 'lidong', name: '立冬', en: 'Start of Winter', season: '冬', mmdd: '11-07', theme: 'moyun', phenology: '水始冰 · 地始冻 · 雉入大水为蜃', poeticZh: '水面结出薄冰，收仓比赶路更要紧。', poeticEn: 'Thin ice films the pond; storing grain matters more than rushing.' },
  { id: 'xiaoxue', name: '小雪', en: 'Minor Snow', season: '冬', mmdd: '11-22', theme: 'moyun', phenology: '虹藏不见 · 天气上升地气下降 · 闭塞而成冬', poeticZh: '雪粒落进灰瓦，无声处自有分量。', poeticEn: 'Dry snow settles on gray tiles; silence carries its own weight.' },
  { id: 'daxue', name: '大雪', en: 'Major Snow', season: '冬', mmdd: '12-07', theme: 'moyun', phenology: '鹖鴠不鸣 · 虎始交 · 荔挺出', poeticZh: '大雪封山，能留下的脚印都算实绩。', poeticEn: 'Deep snow seals the pass; only real footprints stay.' },
  { id: 'dongzhi', name: '冬至', en: 'Winter Solstice', season: '冬', mmdd: '12-21', theme: 'moyun', phenology: '蚯蚓结 · 麋角解 · 水泉动', poeticZh: '长夜尽头，井底先动了一缕活水。', poeticEn: 'At the bottom of the longest night, well-water stirs first.' },
]);

/**
 * Resolve active solar term for any Date (defaults to today).
 * @param {Date} [date]
 */
export function getCurrentSolarTerm(date = new Date()) {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const key = `${mm}-${dd}`;
  // Sorted ascending by mmdd; dates before Jan 05 belong to Dongzhi (Dec 21)
  let active = SOLAR_TERMS[SOLAR_TERMS.length - 1];
  for (const term of SOLAR_TERMS) {
    if (key >= term.mmdd) active = term;
  }
  return active;
}
