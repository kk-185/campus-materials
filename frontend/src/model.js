import { reactive } from 'vue'

export const people = ['小禾', '林澄', '周扬']
export const kinds = ['板材', '纸材', '教学试剂']
export const campuses = ['东校区', '西校区']
const KEY = 'campus-materials-demo-v1'

export function dateAfter(days = 0) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-')
}
export function shortDate(date) {
  if (!date) return ''
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  if (!match) return date
  const year = Number(match[1]) === new Date().getFullYear() ? '' : match[1] + '年'
  return year + Number(match[2]) + '月' + Number(match[3]) + '日'
}
export const measure = (value, unit) => value + '\u00a0' + unit
export const quantity = p => measure(p.count,p.unit)
export const dimensions = (length,width) => length && width ? length + ' × ' + measure(width,'mm') : '可用区待量'
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,8)
const board = { category:'板材', campus:'东校区', count:1, unit:'块', price:0, length:150, width:100, thickness:3, rotate:true, partial:false, note:'', pic:'', ends:dateAfter(2), time:'17:00' }
const chemical = { category:'教学试剂', unit:'mL', count:20, use:'课堂酸碱性定性观察', grade:'', proof:'', pack:'', expiry:'' }

// Each sample describes one material and two distinct classroom scenarios.
const samples = [
  { name:'软木板', art:'cork', size:[120,90,3], have:[180,110,3], price:0, note:'给建筑模型做地形底座，表面颗粒粗一些也可以。' },
  { name:'瓦楞纸板', art:'flute', category:'纸材', size:[200,120,3], have:[260,180,3], price:0, note:'搭展架的小样，需要能看到瓦楞剖面的纸板。' },
  { name:'磨砂亚克力板', art:'frost', size:[100,80,2], have:[130,90,2], price:6, note:'做灯罩透光样片，单面磨砂即可。' },
  { name:'灰纸板', art:'grey', category:'纸材', size:[180,120,2], have:[210,145,2], price:0, note:'给样书做封面，希望两块厚度一致。' },
  { name:'椴木薄板', art:'linden', size:[160,60,1.5], have:[210,80,1.5], price:3, note:'做模型侧墙，尽量保留连续木纹。' },
  { name:'描图纸', art:'tracing', category:'纸材', size:[210,148,0.08], have:[250,190,0.08], price:0, note:'叠在底图上画动线，会直接用到完整矩形。' },
  { name:'黑色卡纸', art:'black', category:'纸材', size:[180,100,0.4], have:[250,180,0.4], price:2, note:'用于展陈模型的遮光背景。' },
  { name:'蓝色泡沫板', art:'foam', size:[150,100,10], have:[200,150,10], price:4, note:'制作手持产品的体块模型，边缘小缺口可接受。' },
  { name:'牛皮卡纸', art:'kraft', category:'纸材', size:[220,140,0.6], have:[260,180,0.6], price:0, note:'折包装结构样，表面无需印刷。' },
  { name:'白色 PVC 发泡板', art:'white', size:[160,80,5], have:[180,110,5], price:5, note:'展台底座需要平整的一面。' }
]
function extraPosts() {
  return samples.flatMap((s,i)=>['need','lot'].map(type=>{
    const need=type==='need', [length,width,thickness]=need?s.size:s.have
    return { ...board, id:(need?'rq':'lt')+i, type, name:s.name, art:s.art, category:s.category||'板材',
      length,width,thickness, count:i%3===0?2:1, unit:s.category==='纸材'?'张':'块',
      owner:people[(i+(need?1:2))%people.length], campus:campuses[i%3===1?1:0],
      ends:dateAfter(1+i%5), price:need?0:s.price, freeOnly:need && i%4===0,
      note:need?s.note:'上次课程留下的'+s.name+'，已量出一处可用区域，可在工坊当面核尺。' }
  }))
}
function seed() {
  const posts = [
    { ...board, id:'r1', type:'need', owner:'小禾', name:'透明亚克力板', art:'acrylic', note:'给台灯模型做底板，需要一块完整区域。轻微划痕可以接受。' },
    { ...board, id:'r2', type:'need', owner:'林澄', name:'桦木层板', art:'wood', length:200, width:80, thickness:2, time:'15:30', note:'做椅背结构小样，木纹方向不限。' },
    { ...board, ...chemical, id:'r3', type:'need', owner:'周扬', name:'石蕊试液', art:'bottle', note:'课程模拟标签示例。' },
    { ...board, id:'r4', type:'need', owner:'周扬', name:'白卡纸', art:'paper', campus:'西校区', length:240, width:160, thickness:0.5, count:2 },
    { ...board, id:'l1', type:'lot', owner:'林澄', name:'透明亚克力板', art:'acrylic', length:160, width:90, partial:true, outerL:200, outerW:150, note:'左上角有缺口，已量出一处完整矩形。' },
    { ...board, id:'l2', type:'lot', owner:'周扬', name:'透明亚克力板', art:'acrylic', length:160, width:110, price:5, note:'保护膜还在。价格为整份总价。' },
    { ...board, ...chemical, id:'l3', type:'lot', owner:'小禾', name:'石蕊试液', art:'bottle', count:30, proof:'模拟教学标签', pack:'已开封', expiry:dateAfter(30), note:'教学界面演示样本。' },
    { ...board, id:'l4', type:'lot', owner:'林澄', name:'桦木层板', art:'wood', campus:'西校区', length:240, width:100, thickness:2, price:3 }
  ]
  return { user:people[0], posts, threads:[], offers:[{ need:'r1', lot:'l1' },{ need:'r1', lot:'l2' }], tab:'余料' }
}
const ACTIVE = 'campus-materials-active-v2'
const BOOK = 'campus-materials-profiles-v2'
export const demoSchool = '浙江科技大学'
export const zustCampuses=[
  {school:demoSchool,campus:'小和山校区',province:'浙江省',city:'杭州市',district:'西湖区'},
  {school:demoSchool,campus:'安吉校区',province:'浙江省',city:'湖州市',district:'安吉县'}
]
export const ranges=['本校区','所在区','全市','全省','全国']
export const shippingRanges=ranges.slice(1)
export const demoProfiles = [
  ...people.map(name=>({name,...zustCampuses[0],demo:true})),
  {name:'陈砚',school:'河畔设计学院（示例）',campus:'滨河校区',province:'浙江省',city:'杭州市',district:'西湖区',demo:true},
  {name:'岑舟',school:'城北工艺学院（示例）',campus:'运河校区',province:'浙江省',city:'杭州市',district:'拱墅区',demo:true},
  {name:'远山',...zustCampuses[1],demo:true},
  {name:'阿竹',school:'海岸学院（示例）',campus:'海滨校区',province:'福建省',city:'厦门市',district:'思明区',demo:true}
]
const emptyData = () => ({posts:[],offers:[],threads:[],tab:'余料',user:''})
export const db = reactive(emptyData())
export const account = reactive({name:'',school:'',campus:'',province:'',city:'',district:'',demo:false})
function stored(key) {
  try { return uni.getStorageSync(key) || null } catch { return null }
}
const areaKey = p => p.demo?'campus-materials-demo-v3':'campus-materials-local-v3'
export const localProfiles = () => stored(BOOK) || []
function loadArea(profile) {
  let data = stored(areaKey(profile))
  if (!data && profile.demo) {
    data = stored(KEY) || seed()
    const current = new Set(data.posts.map(p=>p.id))
    data.posts.push(...extraPosts().filter(p=>!current.has(p.id)))
    const paper=data.posts.find(p=>p.id==='r4')
    if(paper){paper.category='纸材';paper.unit='张'}
    for(const item of data.posts){
      Object.assign(item,item.campus==='西校区'?zustCampuses[1]:zustCampuses[0])
      item.ship=item.category!=='教学试剂' && ['纸材','板材'].includes(item.category) && !!item.price
      if(item.ship){item.reach='全国';item.rates={'所在区':4,'全市':5,'全省':8,'全国':12}}
    }
    for(const [index,who] of demoProfiles.slice(3).entries()){
      for(const type of ['lot','need']){
        data.posts.push({...board,id:'dc'+index+type,type,owner:who.name,school:who.school,campus:who.campus,
          province:who.province,city:who.city,district:who.district,ship:true,reach:'全国',rates:{'所在区':3,'全市':5,'全省':8,'全国':12},category:'纸材',name:'灰纸板',art:'grey',
          length:240,width:160,thickness:2,count:3,unit:'张',price:type==='lot'?4:0,note:'课程装帧用纸板，完整可用区域已量好。'})
      }
    }
  }
  data = data || emptyData()
  return {...data,user:profile.name}
}
export function sameCampus(a,b=account){
  return a.province===b.province && a.school===b.school && a.campus===b.campus && a.city===b.city && a.district===b.district
}
export function distanceBand(origin,dest=account){
  if(sameCampus(origin,dest))return '本校区'
  if(origin.province!==dest.province)return '全国'
  if(origin.city!==dest.city)return '全省'
  return origin.district===dest.district?'所在区':'全市'
}
export function canReach(p,dest=account){
  const band=distanceBand(p,dest)
  return band==='本校区' || (p.ship && p.category!=='教学试剂' && ranges.indexOf(p.reach)>=ranges.indexOf(band))
}
export function inRange(p,range){
  return canReach(p) && ranges.indexOf(range)>=ranges.indexOf(distanceBand(p))
}
export function shippingFee(lot,dest=account){
  if(sameCampus(lot,dest))return 0
  const fee=lot.rates?.[distanceBand(lot,dest)]
  return canReach(lot,dest) && Number.isFinite(fee)?fee:null
}
export function fulfillment(p,dest=account){
  if(sameCampus(p,dest))return '校内自取'
  if(p.type==='need')return '接受快递'
  const fee=shippingFee(p,dest)
  return fee===null?'运费待确认':fee===0?'包邮':'运费 '+measure(fee,'元')
}
export function activate(profile) {
  const next = loadArea(profile)
  if (!profile.demo) {
    const others=localProfiles().filter(p=>p.name!==profile.name)
    uni.setStorageSync(BOOK,[{...profile},...others])
  }
  uni.setStorageSync(ACTIVE,{...profile})
  Object.assign(account,profile)
  Object.assign(db,next)
}
const active=stored(ACTIVE)
if(active?.name && active.school && active.campus){
  Object.assign(account,active)
  Object.assign(db,loadArea(active))
}
export function save() {
  if(account.campus)uni.setStorageSync(areaKey(account),JSON.parse(JSON.stringify(db)))
}
export function switchDemoPerson(name){
  const profile=demoProfiles.find(p=>p.name===name)
  if(!account.demo || !profile)return
  save();activate(profile)
}
export function requireAccount() {
  if(account.campus)return true
  uni.reLaunch({url:'/pages/start/index'})
  return false
}
export const post = id => db.posts.find(p => p.id===id && (p.owner===db.user || inRange(p,'全国') || myThreads().some(t=>t.lot===id || t.need===id)))
export function asset(name,extension='png') {
  // #ifdef H5
  if (window.campusPreviewImages) return window.campusPreviewImages[name]
  return './static/' + name + '.' + extension
  // #endif
  return '/static/' + name + '.' + extension
}
// Stock photos illustrate the named demo material. User uploads take precedence.
const photoNotes = {
  '透明亚克力板':'有色透明亚克力样片，展示透明板的边缘。',
  '桦木层板':'层板样片，具体树种和尺寸以实物为准。',
  '软木板':'软木表面颗粒的近照。',
  '瓦楞纸板':'瓦楞纸板的截面，能看到内部折叠的芯纸。',
  '灰纸板':'灰纸板表面的纤维与斑点。',
  '白卡纸':'空白纸卡，克重以实物为准。',
  '椴木薄板':'木板样本，树种和厚度以实物为准。',
  '描图纸':'手工制图场景，展示纸张的使用方式。',
  '黑色卡纸':'深色纸张的表面，克重以实物为准。',
  '牛皮卡纸':'棕色纸张的表面，克重以实物为准。',
  '白色 PVC 发泡板':'白色和橙色 PVC 发泡板的叠层。'
}
export const photoNote = p => /^(?:[rl]\d+|(?:rq|lt)\d+|dc\d+(?:lot|need))$/.test(p.id) ? photoNotes[p.name] : ''
export const pic = p => p.pic || (photoNote(p) ? asset(p.art+'-photo','jpg') : asset(p.art))
export const priceText = p => p.type === 'need' ? (p.freeOnly ? '只接受赠送' : '可付费') : (p.price > 0 ? '整份 ' + measure(p.price,'元') : '免费赠送')
export function spec(p) {
  if (p.category === '教学试剂') return (p.grade || '按标签核对') + ' · ' + quantity(p)
  return dimensions(p.length,p.width) + ' · 厚 ' + measure(p.thickness,'mm')
}
export function artFor(p) {
  if (p.category === '教学试剂') return 'bottle'
  if (/木|竹/.test(p.name)) return 'wood'
  if (/纸|卡/.test(p.name)) return 'paper'
  return 'acrylic'
}
export function compare(n,l) {
  if (!n || !l) return []
  const row = (label,want,have,status) => ({label,want:String(want),have:String(have || '待补充'),status})
  const rows = [row('材料名称',n.name,l.name,n.name === l.name && n.category===l.category ? '相符' : '不同')]
  if (n.category!==l.category) return rows
  if (n.category!=='教学试剂') {
    const fits = l.length >= n.length && l.width >= n.width
    const flipped = n.rotate && l.length >= n.width && l.width >= n.length
    let result = '放不下'
    if (!l.length || !l.width) result='待量'
    else if (fits || flipped) result='可放下'
    else if (l.length>=n.length && l.width<n.width) result='宽少 '+measure(Math.round((n.width-l.width)*100)/100,'mm')
    rows.push(row('单块可用区',dimensions(n.length,n.width),dimensions(l.length,l.width),result))
    rows.push(row('厚度',measure(n.thickness,'mm'),measure(l.thickness,'mm'),n.thickness===l.thickness?'相符':'不同'))
  } else {
    if(n.grade) rows.push(row('指定规格',n.grade,l.grade,l.grade===n.grade?'相符':l.grade?'不同':'待核对'))
    rows.push(row('标签用途',n.use,l.use,l.proof && l.use===n.use ? '注明相符' : '待核对'))
  }
  const amountStatus = n.unit !== l.unit ? '单位待核对' : l.count >= n.count ? '足够' : '不足'
  rows.push(row(n.category==='教学试剂'?'用量':'数量',quantity(n),quantity(l),amountStatus))
  rows.push(row('价格条件',priceText(n),priceText(l),n.freeOnly && l.price>0 ? '超出条件':'可接受'))
  return rows
}
export const lotState = id => {
  if (db.threads.some(t=>t.lot===id && (t.meet?.state==='完成' || t.shipping?.state==='已收货'))) return '已交接'
  if (db.threads.some(t=>t.lot===id && ['待寄出','已寄出'].includes(t.shipping?.state))) return '寄送中'
  if (db.threads.some(t=>t.lot===id && t.meet?.state==='已约')) return '已约见'
  return '可领取'
}
export function conversation(lot, need, taker) {
  const owner=post(lot).owner
  let t=db.threads.find(t=>t.lot===lot && t.need===need && t.taker===taker)
  if (!t) {
    const item=post(lot), destination=need?post(need):account
    t={ id:uid(),lot,need,taker,owner,messages:[],meet:null,delivery:sameCampus(item,destination)?'pickup':'ship',
      freight:shippingFee(item,destination),materialPrice:item.price||0 }
    db.threads.unshift(t); save()
  }
  return t.id
}
export const other = t => t.owner===db.user?t.taker:t.owner
export const myThreads = () => db.threads.filter(t=>[t.owner,t.taker].includes(db.user))
export const toast = title => uni.showToast({title,icon:'none'})
export const openPage = (page,query='') => uni.navigateTo({url:'/pages/'+page+'/index'+query})
export function home(tab) {
  db.tab=tab; save()
  uni.reLaunch({url:'/pages/board/index'})
}
export function back() {
  if (getCurrentPages().length>1) uni.navigateBack()
  else home('求料')
}
