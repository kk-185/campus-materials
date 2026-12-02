<template><view v-if="account.campus" class="shell detail-shell"><TopBar :title="isCase?'访谈手记':p?.type==='need'?'求料详情':'余料详情'"/>
<view v-if="isCase" class="body casebody">
 <text class="chip blue">学生访谈 · 已购案例</text>
 <view class="h1"><text lang="en">mPEG-PLA</text> 定制材料</view>
 <view class="lead">一位医学生需要少量材料，和导师商量后，购买了一批定制的 mPEG-PLA。</view>
 <view class="box"><view class="rowname">本次购买</view><view class="casefigure">{{ measure(10,'g') }}<text>共 {{ measure(1000,'元') }}</text></view>
 <view class="spec">受访者提到，定制一次多做一些也合理。实际需要量、用后余量和能否转让仍待了解。</view></view>
 <view class="muted">资料来自一次学生访谈，金额为受访者回忆的成交总额。</view>
 </view><view v-else-if="p" class="body">
 <view class="material-spread"><view class="material-figure"><image class="cover" :src="pic(p)" mode="aspectFill"/><view class="photo-note">{{ p.pic?'发布者上传的照片':photoNote(p)?'同类实拍参考 · '+photoNote(p):'材料示意图，交接时请核对实物。' }}</view></view><view class="material-info"><view class="between section"><text class="chip blue">{{ p.type==='need'?'同学在找':lotState(p.id) }}</text><text class="muted">{{ p.owner }} · {{ p.school }} · {{ p.campus }}</text></view>
 <view class="h1">{{ p.name }}</view><view class="lead">{{ p.category==='教学试剂' ? (p.grade || '规格按标签核对') : spec(p) }}</view><view class="pills"><text class="chip">{{ priceText(p) }}</text><text class="chip">{{ p.type==='need'?'需要':'可提供' }} {{ quantity(p) }}</text><text v-if="p.type==='need'" class="chip">{{ shortDate(p.ends) }} {{ p.time }} 前领取</text></view>
 <view class="pair">{{ fulfillment(p) }}<text v-if="!sameCampus(p) && p.type==='lot' && shippingFee(p)!==null"> · 含运费共 {{ measure(Number((p.price+shippingFee(p)).toFixed(2)),'元') }}</text><text v-if="p.ship && sameCampus(p)"> · {{ p.type==='need'?'可接收':'可寄送' }}至{{ p.reach }}</text></view>
 <view v-if="p.note" class="box lead">{{ p.note }}</view>
 <view v-if="p.category==='教学试剂'" class="box"><view class="title">教学用途与标签</view><view class="pair">{{ p.type==='need'?'课程用途':'标签用途' }}：{{ p.use || '待核对' }}</view><template v-if="p.type==='lot'"><view class="pair">用途出处：{{ p.proof || '待核对' }}</view><view class="pair">包装状态：{{ p.pack || '待核对' }}</view><view class="pair">有效期：{{ shortDate(p.expiry) || '待核对' }}</view></template></view>
 <view v-else-if="p.type==='lot' && p.partial" class="box"><view class="title">缺角板材</view><view class="pair">{{ p.outerL && p.outerW ? '外框尺寸为 '+dimensions(p.outerL,p.outerW)+'。' : '外框尺寸待量。' }}上方尺寸为实测完整区域，其余位置到场核对。</view></view>
 </view></view>
 <template v-if="p.type==='need'">
 <view class="between section" id="offers"><text class="h2">收到的材料回应</text><text class="count">{{ offers.length }} 份</text></view>
 <view v-for="l in offers" :key="l.id" class="box"><view class="between"><view class="title">{{ l.owner }}的余料</view><text class="amount">{{ priceText(l) }}</text></view><view class="small">{{ l.campus }} · {{ lotState(l.id) }} · {{ fulfillment(l,p) }}</view>
 <view class="comparehead"><text>我需要</text><text>对方提供</text><text>核对结果</text></view>
 <view v-for="r in compare(p,l)" :key="r.label" class="compare"><view class="rowname">{{ r.label }}</view><view class="comparevals"><text>{{ r.want }}</text><text>{{ r.have }}</text><text :class="good(r.status)?'ok':'caution'">{{ r.status }}</text></view></view>
 <view v-if="l.partial" class="meta">以上仅核对已量区域，其余位置待量。</view>
 <view class="actions"><view class="secondary" @tap="lotDetail(l.id)">看实物</view><view v-if="db.user===p.owner || db.user===l.owner" class="primary" @tap="talk(l.id,p.id,p.owner)">{{ sameCampus(l,p)?'私信约见':'私信确认寄送' }}</view></view>
 </view><view v-if="!offers.length" class="empty">还在等第一份余料回应。</view>
 </template>

 </view><view v-else class="empty">这条记录在本机不存在。</view>
 <view class="sticky" v-if="p && p.owner!==db.user"><view v-if="p.type==='need'" class="primary" @tap="reply">我有这份材料</view><view v-else class="primary" @tap="talk(p.id,'',db.user)">私信提供者</view></view>
 </view></template>
