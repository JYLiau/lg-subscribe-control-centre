(() => {
'use strict';
const SUPABASE_URL='https://jmnnesumjpkraugtzdkl.supabase.co';
const SUPABASE_KEY='sb_publishable__CO_CJqvrVqG-LClfcD_Wg_CVdZZZU8';
const DEFAULT_HALF9_PROMO={id:'half9',label:'50% OFF 9 bulan',type:'percent',value:50,months:9};
 const DEFAULT_COMBO10_PROMO={id:'combo10',label:'RM10 OFF combo',type:'fixed',value:10,months:null};
const EXISTING_CUSTOMER_PROMO={
  id:'existing10',label:'RM10 OFF for Existing Customers🌷',
  labelMs:'RM10 OFF untuk Pelanggan Sedia Ada🌷',labelEn:'RM10 OFF for Existing Customers🌷',labelZh:'旧客户 RM10 OFF🌷',
  descriptionMs:'Khas untuk pelanggan sedia ada. Diskaun RM10/bulan sepanjang pelan.',
  descriptionEn:'For existing customers. RM10/month off throughout the plan.',
  descriptionZh:'仅限旧客户。整个配套期间每月减 RM10。',
  type:'fixed',value:10,months:null
};
// Malaysia campaign dates. Use the published whole-ringgit introductory fee.
const localDay=()=>new Date(Date.now()+28800000).toISOString().slice(0,10);
const effectiveDay=localDay();
const revised=effectiveDay>='2026-12-17';
const q1=revised&&effectiveDay<='2027-03-31';
const codeOf=p=>p.code.split('.')[0];
const newFees={
  'GC-J257SQNW':{130:133,150:153},
  GXJB18HBGVR:{125:129,145:149,105:109},
  F2515RNTKAR:{105:130,115:140,85:110,95:120},
  WT2520NHEGR:{239:280,229:270,219:260,209:250}
};
const durations={
  WD516AN:[8,12],WD518AN:[8,12],WU525BS:[8,12],'GC-B257KLJR':[8,12],
  ...Object.fromEntries('AS10GDBY0 AS65GDBY0 AS55GGSY0 AS30GGW10 AS25GCBZ0 AS60GHBT0 AS60GLSG0 FX1411R5WR WT1410NHB WT2520NHEGR RX10VHP3KR RX10VHP3WR PRX10VHP3KR GC-G22FFQAB GC-J257SQNW GN-F452PQAK'.split(' ').map(code=>[code,[6,8]]))
};
function campaignOffers(p,plan){
  const k=codeOf(p),years=Number(plan?.years),offers=[];
  if(plan?.outright)return [{id:'standard',type:'none'}];
  const terms={descriptionEn:'Through 31 Mar 2027. One offer per item.',descriptionMs:'Sehingga 31 Mac 2027. Satu promosi setiap produk.',descriptionZh:'截至2027年3月31日，每件产品限用一项优惠。'};
  const fixed=(value,id='fest'+value,label='RM'+value+' OFF')=>offers.push({...terms,id,type:'fixed',value,label,labelZh:label+' · 每月',labelEn:label+' · full term',labelMs:label+' · sepanjang pelan'});
  if(q1){
    const months=durations[k]?.[years===7?1:0];
    if(months)offers.push({...terms,id:'dual88',type:'percent',value:88,months,label:'88% OFF · '+months+' bulan',labelEn:'88% OFF · '+months+' months',labelZh:'首'+months+'个月享有88%折扣'});
    if(['GXJB18JBQRC','GXJB18HBGVR'].includes(k))fixed(14);
    if(k==='F2515RNTKAR'||k==='FX1412S5GR')fixed(years===7&&k==='FX1412S5GR'?14:20,'washerOff');
    if('S3-Q09JAYPP S3-Q12JAYPP S3-Q18KAYPA S3-Q24KLYPA S3-Q120AGZB S3-Q2412GZC'.split(' ').includes(k)&&years===5){
      offers.push({...terms,id:'wave',type:'fixed',value:5,label:'RM5 OFF + RM10 combo',
        labelEn:'RM5 OFF · RM15 OFF with any second item',labelMs:'RM5 OFF · RM15 OFF dengan mana-mana produk kedua',labelZh:'单台减 RM5 · 任意搭配共减 RM15',
        descriptionEn:'Save RM5/month for the full term. Add any other subscription for another RM10/month off this aircond. Through 31 Mar 2027.',
        descriptionMs:'Jimat RM5/bulan sepanjang pelan. Tambah sebarang langganan lain untuk diskaun tambahan RM10/bulan pada aircond ini. Sehingga 31 Mac 2027.',
        descriptionZh:'全期每月减 RM5。搭配任意另一台订阅产品，此空调每月再减 RM10。活动截至2027年3月31日。'});
    }
  }
  if(effectiveDay<='2026-12-31'){
    const topLoadOffer=k==='TV2517DV3B'&&years===5&&plan?.service==='Combine Maintenance';
    const months=topLoadOffer?9:['GXJB18JBQRC','GXJB18HBGVR','GC-B257KLJR','FX1411R5WR'].includes(k)?12:
      'GN-B312PQJB 50NU865BPSA 55NU865BPSA 65NU865BPSA 55QNED87BSA 65QNED87BSA 75QNED87BSA'.split(' ').includes(k)?9:0;
    if(months)offers.push({id:'half'+months,type:'percent',months,value:50,roundUp:true});
  }
  const base=p.promos.filter(x=>promoIsLive(x)&&x.value!==50&&!['half9','half12'].includes(x.id)&&
    !(years===7&&k.startsWith('WT')&&['combo10','existing10'].includes(x.id)));
  return [...offers,...base.filter(x=>x.id!=='combo10'||!offers.some(o=>o.id==='wave'))];
}

const checkDay=()=>{if(localDay()!==effectiveDay)location.reload()};
window.addEventListener('pageshow',checkDay);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDay()});
setInterval(()=>{if(!document.hidden)checkDay()},60000);
const CATALOG=(window.LG_CATALOG||[]).map((p,i)=>{
  if(revised){
    if(p.code.startsWith('GN-B312PQJF'))p={...p,code:'GN-B312PQJB.AEPRLML',name:'Top Freezer Fridge 312L · Matte Black'};
    const fees=newFees[codeOf(p)];
    if(fees)p={...p,plans:p.plans.map(plan=>({...plan,monthly:fees[plan.monthly]??plan.monthly}))};
  }
  let promos=Array.isArray(p.promos)?p.promos.map(x=>x.id==='half9'?{...x,...DEFAULT_HALF9_PROMO,validFrom:null,validTo:null}:x):[];
  promos=promos.filter(x=>x.id!=='octevergreen');
  const hasHalf12=promos.some(x=>x.id==='half12');
  // Universal customer-site rule: every subscription product has 50% OFF for 9 months,
  // except models with a 50% OFF 12-month offer, where 9-month is excluded.
  if(hasHalf12)promos=promos.filter(x=>x.id!=='half9');
  else if(!p.explicitPromosOnly&&!promos.some(x=>x.id==='half9'))promos.splice(Math.min(1,promos.length),0,{...DEFAULT_HALF9_PROMO});
  if(!p.explicitPromosOnly&&!promos.some(x=>x.id==='combo10'))promos.push({...DEFAULT_COMBO10_PROMO});
  if(!p.explicitPromosOnly&&!promos.some(x=>x.id==='existing10'))promos.push({...EXISTING_CUSTOMER_PROMO});
  const outrightOptions=Array.isArray(p.outrightOptions)?p.outrightOptions.map(o=>({years:0,service:o.service||'Outright (No Service)',monthly:0,upfront:Number(o.price)||0,outright:true})):[];
  return {...p,promos,outrightOptions,order:i};
});
const icons={'Aircond':'❄️','Laundry':'🧺','Fridge':'🧊','Air Purifier':'🌿','Water Purifier':'💧','TV':'📺','Dishwasher':'🍽️','Soundbar':'🔊','Vacuum':'🧹','Styler':'👔','Microwave':'♨️','Massage Recliner':'🪑','Monitor':'🖥️'};
const COMBO_PRESETS=[
  {id:'setA',tag:'SET A',name:'Sejuk + Segar',desc:'1.0HP Aircond + 493L Fridge',items:[{id:'ac1',plan:0},{id:'ref1',plan:0}]},
  {id:'setB',tag:'SET B',name:'Segar + Laundry',desc:'493L Fridge + 12kg Washer',items:[{id:'ref1',plan:0},{id:'lau1',plan:0}]},
  {id:'setC',tag:'SET C',name:'Sejuk + Laundry',desc:'1.0HP Aircond + 12kg Washer',items:[{id:'ac1',plan:0},{id:'lau1',plan:0}]},
  {id:'setD',tag:'SET D',name:'Whole Home Trio',desc:'Aircond + Fridge + Washer',items:[{id:'ac1',plan:0},{id:'ref1',plan:0},{id:'lau1',plan:0}]},
  {id:'setE',tag:'SET E',name:'Laundry Duo',desc:'12kg Washer + 10kg Dryer',items:[{id:'lau1',plan:0},{id:'lau2',plan:0}]}
];
const I18N={
ms:{
  brandSub:'Bina Rumah · Bilik Pameran Pelanggan',navProducts:'Produk',navPackage:'Pakej saya',
  heroEyebrow:'● Bilik pameran awam · tiada log masuk diperlukan',heroTitle:'Rumah anda.<br>Pilihan anda.',heroText:'Pilih produk, bandingkan pelan 5 atau 7 tahun, cuba promosi, dan lihat jadual bayaran pakej anda — semuanya dalam satu halaman.',
  agentNote:'Harga pelan ialah anggaran. Jason akan sahkan promosi dan kelayakan sebelum permohonan.',
  popularTitle:'PAKEJ POPULAR',popularIntro:"Mulakan dengan pakej cadangan, kemudian tambah atau keluarkan produk mengikut keperluan anda.",popularTiny:'Pilih pakej → ubah tempoh, servis & promosi',popularNote:"Anda boleh ubah pakej cadangan ini. Pilih tempoh 5 atau 7 tahun, servis dan promosi untuk setiap produk sebelum tambah ke pakej.",
  homeTitle:'PAKEJ RUMAH ANDA',homeIntro:'Susunan responsif — produk ke-3 dan seterusnya kekal sejajar.',
  catalogTitle:"Pilih peralatan rumah anda",catalogIntro:"Harga yang dipaparkan termasuk promosi yang berkenaan. Pilih pelan untuk lihat jadual bayaran penuh.",priceRef:q1?'Diskaun 88% · model terpilih · 17/12/26 – 31/03/27':'',
  searchPH:'Cari model atau produk…',sortFeatured:'Susun: Disyorkan',sortPrice:'Harga terendah',sortModel:'Model A–Z',
  shareTitle:'Pakej khas untuk anda',shareText:"Produk, tempoh, servis dan promosi ini dipilih mengikut keperluan anda.",editChoice:'Ubah pilihan',
  packageTitle:'PAKEJ PILIHAN ANDA',packageIntro:'Butiran Promosi & Bayaran',selectedProducts:"Produk yang dipilih",paymentNow:"Bayaran semasa",budget:'Bajet bulanan',
  schedule:'Jadual bayaran',savings:'Jumlah penjimatan',contract:'Jumlah kontrak',askWa:'Tanya Jason di WhatsApp',copyLink:'🔗 Buka pautan pelanggan',copyPackage:'📋 Salin ayat pakej',clearPackage:'Kosongkan pakej',removeItem:"Keluarkan",itemRemoved:"Produk dikeluarkan daripada pakej",
  disclaimer:'RM10 OFF combo memerlukan 2 unit combo. Aircond RM5 OFF dikira sebagai unit combo. Tambah sebarang langganan untuk jimat RM15/bulan pada aircond.',
  footer:"Jason Yang · 011-5972 6619 · LGM122989<br>Gambar produk berdasarkan bahan rujukan yang dibekalkan. Tertakluk pada terma dan syarat.",
  comboHelp:'Pilih tempoh, servis dan promosi untuk setiap produk. Harga pakej akan dikira semula sebelum ditambah.',comboEstimate:'Anggaran bayaran bulan pertama',comboAdd:'Tambah set ke pakej',
  choosePlan:'1. Pilih pelan',choosePromo:'2. Pilih promosi',outright:"Beli terus",oneTime:"bayaran sekali sahaja",noService:'Tanpa servis',qty:'Kuantiti',copy:'Salin ayat',copyTitle:"Salin mesej untuk pelan dan promosi yang dipilih",addPackage:'Tambah ke pakej',
  outOfStock:'Stok habis',all:'Semua',allPlans:'Semua pelan',years:'tahun',month:'bulan',months:'bulan',from:"Serendah",viewPlans:'Lihat pelan',pricePending:'Harga akan dikemas kini',planPending:'Pelan belum tersedia',currentSelection:'Lihat pilihan',availableLateNov:'Jangkaan pelancaran akhir Nov 2026',orderRestocking:'Tempahan dibuka · Stok dijangka minggu depan',orderConfirm:'Tempahan dibuka · Tarikh penghantaran akan disahkan',
  noProducts:'Belum ada produk.',startAppliance:"Mulakan dengan satu produk",startAppliance2:'Pilih produk di bawah untuk bina pakej rumah anda.',
  productSelected:'produk dipilih',unit:'unit',model:'model',standard:'standard',period:'Tempoh',service:'Servis',promotion:'Promosi',
  notAvailable:"Belum tersedia",chooseCustomize:"Pilih & sesuaikan",standardPlanFrom:"Harga pelan standard bermula",canCustomize:'boleh ubah tempoh/servis/promosi',
  comboNeed2:'Minimum 2 unit combo termasuk aircond RM5 OFF.',
  addedPackage:'Ditambah ke pakej',comboAdded:'ditambah ke pakej',comboNeedAnother:'Tambah satu lagi unit combo atau aircond RM5 OFF.',
  promoStandard:'Harga standard',promoHalf9:'50% OFF 9 bulan',promoCombo10:'RM10 OFF combo',promoOctober:'Promosi Oktober / Evergreen · Jason sahkan',promoDw99:'Promosi khas RM99/bulan',promoDw99Desc:'Sah untuk permohonan 1 Okt–31 Dis 2026. Harga biasa RM150/bulan.',
  promoStandardDesc:"Harga biasa tanpa diskaun promosi.",promoHalf9Desc:'⚠︎ Tidak boleh digabungkan dengan promosi RM10 OFF combo.',promoCombo10Desc:'Minimum 2 unit (model sama atau berlainan). ⚠︎ Tidak boleh digabungkan dengan promosi 50% OFF.',promoOctoberDesc:'Helaian pelancaran mengesahkan Promosi Oktober & Evergreen tetapi kadar/tempoh diskaun tidak dinyatakan. Jason akan sahkan tawaran semasa.',
  comboInactive:"belum aktif (minimum 2 unit combo)",monthWord:'Bulan',notActiveAdd:'Tambah satu lagi unit combo atau aircond RM5 OFF.',
  withinBudget:"Baki bajet: {amount}/bulan",overBudget:"Melebihi bajet: {amount}/bulan",buildToCompare:"Tambah produk untuk bandingkan bayaran dengan bajet anda.",
  addFirst:"Tambah produk dahulu sebelum jana pautan pelanggan.",linkCopied:"Pautan pelanggan berjaya disalin",linkCopiedFallback:"Pautan penuh disalin kerana pautan pendek tidak dapat dijana",shortLinkUnavailable:"Pautan pakej ini tidak dapat dibuka. Sila minta pautan baharu daripada Jason.",copyLinkPrompt:"Salin pautan pelanggan ini",packageCleared:'Pakej dikosongkan',
  copyDone:"Mesej berjaya disalin",copyFail:"Salin mesej ini",packageMsgTitle:'✨ *PAKEJ LG SUBSCRIBE PILIHAN ANDA*',packageMsgItemPay:'Bayaran',packageMsgSchedule:'💳 *Butiran bayaran bulanan pakej:*',packageMsgSavings:'🎉 *Jumlah penjimatan*',packageMsgLink:'🔗 *Lihat gambar & butiran pakej:*',packageMsgCTA:'Berminat? Boleh terus WhatsApp Jason di 011-5972 6619 😊',packageMsgNote:"Harga dan kelayakan promosi tertakluk pada pengesahan akhir. Terma dan syarat dikenakan.",packageMsgCopied:'Ayat pakej berjaya disalin',packageMsgCopyPrompt:'Salin ayat pakej ini',waIntro:'Hi Jason, saya berminat dengan pakej LG Subscribe ini:',estimateNow:"Anggaran bayaran semasa",
  catAircond:'Penyaman Udara',catLaundry:'Dobi',catFridge:'Peti Sejuk',catAP:'Penapis Udara',catWP:'Penapis Air',catTV:'TV',catDishwasher:'Mesin Basuh Pinggan',
  svcLaundryRV6:'Regular Visit (servis setiap 6 bulan)',svcLaundryRegularDetail:'Servis setiap 6 bulan (2 kali setahun)',svcLaundryCombinedDetail:'Kit servis sendiri dihantar setiap 6 bulan + servis setiap 12 bulan',svcRV:"Regular Visit (servis berkala)",svcRV1:'Regular Visit (servis setiap 12 bulan)',svcRV2:'Regular Visit (servis setiap 6 bulan)',svcRV2Y:'Regular Visit (servis setiap 24 bulan)',svcSS:'Self-Service (servis sendiri)',svcCM:"Combine Maintenance (servis gabungan)",svcSub:'Langganan',
  copyHeadline:'✨ LG Subscribe — {name}',copyModel:'Model: {code}',copyPlan:'Pelan {years} Tahun · {service}',copyNormal:'Harga biasa: {price}/bulan',
  copyHalf9:'🔥 50% OFF untuk 9 bulan pertama: {promo}/bulan\nBulan 10–{end}: {normal}/bulan',
  copyCombo:'🎁 RM10 OFF Combo: {promo}/bulan\n*Minimum 2 unit combo termasuk aircond RM5 OFF.',
  copyStandard:'💳 Bayaran bulanan: {normal}/bulan',copyOctober:"🎉 Promosi Oktober / Evergreen tersedia. Jason akan sahkan kadar promosi semasa.",
  copyPackageIncludes:'Pakej termasuk:',copyDelivery:'🚚 Penghantaran & pemasangan asas percuma',copyServiceLine:'🛠️ Servis: {service}',copyCmKit:'✅️ Kit servis sendiri dihantar percuma setiap 6 bulan',copyCmVisit:'✅️ Servis setiap 12 bulan',copyWpFilter:'✅️ Penapis gantian dihantar setiap 6 bulan',svcWaterRegularDetail:'Servis setiap 6 bulan',svcWaterSelfDetail:'Penapis gantian dihantar setiap 6 bulan untuk ditukar sendiri',svcWaterCombinedDetail:'Penapis gantian dihantar setiap 6 bulan + servis setiap 12 bulan',svcAirRegularDetail:'Servis setiap 12 bulan',svcAirSelfDetail:'Penapis gantian dihantar setiap 12 bulan untuk ditukar sendiri',copyCTA:'Nak saya bantu pilih pakej yang sesuai untuk anda? 😊\nWhatsApp Jason: 011-5972 6619',
  combo_setA_name:'Sejuk + Segar',combo_setA_desc:'Aircond 1.0HP + Peti Sejuk 493L',combo_setB_name:'Segar + Dobi',combo_setB_desc:'Peti Sejuk 493L + Mesin Basuh 12kg',combo_setC_name:'Sejuk + Dobi',combo_setC_desc:'Aircond 1.0HP + Mesin Basuh 12kg',combo_setD_name:'Trio Lengkap Rumah',combo_setD_desc:'Aircond + Peti Sejuk + Mesin Basuh',combo_setE_name:'Duo Dobi',combo_setE_desc:'Mesin Basuh 12kg + Pengering 10kg'
},
en:{
  brandSub:'Build My Home · Customer Showroom',navProducts:'Products',navPackage:'My package',
  heroEyebrow:'● Public showroom · no login required',heroTitle:'Your home.<br>Your choice.',heroText:'Choose products, compare 5- or 7-year plans, try promotions, and see your package payment schedule — all on one page.',
  agentNote:'Plan prices are estimates. Jason will confirm promotions and eligibility before application.',
  popularTitle:'POPULAR PACKAGES',popularIntro:'Choose a suggested package as a starting point, then add or remove products to suit your needs.',popularTiny:'Choose a package → adjust term, service & promotion',popularNote:'A suggested package is only a starting point. Before adding it, you can choose the 5/7-year term, service and promotion for each product.',
  homeTitle:'YOUR HOME PACKAGE',homeIntro:'Responsive layout — the 3rd product and beyond stay aligned.',
  catalogTitle:'Choose your appliances',catalogIntro:'Card prices include applicable offers. Choose a plan to see the full payment schedule.',priceRef:q1?'88% off · selected models · 17/12/26 – 31/03/27':'',
  searchPH:'Search model or product…',sortFeatured:'Sort: Recommended',sortPrice:'Lowest price',sortModel:'Model A–Z',
  shareTitle:'A package selected for you',shareText:'The products, term, service and promotion below were selected based on your request.',editChoice:'Change selection',
  packageTitle:'YOUR SELECTED PACKAGE',packageIntro:'Promotion & Payment Details',selectedProducts:'Selected products',paymentNow:'Payment now',budget:'Monthly budget',
  schedule:'Payment schedule',savings:'Total savings',contract:'Contract total',askWa:'Ask Jason on WhatsApp',copyLink:'🔗 Open customer link',copyPackage:'📋 Copy package message',clearPackage:'Clear package',removeItem:'Remove',itemRemoved:'Product removed from package',
  disclaimer:'RM10 OFF combo requires two combo units. An RM5 OFF aircond counts as a combo unit. Add any subscription to save RM15/month on that aircond.',
  footer:'Jason Yang · 011-5972 6619 · LGM122989<br>Product images are from supplied reference materials. T&C apply.',
  comboHelp:'Choose the term, service and promotion for each product. The package price will be recalculated before adding.',comboEstimate:'Estimated first-month payment',comboAdd:'Add set to package',
  choosePlan:'1. Choose plan',choosePromo:'2. Choose promotion',outright:'Outright',oneTime:'one-time',noService:'No service',qty:'Quantity',copy:'Copy text',copyTitle:'Copy the selected plan and promotion message',addPackage:'Add to package',
  outOfStock:'Out of stock',all:'All',allPlans:'All plans',years:'years',month:'month',months:'months',from:'From',viewPlans:'View plans',pricePending:'Price pending',planPending:'Plan not available yet',currentSelection:'Explore options',availableLateNov:'Expected launch late Nov 2026',orderRestocking:'Orders open · Restocking expected next week',orderConfirm:'Orders open · Delivery timing to be confirmed',
  noProducts:'No products yet.',startAppliance:'Start with one appliance',startAppliance2:'Choose a product below to build your home package.',
  productSelected:'products selected',unit:'unit',model:'model',standard:'standard',period:'Term',service:'Service',promotion:'Promotion',
  notAvailable:'Unavailable',chooseCustomize:'Choose & customise',standardPlanFrom:'From standard plan',canCustomize:'term/service/promotion can be changed',
  comboNeed2:'Requires two combo units. An RM5 OFF aircond counts.',
  addedPackage:'Added to package',comboAdded:'added to package',comboNeedAnother:'Add another combo unit or an RM5 OFF aircond.',
  promoStandard:'Standard price',promoHalf9:'50% OFF 9 months',promoCombo10:'RM10 OFF combo',promoOctober:'October / Evergreen promo · Jason confirms',
  promoStandardDesc:'No introductory discount.',promoHalf9Desc:'⚠︎ Cannot be combined with the RM10 OFF combo promotion.',promoCombo10Desc:'Minimum 2 units (same or different models). ⚠︎ Cannot be combined with the 50% OFF promotion.',promoOctoberDesc:'The launch sheet confirms October & Evergreen promotions but does not state the discount amount/duration. Jason will confirm the current offer.',
  comboInactive:'not active (need 2 combo items)',monthWord:'Month',notActiveAdd:'Add another combo unit or an RM5 OFF aircond.',
  withinBudget:'Within budget by {amount}/month',overBudget:'Over budget by {amount}/month',buildToCompare:'Build your package to compare with budget.',
  addFirst:'Add a product before generating a customer link.',linkCopied:'Customer link copied',linkCopiedFallback:'Full link copied because short-link service is unavailable',shortLinkUnavailable:'This package link is unavailable. Please ask Jason for a new link.',copyLinkPrompt:'Copy this customer link',packageCleared:'Package cleared',
  copyDone:'Message copied',copyFail:'Copy this message',packageMsgTitle:'✨ *YOUR LG SUBSCRIBE PACKAGE*',packageMsgItemPay:'Payment',packageMsgSchedule:'💳 *Package monthly payment details:*',packageMsgSavings:'🎉 *Total savings*',packageMsgLink:'🔗 *View package photos & details:*',packageMsgCTA:'Interested? WhatsApp Jason at 011-5972 6619 😊',packageMsgNote:'Prices and promotion eligibility are subject to final confirmation. T&Cs apply.',packageMsgCopied:'Package message copied',packageMsgCopyPrompt:'Copy this package message',waIntro:'Hi Jason, I am interested in this LG Subscribe package:',estimateNow:'Estimated now',
  catAircond:'Air Conditioner',catLaundry:'Laundry',catFridge:'Refrigerator',catAP:'Air Purifier',catWP:'Water Purifier',catTV:'TV',catDishwasher:'Dishwasher',
  svcLaundryRV6:'Regular Visit every 6 months',svcLaundryRegularDetail:'Service every 6 months (twice yearly)',svcLaundryCombinedDetail:'Self-care kit every 6 months + Service every 12 months',svcRV:'Regular Visit',svcRV1:'Service every 12 months',svcRV2:'Service every 6 months',svcRV2Y:'Service every 24 months',svcSS:'Self-Service',svcCM:'Combined Maintenance',svcSub:'Subscription',
  copyHeadline:'✨ LG Subscribe — {name}',copyModel:'Model: {code}',copyPlan:'{years}-Year Plan · {service}',copyNormal:'Normal price: {price}/month',
  copyHalf9:'🔥 50% OFF for the first 9 months: {promo}/month\nMonth 10–{end}: {normal}/month',
  copyCombo:'🎁 RM10 OFF Combo: {promo}/month\n*Requires two combo units. An RM5 OFF aircond counts.',
  copyStandard:'💳 Monthly payment: {normal}/month',copyOctober:'🎉 October / Evergreen promotion is available. Jason will confirm the current promotional rate.',
  copyPackageIncludes:'Package includes:',copyDelivery:'🚚 Free delivery & basic installation',copyServiceLine:'🛠️ Service: {service}',copyCmKit:'✅️ Complimentary self-service kit delivered every 6 months',copyCmVisit:'✅️ Service every 12 months',copyWpFilter:'✅️ Replacement filters delivered every 6 months',svcWaterRegularDetail:'Service every 6 months',svcWaterSelfDetail:'Replacement filters delivered every 6 months for self-replacement',svcWaterCombinedDetail:'Replacement filters delivered every 6 months + Service every 12 months',svcAirRegularDetail:'Service every 12 months',svcAirSelfDetail:'Replacement filters delivered every 12 months for self-replacement',copyCTA:'Want me to help choose the most suitable package for you? 😊\nWhatsApp Jason: 011-5972 6619',
  combo_setA_name:'Cool + Fresh',combo_setA_desc:'1.0HP Air Conditioner + 493L Refrigerator',combo_setB_name:'Fresh + Laundry',combo_setB_desc:'493L Refrigerator + 12kg Washer',combo_setC_name:'Cool + Laundry',combo_setC_desc:'1.0HP Air Conditioner + 12kg Washer',combo_setD_name:'Whole Home Trio',combo_setD_desc:'Air Conditioner + Refrigerator + Washer',combo_setE_name:'Laundry Duo',combo_setE_desc:'12kg Washer + 10kg Dryer'
},
zh:{
  brandSub:'打造我的家 · 客户展示厅',navProducts:'产品',navPackage:'我的配套',
  heroEyebrow:'● 公开展示厅 · 无需登录',heroTitle:'你的家。<br>你的选择。',heroText:'选择产品、比较 5 年或 7 年方案、选择优惠，并查看整套配套的每月付款详情 — 一页完成。',
  agentNote:'方案价格仅供参考。申请前，Jason 会确认优惠与申请资格。',
  popularTitle:'热门配套',popularIntro:'先选择推荐组合，再按需要增加或删除产品。',popularTiny:'选择配套 → 调整年限、服务与优惠',popularNote:'推荐配套只是起点。加入前，你可为每件产品选择 5/7 年、服务方案与优惠。',
  homeTitle:'你的家电配套',homeIntro:'响应式排列 — 第 3 件及之后的产品会保持整齐对齐。',
  catalogTitle:'选择你的家电',catalogIntro:'产品卡已包含适用的优惠。选择配套查看完整每月付款详情。',priceRef:q1?'指定型号享88%折扣 · 17/12/26 – 31/03/27':'',
  searchPH:'搜索型号或产品…',sortFeatured:'排序：推荐',sortPrice:'最低价格',sortModel:'型号 A–Z',
  shareTitle:'为你挑选的配套',shareText:'以下产品、年限、服务和优惠是根据你的需求预先选择。',editChoice:'修改选择',
  packageTitle:'选择的配套',packageIntro:'配套优惠与付款详情',selectedProducts:'已选产品',paymentNow:'目前月费',budget:'每月预算',
  schedule:'每月付款详情',savings:'总共可省下',contract:'合约总额',askWa:'WhatsApp 咨询 Jason',copyLink:'🔗 打开客户链接',copyPackage:'📋 复制配套文案',clearPackage:'清空配套',removeItem:'移除',itemRemoved:'已从配套移除产品',
  disclaimer:'至少两台组合产品，含减 RM5 的空调。 减 RM5 的空调也算组合产品。搭配任意另一台订阅产品，空调每月共减 RM15。',
  footer:'Jason Yang · 011-5972 6619 · LGM122989<br>产品图片来自所提供的参考资料。须符合条款与条件。',
  comboHelp:'为每件产品选择年限、服务和优惠。加入前会重新计算配套价格。',comboEstimate:'首月预计月费',comboAdd:'加入整套配套',
  choosePlan:'1. 选择方案',choosePromo:'2. 选择优惠',outright:'直接购买',oneTime:'一次性付款',noService:'无服务',qty:'数量',copy:'复制文案',copyTitle:'复制所选方案与优惠的文案',addPackage:'加入配套',
  outOfStock:'缺货',all:'全部',allPlans:'全部方案',years:'年',month:'月',months:'个月',from:'每月低至',viewPlans:'查看方案',currentSelection:'查看方案',availableLateNov:'预计2026年11月底推出',orderRestocking:'开放预订 · 预计下周补货',orderConfirm:'开放预订 · 送货时间有待确认',
  noProducts:'尚未选择产品。',startAppliance:'从一件家电开始',startAppliance2:'从下方选择产品，建立你的家电配套。',
  productSelected:'件产品已选择',unit:'件',model:'型号',standard:'标准价',period:'年限',service:'服务',promotion:'优惠',
  notAvailable:'暂不可用',chooseCustomize:'选择并调整',standardPlanFrom:'标准方案起',canCustomize:'可更改年限/服务/优惠',
  comboNeed2:'至少两台组合产品，含减 RM5 的空调。',
  addedPackage:'已加入配套',comboAdded:'已加入配套',comboNeedAnother:'请再加入一台组合产品或减 RM5 的空调。',
  promoStandard:'标准价格',promoHalf9:'首9个月享有50%折扣',promoCombo10:'RM10 OFF 组合优惠',promoOctober:'10 月 / Evergreen 优惠 · Jason 确认',
  promoStandardDesc:'没有首期折扣。',promoHalf9Desc:'⚠︎ 不可与 RM10 OFF combo 优惠同时使用。',promoCombo10Desc:'至少选购 2 台（相同或不同型号）。⚠︎ 不可与 50% OFF 优惠同时使用。',promoOctoberDesc:'新品资料确认有 10 月及 Evergreen 优惠，但没有注明折扣金额/期限。Jason 会确认当前优惠。',
  comboInactive:'尚未生效（需 2 件 combo 产品）',monthWord:'第',notActiveAdd:'请再加入一台组合产品或减 RM5 的空调。',
  withinBudget:'每月比预算少 {amount}',overBudget:'每月超出预算 {amount}',buildToCompare:'先建立配套以比较预算。',
  addFirst:'请先加入产品再生成客户链接。',linkCopied:'客户链接已复制',linkCopiedFallback:'短链接服务暂不可用，已复制完整链接',shortLinkUnavailable:'此配套链接暂不可用，请向 Jason 索取新链接。',copyLinkPrompt:'复制此客户链接',packageCleared:'配套已清空',
  copyDone:'文案已复制',copyFail:'复制此文案',packageMsgTitle:'✨ *您的 LG Subscribe 精选配套*',packageMsgItemPay:'月费',packageMsgSchedule:'💳 *配套每月付款详情：*',packageMsgSavings:'🎉 *总共节省*',packageMsgLink:'🔗 *查看产品图片与配套详情：*',packageMsgCTA:'有兴趣？欢迎 WhatsApp Jason：011-5972 6619 😊',packageMsgNote:'价格与促销资格以最终确认为准。须符合条款与条件。',packageMsgCopied:'配套文案已复制',packageMsgCopyPrompt:'复制此配套文案',waIntro:'Hi Jason，我对以下 LG Subscribe 配套有兴趣：',estimateNow:'目前预计',
  catAircond:'空调',catLaundry:'洗衣家电',catFridge:'冰箱',catAP:'空气净化器',catWP:'净水器',catTV:'电视',catDishwasher:'洗碗机',
  svcLaundryRV6:'每6个月上门服务一次',svcLaundryRegularDetail:'每6个月上门服务一次（每年2次）',svcLaundryCombinedDetail:'每6个月寄送自助保养套件 + 每12个月上门服务',svcRV:'定期上门服务',svcRV1:'每12个月上门服务一次',svcRV2:'每6个月上门服务一次',svcRV2Y:'每24个月上门服务一次',svcSS:'自行保养',svcCM:'组合保养',svcSub:'订阅方案',
  copyHeadline:'✨ LG Subscribe — {name}',copyModel:'型号：{code}',copyPlan:'{years} 年方案 · {service}',copyNormal:'原价：{price}/月',
  copyHalf9:'🔥 首9个月享有50%折扣：{promo}/月\n第 10–{end} 个月：{normal}/月',
  copyCombo:'🎁 RM10 OFF 组合优惠：{promo}/月\n*至少两台组合产品，含减 RM5 的空调。',
  copyStandard:'💳 月费：{normal}/月',copyOctober:'🎉 可享 10 月 / Evergreen 优惠。当前优惠价格由 Jason 确认。',
  copyPackageIncludes:'配套包括：',copyDelivery:'🚚 免费送货及基本安装',copyServiceLine:'🛠️ 服务：{service}',copyCmKit:'✅️ 每6个月免费配送自助保养套件',copyCmVisit:'✅️ 每12个月上门服务一次',copyWpFilter:'✅️ 每6个月配送更换滤芯',svcWaterRegularDetail:'每6个月上门服务一次',svcWaterSelfDetail:'每6个月配送滤芯供客户自行更换',svcWaterCombinedDetail:'每6个月配送更换滤芯 + 每12个月上门服务一次',svcAirRegularDetail:'每12个月上门服务一次',svcAirSelfDetail:'每12个月配送滤网供客户自行更换',copyCTA:'要我帮你选择适合的配套吗？😊\nWhatsApp Jason：011-5972 6619',
  combo_setA_name:'凉爽 + 保鲜',combo_setA_desc:'1.0HP 空调 + 493L 冰箱',combo_setB_name:'保鲜 + 洗衣',combo_setB_desc:'493L 冰箱 + 12kg 洗衣机',combo_setC_name:'凉爽 + 洗衣',combo_setC_desc:'1.0HP 空调 + 12kg 洗衣机',combo_setD_name:'全屋三件套',combo_setD_desc:'空调 + 冰箱 + 洗衣机',combo_setE_name:'洗衣双组合',combo_setE_desc:'12kg 洗衣机 + 10kg 烘干机'
}};
let currentLang=(()=>{const q=new URL(location.href).searchParams.get('lang');const s=q||localStorage.getItem('lg-bmh-lang')||'ms';return ['ms','en','zh'].includes(s)?s:'ms';})();
function tr(key,vars={}){let s=(I18N[currentLang]&&I18N[currentLang][key])??I18N.en[key]??key;for(const[k,v]of Object.entries(vars))s=String(s).replaceAll('{'+k+'}',String(v));return s;}
function categoryLabel(c){return c==='Aircond'?tr('catAircond'):c==='Laundry'?tr('catLaundry'):c==='Fridge'?tr('catFridge'):c==='Air Purifier'?tr('catAP'):c==='Water Purifier'?tr('catWP'):c==='TV'?tr('catTV'):c==='Dishwasher'?tr('catDishwasher'):c;}
function serviceLabel(s){return s==='Regular Visit 1x/year'?tr('svcRV1'):s==='Regular Visit 2x/year'?tr('svcRV2'):s==='Regular Visit every 2 years'?tr('svcRV2Y'):s==='Regular Visit 6M'?tr('svcLaundryRV6'):s==='Regular Visit'?tr('svcRV'):s==='Self-Service'?tr('svcSS'):s==='Combine Maintenance'?tr('svcCM'):s==='Subscription'?tr('svcSub'):s;}
function serviceDetail(product,plan){
   if(!product||!plan)return '';
   if(product.id==='tv-stanbyme2max')return currentLang==='zh'?'每24个月更换电池一次':currentLang==='en'?'Battery replacement every 24 months':'Penggantian bateri setiap 24 bulan';
   if(product.category==='Laundry')return plan.service==='Regular Visit 6M'?tr('svcLaundryRegularDetail'):plan.service==='Combine Maintenance'?tr('svcLaundryCombinedDetail'):'';
   if(product.category==='Water Purifier')return plan.service==='Self-Service'?tr('svcWaterSelfDetail'):plan.service==='Regular Visit'?tr('svcWaterRegularDetail'):plan.service==='Combine Maintenance'?tr('svcWaterCombinedDetail'):'';
   if(product.category==='Air Purifier')return plan.service==='Self-Service'?tr('svcAirSelfDetail'):plan.service==='Regular Visit'?tr('svcAirRegularDetail'):'';
   return '';
 }
