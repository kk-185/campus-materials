<template><view v-if="account.campus" class="shell"><TopBar :title="needId?'回应求料':'发布到同校'"/><view class="body">
 <view v-if="target" class="box"><text class="chip">对方需要</text><view class="title">{{ target.name }}</view><view class="spec">{{ target.category==='教学试剂' ? (target.grade || '规格按标签核对') : spec(target) }} · 需要 {{ quantity(target) }}</view></view>
 <view v-if="!needId" class="pills"><view v-for="t in types" :key="t.key" class="pill" :class="{on:form.type===t.key}" @tap="form.type=t.key">{{ t.name }}</view></view>
 <view class="h1">{{ form.type==='need'?'我需要材料':'我有余料' }}</view>
 <view class="pills"><view v-for="k in kinds" :key="k" class="pill" :class="{on:form.category===k}" @tap="!needId && (form.category=k)">{{ k }}</view></view>
 <view class="formrow"><view class="label">{{ board?'材质或材料名称':'试剂标签全名' }}</view><input class="field" v-model="form.name" :placeholder="board?'如透明亚克力板':'按原标签填写'" maxlength="48"/></view>
 <template v-if="board"><view class="label">{{ need?'单块至少需要':'单块实测可用区' }}（mm）</view><view class="fieldgrid"><view v-for="f in dims" :key="f.key"><view class="dimlabel">{{ f.label }}</view><input v-model="form[f.key]" class="field" type="digit" :aria-label="f.label+'（毫米）'"/></view></view>
 <view class="formrow line" v-if="need"><switch :checked="form.rotate" @change="form.rotate=$event.detail.value" color="#2449a8"/><text class="spec">允许旋转 90° 试放</text></view>
 <view v-else class="formrow"><view class="line"><switch :checked="form.partial" @change="form.partial=$event.detail.value" color="#2449a8"/><text class="spec">有缺角或孔洞</text></view>
 <view v-if="form.partial" class="formrow"><view class="label">外框长宽（mm），可用区待量可留空</view><view class="fieldgrid"><view><input class="field" type="digit" v-model="form.outerL" placeholder="外框长"/></view><view><input class="field" type="digit" v-model="form.outerW" placeholder="外框宽"/></view></view></view></view></template>
 <template v-else><view class="formrow"><view class="label">{{ need?'课程用途':'标签注明用途' }}</view><input class="field" v-model="form.use" :placeholder="need?'如课堂酸碱性定性观察':'未注明可留空'"/></view>
 <view class="formrow"><view class="label">规格或浓度（含单位，选填）</view><input class="field" v-model="form.grade" placeholder="按课程要求或标签抄录"/></view>
 <template v-if="!need"><view class="formrow"><view class="label">用途出处</view><input class="field" v-model="form.proof" placeholder="标签、说明书或课程清单"/></view><view class="fieldgrid"><view><view class="label">包装状态</view><input class="field" v-model="form.pack" placeholder="如已开封"/></view><view><view class="label">标签有效期</view><input class="field" v-model="form.expiry" placeholder="按标签填写"/></view></view></template></template>
 <view v-if="!board" class="formrow"><view class="label">计量单位</view><view class="pills"><view v-for="u in reagentUnits" :key="u.value" class="pill" :class="{on:form.unit===u.value}" @tap="form.unit=u.value">{{ u.label }}</view></view></view>
 <view class="fieldgrid formrow"><view><view class="label">{{ need?'所需数量':'可提供数量' }}（{{ form.category==='纸材'?'张':board?'块':form.unit }}）</view><input class="field" type="digit" v-model="form.count"/></view><view><view class="label">校区</view><view class="field campus-field">{{ account.campus }}</view></view></view>
 <view v-if="need" class="formrow"><view class="label">最晚领取时间</view><view class="fieldgrid"><view><picker mode="date" :start="dateAfter()" :value="form.ends" @change="form.ends=$event.detail.value"><view class="field">{{ shortDate(form.ends) }}</view></picker></view><view><picker mode="time" :value="form.time" @change="form.time=$event.detail.value"><view class="field">{{ form.time }}</view></picker></view></view></view>
 <view v-if="board" class="box">
   <view class="line"><switch :checked="form.ship" @change="form.ship=$event.detail.value" color="#2449a8"/><text class="label">{{ need?'接受外校区快递':'可向外校区寄送' }}</text></view>
   <template v-if="form.ship"><view class="label formrow">{{ need?'最远接受范围':'最远寄送范围' }}</view>
    <view class="pills"><view v-for="r in shippingRanges" :key="r" class="pill" :class="{on:form.reach===r}" @tap="form.reach=r">{{ r }}</view></view>
    <template v-if="!need"><view class="small">按收件地填整份运费，包邮填 0。同校区当面领取。</view>
    <view v-for="r in rateBands" :key="r" class="formrow"><view class="label">{{ r }}运费（元）</view><input class="field" v-model="form.rates[r]" type="digit" :aria-label="r+'运费'" placeholder="填写报价"/></view></template>
   </template>
 </view>
 <view class="label">{{ need?'能接受的条件':'提供条件' }}</view><view class="pills"><view v-for="(l,i) in payOptions" :key="l" class="pill" :class="{on:pay===i}" @tap="pay=i">{{ l }}</view></view>
 <view v-if="!need && pay===1" class="formrow"><view class="label">整份总价（元）</view><input class="field" v-model="form.price" type="digit" placeholder="如 5.00"/></view>
 <view class="formrow"><view class="label">补充说明</view><textarea class="field fieldarea" v-model="form.note" maxlength="240" placeholder="成色、缺口或取料偏好"/></view>
 <view class="formrow"><view class="label">{{ board?'实物或零件照片':'标签照片' }}</view><image v-if="form.pic" class="cover" :src="form.pic" mode="aspectFit"/><view class="secondary" @tap="choosePic">{{ form.pic?'更换照片':'添加照片（选填）' }}</view></view>
 <view class="demo">发布为本机演示数据，仅在当前设备保存。</view><view class="primary" @tap="submit">{{ needId?'发送材料回应':'确认发布' }}</view>
 </view></view></template>
