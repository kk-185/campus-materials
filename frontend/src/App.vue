<script>
export default {}
</script>
<style>
page,uni-page-body { background:#f3f5ef; color:#1b2b27; font-family:"PingFang SC","Microsoft YaHei",sans-serif; font-size:15px;line-height:1.55;line-break:strict;word-break:normal;overflow-wrap:break-word; }
view, input, textarea, button {box-sizing:border-box}
.shell {max-width:480px; margin:0 auto; min-height:100vh; background:#f8f9f5; position:relative; padding-bottom:100px}
.body {padding:0 20px}
.head {display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px 12px}
.wordmark,.line,.between,.actions,.pills,.money,.navitem {display:flex;align-items:center}
.wordmark {font-size:24px;letter-spacing:0;font-weight:800;gap:9px}.mark {display:flex;align-items:center;justify-content:center;background:#2449a8;color:white;border-radius:9px;width:32px;height:32px;font-size:23px;font-weight:bold}
.location,.pill,.subtle,.chip {background:#e9eee5;color:#405349;border-radius:20px;font-size:12px;padding:7px 11px}
.search {display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #d8dfd7;border-radius:12px;padding:0 13px;height:43px;margin:5px 0 16px}
.search input {flex:1;font-size:14px;height:40px}
.lens {width:14px;height:14px;border:1.8px solid #67796a;border-radius:50%;position:relative}.lens:after {content:'';position:absolute;width:6px;height:2px;background:#67796a;transform:rotate(45deg);right:-5px;bottom:-2px}
.hero {position:relative;overflow:hidden;background:#2449a8;color:#fff;border-radius:18px;padding:21px 18px 17px;min-height:203px}
.heroart {position:absolute;width:58%;height:100%;right:-4%;top:0}
.herocopy {position:relative;width:61%}.taglight {display:inline-block;font-size:11px;font-weight:700;color:#203a25;background:#e1eba5;border-radius:5px;padding:4px 7px}
.herotitle {font-size:27px;line-height:1.23;font-weight:800;margin:12px 0 7px;letter-spacing:0}
.herospec {font-size:13px;color:#e1e7ff;line-height:1.5}.herobtn {display:inline-flex;align-items:center;min-height:37px;padding:0 13px;margin-top:17px;background:white;color:#2449a8;font-size:13px;font-weight:700;border-radius:18px}
.between {justify-content:space-between;gap:8px}.line,.actions {gap:9px}.section {margin:24px 0 11px}.h1 {font-weight:800;font-size:27px;margin:8px 0}.h2 {font-weight:750;font-size:21px;letter-spacing:0}.small,.muted {color:#58695f;font-size:12px;line-height:1.6}.count {font-size:12px;color:#58695f}
.pills {gap:6px;flex-wrap:wrap;margin:10px 0 13px}.pill {min-height:33px;border:1px solid #dbe0d8;background:#fff}.pill.on {background:#2449a8;border-color:#2449a8;color:white}
.item,.box {background:white;border:1px solid #dce2da;border-radius:14px}.item {display:flex;align-items:center;gap:13px;padding:11px;margin:9px 0}.thumb {width:72px;height:72px;border-radius:8px;flex-shrink:0;background:#e8eee8}.grow {flex:1;min-width:0}.title {font-size:17px;font-weight:730;line-height:1.4}.spec {font-size:13px;color:#3b5045;line-height:1.65}.meta {font-size:12px;color:#526458;line-height:1.6;margin-top:4px}.amount {color:#2449a8;font-size:12px;font-weight:700}.chev{color:#708075;font-size:20px}
.box {padding:16px;margin:11px 0}.lead {font-size:15px;line-height:1.65}.empty {padding:32px 18px;text-align:center;color:#56695d;line-height:1.8;background:#eef2e9;border-radius:14px}
.nav {position:fixed;z-index:4;bottom:0;left:0;right:0;max-width:480px;margin:auto;background:#fcfdf9;border-top:1px solid #d7dfd5;display:flex;align-items:center;justify-content:space-around;padding:5px 3px calc(6px + env(safe-area-inset-bottom))}
.navitem {flex:1;flex-direction:column;justify-content:center;gap:2px;font-size:12px;color:#4d6154;min-height:47px}.navitem.sel {color:#2148a7;font-weight:bold}.ico {width:23px;height:23px}.plus {border-radius:13px;background:#254ba9;color:white;font-size:28px;line-height:30px;width:39px;height:31px;text-align:center}
.header-control {display:inline-flex;align-items:center;justify-content:center;flex:none;margin:0;padding:0;border:0;cursor:pointer;font-family:inherit}
.header-control::after {border:0}
.header-control:active {background:#dce5d9}
.back {width:40px;height:40px;border-radius:50%;background:#e9eee6}
.back-icon,.down-icon {display:block;flex:none;background-repeat:no-repeat;background-position:center;background-size:contain}
.back-icon {width:20px;height:20px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M13 4.5 7 10l6 5.5' fill='none' stroke='%231b2b27' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
.down-icon {width:12px;height:12px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='m2.5 4.25 3.5 3.5 3.5-3.5' fill='none' stroke='%23405349' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
.location text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.location {max-width:45%;gap:5px;height:30px;padding:0 11px;line-height:18px}
.campus-field {display:flex;align-items:center;justify-content:space-between;gap:8px}
.headerlabel {font-weight:700;font-size:16px;line-height:1.5}
.dimlabel {font-size:12px;color:#506353;line-height:1.5;margin-bottom:3px}
.line>.primary,.actions>.primary,.actions>.secondary,.count {flex-shrink:0}
.title,.h1,.h2,.headerlabel {line-break:strict;overflow-wrap:break-word}
.spec,.pair,.comparevals,.tilespec,.tilenum,.amount {font-variant-numeric:tabular-nums}
.fieldgrid input {min-width:0}
.primary,.secondary,.danger,.cta {display:flex;align-items:center;justify-content:center;text-align:center;border-radius:12px;min-height:45px;font-weight:700;font-size:14px;padding:8px 15px}
.primary {background:#2449a8;color:white}.secondary {border:1px solid #b4c1b7;color:#344a3b;background:#fff}.danger {background:#f5eae4;color:#803d29}.cta {background:#e6edbf;color:#304327}.actions {flex-wrap:wrap;margin:13px 0}.actions>view {flex:1}
.sticky {position:fixed;bottom:0;left:0;right:0;max-width:480px;margin:auto;background:#f8f9f5;border-top:1px solid #dce2da;padding:10px 20px calc(10px + env(safe-area-inset-bottom));z-index:3}
.cover {height:180px;width:100%;border-radius:14px;background:#e7eee6}.chip {display:inline-block;font-size:12px;border-radius:5px;padding:3px 7px}.chip.blue{color:#2449a8;background:#e8edff}.chip.warn{color:#855125;background:#faecd3}
.formrow {margin:14px 0}.label {font-size:13px;font-weight:700;margin-bottom:6px}.field {background:#fff;border:1px solid #cfd8ce;border-radius:9px;padding:11px 12px;min-height:44px;font-size:15px;color:#25392c;width:100%}
.fieldarea {height:78px}.fieldgrid {display:flex;gap:9px}.fieldgrid>view {flex:1;min-width:0}.msgbubble {background:#e7ede4;padding:10px 13px;max-width:80%;border-radius:12px;font-size:14px;line-height:1.6;white-space:pre-wrap;overflow-wrap:break-word}
.msgrow {display:flex;margin:9px 0}.msgrow.mine {justify-content:flex-end}.mine .msgbubble {background:#2449a8;color:#fff}.divrow {border-top:1px solid #e2e7df;padding:10px 0}.rowname {font-size:12px;color:#627168}.pair {margin-top:5px;font-size:13px;line-height:1.65}.demo {font-size:12px;color:#5d6d62;margin:14px 0}
.primary:active,.secondary:active,.item:active,.pill:active,.herobtn:active,.navitem:active {opacity:.78}
@media (min-width:600px) {uni-page-body {background-color:#e4e9e1;background-image:linear-gradient(#d8e1d6 1px,transparent 1px),linear-gradient(90deg,#d8e1d6 1px,transparent 1px);background-size:24px 24px}.shell {box-shadow:0 0 40px #33493118}.body{padding:0 24px}}
/* #ifdef H5 */
.navitem,.tile,.intent-action,.case-link,.pill,.hero,.primary,.secondary,.item,.cta,.danger,.plus {cursor:pointer}
:focus-visible {outline:3px solid #3459ae;outline-offset:3px}
@media (min-width:800px) {
  page,uni-page-body {background:#eaece4}
  .shell {max-width:760px;background:#faf9f4;box-shadow:none}
  .shell .head {padding:16px 32px!important;border-bottom:1px solid #d6dcd1;background:#faf9f4;min-height:68px}
  .shell .body {padding:26px 32px}
  .shell .sticky {max-width:760px;padding:12px 32px;background:#faf9f4}
  .board-shell {display:grid;grid-template-columns:164px minmax(0,1fr);grid-template-rows:auto 1fr;max-width:1240px;padding-bottom:0}
  .board-shell .head {grid-column:1 / -1;grid-row:1;z-index:5}
  .board-shell .body {grid-column:2;grid-row:2;min-width:0;border-left:1px solid #d6dcd1;padding:28px clamp(22px,3.4vw,54px) 58px}
  .board-shell .nav {grid-column:1;grid-row:2;position:sticky;top:80px;bottom:auto;align-self:start;display:flex;flex-direction:column;align-items:stretch;gap:7px;background:none;border:0;padding:12px;margin:0}
  .board-shell .navitem {flex:0 0 auto;min-height:46px;flex-direction:row;justify-content:flex-start;gap:10px;padding:7px 12px;font-size:15px;border-radius:8px}
  .board-shell .navitem.sel {background:#e5eadb;color:#263d2e}
  .board-shell .navitem:hover {background:#edf0e7}
  .board-shell .navitem .plus {width:24px;height:24px;line-height:22px;font-size:23px;border-radius:7px}
  .board-shell .wordmark {font-size:25px}
  .detail-shell,.detail-shell .sticky {max-width:1020px}
  .material-spread {display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:32px;align-items:start}
  .material-figure .cover {height:clamp(235px,28vw,320px)}
  .material-info .section {margin-top:0}
  .material-info .h1,.casebody .h1 {font-family:"Songti SC","STSong","SimSun",serif;font-size:34px}
  .detail-shell .casebody {max-width:760px;margin:auto}
}
/* #endif */
</style>
