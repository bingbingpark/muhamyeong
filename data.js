const TYPES = {
  tea:{name:"차향 선비",hanja:"茶香",title:"한 모금의 여유를 아는",region:"무안",day:"DAY 1",place:"초의선사탄생지",experience:"다례 체험 · 무안소반",subtitle:"차 한 잔에 마음을 담다",tags:["고요한 취향","깊은 대화","나만의 속도"],description:"여행에서도 바쁘게 많은 것을 하기보다는 한 순간을 오래 음미하는 그대. 차의 향기, 볕이 드는 마루, 좋은 사람과 나누는 이야기에 마음이 머무는 선비요.",recommend:"초의선사탄생지에서 다례를 경험하고, 초의차와 황토·자색고구마 양갱을 담은 무안소반으로 차분한 여행의 첫 장을 열어 보시오.",col:0,row:0,color:"#426057"},
  craft:{name:"공예 선비",hanja:"工藝",title:"손끝으로 추억을 빚는",region:"무안",day:"DAY 1",place:"분청사기명장전시관",experience:"분청사기 감상 · 물레 체험",subtitle:"남도의 흙을 손으로 느끼다",tags:["직접 체험","정성","취향 수집"],description:"보기만 하는 여행보다 직접 만들어 보고 싶어 하는 그대. 손으로 빚은 물건에 담긴 이야기와 장인의 정성에 매력을 느끼고, 세상 하나뿐인 추억을 남기는 선비요.",recommend:"분청사기명장전시관에서 분청사기의 멋을 만나고, 명장의 작업장에서 직접 물레를 돌려 나만의 여행 기념품을 빚어 보시오.",col:1,row:0,color:"#5b5266"},
  rest:{name:"온기 선비",hanja:"溫氣",title:"느긋한 쉼을 즐길 줄 아는",region:"함평",day:"DAY 2",place:"함평해수찜치유센터",experience:"전통 해수찜 · 함평소반",subtitle:"바다의 온기로 몸과 마음을 쉬게 하다",tags:["여유로운 휴식","힐링","포근한 순간"],description:"여행이란 지친 일상에서 잠시 벗어나는 시간이라 여기는 그대. 따뜻한 공간에서 천천히 숨을 고르고 작은 즐거움을 만끽하는 데 능한 선비요.",recommend:"함평해수찜치유센터에서 전통 해수찜을 체험하고, 무화과 케이크와 복분자를 담은 함평소반을 곁들여 편안한 시간을 보내 보시오.",col:2,row:0,color:"#946b41"},
  walk:{name:"유람 선비",hanja:"遊覽",title:"발길 닿는 곳에서 보물을 찾는",region:"함평",day:"DAY 2",place:"주포한옥마을",experience:"해안 풍경 · 한옥마을 산책",subtitle:"서해를 따라 옛 고을을 걷다",tags:["골목 탐험","느린 산책","숨은 풍경"],description:"지도에 표시되지 않은 골목에도 호기심이 생기는 그대. 낯선 풍경을 걷다 우연히 발견하는 장면을 사랑하고, 여행 속 작은 발견을 오래 기억하는 선비요.",recommend:"돌머리해안을 지나 바다와 한옥이 어우러지는 주포한옥마을을 천천히 산책해 보시오. 남도의 풍경 속에서 그대만의 순간을 발견할 것이오.",col:0,row:1,color:"#385e57"},
  food:{name:"미식 선비",hanja:"美食",title:"맛으로 고을의 이야기를 읽는",region:"영광",day:"DAY 3",place:"법성포 굴비거리",experience:"굴비 엮기 체험 · 자유 중식",subtitle:"영광의 진미를 맛보다",tags:["로컬 맛집","시장 구경","지역 먹거리"],description:"여행 계획을 짤 때 먹거리부터 살피는 그대. 시장의 향기와 지역의 손맛을 기꺼이 찾아 나서고, 한 끼의 식사로 고을을 이해하는 선비요.",recommend:"법성포 굴비거리에서 굴비의 이야기와 엮기 체험을 만나고, 고을유람 시간에 마음에 드는 가게를 찾아 영광의 맛을 즐겨 보시오.",col:1,row:1,color:"#963c2e"},
  sunset:{name:"낭만 선비",hanja:"浪漫",title:"아름다운 순간을 오래 간직하는",region:"영광",day:"DAY 3",place:"가마미해변",experience:"서해 일몰 감상 · 영광소반",subtitle:"노을에 남도의 추억을 물들이다",tags:["감성 여행","사진 기록","석양 바라보기"],description:"같은 장소라도 빛과 바람이 달라지면 새로운 풍경을 보는 그대. 사진 한 장, 오래 기억할 순간, 마음에 남는 이야기를 여행의 보물로 여기는 선비요.",recommend:"가마미해변에서 서해의 노을을 바라보고, 모싯잎송편을 담은 영광소반과 함께 무함영 여행의 마지막 장면을 마음에 담아 보시오.",col:2,row:1,color:"#34506d"}
};
const QUESTIONS = [
 {text:"남도로 떠나는 날, 그대의 가장 큰 기대는 무엇이오?",detail:"여행을 생각할 때 가장 먼저 떠오르는 장면을 고르시오.",options:[
  {label:"조용한 곳에서 향 좋은 차 한 잔",scores:["tea","rest"]},
  {label:"낯선 골목과 풍경을 찾아 걷기",scores:["walk","sunset"]},
  {label:"지역에서만 맛볼 수 있는 한 끼",scores:["food","walk"]},
  {label:"새로운 체험으로 무언가 직접 만들어 보기",scores:["craft","tea"]}]},
 {text:"오랜만에 아무 일정도 없는 휴일이 생겼소.",detail:"그대라면 그 하루를 어찌 보내겠소?",options:[
  {label:"따뜻한 곳에서 푹 쉬며 재충전하기",scores:["rest","tea"]},
  {label:"작은 전시나 공방을 찾아가 보기",scores:["craft","walk"]},
  {label:"해 질 무렵 풍경 좋은 곳 찾아가기",scores:["sunset","rest"]},
  {label:"처음 보는 동네를 목적 없이 걸어보기",scores:["walk","food"]}]},
 {text:"고을의 장터에서 기념품을 고르는 그대.",detail:"무엇이 가장 마음을 사로잡겠소?",options:[
  {label:"지역에서 기른 차와 향긋한 다과",scores:["tea","food"]},
  {label:"장인의 손길이 담긴 도자기 한 점",scores:["craft","tea"]},
  {label:"가족과 나눌 맛있는 지역 특산품",scores:["food","rest"]},
  {label:"그날의 풍경을 담을 사진이나 엽서",scores:["sunset","walk"]}]},
 {text:"벗과 함께 여행하는 중, 자유시간이 주어졌소.",detail:"그대가 가장 먼저 제안할 것은?",options:[
  {label:"경치 좋은 마루에서 차를 마시며 이야기하자",scores:["tea","rest"]},
  {label:"뜨끈한 해수찜을 즐기고 쉬어 가자",scores:["rest","food"]},
  {label:"한옥 골목을 따라 바다가 보이는 곳까지 걷자",scores:["walk","sunset"]},
  {label:"노을 명당을 찾아 추억 사진을 남기자",scores:["sunset","walk"]}]},
 {text:"여행 중 가장 기억에 남을 한 끼를 고른다면?",detail:"그대의 미식 취향을 보여 주시오.",options:[
  {label:"차의 향과 어우러지는 작은 다과",scores:["tea","craft"]},
  {label:"그 지역 사람들의 손맛이 느껴지는 전통 음식",scores:["food","walk"]},
  {label:"몸과 마음이 편안해지는 따뜻한 간식",scores:["rest","food"]},
  {label:"아름다운 풍경을 바라보며 먹는 피크닉",scores:["sunset","tea"]}]},
 {text:"갑자기 비가 내려 예정된 야외 일정이 바뀌었소.",detail:"이때 그대는 어떤 즐거움을 발견하겠소?",options:[
  {label:"공방에 들러 어설퍼도 직접 작품을 만들어 본다",scores:["craft","tea"]},
  {label:"비 오는 소리를 들으며 가만히 쉰다",scores:["rest","sunset"]},
  {label:"장터의 작은 식당에 들어가 현지식을 맛본다",scores:["food","walk"]},
  {label:"우산을 쓰고 새로운 골목의 정취를 느낀다",scores:["walk","sunset"]}]},
 {text:"나중에도 이 여행을 기억하게 해 줄 것은 무엇이오?",detail:"가장 오래 마음에 남을 것을 고르시오.",options:[
  {label:"내 손으로 정성껏 빚어 만든 기념품",scores:["craft","tea"]},
  {label:"바다와 지붕이 겹쳐 보이던 작은 골목",scores:["walk","sunset"]},
  {label:"빛이 물든 노을과 그때 찍은 사진 한 장",scores:["sunset","walk"]},
  {label:"한 잔의 차를 사이에 두고 나눈 이야기",scores:["tea","rest"]}]},
 {text:"서울로 돌아가기 전, 마지막으로 하고 싶은 일은?",detail:"그대 여행의 마지막 장면을 완성하시오.",options:[
  {label:"아쉬움을 달래며 한 번 더 편히 쉬기",scores:["rest","tea"]},
  {label:"맛본 음식을 다시 먹고 특산품도 구입하기",scores:["food","craft"]},
  {label:"지역의 장인에게 이야기를 듣고 기억하기",scores:["craft","walk"]},
  {label:"해가 지는 순간까지 바다를 바라보기",scores:["sunset","rest"]}]}
];
if(typeof module!=="undefined") module.exports={TYPES,QUESTIONS};