function promoLabelById(id,fallback=''){return id==='standard'?tr('promoStandard'):id==='half9'?tr('promoHalf9'):id==='half12'?(currentLang==='zh'?'首12个月 50% OFF':currentLang==='en'?'50% OFF 12 months':'50% OFF 12 bulan'):id==='combo10'?tr('promoCombo10'):id==='octevergreen'?tr('promoOctober'):id==='dw99'?tr('promoDw99'):fallback;}
function promoDescById(id,fallback=''){return id==='half9'?tr('promoHalf9Desc'):id==='half12'?(currentLang==='zh'?'首12个月享有 50% 折扣，不可与 RM10 OFF combo 叠加。':currentLang==='en'?'50% OFF for the first 12 months. Cannot combine with RM10 OFF combo on the same item.':'50% OFF untuk 12 bulan pertama. Tidak boleh digabungkan dengan RM10 OFF combo pada item yang sama.'):id==='combo10'?tr('promoCombo10Desc'):id==='octevergreen'?tr('promoOctoberDesc'):id==='dw99'?tr('promoDw99Desc'):(fallback||tr('promoStandardDesc'));}
function promoLocalized(p,field){
  if(!p)return'';
  const k=currentLang==='zh'?field+'Zh':currentLang==='en'?field+'En':field+'Ms';
  return p[k]??p[field]??'';
}
function promoLabel(p){return revised&&['half9','half12'].includes(p?.id)?promoLabelById(p.id)+' · ≤ 31/12/26': promoLabelById(p?.id||'',promoLocalized(p,'label'));}
function promoDescription(p){return promoDescById(p?.id||'',promoLocalized(p,'description'));}
function promoIsLive(p){
  if(!p||p.id==='standard')return true;
  // Quote upcoming November offers now; application validity remains on each offer.
  const now=Math.max(Date.now(),new Date('2026-11-01T00:00:00+08:00').getTime());
  if(p.validFrom&&now<new Date(p.validFrom+'T00:00:00+08:00').getTime())return false;
  if(p.validTo&&now>new Date(p.validTo+'T23:59:59+08:00').getTime())return false;
  return true;
}
function livePromos(product,plan=product?.plans?.[0]){
  if(revised)return campaignOffers(product,plan);
  const live=(product?.promos||[]).filter(p=>promoIsLive(p));
  const hasLiveHalf12=live.some(p=>p.type==='percent'&&Number(p.value)===50&&Number(p.months)===12);
  let out=live.filter(p=>!(hasLiveHalf12&&p.type==='percent'&&Number(p.value)===50&&Number(p.months)===9));
  if(!product.explicitPromosOnly&&!hasLiveHalf12&&!out.some(p=>p.type==='percent'&&Number(p.value)===50&&Number(p.months)===9)){
    const stdIndex=out.findIndex(p=>p.id==='standard');
    const half9={...DEFAULT_HALF9_PROMO};
    if(stdIndex>=0)out.splice(stdIndex+1,0,half9);else out.unshift(half9);
  }
  return out;
}
function defaultQuotePromo(product,plan){
  const offers=livePromos(product,plan);
  if(revised)return offers.find(x=>['dual88','fest14','washerOff','wave','half9','half12','stanbyLaunch119'].includes(x.id))?.id||offers.find(x=>x.id==='standard')?.id||offers[0]?.id||'standard';
  if(product.defaultPromoId && offers.some(p=>p.id===product.defaultPromoId)) return product.defaultPromoId;
  return offers.find(p=>p.id==='laundry150'&&!p.bundleProductId)?.id
    ||offers.find(p=>p.id==='half12')?.id
    ||offers.find(p=>['rm20nov','rm5nov'].includes(p.id))?.id
    ||'standard';
}
function promoObj(product,id,plan){return livePromos(product,plan).find(p=>p.id===id)||{id:'standard',type:'none'};}
function promoPrice(product,plan,promoId,month,{comboActive=true,pairActive=true,specialComboActive=false,artcoolWasherBonus=false}={}){
  let m=Number(plan?.monthly)||0;const p=promoObj(product,promoId,plan);
  const within=!p.months||month<=Number(p.months);
  if(p.type==='percent'&&within){
    const unitPrice=m*(1-(Number(p.value)||0)/100);
    m=p.roundUp?Math.ceil(unitPrice):Math.round(unitPrice);
  }
  if(p.type==='fixed'&&within){
    if(p.id==='wave')return Math.max(0,m-p.value-(specialComboActive?10:0));
    if(['tv15nov','rac15nov'].includes(p.id)&&!specialComboActive)return m;
    if(p.id==='combo10'&&!comboActive)return m;
    if(p.id==='airpair15'&&!pairActive)return m;
    m=Math.max(0,m-(Number(p.value)||0));
    // November Double Match: extra RM5 applies only to the ARTCOOL when
    // both it and a selected 20kg/22kg washer use RM10 OFF combo.
    if(p.id==='combo10'&&comboActive&&artcoolWasherBonus&&product?.id==='ac6')m=Math.max(0,m-5);
  }
  if(p.type==='fixedMonthly'&&within)m=Number(p.value)||m;
  return m;
}
function comboName(p){const k='combo_'+p.id+'_name';return I18N[currentLang]?.[k]??I18N.en?.[k]??p.name;}
function comboDesc(p){const k='combo_'+p.id+'_desc';return I18N[currentLang]?.[k]??I18N.en?.[k]??p.desc;}
function applyI18n(){

  document.documentElement.lang=currentLang==='zh'?'zh-CN':currentLang==='ms'?'ms-MY':'en';
  document.querySelectorAll('[data-i18n]').forEach(e=>{e.textContent=tr(e.dataset.i18n);});
  document.querySelectorAll('[data-i18n-html]').forEach(e=>{e.innerHTML=tr(e.dataset.i18nHtml);});
  document.querySelectorAll('[data-i18n-placeholder]').forEach(e=>{e.placeholder=tr(e.dataset.i18nPlaceholder);});
  if($('langSelect'))$('langSelect').value=currentLang;if($('copyCopyBtn'))$('copyCopyBtn').title=tr('copyTitle');
}
function setLanguage(lang){
  if(!['ms','en','zh'].includes(lang))return;
  currentLang=lang;localStorage.setItem('lg-bmh-lang',lang);
  const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState({},'',u);
  applyI18n();renderCats();renderComboMenu();renderProducts();renderCart();
  if($('modal')?.open&&activeProduct){renderPlans();renderPromos();}
  if($('comboModal')?.open&&comboDraft.length)renderComboRefine();
  window.dispatchEvent(new CustomEvent('lg-language-change',{detail:{lang}}));
}
window.LG_I18N_T=(key,vars)=>tr(key,vars);window.LG_CURRENT_LANG=()=>currentLang;