<script setup>
import {ref,computed} from 'vue'
import {onLoad,onShareAppMessage} from '@dcloudio/uni-app'
import TopBar from '../../components/TopBar.vue'
import {db,account,requireAccount,sameCampus,fulfillment,canReach,shippingFee,post,pic,photoNote,spec,priceText,quantity,measure,dimensions,shortDate,lotState,compare,conversation,openPage,save,toast} from '../../model'
const id=ref(''),isCase=ref(false)
onLoad(q=>{if(!requireAccount())return;id.value=q.id;isCase.value=q.case==='custom-polymer'})
const p=computed(()=>post(id.value))
const offers=computed(()=>db.offers.filter(o=>o.need===id.value).map(o=>post(o.lot)).filter(Boolean))
const good=s=>['相符','可放下','足够','可接受','注明相符'].includes(s)
const lotDetail=id=>openPage('detail','?id='+id)
function talk(lot,need,taker){openPage('chat','?id='+conversation(lot,need,taker))}
function reply(){
 const available=db.posts.filter(l=>l.type==='lot' && l.owner===db.user && l.category===p.value.category && canReach(l,p.value) && lotState(l.id)==='可领取' && !offers.value.some(x=>x.id===l.id))
 if(!available.length){openPage('publish','?need='+id.value);return}
 const choices=['登记一份新余料',...available.map(l=>l.name+' · '+spec(l))]
 uni.showActionSheet({itemList:choices.slice(0,6),success:r=>{
   if(r.tapIndex===0){openPage('publish','?need='+id.value);return}
   db.offers.unshift({need:id.value,lot:available[r.tapIndex-1].id});save();toast('已发送材料回应')
 }})
}
onShareAppMessage(()=>isCase.value?{title:'访谈手记 · mPEG-PLA 定制材料',path:'/pages/detail/index?case=custom-polymer'}:({title:p.value?p.value.name+' · '+spec(p.value):'同学有料',path:'/pages/detail/index?id='+id.value}))
</script>
<style scoped>
.photo-note{font-size:12px;line-height:1.5;color:#536358;margin:5px 0 0}.casebody {padding-top:12px}.casebody .lead{margin:12px 0 18px}.casefigure{display:flex;align-items:baseline;flex-wrap:wrap;gap:10px;font-size:26px;font-weight:700;margin:5px 0 8px;color:#213e33}.casefigure text{font-size:16px;font-weight:600}
.comparehead,.comparevals {display:flex;gap:6px}.comparehead {margin-top:15px;background:#eef2eb;padding:7px 5px;font-size:12px;color:#4c6052}.compare {border-bottom:1px solid #e9ece6;padding:8px 3px}.comparevals {margin-top:3px;font-size:12px;line-height:1.65}.comparehead text,.comparevals text {flex:1;min-width:0;overflow-wrap:break-word}.ok{color:#1b6a48;font-weight:bold}.caution{color:#93551b;font-weight:bold}
</style>
