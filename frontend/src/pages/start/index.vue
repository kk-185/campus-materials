<template>
  <view class="start-shell">
    <view class="intro">
      <view class="brand">同学有料</view>
      <view class="intro-title">从你的校区<view>找到下一份材料</view></view>
      <view class="intro-copy">同校区约见面交，也可以扩大到所在区、全市、全省或全国寻找可寄送的材料。</view>
      <view class="sample-pair" aria-hidden="true"><image mode="aspectFill" :src="asset('acrylic-photo','jpg')"/><image mode="aspectFill" :src="asset('flute-photo','jpg')"/></view>
    </view>
    <view class="register">
      <view class="h1">创建校区账号</view>
      <view class="muted">课程演示账号保存在当前设备。填写学校与校区后，优先展示身边的材料。</view>
      <view v-if="profiles.length" class="saved"><view class="label">继续使用已有账号</view><button v-for="p in profiles" :key="p.name" class="saved-account" @tap="enter(p)">{{ p.name }} · {{ p.school }} · {{ p.campus }}</button></view>
      <view class="formrow"><view class="label">账号名</view><input class="field" v-model="form.name" aria-label="账号名" placeholder="同学将看到这个名字" maxlength="18"/></view>
      <view class="formrow"><view class="label">选择大学</view><view class="pills"><button class="pill" :class="{on:preset}" @tap="pickCampus(0)">浙江科技大学</button><button class="pill" :class="{on:!preset}" @tap="customSchool">其他大学</button></view></view>
      <view v-if="preset"><view class="label">选择校区</view><view class="campus-options">
        <button v-for="(c,i) in zustCampuses" :key="c.campus" class="campus-option" :class="{chosen:form.campus===c.campus}" :aria-pressed="form.campus===c.campus" @tap="pickCampus(i)"><text>{{ c.campus }}</text><text class="muted">{{ c.city }} · {{ c.district }}</text></button>
      </view></view>
      <template v-else><view v-for="f in fields.slice(1)" :key="f.key" class="formrow"><view class="label">{{ f.label }}</view><input class="field" v-model="form[f.key]" :aria-label="f.label" :placeholder="f.hint" maxlength="40" /></view></template>
      <view v-if="error" class="problem" role="alert">{{ error }}</view>
      <button class="primary" @tap="create">创建账号并进入校区</button>
      <button class="secondary try" @tap="tryDemo">用示例材料体验{{ preset?form.campus:'小和山校区' }}</button>
      <button v-if="account.campus" class="textlink" @tap="resume">返回当前账号</button>
    </view>
  </view>
</template>
<script setup>
import {reactive,ref} from 'vue'
import {onLoad} from '@dcloudio/uni-app'
import {account,activate,asset,demoProfiles,home,localProfiles,zustCampuses} from '../../model'
const fields=[
  {key:'name',label:'账号名',hint:'同学将看到这个名字'},
  {key:'school',label:'大学名称',hint:'填写大学全称'},
  {key:'campus',label:'校区名称',hint:'如东校区'},
  {key:'province',label:'所在省级地区',hint:'如湖北省或北京市'},
  {key:'city',label:'所在城市',hint:'如武汉市'},
  {key:'district',label:'所在区或县',hint:'如洪山区'}
]
const form=reactive({name:'',...zustCampuses[0]}),preset=ref(true)
function pickCampus(i){preset.value=true;Object.assign(form,zustCampuses[i]);error.value=''}
function customSchool(){if(!preset.value)return;preset.value=false;for(const f of fields.slice(1))form[f.key]=''}
function tryDemo(){const profile=demoProfiles.find(p=>p.campus===(preset.value?form.campus:'小和山校区'));enter(profile)}
const profiles=ref(localProfiles()),error=ref('')
function resume(){home('余料')}
onLoad(q=>{if(account.campus && !q.manage)resume()})
function enter(p){try{activate(p);resume()}catch{error.value='当前设备无法保存账号，请检查浏览器存储设置。'}}
function create(){
  const profile={demo:false}
  for(const f of fields){
    profile[f.key]=form[f.key].trim()
    if(!profile[f.key]){error.value='请填写'+f.label+'。';return}
  }
  if(profiles.value.some(p=>p.name===profile.name)){error.value='此账号名已保存在本机，可从上方继续使用。';return}
  enter(profile)
}
</script>
<style scoped>
.start-shell {max-width:1080px;min-height:100vh;margin:0 auto;background:#faf9f4}
.intro {position:relative;overflow:hidden;background:#213d31;color:#fbfaf0;padding:23px 25px 29px}
.brand {font-size:18px;font-weight:750}.intro-title {font:700 32px/1.25 "Songti SC","SimSun",serif;margin:17px 0 7px}
.intro-copy {position:relative;max-width:300px;font-size:13px;color:#e2e9d8;line-height:1.6}
.sample-pair {display:none}.register {padding:20px 25px 35px}.register .h1{font-size:24px}.register .formrow{margin:10px 0}.register .label{margin-bottom:3px}
.register button {margin:9px 0 0;line-height:1.5}.try {background:transparent}.textlink,.saved-account{font-size:13px;color:#345847;background:transparent}
.saved {margin:13px 0}.saved-account {text-align:left}.problem {color:#8a352d;font-size:13px}
.register .pills button{margin:0}.campus-options{display:flex;gap:8px;margin-bottom:16px}.register .campus-option{flex:1;margin:0;min-width:0;padding:10px 9px;text-align:left;background:#fff;border:1px solid #cbd4c9;border-radius:9px;font-size:15px}.campus-option text{display:block}.register .campus-option.chosen{border:2px solid #355844;padding:9px 8px;background:#edf2e6}.campus-option:after{border:0}
@media(min-width:800px){
  .start-shell{margin:32px auto;min-height:calc(100vh - 64px);display:grid;grid-template-columns:1fr 1fr;border:1px solid #d5dccf}
  .intro{padding:42px 40px;background-color:#233d31;background-image:linear-gradient(#ebf1db0c 1px,transparent 1px),linear-gradient(90deg,#ebf1db0c 1px,transparent 1px);background-size:34px 34px}
  .brand{font-size:23px}.intro-title{font-size:45px;margin-top:45px}.intro-copy{font-size:15px}.register{padding:26px clamp(28px,4vw,62px)}
  .sample-pair{display:flex;align-items:center;margin:46px 0 20px}.sample-pair image{width:50%;height:150px;transform:rotate(-8deg);border:5px solid #faf9ed}.sample-pair image+image{transform:rotate(7deg);margin-left:-8%;margin-top:50px}
}
</style>