let activeCat='All',activeLaundryType='All',activeAirType='All',activeFridgeType='All',activeYears='All',cart=[],activeProduct=null,chosenPlan=null,chosenPromo='standard',submissionRows=null,activeComboPreset=null,comboDraft=[];
const $=id=>document.getElementById(id);
const money=n=>'RM'+Math.max(0,Math.round(Number(n)||0)).toLocaleString('en-MY');
const baseCode=s=>{
  let x=String(s||'').split('.')[0].toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(x.startsWith('S3NQ')) x='S3Q'+x.slice(4);
  return x;
};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
const plansForYears=p=>(p?.plans||[]).filter(plan=>activeYears==='All'||String(plan.years)===activeYears);
const minPrice=p=>{const plans=plansForYears(p);return plans.length?Math.min(...plans.map(x=>Number(x.monthly)||999999)):Infinity;};
// Customer catalog does not fetch stock. Submission restriction checks use status-only data.
const STATIC_BLOCKED_BASES=new Set(['FV1209D4W']);
// Owner-approved availability overrides for the customer showroom.
const ORDER_ENABLED_BASES=new Set(['AS30GGW10','VD-H9066WSR','S3-Q12JARPA'].map(baseCode));
function stopSubmission(product){
 if(product?.orderFrom && Date.now()<new Date(product.orderFrom+'T00:00:00+08:00').getTime())return true;
 const code=baseCode(product?.code);
 if(ORDER_ENABLED_BASES.has(code))return false;
 if(!submissionRows)return STATIC_BLOCKED_BASES.has(code);
 const exact=submissionRows.filter(x=>baseCode(x.model_code)===code);
 const matched=exact.length?exact:submissionRows.filter(x=>{
   const candidate=baseCode(x.model_code);
   return Math.min(candidate.length,code.length)>=6&&(candidate.startsWith(code)||code.startsWith(candidate));
 });
 if(!matched.length)return STATIC_BLOCKED_BASES.has(code);
 return matched.every(x=>/stop|pause/i.test(String(x.submission_status||'')));
}
const icon=p=>icons[p.category]||'LG';
function fridgeVisual(p){
  const models = ['GN-F452PQAK','GC-B257KLJR','GC-J257SQNW','GV-K25FFGER','GC-G22FFQAB','GXJB18JBQRC'];
  const code = (p.code || '').split('.')[0];
  if(p.category !== 'Fridge' || (!models.includes(code) && !p.openImageUrl)) return visual(p);
  return '<div class="fridge-views" data-model="'+code+'"><div class="fridge-view">'+visual(p)+'</div><div class="fridge-view"><img loading="lazy" decoding="async" src="'+esc(p.openImageUrl || './images/'+code.toLowerCase()+'-open.svg')+'" alt="'+esc(p.code)+' — open-door interior"></div></div>';
}
function visual(p){
  if(p.bundleItems)return '<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;gap:4px">'+p.bundleItems.map(id=>{const child=CATALOG.find(x=>x.id===id);return child?'<div style="width:48%;height:100%;display:flex;align-items:center;justify-content:center">'+visual(child)+'</div>':'';}).join('')+'</div>';
  const src=p.imageData||p.imageUrl||'',fallback=p.fallbackImageUrl||'';
  if(!src)return '<div class="generic-icon">'+icon(p)+'</div>';
  const onerr=fallback
    ?"if(!this.dataset.fallback){this.dataset.fallback='1';this.src='"+fallback.replace(/'/g,"&#39;")+"';}else{this.style.display='none';this.nextElementSibling.style.display='grid';}"
    :"this.style.display='none';this.nextElementSibling.style.display='grid';";
  return '<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+src+'" alt="'+esc(p.name)+'" onerror="'+onerr+'"><div class="generic-icon" style="display:none">'+icon(p)+'</div>';
}
function comboPresetData(preset){
  const items=preset.items.map(x=>{const product=CATALOG.find(p=>p.id===x.id);if(!product)return null;return{product,plan:product.plans[x.plan]||product.plans[0]};}).filter(Boolean);
  const monthly=items.reduce((sum,x)=>sum+promoPrice(x.product,x.plan,x.product.bundleItems?'laundry150':'standard',1),0);
  const blocked=items.some(x=>stopSubmission(x.product));
  return{items,monthly,blocked};
}
function renderComboMenu(){
  const el=$('comboMenu');if(!el)return;
  el.innerHTML=COMBO_PRESETS.map(p=>{
    const d=comboPresetData(p);
    const pics=d.items.map(x=>'<div class="combo-thumb">'+visual(x.product)+'</div>').join('');
    return '<article class="combo-card '+(d.blocked?'disabled':'')+'">'+
      '<div class="combo-tag">'+esc(p.tag)+'</div>'+
      '<div class="combo-pics">'+pics+'</div>'+
      '<h3>'+esc(comboName(p))+'</h3>'+
      '<p>'+esc(comboDesc(p))+'</p>'+
      '<div class="combo-price"><span>RM</span><b>'+Math.round(d.monthly)+'</b><em>/'+esc(tr('month'))+'</em></div>'+
      '<small>'+esc(p.id==='setF'?'5Y · Combine Maintenance':tr('standardPlanFrom'))+' · '+d.items.reduce((n,x)=>n+(x.product.bundleItems?.length||1),0)+' · '+esc(tr('canCustomize'))+'</small>'+
      '<button class="combo-pick" data-combo="'+p.id+'" '+(d.blocked?'disabled':'')+'>'+esc(d.blocked?tr('notAvailable'):tr('chooseCustomize'))+'</button>'+
    '</article>';
  }).join('');
  el.querySelectorAll('.combo-pick:not(:disabled)').forEach(b=>b.onclick=()=>openComboRefine(b.dataset.combo));
}
function comboPlanFor(d){
  return d.product.plans.find(p=>Number(p.years)===Number(d.years)&&p.service===d.service)
    || d.product.plans.find(p=>Number(p.years)===Number(d.years))
    || d.product.plans[0];
}
function comboEligibleDraft(){
  return comboUnitCount(cart)+comboUnitCount(comboDraft)>=2;
}
function comboDraftPairEligible(item){
  const target=String(item?.product?.pairPromoWith||'').split('.')[0].toUpperCase();
  if(!target)return true;
  return comboDraft.some(x=>String(x.product?.code||'').split('.')[0].toUpperCase()===target)
    || cart.some(x=>String(x.product?.code||'').split('.')[0].toUpperCase()===target);
}
function isArtcoolWasherCombo(item,items){
  if(item?.product?.id!=='ac6'||item.promo!=='combo10'||item.plan?.outright)return false;
  if(!promoIsLive({validFrom:'2026-11-01',validTo:'2026-11-30'}))return false;
  return items.some(x=>
    ['lau3','lau4'].includes(x.product?.id)&&x.promo==='combo10'&&!x.plan?.outright&&
    (Number(x.qty)||1)>=1
  );
}
function artcoolBonusText(){
  return currentLang==='zh'
    ?'与指定20kg或22kg洗衣机一起选择 RM10 OFF combo，ARTCOOL自动额外减RM5/月（合计RM15/月）。不可与50%优惠叠加。'
    :currentLang==='en'
    ?'Choose RM10 OFF combo on both this ARTCOOL and an eligible 20kg/22kg washer for an automatic extra RM5/month OFF ARTCOOL (RM15 total). Cannot stack with 50% OFF.'
    :'Pilih RM10 OFF combo pada ARTCOOL dan mesin basuh 20kg/22kg yang layak untuk tambahan RM5 OFF/bulan secara automatik pada ARTCOOL (jumlah RM15 OFF). Tidak digabungkan dengan 50% OFF.';
}
function comboDraftMonthly(item,month=1){
  const plan=comboPlanFor(item);
  return promoPrice(item.product,plan,item.promo,month,{comboActive:comboEligibleDraft(),pairActive:comboDraftPairEligible(item),specialComboActive:specialComboEligible(item,[...cart,...comboDraft]),artcoolWasherBonus:isArtcoolWasherCombo(item,[...cart,...comboDraft])});
}
function openComboRefine(id){
  const preset=COMBO_PRESETS.find(x=>x.id===id);if(!preset)return;
  const d=comboPresetData(preset);
  if(d.blocked)return toast(tr('notAvailable'));
  activeComboPreset=preset;
  comboDraft=d.items.map(x=>({product:x.product,years:Number(x.plan.years),service:x.plan.service,promo:defaultQuotePromo(x.product,x.plan)}));
  $('comboModalTag').textContent=preset.tag;
  $('comboModalTitle').textContent=comboName(preset);
  $('comboModalSub').textContent=comboDesc(preset);
  renderComboRefine();
  $('comboModal').showModal();
}
window.closeComboModal=()=>{$('comboModal').close();activeComboPreset=null;comboDraft=[];};
function renderComboRefine(){
  const el=$('comboRefineItems');if(!el)return;
  el.innerHTML=comboDraft.map((d,i)=>{
    const years=[...new Set(d.product.plans.map(p=>Number(p.years)))].sort((a,b)=>a-b);
    if(!years.includes(Number(d.years)))d.years=years[0];
    const services=[...new Set(d.product.plans.filter(p=>Number(p.years)===Number(d.years)).map(p=>p.service))];
    if(!services.includes(d.service))d.service=services[0];
    const plan=comboPlanFor(d);
    if(!livePromos(d.product,plan).some(p=>p.id===d.promo))d.promo=defaultQuotePromo(d.product,plan);
    return '<article class="combo-refine-card">'+
      '<div class="combo-refine-product"><div class="combo-refine-img">'+visual(d.product)+'</div><div><b>'+esc(d.product.code)+'</b><span>'+esc(d.product.name)+'</span><strong>'+money(plan.monthly)+'/'+esc(tr('month'))+' '+esc(tr('standard'))+'</strong></div></div>'+
      '<div class="combo-refine-fields">'+
        '<label>'+esc(tr('period'))+'<select class="select combo-years" data-i="'+i+'">'+years.map(y=>'<option value="'+y+'" '+(Number(d.years)===y?'selected':'')+'>'+y+' '+esc(tr('years'))+'</option>').join('')+'</select></label>'+
        '<label>'+esc(tr('service'))+'<select class="select combo-service" data-i="'+i+'">'+services.map(v=>'<option value="'+esc(v)+'" '+(d.service===v?'selected':'')+'>'+esc(serviceLabel(v))+'</option>').join('')+'</select></label>'+
        '<label>'+esc(tr('promotion'))+'<select class="select combo-promo" data-i="'+i+'">'+livePromos(d.product,plan).map(p=>'<option value="'+p.id+'" '+(d.promo===p.id?'selected':'')+'>'+esc(promoLabel(p))+'</option>').join('')+'</select></label>'+
      '</div>'+
    '</article>';
  }).join('');
  el.querySelectorAll('.combo-years').forEach(x=>x.onchange=()=>{
    const i=Number(x.dataset.i),d=comboDraft[i];d.years=Number(x.value);
    const services=d.product.plans.filter(p=>Number(p.years)===d.years).map(p=>p.service);
    d.service=services[0];renderComboRefine();
  });
  el.querySelectorAll('.combo-service').forEach(x=>x.onchange=()=>{comboDraft[Number(x.dataset.i)].service=x.value;updateComboRefineSummary();});
  el.querySelectorAll('.combo-promo').forEach(x=>x.onchange=()=>{comboDraft[Number(x.dataset.i)].promo=x.value;updateComboRefineSummary();});
  updateComboRefineSummary();
}
function updateComboRefineSummary(){
  const comboCount=comboUnitCount(comboDraft);
  const combinedComboCount=comboUnitCount(cart)+comboCount;
  const err=comboDraft.some(x=>x.promo==="combo10")&&combinedComboCount<2?tr('comboNeed2'):'';
  $('comboRefineError').textContent=err;
  $('comboRefineError').classList.toggle('show',!!err);
  const total=comboDraft.reduce((a,x)=>a+comboDraftMonthly(x,1),0);
  $('comboRefineMonthly').textContent=money(total);
  $('comboAddBtn').disabled=!!err;
}
function addRefinedCombo(){
  if(!activeComboPreset||!comboDraft.length)return;
  const draftComboCount=comboUnitCount(comboDraft);
  if(comboDraft.some(x=>x.promo==="combo10")&&comboUnitCount(cart)+draftComboCount<2){updateComboRefineSummary();return;}
  const seed=Date.now();
  cart.push(...comboDraft.map((d,i)=>({key:seed+i+Math.random(),product:d.product,plan:{...comboPlanFor(d)},promo:d.promo,qty:1})));
  const name=comboName(activeComboPreset);
  closeComboModal();renderCart();scrollToPackage();toast(name+' '+tr('comboAdded'));
}
function renderYearFilters(){
 const container=$('yearFilter');
 if(!container)return;
 const options=[{years:'All',label:tr('allPlans')},{years:'5',label:'5 '+tr('years')},{years:'7',label:'7 '+tr('years')}];
 container.innerHTML=options.map(o=>'<button type="button" class="year-filter-btn '+(activeYears===o.years?'active':'')+'" data-years="'+o.years+'" aria-pressed="'+(activeYears===o.years)+'">'+esc(o.label)+'</button>').join('');
 container.querySelectorAll('button').forEach(b=>b.onclick=()=>{activeYears=b.dataset.years;renderYearFilters();renderProducts();});
}
const LAUNDRY_TYPES=['WashTower','2-in-1 W&D','Top Loader','Front Loader','Dryer'];
function laundryType(product){
  if(product.category!=='Laundry')return '';
  if(/WashTower/i.test(product.name))return 'WashTower';
  if(/2-in-1/i.test(product.name))return '2-in-1 W&D';
  if(/Top Load/i.test(product.name))return 'Top Loader';
  if(/Front Load/i.test(product.name))return 'Front Loader';
  if(/^Dryer\b/i.test(product.name))return 'Dryer';
  return '';
}
function renderLaundryFilters(){
  const container=$('laundryFilter');
  if(!container)return;
  container.hidden=activeCat!=='Laundry';
  if(container.hidden){container.innerHTML='';return;}
  container.innerHTML=['All',...LAUNDRY_TYPES].map(type=>'<button type="button" class="cat '+(activeLaundryType===type?'active':'')+'" data-laundry="'+esc(type)+'" aria-pressed="'+(activeLaundryType===type)+'">'+esc(type==='All'?tr('all'):({'2-in-1 W&D':'2-in-1','Top Loader':'Top Load','Front Loader':'Front Load'}[type]||type))+'</button>').join('');
  container.querySelectorAll('button').forEach(b=>b.onclick=()=>{activeLaundryType=b.dataset.laundry;renderLaundryFilters();renderProducts();});
}
const AIR_TYPES=[{id:'DUALCOOL',label:'⚪️ DUALCOOL'},{id:'ARTCOOL',label:'⚫️ ARTCOOL'},{id:'DUALCOOL AI',label:'🤖 DUALCOOL AI'}];
function airType(product){
  if(product.category!=='Aircond')return '';
  if(/DUALCOOL AI/i.test(product.name))return 'DUALCOOL AI';
  if(/ARTCOOL/i.test(product.name))return 'ARTCOOL';
  if(/DUALCOOL/i.test(product.name))return 'DUALCOOL';
  return '';
}
function renderAirFilters(){
  const container=$('airFilter');
  if(!container)return;
  container.hidden=activeCat!=='Aircond';
  if(container.hidden){container.innerHTML='';return;}
  container.innerHTML=[{id:'All',label:tr('all')},...AIR_TYPES].map(type=>'<button type="button" class="cat '+(activeAirType===type.id?'active':'')+'" data-air="'+esc(type.id)+'" aria-pressed="'+(activeAirType===type.id)+'">'+esc(type.label)+'</button>').join('');
  container.querySelectorAll('button').forEach(b=>b.onclick=()=>{activeAirType=b.dataset.air;renderAirFilters();renderProducts();});
}
const FRIDGE_TYPES=['Top Freezer','Side-by-Side','Multi-Door','InstaView'];
function fridgeType(product){
  if(product.category!=='Fridge')return '';
  return FRIDGE_TYPES.find(type=>product.name.toLowerCase().includes(type.toLowerCase()))||'';
}
function renderFridgeFilters(){
  const container=$('fridgeFilter');
  if(!container)return;
  container.hidden=activeCat!=='Fridge';
  if(container.hidden){container.innerHTML='';return;}
  container.innerHTML=['All',...FRIDGE_TYPES].map(type=>'<button type="button" class="cat '+(activeFridgeType===type?'active':'')+'" data-fridge="'+esc(type)+'" aria-pressed="'+(activeFridgeType===type)+'">'+esc(type==='All'?tr('all'):type)+'</button>').join('');
  container.querySelectorAll('button').forEach(b=>b.onclick=()=>{activeFridgeType=b.dataset.fridge;renderFridgeFilters();renderProducts();});
}
function categoryGraphic(category){
  const drawings={
    All:'<rect x="9" y="9" width="19" height="19" rx="1"/><rect x="36" y="9" width="19" height="19" rx="1"/><rect x="9" y="36" width="19" height="19" rx="1"/><rect x="36" y="36" width="19" height="19" rx="1"/>',
    Aircond:'<rect x="5" y="19" width="54" height="26" rx="3"/><path d="M5 37h54M11 45v-5h42v5M47 29h7M47 33h7"/>',
    Laundry:'<rect x="12" y="5" width="40" height="54" rx="3"/><path d="M12 17h40"/><circle cx="32" cy="11" r="1"/><circle cx="32" cy="37" r="15"/><path d="M31 28c-9 1-10 12-3 16s15-3 11-9-10-4-9 1 6 4 5 1"/>',
    Fridge:'<rect x="16" y="4" width="32" height="56" rx="2"/><path d="M32 4v56M16 34h32"/><rect x="36" y="10" width="7" height="18" rx="1"/>',
    'Water Purifier':'<path d="M24 10h-6a6 6 0 0 0-6 6v40a6 6 0 0 0 6 6h28a6 6 0 0 0 6-6V16a6 6 0 0 0-6-6h-6M12 31h16M36 31h16"/><rect x="24" y="4" width="16" height="27" rx="2"/><path d="M28 31v5h8v-5M32 41c-1.5 2-3.4 4.6-3.4 6.2a3.4 3.4 0 0 0 6.8 0c0-1.6-1.9-4.2-3.4-6.2Z"/>',
    'Air Purifier':'<circle cx="32" cy="13" r="8"/><circle cx="32" cy="13" r="4"/><path d="M25 23h14l4 34a2 2 0 0 1-2 2H23a2 2 0 0 1-2-2l4-34ZM23 40h18"/>',
    TV:'<rect x="5" y="9" width="54" height="35" rx="3"/><path d="M25 44v7M39 44v7M20 51h24"/><rect x="5" y="55" width="54" height="4" rx="1"/>',
    Soundbar:'<rect x="5" y="27" width="54" height="12" rx="4"/><circle cx="13" cy="33" r="2"/><circle cx="51" cy="33" r="2"/><path d="M23 33h18"/>',
    Vacuum:'<path d="M32 22v29M27 51h10l9 8H18l9-8ZM28 10h8v12h-8z"/><rect x="25" y="4" width="14" height="8" rx="3"/>',
    Styler:'<rect x="17" y="4" width="30" height="56" rx="2"/><path d="M39 27v9M23 12h18"/>',
    Microwave:'<rect x="5" y="17" width="54" height="32" rx="3"/><rect x="10" y="22" width="34" height="21" rx="1"/><circle cx="52" cy="28" r="2"/><path d="M50 37h4"/>',
    Dishwasher:'<rect x="13" y="5" width="38" height="54" rx="2"/><path d="M13 17h38M25 23h14M20 11h2M26 11h2"/>',
    'Massage Recliner':'<path d="M21 34V15q0-9 9-9h8v29M14 30h9v15h26v9H14V30ZM23 35h20l10 10M20 54v5M44 54v5"/>',
    Monitor:'<rect x="5" y="9" width="54" height="36" rx="3"/><path d="M32 45v10M22 57h20"/>'
  };
  return '<svg class="category-graphic" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(drawings[category]||drawings.All)+'</svg>';
}
function renderCats(){const cats=['All',...new Set(CATALOG.map(x=>x.category))];$('catRow').innerHTML=cats.map(c=>'<button class="cat '+(c===activeCat?'active':'')+'" data-cat="'+esc(c)+'" aria-pressed="'+(c===activeCat)+'">'+categoryGraphic(c)+'<span class="category-label">'+esc(c==='All'?tr('all'):categoryLabel(c))+'</span></button>').join('');$('catRow').querySelectorAll('.cat').forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;activeLaundryType='All';activeAirType='All';activeFridgeType='All';renderCats();renderProducts();});renderYearFilters();renderLaundryFilters();renderAirFilters();renderFridgeFilters();}
function malaysiaToday(){return new Date(Date.now()+8*60*60*1000).toISOString().slice(0,10);}
function isUpcoming(p){return Boolean(p.availableFrom && malaysiaToday()<p.availableFrom);}
function orderNotice(p){if(!p?.availableForOrder)return '';return tr(p.restockNoteUntil&&malaysiaToday()<=p.restockNoteUntil?'orderRestocking':'orderConfirm');}
function matchesProductSearch(product, query){
  const searchable = [product.code, product.name, product.category].join(' ').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  return query.split(/\s+/).every(word=>searchable.includes(word.replace(/[^\p{L}\p{N}]/gu,'')));
}
function visibleProducts(){const q=($('search')?.value||'').trim().toLowerCase(),sort=$('sort')?.value||'featured';let rows=CATALOG.filter(p=>!p.hiddenFromCatalog&&!stopSubmission(p)&&(activeCat==='All'||p.category===activeCat)&&(activeCat!=='Fridge'||activeFridgeType==='All'||fridgeType(p)===activeFridgeType)&&(activeCat!=='Aircond'||activeAirType==='All'||airType(p)===activeAirType)&&(activeCat!=='Laundry'||activeLaundryType==='All'||laundryType(p)===activeLaundryType)&&(activeYears==='All'||plansForYears(p).length>0)&&matchesProductSearch(p,q));if(sort==='price')rows.sort((a,b)=>minPrice(a)-minPrice(b));else if(sort==='model')rows.sort((a,b)=>a.code.localeCompare(b.code));else rows.sort((a,b)=>a.order-b.order);rows.sort((a,b)=>Number(isUpcoming(a))-Number(isUpcoming(b)));return rows;}
function renderProducts(){
 const rows=visibleProducts();
 $('catalogCount').textContent=rows.length+' '+tr('model');
 $('products').innerHTML=rows.map(p=>{
   const pending=!Array.isArray(p.plans)||!p.plans.length;
   const blocked=stopSubmission(p);
   const paused=currentLang==='zh'?'暂停接受订单':currentLang==='en'?'Orders temporarily paused':'Tempahan dihentikan sementara';
   const outrightButton=p.outrightOptions.length?'<button class="addbtn outright-btn" data-id="'+p.id+'" '+(blocked?'disabled':'')+'>'+esc(tr('outright'))+' · '+money(Math.min(...p.outrightOptions.map(o=>o.upfront)))+' · '+esc(tr('oneTime'))+'</button>':'';
   const bestPlan=plansForYears(p).reduce((a,b)=>!a||promoPrice(p,b,defaultQuotePromo(p,b),1)<promoPrice(p,a,defaultQuotePromo(p,a),1)?b:a,null);
   const quotePromo=defaultQuotePromo(p,bestPlan);
   const quoteFrom=pending?0:Math.min(...plansForYears(p).map(plan=>promoPrice(p,plan,quotePromo,1)));
   const offerCaption=quotePromo==='standard'?'':'<small>'+esc(promoLabel(promoObj(p,quotePromo,bestPlan)))+'</small>';
   const priceHtml=pending
     ?'<div class="price pending-price"><div><small>'+esc(tr('pricePending'))+'</small></div></div>'
     :'<div class="price"><div><small>'+esc(tr('from'))+'</small><strong>'+money(quoteFrom)+'</strong><em>/'+esc(tr('month'))+'</em>'+offerCaption+'</div></div>';
   const outOfStock = ['TX2522AT9GR','TV2520SV9KR'].includes(baseCode(p.code));
   return '<article class="product '+(pending?'pricing-pending':'')+'"><div class="pvisual">'+fridgeVisual(p)+'</div><div class="pbody"><div class="pcat">'+esc(categoryLabel(p.category))+'</div><h3>'+esc(p.code)+'</h3><div class="psub">'+esc(p.name)+'</div>'+(outOfStock?'<div><span class="stock-badge">'+esc(tr('outOfStock'))+'</span></div>':'<span class="lifecycle current">'+esc(blocked?paused:orderNotice(p)||tr(isUpcoming(p)?'availableLateNov':'currentSelection'))+'</span>')+''+priceHtml+'<button class="addbtn" data-id="'+p.id+'" '+(pending||blocked?'disabled':'')+'>'+esc(blocked?paused:pending?tr('planPending'):tr('viewPlans'))+'</button>'+outrightButton+'</div></article>';
 }).join('');
 $('products').querySelectorAll('.addbtn:not(:disabled)').forEach(b=>b.onclick=()=>openProduct(b.dataset.id,b.classList.contains('outright-btn')));
}
function allPlans(product){return [...(product?.plans||[]),...(product?.outrightOptions||[])];}
function openProduct(id,outright=false){activeProduct=CATALOG.find(x=>x.id===id);const plans=allPlans(activeProduct);if(!activeProduct||!plans.length||stopSubmission(activeProduct))return;const matching=plansForYears(activeProduct);const quote=defaultQuotePromo(activeProduct,codeOf(activeProduct)==='TV2517DV3B'?matching.find(p=>p.years===5&&p.service==='Combine Maintenance'):undefined);chosenPlan=(outright?plans.find(p=>p.outright):null)||(activeYears==='All'&&!revised?plans.find(p=>!p.outright):matching.reduce((best,p)=>!best||promoPrice(activeProduct,p,quote,1)<promoPrice(activeProduct,best,quote,1)?p:best,null))||plans[0];chosenPromo=outright?'standard':quote;$('qtyInput').value=1;$('modalModel').textContent=activeProduct.code;$('modalSub').textContent=activeProduct.name+(orderNotice(activeProduct)?' · '+orderNotice(activeProduct):'');renderPlans();renderPromos();$('modalAdd').disabled=stopSubmission(activeProduct);$('modal').showModal();}
window.closeModal=()=>$('modal').close();
window.stepQty=d=>{const q=$('qtyInput');q.value=Math.max(1,Math.min(9,(Number(q.value)||1)+d));renderSelectionPreview();};
function renderPlans(){
  const pick = (ms, en, zh) => ({ms, en, zh})[currentLang] ?? ms;
  const plans=allPlans(activeProduct);
  const groups = new Map();
  plans.forEach((plan, index) => {
    const term = plan.outright ? 'outright' : Number(plan.years);
    if (!groups.has(term)) groups.set(term, []);
    groups.get(term).push([plan, index]);
  });
  $('planGrid').innerHTML=[...groups.values()].map(group =>
    '<div class="plan-row">' + group.map(([p,i])=>{
    const badge=p.outright?'cash.png':Number(p.years)===7?'seven-year.jpg':Number(p.years)===5?'five-year.jpg':null;
    const selectionIcon=badge?'<img class="plan-type-icon" src="./assets/plan-icons/'+badge+'" alt="" aria-hidden="true" width="44" height="44">':'';
    if(p.outright)return '<button class="plan-card '+(p===chosenPlan?'active':'')+'" aria-pressed="'+(p===chosenPlan)+'" data-i="'+i+'">'+selectionIcon+'<b>'+esc(tr('outright'))+'</b><span>'+esc(serviceLabel(p.service))+'</span><strong>'+money(p.upfront)+' · '+esc(tr('oneTime'))+'</strong></button>';
    const frequency = {'Regular Visit 1x/year': 12, 'Regular Visit 2x/year': 6,
      'Regular Visit every 2 years': 24, 'Regular Visit 6M': 6}[p.service];
    const service = frequency ? pick('Regular Visit', 'Regular Visit', '定期上门服务') : serviceLabel(p.service);
    const cadence = frequency ? pick('👨🏻‍🔧 Servis Setiap '+frequency+' bulan',
      '👨🏻‍🔧 Service every '+frequency+' months', '👨🏻‍🔧 每'+frequency+'个月上门服务') : serviceDetail(activeProduct,p);
    return '<button class="plan-card '+(p===chosenPlan?'active':'')+'" aria-pressed="'+(p===chosenPlan)+'" data-i="'+i+'">'+selectionIcon+'<b>'+p.years+' '+esc(tr('years'))+'</b><span>'+esc(service)+'</span>'+(cadence?'<small class="service-cadence">'+esc(cadence)+'</small>':'')+'<strong>'+money(p.monthly)+'/'+esc(tr('month'))+'</strong></button>';
  }).join('') + '</div>').join('');
  $('planGrid').querySelectorAll('.plan-card').forEach(b=>b.onclick=()=>{chosenPlan=plans[Number(b.dataset.i)];if(chosenPlan.outright||(chosenPromo==='laundry150'&&chosenPlan.service!=='Combine Maintenance'))chosenPromo='standard';renderPlans();renderPromos();});
}
function novemberGiftText(){const texts={"ms": "🎁 Double Match + TV 65″ percuma: minimum 2 unit baharu daripada F2520SNEKR, TX2522AT9GR atau S3-Q24K2RPA (2 washer, 2 aircond atau 1+1). Mohon 1–30 Nov 2026; pemasangan 1 Nov–15 Dis 2026. Hadiah dijadual dihantar akhir Jan 2027. Satu hadiah bagi setiap ID pelanggan; tertakluk stok semasa pemasangan, siapa cepat dia dapat. Tiada penggantian jika habis stok. Jason akan sahkan kelayakan.", "en": "🎁 Double Match + free 65″ LG UHD AI TV: minimum 2 new units from F2520SNEKR, TX2522AT9GR or S3-Q24K2RPA (2 washers, 2 air conditioners or 1+1). Apply 1–30 Nov 2026; install 1 Nov–15 Dec 2026. Gift delivery scheduled for end-Jan 2027. One gift per Customer ID; first come, first served subject to stock at installation. No replacement if unavailable. Jason will confirm eligibility.", "zh": "🎁 Double Match赠送65英寸LG UHD AI电视：选购至少2台全新F2520SNEKR、TX2522AT9GR或S3-Q24K2RPA（2台洗衣机、2台冷气或各1台）。2026年11月1–30日申请，11月1日至12月15日完成安装。赠品预计2027年1月底送达。每个客户ID限一份，以安装时库存为准，先到先得，送完无替代。资格由Jason确认。"};return texts[currentLang]||texts.en;}
function doubleMatchCartEligible(){
  return cart.reduce((count,item)=>count+(
    !item.plan?.outright&&item.product?.doubleMatchEligible&&
    promoIsLive({validFrom:item.product.doubleMatchValidFrom,validTo:item.product.doubleMatchValidTo})
      ?Math.max(1,Math.floor(Number(item.qty)||1)):0),0)>=2;
}
function novemberGiftCartText(){
  const texts={
    ms:'🎁 Pakej ini mengandungi 2 unit model yang layak untuk kempen Double Match + TV LG 65″ percuma. Hadiah tertakluk pada syarat kempen, stok semasa pemasangan dan pengesahan Jason.',
    en:'🎁 This package contains 2 eligible Double Match models for the free LG 65″ TV promotion. Gift is subject to campaign terms, stock at installation and Jason’s confirmation.',
    zh:'🎁 此配套包含 2 台 Double Match 活动指定型号，可申请赠送 LG 65 英寸电视。须符合活动条款、安装时库存及 Jason 确认。'
  };
  return texts[currentLang]||texts.en;
}
function promoDescriptionPoints(p){
  const text=promoDescription(p)+(activeProduct?.id==='ac6'&&p.id==='combo10'?' '+artcoolBonusText():'');
  // Warnings carry their own marker.
  return text.split(/(?<=[.!?])\s+|(?<=[。！？])\s*/u).map(x=>x.trim()).filter(Boolean)
    .map(line=>'<span class="promo-description-point'+(line.startsWith('⚠')?' promo-description-warning':'')+'">'+esc(line)+'</span>').join('');
}

