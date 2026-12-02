<template>
<view v-if="account.campus" class="shell board-shell"><TopBar root>
  <button class="header-control location" :aria-label="'选择搜索范围，当前'+range" @tap="chooseCampus">
    <text>{{ range==='本校区'?account.campus:range }}</text><view class="down-icon" aria-hidden="true" />
  </button>
</TopBar>
<view class="body">
  <template v-if="isFeed">
    <view class="scope-summary">{{ account.school }} · {{ account.campus }}<text v-if="range!=='本校区'">　当前搜索：{{ range }}</text></view>
    <view class="catalog-intro">
      <view class="between intentbar"><view class="grow"><view class="h2">{{ db.tab==='余料'?'找一份合适的余料':'看看谁需要材料' }}</view><view class="small">{{ db.tab==='余料'?'按尺寸、数量和整份价格挑选。':'按规格和领取期限，找到你能帮上的同学。' }}</view></view><button class="intent-action" @tap="publishForFeed">{{ db.tab==='余料'?'发布求料':'上架余料' }}</button></view>
      <view class="swatches">
        <button v-for="sample in swatches" :key="sample.name" class="swatch" :aria-label="'筛选'+sample.name" @tap="selectSample(sample.name)">
          <image mode="aspectFill" :src="asset(sample.art+'-photo','jpg')"/><text>{{ sample.name }}</text>
        </button>
      </view>
    </view>
    <view class="search"><view class="lens"/><input v-model="query" placeholder="搜材料、规格或用途" confirm-type="search"/></view>
    <view class="range-pills"><text class="range-label">搜索范围</text><button v-for="r in ranges" :key="r" :class="{active:range===r}" @tap="range=r">{{ r }}</button></view>
    <view v-if="featured" class="hero" role="button" tabindex="0" @keydown.enter.prevent="detail(featured.id)" @tap="detail(featured.id)">
      <image class="heroart" mode="aspectFill" :src="pic(featured)"/><view class="heroshade"/>
      <view class="herocopy"><text class="taglight">同学在找</text><view class="herotitle">{{ featured.name }}</view><view class="herospec">{{ dimensions(featured.length,featured.width) }}</view><view class="herospec">厚 {{ measure(featured.thickness,'mm') }} · {{ quantity(featured) }}</view><view class="herobtn">查看所需规格</view></view>
    </view>
    <view v-if="featured" class="case-link" role="button" tabindex="0" @keydown.enter.prevent="openPage('detail','?case=custom-polymer')" @tap="openPage('detail','?case=custom-polymer')"><view class="grow"><view class="small">学生访谈</view><view class="case-name">一位医学生的 mPEG-PLA 定制经历</view></view><text class="case-read">阅读</text></view>
    <view class="between section"><view class="h2">{{ db.tab==='求料'?'同校求料':'同校余料' }}</view><text class="count">{{ feed.length }} 条</text></view>
    <view class="pills"><view v-for="f in filters" :key="f" class="pill" :class="{on:filter===f}" @tap="filter=f">{{ f }}</view></view>
    <view class="waterfall">
      <view v-for="(column,i) in columns" :key="i" class="watercol">
        <view v-for="p in column" :key="p.id" class="tile" @tap="detail(p.id)" role="button" tabindex="0" @keydown.enter.prevent="detail(p.id)" @keydown.space.prevent="detail(p.id)" :aria-label="p.name+'，'+spec(p)">
          <view class="tilemedia" :style="{height:mediaHeight(p)+'px'}">
            <image class="tileimg" mode="aspectFill" :src="pic(p)"/>
            <text class="tilebadge">{{ p.category }}</text>
          </view>
          <view class="tilecopy"><view class="tilename">{{ p.name }}</view>
            <view class="tilespec">{{ p.category==='教学试剂' ? (p.use||'用途待核对') : dimensions(p.length,p.width) }}</view>
            <view class="tilenum">{{ p.category==='教学试剂'?((p.type==='need'?'需要 ':'可提供 ')+quantity(p)):('厚 '+measure(p.thickness,'mm')+' · '+quantity(p)) }}</view>
            <view class="tilecondition">{{ p.type==='lot' ? priceText(p) : shortDate(p.ends)+' 前需要' }}</view>
            <view class="tile-delivery">{{ fulfillment(p) }}</view><view class="tilefoot"><text>{{ p.owner }} · {{ sameCampus(p)?p.campus:p.city+' · '+p.campus }}</text><text v-if="p.type==='lot' && lotState(p.id)!=='可领取'">{{ lotState(p.id) }}</text></view>
          </view>
        </view>
      </view>
    </view>
    <view v-if="feed.length" class="feedend">已看完这 {{ feed.length }} 条{{ db.tab==='求料'?'求料':'余料' }}</view>
    <view v-if="!feed.length" class="empty"><view>{{ db.tab==='余料'?'没有找到符合条件的余料':'暂时没有匹配的求料' }}</view><view v-if="range!=='全国'" class="herobtn" @tap="range=ranges[ranges.indexOf(range)+1]">扩大到{{ ranges[ranges.indexOf(range)+1] }}</view><view class="actions"><view class="secondary" @tap="clearFilters">清除筛选</view><view class="primary" @tap="publishForFeed">{{ db.tab==='余料'?'发布我的需求':'直接上架余料' }}</view></view></view>
  </template>
  <template v-else-if="db.tab==='消息'">
    <view class="h1">消息</view><view class="muted">材料回应与约见</view>
    <view v-for="t in myThreads()" :key="t.id" class="item" @tap="chat(t.id)"><image class="thumb" mode="aspectFill" :src="pic(post(t.lot))"/><view class="grow"><view class="title">{{ other(t) }}</view><view class="spec">{{ post(t.lot).name }} · {{ priceText(post(t.lot)) }}</view><view class="meta">{{ t.shipping?.state || t.meet?.state || t.messages[t.messages.length-1]?.text || '已建立材料会话' }}</view></view><text class="chev">›</text></view>
    <view v-for="o in inbound" :key="o.lot+o.need" class="item" @tap="detail(o.need)"><image class="thumb" :src="pic(post(o.lot))" mode="aspectFill"/><view class="grow"><view class="title">{{ post(o.lot).owner }}回应了你的求料</view><view class="spec">{{ post(o.lot).name }} · {{ priceText(post(o.lot)) }}</view></view><text class="chev">›</text></view>
    <view v-if="!myThreads().length && !inbound.length" class="empty">还没有会话。打开一份余料，点「私信提供者」即可联系。</view>
  </template>
  <template v-else>
    <view class="h1">我的材料夹</view><view class="box"><view class="between"><view><view class="title">{{ db.user }}</view><view class="muted">{{ account.school }} · {{ account.campus }}</view></view><view v-if="account.demo" class="secondary" @tap="chooseUser">切换同学</view><button v-else class="secondary" @tap="openPage('start','?manage=1')">账号管理</button></view></view>
    <view class="case-link" @tap="openPage('detail','?case=custom-polymer')"><view class="grow"><view class="small">学生访谈</view><view class="case-name">mPEG-PLA 定制材料</view></view><text class="case-read">阅读</text></view>
    <button v-if="account.demo" class="secondary" @tap="openPage('start','?manage=1')">创建或切换本机账号</button><view class="h2 section">我的交接</view>
    <view v-for="t in meets" :key="t.id" class="box" @tap="chat(t.id)"><view class="between"><text class="title">{{ post(t.lot).name }}</text><text class="chip blue">{{ t.shipping?.state || t.meet?.state }}</text></view><view class="spec">{{ t.shipping ? '快递寄送 · '+priceText(post(t.lot)) : shortDate(t.meet.date)+' '+t.meet.time+' · '+t.meet.place }}</view></view><view v-if="!meets.length" class="muted">约见确定后，会在这里找到。</view>
    <view class="h2 section">我发布的</view><MaterialCard v-for="p in mine" :key="p.id" :item="p" @select="detail(p.id)"/>
  </template>