<script setup>
import {ref,reactive,computed} from 'vue'
import {onLoad} from '@dcloudio/uni-app'
import TopBar from '../../components/TopBar.vue'
import {db,post,kinds,account,requireAccount,shippingRanges,canReach,distanceBand,spec,quantity,shortDate,artFor,uid,save,dateAfter,toast} from '../../model'
const needId=ref(''),pay=ref(0)
const reagentUnits=[{value:'mL',label:'毫升（mL）'},{value:'g',label:'克（g）'}]
const types=[{key:'need',name:'发布求料'},{key:'lot',name:'发布余料'}],dims=[{key:'length',label:'长'},{key:'width',label:'宽'},{key:'thickness',label:'厚'}]
const form=reactive({type:'need',category:'板材',name:'',length:'',width:'',thickness:'',count:'1',unit:'mL',rotate:true,partial:false,outerL:'',outerW:'',campus:account.campus,ship:false,reach:'所在区',rates:{},ends:dateAfter(1),time:'17:00',use:'',grade:'',proof:'',pack:'',expiry:'',note:'',price:'',pic:''})
const rateBands=computed(()=>shippingRanges.slice(0,shippingRanges.indexOf(form.reach)+1))
const target=computed(()=>post(needId.value)),board=computed(()=>form.category!=='教学试剂'),need=computed(()=>form.type==='need')
const payOptions=computed(()=>need.value?['可付费','只接受赠送']:['免费赠送','定价转让'])
onLoad(q=>{if(!requireAccount())return;needId.value=q.need || '';form.type=q.type==='lot'?'lot':'need';if(target.value){form.type='lot';form.category=target.value.category;if(distanceBand(target.value)!=='本校区'){form.ship=true;form.reach=distanceBand(target.value)};form.name=target.value.name;if(target.value.category==='教学试剂')form.unit=target.value.unit || 'mL'}})
async function choosePic(){
 try {
  const result=await uni.chooseImage({count:1,sizeType:['compressed']})
  const path=result.tempFilePaths[0]
  // #ifdef H5
  const image=new Image();image.src=path;await image.decode()
  const canvas=document.createElement('canvas'),scale=Math.min(1,640/Math.max(image.width,image.height));canvas.width=image.width*scale;canvas.height=image.height*scale;canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);form.pic=canvas.toDataURL('image/jpeg',0.72)
  // #endif
  // #ifdef MP-WEIXIN
  const saved=await uni.saveFile({tempFilePath:path});form.pic=saved.savedFilePath
  // #endif
 } catch {toast('未添加照片')}
}
function submit(){
 const p={...form,school:account.school,campus:account.campus,city:account.city,province:account.province,district:account.district,ship:board.value && form.ship,rates:{},owner:db.user,id:uid(),name:form.name.trim(),art:artFor(form),unit:form.category==='纸材'?'张':board.value?'块':form.unit,freeOnly:need.value && pay.value===1}
 if(!p.name)return toast('请填写材料名称')
 for(const k of ['count','length','width','thickness','outerL','outerW','price'])p[k]=Number(p[k])
 if(!Number.isFinite(p.count) || !(p.count>0) || (board.value && !Number.isInteger(p.count)))return toast('请核对数量和单位')
 if(board.value && (!(p.thickness>0) || ((need.value || !p.partial) && (!(p.length>0)||!(p.width>0)))))return toast('请填写单块长宽和厚度')
 if(!board.value && need.value && !p.use.trim())return toast('请填写课程用途')
 if(!need.value && pay.value===1 && !(p.price>0 && Number.isFinite(p.price)))return toast('请填写整份总价')
 if(need.value && new Date(p.ends+'T'+p.time+':00').getTime()<=Date.now())return toast('请选未来的领取时间')
 p.price=!need.value && pay.value===1?Math.round(p.price*100)/100:0
 if(!need.value && pay.value===1 && p.price===0)return toast('整份总价至少为 0.01 元')
 if(p.ship && !need.value){
  for(const range of rateBands.value){const raw=String(form.rates[range]??'').trim();if(!/^\d+(?:\.\d{1,2})?$/.test(raw)||!Number.isFinite(Number(raw)))return toast('请核对'+range+'运费');p.rates[range]=Number(raw)}
 }
 if(target.value && !canReach(p,target.value))return toast('请覆盖求料同学所在的寄送范围')
 db.posts.unshift(p);if(needId.value)db.offers.unshift({need:needId.value,lot:p.id})
 try{save()}catch{db.posts.shift();if(needId.value)db.offers.shift();return toast('本机存储空间不足')}
 db.tab=need.value?'求料':'余料';if(needId.value && getCurrentPages().length>1){uni.navigateBack();return}
 uni.redirectTo({url:'/pages/detail/index?id='+(needId.value||p.id)})
}
</script>