function renderPromos(){
  const promos=chosenPlan?.outright?[promoObj(activeProduct,'standard')]:livePromos(activeProduct,chosenPlan);
  if(!promos.some(p=>p.id===chosenPromo))chosenPromo=promos[0]?.id||'standard';
  let info='';
  if(activeProduct?.doubleMatchEligible){
    const p={validFrom:activeProduct.doubleMatchValidFrom,validTo:activeProduct.doubleMatchValidTo};
    if(promoIsLive(p)){
      const msg=novemberGiftText();
      info='<div style="grid-column:1/-1;border:1px solid #f1b5be;background:#fff5f6;border-radius:18px;padding:14px 16px;font-weight:700;line-height:1.4">'+esc(msg)+'</div>';
    }
  }
  $('promoGrid').innerHTML=info+promos.map(p=>'<button class="promo-card '+(p.id===chosenPromo?'active':'')+'" data-id="'+p.id+'"><b>'+esc(promoLabel(p))+'</b><span class="promo-description-points">'+promoDescriptionPoints(p)+'</span></button>').join('');
  $('promoGrid').querySelectorAll('.promo-card').forEach(b=>b.onclick=()=>{chosenPromo=b.dataset.id;if(promoObj(activeProduct,chosenPromo,chosenPlan).bundleProductId){chosenPlan=activeProduct.plans.find(p=>p.years===5&&p.service==='Combine Maintenance');renderPlans();}renderPromos();});
  renderSelectionPreview();
}
function renderSelectionPreview(){
  const el=$('selectionPreview');
  if(!el||!activeProduct||!chosenPlan)return;
  const pick=(ms,en,zh)=>currentLang==='zh'?zh:currentLang==='en'?en:ms;
  const qty=Math.max(1,Math.min(9,Math.floor(Number($('qtyInput').value)||1)));
  const item=selectedPackageItem(activeProduct,chosenPlan,chosenPromo,qty);
  const context=[...cart,item];
  const promo=promoObj(item.product,item.promo,item.plan);
  const inactive=(item.promo==='combo10'&&comboUnitCount(context)<2)||(item.promo!=='wave'&&!specialComboEligible(item,context))||(item.promo==='airpair15'&&!pairPromoEligible(item,context));
  const rows=item.plan.outright
    ?'<div class="selection-price-row"><span>'+esc(tr('oneTime'))+'</span><strong>'+money((Number(item.plan.upfront)||0)*qty)+'</strong></div>'
    :packagePricePeriods(month=>monthlyFor(item,month,context),planMonths(item.plan)).map(period=>'<div class="selection-price-row"><span>'+esc(paymentMonthRange(period.start,period.end))+'</span><strong>'+esc(period.price)+'/'+esc(tr('month'))+'</strong></div>').join('');
  const summary=inactive
    ?pick('Combo belum aktif','Combo not active','组合优惠未生效')
    :(item.plan.outright?tr('outright'):item.plan.years+' '+tr('years'))+' · '+qty+' '+pick('unit','unit'+(qty>1?'s':''),'件');
  el.innerHTML='<div class="selection-heading"><h3>'+pick('Ringkasan Pakej','Package Overview','配套概览')+'</h3><span'+(inactive?' class="selection-warning"':'')+'>'+esc(summary)+'</span></div>'+
    '<div class="selection-prices">'+rows+'</div>';
}