</view>
<view class="nav"><view v-for="(n,i) in nav" :key="n" class="navitem" role="button" tabindex="0" :aria-current="db.tab===n?'page':undefined" :class="{sel:db.tab===n}" @keydown.enter.prevent="selectTab(n)" @keydown.space.prevent="selectTab(n)" @tap="selectTab(n)"><view v-if="n==='发布'" class="plus">+</view><image v-else class="ico" :src="asset(icons[i]+(db.tab===n?'-on':''))"/><text>{{ n==='余料'?'找材料':n==='求料'?'出余料':n }}</text></view><button class="rail-case" @tap="openPage('detail','?case=custom-polymer')">学生访谈手记</button></view>
</view></template>
<script setup>
import {ref,computed} from 'vue'
import {onLoad} from '@dcloudio/uni-app'
import TopBar from '../../components/TopBar.vue'
import MaterialCard from '../../components/MaterialCard.vue'
import {db,account,ranges,inRange,sameCampus,photoNote,fulfillment,requireAccount,demoProfiles,switchDemoPerson,asset,kinds,post,spec,pic,dimensions,measure,quantity,priceText,myThreads,other,save,openPage,shortDate,lotState} from '../../model'
const nav=['余料','求料','发布','消息','我的'],icons=['lots','needs','','msg','mine']
const swatches=[{name:'软木板',art:'cork'},{name:'透明亚克力板',art:'acrylic'}]
function selectSample(name){filter.value='全部';query.value=name}
onLoad(()=>requireAccount())
const range=ref('本校区'),filter=ref('全部'),query=ref('')
const isFeed=computed(()=>['求料','余料'].includes(db.tab))
const filters=computed(()=>['全部',...kinds,...(db.tab==='余料'?['只看免费']:[])])
const feed=computed(()=>db.posts.filter(p=>p.type===(db.tab==='求料'?'need':'lot') && inRange(p,range.value) && (filter.value==='全部'||p.category===filter.value||(filter.value==='只看免费' && !p.price)) && [p.name,spec(p),p.use,p.note].join(' ').replace(/\s+/g,'').toLowerCase().includes(query.value.replace(/\s+/g,'').toLowerCase())))
const featured=computed(()=>db.tab==='求料' && !query.value && filter.value==='全部' && feed.value.find(p=>p.category==='板材' && p.owner!==db.user))
const visible=computed(()=>{
 const items=feed.value.filter(p=>p.id!==featured.value?.id)
 if(db.tab!=='余料' || query.value.trim())return items
 const first=[], alternatives=[], seen=new Set()
 for(const item of items){
   if(seen.has(item.name))alternatives.push(item)
   else{first.push(item);seen.add(item.name)}
 }
 const hasPhoto=p=>!!(p.pic || photoNote(p))
 return first.filter(hasPhoto).concat(first.filter(p=>!hasPhoto(p)),alternatives)
})
function mediaHeight(p) {
  if(['bottle','foam','flute'].includes(p.art))return 149
  if(['wood','black','kraft','linden'].includes(p.art))return 109
  return 129
}
const columns=computed(()=>{
 const result=[[],[]], heights=[0,0]
 for(const p of visible.value) {
   const col=heights[0]<=heights[1]?0:1
   result[col].push(p)
   heights[col]+=mediaHeight(p)+123+(p.use?14:0)
 }
 return result
})
const mine=computed(()=>db.posts.filter(p=>p.owner===db.user))
const meets=computed(()=>myThreads().filter(t=>t.meet || t.shipping))
const inbound=computed(()=>db.offers.filter(o=>post(o.need)?.owner===db.user && post(o.lot)))
function publishForFeed(){openPage('publish',db.tab==='求料'?'?type=lot':'?type=need')}
function selectTab(n){
 if(n==='发布'){if(isFeed.value)publishForFeed();else openPage('publish');return}
 db.tab=n;query.value='';filter.value='全部';save();uni.pageScrollTo({scrollTop:0,duration:0})
}
function chooseCampus(){uni.showActionSheet({itemList:ranges,success:r=>range.value=ranges[r.tapIndex]})}
function chooseUser(){const choices=demoProfiles.filter(p=>p.name!==db.user);uni.showActionSheet({itemList:choices.slice(0,6).map(p=>p.name),success:r=>{switchDemoPerson(choices[r.tapIndex].name);range.value='本校区'}})}
function clearFilters(){query.value='';filter.value='全部'}
const detail=id=>openPage('detail','?id='+id)
const chat=id=>openPage('chat','?id='+id)
</script>
<style scoped>
.heroart{right:0;width:46%;height:100%}.heroshade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#2449a8 47%,transparent 75%)}.intentbar{align-items:center;margin:10px 0 15px}.intentbar .h2{font-size:20px;line-height:1.4}.intent-action{margin:0;flex:none;background:#2449a8;color:white;padding:8px 12px;border-radius:10px;line-height:20px;font-size:14px;font-weight:650}.intent-action::after{border:0}.case-link{display:flex;align-items:center;gap:10px;margin-top:10px;padding:9px 12px;background:#eef3ea;border-radius:10px}.case-name{font-weight:650;font-size:14px}.case-read{color:#2449a8;font-size:12px;flex:none}.waterfall{display:flex;align-items:flex-start;gap:10px}.watercol{flex:1;min-width:0}.tile{border:1px solid #d9e1d7;border-radius:13px;background:white;overflow:hidden;margin-bottom:10px}.tile:active{opacity:.82}.tilemedia{position:relative;overflow:hidden;background:#e8ede4}.tileimg{display:block;width:100%;height:100%}.tilebadge{position:absolute;left:8px;top:8px;background:#fafbf4;color:#35483c;border-radius:5px;padding:2px 6px;font-size:12px;line-height:18px}.tilecopy{padding:11px 10px 9px}.tilename{font-size:17px;font-weight:750;line-height:1.42;color:#192a25}.tilespec,.tilenum{font-size:13px;line-height:1.6;color:#475c4d}.tilespec{margin-top:3px}.tilecondition{color:#2449a8;font-weight:700;font-size:12px;margin-top:8px}.tilefoot{margin-top:7px;font-size:12px;color:#526458;line-height:1.5;display:flex;justify-content:space-between}.feedend{text-align:center;color:#68766b;font-size:12px;padding:12px 0}
.scope-summary{font-size:12px;line-height:1.5;color:#506453;margin:0 0 8px;overflow-wrap:break-word}.range-pills{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:4px 0 14px}.range-label{font-size:12px;color:#506453;margin-right:4px}.range-pills button{padding:5px 7px;font-size:12px;line-height:18px;margin:0;border-radius:5px;color:#475c4d;background:transparent}.range-pills button::after{border:0}.range-pills button.active{background:#e2ebd8;color:#284733;font-weight:bold}.tile-delivery{font-size:12px;color:#4c6253;margin-top:3px}.swatches,.rail-case {display:none}
/* #ifdef H5 */
@media (min-width:800px) {
  .catalog-intro {position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(156px,34%);align-items:center;min-height:176px;overflow:hidden;background:#e5e9d8;border-radius:4px 20px 4px 4px;border-top:3px solid #354c3d;margin-bottom:20px}
  .intentbar {display:block;margin:0;padding:20px clamp(18px,2.6vw,36px)}
  .intentbar .h2 {font-family:"Songti SC","STSong","SimSun",serif;font-size:clamp(26px,3.15vw,43px);line-height:1.22;color:#1e352a}
  .intentbar .small {font-size:14px;color:#415748;margin:7px 0 13px}
  .intent-action {display:inline-flex;min-height:36px;align-items:center;margin:0;background:#294636;border-radius:5px}
  .swatches {position:relative;display:block;height:100%;min-height:176px;background:repeating-linear-gradient(90deg,transparent 0 22px,#47573e14 22px 23px)}
  .swatch {position:absolute;bottom:17%;left:3%;display:block;width:47%;padding:4px 4px 0;line-height:1.3;background:#fffdf4;border-radius:2px;box-shadow:0 4px 9px #29362524;transform:rotate(-9deg);cursor:pointer}
  .swatch:nth-child(2){left:43%;bottom:11%;transform:rotate(7deg)}
  .swatch image {display:block;width:100%;height:clamp(60px,6.9vw,94px)}
  .swatch text {display:block;padding:4px 1px 5px;font-size:12px;color:#293a30}
  .swatch:focus-visible,.swatch:hover {z-index:1;outline:2px solid #385444}
  .rail-case {display:block;font:inherit;font-size:13px;background:transparent;text-align:left;margin:12px 0 0;padding:13px 12px;color:#465e4d;border-top:1px solid #d6dcd1;border-radius:0;cursor:pointer}
  .rail-case::after,.swatch::after {border:0}
  .waterfall {gap:18px}.tile {border-radius:8px;margin-bottom:18px}
  .tilemedia {height:auto!important;aspect-ratio:1.95}
  .watercol:nth-child(2) .tile:nth-child(odd) .tilemedia,.watercol:first-child .tile:nth-child(even) .tilemedia {aspect-ratio:1.6}
  .tilecopy {padding:15px 17px}.tilename {font-size:21px}.tilefoot {border-top:1px solid #e6e9df;padding-top:7px}
  .tile:hover {border-color:#8ba18d}.tilecondition {font-size:14px}
}
/* #endif */
</style>
