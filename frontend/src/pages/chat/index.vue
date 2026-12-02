<template><view v-if="account.campus" class="shell"><TopBar :title="t ? other(t) : '材料私信'"/><view v-if="t && allowed" class="body">
 <view class="item" @tap="openPage('detail','?id='+lot.id)"><image class="thumb" :src="pic(lot)" mode="aspectFill"/><view class="grow"><view class="title">{{ lot.name }}</view><view class="spec">{{ lot.category==='教学试剂' ? (lot.grade || '规格按标签核对') : spec(lot) }}</view><view class="amount">可提供 {{ quantity(lot) }} · {{ priceText(lot) }}</view></view><text class="chev">›</text></view>
 <template v-if="t.delivery==='ship'"><view class="between section"><text class="h2">快递寄送</text><text class="chip">{{ t.shipping?.state || '待商量' }}</text></view>
 <view class="box"><view class="label">本次寄送报价</view><view class="spec">材料 {{ measure(t.materialPrice,'元') }} · 运费 {{ t.freight===null?'待确认':measure(t.freight,'元') }}</view>
 <view v-if="t.freight!==null" class="title">合计 {{ measure(Number((t.materialPrice+t.freight).toFixed(2)),'元') }}</view>
 <view v-if="!t.shipping || t.shipping.state==='已取消'" class="formrow"><button v-if="db.user===t.taker" class="primary" @tap="requestShip">申请寄送</button><view v-else class="muted">等待收件同学确认报价。</view></view>
 <view v-else-if="t.shipping.state==='待确认'" class="formrow"><button v-if="db.user===t.owner" class="primary" @tap="confirmShip">确认寄送</button><view v-else class="muted">等待提供者确认这份材料。</view></view>
 <template v-else-if="t.shipping.state==='待寄出' && db.user===t.owner"><view class="formrow"><view class="label">快递公司</view><input class="field" v-model="carrier" maxlength="32" placeholder="填写承运方"/></view>
 <view class="formrow"><view class="label">快递单号</view><input class="field" v-model="tracking" maxlength="48" placeholder="课程演示请使用模拟单号"/></view><button class="primary" @tap="markShipped">登记发货</button></template>
 <view v-if="t.shipping?.tracking" class="spec">{{ t.shipping.carrier }} · {{ t.shipping.tracking }}</view>
 <button v-if="t.shipping?.state==='已寄出' && db.user===t.taker" class="primary" @tap="receive">确认收货</button>
 <button v-if="['待确认','待寄出'].includes(t.shipping?.state)" class="secondary" @tap="cancelShip">取消寄送</button>
 </view></template><template v-else>
 <view class="between section"><text class="h2">见面安排</text><text class="chip">{{ t.meet?.state || '未约见' }}</text></view>
 <view v-if="t.meet" class="box"><view class="title">{{ shortDate(t.meet.date) }} {{ t.meet.time }}</view><view class="spec">{{ t.meet.place }} · {{ priceText(lot) }}</view>
 <view v-if="t.meet.state==='已约'" class="meta">{{ t.meet.confirmed.length?'一方已确认交接，等待另一方':'双方已确认这次约见' }}</view>
 <view class="actions" v-if="t.meet.state==='已约' && !t.meet.confirmed.length"><view class="secondary" @tap="editing=true">改约</view><view class="danger" @tap="cancelMeet">取消约见</view></view>
 <view v-if="t.meet.state==='已约' && !t.meet.confirmed.includes(db.user)" class="primary" @tap="handoff">已当面交接</view></view>
 <view v-if="t.proposal" class="box"><text class="chip blue">{{ t.meet?.state==='已约'?'待确认的新时段':'待确认的约见' }}</text><view class="title">{{ shortDate(t.proposal.date) }} {{ t.proposal.time }}</view><view class="spec">{{ t.proposal.place }} · {{ priceText(lot) }}</view><view class="actions"><view class="secondary" @tap="dropProposal">{{ t.proposal.by===db.user?'撤回提议':'暂不接受' }}</view><view v-if="t.proposal.by!==db.user" class="primary" @tap="accept">确认这个约见</view></view><view v-if="t.proposal.by===db.user" class="meta">等待{{ other(t) }}确认</view></view>
 <view v-if="editing" class="box"><view class="label">提议见面时间</view><view class="fieldgrid"><view><picker mode="date" :start="dateAfter()" :value="date" @change="date=$event.detail.value"><view class="field">{{ shortDate(date) }}</view></picker></view><view><picker mode="time" :value="time" @change="time=$event.detail.value"><view class="field">{{ time }}</view></picker></view></view>
 <view class="formrow"><view class="label">校内集合点</view><input class="field" v-model="place" maxlength="60" placeholder="如校区图书馆正门"/></view><view class="actions"><view class="secondary" @tap="editing=false">收起</view><view class="primary" @tap="propose">发送提议</view></view></view>
 <view v-else-if="!t.proposal && !['已约','完成'].includes(t.meet?.state)" class="cta" @tap="editing=true">提议时间和地点</view>
 </template><view class="h2 section">私信记录</view><view v-if="!t.messages.length" class="muted">可以先核对缺角、标签或集合地点。</view>
 <view v-for="m in t.messages" :key="m.id"><view v-if="m.system" class="system">{{ m.text }}</view><view v-else class="msgrow" :class="{mine:m.by===db.user}"><view class="msgbubble">{{ m.text }}</view></view></view>
 <view v-if="account.demo" class="demo">当前身份为{{ db.user }}。可在“我的”切换为{{ other(t) }}，查看对方的页面。</view>
 <view class="sticky"><view class="line"><input v-model="draft" class="field grow" maxlength="300" placeholder="写一条私信" confirm-type="send" @confirm="send"/><view class="primary" @tap="send">发送</view></view></view>
 </view><view v-else class="empty">此会话仅对双方可见。</view></view></template>