function isWave(item){
  return item.promo==='wave'&&promoObj(item.product,'wave',item.plan||comboPlanFor(item)).id==='wave';
}
function waveLabel(items){
  return (specialComboEligible({promo:'wave'},items)?'RM5 OFF + RM10 OFF combo = RM15 OFF':'RM5 OFF')+' · '+(currentLang==='zh'?'每月':currentLang==='en'?'full term':'sepanjang pelan');
}
function specialComboEligible(item,items){
  if(item.promo==='wave')return items.reduce((n,x)=>n+(x.plan?.outright?0:Number(x.qty)||1),0)>=2;
  if(!['tv15nov','rac15nov'].includes(item.promo))return true;
  return items.reduce((n,x)=>n+(x.promo===item.promo&&!x.plan?.outright&&promoObj(x.product,x.promo,x.plan).id===item.promo?Number(x.qty)||1:0),0)>=2;
}
function comboUnitCount(items){return items.reduce((total,item)=>total+((isWave(item)||item.promo==='combo10'||(item.product?.id==='tv-stanbyme2max'&&item.promo==='stanbyLaunch119'&&promoIsLive({validFrom:'2026-12-10'})))&&!item.plan?.outright?Math.max(1,Math.floor(Number(item.qty)||1)):0),0);}
function comboCartUnitCount(){return comboUnitCount(cart);}
function comboEligible(){return comboCartUnitCount()>=2;}
function pairPromoEligible(item,items=cart){
  const target=String(item?.product?.pairPromoWith||'').split('.')[0].toUpperCase();
  if(!target)return true;
  return items.some(x=>String(x.product?.code||'').split('.')[0].toUpperCase()===target);
}
function promoLabelFor(item){
  const p=promoObj(item.product,item.promo,item.plan);let label=promoLabel(p);
  if(isWave(item))return waveLabel(cart);
  if(!specialComboEligible(item,cart))label+=' — '+(currentLang==='zh'?'需2台符合条件的同类产品':currentLang==='en'?'needs 2 eligible units in the same category':'perlu 2 unit layak dalam kategori sama');
  if(item.promo==='combo10'&&!comboEligible())label+=' — '+tr('comboInactive');
  if(comboEligible()&&isArtcoolWasherCombo(item,cart))label+=(currentLang==='zh'?' + 自动减RM5':currentLang==='en'?' + RM5 automatic ARTCOOL bonus':' + tambahan RM5 automatik');
  if(item.promo==='airpair15'&&!pairPromoEligible(item)){const target=String(item.product.pairPromoWith||'').split('.')[0].toUpperCase();label+=(currentLang==='zh'?' — 需搭配 '+target:currentLang==='en'?' — pair '+target+' required':' — perlu padan '+target);}
  return label;
}
function planMonths(plan){return plan?.outright?1:Math.max(1,Number(plan?.years)||0)*12;}
function monthlyFor(item,month,items=cart){
  if(item.plan?.outright)return month===1?(Number(item.plan.upfront)||0)*item.qty:0;
  return promoPrice(item.product,item.plan,item.promo,month,{comboActive:comboUnitCount(items)>=2,pairActive:pairPromoEligible(item,items),specialComboActive:specialComboEligible(item,items),artcoolWasherBonus:isArtcoolWasherCombo(item,items)})*item.qty;
}

const PRODUCT_FEATURE_GROUPS={
  acPremium:{
    bm:['Plasmaster™ Ionizer++','Pemampat DUAL Inverter™','Penyejukan lebih pantas & jimat tenaga','Kawalan pintar LG ThinQ™'],
    en:['Plasmaster™ Ionizer++','DUAL Inverter Compressor™','Faster cooling & energy saving','LG ThinQ™ smart control'],
    zh:['Plasmaster™ Ionizer++','DUAL Inverter 双变频压缩机','快速制冷，更节能','LG ThinQ™ 智能控制']
  },
  artcool:{
    bm:['Plasmaster™ Ionizer+','Reka bentuk cermin ARTCOOL™','Penyejukan pantas dengan DUAL Inverter','Kawalan pintar LG ThinQ™'],
    en:['Plasmaster™ Ionizer+','Stylish ARTCOOL™ mirror design','Fast cooling with DUAL Inverter','LG ThinQ™ smart control'],
    zh:['Plasmaster™ Ionizer+','ARTCOOL™ 镜面设计','DUAL Inverter 快速制冷','LG ThinQ™ 智能控制']
  },
  acAI:{
    bm:['AI Air dengan LG ThinQ™','Soft Air untuk aliran udara lebih selesa','Comfort Humidity Control','kW Manager untuk kawalan penggunaan tenaga'],
    en:['AI Air with LG ThinQ™','Soft Air for gentler airflow','Comfort Humidity Control','kW Manager for energy control'],
    zh:['AI Air + LG ThinQ™ 智能送风','Soft Air 柔风模式','舒适湿度控制','kW Manager 能耗管理']
  },
  wt25:{
    bm:['WashTower™ bersepadu: mesin basuh 25kg + pengering 20kg','Panel kawalan berpusat','AI Direct Drive™','TurboWash™ 360°','Serasi dengan LG ThinQ™'],
    en:['One-body 25kg Washer + 20kg Dryer','All-in-one center control','AI Direct Drive™','TurboWash™ 360°','LG ThinQ™ compatible'],
    zh:['25kg洗衣 + 20kg烘干一体式洗衣塔','中央一体控制面板','AI Direct Drive™','TurboWash™ 360°','支持 LG ThinQ™']
  },
  wt14:{
    bm:['WashTower™ bersepadu: mesin basuh 14kg + pengering 10kg','Panel kawalan berpusat','AI DD™ + Smart Pairing™','TurboWash™ 360° + Dry Ready','DUAL Inverter HeatPump™'],
    en:['Integrated 14/10kg WashTower™','Center Control','AI DD™ + Smart Pairing™','TurboWash™ 360° + Dry Ready','DUAL Inverter HeatPump™'],
    zh:['14/10kg 一体式 WashTower™','中央控制面板','AI DD™ + Smart Pairing™','TurboWash™ 360° + Dry Ready','DUAL Inverter HeatPump™ 热泵']
  },
  fx1412:{
    bm:['Kapasiti besar 12kg','AI DD™ untuk penjagaan fabrik pintar','TurboWash™ 360° untuk cucian pantas','Steam+™ membantu mengurangkan alergen'],
    en:['Large 12kg capacity','AI DD™ intelligent fabric care','TurboWash™ 360° for faster washing','Steam+™ helps reduce allergens'],
    zh:['12公斤大容量','AI DD™ 智能衣物护理','TurboWash™ 360° 快速洗涤','Steam+™ 帮助减少过敏原']
  },
  rx10:{
    bm:['Kapasiti pengeringan 10kg','AI Dry™','Turbo Dry untuk pengeringan pantas','DUAL Inverter Heat Pump™','Auto Cleaning Condenser'],
    en:['10kg drying capacity','AI Dry™','Turbo Dry for faster drying','DUAL Inverter Heat Pump™','Auto Cleaning Condenser'],
    zh:['10公斤烘干容量','AI Dry™ 智能烘干','Turbo Dry 快速烘干','DUAL Inverter Heat Pump™ 热泵','自动清洁冷凝器']
  },
  fv1209:{
    bm:['Mesin basuh 9kg + pengering 5kg dalam satu unit','AI Direct Drive™','Steam™','TurboWash™','LG ThinQ™'],
    en:['9kg washer + 5kg dryer in one machine','AI Direct Drive™','Steam™','TurboWash™','LG ThinQ™'],
    zh:['9kg洗衣 + 5kg烘干二合一','AI Direct Drive™','Steam™ 蒸汽护理','TurboWash™','LG ThinQ™ 智能控制']
  },
  fv1450:{
    bm:['Kapasiti 10.5kg','AI Direct Drive™','TurboWash™ 360°','Steam+™','Kawalan pintar LG ThinQ™'],
    en:['10.5kg capacity','AI Direct Drive™','TurboWash™ 360°','Steam+™','LG ThinQ™ smart control'],
    zh:['10.5公斤容量','AI Direct Drive™','TurboWash™ 360°','Steam+™ 蒸汽护理','LG ThinQ™ 智能控制']
  },
  tv2517:{
    bm:['Kapasiti basuhan 17kg','AI Direct Drive™ untuk cucian pintar','TurboDrum™ untuk cucian lebih berkesan','6 Motion DD™','Scent+ untuk kesegaran pakaian','Penapis habuk bersaiz lebar'],
    en:['17kg wash capacity','AI Direct Drive™ smart fabric care','TurboDrum™ for effective washing','6 Motion DD™','Scent+ for fresher laundry','Wide lint filter'],
    zh:['17公斤大容量','AI Direct Drive™ 智能衣物护理','TurboDrum™ 强劲洗涤','6 Motion DD™ 六种洗涤动作','Scent+ 衣物留香功能','大尺寸线屑过滤网']
  },
  tv2520:{
    bm:['Kapasiti 20kg','AI Direct Drive™','TurboWash™','Scent+','Tab basuhan keluli tahan karat','LG ThinQ™'],
    en:['20kg capacity','AI Direct Drive™','TurboWash™','Scent+','Full stainless steel tub','LG ThinQ™'],
    zh:['20公斤容量','AI Direct Drive™','TurboWash™','Scent+ 香氛护理','全不锈钢内桶','LG ThinQ™ 智能控制']
  },
  f2520:{
    bm:['Kapasiti besar 20kg','AI Direct Drive™','TurboWash™ 360°','Steam+™','Kawalan pintar LG ThinQ™'],
    en:['Large 20kg capacity','AI Direct Drive™','TurboWash™ 360°','Steam+™','LG ThinQ™ smart control'],
    zh:['20公斤大容量','AI Direct Drive™','TurboWash™ 360°','Steam+™','LG ThinQ™ 智能控制']
  },
  tx2522:{
    bm:['Kapasiti besar 22kg','AI Wash dengan AI DD™','TurboWash™','EasyUnload™ untuk keluarkan pakaian dengan mudah','Easy Control dengan LCD dial'],
    en:['Large 22kg capacity','AI Wash powered by AI DD™','TurboWash™','EasyUnload™ for easier reach','Easy Control with LCD dial'],
    zh:['22公斤超大容量','AI Wash + AI DD™ 智能洗涤','TurboWash™ 快速洗涤','EasyUnload™ 更容易取放衣物','Easy Control LCD 旋钮']
  },
  f2515:{
    bm:['Kapasiti 15kg basuh + 8kg kering','AI DD™ untuk cucian pintar','TurboWash™ 360°','Steam™ membantu mengurangkan alergen','LG ThinQ™'],
    en:['15kg wash + 8kg dry capacity','AI DD™ intelligent washing','TurboWash™ 360°','Steam™ helps reduce allergens','LG ThinQ™'],
    zh:['15kg洗衣 + 8kg烘干','AI DD™ 智能洗涤','TurboWash™ 360°','Steam™ 帮助减少过敏原','LG ThinQ™ 智能连接']
  },
  fx1411:{
    bm:['Mesin basuh dan pengering 2-dalam-1: 11kg/7kg','AI DD™','Steam™','TurboWash™ 360°','Basuh & kering dalam satu mesin'],
    en:['2-in-1 11kg wash + 7kg dry','AI DD™','Steam™','TurboWash™ 360°','Wash and dry in one machine'],
    zh:['11kg洗衣 + 7kg烘干二合一','AI DD™','Steam™ 蒸汽护理','TurboWash™ 360°','洗烘一体']
  },
  gxjb580Black:{
    bm:['Kapasiti 580L dengan pintu kaca hitam','Pembuat ais automatik untuk minuman sejuk','LinearCooling membantu mengekalkan suhu yang stabil','DoorCooling+ menyejukkan minuman di rak pintu','Hygiene Fresh+ membantu mengurangkan bau makanan'],
    en:['580L capacity with black glass doors','Automatic ice maker for chilled drinks','LinearCooling helps keep the temperature steady','DoorCooling+ cools drinks stored in the door','Hygiene Fresh+ helps reduce food odours'],
    zh:['580公升大容量，搭配黑玻璃门板','自动制冰，方便冲泡冷饮','LinearCooling 有助保持冷藏温度稳定','DoorCooling+ 为门架上的饮料送冷','Hygiene Fresh+ 有助减少食物异味']
  },
  gxjb18:{
    bm:['Kapasiti 580L','Kemasan Essence Matte Black','Linear Cooling™','Door Cooling+™','AI Fresh'],
    en:['580L capacity','Essence Matte Black finish','Linear Cooling™','Door Cooling+™','AI Fresh'],
    zh:['580L 大容量','Essence Matte Black 哑光黑色面板','Linear Cooling™ 线性恒温','Door Cooling+™ 门冷技术','AI Fresh 智能保鲜']
  },
  gnf452:{
    bm:['Kapasiti besar 493L','LinearCooling™','DoorCooling+™','Dispenser air + Auto Ice Maker','LG ThinQ™'],
    en:['Large 493L capacity','LinearCooling™','DoorCooling+™','Water dispenser + Auto Ice Maker','LG ThinQ™'],
    zh:['493L 大容量','LinearCooling™ 线性恒温','DoorCooling+™ 门冷技术','饮水机 + 自动制冰机','LG ThinQ™ 智能控制']
  },
  gcb257:{
    bm:['Kapasiti besar 664L','Linear Cooling™','Multi Air Flow','Pencahayaan LED','Kemasan Silver'],
    en:['Large 664L capacity','Linear Cooling™','Multi Air Flow','LED lighting','Silver finish'],
    zh:['664L 大容量','Linear Cooling™ 线性恒温','Multi Air Flow 多重气流','LED 照明','银色机身']
  },
  gcj257:{
    bm:['Kapasiti besar 635L','InstaView Door-in-Door™','UVnano® Water Dispenser','DoorCooling+™','LG ThinQ™'],
    en:['Large 635L capacity','InstaView Door-in-Door™','UVnano® Water Dispenser','DoorCooling+™','LG ThinQ™'],
    zh:['635L 大容量','InstaView Door-in-Door™ 敲敲门','UVnano® 饮水机','DoorCooling+™ 门冷技术','LG ThinQ™']
  },
  gvk25:{
    bm:['Kapasiti 612L French Door','InstaView™ — ketuk dua kali untuk lihat dalam','Dispenser air','Ruang simpanan peti sejuk lebih luas','Teknologi pengekalan kesegaran'],
    en:['612L French Door capacity','InstaView™ — knock twice to see inside','Water dispenser','Expanded fridge storage','Freshness-preserving technology'],
    zh:['612L 法式多门大容量','InstaView™ 敲两下即可查看内部','饮水机','更宽敞的冷藏空间','保鲜技术']
  },
  as10:{
    bm:['Penulenan udara 360°','Sistem penapisan berlapis','Clean Booster','Pet Mode + Allergy Care','Reka bentuk Alpha Pet Double'],
    en:['360° air purification','Multi-filtration system','Clean Booster','Pet Mode + Allergy Care','Alpha Pet Double design'],
    zh:['360°全方位空气净化','多重过滤系统','Clean Booster 净化增压','Pet Mode + Allergy Care 宠物/过敏护理','Alpha Pet Double 双层设计']
  },
  as65:{
    bm:['Penulenan udara 360°','Sistem penapisan berlapis','Clean Booster','Pet Care','Allergy Care'],
    en:['360° purification','Multi-filtration system','Clean Booster','Pet Care','Allergy Care'],
    zh:['360°全方位净化','多重过滤系统','Clean Booster 净化增压','宠物护理','过敏护理']
  },
  as60hit:{
    bm:['Reka bentuk kompak tetapi berkuasa','Sistem penapisan berlapis','Pet Care untuk rumah dengan haiwan','Penapisan udara menyeluruh','Kawalan pintar LG ThinQ™'],
    en:['Compact yet powerful design','Multi-filtration system','Pet Care for pet-friendly homes','Thorough air purification','LG ThinQ™ smart control'],
    zh:['小巧但净化力强','多重过滤系统','Pet Care 宠物护理','全面空气净化','LG ThinQ™ 智能控制']
  },
  as55:{
    bm:['Aero V Pet Filter','DUAL Airflow + Clean Booster','Pet Mode','Reka bentuk nipis dan elegan','Mudah dibersihkan'],
    en:['Aero V Pet Filter','DUAL Airflow + Clean Booster','Pet Mode','Slim & premium design','Easy-to-clean design'],
    zh:['Aero V 宠物滤网','DUAL Airflow + Clean Booster','Pet Mode 宠物模式','纤薄时尚设计','易于清洁']
  },
  as25:{
    bm:['Tempat rehat kucing berbentuk kubah dengan pemanas','Penapisan udara menyeluruh','Cat Relax Mode','Pet Care Tracking melalui LG ThinQ™','Penimbang terbina dalam untuk memantau berat kucing'],
    en:['Heated dome seat','Total air purification','Cat Relax Mode','Pet Care Tracking via LG ThinQ™','Built-in scale for cat weight tracking'],
    zh:['带加热功能的猫咪休息座','全面空气净化','Cat Relax 猫咪休息模式','通过 LG ThinQ™ 追踪宠物状态','内置体重秤监测猫咪体重']
  },
  aeromini:{
    bm:['Reka bentuk kompak dan minimalis','Penulenan udara 360°','Penapisan udara berkuasa','Operasi bunyi rendah','LG ThinQ™'],
    en:['Compact refined design','360° air purification','Powerful air filtration','Low-noise operation','LG ThinQ™'],
    zh:['精巧简约设计','360°空气净化','强效空气过滤','低噪音运行','LG ThinQ™ 智能控制']
  },
  wallfit:{
    bm:['Dual Airflow','Reka bentuk nipis dan rata yang menjimatkan ruang','AI Mode','Kawal penulen udara melalui aplikasi LG ThinQ™','Liputan sehingga 59.4m²'],
    en:['Dual Airflow','Slim & flat space-saving design','AI Mode','Smart Air Control via LG ThinQ™','Coverage up to 59.4m²'],
    zh:['Dual Airflow 双向气流','纤薄平面节省空间设计','AI 智能模式','通过 LG ThinQ™ App 远程操控净化器','净化面积高达 59.4m²']
  },
  wu525:{
    bm:['Sistem penapisan All Puri yang diperakui WQA','Penyahkuman automatik paip dan muncung air','Reka bentuk terbina dalam yang kemas','Kawalan pintar LG ThinQ™'],
    en:['WQA-certified All Puri Filter system','Auto-sanitization of water pipes & outlet','Sleek built-in design','LG ThinQ™ smart control'],
    zh:['通过WQA认证的 All Puri 过滤系统','水管与出水口自动杀菌','简洁嵌入式设计','LG ThinQ™ 智能控制']
  },
  wd518:{
    bm:['Sistem tanpa tangki untuk air panas, sejuk & suhu bilik','4-Stage Filtration','Auto Sterilization','Tetapan suhu & isipadu boleh disesuaikan','LG ThinQ™'],
    en:['Tankless hot, cold & ambient water','4-Stage Filtration','Auto Sterilization','Customizable temperature & volume','LG ThinQ™'],
    zh:['无水箱即热/冷/常温水','四阶段过滤系统','自动杀菌','可自定义温度与出水量','LG ThinQ™']
  },
  wd516:{
    bm:['Pilihan air panas, suhu bilik & sejuk','Rekaan tanpa tangki','Auto Sterilization + 4-Stage All-Puri Filter','Reka bentuk ultra nipis 17cm','LG ThinQ™'],
    en:['Hot, ambient & cold water','Tankless design','Auto Sterilization + 4-Stage All-Puri Filter','Ultra-slim 17cm design','LG ThinQ™'],
    zh:['热水、常温水与冷水','无水箱设计','自动杀菌 + 四阶段 All-Puri 过滤','17cm 超纤薄设计','LG ThinQ™']
  },
  gcg22:{
    bm:['InstaView™ — ketuk dua kali untuk lihat dalam','UVnano™ Water Dispenser','LinearCooling™','Kawalan pintar LG ThinQ™','Kapasiti 508L'],
    en:['InstaView™ — knock twice to see inside','UVnano™ Water Dispenser','LinearCooling™','LG ThinQ™ smart control','508L capacity'],
    zh:['InstaView™ 敲两下即可查看内部','UVnano™ 饮水机','LinearCooling™ 线性恒温','LG ThinQ™ 智能控制','508L 大容量']
  },
  stanbyMax:{
    bm:['Skrin sentuh 32 inci 4K UHD','Skrin boleh ditanggalkan, stand beroda','Bateri terbina dalam dengan lebih 4 jam tontonan (tertakluk penggunaan)','One Click Stand, Strap & Wall-Mount Holder','Penggantian bateri setiap 24 bulan'],
    en:['32-inch 4K UHD touchscreen','Detachable screen and wheeled stand','Built-in battery with over 4 hours of playback (usage dependent)','One Click Stand, Strap & Wall-Mount Holder','Battery replacement every 24 months'],
    zh:['32英寸4K UHD触控屏','可拆卸屏幕与移动滚轮支架','内置电池可播放超过4小时（视使用情况）','附One Click Stand、挂带及壁挂支架','每24个月更换电池']
  },
  oledb6:{
    bm:['Perfect Black & Perfect Color','OLED 4K sehingga 144Hz','α8 AI Processor 4K Gen3','webOS dengan pengalaman AI','Sokongan G-SYNC & FreeSync Premium'],
    en:['Perfect Black & Perfect Color','OLED 4K up to 144Hz','α8 AI Processor 4K Gen3','webOS with advanced AI experiences','G-SYNC & FreeSync Premium support'],
    zh:['Perfect Black & Perfect Color','OLED 4K 高达144Hz','α8 AI Processor 4K Gen3','webOS AI 智能体验','支持 G-SYNC 与 FreeSync Premium']
  },
  qned55:{
    bm:['QNED evo AI Mini LED 4K','Dynamic QNED Color Pro','Precision Dimming untuk kontras lebih tepat','α8 AI Processor 4K','webOS dengan pengalaman AI pintar'],
    en:['QNED evo AI Mini LED 4K','Dynamic QNED Color Pro','Precision Dimming for refined contrast','α8 AI Processor 4K','webOS with advanced AI experiences'],
    zh:['QNED evo AI Mini LED 4K','Dynamic QNED Color Pro 广色域','Precision Dimming 精准控光','α8 AI Processor 4K AI处理器','webOS AI 智能体验']
  },
  nanoTV:{
    bm:['NANO 4K UHD AI','Nano Detail Enhancer','HDR10 Pro','α7 AI Processor 4K','webOS dengan AI Hub'],
    en:['NANO 4K UHD AI','Nano Detail Enhancer','HDR10 Pro','α7 AI Processor 4K','webOS with AI Hub'],
    zh:['NANO 4K UHD AI','Nano Detail Enhancer 细节增强','HDR10 Pro','α7 AI Processor 4K','webOS + AI Hub 智能中心']
  },
  dishwasher335:{
    bm:['TrueSteam™ untuk cucian lebih bersih & higienik','QuadWash™ membersih dari pelbagai arah','EasyRack™ Plus untuk susunan pinggan fleksibel','Auto Opening Door membantu proses pengeringan','LG ThinQ™ untuk kawalan pintar'],
    en:['TrueSteam™ for a cleaner, more hygienic wash','QuadWash™ cleans from multiple angles','EasyRack™ Plus for flexible loading','Auto Opening Door helps drying','LG ThinQ™ smart control'],
    zh:['TrueSteam™ 蒸汽洁净，更卫生','QuadWash™ 多角度强力清洗','EasyRack™ Plus 灵活碗篮设计','自动开门辅助烘干','LG ThinQ™ 智能控制']
  },
  dishwasher533:{
    bm:['TrueSteam™ untuk cucian lebih bersih & higienik','QuadWash™ membersih dari pelbagai arah','EasyRack™ Plus untuk susunan pinggan fleksibel','Kapasiti 14 set pinggan mangkuk','LG ThinQ™ untuk kawalan pintar'],
    en:['TrueSteam™ for a cleaner, more hygienic wash','QuadWash™ cleans from multiple angles','EasyRack™ Plus for flexible loading','14 place settings capacity','LG ThinQ™ smart control'],
    zh:['TrueSteam™ 蒸汽洁净，更卫生','QuadWash™ 多角度强力清洗','EasyRack™ Plus 灵活碗篮设计','可容纳14人份餐具','LG ThinQ™ 智能控制']
  }
};
const PRODUCT_FEATURE_GROUP_BY_CODE={
  'S3-Q09JAYPP':'acPremium','S3-Q12JAYPP':'acPremium','S3-Q18KAYPA':'acPremium','S3-Q24KLYPA':'acPremium',
  'S3-Q12JARPA':'artcool','S3-Q24K2RPA':'artcool','S3-Q120AGZB':'acAI','S3-Q2412GZC':'acAI',
  'WT2520NHEGR':'wt25','WT1410NHB':'wt14','FX1412S5GR':'fx1412','RX10VHP3KR':'rx10',
  'FV1209D4W':'fv1209','FV1450S2W':'fv1450','TV2517DV3B':'tv2517','TV2520SV9KR':'tv2520','F2520SNEKR':'f2520','TX2522AT9GR':'tx2522','F2515RNTKAR':'f2515','FX1411R5WR':'fx1411',
  'GN-F452':'gnf452','GN-F452PQAK':'gnf452','GC-B257KLJR':'gcb257','GC-J257SQNW':'gcj257','GV-K25FFGER':'gvk25','GC-G22FFQAB':'gcg22','GXJB18JBQRC':'gxjb18','GXJB18HBGVR':'gxjb580Black',
  'AS10GDBY0':'as10','AS65GDBY0':'as65','AS30GGW10':'aeromini','AS60GHBT0':'as60hit','AS55GGSY0':'as55','AS25GCBZ0':'as25','AS60GLSG0':'wallfit',
  'WU525BS':'wu525','WD518AN':'wd518','WD516AN':'wd516',
  '32LX6BDGA':'stanbyMax','OLED65B6SSA':'oledb6','DFC335HM':'dishwasher335','DFC533FV':'dishwasher533','55QNED87BSA':'qned55','65QNED87BSA':'qned55','75QNED87BSA':'qned55','50NU865BPSA':'nanoTV','55NU865BPSA':'nanoTV','65NU865BPSA':'nanoTV'
};
function productFeatureLines(product){
  const base=String(product?.code||'').split('.')[0].toUpperCase();
  const group=PRODUCT_FEATURE_GROUP_BY_CODE[base],pack=group&&PRODUCT_FEATURE_GROUPS[group];
  const featureLang=currentLang==='ms'?'bm':currentLang;
  return pack?(pack[featureLang]||pack.en||[]):[];
}
function featureHeading(){return currentLang==='zh'?'✨ 主要特点：':currentLang==='en'?'✨ Key features:':'✨ Ciri-ciri utama:';}
function warrantyLine(years){return currentLang==='zh'?('🛡️ '+years+'年保修'):currentLang==='en'?('🛡️ '+years+'-year warranty'):('🛡️ Waranti '+years+' tahun');}