<script setup>
import {ref,computed} from 'vue'
import {onLoad} from '@dcloudio/uni-app'
import TopBar from '../../components/TopBar.vue'
import {db,account,requireAccount,measure,post,pic,spec,quantity,shortDate,priceText,other,dateAfter,openPage,save,toast,uid,lotState} from '../../model'
const id=ref(''),editing=ref(false),draft=ref(''),date=ref(dateAfter(1)),time=ref('16:20'),place=ref('')
const carrier=ref(''),tracking=ref('')
onLoad(q=>{if(requireAccount())id.value=q.id})
const t=computed(()=>db.threads.find(x=>x.id===id.value))
const allowed=computed(()=>t.value && [t.value.owner,t.value.taker].includes(db.user))
const lot=computed(()=>post(t.value?.lot))
function record(text,system=true){t.value.messages.push({id:uid(),by:db.user,text,system});save()}
function send(){if(!draft.value.trim())return;record(draft.value.trim(),false);draft.value=''}
function requestShip(){
 if(t.value.taker!==db.user || t.value.freight===null || lotState(t.value.lot)!=='可领取')return toast('请重新核对余料与报价')
 t.value.shipping={state:'待确认'};record(db.user+'申请按当前报价寄送。')
}
function confirmShip(){
 if(t.value.owner!==db.user || t.value.shipping?.state!=='待确认')return
 if(lotState(t.value.lot)!=='可领取')return toast('这份材料已经被占用')
 t.value.shipping.state='待寄出';record(db.user+'确认寄送。')
}
function cancelShip(){
 if(!['待确认','待寄出'].includes(t.value.shipping?.state))return
 t.value.shipping.state='已取消';record(db.user+'取消了本次寄送。')
}
function markShipped(){
 if(t.value.owner!==db.user || t.value.shipping?.state!=='待寄出')return
 if(!carrier.value.trim() || !tracking.value.trim())return toast('请填写快递公司和单号')
 Object.assign(t.value.shipping,{carrier:carrier.value.trim(),tracking:tracking.value.trim(),state:'已寄出'});record(db.user+'登记了快递单号。')
}
function receive(){
 if(t.value.taker!==db.user || t.value.shipping?.state!=='已寄出')return
 t.value.shipping.state='已收货';record(db.user+'已确认收货。')
}
function propose(){
 if(!place.value.trim())return toast('请填写集合点')
 if(new Date(date.value+'T'+time.value+':00').getTime()<=Date.now())return toast('约见须在将来')
 if(lotState(t.value.lot)!=='可领取' && t.value.meet?.state!=='已约')return toast('这份余料已约出')
 t.value.proposal={by:db.user,date:date.value,time:time.value,place:place.value.trim()};editing.value=false
 record(db.user+'提议于'+shortDate(date.value)+' '+time.value+' 在'+place.value.trim()+'见面。')
}
function accept(){
 const item=t.value,proposal=item.proposal
 if(!proposal || proposal.by===db.user)return
 if(new Date(proposal.date+'T'+proposal.time+':00').getTime()<=Date.now())return toast('提议时间已过，请重新约见')
 if(lotState(item.lot)!=='可领取' && item.meet?.state!=='已约')return toast('这份余料已被其他约见占用')
 item.meet={...proposal,state:'已约',confirmed:[]};item.proposal=null;editing.value=false;record(db.user+'确认了约见。')
}
function dropProposal(){t.value.proposal=null;record(db.user+'结束了这次提议。')}
function cancelMeet(){
 if(t.value.meet.confirmed.length)return
 t.value.meet.state='已取消';t.value.proposal=null;editing.value=false;record(db.user+'取消了约见，这份余料可以重新领取。')
}
function handoff(){
 const m=t.value.meet
 if(m.state!=='已约'||m.confirmed.includes(db.user))return
 m.confirmed.push(db.user);t.value.proposal=null;editing.value=false
 if(m.confirmed.length===2)m.state='完成'
 record(db.user+'已确认当面交接。')
}
</script>
<style scoped>.system {text-align:center;margin:11px auto;color:#596d60;font-size:12px;line-height:1.6}.box .title{margin:7px 0}.sticky .field{width:0;min-width:0}</style>