function selectedPackageItem(product,plan,promo,qty){
  const offer=promoObj(product,promo);
  if(offer.bundleProductId){
    const bundle=CATALOG.find(p=>p.id===offer.bundleProductId);
    if(bundle)return {product:bundle,plan:{...bundle.plans[0]},promo,qty};
  }
  return {product,plan:{...plan},promo,qty};
}
function selectedCopywriting(){
  if(!activeProduct||!chosenPlan)return '';
  const item=selectedPackageItem(activeProduct,chosenPlan,chosenPromo,Math.max(1,Math.min(9,Number($('qtyInput').value)||1)));
  const context=[...cart,item];
  const price=(x,month)=>x.plan.outright?(month===1?(Number(x.plan.upfront)||0)*x.qty:0):
    promoPrice(x.product,x.plan,x.promo,month,{comboActive:comboUnitCount(context)>=2,pairActive:true,specialComboActive:specialComboEligible(x,context),artcoolWasherBonus:isArtcoolWasherCombo(x,context)})*x.qty;
  const promo=promoObj(activeProduct,chosenPromo,chosenPlan);
  let text=packageCopywriting([item],price,x=>isWave(x)?waveLabel(context):promoLabel(promoObj(x.product,x.promo,x.plan)),false);
  if(['combo10','existing10','airpair15','tv15nov','rac15nov'].includes(promo.id))text+='\n\n'+promoDescription(promo);
  if(isArtcoolWasherCombo(item,context))text+='\n'+artcoolBonusText();
  return text;
}
function copySelectedCopywriting(){
  const txt=selectedCopywriting();if(!txt)return;
  navigator.clipboard?.writeText(txt).then(()=>toast(tr('copyDone'))).catch(()=>prompt(tr('copyFail'),txt));
}
window.copySelectedCopywriting=copySelectedCopywriting;
function addActive(){if(!activeProduct||!chosenPlan||stopSubmission(activeProduct))return;const qty=Math.max(1,Math.min(9,Number($('qtyInput').value)||1));cart.push({key:Date.now()+Math.random(),...selectedPackageItem(activeProduct,chosenPlan,chosenPromo,qty)});closeModal();renderCart();toast(chosenPromo==='combo10'&&!comboEligible()?tr('comboNeedAnother'):tr('addedPackage'));}
function totalUnits(){return cart.reduce((a,x)=>a+x.qty,0);}
function sharedItemPricing(item){
  if(item.plan?.outright)return '<div class="shared-item-pricing"><strong class="shared-price standard">'+money((Number(item.plan.upfront)||0)*item.qty)+' · '+esc(tr('oneTime'))+'</strong></div>';
  const original=(Number(item.plan.monthly)||0)*item.qty;
  const discounted=monthlyFor(item,1),perMonth='/'+esc(tr('month'));
  if(!(discounted<original))return '<div class="shared-item-pricing"><strong class="shared-price standard">'+money(original)+perMonth+'</strong></div>';
  const offer=promoObj(item.product,item.promo,item.plan),savingPct=original>0?Math.round((original-discounted)/original*100):0;
  const badge=offer.type==='percent'?'-'+offer.value+'%':money(original-discounted)+' OFF';
  return '<div class="shared-item-pricing"><del class="shared-original">'+money(original)+perMonth+'</del><strong class="shared-price">'+money(discounted)+perMonth+'</strong><span class="shared-discount">'+esc(badge)+'</span></div>';
}
function renderCart(){
  const giftNotice=$('doubleMatchNotice');
  if(giftNotice){const eligible=doubleMatchCartEligible();giftNotice.hidden=!eligible;giftNotice.textContent=eligible?novemberGiftCartText():'';}
  const units=totalUnits();
  $('cartUnits').textContent=units+' '+tr('unit');
  $('selectedCount').textContent=units+' '+tr('productSelected');
  const sharePhotos=$('sharePhotoGrid');
  if(!cart.length){
    $('cartItems').innerHTML='<div class="room-empty" style="padding:16px">'+esc(tr(quoteLoadFailed?'shortLinkUnavailable':'noProducts'))+'</div>';
    $('roomGrid').innerHTML='<div class="room-empty"><b>'+esc(tr('startAppliance'))+'</b><br>'+esc(tr('startAppliance2'))+'</div>';
    if(sharePhotos)sharePhotos.innerHTML='';
    $('currentMonthly').textContent='RM0';
    $('scheduleRows').innerHTML='';
    $('saving').textContent='RM0';
    $('contractTotal').textContent='RM0';
    budgetCheck();syncUrl(false);return;
  }
  $('cartItems').innerHTML=cart.map((x,i)=>
    '<div class="cart-item"><div class="cart-item-details">'+
      '<div class="cart-item-heading"><b>'+esc(x.product.code)+'</b><span class="cart-item-plan">'+x.qty+' × '+(x.plan.outright?esc(tr('outright')):(x.plan.years+(currentLang==='zh'?'年':'Y')+' · '+esc(serviceLabel(x.plan.service))))+'</span></div>'+
      '<div class="cart-item-promo">'+esc(promoLabelFor(x))+'</div>'+
      sharedItemPricing(x)+
    '</div><button type="button" data-i="'+i+'" class="remove" aria-label="'+esc(tr('removeItem'))+' '+esc(x.product.code)+'"><span aria-hidden="true">✕</span></button></div>'
  ).join('');
  $('cartItems').querySelectorAll('.remove').forEach(b=>b.onclick=()=>{cart.splice(Number(b.dataset.i),1);renderCart();toast(tr('itemRemoved'));});
  const productCards=cart.map(x=>'<div class="room-item"><div class="qtydot">×'+x.qty+'</div><div class="miniimg">'+visual(x.product)+'</div><b>'+esc(x.product.code)+'</b><span>'+esc(x.product.name)+'</span></div>').join('');
  $('roomGrid').innerHTML=productCards;
  if(sharePhotos)sharePhotos.innerHTML=productCards;
  $('currentMonthly').textContent=money(cart.reduce((a,x)=>a+monthlyFor(x,1),0));
  renderSchedule();budgetCheck();syncUrl(false);
}
function paymentMonthRange(start,end){return currentLang==='zh'?'第'+start+(end>start?'至第'+end:'')+'个月':tr('monthWord')+' '+start+(end>start?'–'+end:'');}
function renderSchedule(){const units=totalUnits(),maxMonths=Math.max(...cart.map(x=>planMonths(x.plan))),cuts=new Set([1,maxMonths+1]);cart.forEach(x=>{const p=promoObj(x.product,x.promo,x.plan);if(p.months)cuts.add(Number(p.months)+1);cuts.add(planMonths(x.plan)+1);});const pts=[...cuts].filter(n=>n>=1&&n<=maxMonths+1).sort((a,b)=>a-b);let rows=[],total=0,standard=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1]-1;if(a>b)continue;const m=cart.reduce((s,x)=>a<=planMonths(x.plan)?s+monthlyFor(x,a):s,0),normal=cart.reduce((s,x)=>a<=planMonths(x.plan)?s+(Number(x.plan.monthly)||0)*x.qty:s,0),months=b-a+1;total+=m*months;standard+=normal*months;rows.push('<div class="schedule-row"><span class="schedule-period">'+esc(paymentMonthRange(a,b))+'</span><div class="schedule-pricing'+(m<normal?' is-discounted':'')+'">'+(m<normal?'<del class="schedule-price-old">'+money(normal)+'/'+esc(tr('month'))+'</del>':'')+'<b>'+money(m)+'/'+esc(tr('month'))+'</b></div></div>');}$('scheduleRows').innerHTML=rows.join('')+(comboCartUnitCount()===1&&cart.some(x=>x.promo==="combo10")?'<div class="schedule-row combo-warning"><span>RM10 OFF combo</span><b>'+esc(tr('notActiveAdd'))+'</b></div>':'');$('saving').textContent=money(Math.max(0,standard-total));$('contractTotal').textContent=money(total);}
function budgetCheck(){const budget=Number($('budget')?.value)||0,cur=Number($('currentMonthly')?.textContent.replace(/[^\d.]/g,''))||0,e=$('budgetResult');if(!cart.length){e.textContent=tr('buildToCompare');e.className='budget-result';return;}if(cur<=budget){e.textContent=tr('withinBudget',{amount:money(budget-cur)});e.className='budget-result ok';}else{e.textContent=tr('overBudget',{amount:money(cur-budget)});e.className='budget-result over';}}
// Retrieves only product submission status (no warehouse balances or stock quantities).
async function loadSubmissionStatuses(){
 try{
   const r=await fetch(SUPABASE_URL+'/rest/v1/rpc/get_customer_submission_statuses',{
     method:'POST',headers:{apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY,'Content-Type':'application/json'},
     body:'{}',cache:'no-store'
   });
   if(!r.ok)throw new Error('Status check HTTP '+r.status);
   const rows=await r.json();
   if(!Array.isArray(rows)||rows.length===0)throw new Error('Empty submission-status response');
   submissionRows=rows.filter(x=>typeof x.model_code==='string').map(x=>({model_code:x.model_code,submission_status:x.submission_status||''}));
   if(activeProduct)$('modalAdd').disabled=stopSubmission(activeProduct);
   cart=cart.filter(x=>!stopSubmission(x.product));
   renderCats();renderProducts();renderComboMenu();renderCart();
 }catch(e){
   console.warn('Customer submission-status check unavailable; using known blocked models.',e);
   submissionRows=null;
   if(activeProduct)$('modalAdd').disabled=stopSubmission(activeProduct);
   cart=cart.filter(x=>!stopSubmission(x.product));
   renderCats();renderProducts();renderComboMenu();renderCart();
 }
}
function payload(){return cart.map(x=>{const plans=allPlans(x.product);return{id:x.product.id,plan:plans.findIndex(p=>p.years===x.plan.years&&p.service===x.plan.service&&Number(p.monthly||0)===Number(x.plan.monthly||0)&&Number(p.upfront||0)===Number(x.plan.upfront||0)),years:x.plan.years,service:x.plan.service,monthly:x.plan.monthly,upfront:x.plan.upfront,outright:!!x.plan.outright,promo:x.promo,qty:x.qty};});}
function packageToken(){return btoa(unescape(encodeURIComponent(JSON.stringify(payload())))).replace(/=+$/,'');}
// Keep the original self-contained format as a fallback and for existing links.
const QUOTE_API=SUPABASE_URL+'/functions/v1/lg-share-quote';
let cachedQuote={signature:'',code:''},pendingQuote=null,quoteLoadFailed=false;
function legacyCustomerShareUrl(){
  const u=new URL(location.origin+location.pathname);
  if(cart.length)u.searchParams.set('pkg',packageToken());
  u.searchParams.set('share','1');
  u.searchParams.set('v','20261018-offer-v2');u.searchParams.set('lang',currentLang);
  return u.toString();
}
async function customerShareUrl(){
  if(!cart.length)return {url:legacyCustomerShareUrl(),short:false};
  const items=payload(),signature=JSON.stringify(items);
  try{
    let code;
    if(cachedQuote.signature===signature&&cachedQuote.code){
      code=cachedQuote.code;
    }else{
      let request;
      if(pendingQuote?.signature===signature)request=pendingQuote.promise;
      else{
        request=(async()=>{
          const r=await fetch(QUOTE_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items}),cache:'no-store'});
          if(!r.ok)throw new Error('Short quotation creation HTTP '+r.status);
          const data=await r.json();
          if(!/^[A-Za-z0-9_-]{10,16}$/.test(data.code||''))throw new Error('Invalid quotation ID');
          return data.code;
        })();
        pendingQuote={signature,promise:request};
      }
      try{code=await request;cachedQuote={signature,code};}
      finally{if(pendingQuote?.promise===request)pendingQuote=null;}
    }
    const u=new URL(location.origin+location.pathname);
    u.searchParams.set('q',code);
    u.searchParams.set('share','1');
    u.searchParams.set('lang',currentLang);
    return {url:u.toString(),short:true};
  }catch(e){
    console.warn('Short quotation link unavailable; using compatible full link.',e);
    return {url:legacyCustomerShareUrl(),short:false};
  }
}
function syncUrl(push=true){
  const u=new URL(location.href);
  // Do not expand a customer-facing short link as the page renders.
  if(u.searchParams.get('share')==='1'&&u.searchParams.has('q'))return;
  u.searchParams.delete('q');
  if(cart.length)u.searchParams.set('pkg',packageToken());else u.searchParams.delete('pkg');
  if(push)history.pushState({},'',u);else history.replaceState({},'',u);
}
async function loadFromUrl(){
  const u=new URL(location.href),v=u.searchParams.get('pkg'),code=u.searchParams.get('q');
  if(u.searchParams.get('share')==='1'){
    document.body.classList.add('shared-package-view');
    const b=document.querySelector('.budget');if(b)b.style.display='none';
    const k=document.querySelectorAll('.kpis .kpi');if(k.length>1)k[k.length-1].style.display='none';
  }
  if(!v&&!code)return;
  try{
    let data;
    if(code){
      if(!/^[A-Za-z0-9_-]{10,16}$/.test(code))throw new Error('Invalid quotation ID');
      const r=await fetch(QUOTE_API+'?q='+encodeURIComponent(code),{cache:'no-store'});
      if(!r.ok)throw new Error('Quotation retrieval HTTP '+r.status);
      data=(await r.json()).items;
    }else{
      const pad=v+'==='.slice((v.length+3)%4);
      data=JSON.parse(decodeURIComponent(escape(atob(pad))));
    }
    if(!Array.isArray(data))throw new Error('Invalid quotation payload');
    cart=data.map(x=>{
      const p=CATALOG.find(y=>y.id===x.id);if(!p)return null;
      const plans=allPlans(p);const exact=plans.find(pl=>Number(pl.years)===Number(x.years)&&pl.service===x.service&&Number(pl.monthly||0)===Number(x.monthly||0)&&Number(pl.upfront||0)===Number(x.upfront||0));
      const plan=exact||plans[x.plan]||plans[0];if(!plan)return null;
      const requestedPromo=!revised&&x.promo==='half12' && p.defaultPromoId==='half9' ? 'half9' : x.promo;
      return {key:Date.now()+Math.random(),product:p,plan:{...plan},promo:['wavePair','combo10'].includes(requestedPromo)&&promoObj(p,'wave',plan).id==='wave'?'wave':promoObj(p,requestedPromo,plan).id,qty:Math.max(1,Math.min(9,Number(x.qty)||1))};
    }).filter(Boolean);
  }catch(e){
    console.warn('Unable to load customer quotation link',e);
    if(code)quoteLoadFailed=true;
  }
}
async function sharePackage(){
  if(!cart.length)return toast(tr('addFirst'));
  const button=$('shareBtn');
  if(button)button.disabled=true;
  try{
    const {url}=await customerShareUrl();
    location.assign(url);
  }finally{
    if(button)button.disabled=false;
  }
}
// Build the copyable customer message from the same live cart and pricing rules as the page.
function packagePricePeriods(monthlyValue,maxMonths){
  const periods=[];let start=1,previous=null;
  for(let month=1;month<=maxMonths+1;month++){
    const value=month<=maxMonths?money(monthlyValue(month)):null;
    if(month===1){previous=value;continue;}
    if(value!==previous){
      periods.push({start,end:month-1,price:previous});
      start=month;previous=value;
    }
  }
  return periods;
}
function packagePeriodText(p){
  return paymentMonthRange(p.start,p.end)+': '+p.price+'/'+tr('month');
}
function packageCopywriting(items=cart,priceFor=monthlyFor,labelFor=promoLabelFor,includeGift=true){
  if(!items.length)return '';
  if(items.length === 1) {
    const [item] = items;
    if(item.product.id === 'lau-fv1450-vdh9066-combo' && item.promo === 'laundry150' &&
       item.qty === 1 && planMonths(item.plan) === 60 &&
       packagePricePeriods(month => priceFor(item, month), 60).every(period => period.price === money(150))) {
      const messages = {
        en: ['*Best Seller Laundry Combo*', '*Washer 10.5kg + Dryer 9kg · White*', 'Model: FV1450S2W + VD-H9066WSR', '',
          '*5-Year Plan • Monthly Payment:*', '🔥 *Combo Special Offer* 🔥', 'Months 1–60: RM150/month', '',
          '*Package Includes (Combined Maintenance):*', '🛡️ 5-year warranty', '📦 Self-Service Kit delivered every 6 months', '👨🏻‍🔧 Technician service every 12 months'],
        ms: ['*Kombo Dobi Terlaris*', '*Mesin Basuh 10.5kg + Mesin Pengering 9kg · Putih*', 'Model: FV1450S2W + VD-H9066WSR', '',
          '*Pelan 5 Tahun • Bayaran Bulanan:*', '🔥 *Tawaran Khas Kombo* 🔥', 'Bulan 1–60: RM150/bulan', '',
          '*Pakej Termasuk (Penyelenggaraan Gabungan):*', '🛡️ Waranti 5 tahun', '📦 Kit servis sendiri dihantar setiap 6 bulan', '👨🏻‍🔧 Servis juruteknik setiap 12 bulan'],
        zh: ['*热销洗烘组合*', '*10.5kg 洗衣机 + 9kg 烘干机 · 白色*', '型号：FV1450S2W + VD-H9066WSR', '',
          '*5 年配套 • 每月付款*', '🔥 *组合特惠* 🔥', '第 1–60 个月：RM150/月', '',
          '*配套包含（组合保养）*', '🛡️ 5 年保修', '📦 每 6 个月配送自助保养套件', '👨🏻‍🔧 每 12 个月提供技师上门服务']
      };
      return (messages[currentLang] ?? messages.ms).join('\n');
    }
  }
  const pick=(ms,en,zh)=>currentLang==='zh'?zh:currentLang==='en'?en:ms;
  const lines=[];
  const periodLine=p=>paymentMonthRange(p.start,p.end)+': '+p.price+'/'+tr('month');
  items.forEach((item,index)=>{
    if(index)lines.push('','••••••••••••••••••••••••••••••••','');
    lines.push('*'+(items.length>1?(index+1)+'.) ':'')+item.product.name+(item.qty>1?' ×'+item.qty:'')+'*');
    lines.push(tr('copyModel',{code:item.product.code}));
    const features=productFeatureLines(item.product);
    if(features.length)lines.push('',featureHeading(),...features.map(feature=>'✓ '+feature));
    lines.push('');
    if(item.plan.outright){
      lines.push('*'+tr('outright')+'*');
      lines.push(tr('packageMsgItemPay')+': '+money((Number(item.plan.upfront)||0)*item.qty)+' · '+tr('oneTime'));
    }else{
      const years=item.plan.years;
      lines.push('*'+pick('Pelan '+years+' Tahun • Bayaran Bulanan:',''+years+'-Year Plan • Monthly Payment:',years+'年配套 • 每月付款详情：')+'*');
      let promotion=labelFor(item).replace(/首12个月\s*50% OFF/g,'首12个月享有50%折扣');
      if(currentLang==='ms'&&/^half(9|12)$/.test(item.promo)){
        const months=item.promo==='half12'?12:9;
        promotion='Diskaun 50% untuk '+months+' bulan pertama!';
      }
      lines.push('🔥 *'+promotion+'*');
      packagePricePeriods(month=>priceFor(item,month),planMonths(item.plan))
        .forEach(period=>lines.push(periodLine(period)));
      if(item.product.category!=='TV'){
        const service=item.plan.service;
        const name=service==='Combine Maintenance'?pick('Combined Maintenance','Combined Maintenance','组合服务'):
          service==='Self-Service'?pick('Self-Service','Self-Service','自行服务'):
          service.startsWith('Regular Visit')?pick('Regular Visit','Regular Visit','定期上门服务'):serviceLabel(service);
        lines.push('','*'+pick('Pakej Termasuk','Package Includes','配套包括')+' ('+name+'):*');
        lines.push(warrantyLine(years));
        if(service==='Combine Maintenance'&&item.product.category==='Laundry'){
          lines.push(pick('📦 Self-Service Kit dihantar setiap 6 bulan','📦 Self-Service Kit delivered every 6 months','📦 每6个月寄送自助保养套件'));
          lines.push(pick('👨🏻‍🔧 Servis oleh juruteknik setiap 12 bulan','👨🏻‍🔧 Technician service every 12 months','👨🏻‍🔧 每12个月上门服务一次'));
        }else if(service.startsWith('Regular Visit')){
          const interval={'Regular Visit 1x/year':12,'Regular Visit 2x/year':6,'Regular Visit every 2 years':24,'Regular Visit 6M':6}[service]
            ||(service==='Regular Visit'?(item.product.category==='Water Purifier'?6:item.product.category==='Air Purifier'?12:null):null);
          lines.push('👨🏻‍🔧 '+(interval
            ?pick('Servis oleh juruteknik setiap '+interval+' bulan','Technician service every '+interval+' months','每'+interval+'个月上门服务一次')
            :pick('Servis oleh juruteknik','Technician service','上门服务')));
        }else{
          const detail=serviceDetail(item.product,item.plan)||serviceLabel(service);
          detail.split(' + ').forEach(part=>lines.push((/kit|filter|penapis|配送|寄送/i.test(part)?'📦 ':'👨🏻‍🔧 ')+part));
        }
      }else{
        // TVs have no maintenance visit; show only the plan warranty.
        lines.push('','*'+pick('Pakej Termasuk','Package Includes','配套包括')+':*',warrantyLine(years));
      }
    }
  });
  if(includeGift&&doubleMatchCartEligible())lines.push('',novemberGiftCartText());
  if(items.length>1){
    lines.push('','••••••••••••••••••••••••••••••••',tr('packageMsgSchedule'));
    const maxMonths=Math.max(...items.map(item=>planMonths(item.plan)));
    packagePricePeriods(month=>items.reduce((sum,item)=>sum+(month<=planMonths(item.plan)?priceFor(item,month):0),0),maxMonths)
      .forEach(period=>lines.push('• '+periodLine(period)));
  }
  return lines.join('\n');
}
function copyPackageCopywriting(){
  const txt=packageCopywriting();
  if(!txt)return toast(tr('addFirst'));
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(()=>toast(tr('packageMsgCopied')))
      .catch(()=>prompt(tr('packageMsgCopyPrompt'),txt));
  }else prompt(tr('packageMsgCopyPrompt'),txt);
}
function editSharedPackage(){
  document.body.classList.remove('shared-package-view');
  const u=new URL(location.href);u.searchParams.delete('share');u.searchParams.delete('q');history.replaceState({},'',u);syncUrl(false);
  $('catalogSection')?.scrollIntoView({behavior:'smooth',block:'start'});
}
async function wa(){
  // Reserve the popup in the click handler before the asynchronous short-link lookup.
  const popup=window.open('about:blank','_blank');
  const lines=[tr('waIntro')];
  cart.forEach(x=>lines.push('• '+x.qty+'x '+x.product.code+' — '+x.plan.years+(currentLang==='zh'?'年':'Y')+' '+serviceLabel(x.plan.service)+' — '+promoLabelFor(x)));
  const link=cart.length?(await customerShareUrl()).url:location.href;
  lines.push(tr('estimateNow')+': '+$('currentMonthly').textContent+'/'+tr('month'),link);
  const target='https://wa.me/601159726619?text='+encodeURIComponent(lines.join('\n'));
  if(popup)popup.location.replace(target);else location.href=target;
}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1800);}
window.scrollToCatalog=()=>$('catalogSection').scrollIntoView({behavior:'smooth',block:'start'});
window.scrollToPackage=()=>$('packageSide').scrollIntoView({behavior:'smooth',block:'start'});
document.addEventListener('DOMContentLoaded',async()=>{applyI18n();await loadFromUrl();const model=new URL(location.href).searchParams.get('model');if(model)$('search').value=model;renderCats();renderComboMenu();renderProducts();renderCart();loadSubmissionStatuses();$('langSelect').addEventListener('change',e=>setLanguage(e.target.value));$('search').addEventListener('input',renderProducts);$('sort').addEventListener('change',renderProducts);$('budget').addEventListener('input',budgetCheck);$('qtyInput').addEventListener('input',renderSelectionPreview);$('qtyInput').addEventListener('change',()=>{$('qtyInput').value=Math.max(1,Math.min(9,Math.floor(Number($('qtyInput').value)||1)));renderSelectionPreview();});$('modalAdd').onclick=addActive;$('copyCopyBtn').onclick=copySelectedCopywriting;$('comboAddBtn').onclick=addRefinedCombo;$('shareBtn').onclick=sharePackage;$('copyPackageBtn').onclick=copyPackageCopywriting;$('waBtn').onclick=wa;$('editSharedBtn').onclick=editSharedPackage;$('resetBtn').onclick=()=>{cart=[];renderCart();toast(tr('packageCleared'));};$('modal').addEventListener('click',e=>{if(e.target===$('modal'))closeModal();});$('comboModal').addEventListener('click',e=>{if(e.target===$('comboModal'))closeComboModal();});if(document.body.classList.contains('shared-package-view')&&cart.length)setTimeout(()=>scrollToPackage(),80);});
})();

