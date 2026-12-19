(()=>{
const balance={"frontier":{"npcs":[{"id":0,"name":"한서린","role":"신호 분석관","zone":"plaza","x":0,"y":46,"line":"밤마다 수신기가 내일 날짜를 찍어요. 시계를 세 번이나 바꿨는데도.","color":"#bc9168","pace":1,"roam":5,"service":"talk"},{"id":1,"name":"노아 린","role":"채굴 장비점","zone":"plaza","x":-178,"y":-34,"line":"손목부터 지켜. 곡괭이는 고쳐도 손목은 오래 걸려.","color":"#81aaa4","pace":1.25,"roam":9,"service":"talk"},{"id":2,"name":"이라 벡","role":"무기점","zone":"plaza","x":186,"y":-34,"line":"먼저 소리를 들어. 협곡에서는 반사음이 한 발 더 쏜다.","color":"#a498b9","pace":1.5,"roam":13,"service":"talk"},{"id":3,"name":"타오","role":"방어구점","zone":"plaza","x":-434,"y":151,"line":"이 판재의 흠집은 내가 냈지. 진공에서 깨질 놈은 미리 걸러야 해.","color":"#989e80","pace":1.75,"roam":17,"service":"talk"},{"id":4,"name":"민재","role":"산업 설비점","zone":"plaza","x":280,"y":193,"line":"회로에 내 이름 대신 딸의 별자리를 새겼어.","color":"#c28174","pace":2,"roam":5,"service":"talk"},{"id":5,"name":"엘리 코","role":"건설 자재점","zone":"plaza","x":-89,"y":196,"line":"기초는 수평으로. 오래 살 집이라면 창은 동쪽으로.","color":"#bc9168","pace":2.25,"roam":9,"service":"talk"},{"id":6,"name":"다니엘","role":"광물 거래소","zone":"plaza","x":180,"y":202,"line":"헤일로가 요 며칠 규석만 싹 쓸어 가더군.","color":"#81aaa4","pace":2.5,"roam":13,"service":"market"},{"id":7,"name":"오윤","role":"우주선 정비소","zone":"port","x":-212,"y":-43,"line":"선체가 열을 먹으면 팽창해. 그런데 이 균열은 차가워질 때 자랐어.","color":"#a498b9","pace":1,"roam":17,"service":"talk"},{"id":8,"name":"로지","role":"개척 은행","zone":"plaza","x":-303,"y":-132,"line":"잔고는 숨겨도 송금 시각은 못 숨겨요. 이상한 장부를 하나 봤죠.","color":"#989e80","pace":1.25,"roam":5,"service":"bank"},{"id":9,"name":"픽스","role":"궤도 오락실","zone":"plaza","x":309,"y":-121,"line":"회전등을 따라가. 중앙에 올 때 한 번만 눌러!","color":"#c28174","pace":1.5,"roam":9,"service":"game"},{"id":10,"name":"세라","role":"개척 조합장","zone":"base","x":-188,"y":70,"line":"이 땅의 첫 계약서에는 대기가 없다는 말만 열두 번 나와. 지하 얘기는 없었지.","color":"#bc9168","pace":1.75,"roam":13,"service":"research"},{"id":11,"name":"LY-9","role":"항법 인격","zone":"cabin","x":99,"y":-48,"line":"항해 기록에서 삭제된 11초를 복원 중입니다.","color":"#81aaa4","pace":2,"roam":17,"service":"talk"},{"id":12,"name":"리오","role":"공생 연구원","zone":"field","x":-153,"y":155,"line":"생물들이 안테나 쪽으로 귀를 접어. 우리에게 안 들리는 저주파일까?","color":"#a498b9","pace":2.25,"roam":5,"service":"talk"},{"id":13,"name":"맥","role":"발파 반장","zone":"mine","x":110,"y":29,"line":"발파를 멈췄는데도 암벽이 같은 박자로 응답해.","color":"#989e80","pace":2.5,"roam":9,"service":"talk"},{"id":14,"name":"주이","role":"지층 감정사","zone":"mine-2","x":110,"y":29,"line":"충돌층 아래쪽에 정밀 가공 흔적이라니. 연대가 맞지 않아.","color":"#c28174","pace":1,"roam":13,"service":"talk"},{"id":15,"name":"알마","role":"구조대장","zone":"mine-3","x":110,"y":29,"line":"사고 전 마지막 교신은 비명이 아니었어. 숫자를 읽고 있었지.","color":"#bc9168","pace":1.25,"roam":17,"service":"talk"},{"id":16,"name":"눈","role":"저온 기술자","zone":"mine-4","x":110,"y":29,"line":"서리가 낀 부분만 글자가 남아. 얼음이 주파수를 골라내는 것 같아.","color":"#81aaa4","pace":1.5,"roam":5,"service":"talk"},{"id":17,"name":"차오","role":"기업 감사관","zone":"mine-5","x":110,"y":29,"line":"검은 장부? 그보다 검은 건 구조선을 돌려보낸 서명이야.","color":"#a498b9","pace":1.75,"roam":9,"service":"talk"},{"id":18,"name":"아라","role":"심부 관측자","zone":"mine-6","x":110,"y":29,"line":"이 벽은 함선의 진동에만 반응해. 이쪽을 보고 있어.","color":"#989e80","pace":2,"roam":13,"service":"talk"},{"id":19,"name":"에단","role":"헤일로 교섭관","zone":"port","x":186,"y":183,"line":"헤일로의 경쟁사 오르트가 신호를 먼저 샀어요. 구조대가 아니라 채굴권을 보냈죠.","color":"#c28174","pace":2.25,"roam":17,"service":"talk"}],"quests":[{"id":0,"npc":0,"type":"메인","title":"01 / 잃어버린 박자","line":"수신기의 시각과 선내 시계가 어긋나요. LY-9의 항해 기록을 읽어 줘요.","goals":"talk11:1","pre":"","ending":"누락된 11초마다 제1갱도 차단기가 떨어졌어요. 맥을 찾아가요.","branch":0,"secret":"","xp":40,"cr":60,"ore":1,"tool":-1,"plan":"","choices":"","after":""},{"id":1,"npc":13,"type":"메인","title":"01 / 돌이 대답할 때","line":"송신기를 껐는데도 벽이 울린다. 광석을 떼어 내고 주이에게 단면을 보여 줘.","goals":"mine:2 talk14:1","pre":"0","ending":"반사면이 층마다 정확히 반 파장 차이야. 누군가 돌로 안테나를 만들었어.","branch":0,"secret":"","xp":43,"cr":64,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":2,"npc":10,"type":"메인","title":"01 / 행성의 귀","line":"개척지에 연구소를 세워. 광맥 밖 흙에서도 신호가 잡히는지 보자.","goals":"lab:1 dig:1","pre":"1","ending":"충돌구보다 오래된 규소 격자야. 소멸한 문명이 행성을 통째로 수신기로 썼다면?","branch":0,"secret":"","xp":46,"cr":68,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":3,"npc":0,"type":"메인","title":"02 / 원본의 주인","line":"헤일로가 원본을 요구했어요. 은행 기록과 기업의 말을 모두 들어 봐요.","goals":"talk8:1 talk19:1","pre":"2","ending":"서명했어요. 이제 우리 기록에도 당신의 선택이 남아요.","branch":0,"secret":"","xp":49,"cr":72,"ore":-1,"tool":-1,"plan":"","choices":"조합에 공개한다|기업 금고에 봉인한다","after":"조합의 수신기 수백 대가 같은 좌표를 가리켜요.|금고는 닫혔는데, 신호가 밖에서 들려요."},{"id":4,"npc":10,"type":"메인","title":"02 / 열린 주파수","line":"조합원들이 각자 수신기를 켰어. 붉은 협곡에서 반송파를 찾아 줘.","goals":"region1:1 research:1","pre":"3","ending":"한 곳에서 온 신호가 아니야. 우리가 밟는 지각 전체가 송신기야.","branch":1,"secret":"","xp":52,"cr":76,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":5,"npc":19,"type":"메인","title":"02 / 비공개 항로","line":"원본은 봉인했다. 제3갱도 구조대장의 진술과 선내 기록을 대조해.","goals":"talk15:1 talk11:1","pre":"3","ending":"우리가 지운 건 좌표였어. 첫 구조선이 아직 거기서 귀환 신호를 보내고 있거든.","branch":2,"secret":"","xp":55,"cr":80,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":6,"npc":11,"type":"메인","title":"02 / 먼저 도착한 메아리","line":"원본과 재생 신호의 도플러 편이를 비교하려면 우주항에 들렀다 돌아와야 합니다.","goals":"visitport:1 talk7:1","pre":"4|5","ending":"미래 시각은 예언이 아닙니다. 우리 항법기의 다음 송신 예약표입니다. 누가 암호를 알았을까요?","branch":0,"secret":"","xp":58,"cr":84,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":7,"npc":1,"type":"튜토리얼","title":"첫 교대","line":"첫 광물을 캐고 돌아와. 공구 관리법도 알려 주지.","goals":"mine:1","pre":"","ending":"잘했어. T에서 도구를 고쳐. 이 강화 곡괭이는 네 거야.","branch":0,"secret":"","xp":61,"cr":88,"ore":-1,"tool":1,"plan":"","choices":"","after":""},{"id":8,"npc":12,"type":"서브","title":"비늘 아래","line":"이곳 생물을 관찰하고 위협적인 개체를 제압해 표본을 확보해.","goals":"observe:1 kill:1","pre":"","ending":"감각모가 광물과 같은 주기로 떨려.","branch":0,"secret":"","xp":64,"cr":92,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":9,"npc":4,"type":"서브","title":"햇빛을 담는 상자","line":"태양광 발전기와 배터리를 직접 설치해 줘.","goals":"solar:1 cell:1","pre":"","ending":"밤을 견딜 첫 전력망이야.","branch":0,"secret":"","xp":67,"cr":96,"ore":-1,"tool":-1,"plan":"축전 모듈","choices":"","after":""},{"id":10,"npc":5,"type":"연계","title":"무인 교대","line":"광맥에 채굴기를 세우고 벨트로 첫 화물을 보내 줘.","goals":"rig:1 ship:1","pre":"9","ending":"이제 사람이 없어도 광석이 움직이는군.","branch":0,"secret":"","xp":70,"cr":100,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":11,"npc":6,"type":"서브","title":"순도 보증","line":"직접 만든 철괴 두 개를 보급함에 넣고 여기로 돌아와.","goals":"forge:1 deliver102:2","pre":"","ending":"기포 하나 없군. 이 로트는 조합이 살게.","branch":0,"secret":"","xp":73,"cr":104,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":12,"npc":7,"type":"반복","title":"귀환선 보수","line":"보급함에 구리광석 두 개를 맡겨 줘. 출항 전 방열판이 필요해.","goals":"deliver1:2","pre":"","ending":"다음 정비 때도 부탁해.","branch":0,"secret":"","xp":76,"cr":108,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":13,"npc":18,"type":"히든","title":"수면 아래의 별","line":"심연 분화구에서 벽의 무늬와 같은 구조를 찾아 줘.","goals":"region5:1 research:1","pre":"","ending":"좌표가 하나 더 있어. 지도의 바깥쪽에.","branch":0,"secret":"visitmine-6","xp":79,"cr":112,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":14,"npc":8,"type":"서브","title":"신탁의 조건","line":"은행에 예치하고 거래소에 광물을 팔아 첫 독립 장부를 만들어 봐요.","goals":"deposit:1 sell:1","pre":"","ending":"그 누구의 서명도 필요 없는 당신의 장부예요.","branch":0,"secret":"","xp":82,"cr":116,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":15,"npc":16,"type":"히든","title":"영하의 편지","line":"극저온 지대의 얼음 결정에 남아 있는 잔향을 기록해 줘.","goals":"region4:1","pre":"","ending":"짧은 두 번, 긴 한 번. 구조대의 옛 호출 부호야.","branch":0,"secret":"visitmine-4","xp":85,"cr":120,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":16,"npc":3,"type":"서브","title":"먼지 막이","line":"바람막이 벽과 출입문을 설치해 줘.","goals":"wall:1 door:1","pre":"","ending":"이제 기압 차를 시험할 수 있겠어.","branch":0,"secret":"","xp":88,"cr":124,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":17,"npc":2,"type":"서브","title":"협곡 순찰","line":"협곡에 도달하고 야생 개체 두 마리를 처치해 줘.","goals":"region1:1 kill:2","pre":"","ending":"다음 보급대는 안심하고 보내도 되겠군.","branch":0,"secret":"","xp":91,"cr":128,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":18,"npc":7,"type":"메인","title":"03 / 잔광 항법","line":"선체를 긁어낸 자리에 헤일로 화물선의 식별판이 겹쳐 있었어요. 세라와 LY-9에게 각각 대조를 맡겨 줘요.","goals":"talk10:1 talk11:1","pre":"6","ending":"번호는 같지만 두 번의 도착 사이에 이 항성은 공전 궤도를 세 바퀴 돌았어요.","branch":0,"secret":"","xp":63,"cr":90,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":19,"npc":10,"type":"메인","title":"03 / 유리 속의 시계","line":"결정 황무지에서 받은 방사선과 지하 암석의 결함을 비교하자. 갇힌 전하가 누적된 시간을 읽을 수 있어.","goals":"region3:1 dig:1 research:1","pre":"18","ending":"최초 피폭은 개척선 도착 이전이야. 신호는 우리 항로의 복사본을 이미 가지고 있었어.","branch":0,"secret":"","xp":75,"cr":112,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":20,"npc":19,"type":"메인","title":"03 / 유령 회사","line":"헤일로가 판 건 땅이 아닙니다. 송신 예약권이죠. 은행과 6갱도의 수신 기록을 대조해 봐요.","goals":"talk8:1 talk18:1","pre":"19","ending":"첫 예약자는 회사가 아니라 구조선의 자동 조난 비콘이었어요. 그런데 두 번째 서명은 당신 거군요.","branch":0,"secret":"","xp":90,"cr":140,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":21,"npc":13,"type":"서브","title":"환기구의 붉은 먼지","line":"환기구에 붙은 먼지는 광산 것이 아니야. 협곡 정찰 후 필터 보수용 철괴를 가져오게.","goals":"region1:1 deliver102:1","pre":"","ending":"필터에 얇은 비늘이 끼어 있었네. 바람이 거꾸로 불고 있어.","branch":0,"secret":"","xp":30,"cr":59,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":22,"npc":5,"type":"서브","title":"마지막 구리선","line":"북쪽 대피소에 쓸 배선이 모자랍니다. 구리를 직접 캔 뒤 배선으로 가공해 보급함에 넣어 주세요.","goals":"mine:1 deliver105:1","pre":"","ending":"문이 열렸어요. 안쪽에서 어린 대원들의 이름이 적힌 교대표가 나왔습니다.","branch":0,"secret":"","xp":42,"cr":84,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":23,"npc":11,"type":"연계","title":"운항 기록의 틈","line":"대피소의 이름을 선원 명부와 대조합니다. 정비소를 들러 제어 모듈을 전달해 주십시오.","goals":"talk7:1 deliver107:1","pre":"22","ending":"명부의 마지막 행에 승선 예정일 대신 이번 항해의 착륙 시각이 기록되어 있습니다.","branch":0,"secret":"","xp":63,"cr":130,"ore":-1,"tool":-1,"plan":"","choices":"","after":""},{"id":24,"npc":17,"type":"히든","title":"소리 없는 우뢰","line":"분화구 번개는 소리보다 먼저 암반을 울려요. 궤도의 수신기와 비교해 주세요.","goals":"region5:1 talk0:1","pre":"","ending":"수신기의 잡음과 낙뢰 간격이 같아요. 하늘이 아니라 지하에서 시작된 방전이네요.","branch":0,"secret":"visitmine-5","xp":58,"cr":110,"ore":-1,"tool":-1,"plan":"","choices":"","after":""}],"goods":[{"shop":1,"item":"tool1","name":"강화 곡괭이","buy":120,"sell":0,"stock":1,"effect":2.4,"tier":2},{"shop":1,"item":"tool2","name":"소형 전동 채굴기","buy":240,"sell":0,"stock":1,"effect":3.2,"tier":3},{"shop":1,"item":"tool3","name":"산업용 드릴","buy":360,"sell":0,"stock":1,"effect":4,"tier":4},{"shop":1,"item":"tool4","name":"플라즈마 드릴","buy":480,"sell":0,"stock":1,"effect":5.2,"tier":5},{"shop":1,"item":"tool5","name":"위상 채굴기","buy":600,"sell":0,"stock":1,"effect":6,"tier":6},{"shop":2,"item":"attack","name":"펄스 증폭기 1","buy":160,"sell":0,"stock":1,"effect":3,"tier":1},{"shop":3,"item":"armor","name":"세라믹 장갑 1","buy":140,"sell":0,"stock":1,"effect":2,"tier":1},{"shop":2,"item":"attack","name":"펄스 증폭기 2","buy":320,"sell":0,"stock":1,"effect":6,"tier":2},{"shop":3,"item":"armor","name":"세라믹 장갑 2","buy":280,"sell":0,"stock":1,"effect":4,"tier":2},{"shop":2,"item":"attack","name":"펄스 증폭기 3","buy":480,"sell":0,"stock":1,"effect":9,"tier":3},{"shop":3,"item":"armor","name":"세라믹 장갑 3","buy":420,"sell":0,"stock":1,"effect":6,"tier":3},{"shop":7,"item":"hull","name":"선체 보강판","buy":250,"sell":0,"stock":1,"effect":5,"tier":1},{"shop":6,"item":"0","name":"철광석","buy":15,"sell":6,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"1","name":"구리광석","buy":15,"sell":6,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"2","name":"탄소질 광석","buy":15,"sell":6,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"3","name":"규석","buy":15,"sell":6,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"4","name":"수빙","buy":15,"sell":6,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"5","name":"보크사이트","buy":35,"sell":16,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"6","name":"니켈광석","buy":35,"sell":16,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"7","name":"리튬 광석","buy":35,"sell":16,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"8","name":"황철석","buy":35,"sell":16,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"9","name":"티타늄 광석","buy":55,"sell":26,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"10","name":"금광석","buy":55,"sell":26,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"11","name":"백금 광석","buy":55,"sell":26,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"12","name":"코발트 광석","buy":55,"sell":26,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"13","name":"우라늄 광석","buy":75,"sell":36,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"14","name":"이리듐 광석","buy":75,"sell":36,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"15","name":"아르곤 포집석","buy":75,"sell":36,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"16","name":"위상 결정","buy":95,"sell":46,"stock":90,"effect":0,"tier":0},{"shop":6,"item":"17","name":"흑요 핵","buy":95,"sell":46,"stock":90,"effect":0,"tier":0},{"shop":4,"item":"100","name":"암석","buy":40,"sell":17,"stock":40,"effect":0,"tier":0},{"shop":4,"item":"101","name":"먼지","buy":41,"sell":18,"stock":40,"effect":0,"tier":0},{"shop":4,"item":"102","name":"철괴","buy":42,"sell":19,"stock":40,"effect":0,"tier":0},{"shop":4,"item":"103","name":"구리괴","buy":43,"sell":20,"stock":40,"effect":0,"tier":0},{"shop":4,"item":"104","name":"강판","buy":44,"sell":21,"stock":40,"effect":0,"tier":0},{"shop":4,"item":"105","name":"배선","buy":45,"sell":22,"stock":40,"effect":0,"tier":0},{"shop":4,"item":"106","name":"회로 부품","buy":46,"sell":23,"stock":40,"effect":0,"tier":0},{"shop":4,"item":"107","name":"제어 모듈","buy":47,"sell":24,"stock":40,"effect":0,"tier":0},{"shop":5,"item":"0","name":"철광석","buy":15,"sell":6,"stock":150,"effect":0,"tier":0},{"shop":5,"item":"1","name":"구리광석","buy":15,"sell":6,"stock":150,"effect":0,"tier":0},{"shop":5,"item":"3","name":"규석","buy":15,"sell":6,"stock":150,"effect":0,"tier":0},{"shop":6,"item":"loot키틴편","name":"키틴편","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot생체 조직","name":"생체 조직","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot규소점액","name":"규소점액","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot적색비늘","name":"적색비늘","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot인대","name":"인대","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot광물턱","name":"광물턱","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot냉각낭","name":"냉각낭","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot얼음갑각","name":"얼음갑각","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot부유막","name":"부유막","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot감각모","name":"감각모","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot포자낭","name":"포자낭","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot자기섬유","name":"자기섬유","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot현무핵","name":"현무핵","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot심연촉수","name":"심연촉수","buy":0,"sell":22,"stock":0,"effect":0,"tier":0},{"shop":6,"item":"loot중력핵","name":"중력핵","buy":0,"sell":22,"stock":0,"effect":0,"tier":0}],"jobs":[{"name":"광부","target":8,"gain":3},{"name":"탐험가","target":3,"gain":20},{"name":"사냥꾼","target":4,"gain":5},{"name":"산업 운영자","target":10,"gain":2},{"name":"상인","target":5,"gain":4}],"start":350,"threshold":150,"reach":62,"gameCost":5,"gamePrize":12,"repeatSec":180,"fee":2,"tax":3,"history":40,"gameMs":1300,"window":0.14},"subsoil":{"cell":32,"range":65,"slope":7,"body":"Aster-04","craterMargin":34,"veinMs":2300,"veinYield":1,"profiles":["풍화 퇴적층","충돌 각력암"],"loose":["암석","먼지"],"springs":[{"id":0,"max":1500,"waitSec":120,"perMinute":30,"renew":1},{"id":1,"max":1650,"waitSec":180,"perMinute":22,"renew":1},{"id":2,"max":1500,"waitSec":240,"perMinute":18,"renew":1},{"id":3,"max":1800,"waitSec":150,"perMinute":25,"renew":1},{"id":4,"max":1600,"waitSec":180,"perMinute":24,"renew":1},{"id":5,"max":1500,"waitSec":240,"perMinute":20,"renew":1}],"limits":[2,4,6,8,10,12],"layers":[{"meters":2,"ms":2600,"table":0},{"meters":4,"ms":4100,"table":0},{"meters":6,"ms":5600,"table":1},{"meters":8,"ms":7100,"table":1},{"meters":10,"ms":8600,"table":2},{"meters":12,"ms":10100,"table":2}],"strata":[{"profile":0,"capacity":12,"renew":0,"resetSec":86400},{"profile":1,"capacity":12,"renew":1,"resetSec":21600}],"drops":[{"profile":0,"table":0,"item":-3,"percent":35,"count":0,"special":0},{"profile":0,"table":0,"item":-2,"percent":25,"count":2,"special":0},{"profile":0,"table":0,"item":-1,"percent":26,"count":1,"special":0},{"profile":0,"table":0,"item":0,"percent":12,"count":1,"special":0},{"profile":0,"table":0,"item":10,"percent":2,"count":1,"special":1},{"profile":0,"table":1,"item":-3,"percent":26,"count":0,"special":0},{"profile":0,"table":1,"item":-2,"percent":19,"count":2,"special":0},{"profile":0,"table":1,"item":-1,"percent":30,"count":1,"special":0},{"profile":0,"table":1,"item":3,"percent":20,"count":1,"special":0},{"profile":0,"table":1,"item":12,"percent":5,"count":1,"special":1},{"profile":0,"table":2,"item":-3,"percent":19,"count":0,"special":0},{"profile":0,"table":2,"item":-2,"percent":11,"count":2,"special":0},{"profile":0,"table":2,"item":-1,"percent":30,"count":1,"special":0},{"profile":0,"table":2,"item":6,"percent":28,"count":1,"special":0},{"profile":0,"table":2,"item":11,"percent":12,"count":1,"special":1},{"profile":1,"table":0,"item":-3,"percent":30,"count":0,"special":0},{"profile":1,"table":0,"item":-2,"percent":18,"count":2,"special":0},{"profile":1,"table":0,"item":-1,"percent":34,"count":1,"special":0},{"profile":1,"table":0,"item":1,"percent":14,"count":1,"special":0},{"profile":1,"table":0,"item":9,"percent":4,"count":1,"special":1},{"profile":1,"table":1,"item":-3,"percent":21,"count":0,"special":0},{"profile":1,"table":1,"item":-2,"percent":13,"count":2,"special":0},{"profile":1,"table":1,"item":-1,"percent":34,"count":1,"special":0},{"profile":1,"table":1,"item":6,"percent":24,"count":1,"special":0},{"profile":1,"table":1,"item":11,"percent":8,"count":1,"special":1},{"profile":1,"table":2,"item":-3,"percent":16,"count":0,"special":0},{"profile":1,"table":2,"item":-2,"percent":9,"count":2,"special":0},{"profile":1,"table":2,"item":-1,"percent":29,"count":1,"special":0},{"profile":1,"table":2,"item":9,"percent":30,"count":1,"special":1},{"profile":1,"table":2,"item":14,"percent":16,"count":1,"special":1}]},"construction":{"refund":0.6,"relief":6,"limit":480,"storage":36,"reserves":[600,1500],"ore":[0,1,3],"nodes":[[169,107],[-486,-157],[521,-146],[-718,322],[662,349],[-94,361]],"buildings":[{"key":"pad","name":"착륙장","group":0,"w":144,"d":112,"snap":16,"cost":[[0,15],[1,6],[3,3]],"power":0,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"home","name":"거주 시설","group":0,"w":80,"d":64,"snap":8,"cost":[[0,10],[1,4],[3,2]],"power":-2,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"store","name":"창고","group":0,"w":72,"d":56,"snap":8,"cost":[[0,8],[1,3]],"power":-1,"slots":36,"ports":["in","out"],"energy":0,"recipes":[]},{"key":"lab","name":"연구 시설","group":0,"w":80,"d":64,"snap":8,"cost":[[0,9],[1,6],[3,4]],"power":-5,"slots":0,"ports":["in"],"energy":0,"recipes":[]},{"key":"bench","name":"작업대","group":0,"w":48,"d":32,"snap":8,"cost":[[0,5],[1,2]],"power":-1,"slots":4,"ports":["in","out"],"energy":0,"recipes":[]},{"key":"floor","name":"바닥재","group":1,"w":32,"d":32,"snap":8,"cost":[[0,1]],"power":0,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"wall","name":"벽체","group":1,"w":32,"d":8,"snap":4,"cost":[[0,2]],"power":0,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"door","name":"출입문","group":1,"w":32,"d":8,"snap":4,"cost":[[0,2],[1,1]],"power":-1,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"lamp","name":"조명","group":1,"w":12,"d":12,"snap":4,"cost":[[0,1],[1,1],[3,1]],"power":-1,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"fence","name":"울타리","group":1,"w":32,"d":8,"snap":4,"cost":[[0,1]],"power":0,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"drum","name":"산업용 탱크","group":1,"w":24,"d":24,"snap":4,"cost":[[0,2],[1,1]],"power":0,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"rig","name":"자동 채굴기","group":2,"w":48,"d":48,"snap":4,"cost":[[0,8],[1,4]],"power":-6,"slots":4,"ports":["out"],"energy":0,"recipes":[]},{"key":"kiln","name":"제련기","group":2,"w":48,"d":48,"snap":8,"cost":[[0,7],[1,3],[3,2]],"power":-7,"slots":6,"ports":["in","out"],"energy":0,"recipes":[]},{"key":"mill","name":"가공기","group":2,"w":64,"d":48,"snap":8,"cost":[[0,8],[1,5],[3,1]],"power":-6,"slots":6,"ports":["in","out"],"energy":0,"recipes":[]},{"key":"gen","name":"발전기","group":2,"w":48,"d":48,"snap":8,"cost":[[0,6],[1,4]],"power":20,"slots":4,"ports":["in"],"energy":0,"recipes":[]},{"key":"cell","name":"배터리","group":2,"w":32,"d":32,"snap":8,"cost":[[0,4],[1,4],[3,2]],"power":0,"slots":0,"ports":[],"energy":120,"recipes":[]},{"key":"belt","name":"컨베이어","group":3,"w":16,"d":16,"snap":4,"cost":[[0,1]],"power":-1,"slots":1,"ports":["in","out"],"energy":0,"recipes":[]},{"key":"split","name":"분배기","group":3,"w":32,"d":32,"snap":4,"cost":[[0,3],[1,2]],"power":-1,"slots":3,"ports":["in","out","leftOut","rightOut"],"energy":0,"recipes":[]},{"key":"merge","name":"합류기","group":3,"w":32,"d":32,"snap":4,"cost":[[0,3],[1,2]],"power":-1,"slots":3,"ports":["in","out","leftIn","rightIn"],"energy":0,"recipes":[]},{"key":"bore","name":"지하 굴착기","group":4,"w":48,"d":48,"snap":4,"cost":[[0,10],[1,4]],"power":-8,"slots":6,"ports":["out"],"energy":0,"recipes":[]},{"key":"assembly","name":"조립기","group":4,"w":64,"d":64,"snap":4,"cost":[[0,12],[1,6]],"power":-9,"slots":8,"ports":["in","leftIn","out"],"energy":0,"recipes":[]},{"key":"solar","name":"태양광 발전기","group":4,"w":64,"d":64,"snap":4,"cost":[[0,6],[1,4]],"power":16,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"pole","name":"전력 중계기","group":4,"w":16,"d":16,"snap":4,"cost":[[0,2],[1,2]],"power":0,"slots":0,"ports":[],"energy":0,"recipes":[]},{"key":"bend","name":"곡선 벨트","group":4,"w":16,"d":16,"snap":4,"cost":[[0,1],[1,1]],"power":-1,"slots":1,"ports":["leftIn","out"],"energy":0,"recipes":[]},{"key":"reverse","name":"역곡선 벨트","group":4,"w":16,"d":16,"snap":4,"cost":[[0,1],[1,1]],"power":-1,"slots":1,"ports":["rightIn","out"],"energy":0,"recipes":[]}],"scatter":8,"requestBurst":12,"requestRate":6},"minerals":[{"id":0,"name":"철광석","grade":0,"weight":26,"units":8,"hardness":1,"regen":20,"color":"#bd836a","description":"제련 후 구조재와 기계 부품에 쓰인다."},{"id":1,"name":"구리광석","grade":0,"weight":22,"units":7,"hardness":1.1,"regen":25,"color":"#77b6a1","description":"전선과 열교환기에 쓰이는 구리의 원료."},{"id":2,"name":"탄소질 광석","grade":0,"weight":19,"units":9,"hardness":1,"regen":22,"color":"#777f91","description":"제련 환원제와 탄소 소재의 원료."},{"id":3,"name":"규석","grade":0,"weight":18,"units":7,"hardness":1.2,"regen":32,"color":"#ddd1ba","description":"유리와 반도체용 규소의 원료."},{"id":4,"name":"수빙","grade":0,"weight":15,"units":6,"hardness":1,"regen":45,"color":"#a6d5eb","description":"녹이면 물을 얻을 수 있는 얼음."},{"id":5,"name":"보크사이트","grade":1,"weight":9,"units":6,"hardness":1.55,"regen":45,"color":"#da976b","description":"가벼운 알루미늄을 추출하는 광석."},{"id":6,"name":"니켈광석","grade":1,"weight":8,"units":6,"hardness":1.7,"regen":62,"color":"#b8b986","description":"내열 합금의 원료."},{"id":7,"name":"리튬 광석","grade":1,"weight":7,"units":5,"hardness":1.6,"regen":90,"color":"#deb5ba","description":"축전지용 리튬을 함유한 광석."},{"id":8,"name":"황철석","grade":1,"weight":6,"units":6,"hardness":1.8,"regen":54,"color":"#d2b366","description":"황과 철을 함유한 황동색 결정."},{"id":9,"name":"티타늄 광석","grade":2,"weight":3,"units":5,"hardness":2.2,"regen":120,"color":"#9babc9","description":"가볍고 강한 선체 합금의 원료."},{"id":10,"name":"금광석","grade":2,"weight":2,"units":4,"hardness":2,"regen":220,"color":"#f4c867","description":"부식에 강한 전기 접점의 원료."},{"id":11,"name":"백금 광석","grade":2,"weight":1.6,"units":4,"hardness":2.4,"regen":300,"color":"#dae0e3","description":"산업용 촉매와 전극의 원료."},{"id":12,"name":"코발트 광석","grade":2,"weight":2.6,"units":4,"hardness":2.3,"regen":165,"color":"#799ed3","description":"고온 부품과 전지 소재에 쓰인다."},{"id":13,"name":"우라늄 광석","grade":3,"weight":0.8,"units":3,"hardness":3,"regen":300,"color":"#a1be75","description":"방사성 광물. 차폐 보관이 필요하다."},{"id":14,"name":"이리듐 광석","grade":3,"weight":0.5,"units":3,"hardness":3.4,"regen":900,"color":"#b7a2d0","description":"고온과 마모에 강한 금속의 원료."},{"id":15,"name":"아르곤 포집석","grade":3,"weight":0.6,"units":3,"hardness":3.2,"regen":540,"color":"#8dd4cb","description":"기공에 아르곤이 갇힌 가상 자원."},{"id":16,"name":"위상 결정","grade":4,"weight":0.16,"units":2,"hardness":4,"regen":1200,"color":"#d8a1da","description":"미확인 가상 광물. 광학 연구 대상."},{"id":17,"name":"흑요 핵","grade":4,"weight":0.1,"units":2,"hardness":4.5,"regen":3600,"color":"#907eac","description":"심부에서 발견되는 가상의 고밀도 핵."}],"shafts":[{"name":"입구 퇴적층","link":"stairs","down":[203,242],"relief":[],"rocks":[],"key":"mine","floor":1,"sites":[[-57,-40,0],[63,-34,0],[182,-30,0],[308,-29,0],[395,27,0],[-173,-31,1],[-285,-30,1],[-372,151,1],[-307,219,1],[-159,152,1],[5,154,2],[125,171,2],[334,174,2],[271,286,2],[4,310,2],[-220,305,2]],"deposits":[{"id":0,"percent":42,"units":8,"strength":1,"difficulty":1},{"id":1,"percent":27,"units":7,"strength":1.1,"difficulty":1},{"id":2,"percent":19,"units":9,"strength":1,"difficulty":1},{"id":3,"percent":12,"units":7,"strength":1.2,"difficulty":1}]},{"name":"수빙 회랑","link":"tunnel","down":[-300,241],"relief":[[-253,164,166,126,-29],[196,-64,175,112,32],[72,287,144,104,19]],"rocks":[[-401,-48],[383,14],[96,241],[-124,-66]],"key":"mine-2","floor":2,"sites":[[79,-50,0],[204,-43,0],[301,5,0],[-262,-42,1],[-333,11,1],[-320,136,1],[-165,136,1],[-55,173,2],[101,137,2],[282,135,2],[-37,299,2],[190,295,2],[-188,298,2]],"deposits":[{"id":3,"percent":31,"units":8,"strength":1.3,"difficulty":1},{"id":4,"percent":27,"units":8,"strength":1.2,"difficulty":1.08},{"id":1,"percent":22,"units":7,"strength":1.35,"difficulty":1.1},{"id":5,"percent":12,"units":6,"strength":1.6,"difficulty":1.12},{"id":8,"percent":8,"units":5,"strength":1.8,"difficulty":1.18}]},{"name":"적철 단층","link":"lift","down":[316,213],"relief":[[-196,-34,93,198,34],[180,200,105,209,-32],[-256,281,210,92,24]],"rocks":[[402,-91],[-389,36],[-65,261],[216,-106]],"key":"mine-3","floor":3,"sites":[[68,-40,0],[-79,-46,0],[-204,-39,0],[-301,9,0],[262,-38,1],[333,15,1],[165,140,1],[55,177,2],[-101,141,2],[-282,139,2],[37,303,2],[-190,299,2],[188,302,2]],"deposits":[{"id":0,"percent":28,"units":10,"strength":1.45,"difficulty":1.1},{"id":5,"percent":25,"units":7,"strength":1.7,"difficulty":1.18},{"id":6,"percent":22,"units":7,"strength":1.9,"difficulty":1.15},{"id":8,"percent":15,"units":6,"strength":2,"difficulty":1.1},{"id":7,"percent":10,"units":5,"strength":2.1,"difficulty":1.23}]},{"name":"청회암 분지","link":"stairs","down":[-226,238],"relief":[[0,175,290,204,-46],[-337,-40,142,160,29],[361,214,120,136,32]],"rocks":[[-361,0],[402,-82],[50,275],[-153,-111]],"key":"mine-4","floor":4,"sites":[[-68,-36,0],[79,-42,0],[204,-35,0],[301,13,0],[-262,-34,1],[-320,144,1],[-165,144,1],[-55,181,2],[101,145,2],[282,143,2],[-37,307,2],[190,303,2]],"deposits":[{"id":6,"percent":32,"units":8,"strength":2,"difficulty":1.18},{"id":7,"percent":25,"units":7,"strength":2.2,"difficulty":1.22},{"id":9,"percent":18,"units":5,"strength":2.7,"difficulty":1.3},{"id":12,"percent":15,"units":5,"strength":2.55,"difficulty":1.24},{"id":10,"percent":10,"units":4,"strength":2.4,"difficulty":1.36}]},{"name":"중금속 광상","link":"tunnel","down":[214,238],"relief":[[270,-56,162,136,-35],[-161,184,132,157,38],[373,254,110,106,-29]],"rocks":[[408,-113],[-401,25],[58,234],[-110,-111]],"key":"mine-5","floor":5,"sites":[[68,-32,0],[-79,-38,0],[-204,-31,0],[-301,17,0],[262,-30,1],[333,23,1],[320,148,1],[165,148,1],[55,185,2],[-101,149,2],[-282,147,2],[37,311,2],[-190,307,2]],"deposits":[{"id":9,"percent":30,"units":6,"strength":2.8,"difficulty":1.28},{"id":12,"percent":24,"units":6,"strength":2.7,"difficulty":1.3},{"id":10,"percent":19,"units":5,"strength":2.8,"difficulty":1.37},{"id":11,"percent":15,"units":5,"strength":3,"difficulty":1.42},{"id":13,"percent":7,"units":3,"strength":3.6,"difficulty":1.55},{"id":15,"percent":5,"units":3,"strength":3.8,"difficulty":1.6}]},{"name":"심부 결정동","link":"lift","down":[-270,231],"relief":[[-245,-46,135,133,-38],[0,193,145,190,43],[289,233,135,137,-39],[-327,260,112,141,25]],"rocks":[[-393,7],[400,-121],[66,251],[-138,-119]],"key":"mine-6","floor":6,"sites":[[-68,-28,0],[79,-34,0],[204,-27,0],[301,21,0],[-262,-26,1],[-320,152,1],[-165,152,1],[-55,189,2],[101,153,2],[282,151,2],[-37,315,2],[190,311,2],[-188,314,2]],"deposits":[{"id":11,"percent":42,"units":6,"strength":3.25,"difficulty":1.48},{"id":13,"percent":28,"units":4,"strength":3.9,"difficulty":1.6},{"id":15,"percent":22,"units":4,"strength":4,"difficulty":1.67},{"id":14,"percent":7,"units":3,"strength":4.4,"difficulty":1.8},{"id":16,"percent":0.9,"units":2,"strength":5,"difficulty":1.95},{"id":17,"percent":0.1,"units":2,"strength":5.6,"difficulty":2.1}]}],"mining":{"districts":["입구 광층","서부 단층","심부 광층"],"range":67,"baseMs":1650,"purityMin":70,"purityMax":100,"bonusAt":92,"normalYield":1,"bonusYield":2,"wear":1},"equipment":[{"id":0,"name":"기본 곡괭이","rating":1.8,"power":1,"tech":0.024,"labor":0.065,"period":490,"life":60,"charge":0,"cost":0,"recipe":[],"price":null},{"id":1,"name":"강화 곡괭이","rating":2.4,"power":1.28,"tech":0.03,"labor":0.07,"period":420,"life":100,"charge":0,"cost":0,"recipe":[[0,6],[1,3]],"price":null},{"id":2,"name":"소형 전동 채굴기","rating":3.2,"power":1.65,"tech":0.061,"labor":0.022,"period":155,"life":120,"charge":100,"cost":2,"recipe":[[0,8],[1,6],[6,3]],"price":null},{"id":3,"name":"산업용 드릴","rating":4,"power":2.05,"tech":0.065,"labor":0.025,"period":145,"life":160,"charge":150,"cost":3,"recipe":[[6,6],[9,4],[12,3]],"price":null},{"id":4,"name":"플라즈마 드릴","rating":5.2,"power":2.5,"tech":0.07,"labor":0.025,"period":130,"life":200,"charge":200,"cost":5,"recipe":[[9,6],[11,4],[15,2]],"price":null},{"id":5,"name":"위상 채굴기","rating":6,"power":3,"tech":0.08,"labor":0.025,"period":120,"life":240,"charge":240,"cost":8,"recipe":[[11,6],[14,3],[16,1]],"price":null}],"supplies":{"battery":{"name":"배터리 셀","recipe":[[2,1]],"restore":"charge"},"parts":{"name":"수리 부품","recipe":[[0,1]],"restore":"life"}},"character":{"speed":112,"maxSlope":1.32,"stack":99,"slots":36,"initialTool":0,"statMin":1,"statMax":8,"statBase":1,"stats":[{"code":"TEC","initial":5,"efficiency":null,"name":"기술","description":"채굴·굴착 효율"},{"code":"LAB","initial":5,"efficiency":null,"name":"노동","description":"채굴·굴착 효율, 근접 피해"},{"code":"CAL","initial":5,"efficiency":null,"name":"연산","description":"치명타 확률"},{"code":"OPS","initial":5,"efficiency":null,"name":"조작","description":"야외 이동속도, 원거리 피해"},{"code":"EXP","initial":5,"efficiency":null,"name":"탐험","description":"현재 독립적인 능력치 효과 미연동"},{"code":"NEG","initial":5,"efficiency":null,"name":"협상","description":"현재 독립적인 능력치 효과 미연동"},{"code":"SUR","initial":5,"efficiency":null,"name":"생존","description":"최대 체력, 피해 감소"}],"growth":[]},"ship":{"flightSec":4.2,"skipAfter":1,"reach":101,"gateReach":98,"lockerX":-245,"lockerY":-56,"fuel":null,"fuelPerTrip":null,"payloadLimit":null},"creatures":{"width":1800,"chunk":300,"aiRadius":475,"sight":245,"refuge":118,"leash":290,"roam":84,"rest":2.6,"search":3,"retreat":20,"pace":0.38,"packGap":36,"step":0.05,"revive":3,"immunity":4,"lock":5,"hpBase":75,"hpSur":5,"armorSur":1,"speedOps":0.012,"critCal":2,"critFactor":1.8,"minDamage":1,"weapons":[{"name":"진동 칼날","attack":22,"stat":"LAB","gain":2,"reach":63,"arc":128,"delay":0.51},{"name":"펄스 방출기","attack":12,"stat":"OPS","gain":2,"reach":209,"arc":50,"delay":0.68}],"regions":[{"area":"개척지 외곽","danger":1,"population":5,"climate":"먼지 바람","span":1.14,"tempC":16,"mobility":1,"visibility":1,"gravity":1,"drain":0,"recovery":1,"output":1,"flux":0,"nativeSense":1,"nativePace":1},{"area":"붉은 협곡","danger":2,"population":9,"climate":"건열","span":0.88,"tempC":42,"mobility":1.06,"visibility":0.84,"gravity":1.03,"drain":3,"recovery":0.93,"output":1.13,"flux":0,"nativeSense":1.19,"nativePace":1.08},{"area":"현무암 고원","danger":3,"population":8,"climate":"화산재","span":1.05,"tempC":56,"mobility":0.93,"visibility":0.91,"gravity":1.17,"drain":4,"recovery":0.86,"output":0.97,"flux":0,"nativeSense":1.07,"nativePace":1.17},{"area":"결정 황무지","danger":4,"population":10,"climate":"광자 산란","span":0.83,"tempC":8,"mobility":0.97,"visibility":0.79,"gravity":0.91,"drain":1,"recovery":1.16,"output":1.21,"flux":0,"nativeSense":1.27,"nativePace":1.06},{"area":"극저온 지대","danger":5,"population":9,"climate":"빙진","span":1.18,"tempC":-68,"mobility":0.87,"visibility":0.73,"gravity":1,"drain":5,"recovery":0.79,"output":1.08,"flux":0,"nativeSense":1.3,"nativePace":1.25},{"area":"심연 분화구","danger":6,"population":11,"climate":"산성 안개","span":1.09,"tempC":31,"mobility":0.98,"visibility":0.88,"gravity":1.26,"drain":3,"recovery":0.9,"output":0.88,"flux":0,"nativeSense":1.15,"nativePace":1.22},{"area":"미확인 구역","danger":7,"population":10,"climate":"중력 이상","span":0.83,"tempC":-22,"mobility":1,"visibility":0.83,"gravity":0.94,"drain":4,"recovery":0.91,"output":1.09,"flux":0.44,"nativeSense":1.3,"nativePace":1.19}],"ranks":[{"name":"일반","percent":81,"factor":1,"scale":1},{"name":"희귀","percent":12,"factor":1.35,"scale":1.1},{"name":"변이","percent":6,"factor":1.7,"scale":1.28},{"name":"보스","percent":1,"factor":3,"scale":1.55}],"species":[{"id":0,"name":"먼지 크롤러","hp":34,"attack":8,"speed":49,"armor":0,"temper":"온순","pack":2,"reach":25,"sense":130,"delay":1.6,"wind":0.5,"xp":8,"respawn":22,"style":"물기"},{"id":1,"name":"실리카 슬러그","hp":56,"attack":11,"speed":24,"armor":2,"temper":"방어","pack":1,"reach":38,"sense":135,"delay":2.2,"wind":0.8,"xp":16,"respawn":25,"style":"타격"},{"id":2,"name":"협곡 도마뱀","hp":72,"attack":15,"speed":66,"armor":3,"temper":"방어","pack":1,"reach":39,"sense":140,"delay":1.35,"wind":0.5,"xp":24,"respawn":28,"style":"물기"},{"id":3,"name":"협곡 러너","hp":60,"attack":17,"speed":98,"armor":1,"temper":"선공","pack":2,"reach":31,"sense":145,"delay":1,"wind":0.32,"xp":32,"respawn":31,"style":"돌진"},{"id":4,"name":"광맥 천공충","hp":96,"attack":21,"speed":52,"armor":6,"temper":"선공","pack":1,"reach":44,"sense":150,"delay":1.4,"wind":0.6,"xp":40,"respawn":34,"style":"돌진"},{"id":5,"name":"서리 진드기","hp":90,"attack":37,"speed":94,"armor":4,"temper":"선공","pack":2,"reach":27,"sense":155,"delay":1,"wind":0.3,"xp":48,"respawn":37,"style":"물기"},{"id":6,"name":"빙판 등딱지","hp":203,"attack":49,"speed":33,"armor":11,"temper":"방어","pack":1,"reach":48,"sense":160,"delay":2,"wind":0.7,"xp":56,"respawn":40,"style":"충격파"},{"id":7,"name":"부유 젤리","hp":92,"attack":27,"speed":42,"armor":3,"temper":"온순","pack":1,"reach":115,"sense":165,"delay":2,"wind":0.74,"xp":64,"respawn":43,"style":"투사"},{"id":8,"name":"동굴 스토커","hp":140,"attack":40,"speed":85,"armor":7,"temper":"선공","pack":1,"reach":37,"sense":170,"delay":1.1,"wind":0.4,"xp":72,"respawn":46,"style":"돌진"},{"id":9,"name":"방사선 포자체","hp":170,"attack":71,"speed":31,"armor":6,"temper":"방어","pack":1,"reach":137,"sense":175,"delay":2.3,"wind":0.85,"xp":80,"respawn":49,"style":"투사"},{"id":10,"name":"자기장 레이","hp":152,"attack":89,"speed":105,"armor":7,"temper":"선공","pack":1,"reach":154,"sense":180,"delay":1.7,"wind":0.58,"xp":88,"respawn":52,"style":"투사"},{"id":11,"name":"현무암 거수","hp":220,"attack":39,"speed":29,"armor":10,"temper":"방어","pack":1,"reach":65,"sense":185,"delay":2.5,"wind":1,"xp":96,"respawn":55,"style":"충격파"},{"id":12,"name":"심연 촉수체","hp":285,"attack":117,"speed":44,"armor":12,"temper":"선공","pack":1,"reach":98,"sense":190,"delay":2,"wind":0.7,"xp":104,"respawn":58,"style":"타격"},{"id":13,"name":"사건지평선 유생","hp":370,"attack":174,"speed":97,"armor":14,"temper":"선공","pack":1,"reach":110,"sense":195,"delay":1.35,"wind":0.45,"xp":112,"respawn":61,"style":"충격파"}],"spawns":[{"id":0,"area":"개척지 외곽","percent":70},{"id":1,"area":"개척지 외곽","percent":30},{"id":2,"area":"붉은 협곡","percent":50},{"id":3,"area":"붉은 협곡","percent":35},{"id":4,"area":"붉은 협곡","percent":15},{"id":4,"area":"현무암 고원","percent":53},{"id":3,"area":"현무암 고원","percent":27},{"id":11,"area":"현무암 고원","percent":20},{"id":7,"area":"결정 황무지","percent":52},{"id":4,"area":"결정 황무지","percent":25},{"id":8,"area":"결정 황무지","percent":23},{"id":5,"area":"극저온 지대","percent":53},{"id":6,"area":"극저온 지대","percent":32},{"id":7,"area":"극저온 지대","percent":15},{"id":8,"area":"심연 분화구","percent":34},{"id":9,"area":"심연 분화구","percent":41},{"id":12,"area":"심연 분화구","percent":25},{"id":10,"area":"미확인 구역","percent":45},{"id":12,"area":"미확인 구역","percent":30},{"id":13,"area":"미확인 구역","percent":25}],"loot":[{"id":0,"group":"표본","item":"키틴편","count":1,"percent":80},{"id":0,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":1,"group":"표본","item":"규소점액","count":1,"percent":80},{"id":1,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":2,"group":"표본","item":"적색비늘","count":1,"percent":80},{"id":2,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":3,"group":"표본","item":"인대","count":1,"percent":80},{"id":3,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":4,"group":"표본","item":"광물턱","count":1,"percent":80},{"id":4,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":5,"group":"표본","item":"냉각낭","count":1,"percent":80},{"id":5,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":6,"group":"표본","item":"얼음갑각","count":1,"percent":80},{"id":6,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":7,"group":"표본","item":"부유막","count":1,"percent":80},{"id":7,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":8,"group":"표본","item":"감각모","count":1,"percent":80},{"id":8,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":9,"group":"표본","item":"포자낭","count":1,"percent":80},{"id":9,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":10,"group":"표본","item":"자기섬유","count":1,"percent":80},{"id":10,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":11,"group":"표본","item":"현무핵","count":1,"percent":80},{"id":11,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":12,"group":"표본","item":"심연촉수","count":1,"percent":80},{"id":12,"group":"표본","item":"생체 조직","count":2,"percent":20},{"id":13,"group":"표본","item":"중력핵","count":1,"percent":80},{"id":13,"group":"표본","item":"생체 조직","count":2,"percent":20}],"chargeSpeed":178,"evadeRadius":31,"capacity":100,"regenRate":12,"shotCost":9,"exhaustedPace":0.71,"thermalLimit":22,"thermalLoss":0.008,"pulseSec":7,"flank":0.46,"north":960,"south":1088,"stepRise":5,"stepRun":12,"walkSample":1.4},"factory":{"recipes":[],"tickMs":250,"offlineSec":14400,"saveSec":8,"wire":320,"reach":130,"fuel":2,"fuelSec":120,"solarSec":600,"minSun":0.35,"chargeKW":12,"rigSec":4,"rigUnits":1,"boreSec":6,"upgrade":[[0,4],[1,2]],"tiers":[{"speed":1,"yield":1,"watts":1,"beltSec":1,"batch":1,"layer":0},{"speed":1.5,"yield":2,"watts":1.6,"beltSec":0.5,"batch":2,"layer":2},{"speed":2,"yield":3,"watts":2.4,"beltSec":0.25,"batch":4,"layer":5}],"goods":[{"id":100,"name":"암석"},{"id":101,"name":"먼지"},{"id":102,"name":"철괴"},{"id":103,"name":"구리괴"},{"id":104,"name":"강판"},{"id":105,"name":"배선"},{"id":106,"name":"회로 부품"},{"id":107,"name":"제어 모듈"}],"plans":[{"machine":"kiln","product":102,"amount":2,"seconds":5,"kw":7,"materials":[[0,3]]},{"machine":"kiln","product":103,"amount":2,"seconds":5,"kw":7,"materials":[[1,3]]},{"machine":"mill","product":104,"amount":1,"seconds":4,"kw":6,"materials":[[102,2]]},{"machine":"mill","product":105,"amount":2,"seconds":4,"kw":6,"materials":[[103,1]]},{"machine":"assembly","product":106,"amount":1,"seconds":6,"kw":9,"materials":[[105,2],[104,1]]},{"machine":"assembly","product":107,"amount":1,"seconds":9,"kw":10,"materials":[[106,2],[104,1]]}]},"economy":{"prices":[],"feePercent":null,"taxPercent":null,"rewards":[]}}
;
const minerals=balance.minerals
const supplies=balance.supplies
const equipment=balance.equipment
const miningRules=balance.mining,playerRules=balance.character
const districts=miningRules.districts
const shafts=balance.shafts.map(floor=>({...floor,
 deposits:floor.deposits.map(d=>({...d,regen:minerals[d.id].regen}))}))
const sites=shafts[0].sites
function chance(id,level){
 return shafts[level].deposits.find(d=>d.id===id)?.percent??0
}
function shaftSites(level){return shafts[level].sites}
function duration(player,ore){
 const tool=equipment[player.tool]
 return Math.ceil(miningRules.baseMs*(ore.strength??ore.hardness)*(ore.difficulty??1)/(tool.power*(1+tool.tech*(player.tec-playerRules.statBase)+tool.labor*(player.lab-playerRules.statBase))))
}
function inventory(){
 return Array.from({length:playerRules.slots},()=>null)
}
function newMiner(){
 const id=playerRules.initialTool,gear=[]
 gear[id]={life:equipment[id].life,charge:equipment[id].charge}
 const initial=code=>playerRules.stats.find(s=>s.code===code).initial
 return {tool:id,owned:[id],gear,tec:initial('TEC'),lab:initial('LAB'),bag:inventory(),cargo:inventory(),found:new Set(),job:null}
}
function readyTool(player){
 const spec=equipment[player.tool],state=player.gear[player.tool]
 return !!spec&&!!state&&player.owned.includes(player.tool)&&state.life>=miningRules.wear&&state.charge>=spec.cost
}
// Stage all debits before mutating the account. No currency or stock is minted.
function workshop(player,id,action){
 if(player.job||!Number.isInteger(id)||!equipment[id])return false
 const spec=equipment[id],item=player.gear[id]
 if(action==='equip'){
  if(!item||!player.owned.includes(id))return false
  player.tool=id;return true
 }
 const make=action==='craft'
 if(make?(!!item||id===playerRules.initialTool):(!item||!['parts','battery'].includes(action)))return false
 const field=make?'':supplies[action].restore
 if(!make&&item[field]>=spec[field])return false
 const recipe=make?spec.recipe:id===playerRules.initialTool?[]:supplies[action].recipe
 const next=player.bag.slice()
 for(const [ore,required] of recipe){
  let remaining=required
  for(let i=0;i<next.length&&remaining;i++){
   const stack=next[i]
   if(stack?.id!==ore)continue
   const used=Math.min(remaining,stack.count)
   next[i]=stack.count===used?null:{id:ore,count:stack.count-used}
   remaining-=used
  }
  if(remaining)return false
 }
 player.bag=next
 if(make){
  player.gear[id]={life:spec.life,charge:spec.charge}
  player.owned.push(id);player.tool=id
 }else item[field]=spec[field]
 return true
}
function expectedSupply(floor,draws=1000){
 return floor.deposits.map(d=>({id:d.id,grade:minerals[d.id].grade,units:draws*d.percent*d.units/100}))
}
function addStack(slots,id,count){
 const next=slots.slice()
 for(const empty of [false,true]){
  for(let i=0;i<next.length&&count;i++){
   const item=next[i]
   if(empty?item!==null:item?.id!==id)continue
   const before=item?.count??0,take=Math.min(count,playerRules.stack-before)
   next[i]={id,count:before+take}
   count-=take
  }
 }
 return count?null:next
}
function transferStack(player,location,from,slot,single){
 if(location.zone!=='cabin'||Math.hypot(location.x-balance.ship.lockerX,location.y-balance.ship.lockerY)>=balance.ship.reach||
    !['bag','cargo'].includes(from)||!Number.isInteger(slot)||slot<0||slot>=playerRules.slots||
    typeof single!=='boolean'||player.job)return false
 const src=player[from],dst=player[from==='bag'?'cargo':'bag'],item=src[slot]
 if(!item||!minerals[item.id]||!Number.isInteger(item.count)||item.count<1||item.count>playerRules.stack||src===dst)return false
 const n=single?1:item.count,next=addStack(dst,item.id,n)
 if(!next)return false
 dst.splice(0,dst.length,...next)
 src[slot]=item.count===n?null:{id:item.id,count:item.count-n}
 return true
}
// One authoritative instance per mine. All mutations are synchronous.
function createMine(random,level=0){
 const floor=shafts[level],locations=shaftSites(level)
 const supply=minerals.map(()=>0)
 function spawn(index,generation){
  const [x,y,area]=locations[index]
  let roll=Math.floor(random()*10000)
  const deposit=floor.deposits.find(d=>(roll-=Math.round(d.percent*100))<0)??floor.deposits.at(-1)
  const purity=miningRules.purityMin+Math.floor(random()*(miningRules.purityMax-miningRules.purityMin+1))
  const total=deposit.units
  return {index,x,y,area,generation,...deposit,purity,total,left:total,ready:0}
 }
 const veins=locations.map((_,i)=>spawn(i,1))
 function refresh(now){
  for(const v of veins)if(!v.left&&now>=v.ready)veins[v.index]=spawn(v.index,v.generation+1)
 }
 function valid(player,pos,v){
  return v&&v.left>0&&pos.zone===floor.key&&equipment[player.tool]?.rating>=v.strength&&Math.hypot(pos.x-v.x,pos.y-v.y)<=miningRules.range&&
   Number.isInteger(player.tool)&&equipment[player.tool]&&readyTool(player)&&
   [player.tec,player.lab].every(n=>Number.isInteger(n)&&n>=playerRules.statMin&&n<=playerRules.statMax)
 }
 function begin(player,pos,index,now){
  if(player.job||!Number.isInteger(index)||!Number.isFinite(now))return false
  const v=veins[index]
  if(!valid(player,pos,v))return false
  const ms=duration(player,v)
  player.job={zone:floor.key,index,generation:v.generation,tool:player.tool,x:pos.x,y:pos.y,start:now,ms}
  return true
 }
 function tick(player,pos,now){
  const j=player.job
  if(!j)return null
  const v=veins[j.index]
  if(j.zone!==floor.key||!valid(player,pos,v)||j.tool!==player.tool||j.generation!==v.generation||
     j.x!==pos.x||j.y!==pos.y||!Number.isFinite(now)||now<j.start){
   player.job=null
   return {error:'cancel'}
  }
  if(now-j.start<j.ms)return null
  player.job=null
  const amount=Math.min(v.left,v.purity>=miningRules.bonusAt?miningRules.bonusYield:miningRules.normalYield)
  const next=addStack(player.bag,v.id,amount)
  if(!next)return {error:'full'}
  player.gear[j.tool].life-=miningRules.wear
  player.gear[j.tool].charge-=equipment[j.tool].cost
  supply[v.id]+=amount
  player.bag=next
  player.found.add(v.id)
  v.left-=amount
  if(!v.left)v.ready=now+v.regen*1000
  return {id:v.id,amount}
 }
 return {veins,refresh,begin,tick,supply}
}


;


const frontier=balance.frontier
function pioneer(){
 return {cr:frontier.start,bank:0,xp:0,seq:0,log:[],scores:frontier.jobs.map(()=>0),events:{},active:{},done:{},track:null,branch:0,tools:[],plans:[],attack:0,armor:0,hull:0,title:null,stocks:frontier.goods.map(v=>v.stock),market:{orders:[],history:[],next:1}}
}
function xpAt(level){
 let xp=(level-1)*frontier.threshold
 for(const v of balance.character.growth)if(v.level<level)xp+=v.xp-frontier.threshold
 return xp
}
function rankOf(h){
 if(!balance.character.growth.length)return 1+Math.floor(h.xp/frontier.threshold)
 let lo=1,hi=Math.floor(h.xp/frontier.threshold)+balance.character.growth.length+2
 while(hi-lo>1){const mid=Math.floor((lo+hi)/2);if(xpAt(mid)<=h.xp)lo=mid;else hi=mid}
 return lo
}
function record(h,event,n=1,job=-1){
 h.events[event]=(h.events[event]??0)+n
 if(job>=0){h.scores[job]+=n;h.xp+=frontier.jobs[job].gain*n}
}
function journalEntry(h,msg){
 h.log.unshift(msg);h.log.length=Math.min(h.log.length,frontier.history)
}
function available(h,q,now){
 return (!q.secret||h.events[q.secret])&&(!q.branch||h.branch===q.branch)&&(!q.pre||q.pre.split('|').some(i=>h.done[i]))&&(!h.done[q.id]||q.type==='반복'&&now-h.done[q.id]>=frontier.repeatSec*1000)
}
const units=(slots,id)=>slots.reduce((n,v)=>n+(v?.id===id?v.count:0),0)
function take(slots,id,n){
 if(!Number.isSafeInteger(n)||n<=0||units(slots,id)<n)return false
 for(let i=0;i<slots.length&&n;i++)if(slots[i]?.id===id){
  const k=Math.min(n,slots[i].count)
  slots[i]=k===slots[i].count?null:{id,count:slots[i].count-k};n-=k
 }
 return true
}
function objectives(h,q,stock){
 return q.goals.split(' ').map(g=>{
  const [key,num]=g.split(':'),item=key.startsWith('deliver')?Number(key.slice(7)):null
  const have=item!=null?units(stock,item):(h.events[key]??0)-(h.active[q.id]?.[key]??0)
  return {key,item,have,need:+num}
 })
}
function claimQuest(h,q,stock,now,choice){
 if(frontier.quests[q?.id]!==q||!Number.isSafeInteger(now)||now<1||!available(h,q,now))return false
 if(!h.active[q.id]){
  h.active[q.id]={...h.events};h.track=q.id;return 'accepted'
 }
 const next=stock.slice()
 for(const o of objectives(h,q,stock))if(o.have<o.need||o.item!=null&&!take(next,o.item,o.need))return false
 if(q.choices&&(!Number.isInteger(choice)||!q.choices.split('|')[choice-1]))return false
 const out=q.ore<0?next:addStack(next,q.ore,1)
 if(!out||!Number.isSafeInteger(h.cr+q.cr))return false
 stock.splice(0,stock.length,...out)
 if(q.choices)h.branch=choice
 if(q.tool>=0&&!h.tools.includes(q.tool))h.tools.push(q.tool)
 if(q.plan)h.plans.push(q.plan)
 h.cr+=q.cr;h.xp+=q.xp;h.done[q.id]=now;delete h.active[q.id]
 if(h.track===q.id)h.track=null
 journalEntry(h,q.title+' +'+q.cr+' CR')
 return 'paid'
}
function tradeNPC(h,player,s,loot,shop,index,n,sell){
 const g=frontier.goods[index]
 if(!Number.isSafeInteger(index)||!g||g.shop!==shop||!Number.isSafeInteger(n)||n<1||typeof sell!=='boolean')return false
 const cost=n*(sell?g.sell:g.buy)
 if(!Number.isSafeInteger(h.stocks[index]+n)||!Number.isSafeInteger(cost)||!cost||!Number.isSafeInteger(h.cr+cost)||!sell&&(h.cr<cost||h.stocks[index]<n))return false
 const key=g.item
 if(key.startsWith('loot')){
  const name=key.slice(4)
  if(!sell||(loot.get(name)??0)<n)return false
  loot.set(name,loot.get(name)-n)
 }else if(key.startsWith('tool')){
  const id=Number(key.slice(4))
  if(n!==1||sell||player.owned.includes(id)||h.tools.includes(id))return false
  h.tools.push(id)
 }else if(['attack','armor','hull'].includes(key)){
  if(n!==1||sell||g.effect<=h[key])return false
  h[key]=g.effect
 }else{
  const id=Number(key),slots=balance.minerals[id]?player.bag:s.stock
  if(sell){if(!take(slots,id,n))return false}
  else{
   const next=addStack(slots,id,n)
   if(!next)return false
   slots.splice(0,slots.length,...next)
  }
 }
 h.cr+=sell?cost:-cost;h.stocks[index]+=sell?n:-n
 if(sell)record(h,'sell',1,4)
 journalEntry(h,g.name+' ×'+n+(sell?' +':' −')+cost+' CR')
 return true
}
function bankMove(h,n,deposit){
 if(!Number.isSafeInteger(n)||n<=0||typeof deposit!=='boolean'||(deposit?h.cr:h.bank)<n||!Number.isSafeInteger((deposit?h.bank:h.cr)+n))return false
 h.cr+=deposit?-n:n;h.bank+=deposit?n:-n
 if(deposit)record(h,'deposit')
 journalEntry(h,(deposit?'입금 ':'출금 ')+n+' CR');return true
}

function npcPos(n,t){
 const u=t*n.pace*.0005,c=Math.max(-1,Math.min(1,Math.sin(u)*1.4))
 return {x:n.x+Math.round(c*n.roam),y:n.y,frame:Math.abs(c)===1?0:Math.floor(t*n.pace/140)%8}
}

;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))

function chipLine(x){
 const facet=(v,k)=>{
  const i=Math.floor(v),f=v-i
  const a=Math.sin(i*31.47+k)*5432.21,b=Math.sin((i+1)*31.47+k)*5432.21
  return (a-Math.floor(a))*(1-f)+(b-Math.floor(b))*f-.5
 }
 return 9*facet(x/21,5)+4*facet(x/8,3)+1.45*facet(x/3,1)
}

const rim=x=>-238+18*Math.cos(x*.02)+8*Math.sin(x*.06)
// Surface coordinates are local to a claim, independent of the station.
const claim={
 body:'Aster-04',sector:[0,0],extent:880,south:465,
 pad:[-41,27],craters:[[-498,156,105,30],[382,296,119,39],[704,44,74,24],[-748,-147,51,14]],
 plots:[[343,95,235,120],[-223,239,221,133],[184,363,112,109]]
}
function ridgeLine(x){return -73+17*Math.sin(x*.021)+7*Math.sin(x*.051)+chipLine(x-117)}

function claimHeight(x,y){
 const d=ridgeLine(x)-y
 const pass=clamp((83-Math.abs(Math.abs(x)-416))/51)
 const shelf=clamp(d/10)*.53+clamp((d-8-6*Math.sin(x*.037))/9)*.28+clamp((d-22-5*Math.sin(x*.071))/6)*.19
 const terrace=78*(shelf*(1-pass)+pass*clamp((d+60)/127))
 let plain=clamp((Math.abs(x)-530)/120)
 if(plain&&y>240)plain*=clamp((Math.hypot(x<0?x+718:x-662,x<0?y-322:y-349)-38)/40)
 let z=terrace+plain*6*Math.sin(x*.019)*Math.cos(y*.033)
 for(const [a,b,r,h] of claim.craters){
  if(Math.abs(x-a)>r+20||Math.abs(y-b)>r+20)continue
  const radius=Math.hypot(x-a,y-b)
  z+=8*clamp(1-Math.abs(radius-r)/18)-h*clamp((r-radius)/(r*.65))
 }
 return z
}

const baseDecor=[['light',-142,53],['light',60,53],['freight',-172,-17],
   ['rock',-835,42],['rock',-611,-133],['rock',-593,313],['rock',-781,188],
   ['rock',-278,-145],['rock',-499,425],['rock',-33,-157],['rock',306,-148],
   ['rock',584,72],['rock',810,-133],['rock',780,215],['rock',537,405],
   ['rock',-20,256],['mast',-512,-51],['mast',508,-47]]
const sizes={stairs:[51,32,68],tunnel:[60,28,89],helm:[68,30,79],locker:[62,26,91],bunk:[64,30,65],mast:[10,8,90],iron:[40,18,24],copper:[40,18,24],silica:[40,18,24],adit:[67,18,83],winch:[22,13,34],portal:[50,24,111],hatch:[60,26,100],ship:[79,41,105],lift:[61,26,123],market:[68,32,93],goods:[68,32,93],clock:[33,24,135],light:[9,8,80],bench:[40,13,25],freight:[40,24,51],array:[64,27,70],tank:[32,22,89],cart:[34,17,39],rock:[56,32,95],relay:[56,36,140]}

;




const blueprint=balance.construction
const designs=new Map(blueprint.buildings.map(b=>[b.key,b]))
const natural=[...baseDecor,['ship',...claim.pad]]
const depositType=id=>({0:'iron',1:'copper',3:'silica'})[id]
function createEstate(owner,rng=Math.random){
 const types=blueprint.ore.slice()
 const [lo,hi]=blueprint.reserves
 const veins=blueprint.nodes.map(([x,y],i)=>{
  if(!types.length)types.push(...blueprint.ore)
  const [ore]=types.splice(Math.floor(rng()*types.length),1)
  return {id:i,ore,x,y,emptyAt:null,credited:0,left:Math.min(balance.subsoil.springs[i].max,lo+Math.floor(rng()*(hi-lo+1)))}
 })
 const estate={owner,body:claim.body,sector:claim.sector.slice(),revision:0,pits:{},loose:[0,0],veins,buildings:[],stock:Array(blueprint.storage).fill(null)}
 const offset=()=>Math.floor(rng()*(blueprint.scatter*2+1))-blueprint.scatter
 for(const vein of veins){
  const {x,y}=vein
  for(let n=0;n<=8;n++){
   vein.x=n===8?x:x+offset();vein.y=n===8?y:y+offset()
   if(!siteError(estate,{x:claim.pad[0],y:claim.pad[1]},{...vein,key:'rig',dir:0}))break
   if(n===8)throw Error('광맥 배치 불가')
  }
 }
 return estate
}
function footprint(b){
 const spec=designs.get(b.key)
 return b.dir%2?{w:spec.d,d:spec.w}:{w:spec.w,d:spec.d}
}
function portsOf(b){
 const spec=designs.get(b.key)
 return spec.ports.map(name=>{
  const face=(b.dir+(name==='in'?2:name.startsWith('left')?3:name.startsWith('right')?1:0))%4
  const {w,d}=footprint(b)
  return {face,input:name.toLowerCase().endsWith('in'),x:b.x+[0,w/2,0,-w/2][face],y:b.y+[d/2,0,-d/2,0][face]}
 })
}
function covers(b,x,y,margin=0){
 const {w,d}=footprint(b)
 return Math.abs(b.x-x)<w/2+margin&&Math.abs(b.y-y)<d/2+margin
}
const walkable=key=>['door','floor','pad','belt','bend','reverse'].includes(key)
function squaredCellOccupied(s,b){
 const unit=balance.subsoil.cell
 const cell=x=>Math.round(x/unit)
 return s.buildings.some(v=>v.key==='bore'&&v.id!==b.id&&cell(v.x)===cell(b.x)&&cell(v.y)===cell(b.y))
}
function siteError(estate,actor,b){
 const spec=designs.get(b.key)
 if(!spec||![b.x,b.y,b.dir].every(Number.isSafeInteger)||b.dir<0||b.dir>3)return '잘못된 좌표'
 const {x,y,key}=b,{w,d}=footprint(b),left=x-w/2,right=x+w/2,top=y-d/2,bottom=y+d/2
 if(left<=-claim.extent||right>=claim.extent||bottom>=claim.south)return '영토 경계'
 if(key==='bore'&&squaredCellOccupied(estate,b))return '굴착 구역 점유'
 if(key==='rig'&&!estate.veins.some(v=>v.x===x&&v.y===y))return '광맥 중심에 설치'
 if(!walkable(key)&&covers(b,actor.x,actor.y,7))return '캐릭터와 겹침'
 if(Math.abs(x-claim.pad[0])<w/2+96&&Math.abs(y-claim.pad[1]-31)<d/2+68)return '착륙·승하차 구역'
 for(const [kind,a,c] of natural){
  const [u,v]=sizes[kind]
  if(Math.abs(Number(a)-x)<u+w/2&&Math.abs(Number(c)-y)<v+d/2)return '지형물과 겹침'
 }
 for(const v of estate.veins)if((v.x!==x||v.y!==y||key!=='rig')&&Math.abs(v.x-x)<w/2+25&&Math.abs(v.y-y)<d/2+16)return '광맥 점유'
 for(const it of estate.buildings){
  if(it.id===b.id||(it.key==='floor')!==(key==='floor'))continue
  const other=footprint(it)
  if(Math.abs(it.x-x)<(w+other.w)/2&&Math.abs(it.y-y)<(d+other.d)/2)return '시설과 겹침'
 }
 let low=Infinity,high=-Infinity
 for(let a=left;a<=right;a++){
  if(top<=rim(a)+10)return '영토 경계'
  for(let c=top;c<=bottom;c++){
   const z=claimHeight(a,c)
   low=Math.min(z,low);high=Math.max(z,high)
   if(high-low>blueprint.relief)return '경사·절벽'
  }
 }
 return ''
}
function buildingAction(estate,actor,bag,req){
 const fail=error=>({error})
 if(estate.dig)return fail("굴착 중")
 if(!actor||actor.zone!=='base'||actor.owner!==estate.owner||!Number.isFinite(actor.x)||!Number.isFinite(actor.y))return fail('소유권 또는 위치 오류')
 if(!req||req.revision!==estate.revision||!Number.isSafeInteger(req.revision))return fail('이미 처리된 요청')
 const {op,id,x,y,dir}=req
 if(!Array.isArray(bag)||bag===estate.stock||![bag,estate.stock].every(slots=>slots.every(s=>s===null||Number.isInteger(s.id)&&(balance.minerals[s.id]||slots===estate.stock&&balance.factory.goods.some(v=>v.id===s.id))&&Number.isInteger(s.count)&&s.count>0&&s.count<=balance.character.stack)))return fail('재고 오류')
 const old=estate.buildings.find(v=>v.id===id)
 if(op==='route')return layBelts(estate,actor,bag,req)
 if(op==='reverseLine')return reverseLine(estate,actor,bag,old)
 const list=estate.buildings.slice()
 let stock=estate.stock.slice(),inventory=bag.slice()
 if(op==='transfer'){
  const {slot,from,single}=req
  if(!['bag','stock'].includes(from)||!Number.isInteger(slot)||typeof single!=='boolean')return fail('이송 오류')
  const src=from==='bag'?inventory:stock,item=src[slot]
  if(item&&!balance.minerals[item.id])return fail('산업 자재')
  if(!item)return fail('빈 슬롯')
  const n=single?1:item.count,next=addStack(from==='bag'?stock:inventory,item.id,n)
  if(!next)return fail('공간 부족')
  src[slot]=item.count===n?null:{id:item.id,count:item.count-n}
  if(from==='bag')stock=next
  else inventory=next
 }else if(op==='remove'){
  if(!old||old.owner!==actor.owner||old.charge>0)return fail('철거 불가')
  if(old.contents.length){
   if(!beltTile(old.key)&&!['split','merge'].includes(old.key))return fail('재고부터 회수하세요')
   for(const item of old.contents){
    const next=addStack(stock,item.id,item.count)
    if(!next)return fail('운송품 회수 공간 부족')
    stock=next
   }
  }
  for(const [ore,n] of old.paid){
   const refund=Math.floor(n*blueprint.refund)
   if(!refund)continue
   const next=addStack(stock,ore,refund)
   if(next)stock=next
   else {
    inventory=addStack(inventory,ore,refund)
    if(!inventory)return fail('반환 공간 부족')
   }
  }
  list.splice(list.indexOf(old),1)
 }else{
  const create=op==='build'
  if(!create&&(op!=='move'||!old||old.owner!==actor.owner))return fail('수정 불가')
  if(create&&list.length>=blueprint.limit)return fail('건설 한도')
  const key=create?req.key:old.key,spec=designs.get(key)
  if(!spec)return fail('시설 코드 오류')
  const b=create?{id:estate.revision+1,owner:estate.owner,key,x,y,dir,status:'placed',contents:[],paid:spec.cost.map(r=>r.slice())}:{...old,x,y,dir}
  if(!create&&old.contents.length&&['belt','bend','reverse','split','merge'].includes(key))return fail('운송 중')
  if(!create&&['bore','rig'].includes(old.key))b.progress=0
  const error=siteError(estate,actor,b)
  if(error)return fail(error)
  if(create){
   for(const [ore,n] of spec.cost){
    let need=n
    for(const slots of [inventory,stock])for(let i=0;i<slots.length&&need;i++){
     const item=slots[i]
     if(item?.id!==ore)continue
     const use=Math.min(need,item.count)
     slots[i]=use===item.count?null:{id:ore,count:item.count-use}
     need-=use
    }
    if(need)return fail('자원 부족')
   }
   list.push(b)
  }else list[list.indexOf(old)]=b
 }
 if(op==='transfer')return {error:'',bag:inventory,estate:{...estate,stock,revision:estate.revision+1}}
 return {error:'',bag:inventory,estate:{...estate,stock,buildings:list,links:(estate.links??[]).filter(pair=>!['remove','move'].includes(op)||!pair.includes(id)),revision:estate.revision+1}}
}


// Direction codes follow the world axes, clockwise on the plan's control dial.
const beltTile=k=>['belt','bend','reverse'].includes(k)
const beltPitch=designs.get('belt').w
function beltShape(input,dir){
 const delta=(input-dir+4)%4
 return {dir,key:delta===2?'belt':delta===3?'bend':delta===1?'reverse':null}
}
function traceBelts(req){
 const cells=req.cells
 if(!Array.isArray(cells)||!cells.length||cells.length>blueprint.limit||
  ![req.entry,req.exit].every(v=>Number.isInteger(v)&&v>=0&&v<4)||
  cells.some(c=>!c||!Number.isSafeInteger(c.x)||!Number.isSafeInteger(c.y)))return []
 function face(a,b){
  const dx=b.x-a.x,dy=b.y-a.y
  if(Math.abs(dx)+Math.abs(dy)!==beltPitch||dx&&dy)return -1
  return dx>0?1:dx<0?3:dy>0?0:2
 }
 return cells.map(({x,y},i)=>{
  const input=i?face(cells[i],cells[i-1]):req.entry
  const dir=i+1<cells.length?face(cells[i],cells[i+1]):req.exit
  const shape=beltShape(input,dir)
  return {x,y,...shape,invalid:input<0||dir<0||!shape.key}
 })
}
function beltCost(tiles){
 const totals=new Map()
 for(const b of tiles)for(const [id,count] of designs.get(b.key??'belt').cost)
  totals.set(id,(totals.get(id)??0)+count)
 return [...totals]
}
function layBelts(s,actor,bag,req){
 const tiles=traceBelts(req)
 if(!tiles.length||s.buildings.length+tiles.length>blueprint.limit)return {error:'경로 길이 확인'}
 let result={estate:s,bag,error:''}
 for(const b of tiles){
  if(b.invalid)return {error:'경로가 끊겼거나 되돌아갑니다'}
  const next=buildingAction(result.estate,actor,result.bag,{...b,op:'build',revision:result.estate.revision})
  if(next.error)return next
  result=next
 }
 return result
}
// Only follow matching sockets, stopping at splitters, merges and machinery.
function reverseLine(s,actor,bag,start){
 if(!start||!beltTile(start.key))return {error:'벨트를 선택하세요'}
 const sockets=new Map(),members=new Set([start])
 const code=(p,f)=>p.x+','+p.y+','+f
 for(const b of s.buildings)if(beltTile(b.key))
  for(const p of portsOf(b))sockets.set(code(p,p.face),{b,input:p.input})
 for(const b of members){
  if(b.owner!==actor.owner)return {error:'소유권 오류'}
  for(const p of portsOf(b)){
   const link=sockets.get(code(p,(p.face+2)%4))
   if(link&&link.input!==p.input)members.add(link.b)
  }
 }
 const buildings=s.buildings.map(b=>{
  if(!members.has(b))return b
  const dir=portsOf(b).find(p=>p.input).face
  return {...b,...beltShape(b.dir,dir),progress:b.contents.length?1-(b.progress??0):0,from:null,inFace:undefined,outFace:undefined}
 })
 return {error:'',estate:{...s,buildings,revision:s.revision+1},bag}
}

;





const soil=balance.subsoil
// Pure elapsed-time settlement. A partial withdrawal during refill keeps the original clock.
function settleSpring(node,time){
 const rule=soil.springs[node.id]
 if(!rule.renew||node.emptyAt==null)return
 const elapsed=Math.max(0,time-node.emptyAt-rule.waitSec*1000)
 const grown=Math.floor(elapsed*rule.perMinute/60000)
 const delta=grown-(node.credited??0)
 if(delta<=0)return
 node.left=Math.min(rule.max,node.left+delta)
 node.credited=grown
 if(node.left===rule.max){delete node.emptyAt;delete node.credited}
}
function withdrawVein(node,n,time){
 if(!Number.isSafeInteger(n)||n<1||!Number.isFinite(time))return 0
 settleSpring(node,time)
 if(!node.left)return 0
 const taken=Math.min(node.left,n)
 node.left-=taken
 if(!node.left){node.emptyAt=time;node.credited=0}
 return taken
}
function prepareGround(s,time,onReset=x=>{}){
 s.pits??={}
 s.loose??=[0,0]
 for(const node of s.veins){
  if(!node.left&&node.emptyAt==null)node.emptyAt=time
  settleSpring(node,time)
 }
 for(const [key,pit] of Object.entries(s.pits)){
  const r=soil.strata[pit.profile]
  if(!pit.left&&r.renew&&time>=pit.emptyAt+r.resetSec*1000){delete s.pits[key];onReset(pit.x)}
 }
}
function digSite(s,x,y){
 const vein=s.veins.find(v=>Math.hypot(v.x-x,v.y-y)<=soil.cell*.65)
 if(vein)return {x:vein.x,y:vein.y,key:'v'+vein.id,vein,profile:0,left:vein.left}
 x=Math.round(x/soil.cell)*soil.cell;y=Math.round(y/soil.cell)*soil.cell
 const key=x+','+y,pit=s.pits?.[key]
 const profile=pit?.profile??Number(claim.craters.some(([u,v,r])=>Math.hypot(x-u,y-v)<=r+soil.craterMargin))
 return {x,y,key,vein:null,profile,left:pit?.left??soil.strata[profile].capacity}
}
function accessible(s,a,q){
 const {x,y,vein}=q
 if(Math.hypot(a.x-x,a.y-y)>soil.range)return '거리 초과'
 if(!q.left)return '매장량 고갈'
 if(s.buildings.some(b=>covers(b,x,y,soil.cell/3)))return '시설 점유'
 if(vein)return ''
 const half=soil.cell/2
 if(Math.abs(x)+half>=claim.extent||y+half>=claim.south||y-half<rim(x)+10)return '경계 밖'
 if(Math.abs(x-claim.pad[0])<96+half&&Math.abs(y-claim.pad[1])<68+half)return '착륙장'
 if(s.veins.some(v=>Math.abs(v.x-x)<half+25&&Math.abs(v.y-y)<half+16))return '광맥 주변'
 for(const [kind,u,v] of baseDecor){
  const [w,d]=sizes[kind]
  if(Math.abs(x-Number(u))<w+half&&Math.abs(y-Number(v))<d+half)return '지형물 점유'
 }
 const z=claimHeight(x,y)
 for(const u of [-half,0,half])for(const v of [-half,0,half])
  if(Math.abs(claimHeight(x+u,y+v)-z)>soil.slope)return '경사·절벽'
 return ''
}
function digQuote(s,a,x,y,layer){
 const q=digSite(s,x,y),row=soil.layers[layer],tool=balance.equipment[a.tool]
 const error=accessible(s,a,q)||(!tool||!readyTool(a)?'장비 정비 필요':
  !q.vein&&(!row||row.meters>soil.limits[a.tool])?'장비 깊이 초과':'')
 const ms=error?0:Math.ceil((q.vein?soil.veinMs:row.ms)/(tool.power*(1+tool.tech*(a.tec-balance.character.statBase)+tool.labor*(a.lab-balance.character.statBase))))
 return {...q,error,ms}
}
function drawSoil(profile,layer,rng){
 const table=soil.layers[layer].table
 let n=Math.floor(rng()*10000)
 for(const row of soil.drops)if(row.profile===profile&&row.table===table){
  n-=Math.round(row.percent*100)
  if(n<0)return row
 }
 throw Error('굴착 확률 범위 오류')
}
// Host-owned actor, clock and RNG. Begin/finish are distinct revision-checked commits.
function digAction(s,a,cmd,time,rng=Math.random){
 const fail=error=>({error,reward:null})
 if(!cmd||!Number.isSafeInteger(time)||!Number.isSafeInteger(cmd.revision)||!a.owned?.includes(a.tool)||!Number.isFinite(a.tec)||!Number.isFinite(a.lab)||s.owner!==a.owner||s.body!==soil.body||a.zone!=='base'||a.job||
  !Number.isFinite(a.x)||!Number.isFinite(a.y)||cmd.revision!==s.revision)return fail('요청 불가')
 const job=s.dig
 if(cmd.op==='digCancel'){
  if(!job)return fail('진행 중인 굴착 없음')
  delete s.dig;s.revision++;return fail('')
 }
 if(cmd.op==='digStart'){
  if(job||![cmd.x,cmd.y,cmd.layer].every(Number.isSafeInteger)||!soil.layers[cmd.layer])return fail('잘못된 굴착 요청')
  const q=digQuote(s,a,cmd.x,cmd.y,cmd.layer)
  if(q.error)return fail(q.error)
  s.dig={x:q.x,y:q.y,layer:cmd.layer,ax:a.x,ay:a.y,tool:a.tool,start:time,ms:q.ms,key:q.key}
  s.revision++;return fail('')
 }
 if(cmd.op!=='digFinish'||!job||job.tool!==a.tool||job.ax!==a.x||job.ay!==a.y||
  time-job.start<job.ms)return fail('위치·시간 확인')
 const q=digQuote(s,a,job.x,job.y,job.layer)
 if(q.error||q.key!==job.key||time-job.start<q.ms)return fail(q.error||'굴착 조건 변경')
 if(!q.vein&&soil.drops.some(r=>r.profile===q.profile&&r.table===soil.layers[job.layer].table&&r.item>=0&&r.percent>0&&!addStack(a.bag,r.item,r.count))){
  delete s.dig;s.revision++
  return fail('가방 공간 부족')
 }
 const reward=q.vein?{item:q.vein.ore,count:Math.min(q.left,soil.veinYield),special:0}:drawSoil(q.profile,job.layer,rng)
 const next=reward.item>=0?addStack(a.bag,reward.item,reward.count):a.bag
 // A full bag cannot be used to reroll a failed deposit.
 if(!next){
  delete s.dig;s.revision++
  return fail('가방 공간 부족')
 }
 if(q.vein)withdrawVein(q.vein,reward.count,time)
 else{
  const pit={x:q.x,y:q.y,profile:q.profile,layer:job.layer,left:q.left-1,emptyAt:q.left===1?time:null}
  s.pits[q.key]=pit
 }
 if(reward.item===-2||reward.item===-1)s.loose[reward.item+2]+=reward.count
 if(reward.item>=0)a.found.add(reward.item)
 a.bag=next
 const gear=a.gear[a.tool]
 gear.life-=balance.mining.wear
 gear.charge-=balance.equipment[a.tool].cost
 delete s.dig;s.revision++
 return {error:'',reward}
}

;





const plant=balance.factory
const conveyor=k=>beltTypes.has(k)
const beltTypes=new Set(['belt','bend','reverse','split','merge'])
const products=[...balance.minerals,...plant.goods]
const productName=id=>products.find(v=>v.id===id)?.name
const networks=new WeakMap()
const tierOf=b=>plant.tiers[b.level??0]
const planSets=new Map()
for(const key of designs.keys())planSets.set(key,plant.plans.filter(p=>key==='bench'||p.machine===key))
const recipesFor=b=>planSets.get(b.key)??[]
const formula=b=>recipesFor(b)[b.recipe??0]
function inputRecipe(b,id){
 const rows=recipesFor(b),current=formula(b)
 if(b.recipe==null&&b.key==='assembly'&&rows.filter(r=>r.materials.some(([k])=>k===id)).length>1)return null
 if(!current||current.materials.some(([k])=>k===id))return current
 if(b.key==='bench'||b.progress>0||current.materials.some(([k])=>qty(b,k)))return null
 const matches=rows.filter(r=>r.materials.some(([k])=>k===id))
 return matches.length===1?matches[0]:null
}
const qty=(b,id)=>b.contents.find(v=>v.id===id)?.count??0
const room=(b,id)=>{
 const spec=designs.get(b.key)
 if(conveyor(b.key))return b.contents.length&&!qty(b,id)?0:tierOf(b).batch-qty(b,id)
 return qty(b,id)||b.contents.length<spec.slots?balance.character.stack-qty(b,id):0
}
function adjust(b,id,n){
 const v=b.contents.find(v=>v.id===id)
 if(!Number.isSafeInteger(n)||!productName(id)||qty(b,id)+n<0||n>room(b,id))throw Error('inventory')
 if(v){
  v.count+=n
  if(!v.count)b.contents.splice(b.contents.indexOf(v),1)
 }else if(n>0)b.contents.push({id,count:n})
}
function topology(s){
 const cached=networks.get(s.buildings)
 if(cached&&cached.links===s.links)return cached
 const nodes=s.buildings.filter(b=>designs.get(b.key).power||['cell','pole'].includes(b.key))
 const byId=new Map(nodes.map(b=>[b.id,b])),adj=new Map(),inputs=new Map(),routes=new Map()
 const conductors=new Map()
 const socket=p=>[p.x,p.y,p.face].join('/')
 for(const b of nodes){
  adj.set(b,[]);routes.set(b,[])
  for(const p of portsOf(b)){
   if(p.input)inputs.set(socket(p),b)
   // Matching conveyor ends conduct in both directions, independently of cargo filters.
   if(!conveyor(b.key))continue
   const peer=conductors.get(socket({...p,face:(p.face+2)%4}))
   if(peer){adj.get(peer).push(b);adj.get(b).push(peer)}
   conductors.set(socket(p),b)
  }
 }
 for(const b of nodes)for(const p of portsOf(b))if(!p.input){
  const target=inputs.get(socket({...p,face:(p.face+2)%4}))
  if(target&&(conveyor(b.key)||conveyor(target.key)||recipesFor(b).length&&target.key==='store'))routes.get(b).push(target)
 }
 for(const [u,v] of s.links??[]){
  const a=byId.get(u),b=byId.get(v)
  if(a&&b&&Math.hypot(a.x-b.x,a.y-b.y)<=plant.wire){adj.get(a).push(b);adj.get(b).push(a)}
 }
 const seen=new Set(),grids=[]
 for(const root of nodes)if(!seen.has(root)){
  const members=[root];seen.add(root)
  for(const b of members)for(const v of adj.get(b))if(!seen.has(v)){members.push(v);seen.add(v)}
  grids.push({members,cells:members.filter(b=>b.key==='cell')})
 }
 const upstream=new Map()
 for(const [src,targets] of routes)for(const dest of targets){
  if(!upstream.has(dest))upstream.set(dest,[])
  upstream.get(dest).push(src)
 }
 const graph={grids,nodes,routes,upstream,links:s.links}
 networks.set(s.buildings,graph)
 return graph
}
function allowed(b,id){
 if(b.filter!=null&&b.filter!==id)return false
 if(b.key==='gen')return id===plant.fuel
 return !recipesFor(b).length||!!inputRecipe(b,id)
}
function produce(s,b,seconds,now,rng){
 const t=tierOf(b),p=formula(b),rig=b.key==='rig',bore=b.key==='bore'
 let cycle=p?.seconds,vein,q
 if(rig){
  vein=s.veins.find(v=>v.x===b.x&&v.y===b.y)
  if(!vein)return '광맥 없음'
  settleSpring(vein,now)
  if(!vein.left)return '재충전 대기'
  if(room(b,vein.ore)<Math.min(vein.left,plant.rigUnits*t.yield))return '출력 가득'
  cycle=plant.rigSec
 }else if(bore){
  q=digSite(s,b.x,b.y)
  if(q.vein)return '광맥 점유'
  const rule=soil.strata[q.profile],pit=s.pits[q.key]
  if(!q.left&&rule.renew&&now>=pit.emptyAt+rule.resetSec*1000){delete s.pits[q.key];q.left=rule.capacity}
  if(!q.left)return '지층 고갈'
  const layer=soil.layers[t.layer]
  cycle=plant.boreSec*layer.ms/soil.layers[0].ms
  if(soil.drops.some(r=>r.profile===q.profile&&r.table===layer.table&&r.count&&room(b,r.item<0?102+r.item:r.item)<r.count*t.yield))return '출력 가득'
 }else if(p){
  if(b.key==='bench'&&!b.manual)return '제작 대기'
  if(p.materials.some(([id,n])=>qty(b,id)<n))return '재료 부족'
  if(room(b,p.product)<p.amount)return '출력 가득'
 }else return '연결됨'
 b.progress=(b.progress??0)+seconds*t.speed/cycle
 if(b.progress>=1-1e-9){
  b.progress=Math.max(0,b.progress-1)
  let id,n
  if(rig){id=vein.ore;n=withdrawVein(vein,plant.rigUnits*t.yield,now)}
  else if(bore){
   const drop=drawSoil(q.profile,t.layer,rng)
   id=drop.item<0?102+drop.item:drop.item;n=drop.count*t.yield
   s.pits[q.key]={x:q.x,y:q.y,profile:q.profile,left:q.left-1,layer:t.layer,emptyAt:q.left===1?now:null}
   s.groundVersion=(s.groundVersion??0)+1
  }else{
   for(const [key,count] of p.materials){adjust(b,key,-count);b.used=(b.used??0)+count}
   id=p.product;n=p.amount
   if(b.manual){b.manual=false;b.enabled=false}
  }
  if(n)adjust(b,id,n)
  s.produced=(s.produced??0)+n;if(b.key==='kiln')s.smelts=(s.smelts??0)+n; b.made=(b.made??0)+n;b.cycles=(b.cycles??0)+1
 }
 return '생산 중'
}
function stepFactory(s,g,now,rng,fuelSupply){
 const dt=plant.tickMs/1000
 const sun=plant.minSun+(1-plant.minSun)*(.5+.5*Math.sin(now/1000*2*Math.PI/plant.solarSec))
 for(const grid of g.grids){
  let generation=0,demand=0,stored=0
  for(const b of grid.members){
   b.rate=0;b.draw=0
   if(b.enabled===false){b.status='정지';continue}
   const spec=designs.get(b.key)
   if(b.key==='gen'&&!fuelSupply?.(b)){
    if(!(b.fuelLeft>0)&&qty(b,plant.fuel)){adjust(b,plant.fuel,-1);b.fuelLeft=plant.fuelSec;b.used=(b.used??0)+1}
    if(!(b.fuelLeft>0)){b.status='연료 부족';continue}
    b.fuelLeft-=dt
   }
   if(spec.power>0){generation+=spec.power*(b.key==='solar'?sun:1);b.status='발전 중'}
   if(spec.power<0){b.draw=(formula(b)?.kw??-spec.power)*tierOf(b).watts;demand+=b.draw}
  }
  let spare=generation-demand
  for(const b of grid.cells){
   if(b.enabled===false)continue
   const energy=b.charge??0,h=dt/3600
   const flow=Math.min(plant.chargeKW,Math.max(-plant.chargeKW,spare))
   const next=Math.min(designs.get(b.key).energy,Math.max(0,energy+flow*h))
   spare-=(next-energy)/h;b.charge=next;stored+=next
  }
  const rate=demand?Math.max(0,Math.min(1,1+spare/demand)):1
  for(const b of grid.members){
   b.gridKW=generation;b.needKW=demand;b.actualKW=demand*rate;b.stored=stored
   if(b.enabled===false||b.key==='gen'&&b.status==='연료 부족')continue
   b.rate=b.draw?rate:1
   if(b.rate&&b.draw)b.runSeconds=(b.runSeconds??0)+dt*b.rate
   if(!b.rate){b.status='전력 부족';continue}
   if(designs.get(b.key).power>0)continue
   if(conveyor(b.key)){
    b.phase=((b.phase??0)+dt*rate/tierOf(b).beltSec)%1
    b.progress=b.contents.length?Math.min(1,(b.progress??0)+dt*rate/tierOf(b).beltSec):0
    b.status=b.contents.length?'운송 중':'대기'
   }else b.status=produce(s,b,dt*rate,now,rng)
  }
 }
 // One edge per tick. Newly arrived stacks cannot leave before their traversal completes.
 for(let i=0;i<g.nodes.length;i++){
  const b=g.nodes[(i+Math.floor(now/plant.tickMs))%g.nodes.length],belt=conveyor(b.key)
  if(!b.rate||!b.contents.length||b.key==='gen'||belt&&b.progress<1)continue
  const p=formula(b),out=g.routes.get(b)
  const item=b.contents.find(v=>!p||recipesFor(b).some(r=>r.product===v.id))
  if(!item)continue
  let sent=false
  for(let j=0;j<out.length;j++){
   const index=((b.cursor??0)+j)%out.length,to=out[index]
   if((!to.rate&&(to.key!=='gen'||to.enabled===false))||!allowed(to,item.id)||conveyor(to.key)&&to.contents.length)continue
   if(b.key==='split'&&b.outFace!=null){
    const port=portsOf(b).find(p=>p.face===b.outFace)
    if(!portsOf(to).some(q=>q.input&&q.x===port.x&&q.y===port.y))continue
   }
   const n=Math.min(room(to,item.id),item.count,tierOf(belt?b:to).batch)
   if(!n)continue
   if(recipesFor(to).length){
    const selected=inputRecipe(to,item.id)
    if(selected&&(to.recipe==null||selected!==formula(to))){to.recipe=recipesFor(to).indexOf(selected);to.progress=0}
   }
   adjust(to,item.id,n);adjust(b,item.id,-n)
   if(conveyor(to.key)){
    to.progress=0;to.from=b.id
    const from=portsOf(to).find(v=>v.input&&portsOf(b).some(q=>!q.input&&q.x===v.x&&q.y===v.y))
    to.inFace=from?.face
    if(to.key==='split'){
     const choices=g.routes.get(to)
     const dest=choices.map((_,j)=>choices[((to.cursor??0)+j)%choices.length]).find(v=>allowed(v,item.id)&&room(v,item.id)>0)
     to.outFace=dest?portsOf(to).find(v=>!v.input&&portsOf(dest).some(q=>q.input&&q.x===v.x&&q.y===v.y))?.face:undefined
    }
   }
   if(belt){b.progress=0;b.from=null}
   b.cursor=index+1;if(belt)s.transported=(s.transported??0)+n; b.sent=(b.sent??0)+n;sent=true;break
  }
  if(belt&&!sent){
   b.status='적체'
   if(b.key==='split'&&b.outFace!=null&&!out.some(to=>portsOf(to).some(p=>p.input&&portsOf(b).some(q=>q.face===b.outFace&&q.x===p.x&&q.y===p.y))))b.outFace=undefined
  }
 }
}
function settleFactory(s,now,rng=Math.random,fuelSupply=null){
 if(!Number.isSafeInteger(now)||now<0)throw Error('clock')
 if(s.lastFactory==null){s.lastFactory=now;return 0}
 if(now<=s.lastFactory)return 0
 const ticks=Math.floor((now-s.lastFactory)/plant.tickMs)
 if(!ticks)return 0
 const graph=topology(s)
 const count=Math.min(ticks,Math.floor(plant.offlineSec*1000/plant.tickMs))
 if(graph.nodes.length)for(let i=1;i<=count;i++)stepFactory(s,graph,s.lastFactory+i*plant.tickMs,rng,fuelSupply)
 s.lastFactory+=ticks*plant.tickMs
 return count
}
function manageFactory(s,a,req){
 if(!req||!Number.isSafeInteger(req.revision)||req.revision!==s.revision||s.owner!==a.owner||a.zone!=='base'||s.dig||a.job)return '권한·버전 확인'
 const b=s.buildings.find(v=>v.id===req.id)
 if(!b||b.owner!==a.owner||!(Math.hypot(b.x-a.x,b.y-a.y)<=plant.reach))return '설비에 접근하세요'
 const {action,item}=req
 if(action==='link'){
  const v=s.buildings.find(v=>v.id===req.target)
  if(!v||v===b||v.owner!==s.owner||Math.hypot(v.x-b.x,v.y-b.y)>plant.wire||![b,v].every(m=>designs.get(m.key).power||['cell','pole'].includes(m.key)))return '연결 거리·대상 확인'
  const links=s.links??[],old=links.find(pair=>pair.includes(v.id)&&pair.includes(b.id))
  s.links=old?links.filter(p=>p!==old):[...links,[b.id,v.id]]
 }else if(action==='toggle')b.enabled=b.enabled===false
 else if(action==='craft'&&formula(b)){
  b.manual=true;b.enabled=true
 }else if(action==='recipe'&&formula(b)){
  b.recipe=((b.recipe??(b.key==="assembly"?-1:0))+1)%recipesFor(b).length;b.progress=0;b.manual=false
 }else if(action==='filter'&&productName(item))b.filter=b.filter===item?null:item
 else if(action==='upgrade'&&(conveyor(b.key)||['rig','bore'].includes(b.key))){
  if(!plant.tiers[(b.level??0)+1])return '최고 등급'
  const stock=s.stock.slice()
  for(const [id,n] of plant.upgrade){
   let left=n
   for(let i=0;i<stock.length&&left;i++)if(stock[i]?.id===id){
    const used=Math.min(left,stock[i].count)
    stock[i]=used===stock[i].count?null:{id,count:stock[i].count-used};left-=used
   }
   if(left)return '보급함 재료 부족'
  }
  s.stock=stock;b.level=(b.level??0)+1
 }else if(['load','unload'].includes(action)&&productName(item)){
  const cargo=req.cargo===true
  if(cargo&&b.key!=='store')return '창고에서 화물 이송 가능'
  const slots=cargo?a.cargo:s.stock
  if(!Array.isArray(slots)||slots===b.contents)return '재고 오류'
  if(action==='load'){
   if(!allowed(b,item))return '필터·레시피 확인'
   const pos=slots.findIndex(v=>v?.id===item)
   if(pos<0)return '재고 없음'
   const stack=slots[pos],n=Math.min(stack.count,room(b,item))
   if(!n)return '공간 부족'
   if(recipesFor(b).length)b.recipe=recipesFor(b).indexOf(inputRecipe(b,item))
   adjust(b,item,n);slots[pos]=stack.count===n?null:{id:item,count:stack.count-n}
  }else{
   const n=qty(b,item)
   if(!n)return '설비 재고 없음'
   const next=addStack(slots,item,n)
   if(!next)return '저장 공간 부족'
   adjust(b,item,-n);slots.splice(0,slots.length,...next)
   if(conveyor(b.key))b.progress=0
  }
 }else return '지원하지 않는 작업'
 s.revision++;return ''
}

;
"use strict";
const wild=balance.creatures,westEdge=-558,eastEdge=westEdge+wild.width*wild.regions.length
const widths=wild.regions.reduce((n,r)=>n+r.span,0)
const borders=[westEdge]
for(const r of wild.regions)borders.push(borders.at(-1)+(eastEdge-westEdge)*r.span/widths)
const spanAt=i=>borders[i+1]-borders[i],hub=i=>borders[i]+spanAt(i)*.5
const fieldArea=(eastEdge-westEdge)*(wild.north+wild.south)
const outerMix=y=>ease((Math.abs(y-90)-300)/280)
// Broad lateral lobes beyond the original valley share the same geological coordinate.
function geologicalX(x,y){
 const f=outerMix(y)
 if(!f)return x
 return x+f*(y<0?1:-1)*wild.width*(.57+.31*Math.sin(x*.0018+y*.005))
}
const trailX=i=>i===0?[63,660]:[hub(i)-spanAt(i)*.26,hub(i)+spanAt(i)*.26,...(i===1?[hub(i)]:[])]
const tracks=wild.regions.map((_,i)=>trailX(i))
function crossing(x){
 const i=district(x,109)
 const lane=tracks[i].reduce((a,b)=>Math.abs(x-a)<Math.abs(x-b)?a:b)
 return {i,lane,dist:Math.abs(x-lane)}
}
function outerTrail(x,side){
 return side<0?-.57*wild.north+45*Math.sin(x*.007):.67*wild.south+43*Math.cos(x*.009)
}
function basinSite(i,side){
 return {x:Math.round(hub(i)),y:Math.round(side<0?-.84*wild.north:.88*wild.south)}
}
// A warped contact surface shared by rock, collision, climate and discovery.
function fault(i,y){
 return borders[i]+92*Math.sin(y*.011+i*4)+34*Math.sin(y*.027-i)+12*Math.cos(y*.045+i)
}
function contact(x){
 for(let i=1;i<wild.regions.length;i++)if(x<borders[i]+320)return i
 return wild.regions.length-1
}
// The upper basalt shelf and lower impact basin cut across several valley provinces.
function lobe(x,y){
 const north=y<0
 const radius=north?wild.north:wild.south
 if(Math.abs(y)<radius*.39)return 0
 const center=hub(north?1:5),reach=wild.width*(north?1.36:1.64)
 const distance=Math.abs(x-center+125*Math.cos(y*.011))
 if(distance>reach)return 0
 return ease((Math.abs(y)-radius*.41-45*Math.sin(x*.009))/175)*ease((reach-distance)/390)
}
function district(x,y=105){
 if(lobe(x,y)>.5)return y<0?2:5
 x=geologicalX(x,y)
 const i=contact(x)
 return x<fault(i,y)?i-1:i
}
function atmosphere(x,y,time){
 const cover=lobe(x,y),province=wild.regions[y<0?2:5]
 x=geologicalX(x,y)
 const i=contact(x),u=ease((x-fault(i,y)+164)/328)
 const left=wild.regions[i-1],right=wild.regions[i]
 const mix=k=>(left[k]+(right[k]-left[k])*u)*(1-cover)+province[k]*cover
 const gravity=mix('gravity')+mix('flux')*Math.sin(time*2*Math.PI/wild.pulseSec+x*.016+y*.009)
 const temp=mix('tempC')
 return {temp,gravity,pace:mix('mobility')/Math.sqrt(gravity),sight:wild.sight*mix('visibility'),
  drain:mix('drain')*gravity*(1+Math.max(0,Math.abs(temp)-wild.thermalLimit)*wild.thermalLoss),
  regen:wild.regenRate*mix('recovery'),output:mix('output')}
}
const mineFace={x:288,y:-30}
// Eroded western beds break into shorter, steeper columns east of the pass.
const formations=[
 {crest:20,bench:29,fault:16,spur:12,tilt:.19},
 {crest:36,bench:16,fault:27,spur:7,tilt:-.08}
]
function ease(v){const u=clamp(v);return u*u*(3-2*u)}
// Offset overlapping lenses in world units, independent of chunk boundaries.
function lens(x,seed){
 const n=Math.floor(x/61),t=x/61-n
 const point=i=>{
  let v=Math.imul(i+seed,0x45d9f3b)
  v=Math.imul(v^(v>>>16),0x45d9f3b)
  return ((v^(v>>>16))>>>0)/4294967296
 }
 return point(n)*(1-ease(t))+point(n+1)*ease(t)
}
// Piecewise planar chips affect the height field itself, including subpixel motion.
function geology(x){
 const transition=ease((x+26)/202)
 const [west,east]=formations
 const mix=k=>west[k]+(east[k]-west[k])*transition
 const flutes=Math.sin(x*.084)+.48*Math.cos(x*.173)+.23*Math.sin(x*.391)
 const strata=3*Math.sin(x*.035)+1.4*Math.sin(x*.123)
 const protect=ease((Math.abs(x-mineFace.x)-58)/58)
 const ridge=23*(lens(x,17)-.5)+7*(lens(2.6*x,43)-.5)
 const chips=chipLine(x)
 const lip=-52+protect*(ridge+flutes*4.8+chips)+(1-protect)*(mineFace.y+17)
 const crown=mix('crest'),step=mix('bench'),split=mix('fault')
 const high=lip-8+protect*chipLine(x+31)*.56-protect*(step*(.57+.89*lens(x,41))+flutes*mix('spur')*.35)
 const mid=lip-4-protect*(step*(.2+.46*lens(x,8))+strata*.63)
 const cap=106+protect*(ridge*.8+flutes*5+strata)
 const seam=contact(x)
 const bank=protect*ease((Math.abs(x-63)-35)/68)
 const cross=crossing(x)
 return {cross,northSite:basinSite(cross.i,-1),southSite:basinSite(cross.i,1),seam,lip,high,mid,cap,bank,transition,tilt:mix('tilt'),
  upper:bank*crown*(.36+.92*lens(1.7*x,30)),lower:bank*split*(.31+1.15*lens(x,89)),
  pass:ease((Math.abs(x-63)-32)/49),spur:Math.sin(x*.022)*16+chips,
  buttress:ease((Math.abs(x)-174)/118)*ease((590-Math.abs(x))/105)*(42+12*Math.cos(x*.04)+3*flutes),
  roll:4*Math.sin(x*.025),channel:64+24*Math.sin(x*.015)+12*Math.cos(x*.029)}
}
const profiles=new Map()
function profileAt(x){
 if(!Number.isInteger(x)||x>eastEdge+1100||x< -1025)return geology(x)
 let profile=profiles.get(x)
 if(!profile){profile=geology(x);profiles.set(x,profile)}
 return profile
}
function originalPass(x,y,g){
 const below=g.lip-y
 const apron=clamp(below/9)
 const middle=clamp((g.mid-y)/6)
 const upper=clamp((g.high-y)/8)
 const cliff=apron*(g.cap-g.upper-g.lower)+middle*g.lower+upper*g.upper
 const ramp=106*ease((46-y)/157)
 const plateau=ease((-105-y)/68)
 let z=ramp+(cliff-ramp)*g.pass
 z+=(106-g.cap)*g.pass*plateau
 z+=g.roll*Math.cos(y*.031)
 if(y>g.lip-1){
  const margin=ease((y-g.lip)/25)*ease((297-y)/114)
  const bed=Math.abs(y-g.channel)
  if(g.buttress&&y>75){
   const front=218+g.spur+g.roll
   z+=g.buttress*ease((y-front+119)/107)*ease((front-y)/14)
  }
  z+=margin*(7*ease((bed-29)/56)-10*ease((38-bed)/38)+
   5*Math.sin(x*.014+y*.024)*Math.sin(y*.017))
 }
 if(Math.abs(x+205)<90&&Math.abs(y-135)<90){
  const r=Math.hypot(x+205,y-135)
  z+=-18*ease((70-r)/40)+6*ease(1-Math.abs(r-70)/16)
 }
 return z
}
function valley(x,y,g){
 if(x<=516)return originalPass(x,y,g)
 const i=g.seam,u=mixAt(g,x,y)
 const h=u===1?landform(i,x,y,g):u===0?landform(i-1,x,y,g):
  (1-u)*landform(i-1,x,y,g)+u*landform(i,x,y,g)
 return x>=831?h:h+(originalPass(x,y,g)-h)*ease((831-x)/315)
}
function hillside(x,y,g){
 const side=y<0?-1:1,ax=geologicalX(x,y),i=contact(ax)
 const f=mixAt({seam:i},ax,y),w=outerTrail(x,side),d=y-w
 const undulate=11*Math.sin(x*.009+y*.013)+6*Math.cos(y*.028-x*.004)
 function relief(k){
  const u=ax-hub(k)
  switch(k){
   case 0:return undulate
   case 1:return 94*ease((Math.abs(d+30*Math.sin(x*.013))-81+g.roll)/22)
   case 2:{
    const t=clamp((d+420+g.spur)/86,0,10)
    return 27*(Math.floor(t)+ease((t%1-.8)/.2))-120
   }
   case 3:return 23*Math.sin(.023*u+.017*y)+undulate
   case 4:return 64*ease((Math.sin(.018*u+.013*y)+.1)/.28)-25
   case 5:{const r=Math.sqrt(u*u+d*d);return 31*ease((r-118)/12)+43*ease((r-210)/18)-45}
   default:return 37*Math.cos(.019*Math.sqrt(u*u+d*d))+26*Math.sin(.024*u-.017*y)
  }
 }
 const land=f===0?relief(i-1):f===1?relief(i):relief(i-1)*(1-f)+relief(i)*f
 const cover=lobe(x,y)
 const substrate=cover?land+(relief(side<0?2:5)-land)*cover:land
 let z=undulate+(substrate-undulate)*ease((Math.abs(d)-35)/102)
 const site=side<0?g.northSite:g.southSite,dx=x-site.x,dy=(y-site.y)*side
 z+=(undulate-z)*(1-ease((Math.abs(dx)-34)/123))
 if(Math.abs(dx)<154&&Math.abs(dy)<154){
  const r=Math.hypot(dx,dy),opening=ease((Math.abs(dx)-28)/33)
  z+=-29*ease((110-r)/89)+56*ease(1-Math.abs(r-96)/26)*(dy<0?opening:1)
 }
 return z
}
function stairFlight(y){
 const t=clamp((y-145)/wild.stepRun,0,Math.floor(90/wild.stepRise))
 return (Math.floor(t)+ease((t%1-.23)/.61))*wild.stepRise
}
function escarpment(x,y,g){
 const outer=outerMix(y)
 let z=outer===1?hillside(x,y,g):valley(x,y,g)
 if(outer>0&&outer<1)z+=(hillside(x,y,g)-z)*outer
 const {i,lane,dist}=g.cross
 if(dist>=153||i===0&&lane===63&&y>=-205&&y<=375)return z
 const v=y-109
 const join=ease((Math.abs(v)-16)/75)
 const gate=1-ease((dist-32)/121)
 let grade
 if(i===1){
  // The two rim elevations are connected to the floor by long, reversible grades.
  grade=-30+184*ease((-v-17)/263)+98*ease((v-17)/158)
 }else if(i===0)grade=106*ease((45-y)/164)
 else if(i===2)grade=y>109?stairFlight(y):88*ease((-v-18)/155)
 else if(i===4)grade=137*ease((-v-18)/208)
 else if(i===5)grade=28
 else grade=12*Math.sin(x*.012+y*.009)
 const side=y<0?-1:1
 const fade=ease((Math.abs(y-outerTrail(x,side))-25)/228)
 const weight=i===0&&lane===63?outer:i<=2?1:join
 const path=grade*fade+8*Math.sin(x*.009+y*.013)*(1-fade)
 return z+(path-z)*weight*gate
}
function mixAt(g,x,y){
 const i=g.seam,d=x-borders[i]
 return Math.abs(d)>310?Number(d>0):ease((x-fault(i,y)+164)/328)
}
function landform(i,x,y,g){
 const a=x-hub(i),w=y-109,roll=g.roll,chip=g.spur*.35
 const wave=Math.sin(a*.009),rough=roll*.5+chip*.25
 const pass=ease((Math.abs(w)-24)/112)
 switch(i){
 case 0:return 13*Math.sin(a*.006+y*.009)+9*Math.cos(a*.011-y*.019)+rough
 case 1:{
  const d=77+wave*28+chip+rough-w
  const wall=-68-wave*29-chip-w
  const breach=ease((Math.abs(Math.sin(.006*a))-.14)/.35)
  return -30+rough+152*ease(wall/19)+32*ease((wall-49+chip)/12)
    +breach*(68*ease(-d/15)+30*ease((-d-47)/23))
 }
 case 2:{
  const t=Math.max(0,Math.abs(w+wave*16)+chip+roll)/71
  const steps=Math.floor(t)+ease((t%1-.68)/.22)
  const ramp=ease((Math.abs(Math.sin(a*.008))-.1)/.28)
  return rough+(19+7*ease(-w/34))*(t+(steps-t)*ramp)
 }
 case 3:return rough+18*Math.cos(a*.016+y*.013)+pass*(13*Math.sin(.027*a-.031*y)+31*ease((-y+chip)/64))
 case 4:{
  const crack=Math.abs(w-104-24*Math.sin(a*.022)-chip)
  return rough+11*wave+111*ease((-y+chip+27*wave)/21)+34*ease((-y-91+chip)/36)
    -pass*36*ease((13-crack)/10)*ease((Math.abs(a+230)-43)/37)+pass*9*Math.sin(.04*y+wave)
 }
 case 5:{
  const r=Math.sqrt(a*a+w*w)+rough
  const rim=35*ease((r-104)/15)+41*ease((r-192)/19)+46*ease((r-284)/23)
  const trail=122*ease((r-53)/307)
  return rough-92+trail+(rim-trail)*pass+23*ease(1-Math.abs(r-342)/58)
 }
 default:{
  const r=Math.sqrt(a*a+w*w)
  return 22*Math.sin(.013*a+.011*y)+rough+pass*(44*Math.cos(r*.022)+52*ease((Math.sin(.023*a+.015*y)+.3)/.17))
 }
 }
}
const edge=x=>profileAt(x).lip
function mineToe(x){const n=mineLevel();return -204+4*Math.sin(x*.043+n)+.75*chipLine(x+71+n*19)}
function cliffToe(x,south=false){
 if(inMine())return mineToe(x)
 if(zone==='base')return ridgeLine(x)
 const g=profileAt(x)
 return south?218+g.spur+g.roll:g.lip
}
let zone='field'
function inMine(){return zone==='mine'||zone.startsWith('mine-')}
function mineLevel(){return zone==='mine'?0:Number(zone.slice(5))-1}
function floorRelief(x,y){
 if(zone==='mine')return 0
 let value=0
 for(const [a,b,w,h,z] of shafts[mineLevel()].relief){
  const d=((x-a)/w)**2+((y-b)/h)**2
  if(d<1)value+=z*ease(1-d)
 }
 return value*ease((Math.abs(y-74)-21)/45)
}
function outdoors(){return zone==='field'||zone==='base'}
function height(x,y){
 if(zone==='cabin')return 0
 if(zone==='base')return claimHeight(x,y)
 if(zone!=='field'){
  if(inMine()){
   const d=mineToe(x)-y
   const back=clamp(d/17)
   return floorRelief(x,y)+3*Math.sin(x/45)*Math.cos(y/42)-24*clamp((y-105)/90)+
    back*(124+17*Math.sin(x*.038))+61*clamp((d-17+7*Math.cos(x*.05))/16)
  }
  return 24*clamp((-y-35)/74)
 }
 return escarpment(x,y,profileAt(x))
}
const project=(x,y)=>(y-height(x,y))*Math.SQRT1_2
/** @type {[string,number,number,number,number,number][]} */ let props=[
 ['relay',-131,42,56,36,140],['rock',192,60,38,24,69],['rock',-314,-130,48,27,87],
 ['mast',-22,-163,10,8,90],['mast',119,-153,10,8,90],['mast',13,36,10,8,90],
 ['rock',301,-135,59,35,112],['rock',-389,101,65,40,122],['rock',355,230,52,30,94],
 ['rock',-74,293,37,21,70],['mast',-275,240,10,8,90],['relay',410,64,56,36,140],
 ['rock',-494,-18,39,24,74],['rock',-506,294,47,28,90],['mast',230,282,10,8,90]
]
const rockCells=new Map()
function indexRocks(){
 rockCells.clear()
 for(const item of props){
  const [,x,,w]=item
  for(let k=Math.floor((x-w-7)/wild.chunk);k<=Math.floor((x+w+7)/wild.chunk);k++){
   if(!rockCells.has(k))rockCells.set(k,[])
   rockCells.get(k).push(item)
  }
 }
}
function valid(x,y){
 const inside=inMine()?Math.abs(x)<470+40*Math.cos(y*.03)&&y>mineToe(x)+3&&y<350:zone==="cabin"?y> -176&&y<224&&Math.abs(x)<Math.min(334,454+y*1.5,513-y):zone==="base"?Math.abs(x)<claim.extent&&y>rim(x)+10&&y<claim.south:zone==="field"?x>westEdge&&x<eastEdge&&y> -wild.north&&y<wild.south:Math.abs(x)<510&&y> -192&&y<350
 if(zone==="base"&&estate.buildings.some(b=>!walkable(b.key)&&covers(b,x,y,5)))return false
 return inside&&!(zone==='field'&&rockCells.size?rockCells.get(Math.floor(x/wild.chunk))??[]:props).some(([kind,a,b,w,h])=>kind!=="arch"&&((x-a)/(w+6))**2+((y-b)/(h+5))**2<1)
}
function groundRule(x,y,grade){
 if(grade>balance.character.maxSlope)return 'cliff'
 if(y>=145&&y<145+wild.stepRun*Math.floor(90/wild.stepRise)&&Math.abs(x-hub(2))<spanAt(2)*.45&&crossing(x).dist<=32)return 'stair'
 return grade<.12?'level':'ramp'
}
function canTraverse(x,y,u,v){
 const length=Math.hypot(u-x,v-y)
 if(!length)return valid(u,v)
 const n=Math.ceil(length/wild.walkSample),run=length/n
 let z=height(x,y)
 for(let k=1;k<=n;k++){
  const a=x+(u-x)*k/n,b=y+(v-y)*k/n,h=height(a,b)
  if(!valid(a,b))return false
  const rise=Math.abs(h-z),kind=groundRule(a,b,rise/run)
  if(kind==='cliff'||kind==='stair'&&rise>wild.stepRise)return false
  z=h
 }
 return true
}
function advance(p,dx,dy,dt,multiplier=1){
 const len=Math.hypot(dx,dy)
 if(!len)return 0
 const distance=balance.character.speed*multiplier*dt,n=Math.ceil(distance/wild.walkSample),step=distance/n/len
 let moved=0
 for(let i=0;i<n;i++){
  for(const [a,b] of [[dx*step,0],[0,dy*step]]){
   const x=p.x+a,y=p.y+b
   if(zone==="field"?canTraverse(p.x,p.y,x,y):valid(x,y)&&Math.abs(height(x,y)-height(p.x,p.y))<=balance.character.maxSlope*Math.hypot(a,b)){
    p.x=x;p.y=y;moved+=Math.hypot(a,b)
   }
  }
 }
 return moved
}






;
"use strict";
function surface(w,h){
 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 const c=canvas.getContext('2d')
 c.imageSmoothingEnabled=false
 return c
}
let seed=485
function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function hash(x,y){
 let n=Math.imul(x,374761393)+Math.imul(y,668265263)
 n=Math.imul(n^(n>>>13),1274126177)
 return ((n^(n>>>16))>>>0)/4294967296
}
function noise(x,y,s){
 const a=Math.floor(x/s),b=Math.floor(y/s),u=x/s-a,v=y/s-b
 return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v
}
const shale='303943 404b56 505b65 606970 717679 838584 97958e aca599 c4b9a9'.split(' ').map(v=>'#'+v)
const stripWidth=64, stripTop=-320, stripHeight=896
function packed(hex){
 const v=parseInt(hex.slice(1),16)
 return 0xff000000|((v&255)<<16)|(v&65280)|(v>>>16)
}
function terrainStrip(left,depth,stripTop=-320,stripHeight=896){
 const colony=zone==='base',mine=inMine(),field=zone==='field'
 const c=surface(stripWidth,stripHeight),data=c.createImageData(stripWidth,stripHeight)
 const pixels=new Uint32Array(data.data.buffer)
 const start=field?Math.floor(stripTop*Math.SQRT2)-213:-288
 const stop=field?Math.ceil((stripTop+stripHeight)*Math.SQRT2)+235:736
 const east=new Float64Array(stop-start+1)
 for(let i=stripWidth;i>=0;i--){
 const x=left+i,top=field?-wild.north-55+rim(x)+238:mine?-288:rim(x)
 const col=canyonColumn(x,profileAt(x))
 const edges=[]
 let crest=-1,foot=-1
 let next=height(x,start)
 for(let y=start;y<stop;y++){
 const z=next
 next=field?escarpment(x,y+1,col.g):height(x,y+1)
 const dx=east[y-start]-z,dy=next-z
 east[y-start]=z
 if(i===stripWidth||y<top)continue
 const j=Math.max(0,Math.floor((y-z)*Math.SQRT1_2)-stripTop)
 const end=Math.min(stripHeight,Math.floor((y+1-next)*Math.SQRT1_2)-stripTop)
 if(end<=j)continue
 // The nearest surface along this pixel ray owns the depth sample.
 for(let k=j;k<end;k++)depth[k*stripWidth+i]=y
 if(field){
  const ax=geologicalX(x,y),seam=contact(ax)
  const f=mixAt({seam},ax,y)
  col.ramp=bedRamps[seam][Math.round(f*32)]
  col.region=seam-Number(f<.5)
  col.contact=Math.abs(2*f-1)
  const cover=lobe(x,y)
  if(cover){
   const k=y<0?2:5
   col.ramp=lobeRamp(col.ramp,k,Math.round(cover*16))
   if(cover>.5)col.region=k
  }
 }
 if(dy< -balance.character.maxSlope){
   if(crest<0)crest=j
   foot=end
   const slope=clamp(dx/Math.abs(dy),-1.6,1.6)
   for(let k=j;k<end;k++){
    const altitude=y-(k+stripTop)*Math.SQRT2
    pixels[k*stripWidth+i]=bedding(col,x,altitude,slope,dy< -5?-.55:.2)
   }
  }else{
   if(crest>=0){
    if(foot-crest>=7)edges.push([y,crest,foot])
    crest=-1
   }
   let color=canyonSurface(col,x,y,z,dx,dy)
   if(field&&col.region===4&&Math.abs(x-hub(4)+230)<73&&Math.abs(y-208)<96){
    const shade=1-.63*ease((73-Math.abs(x-hub(4)+230))/28)*ease((96-Math.abs(y-208))/42)
    color=0xff000000|((color&255)*shade)|(((color>>>8&255)*shade)<<8)|(((color>>>16&255)*shade)<<16)
   }
   for(let k=j;k<end;k++)pixels[k*stripWidth+i]=color
  }
 }
 for(const [y,upper,lower] of edges)finishCliff(pixels,i,x,y,upper,lower,stripHeight)
 }
 c.putImageData(data,0,0)
 surfaceMarks(c,left,depth,stripTop)
 if(mine)mineTrack(c,left)
 if(colony){
  c.save();c.translate(-left,-stripTop)
  const [a,b]=claim.pad
  c.translate(a,Math.round(project(a,b)))
  for(let y=-61;y<=61;y++){
   const w=95-Math.max(0,Math.abs(y)-34)
   c.fillStyle=y%14===0?'#414a52':'#59626a'
   c.fillRect(-w,y,2*w,1)
   for(const side of [-1,1]){
    c.fillStyle='#b6ab8d';c.fillRect(side*(w-5),y,2,1)
    if(Math.abs(y)<30&&y%8<4)c.fillRect(side*75,y,5,1)
   }
  }
  c.restore()
  for(const [x,y,w,h] of claim.plots){
   for(const sx of [-1,1])for(const sy of [-1,1]){
    const u=x+sx*Math.floor(w/2)-left,v=Math.round(project(x,y+sy*h/2))-stripTop
    c.fillStyle='#d3b78f';c.fillRect(u,v,-10*sx,2);c.fillRect(u,v,2,-7*sy)
   }
  }
 }
 return c
}
function glow(c,x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function background(){
 const c=surface(1800,1100)
 const sky=c.createLinearGradient(0,120,0,550)
 ;['#101b28','#253748','#506273','#928d89','#d8c5aa'].forEach((v,i)=>sky.addColorStop(i/4,v))
 c.fillStyle=sky;c.fillRect(0,0,1800,1100)
 for(let i=0;i<3300;i++){
 const x=rand()*1800,y=rand()*500
 c.fillStyle=rand()>.7?'#dfdcd4':'#b6c5d366';c.fillRect(x|0,y|0,1,1)
 if(i%97===0){c.fillRect(x-2,y,5,1);c.fillRect(x,y-2,1,5)}
 }
 return c.canvas
}
function planet(){
 const c=surface(500,360)
 
 for(let front=0;front<2;front++){
 if(front)for(let y=-110;y<=110;y++)for(let x=-110;x<=110;x++){
 const r=Math.hypot(x,y)/110
 if(r>1)continue
 const z=Math.sqrt(1-r*r),v=y+x*.24+z*22+noise(x,y,16)*5
 const l=clamp((z*.46-x*.005-y*.006)+noise(v,0,7)*.32+Math.sin(v*.84)*.055-.15)
 c.fillStyle=['#25323f','#354553','#475966','#5c6d78','#758590','#97a3aa','#bdc3bf','#dddace'][r>.988?6:Math.floor(l*7)]
 c.fillRect(x+250,y+180,1,1)
 }
 for(let x=-244;x<=244;x++)for(let y=-42;y<=42;y++){
 if((y>0)!==!!front)continue
 const d=Math.hypot(x,y*6)
 if(d>137&&d<240&&!(d>199&&d<209)){
 c.fillStyle=['#b4aa9977','#dad4c384','#c0b7ad50','#aeb6ba33'][Math.floor(hash(Math.floor(d),9)*4)]
 c.fillRect(x+250,180+y-Math.round(x*.33),1,1)
 }
 }
 }
 return c.canvas
}
function ridge(n){
 const c=surface(2100,700)
 for(let i=0;i<2100;i++){
 const h=100*noise(i,n*291,107)+40*noise(i,n,23)+12*noise(i,n,4)
 c.fillStyle=['#797d80','#586470','#404d59'][n];c.fillRect(i,h|0,1,700)
 c.fillStyle='#d1c3ac38';c.fillRect(i,h|0,1,noise(i,n,9)*10)
 }
 return c.canvas
}


;// Material fields use world coordinates. No texture coordinates reset at a strip edge.
function stoneRamp(colors){
 const stops=colors.split(' ').map(v=>packed('#'+v))
 return Array.from({length:41},(_,i)=>{
  const n=Math.min(9,i>>2),f=i/4-n
  let p=0xff000000
  for(const shift of [0,8,16]){
   const a=stops[n]>>>shift&255,b=stops[n+1]>>>shift&255
   p|=Math.round(a+(b-a)*f)<<shift
  }
  return p
 })
}
const lithology={
 field:stoneRamp('272e38 333944 45474d 575356 69615e 7c7068 908074 a18f80 b3a08c c5b299 dac6a8'),
 base:stoneRamp('252e39 343f4c 45515e 515f69 657079 777f84 888d8e 969994 a9aaa0 bbb9ad d2cbbc'),
 mine:stoneRamp('171e28 222a34 2d3540 394049 43484d 515253 625d58 746b61 888078 9c9387 b6aa99')
}
const tone=(ramp,value)=>ramp[clamp(Math.round(value*4),0,40)]
const beds=[[0,0,0],[23,-12,-16],[-26,-17,-7],[-12,-4,19],[1,23,38],[-13,-25,-15],[-4,-20,11]]
const bedRamps=beds.map((rgb,index)=>Array.from({length:33},(_,i)=>lithology.field.map(v=>{
 let out=0xff000000
 for(let k=0;k<3;k++)out|=clamp(Math.round((v>>>(8*k)&255)+(beds[Math.max(0,index-1)][k]*(32-i)+rgb[k]*i)/32),0,255)<<(8*k)
 return out
})))
const lobeColors=new WeakMap()
function lobeRamp(base,k,n){
 if(n===16)return bedRamps[k][32]
 if(!lobeColors.has(base))lobeColors.set(base,new Map())
 const cache=lobeColors.get(base),key=k*17+n
 if(!cache.has(key))cache.set(key,base.map((v,i)=>{
  const w=bedRamps[k][32][i]
  let rgb=0xff000000
  for(let j=0;j<24;j+=8)rgb|=Math.round(((v>>>j&255)*(16-n)+(w>>>j&255)*n)/16)<<j
  return rgb
 }))
 return cache.get(key)
}
function canyonColumn(x,g){
 const mine=inMine(),base=zone==='base'
 const toe=mine?mineToe(x):base?ridgeLine(x):g.lip
 const mass=mine?1:base?ease((Math.abs(Math.abs(x)-416)-33)/50):g.pass*ease((831-x)/315)
 return {g,base,mine,contact:1,region:district(x),ramp:zone==='field'?bedRamps[g.seam][Math.round(mixAt(g,x,105)*32)]:lithology[inMine()?'mine':zone],toe,mass,offset:mine?3301+mineLevel()*375:base?1649:0,
  shadow:toe+(mine?53:base?27:36)+11*(lens(x,52)-.5),
  fold:13*(lens(x,11)-.5)+4*(lens(x*3,25)-.5)}
}
// A warped fracture network. Neighbouring blocks have independent bedding angles,
// chipped bevels, broad planes, shadowed undersides and occasional deep splits.
const fractureSites=new Map()
function rockSite(i,j){
 const key=i*65536+j
 let site=fractureSites.get(key)
 if(!site){
  site={x:i+.06+.88*hash(i,j),y:j+.04+.92*hash(j+73,i),
   tilt:hash(i-23,j)*.56-.28,wear:hash(j-211,i),value:hash(i,j+61)-.5}
  fractureSites.set(key,site)
 }
 return site
}
function bedding(col,x,z,slope,face){
 const X=x+col.offset
 const h=z+col.fold
 const broad=noise(X,h,21)-.5
 const flake=noise(X,h,5)-.5
 const u=(X+.19*h+12*broad+3*flake)/(col.mine?43:53)
 const v=(h-.12*x+8*broad-2*flake)/(col.base?26:33)
 const ix=Math.floor(u),iy=Math.floor(v)
 let first=Infinity,second=Infinity,point=rockSite(ix,iy)
 for(let i=ix-1;i<=ix+1;i++)for(let j=iy-1;j<=iy+1;j++){
  const p=rockSite(i,j),a=u-p.x,b=v-p.y
  const d=a*a+b*b+.23*Math.abs(a*b)
  if(d<first){second=first;first=d;point=p}
  else if(d<second)second=d
 }
 const a=u-point.x,b=v-point.y,gap=second-first
 const seam=gap<.027?-2.8:gap<.074?-1.25:0
 const top=b>.12&&gap<.19?1.45:0
 const bevel=clamp(-a*2.4+b*2,-1.65,1.5)
 const grain=h+point.tilt*a*41+3*flake
 const layer=Math.abs(grain-(point.y*31-6))
 const split=layer<1&&point.wear>.34?-1.6:layer<2?-.36:0
 const planes=a+point.tilt*b<-.17?.6:a-.2*b>.32?-.55:0
 return tone(col.ramp,4.6+point.value+bevel+planes+seam+top+split+
  clamp(slope,-1.3,1.3)*.75+face+flake*.85+clamp(z/82)*.72)
}
function canyonSurface(col,x,y,z,dx,dy){
 const X=x+col.offset
 const warp=noise(X,y,124)-.5
 const s=X+.37*y+59*warp,t=y-.29*X+21*warp
 const basin=noise(s,t,89),patch=noise(s*.83,t*1.24,36)
 const exposed=ease((patch+.4*basin-.54)*2.8)
 const grain=exposed*(noise(s+patch*11,t,9)-.5)
 const wind=noise(s*.36,t+20*patch+3*z,13)
 const slope=(dx*.83+dy*.51)/Math.hypot(1,dx,dy)
 const d=y-col.toe
 const ao=d>=0?col.mass*(ease((col.shadow-y)/21)*1.35+1.4*ease(1-d/10)):0
 let light=(col.mine?4.55:6.52)+(basin-.5)*2.3+(patch-.5)*1.15+grain*1.21+
  (wind-.5)*.63+2.65*slope-ao
 if(exposed>.3)light+=exposed*(noise(s,t,3)-.5)*.55
 if(d<0&&dy<-.48)light+=1.35*col.mass
 if(!col.base&&!col.mine&&y>0)light-=ease((831-x)/315)*ease(1-Math.abs(y-col.g.channel)/40)*.76
 if(col.mine)light-=ease((Math.abs(x)-398)/110)*1.7
 if(!col.mine&&!col.base){
  const strength=col.contact
  if(col.region===4){
   const crevasse=Math.abs(y-213-24*Math.sin((x-hub(4))*.022)-col.g.spur*.35)
   light+=strength*(.57*Math.sin(t*.12+warp*9)-3*ease((14-crevasse)/12)*ease((Math.abs(x-hub(4)+230)-43)/37))
  }
  if(col.region===5)light+=strength*.64*Math.sin(.24*z+patch*4)
  if(col.region===2)light-=strength*.86*ease((Math.abs(dy)-.72)/.4)
  if(col.region===6)light+=strength*.64*Math.cos(.24*z+.03*y)
 }
 return tone(col.ramp,light)
}

// Each silhouette is assembled once from tapered, jointed rock masses.
const outcropCache=new Map()
function outcrop(x,w,h){
 const eastern=x>0
 const key=[zone,x,w,h].join('/')
 if(outcropCache.has(key))return outcropCache.get(key)
 const c=surface(200,224),ramp=lithology[inMine()?'mine':zone].filter((_,i)=>i%4===0)
 const data=c.createImageData(200,224),buf=new Uint32Array(data.data.buffer)
 const layout=hash(x,w)>.51?
 [[-.62,.32,.56,-4],[.53,.46,.74,-6],[-.09,.54,1,0],[.28,.32,.59,6],[-.55,.38,.32,12],[.73,.22,.2,12]]:
 [[.43,.58,.64,-6],[-.21,.75,.88,-3],[.18,.79,.56,4],[-.63,.41,.39,9],[.55,.48,.27,13]]
 const palette=canyonColumn(x,profileAt(x))
 for(const [offset,scale,ratio,base] of layout){
  const a=Math.round(w*offset),r=Math.round(w*scale*(.81+.25*hash(x,base)))
  const high=Math.round(h*ratio*(.9+.11*Math.sin(x*.47+offset*7)))
  const lean=Math.sin(x*.14+base)*.26
  for(let i=-r;i<=r;i++){
   const f=i/r
   const cut=Math.max(0,Math.abs(f+.14)-.53)
   const crown=high*(1-cut*(eastern?.62:1.03)+lean*f-.26*f*f)+5*(noise(x+i,base,7)-.5)
   const front=base+5+Math.round((1-Math.abs(f))*r*.22+f*3)
   const roof=Math.round(base-crown)
   const plane=roof+Math.round(2+(1-Math.abs(f))*r*(eastern?.26:.44))
   for(let v=roof;v<=front;v++){
    const t=(v-roof)/Math.max(1,front-roof)
    const u=Math.round(100+a+i*(.83+.17*t)+lean*(1-t)*high*.44)
    const j=v+180
    if(u<0||u>=200||j<0||j>=224)continue
    const facet=f<-.61?1:f<-.13?.45:f<.52?-.45:-1.5
    const cap=v<plane
    let color=cap?ramp[v===roof?10:f<.3?8:7]:
     bedding(palette,x+a+i,front-v,facet,t>.91?-1.4:0)
    if(v===plane)color=ramp[f<.4?8:5]
    if(v===front)color=ramp[1]
    buf[j*200+u]=color
   }
  }
 }
 c.putImageData(data,0,0)
 outcropCache.set(key,c.canvas)
 return c.canvas
}
// Small eroded fragments follow the cliff toe and the impact rim.
const screeCache=new Map()
function screePiece(id,cool){
 const key=id+(cool?8:0)
 if(screeCache.has(key))return screeCache.get(key)
 const c=surface(28,16),colors=cool?['#343f49','#54616c','#74818a','#a9b0ac']:['#403d40','#665f5c','#88776b','#b9a58d']
 const width=[5,8,11,7,4,12,6,9][id],h=[3,5,4,7,2,6,4,3][id]
 for(let j=0;j<4;j++){
  c.fillStyle='#25303a53';c.fillRect(12-width/2+j,9+j,width+3,1)
 }
 for(let j=0;j<h;j++){
  const left=10-Math.floor(width*.5)+Math.floor((h-j)*.53)
  const w=Math.max(2,width-Math.floor((h-j)*.46))
  c.fillStyle=colors[j<2?3:1];c.fillRect(left,10-h+j,w,1)
  c.fillStyle=colors[j===0?2:0];c.fillRect(left+Math.floor(w*.65),10-h+j,Math.ceil(w*.35),1)
  if(j>1){c.fillStyle=colors[2];c.fillRect(left,10-h+j,2,1)}
 }
 screeCache.set(key,c.canvas)
 return c.canvas
}
// Sparse sediment fans and branching cracks are baked into strip coordinates.
const markSets=new Map()
function depositPlan(zoneId,left){
 const page=zoneId==='field'?Math.floor((left+1024)/2048):0
 const id=page?zoneId+page:zoneId
 if(markSets.has(id))return markSets.get(id)
 const plan=[]
 let n=id==='base'?711:id==='mine'?391:173
 n+=page*6103
 const sample=()=>hash(n++,82)
 function fissure(x,y,angle,count,branch){
  for(let j=0;j<count;j++){
   angle+=(sample()-.5)*1.28
   const length=3+sample()*12
   const u=x+Math.cos(angle)*length,v=y+Math.sin(angle)*length
   plan.push({x,y,u,v,stone:-1,strength:branch?.23:.42})
   if(!branch&&sample()<.23)fissure(x,y,angle+1.05,3,true)
   x=u;y=v
  }
 }
 for(let i=0;i<(zoneId==="field"?Math.ceil((wild.north+wild.south)*185/845):185);i++){
  const a=sample()*2048-1024+2048*page
  let b=zoneId==="field"?sample()*(wild.north+wild.south)-wild.north:sample()*845-174
  if(i<64)b=cliffToe(a)+9+sample()*21
  if(i>=64&&noise(a,b,133)<.45)continue
  if(sample()<.48)fissure(a,b,sample()*5.8,4+Math.floor(sample()*8),false)
  const count=4+Math.floor(sample()*19)
  for(let j=0;j<count;j++){
   const dx=(sample()-.5)*(15+j*4)
   const x=a+dx,y=b+(sample()-.5)*(8+j)+dx*.28
   plan.push({x,y,u:x,v:y,stone:Math.floor(sample()*8),strength:j<4?1:.5})
  }
 }
 markSets.set(id,plan)
 return plan
}
function surfaceMarks(c,left,depth,stripTop){
 c.save()
 for(const m of depositPlan(zone,left)){
  if(Math.max(m.x,m.u)<left-24||Math.min(m.x,m.u)>left+stripWidth+20)continue
  if(inMine()&&Math.abs(m.y-74)<31)continue
  if(zone==='base'&&claim.plots.some(([x,y,w,h])=>Math.abs(m.x-x)<w/2+12&&Math.abs(m.y-y)<h/2+9))continue
  const x=Math.round(m.x),y=Math.round(m.y),j=Math.round(project(x,y))
  if(Math.abs(height(x,y)-height(x,y+2))>2.5)continue
  if(m.stone>=0){
   const size=m.strength===1?1:.5
   c.drawImage(screePiece(m.stone,zone!=='field'||x>70),x-left-10*size,j-stripTop-10*size,28*size,16*size)
   continue
  }
  const dx=Math.round(m.u)-x,dy=Math.round(m.v)-y,n=Math.max(1,Math.abs(dx),Math.abs(dy))
  for(let k=0;k<n;k++){
   const u=x+Math.round(k*dx/n),v=y+Math.round(k*dy/n)
   if(u<left||u>=left+stripWidth)continue
   const row=Math.floor(project(u,v))-stripTop
   if(Math.abs(depth[row*stripWidth+u-left]-v)>2)continue
   c.fillStyle=m.strength>.3?'#24233369':'#302d3a38'
   c.fillRect(u-left,row,1,1)
   c.fillStyle='#edd8b52b';c.fillRect(u-left,row+1,1,1)
  }
 }
 c.restore()
}
function mineTrack(c,left){
 const rail=['#333c46','#45505a','#88949a']
 for(let i=0;i<stripWidth;i++){
  const x=left+i
  for(let y=48;y<=100;y++){
   const d=Math.abs(y-74)
   if((d<15||d>20)&&((x+2048)%16)>=5)continue
   const j=Math.floor(project(x,y)),end=Math.floor(project(x,y+1))
   c.fillStyle=d>=15&&d<=20?rail[d===16||d===17?2:0]:rail[1]
   c.fillRect(i,j-stripTop,1,end-j)
  }
 }
 for(const [type,x,y] of settlements[zone].decor){
  if(type==='light'&&Math.abs(left-Number(x))<180)glow(c,Number(x)-left,project(Number(x),Number(y))-stripTop,112,'#edaf6259')
 }
}

// Small signed-light sprites are baked once and composited into the material,
// so the original bed colour and the depth buffer remain intact.
const edgeAtlas=new Map()
function rimSprite(kind,variant){
 const key=kind*8+variant
 if(edgeAtlas.has(key))return edgeAtlas.get(key)
 const top=new Int8Array(25*22),toe=new Int8Array(25*22)
 function mark(buf,x,y,value){
  if(x>=-12&&x<=12&&y>=-10&&y<=11)buf[(y+10)*25+x+12]=value
 }
 const inside=kind<0,outside=kind>0
 for(let x=-12;x<=12;x++){
  const span=1-Math.abs(x)/13
  const chip=Math.floor(2*hash(Math.floor((x+12)/3),variant))
  const cut=Math.floor(span*(inside?3:outside?5:2))
  for(let j=0;j<cut;j++){
   mark(top,x,-j-1,j===0?17:7)
   mark(top,x,j,inside?-20:-9)
  }
  for(let j=-4;j<=9;j++){
   const reach=j<0?1+j/5:1-j/(inside?11:8)
   if(reach>0)mark(toe,x,j,-Math.round(reach*span*(inside?32:18)))
  }
  if(outside&&cut>1){
   mark(top,x,-cut-chip,12)
   mark(top,x,cut+chip,-14)
  }
 }
 // Branching notch extending from the fracture into the upper slab.
 const dir=variant%2?1:-1
 for(let i=0;i<7+variant;i++){
  const x=dir*(Math.floor(i*.62)+Number(i===4||i===5))-2
  mark(top,x,-i,-26+i)
  mark(top,x+dir,-i,8)
  if(i>3&&i<8)mark(top,x-dir*(i-3),-i+1,-15)
 }
 for(let n=0;n<(inside?7:4);n++){
  const a=Math.round(hash(n,variant+18)*18-9)
  const b=Math.floor(hash(variant+1,n+9)*7)+1
  const r=1+Math.floor(hash(n+31,variant)*3)
  for(let i=-r;i<=r;i++){
   mark(toe,a+i,b+1,-24)
   mark(toe,a+i,b,i<0?7:-11)
   if(Math.abs(i)<r)mark(toe,a+i,b-1,19)
   if(n<2){
    mark(top,a+i,-b,-13)
    if(Math.abs(i)<r)mark(top,a+i,-b-1,16)
   }
  }
 }
 const result={top,toe}
 edgeAtlas.set(key,result)
 return result
}
const cornerPlans=new Map()
function cornerAt(x,south){
 const page=zone==="field"?Math.floor((x+1024)/2048)*2048:0
 const key=zone+page+(south?'-south':'-north')
 if(!cornerPlans.has(key)){
  const plan=new Map()
  // Keep local extrema in world space. A stamp may straddle any chunk seam.
  for(let a=page-1040;a<=page+1040;a++){
   const mid=cliffToe(a,south)
   const l=mid-cliffToe(a-9,south),r=mid-cliffToe(a+9,south)
   const kind=Math.min(l,r)>1?1:Math.max(l,r)<-1?-1:0
   if(!kind&&hash(a,92)>.15)continue
   const weight=kind?Math.min(Math.abs(l),Math.abs(r))+1:.9
   const sprite=rimSprite(kind,Math.floor(hash(a,63)*5))
   for(let d=-12;d<=12;d++){
    const strength=weight*(1-Math.abs(d)/13)
    if((plan.get(a+d)?.strength??0)<strength)
     plan.set(a+d,{sprite,index:d+12,strength,kind})
   }
  }
  cornerPlans.set(key,plan)
 }
 return cornerPlans.get(key).get(x)
}
function finishCliff(pixels,i,x,y,crest,foot,stripHeight){
 const corner=cornerAt(x,zone==='field'&&y>110)
 if(!corner)return
 const {sprite,index,kind}=corner
 const width=Math.min(10,Math.floor((foot-crest)/2))
 function shade(row,delta){
  if(!delta||row<0||row>=stripHeight)return
  const idx=row*stripWidth+i,p=pixels[idx]
  if(!p)return
  pixels[idx]=0xff000000|clamp((p&255)+delta,0,255)|
   (clamp((p>>8&255)+delta,0,255)<<8)|(clamp((p>>16&255)+delta,0,255)<<16)
 }
 for(let j=-10;j<=11;j++){
  const k=(j+10)*25+index
  if(j<width)shade(crest+j,sprite.top[k])
  if(j>=-width)shade(foot+j,sprite.toe[k])
 }
 if(kind<0){
  const amount=Math.round((1-Math.abs(index-12)/13)*11)
  for(let row=crest+width;row<foot-width;row++)shade(row,-amount)
 }
}


// Bake geologic structures into the same alpha/depth cache as rock outcrops.
const strataColors={
 mesa:'382f34 513d3b 765047 966754 b17c62 d6ab88',
 basalt:'222834 303640 424955 565d65 777f85 9da29f',
 quartz:'37364c 554d67 746a89 968ca3 beb6c8 e1ddd8',
 glacier:'233e55 385870 587991 82a1b4 afc8d2 dce9e6',
 ejecta:'2c2632 44343b 60494a 806057 a07e68 c9a688',
 inversion:'27273a 433c51 59536c 7a7189 a097a8 c8c8c5'
}
function formationSprite(type,x,w,h){
 const c=surface(200,224),colors=strataColors[type].split(' ').map(s=>'#'+s)
 const crystal=type==='quartz',ice=type==='glacier',pillar=type==='basalt'
 const count=pillar?11:crystal?7:ice?6:type==='mesa'?5:type==='inversion'?3:8
 for(let j=0;j<count;j++){
  const f=hash(x,j),k=hash(j,x),s=j===0?0:(j%2?1:-1)*(.25+.55*f)
  const r=Math.round(w*(pillar?.245:crystal?.22:.38)*(1.25-.45*k))
  const H=Math.round(h*(j===0?1:(1-.66*Math.abs(s))*(.52+.47*k)))
  const base=180+Math.round(j/count*w*.27),lean=crystal?s*35:ice?s*19:pillar?0:s*7
  for(let y=0;y<=H;y++){
   const v=y/H
   let b=r,tilt=0
   if(crystal)b*=Math.min(1,v*4.4)
   if(ice)b*=Math.min(1,.45+v*2.7)
   if(type==='mesa'||type==='ejecta'){
    const cut=chipLine(y+x+j*41)
    b*=.72+.41*v+.09*Math.sin(y*.13)+cut*.03
    tilt=cut*.71
    if(type==='ejecta')b*=Math.sqrt(1-(1-v)**2)
   }
   if(type==='inversion'){
    if(v>.57&&v<.72)continue
    b*=v<.57?1.16-v:2*(v-.6)
    tilt=10*(1-v)
   }
   const mid=Math.round(100+w*s+lean*(1-v)+tilt)
   for(let i=-Math.ceil(b);i<=b;i++){
    const a=i/Math.max(1,b),u=mid+i
    const bevel=pillar?Math.abs(a)*r*.47:ice?a*7:crystal?0:chipLine(u)*.8
    const row=base-H+y+Math.round(bevel*(1-v))
    let light=a<-.64?4:a<.06?3:a<.58?2:1
    if(y<r*.55&&!crystal)light=4+Number(a<0)
    if(crystal&&v<.23)light++
    if(Math.abs(a+.62)<.065||Math.abs(a+.04)<.04)light++
    if(!crystal&&Math.floor(y+i*.15+3*Math.sin(i*.15+j))%(pillar?37:19)<2)light--
    if(ice&&Math.abs(i-4*Math.sin(y*.061+j))<1)light--
    if(v>.78+f*.15)light--
    if((hash(u>>2,row>>2)>.86)&&!crystal)light--
    c.fillStyle=colors[clamp(light,0,5)];c.fillRect(u,row,1,1)
   }
  }
 }
 return c.canvas
}

;"use strict";
const ink='#171a31',steel='#48526a',white='#ffedcc',gold='#f58938',ice='#65ffff'
const [suitInk,suitWhite,suitGold,suitIce]=[ink,white,gold,ice]
function sprite(type,w,h,dx=0,dy=1,frame=-1,tone=suitWhite){
 const c=surface(200,224)
 const [ink,white,gold,ice]=type==='pilot'?[suitInk,tone,suitGold,suitIce]:['#27333e','#d3cfc1','#b48052','#97b8bd']
 c.translate(100,180)
 function box(x,y,a,b,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),a,b)}
 function oval(x,y,a,b,col){
 for(let j=-b;j<=b;j++){
 const d=Math.round(a*Math.sqrt(1-(j/b)**2))
 box(x-d,y+j,2*d+1,1,col)
 }
 }
 function line(x,y,u,v,col,size=1){
 const n=Math.max(Math.abs(x-u),Math.abs(y-v))
 for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,size,size,col)
 }
 function beacon(x,y){
 if(type==='relay')glow(c,x,y,14,'#a6d9de62')
 box(x-2,y-3,5,6,'#b3d1d3');box(x-1,y-2,2,4,'white')
 }
 if(type==='rock'){
 for(const [a,b,s] of [[-.55,1,.48],[.46,3,.71],[-.1,8,1],[.54,12,.32],[-.68,12,.34]]){
 const slope=rand()*.45-.3
 for(let j=0;j<h*s;j++){
 const t=j/(h*s),radius=w*.67*s*Math.min(1,.46+t*1.4,1.8-t)
 for(let i=-radius;i<radius;i++){
 const f=i/radius,q=f+t*.26+noise(i,j,8)*.15
 let l=t<.18-.11*f?7:q<-.56?5:q<.12?4:q<.44?2:1
 l+=noise(i,j,5)*1.4+rand()*.8-1
 if((j+Math.round(i*.26))%13===0)l--
 box(w*a+i+slope*j,b+j-h*s+Math.abs(f)*(-6)+i*.16,2,2,shale[clamp(Math.round(l),0,8)])
 }
 }
 }
 }else if(type==='mast'){
 for(const s of [-1,1])line(0,-25,10*s,3,ink,3)
 box(-4,-78,8,80,ink);box(-3,-72,3,69,white)
 for(let i=0;i<4;i++)box(-4,-21-i*12,8,5,gold)
 box(-7,-75,14,15,steel);box(-6,-74,12,8,ice);box(-1,-91,2,18,ink);beacon(0,-88)
 }else if(type==='relay'){
 function drum(y,r,b,h,colors){
 for(let j=0;j<=h;j++)oval(0,y-j,r,b,ink)
 for(let i=1-r;i<r;i++){
 const j=Math.round(b*Math.sqrt(1-(i/r)**2))
 box(i,y+j-h,1,h,colors[Math.floor((i+r)*colors.length/(2*r))])
 if(i%17===0)box(i,y+j-h,1,h,'#10162899')
 }
 oval(0,y-h,r,b,ink);oval(-1,y-h-1,r-2,b-2,colors[1])
 }
 const panels=['#a9957c',white,'#b7b2a8','#9a9b98','#737e86',steel,'#36414a']
 drum(0,61,29,12,[steel,ink,steel,ink])
 drum(-11,56,27,55,panels)
 drum(-40,57,28,15,[ink,'#526f79','#445f6b','#374c59',ink])
 for(let x=-50;x<54;x+=9)box(x,-52+Math.round(28*Math.sqrt(1-(x/57)**2)),6,3,ice)
 drum(-56,60,30,6,[gold,white,gold,'#795b47'])
 drum(-65,42,19,7,panels)
 for(let i=-4;i<=4;i++)box(-34,-73+i*2,14,1,steel)
 for(const x of [-45,32]){
 box(x,-20,12,34,ink);box(x+1,-19,7,31,steel);box(x+1,-17,3,27,white);box(x,-8,10,6,gold)
 }
 box(-22,-28,38,53,ink);box(-19,-25,32,47,steel);box(-16,-21,26,42,ink)
 for(let j=0;j<9;j++)box(-15,-18+j*4,24,3,'#34364a')
 box(-13,-25,20,2,ice)
 for(let i=0;i<5;i++){box(-20-i,20+i*4,35+i*2,4,ink);box(-20-i,20+i*4,35+i*2,1,'#b7978d')}
 for(const x of [24,29]){box(x,-147,2,66,ink);box(x,-118,2,14,white)}
 beacon(25,-148)
 box(-9,-113,13,40,ink);box(-7,-110,5,34,steel)
 c.save();c.translate(-8,-116);c.rotate(.53)
 oval(0,3,32,15,ink);oval(0,1,31,15,'#928474');oval(0,-4,35,12,white);oval(0,-5,31,9,steel)
 for(const x of [-25,0,25])line(x,-3,0,-32,ink,2)
 box(-4,-36,9,7,gold);c.restore()
 beacon(-25,-15)
 }else{
 // Draw the far limbs first. Positive local X faces right.
 if(dx<0)c.scale(-1,1)
 const side=dy===0, diagonal=dx!==0&&!side, back=dy<0
 const downhill=diagonal&&!back, near=downhill?-1:1
 const walking=frame>=0, phase=frame*Math.PI/4
 const swing=walking?Math.sin(phase):0
 const rise=walking?Math.round(2*Math.cos(phase)**2):Number(frame===-2)
 const forward=side?1:diagonal?Math.SQRT1_2:0
 // Heel strike, compression, passing and toe-off in profile.
 const stepX=[9,5,0,-5,-9,-6,1,7]
 const stepLift=[0,0,0,0,1,5,6,3]
 const depth=dy*(diagonal?.5:Math.SQRT1_2)
 const seam='#46515d',boot='#4c5962',slate='#778693',fold='#a5afb0',cloth='#d4d6ce',sun='#f4ecda',trim='#bd8668'
 function sleeve(x,y,u,v,r,far){
  const steps=Math.max(1,Math.abs(u-x),Math.abs(v-y))
  for(let j=0;j<=steps;j++){
   const a=Math.round(x+(u-x)*j/steps),b=Math.round(y+(v-y)*j/steps)
   oval(a,b,r,r,seam)
  }
  for(let j=0;j<=steps;j++){
   const a=Math.round(x+(u-x)*j/steps),b=Math.round(y+(v-y)*j/steps)
   oval(a,b,r-1,r-1,far?slate:fold)
   oval(a-1,b-1,r-2,r-2,far?fold:cloth)
  }
 }
 function leg(s){
  const a=s*swing, lift=walking?Math.max(0,s*Math.cos(phase)):0
  const x=s*(side?1:diagonal?4:5)
  const beat=(frame+6+(s<0?4:0))%8
  const foot=side&&walking?stepX[beat]:x+Math.round(8*a*forward)
  const ground=side&&walking?s-stepLift[beat]:Math.round(8*a*depth-4*lift+(dx?near*s*2:0))
  const knee=side&&walking?[6,5,2,-1,-3,1,6,8][beat]:x+Math.round(forward*(4*a+3*lift))
  const ky=-9+Math.round(ground*.45)
  const far=!!dx&&s!==near
  sleeve(x,-16-rise,knee,ky,4,far)
  sleeve(knee,ky,foot,ground-4,3,far)
  oval(knee,ky,3,2,far?slate:fold)
  box(knee-2,ky-2,4,1,far?fold:cloth)
  oval(foot+(dx?1:0),ground-3,4,3,boot)
  box(foot-3,ground-1,dx?9:7,2,seam)
  oval(foot+(dx?2:0),ground-3,3,1,slate)
  box(foot-2,ground-5,4,1,fold)
 }
 function arm(s){
  const x=s*(side?2:diagonal?8:9),y=-26-rise+(dx?near*s:0)
  const a=-s*swing
  const hand=x+Math.round(forward*((side?11:8)*a+1))
  const hy=y+10+Math.round(5*a*depth-(side?4:2)*Math.abs(a))
  const elbow=x+Math.round(forward*(4*a-1))
  const far=!!dx&&s!==near
  sleeve(x,y,elbow,y+5,4,far)
  sleeve(elbow,y+5,hand,hy,3,far)
  oval(x,y-1,3,3,far?fold:cloth)
  box(x-2,y-3,4,1,far?fold:sun)
  box(x-3,y,6,2,trim)
  oval(hand,hy+1,3,3,boot)
  oval(hand-1,hy,2,1,slate)
 }
 leg(-near);leg(near)
 if(dx)arm(-near)
 c.save();c.translate(0,-rise)
 const chest=side?6:9
 if(dx){
  oval(-8,-23,5,8,boot)
  oval(-9,-24,3,6,slate)
  box(-11,-27,4,2,fold)
 }
 oval(0,-21,chest,9,seam)
 oval(0,-22,chest-1,8,fold)
 oval(-1,-23,chest-2,7,cloth)
 oval(0,-16,chest-2,2,boot)
 box(-chest+3,-18,chest+3,1,slate)
 if(back){
  const pack=diagonal?-3:0
  oval(pack,-22,6,7,slate)
  oval(pack-1,-23,5,5,fold)
  box(pack-4,-23,8,2,boot);box(pack-3,-23,3,1,'#bbd4cf')
 }else{
  const mid=side?4:diagonal?3:0
  box(mid,-24,1,7,slate)
  if(!side){box(mid-5,-23,4,2,trim);box(mid-5,-24,3,1,sun)}
 }
 oval(0,-29,9,3,boot)
 oval(0,-30,9,3,trim)
 if(!dx)arm(-1)
 arm(near)
 // Rounded shell with a shaded lower rim and a wraparound smoked visor.
 const hx=walking&&dx?1:0
 c.translate(hx,0)
 oval(0,-38,12,11,seam)
 oval(0,-38,11,10,fold)
 oval(-1,-40,10,8,cloth)
 oval(-3,-43,7,4,sun)
 if(!back||diagonal){
  const vx=side?8:back?10:diagonal?4:0
  const vy=back?-39:side?-38:-36
  const rx=side?6:back?3:diagonal?9:10
  oval(vx,vy,rx,7,'#526775')
  oval(vx,vy,rx-1,6,'#263f50')
  oval(vx,vy-2,rx-1,4,'#425e6c')
  oval(vx,vy-3,rx-2,2,'#6d9299')
  if(!back){
   box(vx-rx+4,vy-5,rx-3,1,'#c2d8d2')
   box(vx-rx+3,vy-4,2,2,'#e5ede0')
   box(vx+rx-4,vy+2,2,1,'#799ba0')
  }
 }
 if(back){
  const mid=diagonal?-3:0
  box(mid-4,-37,9,2,slate)
  box(mid-2,-37,5,1,fold)
 }
 if(dx){
  const ear=back?5:side?-4:-7
  oval(ear,-36,4,4,slate)
  oval(ear-1,-37,3,3,cloth)
  oval(ear-1,-37,2,2,fold)
  box(ear-2,-38,2,1,sun)
 }
 c.restore()
 }
 return c.canvas
}
const suitPalette={'#':ink,w:white,s:steel,o:gold,b:'#baa998',c:ice,v:'#11405c',t:'#18889c',h:'#ffffff'}
function defaultPilot(){
 try{
  const idle=sprite('pilot',0,0,0,1,-1)
  if(idle?.width&&idle.height)return idle
 }catch{}
 const c=surface(200,224)
 for(const [y,row] of [
  '   #####   ','  #wwwww#  ',' #wooooow# ',' #vcccctv# ',' #vvvvvvv# ',
  '  #bbbbb#  ',' #wwwwwww# ',' #ow###wo# ',' #bw#c#wb# ',' ##sssss## ',
  '  #ww#ww#  ','  #ss#ss#  ','  ### ###  '
 ].entries()){
  for(let x=0;x<row.length;x++)if(row[x]!==' '){
   c.fillStyle=suitPalette[row[x]]
   c.fillRect(84+x*3,128+y*4,3,4)
  }
 }
 return c.canvas
}
function pilotFrames(fallback,tone=suitWhite){
 return Array.from({length:9},(_,id)=>{
  if(id===4)return null
  const pose=frame=>{
   try{return sprite('pilot',0,0,id%3-1,Math.floor(id/3)-1,frame,tone)??fallback}
   catch{return fallback}
  }
  return {idle:[pose(-1),pose(-2)],walk:Array.from({length:8},(_,i)=>pose(i))}
 })
}


;"use strict"
const settlements={
 plaza:{name:'중앙 경제 광장',code:'ORBIT  01',color:'#d6a371',at:[0,127],
  exits:[['cabin',-297,42,'hatch','탑승구'],['port',297,42,'hatch','연결문']],
  decor:[['goods',-303,-175],['market',309,-175],['market',-178,-109],['goods',186,-109],['clock',0,-83],['bench',-136,106],['bench',136,106],['light',-410,-120],['light',410,-120],['freight',-388,224],['goods',369,265],['market',-180,295],['market',180,152],['light',-74,244],['light',74,244]]},
 base:{name:'개인 개척지',code:'ASTER  04',color:'#b7c8ad',at:[-41,102],
  exits:[['cabin',...claim.pad,'ship','탑승']],
  decor:[...baseDecor]},
 cabin:{name:'개인 우주선',code:'LYRA  01',color:'#9fc8cc',at:[-112,160],
  exits:[['plaza',-112,85,'hatch','하선']],
  decor:[['helm',0,-114],['locker',balance.ship.lockerX,balance.ship.lockerY],['freight',-269,68],['freight',-241,143],['bunk',236,-60],['bench',222,94],['light',-107,-128],['light',107,-128]]},
 port:{name:'우주항',code:'DOCK  07',color:'#9abdd0',at:[-310,107],
  exits:[['plaza',-310,42,'hatch','연결문'],['field',232,20,'ship','셔틀']],
  decor:[['light',101,26],['light',362,26],['goods',-212,-106],['freight',-411,-107],['freight',-187,176],['tank',406,238],['bench',-31,255],['light',105,260],['light',359,260]]},
 field:{name:'공용 사냥터 · 개척 평원',code:'KEPLER  07',color:'#deba90',at:[-256,80],
  exits:[['port',-256,4,'ship','셔틀'],['mine',mineFace.x,mineFace.y,'adit','광산 입구']],decor:[['winch',375,-5],['rock',201,-11]]},
 mine:{name:'공용 광산 · 제1갱도',code:'SHAFT  B1',color:'#dbad73',at:[0,-64],
  exits:[['field',0,-131,'lift','승강기']],
  decor:[['light',-98,-110],['light',98,-110],['cart',-259,74],['cart',291,74],['freight',-366,-116],['light',-230,189],['light',230,189],['rock',-408,36],['rock',398,-113],['rock',425,247],['rock',-350,290],['rock',-194,-136],['rock',181,-122],['rock',111,277],['tank',-92,267]]}
}
// Bidirectional passages share one fixture type on both landings.
const passageNames={stairs:'계단',tunnel:'연결 터널',lift:'산업 승강기'}
for(const [i,floor] of shafts.entries()){
 const next=shafts[i+1],prev=shafts[i-1]
 const exits=prev?[[prev.key,0,-131,prev.link,passageNames[prev.link]]]:settlements.mine.exits.slice()
 if(next)exits.push([next.key,...floor.down,floor.link,passageNames[floor.link]])
 const decor=prev?[
  ['light',-96,-130],['light',96,-130],['light',-225,110],['light',224,110],
  ['cart',i%2?-258:263,74],['freight',i%2?300:-300,-120],
  ...floor.rocks.map(([x,y])=>['rock',x,y])
 ]:settlements.mine.decor
 settlements[floor.key]={name:'제'+floor.floor+'갱도 · '+floor.name,code:'SHAFT  B'+floor.floor,
 color:'#dbad73',at:[0,-56],exits,decor}
}
const fieldProps=props
// Individual geological assemblages. Reserve the transverse trail and landing pads.
for(let i=1;i<wild.regions.length;i++){
 const mid=hub(i),width=spanAt(i)
 const put=(type,d,y,w,h)=>{
  const x=Math.round(mid+d),b=Math.round(w*.54)
  if(crossing(x).dist<w+30||Math.abs(y-109)<b+18||Math.abs(d+230)<115&&i===4)return
  if(fieldProps.some(([,u,v,r])=>Math.hypot(x-u,y-v)<(w+r)*.81))return
  fieldProps.push([type,x,Math.round(y),w,b,h])
 }
 const count=[0,21,32,17,13,24,11][i]
 for(let j=0;j<count;j++){
  const f=hash(j,77+i),g=hash(j,29*i),side=j%2?1:-1
  const d=width*((j+f)/count-.5)*.91
  if(i===1)put('mesa',d,109+side*(74+g*53)+27*Math.sin(.009*d),29+Math.floor(32*f),Math.floor(65+76*g))
  if(i===2)put('basalt',d,109+side*(68+g*159),24+Math.floor(27*f),Math.floor(45+81*f))
  if(i===3)put('quartz',d,109+side*(62+g*181),23+Math.floor(40*g),Math.floor(60+105*f))
  if(i===4)put('glacier',d,side<0?-22+g*56:275+g*62,39+Math.floor(23*f),Math.floor(65+80*g))
  if(i===5){
   const theta=j*2.4,r=188+156*g
   put('ejecta',r*Math.cos(theta),109+r*Math.sin(theta),17+Math.floor(f*29),Math.floor(34+54*g))
  }
  if(i===6)put('inversion',d,109+side*(71+170*g),24+Math.floor(f*27),Math.floor(86+76*g))
 }
 if(i===4)for(const y of [166,208,250]){
  for(const side of [-1,1])fieldProps.push(['glacier',Math.round(mid)-230+side*66,y,39,26,99])
  fieldProps.push(['arch',Math.round(mid)-230,y+1,0,0,105])
 }
}
for(let i=0;i<wild.regions.length;i++)for(const side of [-1,1]){
 const site=basinSite(i,side)
 for(let j=0;j<28;j++){
  const x=Math.round(hub(i)+spanAt(i)*(hash(j+i*77,side)-.5))
  const y=Math.round(side<0?-280-hash(x,j)*(wild.north-330):449+hash(x,j)*(wild.south-500))
  const k=district(x,y),w=21+Math.floor(hash(x,y)*31)
  if(crossing(x).dist<w+32||Math.abs(y-outerTrail(x,side))<64||
    Math.abs(x-site.x)<125||fieldProps.some(([,a,b,r])=>Math.hypot(x-a,y-b)<r+w))continue
  fieldProps.push([['rock','mesa','basalt','quartz','glacier','ejecta','inversion'][k],x,y,w,Math.round(w*.55),Math.round(w*(k===3?3:2))])
 }
}

/** @returns {[string,number,number,number,number,number][]} */
function fixtures(id){
 const room=settlements[id]
 const all=id==='field'?fieldProps.slice():[]
 for(const [kind,x,y] of [...room.decor,...room.exits.map(([to,x,y,k])=>[k,x,y])]){
  const [w,b,h]=sizes[kind]
  all.push([kind,x,y,w,b,h])
 }
 if(id==='base')for(const v of estate.veins){
  if(!estate.buildings.some(b=>b.key==='rig'&&b.x===v.x&&b.y===v.y)){
   const type=depositType(v.ore),[w,d,h]=sizes[type]
   all.push([type,v.x,v.y,w,d,h])
  }
 }
 return all
}
function deckStrip(left,depth){
 if(zone==='cabin')return cabinStrip(left,depth)
 const c=surface(stripWidth,stripHeight)
 c.save();c.translate(-left,-stripTop)
 const accent=settlements[zone].color
 const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 {
  fill(left,-200,64,50,'#243342')
  for(let y=-200;y< -150;y+=8)fill(left,y,64,2,'#394956')
  fill(left,-202,64,3,'#92a2a7');fill(left,-181,64,3,accent)
  if(left%192===0){
   fill(left,-320,21,167,'#1a2734');fill(left+2,-320,4,158,'#65737c')
   fill(left+12,-320,4,159,'#435365');fill(left+6,-220,5,16,accent)
  }
 }
 const data=c.createImageData(64,stripHeight),pixels=new Uint32Array(data.data.buffer)
 const metal=['#323e4b','#414e5b','#515f69','#5b6871','#65727a','#717e84','#899498'].map(packed)
 const paint=packed(accent)
 for(let i=0;i<64;i++){
  const x=left+i
  for(let y=-220;y<825;y++){
   const j=Math.floor(project(x,y)),end=Math.floor(project(x,y+1))
   if(end<=j)continue
   const u=(x+2048)%64,v=(y+2048)%64
   const n=hash(x,y)
   let color
   {
    const panel=hash(x>>6,y>>6)
    let l=2+Math.floor(panel*1.5+n*.64)
    if(!u||!v)l=0
    else if(u===1||v===1)l=5
    else if((u===4||u===60)&&(v===4||v===60))l=1
    if(y< -35&&y> -109&&v%8<2)l=1
    color=metal[l]
    const lane=Math.abs(x-(zone==='port'?232:0))
    if(Math.abs(lane-70)<2||Math.abs(y-206)<2&&u<43)color=paint
    if(zone==='port'&&Math.abs(Math.hypot(x-232,y-22)-121)<3)color=paint
    if(zone==='plaza'&&Math.abs(Math.hypot(x,y-66)-104)<3)color=paint
    if(Math.abs(x)>530||y>370)color=metal[u%9<3?0:1]
   }
   for(let v=j;v<end;v++){
    const idx=(v-stripTop)*64+i
    pixels[idx]=color;depth[idx]=y
   }
  }
 }
 const floor=surface(64,stripHeight)
 floor.putImageData(data,0,0);c.drawImage(floor.canvas,left,stripTop)
 for(const [type,x,y] of settlements[zone].decor){
  if(type==='light'&&Math.abs(left-x)<180)glow(c,x,project(x,y),112,'#9fc4ca35')
 }
 c.restore()
 return c
}
function facility(kind){
 if(['helm','locker','bunk'].includes(kind))return interiorFixture(kind)
 const c=surface(200,224)
 c.translate(100,180)
 const dark='#202c39',shade='#354554',grey='#647481',rimLight='#b9c5c1',cream='#e0d7bb',rust='#ba7551',amber='#ebbb72',blue='#9ed6da'
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function ellipse(x,y,w,h,col){
  for(let j=-h;j<=h;j++){
   const a=Math.round(w*Math.sqrt(1-(j/h)**2))
   box(x-a,y+j,a*2+1,1,col)
  }
 }
 function beam(x,y,u,v,col,w=1){
  const n=Math.max(Math.abs(u-x),Math.abs(v-y))
  for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,w,w,col)
 }
 function panel(x,y,w,h,col){
  box(x,y,w,h,dark);box(x+2,y+2,w-4,h-5,col)
  box(x+2,y+2,w-4,2,rimLight);box(x+2,y+4,2,h-7,grey)
  for(const a of [x+4,x+w-6])for(const b of [y+5,y+h-7])box(a,b,2,2,shade)
 }
 function label(str,y,col){
  c.fillStyle=col;c.textAlign='center';c.font='bold 13px monospace';c.fillText(str,0,y)
 }
 function slats(x,y,count){
  for(let i=0;i<count;i++){box(x+i*5,y,3,9,dark);box(x+i*5,y,1,9,grey)}
 }
 if(kind==='stairs'||kind==='tunnel'){
  const stair=kind==='stairs'
  if(!stair){
   for(let j=0;j<74;j++){
    const w=Math.min(60,30+j)
    box(-w,-82+j,w*2,2,shade)
    box(7-w,-82+j,w*2-14,1,grey)
    if(j>8)box(14-w,-82+j,w*2-28,1,'#172333')
   }
   for(const side of [-1,1]){
    panel(side*50-7,-56,14,62,shade)
    box(side*50-2,-42,4,21,amber)
    beam(side*14,-26,side*31,12,rimLight,2)
   }
   panel(-29,-84,58,19,dark);label('TUNNEL',-70,cream)
  }else{
   for(let j=0;j<10;j++){
    const w=28+j*2
    box(-w,-47+j*7,w*2,8,shade)
    box(-w,-47+j*7,w*2,3,grey)
    box(-w,-44+j*7,w*2,1,rimLight)
    if(j%3===0)for(const side of [-1,1])box(side*w-2,-67+j*7,4,24,dark)
   }
   for(const side of [-1,1]){
    beam(side*28,-67,side*46,-4,dark,4)
    beam(side*28,-67,side*46,-4,amber,2)
   }
  }
 }else if(['iron','copper','silica'].includes(kind)){
  const tones={
   iron:['#563e3a','#865747','#b67d5c','#dfa682'],
   copper:['#304949','#466d68','#669a8c','#99c3ac'],
   silica:['#485467','#697f91','#9faeb7','#d7d9ce']
  }[kind]
  for(let i=0;i<24;i++){
   const x=Math.round(hash(i,4)*78-39),y=Math.round(hash(i,5)*20-9)
   ellipse(x,y,4+i%6,2+i%4,shale[1+i%4])
  }
  for(let i=0;i<13;i++){
   const x=Math.round(i*5-31+hash(i,6)*6),y=Math.round(4*Math.sin(i*1.2))
   const h=6+Math.floor(hash(i,7)*15)
   for(let j=0;j<h;j++){
    const w=Math.min(6,1+Math.floor(j*.8)),u=x+Math.round((h-j)*.22)
    box(u-w,y+j-h,w*2,1,tones[j<3?3:1])
    box(u,y+j-h,w,1,tones[j<4?2:0])
    if(j<h-3)box(u-w+1,y+j-h,2,1,tones[2])
   }
  }
 }else if(kind==='market'||kind==='goods'){
  const warm=kind==='market',tone=warm?rust:'#527c83'
  panel(-61,-65,122,75,shade)
  for(let i=-52;i<48;i+=18){
   box(i,-53,16,31,dark)
   for(let j=0;j<3;j++){
    box(i,-32-j*9,16,1,grey)
    for(let k=0;k<3;k++)box(i+2+k*5,-38-j*9,3,5,[cream,tone,grey,amber][Math.floor(hash(i+k,j)*4)])
   }
  }
  for(let j=0;j<22;j++)box(-50-j,-90+j,100+2*j,1,j%6===0?grey:tone)
  for(let i=-70;i<70;i+=10){
   box(i,-68,10,10,i%20?tone:cream);box(i,-58,10,2,shade)
  }
  panel(-35,-89,70,21,dark);label(warm?'CARGO':'SUPPLY',-74,cream)
  panel(-64,-21,128,35,tone);box(-65,-22,130,5,cream)
  slats(-51,-10,6);slats(23,-10,6)
  panel(-16,-31,32,19,shade);box(-11,-26,20,6,blue)
  for(const x of [-57,52])box(x,-56,4,29,amber)
  // Attendant behind the sales counter.
  ellipse(-26,-36,9,7,dark);ellipse(-26,-35,8,7,warm?'#8f6253':'#bf9072')
  ellipse(-26,-40,9,5,warm?'#3f3940':'#53453e')
  box(-31,-35,2,2,dark);box(-24,-35,2,2,dark)
  ellipse(-26,-24,11,6,shade);box(-32,-28,11,4,tone)
  box(-40,-24,28,3,cream);box(-37,-26,6,3,'#b0886b')
 }else if(kind==='portal'||kind==='clock'){
  const gate=kind==='portal',r=gate?45:25
  ellipse(0,1,r+6,15,dark);ellipse(0,-4,r+4,13,grey);ellipse(0,-5,r,10,shade)
  if(!gate){panel(-12,-105,24,104,grey);slats(-7,-24,3)}
  const y=gate?-53:-103
  for(const [d,col] of [[0,dark],[3,rimLight],[6,grey],[10,dark],[12,blue],[14,shade]]){
   ellipse(0,y,r-Number(d),r-Number(d)+5,col)
  }
  if(gate){
   for(let j=-32;j<=32;j+=3){
    const w=Math.floor(Math.sqrt(1024-j*j)*.87)
    box(-w,y+j,2*w,1,'#71979e')
   }
   for(const s of [-1,1])panel(36*s-8,-36,16,40,shade)
  }else{
   beam(0,y,0,y-12,cream,2);beam(0,y,9,y+5,amber,2)
   for(let a=0;a<12;a++)box(Math.cos(a*.524)*16,y+Math.sin(a*.524)*17,2,2,cream)
  }
 }else if(kind==='adit'){
  // Recessed cut, with ragged shale returns on both sides of the steel lining.
  for(let i=-95;i<=95;i++){
   const u=Math.abs(i),cap=-80+Math.floor(noise(i,7,9)*7)
   const end=8+Math.floor(noise(i,5,8)*9)
   for(let v=cap;v<end;v++){
    if(u>60+(v-cap)*.24+noise(i,v,10)*14)continue
    const band=Math.floor((v+100+noise(i,v,18)*6)%13)
    const l=Math.floor(1+noise(i,v*.28,6)*3+hash(i,v)+(band<2?-1:0))
    box(i,v,1,1,v<cap+2?shale[6]:shale[l])
   }
  }
  for(let j=0;j<76;j++){
   const r=Math.min(56,39+j)
   box(-r,j-72,2*r,1,dark)
   if(j>4)box(-r+6,j-72,2*r-12,1,shade)
   if(j>8)box(-r+11,j-72,2*r-22,1,'#121f29')
  }
  for(const side of [-1,1]){
   const x=side*47
   panel(x-7,-57,14,63,grey)
   beam(x-2,-57,side*34-2,-70,rimLight,4)
   panel(side*19-19,-54,38,58,shade)
   box(side*19-12,-46,24,9,dark)
   for(let j=0;j<5;j++)box(side*19-12,-31+j*6,24,2,grey)
   for(let j=0;j<4;j++)beam(x-4,-19+j*6,x+3,-15+j*6,rust,2)
   for(let k=0;k<2;k++){
    const pipe=side*(64+9*k)
    beam(pipe,-45,pipe,4,dark,6)
    beam(pipe+1,-45,pipe+1,3,k?grey:rust,3)
    beam(pipe,-44,side*51,-44,shade,5)
    for(let j=0;j<3;j++)box(pipe-1,-35+j*15,8,3,grey)
   }
   box(x-3,-51,6,14,amber);box(x-2,-49,3,10,cream)
   glow(c,x,-44,20,'#efb0646b')
  }
  panel(-36,-74,72,18,dark);label('LIFT  B1',-60,amber)
  for(let j=0;j<5;j++){
   box(-38-j*2,3+j*4,76+j*4,4,shade)
   box(-38-j*2,3+j*4,76+j*4,1,grey)
   for(const s of [-1,1])box(s*21,3+j*4,3,4,rimLight)
  }
 }else if(kind==='winch'){
  panel(-22,-12,44,18,shade)
  for(let i=-14;i<15;i++)ellipse(i,-19,5,11,i%4===0?grey:dark)
  for(const x of [-16,16]){
   ellipse(x,-18,8,13,rust);ellipse(x,-18,5,9,shade);ellipse(x,-18,3,4,grey)
  }
  for(let i=0;i<29;i++)box(i-15,Math.floor(hash(i,2)*10)-6,2,1,rust)
  beam(-14,-16,-37,0,dark,2)
 }else if(kind==='lift'||kind==='hatch'){
  const lift=kind==='lift'
  panel(-60,-92,120,103,grey);panel(-42,-84,84,93,dark)
  for(const s of [-1,1]){
   panel(s*18-17,-74,34,76,shade)
   box(s*18-11,-65,22,15,dark);box(s*18-10,-63,20,9,'#52737b')
   for(let j=0;j<5;j++)box(s*18-12,-38+j*6,24,2,grey)
   panel(s*53-9,-96,18,107,shade)
   box(s*53-3,-80,6,37,lift?amber:blue)
   if(lift)for(let j=0;j<8;j++)beam(s*53-6,-41+j*6,s*53+4,-36+j*6,rust,2)
  }
  if(lift)for(let i=-50;i<55;i+=20)beam(i,-95,i+10,-120,grey,4)
  panel(-55,-111,110,23,dark);label(lift?'LIFT  B1':'AIRLOCK',-95,lift?amber:blue)
  for(let j=0;j<4;j++){box(-43-j*3,4+j*5,86+j*6,5,shade);box(-43-j*3,4+j*5,86+j*6,1,rimLight)}
 }else if(kind==='ship'){
  for(const s of [-1,1]){
   beam(15*s,-46,66*s,5,dark,7)
   panel(58*s-13,3,26,9,grey)
   for(let j=0;j<43;j++){
    const w=32+j*1.25
    box(s===1?0:-w,-66+j,w,2,j<4?dark:j%11===0?shade:j>35?rust:grey)
   }
   const x=54*s
   panel(x-14,-85,28,69,shade);ellipse(x,-82,13,8,rimLight)
   for(let j=-12;j<=12;j++)box(x+j,-82,1,51,j< -8?rimLight:j<2?grey:shade)
   box(x-12,-55,25,6,rust);ellipse(x,-28,14,12,dark);ellipse(x,-28,10,8,grey);ellipse(x,-28,7,5,'#507786')
  }
  for(let j=0;j<114;j++){
   const w=Math.round(32*Math.sqrt(1-((j-59)/60)**2))
   box(-w-2,-103+j,2*w+4,2,dark)
   box(-w,-103+j,w*2,1,j>96?grey:rimLight)
   box(0,-103+j,w,1,'#87969e')
   if(j%16===0)box(-w,-103+j,w*2,1,grey)
  }
  ellipse(0,-59,26,22,shade);ellipse(0,-60,23,19,'#315066')
  ellipse(-5,-65,16,9,'#648c99');box(-13,-71,16,2,blue)
  beam(0,-80,0,-40,shade,3)
  panel(-14,-25,28,30,shade);slats(-9,-15,4)
  for(let j=0;j<6;j++)box(-14-j,6+j*4,28+j*2,3,grey)
 }else if(kind==='light'){
  ellipse(0,1,11,5,dark);box(-4,-73,8,75,shade);box(-3,-69,2,67,rimLight)
  panel(-10,-81,20,23,shade);box(-6,-76,12,13,amber);box(-4,-75,6,11,cream)
  glow(c,0,-68,30,'#ffca7977')
 }else if(kind==='array'){
  panel(-8,-51,16,53,grey)
  for(let i=-3;i<3;i++)for(let j=0;j<4;j++){
   box(i*22,-78+j*13,22,13,rimLight);box(i*22+1,-77+j*13,20,11,'#314968')
   for(let k=1;k<5;k++)box(i*22+k*4,-77+j*13,1,11,'#4a6483')
  }
 }else if(kind==='tank'){
  for(let j=0;j<76;j++)ellipse(0,-j,31,13,j%27<5?shade:grey)
  ellipse(0,-76,31,13,rimLight);ellipse(0,-78,19,8,shade);ellipse(0,-80,13,6,grey)
  box(-22,-66,6,63,'#95a2a5');box(-28,-40,56,8,rust);slats(-9,-24,4)
 }else if(kind==='bench'){
  for(const x of [-31,25])box(x,-13,7,24,dark)
  for(let j=0;j<5;j++)box(-39,-27+j*5,78,4,j<3?'#976e57':'#b0886b')
  box(-40,-2,80,4,shade)
 }else if(kind==='cart'){
  for(const x of [-24,24]){ellipse(x,1,9,9,dark);ellipse(x,1,5,5,grey)}
  panel(-36,-33,72,33,rust);ellipse(0,-32,35,8,shade)
  for(let i=0;i<22;i++)ellipse(Math.round(hash(i,8)*50-25),-34-Math.round(hash(i,3)*6),6,4,shale[i%5])
  slats(-13,-19,6)
 }else{
  for(const [x,y] of [[-38,-28],[1,-28],[-17,-58]]){
   panel(x,y,39,34,rust);box(x+7,y+8,25,17,shade);slats(x+10,y+13,4)
  }
 }
 return c.canvas
}



;"use strict"
// A single session-owned hull, independent of the location render cache.
const vessel={id:'LYRA-01',dock:'plaza',cargo:{slots:[]},modules:[],fuel:balance.ship.fuel,payloadLimit:balance.ship.payloadLimit,trips:0}
const docks=['plaza','base']
let flight=null,shipPanel='',choice=1
function cabinStrip(left,depth){
 const c=surface(stripWidth,stripHeight)
 c.save()
 c.translate(-left,-stripTop)
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 const outline='#182430',edgeMetal='#70818c'
 for(let i=0;i<64;i++){
  const x=left+i,a=Math.abs(x)
  if(a>370)continue
  const top=Math.round(Math.max(-142,(a-475)*.47))
  const bottom=Math.round(Math.min(178,(540-a)*.707))
  rect(x,top-74,1,bottom-top+111,outline)
  rect(x,top-71,1,4,edgeMetal)
  rect(x,top-63,1,59,a%60<4?'#465465':'#293947')
  if(a<156){
   rect(x,top-61,1,48,'#101f34')
   if(hash(x,1)>.86)rect(x,top-58+hash(x,3)*35,1,1,'#b9d5dc')
   if(vessel.dock==='base'){
    const h=Math.max(0,Math.round(16-x*x/1200))
    rect(x,top-13-h,1,h,'#61717c')
    rect(x,top-13-h,1,2,'#b8cfd1')
   }
   if(a%78<5)rect(x,top-63,1,55,edgeMetal)
  }
  rect(x,top-6,1,4,'#adb9b5')
  rect(x,bottom+4,1,9,edgeMetal)
  rect(x,bottom+19,1,6,a%46<24?'#526473':'#304152')
  for(let v=top;v<bottom;v++){
   const ix=(x+768)%48,iy=(v+340)%34
   const bay=a>158,walk=a<57||Math.abs(v-20)<35
   let color=bay?(x<0?'#505d63':'#746962'):walk?'#657683':'#52626e'
   if(ix===0||iy===0)color='#394651'
   else if(ix===1||iy===1)color='#788690'
   if(a>=339||v>161)color=ix<6?'#273642':'#404e59'
   if(a===58||a===59)color='#bca67e'
   if(a>150&&a<157&&Math.abs(v-20)>32)color=a===151?'#a5aca6':outline
   if(a>305&&a<311&&iy>8)color='#a1c1c4'
   rect(x,v,1,1,color)
   depth[(v-stripTop)*64+i]=Math.floor(v*Math.SQRT2)
  }
 }
 c.restore()
 return c
}
function interiorFixture(kind){
 const c=surface(200,224)
 c.translate(100,180)
 const dark='#202e3b',metal='#627481',pale='#acb9b6',lit='#96ced0'
 function b(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function shell(x,y,w,h){
  b(x,y,w,h,dark);b(x+2,y+2,w-4,h-6,metal);b(x+2,y+2,w-4,3,pale)
  for(let i=6;i<w-4;i+=12)b(x+i,y+h-8,4,2,dark)
 }
 if(kind==='helm'){
  for(let side=-1;side<=1;side++){
   const x=side*45-21,y=side?-56:-74
   shell(x,y,43,65);b(x+4,y+6,35,30,dark)
   for(let i=0;i<4;i++)b(x+7,y+10+i*6,29,1,'#395764')
   for(let i=0;i<24;i++)b(x+8+i,y+17+Math.round(5*Math.sin(i*.29+side)),1,2,lit)
   for(let i=0;i<6;i++)b(x+6+i*5,y+42,3,4,i%3?dark:'#d5ab70')
  }
  shell(-16,-20,32,36);b(-12,-16,24,25,'#344854');b(-9,-13,18,3,'#987058')
 }else if(kind==='locker'){
  for(let i=-2;i<=1;i++){
   const x=31*i
   shell(x,-82,31,88);b(x+4,-74,23,64,'#3a4856')
   for(let j=0;j<5;j++)b(x+7,-70+j*4,17,2,metal)
   b(x+8,-40,15,7,'#b48c61');b(x+10,-38,6,2,dark);b(x+6,-24,3,8,pale)
  }
 }else{
  shell(-64,-60,128,78);b(-59,-52,118,45,dark)
  b(-55,-22,109,13,'#d4ceba');b(-49,-29,25,9,'#ebe0ca')
  b(-17,-28,70,19,'#8f6254');b(-17,-28,7,19,'#ba937d')
  for(let i=0;i<7;i++)b(i*8,-26,2,15,'#80584f')
  b(-49,-48,54,3,'#eac694');b(38,-46,10,4,lit)
  for(let i=0;i<4;i++)b(-52+i*27,1,22,7,'#354653')
 }
 return c.canvas
}

;const flightStars=Array.from({length:176},(_,i)=>[hash(11,i),hash(i,63),hash(i,8)])

;function drawFlight(run,origin){
 const t=run.time/balance.ship.flightSec*4.2
 const start=t<1.2,finish=t>=3
 const port=start?origin:run.dest
 const u=clamp(start?t/1.2:(4.2-t)/1.2)
 const orbit=clamp((t-1.03)/.55)*clamp((3.17-t)/.55)
 const x=Math.round(W/2),y=Math.round(H*.55+H*.09*(1-u))
 ctx.fillStyle='#0b1223';ctx.fillRect(0,0,W,H)
 const offset=Math.round(H*u*u)
 for(const [a,b,z] of flightStars){
  const sy=((b*H+z*(t*62+clamp((t-1)/2)*H*4))%H)|0
  ctx.fillStyle=z>.72?'#c4d4df':'#718599'
  ctx.fillRect(Math.floor(a*W),sy,1,1+Math.round(orbit*z*21))
 }
 const course=clamp((t-1.05)/2.07)
 ctx.drawImage(moon,Math.round(W*(run.dest==='base'?1.05-.65*course:.4+.65*course))-250,Math.round(-160+60*course))
 if(start||finish){
  const groundY=Math.round(H*.64)+offset
  if(port==='base'){
   ctx.drawImage(mountains[1],x-1050,groundY-130)
   ctx.drawImage(mountains[2],x-1030,groundY-82)
  }
  ctx.fillStyle=port==='base'?'#686966':'#384756';ctx.fillRect(0,groundY-15,W,H)
  for(let i=-10;i<=10;i++){
   ctx.fillStyle='#53626b';ctx.fillRect(x-165+Math.abs(i)*6,groundY+2*i,330-12*Math.abs(i),2)
   ctx.fillStyle='#d6ac72';ctx.fillRect(x-159+Math.abs(i)*6,groundY+2*i,3,2)
   ctx.fillRect(x+156-Math.abs(i)*6,groundY+2*i,3,2)
  }
  for(const side of [-1,1]){
   ctx.fillStyle='#283542';ctx.fillRect(x+side*178,groundY-71,10,84)
   ctx.fillStyle='#dfb57e';ctx.fillRect(x+side*178,groundY-69,10,12)
  }
 }
 const yaw=Math.round(Math.sin(t*3)*5*orbit)
 for(const side of [-1,1]){
  const fuel=Math.round((12+38*orbit+6*Math.sin(t*41))*clamp(u*5))
  for(let i=0;i<fuel;i++){
   const w=Math.ceil(8*(1-i/fuel))
   ctx.fillStyle=i<fuel*.5?'#bce4ee':'#5b93b5'
   ctx.fillRect(x+yaw+54*side-w,y-21+i,2*w,1)
  }
 }
 if(!sharedProps.has('ship'))sharedProps.set('ship',facility('ship'))
 ctx.drawImage(sharedProps.get('ship'),x-100+yaw,y-180)
 caption(start?'이륙':finish?'착륙 · '+settlements[port].name:'항행 중   ›   '+settlements[run.dest].name,x,H-68)
 if(run.skip)caption('SPACE   항행 연출 건너뛰기',x,H-31,'#a6bdc8',12)
 ctx.fillStyle='#0c131d'
 ctx.globalAlpha=Math.max(0,1-t*5,1-(4.2-t)*5)
 ctx.fillRect(0,0,W,H);ctx.globalAlpha=1
}


;function caption(str,x,y,color=white,size=14){
 ctx.font='bold '+size+'px Malgun Gothic, Apple SD Gothic Neo, Noto Sans KR, sans-serif'
 ctx.textAlign='center'
 const w=Math.ceil(ctx.measureText(str).width/2)+10
 ctx.fillStyle='#172330ec';ctx.fillRect(Math.round(x)-w,Math.round(y)-17,w*2,25)
 ctx.fillStyle=color;ctx.fillText(str,Math.round(x),Math.round(y))
}

;function baseScene(){
 const structures=estate.buildings.map(b=>{
  const {w,d}=footprint(b),img=buildingImage(b)
  const base=Math.round(project(b.x,b.y)),ground=['floor','pad','belt','bend','reverse'].includes(b.key)
  return {x:b.x,y:b.y+(ground?-500:d/2),base,w:w/2,h:d,type:b.key,img,spans:ground?[]:silhouette(img),depth:ground?-900+(b.key==='floor'?0:1):b.y+d/2+height(b.x,b.y),ground}
 })
 return structures
}
const facilityAtlas=new Map()
function buildingImage(b){
 const token=b.key+'-'+b.dir
 if(facilityAtlas.has(token))return facilityAtlas.get(token)
 const c=surface(200,224),{w,d}=footprint(b),k=b.key,h=Math.round(d*.707),l=-w/2,t=-Math.floor(h/2)
 c.translate(100,180)
 const line='#24313b',shadowColor='#394955',dark='#53646c',mid='#819093',light='#bcc2b9',cream='#ded6bd',warm='#c58e57',cool='#89c9c3'
 function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
 function plate(x,y,a,b,color=mid){
  box(x,y,a,b,line);box(x+1,y+1,a-2,b-2,color)
  box(x+1,y+1,a-2,1,light);box(x+a-3,y+2,2,b-3,'#1b2b3947')
  box(x+1,y+b-3,a-2,2,'#17243552')
 }
 function vent(x,y,a,b){
  box(x,y,a,b,line)
  for(let i=1;i<b;i+=3)box(x+1,y+i,a-2,1,dark)
 }
 function block(x,y,a,b,z,color=mid){
  plate(x,y-z+b-2,a,z+2,dark)
  for(let i=3;i<a-2;i+=10){
   box(x+i,y+b-z,2,z-1,shadowColor);box(x+i+2,y+b-z,1,z-2,mid)
  }
  plate(x,y-z,a,b,color)
  box(x+2,y-z+b,a-4,2,'#19293699')
 }
 function tank(x,y,r,z,color){
  for(let i=-r;i<=r;i++){
   const j=Math.floor(Math.sqrt(r*r-i*i)*.55)
   box(x+i,y-z+j,1,z,i< -r*.5?mid:i<0?color:i<r*.6?dark:shadowColor)
   box(x+i,y-z-j,1,j*2+1,light)
   for(const n of [.24,.8])box(x+i,y-z+j+z*n,1,2,line)
   box(x+i,y+j,1,1,line)
  }
  plate(x-4,y-z-3,9,6,dark)
 }
 function arrow(x,y,dir,color){
  for(let i=0;i<5;i++)for(const sign of [-1,1]){
   const a=sign*i,v=3-i
   box(x+[a,v,a,-v][dir]-1,y+[v,a,-v,a][dir]-1,2,2,color)
  }
 }
 let z=0
 if(k!=='door')plate(l,t,w,h,dark)
 if(k==='pad'||k==='floor'){
  for(let y=t+2;y<t+h-3;y+=10)for(let x=l+2;x<l+w-3;x+=16){
   box(x,y,Math.min(15,l+w-x-1),Math.min(9,t+h-y-1),k==='pad'?shadowColor:'#657378')
   box(x+1,y+1,2,1,mid)
  }
  if(k==='pad'){
   for(const s of [-1,1]){
    box(s*19-3,-14,6,29,cream)
    for(let j=-30;j<=30;j+=10)box(s*60,j,5,5,warm)
    for(const v of [-1,1])box(s*48-8,v*31,16,2,light)
   }
   box(-18,-2,36,5,cream)
  }
 }else if(['home','lab','store'].includes(k)){
  z=k==='store'?35:42
  block(l,t,w,h,z,k==='lab'?'#859fa0':k==='home'?light:'#938777')
  const front=t+h
  for(const x of [l+3,-l-9])plate(x,front-z,6,z,mid)
  if(k==='store'){
   vent(-14,front-25,28,24)
   for(let i=0;i<4;i++)box(-12+i*7,front-27,4,3,warm)
   for(let x=l+7;x<-l-5;x+=7)box(x,t-z+3,2,h-7,dark)
  }else{
   box(l+11,front-32,w-22,10,line)
   for(let x=l+13;x<-l-16;x+=8)box(x,front-30,6,5,cool)
   plate(-7,front-20,14,20,shadowColor);box(-4,front-18,8,2,warm)
   if(k==='lab'){tank(4,-z,14,9,cool);box(13,-z-28,2,22,line);box(12,-z-29,4,3,warm)}
   else {plate(-18,-z-10,36,19,dark);vent(-14,-z-7,28,13)}
  }
 }else if(k==='wall'||k==='door'||k==='fence'){
  z=k==='fence'?17:29
  if(k==='wall')block(l,t,w,h,z)
  if(k==='fence'){
   for(const level of [5,12])box(l,t-level,w,h,dark)
  }
  for(const s of [-1,1]){
   const x=s*(w/2-3)-2,y=s*(h/2-3)
   plate(x,y-z,5,z,mid);box(x,y-z,5,3,k==='door'?cool:warm)
  }
  if(k==='door')plate(l,t-z,w,h,dark)
 }else if(k==='lamp'){
  z=38;plate(-3,-37,6,38,dark);plate(-6,-43,12,9,mid);box(-5,-41,10,4,'#ffe3a6')
  glow(c,0,-39,18,'#ffe4aa50')
 }else if(k==='drum'){z=21;tank(0,1,10,z,warm)}
 else if(k==='bench'){
  z=14;block(l,t,w,h,z,'#92816a');vent(l+4,t-z+4,11,8)
  plate(-2,-z-9,12,10,line);box(0,-z-7,7,5,cool);box(l+3,3,9,3,warm)
 }else if(conveyor(k)){
  z=2
  for(let i=t+2;i<t+h-2;i+=4)box(l+2,i,w-4,2,line)
  if(beltTile(k))beltSkin(c,b)
  if(k==='split'||k==='merge'){
   plate(l+2,t+1,w-4,h-2,shadowColor)
   for(const s of [-1,1])arrow(10*s,0,k==='split'?(s===1?1:3):(s===1?3:1),cool)
  }
 }else{
  z=18;block(l,t,w,h,z,mid)
  if(k==='solar'){
   for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
    plate(i*11-5,j*12-24,11,12,'#405974')
    box(i*11-3,j*12-21,7,1,'#87aabe')
   }
  }
  if(k==='pole'){plate(-3,-54,6,53,dark);plate(-10,-52,20,6,warm);box(-1,-57,3,4,cool)}
  if(k==='assembly'){
   block(-24,-16,48,27,26,light)
   for(const s of [-1,1]){plate(s*14-4,-48,8,32,warm);plate(s*7-8,-49,16,6,dark)}
   vent(-13,-12,26,10)
  }
  if(k==='bore'){tank(0,-14,17,26,dark);tank(0,-40,10,12,warm);vent(-9,-18,18,12)}
  if(k==='rig'){
   for(const x of [-15,10]){plate(x,-58,6,54,warm);box(x,-45,6,6,line)}
   for(let j=0;j<7;j++)plate(-7+j*.5,-46+j*5,15-j,6,j%2?dark:light)
   plate(-19,-62,38,12,warm);vent(-13,-60,26,8)
  }
  if(k==='kiln'){
   tank(-4,-17,14,24,'#ab7653');tank(13,-19,5,34,dark)
   plate(-11,-6,22,12,line);box(-8,-4,16,5,'#ca8654')
  }
  if(k==='mill'){
   block(l+4,t+3,w-8,18,33,dark)
   for(let i=-1;i<=1;i++)tank(i*11,-18,5,9,light)
   vent(l+6,t+h-14,w-12,9)
  }
  if(k==='gen'){
   for(let j=-1;j<=1;j++)tank(j*12,-18,6,20,warm)
   vent(-13,-6,26,11);box(11,-21,4,9,cool)
  }
  if(k==='cell'){
   for(let j=-1;j<=1;j++)plate(j*8-3,-33,7,20,'#668c8a')
   for(let i=0;i<3;i++)box(-10+i*7,-3,5,3,cool)
  }
 }
 // External couplers follow the same faces used by the future logistics graph.
 if(!beltTile(k))for(const port of portsOf({...b,x:0,y:0})){
  const px=Math.round(port.x*.83),py=Math.round(port.y*.56)-z
  if(port.face%2)plate(px-3,py-6,7,13,port.input?dark:warm)
  else plate(px-6,py-3,13,7,port.input?dark:warm)
  box(px-2,py-1,5,3,port.input?cool:cream)
 }
 const edgeX=[0,w/2-4,0,-w/2+4][b.dir],edgeY=[h/2-3,0,-h/2+3,0][b.dir]
 if(!['lamp','drum','wall','door','fence'].includes(k)){
  if(!beltTile(k))box(edgeX-4,edgeY-z-3,9,7,line)
  if(beltTile(k))arrow(0,-1,b.dir,warm)
  else arrow(edgeX,edgeY-z,b.dir,warm)
 }else box(edgeX-1,edgeY-z,3,2,cream)
 facilityAtlas.set(token,c.canvas);return c.canvas
}

;function caveRoof(){
 if(sharedProps.has('arch'))return sharedProps.get('arch')
 const c=surface(200,224)
 c.drawImage(formationSprite('glacier',270,76,108),0,0)
 c.globalCompositeOperation='destination-out'
 for(let i=-70;i<=70;i++){
  const y=135+Math.floor(i*i/124+chipLine(i))
  c.fillRect(100+i,y,1,224-y)
 }
 c.globalCompositeOperation='source-atop';c.fillStyle='#121c2a8a';c.fillRect(0,122,200,58)
 return c.canvas
}
const faunaAtlas=new Map()
const shells=['a28361','90a18e','ae6850','b69568','697d86','b5cdd0','799cb2','9c94ba','796b83','b39d66','648ea2','766b62','935972','8275a8']
// Layer scanline ellipsoids, jointed appendages, plates and luminous organs.
function specimen(id,phase,attack,habitat=0){
 const key=habitat*1000+id*16+phase+(attack?8:0)
 if(faunaAtlas.has(key))return faunaAtlas.get(key)
 const c=surface(96,80),base='#'+shells[id],dark='#26303b',light='#ecdbab'
 const t=phase*Math.PI/4,s=Math.sin(t),lift=Math.round(s*2)
 function line(x,y,u,v,color,w=2){
  const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-y)))
  c.fillStyle=color
  for(let i=0;i<=n;i++)c.fillRect(Math.round(x+(u-x)*i/n),Math.round(y+(v-y)*i/n),w,w)
 }
 function shell(x,y,w,h,tint=base){
  x=Math.round(x);y=Math.round(y)
  for(let j=-h;j<=h;j++){
   const r=Math.round(w*Math.sqrt(1-(j/h)**2))
   c.fillStyle=dark;c.fillRect(x-r-1,y+j,2*r+3,1)
   c.fillStyle=tint;c.fillRect(x-r,y+j,2*r+1,1)
   c.fillStyle=j>h*.34?'#16243388':j< -h*.4?'#fff0ce42':'#23304a36'
   c.fillRect(x-r+(j>0?0:Math.floor(r*.6)),y+j,Math.max(1,Math.floor(r*1.35)),1)
  }
 }
 const lunge=attack?6:0
 if(attack)c.translate(3+lift,1)
 if([7,9,12,13].includes(id)){
  const y=34+lift
  for(let i=-3;i<=3;i++){
   const x=46+i*4,u=x+Math.sin(t+i)*7
   line(x,y,u,50,base,3);line(u,50,x+Math.cos(t+i)*9,63-lunge,dark)
   line(u,50,x+Math.cos(t+i)*9,60-lunge,base,1)
   if(id===9||id===12)shell(u,49,3,4)
  }
  shell(47,y,id===12?9:17,id===7?10:17)
  if(id===9)for(let j=0;j<7;j++)shell(47+15*Math.cos(j),y+14*Math.sin(j),5,5,'#b28b64')
  if(id===13)shell(47,y,12,13,dark)
  shell(50,y,6,6,attack?'#ff8553':'#9dceca')
 }else if(id===10){
  for(const side of [-1,1])for(let j=0;j<22;j++)line(56,39+j/2,26,39+side*j+lift,j%5?base:dark)
  line(40,40,6,42+lift*3,light);shell(52,40,16,6)
 }else if(id===1||id===4){
  for(let j=0;j<8;j++)shell(23+j*6,57-Math.sin(t+j)*3-j,6,5+j,id===4&&j%2?dark:base)
  for(const side of [-1,1])line(65,49,75+lunge,48+side*8,light)
 }else{
  const heavy=[6,11].includes(id),runner=[2,3,8].includes(id),y=(heavy?41:runner?46:53)+lift
  if(runner){
   line(36,y,14,y+7+lift,base,4);line(14,y+7+lift,6,y+lift*3,base)
  }
  for(let j=0;j<6;j++){
   const x=32+j*6,d=j%2?1:-1,u=x+d*(runner?4:8)
   line(x,y,u,y+7,dark,heavy?7:4)
   line(u,y+7,u+4*d*s,64-Math.max(0,d*Math.cos(t)*6),base,heavy?6:2)
  }
  if(id===5)for(const side of [-1,1])line(61,y,72,y+side*12,light)
  if(id===11)for(const u of [30,42,54])shell(u,y-16,6,12,'#524946')
  shell(46,y,heavy?22:17,heavy?16:8)
  for(let j=0;j<4;j++)shell(33+j*8,y-5-Math.sin(j)*3,5,heavy?11:id===8?9:5)
  const x=63+lunge
  shell(x,y-2,runner?10:7,7)
  if(id===3||heavy)line(x,y-6,x-8,y-18,light,3)
  line(x+4,y-4,x+6,y-4,attack?'#ff7456':light)
  if(attack)line(x,y+3,x+10,y+7,light)
 }
 // Habitat-specific anatomy follows each pose.
 const back=([7,9,12,13].includes(id)?23:id===10?34:[6,11].includes(id)?24:39)+lift
 if(habitat===1){
  for(let j=0;j<4;j++)line(36+6*j,back+4,30+6*j,back-7+j,'#bd8866',3)
  line(65,50,78,55,'#d1ad81',2)
 }else if(habitat===2){
  for(let j=0;j<4;j++)shell(32+j*7,back,5,5+j%2*3,'#515462')
 }else if(habitat===3){
  for(let j=-2;j<=2;j++){
   line(46+j*4,back+6,46+j*8,back-10+Math.abs(j)*4,'#827ba0',4)
   line(46+j*4,back+6,46+j*8,back-10+Math.abs(j)*4,'#ded6db',1)
  }
 }else if(habitat===4){
  for(let j=0;j<7;j++)line(32+4*j,back+3,30+j*4,back+10+j%3*3,'#b5ced8',3)
  for(const x of [30,53])line(x,60,x+7,64,'#cce4e4')
 }else if(habitat===5){
  for(const side of [-1,1]){
   line(45,back+6,45+side*17,back-8+lift,'#895e58')
   shell(45+side*17,back-8+lift,4,4,'#da985f')
  }
 }else if(habitat===6){
  for(let j=0;j<6;j++)shell(46+26*Math.cos(t+j),back+6+9*Math.sin(t+j),3,2,'#b5a7c9')
 }
 faunaAtlas.set(key,c.canvas);return c.canvas
}

;function visitorFrame(step){
 const c=surface(36,52)
 const offset=[0,3,5,3,0,-3,-5,-3][step],bob=Math.abs(offset)>3?1:0
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 for(const side of [-1,1]){
  const x=15+side*offset
  box(x,32,6,13,'#394553');box(x,44,8,4,'#26313c')
 }
 c.translate(0,bob)
 box(11,17,13,18,'#405761');box(12,18,12,13,'#6a8585')
 box(13,9,12,10,'#be9273');box(23,13,4,3,'#bd8c6d')
 box(12,6,11,5,'#514543');box(10,9,6,8,'#514543')
 box(21,12,3,2,ink);box(10,18,15,3,'#c6936a')
 box(9,21,7,12,'#546c75');box(12-offset,27,6,6,'#354352')
 box(11-offset,31,9,7,'#aa8266');box(12-offset,31,7,1,'#e4c696')
 return c.canvas
}
const visitors=Array.from({length:8},(_,i)=>visitorFrame(i))

;function face(n,frame,talk){
 const k=n.id*16+frame+8*Number(talk)
 if(faces.has(k))return faces.get(k)
 const c=surface(36,52)
 c.drawImage(visitors[frame],0,0)
 function box(x,y,w,h,v){c.fillStyle=v;c.fillRect(x,y,w,h)}
 const skin=['#cda58a','#986e59','#ddbda3','#b88866'][n.id%4],hair=['#38333a','#8b6552','#cdc1a8','#494b54','#5a3836'][n.id%5]
 box(12,9,13,10,skin);box(12,5,13,6,hair);box(10,8,5,7+n.id%5,hair)
 box(20,12,3,2,ink);box(22,16,3,talk?2:1,talk?ink:'#895c53')
 box(10,19,16,4,n.color);box(19,23,5,9,n.color);box(20,24,3,1,white)
 if(n.id%3===0){box(10,5,16,4,n.color);box(12,8,17,2,ink)}
 if(n.id%3===1){box(17,11,10,4,'#344557');box(20,11,6,1,ice)}
 if(n.id%3===2){box(10,11,5,7,n.color);box(11,12,2,3,ice)}
 if(n.id===11){box(11,6,16,13,'#475567');box(14,10,12,3,ice)}
 faces.set(k,c.canvas);return c.canvas
}

;"use strict";
const screenCanvas=document.querySelector('canvas'),ctx=screenCanvas.getContext('2d')
let zoom=1,W=screenCanvas.width,H=screenCanvas.height
function resize(){
 const scale=Math.max(innerWidth/1450,innerHeight/720)*zoom
 W=screenCanvas.width=Math.round(innerWidth/scale)
 H=screenCanvas.height=Math.round(innerHeight/scale)
 ctx.imageSmoothingEnabled=false
}
resize()
addEventListener('resize',resize)
addEventListener('wheel',e=>{if(transit||flight||shipPanel)return;zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.82,1.65);resize()})
const sky=background(),moon=planet(),mountains=[0,1,2].map(ridge)
const fallbackPilot=defaultPilot()
const poses=pilotFrames(fallbackPilot)
const sharedProps=new Map(), silhouettes=new WeakMap()
function silhouette(img){
 if(!silhouettes.has(img)){
  const rgba=img.getContext('2d').getImageData(0,0,img.width,img.height).data
  const spans=[]
  for(let row=0;row<img.height;row++){
   let start=-1
   for(let x=0;x<=img.width;x++){
    const solid=x<img.width&&rgba[4*(row*img.width+x)+3]>=128
    if(solid&&start<0)start=x
    if(!solid&&start>=0){
     spans.push([row-180,start-100,x-100])
     start=-1
    }
   }
  }
  silhouettes.set(img,spans)
 }
 return silhouettes.get(img)
}
zone="plaza"
props=fixtures(zone)
function makeObjects(){const scene=props.map(([type,x,y,w,b,h])=>{
 let cached
 function image(){
 if(cached)return cached
 if(Object.hasOwn(strataColors,type))return cached=formationSprite(type,x,w,h)
 const img=type==="arch"?caveRoof():type==="rock"?outcrop(x,w,h):sharedProps.get(type)??(["mast","relay"].includes(type)?sprite(type,w,h):facility(type))
 if(type!=='rock')sharedProps.set(type,img)
 cached=img
 return img
 }
 return {x,y,w,h,type,get img(){return image()},get spans(){return silhouette(image())},base:Math.round(project(x,y)),depth:y+height(x,y)}
})
return [...scene,...(zone==='base'?baseScene():[])].sort((a,b)=>a.depth-b.depth)}
let objects=makeObjects()


;const masks=new WeakMap()
function shadow(ctx,x,y,w,img){
 if(!masks.has(img)){
  const c=surface(200,224)
  c.drawImage(img,0,0);c.globalCompositeOperation='source-in'
  c.fillStyle='#202e39';c.fillRect(0,0,200,224)
  masks.set(img,c.canvas)
 }
 ctx.save();ctx.translate(x,y)
 ctx.fillStyle='#23303b60';ctx.beginPath();ctx.ellipse(0,0,w,w*.36,0,0,Math.PI*2);ctx.fill()
 ctx.globalAlpha=.34;ctx.transform(1,0,-.58,-.39,0,0)
 ctx.drawImage(masks.get(img),-100,-180)
 ctx.restore()
}
// Bake the projected ground and static silhouettes together on first use.
// At 45 degrees, screen row v=(y-z)/sqrt(2). On the same ray,
 // larger y means larger z and therefore a nearer surface.
let strips=new Map(), depths=new Map()
const solidTag=8192, emptyDepth=-32768
const pageHeight=384
const pageKey=(left,top)=>zone==='field'?left+top*65536:left
function loadStrip(left,stripTop=-320,stripHeight=896){
 const key=pageKey(left,stripTop)
 const depth=new Int16Array(stripWidth*stripHeight).fill(emptyDepth)
 const c=outdoors()||inMine()?terrainStrip(left,depth,stripTop,stripHeight):deckStrip(left,depth)
 // Absolute world-to-strip transform for both cached objects and shadows.
 c.setTransform(1,0,0,1,-left,-stripTop)
 if(zone==='base')paintPits(c,left)
 for(const a of objects){
  if(a.base+100<stripTop||a.base-180>=stripTop+stripHeight||a.x+175<left||a.x-100>=left+stripWidth)continue
  if(!('ground' in a&&a.ground))shadow(c,a.x,a.base,a.w,a.img)
  c.drawImage(a.img,a.x-100,a.base-180)
  // Encode only opaque sprite runs. Transparent gaps and lamp halos stay open.
  for(const [dy,x0,x1] of a.spans){
   const row=a.base+dy-stripTop
   const lo=Math.max(0,a.x+x0-left),hi=Math.min(stripWidth,a.x+x1-left)
   if(lo<hi&&row>=0&&row<stripHeight)
    depth.fill(solidTag+a.y,row*stripWidth+lo,row*stripWidth+hi)
  }
 }
 depths.set(key,depth)
 strips.set(key,c.canvas)
 return c.canvas
}
// Restore only foreground fragments intersecting the pilot and its shadow.
function foreground(px,py,footY,footZ,leftPad=22,topPad=54){
 if(zone==='field'){
  for(let top=Math.floor((py-topPad)/pageHeight)*pageHeight;top<py+30;top+=pageHeight)
   restorePage(px,py,footY,footZ,leftPad,topPad,top,pageHeight)
 }else restorePage(px,py,footY,footZ,leftPad,topPad,stripTop,stripHeight)
}
function restorePage(px,py,footY,footZ,leftPad,topPad,stripTop,stripHeight){
 const bottom=Math.min(py+30,stripTop+stripHeight)
 for(let left=Math.floor((px-leftPad)/stripWidth)*stripWidth;left<px+Math.max(leftPad,50);left+=stripWidth){
  const key=pageKey(left,stripTop),depth=depths.get(key)
  if(!depth)continue
  const lo=Math.max(0,px-leftPad-left),hi=Math.min(stripWidth,px+Math.max(leftPad,50)-left)
  let spans=0
  for(let v=Math.max(stripTop,py-topPad);v<bottom;v++){
   const offset=(v-stripTop)*stripWidth
   let start=-1
   // Terrain must clear the sole, so a flat floor never covers boots or shadows.
   const threshold=Math.max(footY+2,footZ+v*Math.SQRT2+3)
   for(let x=lo;x<=hi;x++){
    const d=depth[offset+x]
    const nearer=x<hi&&(d>=solidTag-3000?d-solidTag>footY:d>threshold)
    if(nearer&&start<0)start=x
    if(!nearer&&start>=0){
     if(!spans++)ctx.beginPath()
     ctx.rect(left+start,v,x-start,1)
     start=-1
    }
   }
  }
  if(spans){
   ctx.save()
   ctx.clip()
   ctx.drawImage(strips.get(key),left,stripTop)
   ctx.restore()
  }
 }
}
let pending=false,viewLeft=0,viewRight=0
function rightLimit(){return zone==='field'?Math.ceil((eastEdge+1024)/stripWidth)*stripWidth:1024}
function warmBorder(){
 pending=false
 if(zone==='field'){
  const pair=borderQueue.shift()
  if(pair){
   const [left,top]=pair
   if(!strips.has(pageKey(left,top)))loadStrip(left,top,pageHeight)
   pending=true;setTimeout(warmBorder,0)
  }
  return
 }
 for(const x of [viewLeft-stripWidth,viewRight+stripWidth]){
  if(x>=-1024&&x<rightLimit()&&!strips.has(x)){
   loadStrip(x)
   pending=true
   setTimeout(warmBorder,0)
   break
  }
 }
}
function bounds(X){
 viewLeft=Math.max(-1024,Math.floor(-X/stripWidth)*stripWidth)
 viewRight=Math.min(rightLimit()-stripWidth,Math.floor((W-1-X)/stripWidth)*stripWidth)
}
let borderQueue=[]
function fieldGround(Y){
 const first=Math.floor(-Y/pageHeight)*pageHeight,last=Math.floor((H-1-Y)/pageHeight)*pageHeight
 const live=new Set()
 borderQueue=[]
 for(let top=first-pageHeight;top<=last+pageHeight;top+=pageHeight){
  const dy=Math.max(0,top+Y-H,-Y-top-pageHeight)
  if(dy>78)continue
  for(let left=viewLeft-stripWidth;left<=viewRight+stripWidth;left+=stripWidth){
   const key=pageKey(left,top)
   live.add(key)
   if(top<first||top>last||left<viewLeft||left>viewRight){
    if(!strips.has(key))borderQueue.push([left,top])
   }else ctx.drawImage(strips.get(key)??loadStrip(left,top,pageHeight),left,top)
  }
 }
 for(const key of strips.keys())if(!live.has(key)){strips.delete(key);depths.delete(key)}
 if(!pending&&borderQueue.length){pending=true;setTimeout(warmBorder,0)}
}
function ground(X,Y){
 bounds(X)
 if(zone==='field'){fieldGround(Y);return}
 const sy=Math.max(0,-Y-stripTop),h=Math.min(stripHeight-sy,H-Y-stripTop-sy)
 for(let left=viewLeft;left<=viewRight;left+=stripWidth){
  const img=strips.get(left)??loadStrip(left)
  ctx.drawImage(img,0,sy,stripWidth,h,left,stripTop+sy,stripWidth,h)
 }
 if(!pending&&((viewLeft>-1024&&!strips.has(viewLeft-stripWidth))||
 (viewRight<rightLimit()-stripWidth&&!strips.has(viewRight+stripWidth)))){
  pending=true
  setTimeout(warmBorder,0)
 }
}

;const oreArt=new Map(),chips=[]
function oreImage(id){
 if(oreArt.has(id))return oreArt.get(id)
 const c=surface(32,32),m=minerals[id]
 const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const stems=2+(id%4)
 for(let k=0;k<stems;k++){
  const x=Math.round(6+19*k/(stems-1))
  const h=10+Math.floor(14*hash(id+42,k))
  for(let j=0;j<h;j++){
   const w=Math.min(3+id%3,1+Math.floor(j*(.4+id%5*.21)))
   const u=Math.round(x+(1-j/h)*(k-(stems-1)/2)*2)
   fill(u-w,27-h+j,2*w+1,1,'#25323b')
   fill(u-w+1,27-h+j,2*w-1,1,m.color)
   fill(u,27-h+j,w,1,'#1b243b61')
   if(j<4)fill(u-w+1,27-h+j,w,1,'#fff4d587')
   if(j>5&&j===h-5)fill(u-w,27-h+j,w,1,'#41445994')
  }
 }
 for(let i=0;i<6;i++){
  const h=2+Math.round(6*hash(i,id))
  fill(3+i*4,29-h,5,h,'#394452');fill(3+i*4,29-h,4,2,m.color)
 }
 oreArt.set(id,c.canvas)
 return c.canvas
}

;const veinArt=new Map()
function veinImage(id){
 if(veinArt.has(id))return veinArt.get(id)
 const c=surface(64,56)
 c.translate(30,40)
 c.fillStyle='#20253385';c.beginPath();c.ellipse(4,3,24,8,0,0,Math.PI*2);c.fill()
 if(id>=0){
  const img=oreImage(id)
  c.drawImage(img,-23,-37,46,42)
  c.drawImage(img,-26,-16,22,20)
  c.drawImage(img,7,-14,19,18)
 }else{
  c.fillStyle='#524e49';c.fillRect(-13,-3,28,5)
  c.fillStyle='#918578';c.fillRect(-8,-5,8,3)
 }
 veinArt.set(id,c.canvas)
 return c.canvas
}

;function springText(v){
 const r=soil.springs[v.id]
 const wait=v.emptyAt==null||!r.renew?'':' · '+(v.left?'재생 중':Math.max(0,Math.ceil((v.emptyAt-offlineTime())/1000+r.waitSec+60/r.perMinute))+'초')
 return minerals[v.ore].name+' '+v.left+'/'+r.max+wait
}

;const holes=new Map()
function pitSprite(layer){
 if(holes.has(layer))return holes.get(layer)
 const c=surface(40,32),w=Math.min(14,soil.cell*.39)
 for(let j=-7;j<=7;j++){
  const r=Math.round(w*Math.sqrt(1-j*j/50)+hash(j,42)*2)
  c.fillStyle=j<0?'#46494b':'#aa9d89';c.fillRect(19-r,15+j,r*2+3,1)
  c.fillStyle=j<0?'#272e37':'#514f4d';c.fillRect(21-r,15+j,r*2-1,1)
  if(Math.abs(j)<5){
   c.fillStyle=j<2?'#202631':'#36383c';c.fillRect(23-r,15+j,Math.max(1,r*2-5),1)
  }
 }
 for(let k=0;k<18;k++){
  const a=hash(k,14)*Math.PI*2,r=w+hash(k,26)*4
  const x=Math.round(20+Math.cos(a)*r),y=Math.round(15+Math.sin(a)*r*.63)
  c.fillStyle='#37393b';c.fillRect(x,y,3,2)
  c.fillStyle=k%2?'#aaa295':'#827f77';c.fillRect(x,y-1,2,2)
  c.fillStyle='#cdc2a9';c.fillRect(x,y-1,1,1)
 }
 c.fillStyle='#121925';c.fillRect(16,14,8,Math.min(5,layer+1))
 holes.set(layer,c.canvas);return c.canvas
}
function paintPits(c,left){
 for(const pit of Object.values(estate.pits)){
  if(pit.x<left-21||pit.x>=left+stripWidth+21)continue
  c.drawImage(pitSprite(pit.layer),pit.x-20,Math.round(project(pit.x,pit.y))-15)
 }
}

;function beltPoint(){
 const x=plan.x-plan.X,v=plan.y-plan.Y
 let y=v*Math.SQRT2
 for(let i=0;i<5;i++)y=v*Math.SQRT2+claimHeight(x,y)
 const a=anchors[0],step=a?beltPitch:designs.get('belt').snap
 const snap=(u,k=0)=>k+step*Math.round((u-k)/step)
 let point={x:snap(x,a?.x),y:snap(y,a?.y),face:null,axis:plan.dir%2},best=beltPitch
 if(!plan.shift)for(const b of estate.buildings){
  if(Math.abs(b.x-x)>110||Math.abs(b.y-y)>110)continue
  for(const q of portsOf(b)){
   if(q.input!==!!a)continue
   const u=q.x+[0,1,0,-1][q.face]*beltPitch/2,w=q.y+[1,0,-1,0][q.face]*beltPitch/2
   const d=Math.min(Math.hypot(x-u,y-w),Math.hypot(x-q.x,y-q.y))
   if(d<best){best=d;point={x:u,y:w,face:(q.face+2)%4,axis:plan.dir%2}}
  }
 }
 return point
}
function draftRoute(){
 const points=[...anchors],h=beltPoint(),prev=points.at(-1)
 if(!prev||prev.x!==h.x||prev.y!==h.y)points.push(h)
 else if(points.length===1&&h.face!=null)points[0]={...prev,endFace:h.face}
 const key=JSON.stringify([points,plan.dir,estate.revision])
 if(routeMemo?.key===key)return routeMemo
 const cells=[points[0]]
 for(const end of points.slice(1))for(const axis of end.axis?['x','y']:['y','x']){
  while(cells.at(-1)[axis]!==end[axis]&&cells.length<=blueprint.limit){
   const a=cells.at(-1)
   cells.push({...a,[axis]:a[axis]+clamp(end[axis]-a[axis],-beltPitch,beltPitch)})
  }
 }
 const face=(a,b)=>b.x>a.x?1:b.x<a.x?3:b.y>a.y?0:2
 const req={op:'route',cells:cells.map(({x,y})=>({x,y})),entry:points[0].face??(cells.length>1?face(cells[1],cells[0]):(plan.dir+2)%4),exit:(points.length>1?points.at(-1).face:points[0].endFace)??(cells.length>1?face(cells.at(-2),cells.at(-1)):plan.dir)}
 const tiles=traceBelts(req),seen=new Map()
 for(const b of tiles){
  const k=b.x+','+b.y
  if(seen.has(k)){seen.get(k).invalid=true;b.invalid=true}
  seen.set(k,b)
  if(!b.invalid)b.invalid=!!siteError(estate,selfPlayer,b)
 }
 return routeMemo={key,tiles,req,cost:beltCost(tiles)}
}

;function socketWarning(b){
 for(const other of estate.buildings){
  if(other.id===b.id||Math.abs(other.x-b.x)>110||Math.abs(other.y-b.y)>110)continue
  for(const a of portsOf(b))for(const z of portsOf(other)){
   if(a.x!==z.x||a.y!==z.y||(a.face+2)%4!==z.face)continue
   if(a.input===z.input)return a.input?'입력끼리 연결됨 · 방향 변경':'출력끼리 연결됨 · 방향 변경'
   if(!conveyor(b.key)&&!conveyor(other.key)&&!(recipesFor(a.input?other:b).length&&(a.input?b:other).key==='store'))return '사이에 벨트가 필요합니다'
  }
 }
 return ''
}

;function drawRoute(r){
 for(const b of r.tiles){
  const y=Math.round(project(b.x,b.y))
  if(b.x+plan.X< -20||b.x+plan.X>W+20||y+plan.Y< -20||y+plan.Y>H+20)continue
  ctx.drawImage(buildingImage({...b,key:b.key??'belt'}),b.x-100,y-180)
  ctx.fillStyle=b.invalid?'#ff3429bb':'#79eac537'
  ctx.fillRect(b.x-beltPitch/2,y-beltPitch*.354,beltPitch,beltPitch*.707)
 }
}

;const parcelArt=new Map(),trackPaths=new Map()
function parcel(id){
 if(parcelArt.has(id))return parcelArt.get(id)
 const c=surface(12,12)
 if(minerals[id])c.drawImage(oreImage(id),0,0,12,12)
 else{
  const i=plant.goods.findIndex(g=>g.id===id)
  const colors=['#958979','#cbb595','#a4b9bf','#d88856','#96a6b4','#c98249','#74aca0','#9f91be']
  const rows=['037e77','51a55a','3eff7c','7cff3e','7efffe','3c6666','db7edb','7e427e'][i%8]
  for(let j=0;j<3;j++){
   const bits=parseInt(rows.slice(j*2,j*2+2),16)
   for(let k=0;k<8;k++)if(bits>>k&1){
    c.fillStyle=ink;c.fillRect(k+1,j*2+2,3,5)
    c.fillStyle=colors[i%8];c.fillRect(k+2,j*2+2,2,2)
   }
  }
  c.fillStyle=white;c.fillRect(4,3,3,1)
 }
 parcelArt.set(id,c.canvas);return c.canvas
}
function trackPath(b){
 const key=b.key+'/'+b.dir+'/'+b.inFace+'/'+b.outFace
 if(trackPaths.has(key))return trackPaths.get(key)
 const ports=portsOf({...b,x:0,y:0})
 const a=ports.find(v=>v.input&&v.face===b.inFace)??ports.find(v=>v.input)
 const z=ports.find(v=>!v.input&&v.face===b.outFace)??ports.find(v=>!v.input)
 const curve=(a.face+2)%4!==z.face
 const path=Array.from({length:65},(_,j)=>{
  const t=j/64,f=curve?1-Math.sin(t*Math.PI/2):1-t,g=curve?1-Math.cos(t*Math.PI/2):t
  return [a.x*f+z.x*g,(a.y*f+z.y*g)*Math.SQRT1_2]
 })
 trackPaths.set(key,path);return path
}
function drawTransport(b,y){
 const path=trackPath(b),item=b.contents[0],mask=linkedFaces(estate,b)
 for(const face of [0,1,2,3])if(mask&(1<<face)){
  const [x,v]=face===b.dir?path[64]:path[0]
  if(beltTile(b)){
   ctx.fillStyle='#39474e'
   ctx.fillRect(Math.round(b.x+x)-(face%2?1:4),Math.round(y+v)-(face%2?3:1),face%2?2:8,face%2?6:2)
  }
 }
 const extra=(b.rate??0)*clamp(offlineTime()-estate.lastFactory,0,plant.tickMs)/(tierOf(b).beltSec*1000)
 const phase=((b.phase??0)+extra)%1
 ctx.fillStyle=b.rate?'#aab8af':'#585958'
 for(let i=0;i<4;i++){
  const [u,v]=path[Math.floor(((phase+i/4)%1)*64)]
  ctx.fillRect(Math.round(b.x+u)-1,Math.round(y+v)-3,3,2)
 }
 if(!item)return
 const [u,v]=path[Math.round(64*clamp((b.progress??0)+extra))]
 const x=Math.round(b.x+u),py=Math.round(y+v)
 ctx.drawImage(parcel(item.id),x-6,py-11)
 if(b.status==='적체'){ctx.fillStyle='#e29b65';ctx.fillRect(x-3,py,6,2)}
}
// Draw the same swept track for the ghost and the baked terrain layer.
function beltSkin(c,b){
 const path=trackPath({key:b.key,dir:b.dir})
 const half=beltPitch/2
 for(const [radius,color] of [[half-1,'#222c36'],[half-2,'#859197'],[half-3,'#46545b'],[half-4,'#303e46']]){
  c.fillStyle=color
  for(let i=0;i<=64;i++){
   const [x,y]=path[i],a=path[Math.max(i-1,0)],d=path[Math.min(64,i+1)]
   const dx=d[0]-a[0],dy=(d[1]-a[1])*Math.SQRT2,len=Math.hypot(dx,dy)||1
   for(let j=-Number(radius);j<=Number(radius);j++){
    const u=Math.round(x+j*dy/len),v=Math.round(y-j*dx/len*Math.SQRT1_2)
    if(Math.abs(u)<=half)c.fillRect(u,v,1,1)
   }
  }
 }
 for(const i of [8,24,40,56]){
  const [x,y]=path[i]
  c.fillStyle='#64717a';c.fillRect(Math.round(x)-1,Math.round(y),3,1)
 }
}
let joinCache=null
function linkedFaces(s,b){
 if(joinCache?.list!==s.buildings){
  const sockets=new Map(),joined=new Map()
  for(const it of s.buildings)for(const p of portsOf(it)){
   const match=sockets.get([p.x,p.y,(p.face+2)%4].join('/'))
   if(match&&match.input!==p.input){
    joined.set(it,(joined.get(it)??0)|(1<<p.face))
    joined.set(match.it,(joined.get(match.it)??0)|(1<<match.face))
   }
   sockets.set([p.x,p.y,p.face].join('/'),{...p,it})
  }
  joinCache={list:s.buildings,joined}
 }
 return joinCache.joined.get(b)??0
}

;const goalLabels={mine:'광산 채굴',kill:'토벌',observe:'생물 발견',lab:'연구소 설치',dig:'지면 굴착',research:'개척지 세라와 분석',solar:'태양광 설치',cell:'배터리 설치',rig:'자동 채굴기 설치',ship:'벨트 운송',forge:'제련',deposit:'입금',sell:'상점 판매',wall:'벽체 설치',door:'출입문 설치',visitport:'우주항 방문'}

;let transit=/** @type {any} */(false),dialogOpen=false,moveActive=false,moveLast={dx:0,dy:0},statState={values:{},budget:0,min:1,max:8}
const initialBalance=structuredClone(balance)
let appliedPaths=[]
const $=s=>document.querySelector(s),authBox=$('#auth'),createBox=$('#create'),panel=$('aside'),chat=$('#chat'),log=$('#log')
const tones=[white,'#9fbdd2','#d59d79','#90bdab'],skins=[poses],keys=new Set(),others=new Map(),faces=new Map()
let selfPlayer,estate,area={},ws,sessionKey,seq=0,offset=0,stop=false,mode,screen='',npc,book={orders:[],history:[]},search='',selected=0,placing='',dir=0,aim,link,weapon=0
let stallList=[],movingId=0,digLayer=0,anchors=[],routeMemo
const plan={x:0,y:0,X:0,Y:0,shift:false,dir:0}
let cx=0,cy=0,X=0,Y=0,refreshAt=0,lastMove=0,lock=false,track=null,fade=0,timeout
const now=()=>Date.now()+offset
function notify(s){if(screen==='build'&&s)buildMessage(s);$('output').textContent=s;clearTimeout(timeout);timeout=setTimeout(()=>$('output').textContent='',5000)}
function append(el,label,action){
 const n=document.createElement(action?'button':'div');n.textContent=label
 if(action)n.onclick=action
 el.append(n);return n
}
async function api(name,data={}){
 const r=await fetch('/api/'+name,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 const v=await r.json()
 if(v.error)throw Error(v.error)
 return v
}
let otpVisible=false
const modes={login:'로그인',register:'회원가입'}
function form(k){
 mode=k;$('#submit').textContent=modes[k]
 const join=k==='register'
 authBox.elements.confirm.hidden=authBox.elements.email.hidden=!join
 authBox.elements.confirm.required=join
 authBox.elements.email.disabled=!join
 authBox.elements.password.required=true
 authBox.elements.password.autocomplete=join?'new-password':'current-password'
 authBox.elements.otp.hidden=join||!otpVisible
 $('#nav').replaceChildren()
 if(!join)append($('#nav'),otpVisible?'인증기 닫기':'인증기 사용',()=>{otpVisible=!otpVisible;form(mode)})
 for(const id in modes)if(k!==id)append($('#nav'),modes[id],()=>form(id))
}
form('login')

authBox.onsubmit=async ev=>{
 ev.preventDefault()
 try{
  const data=Object.fromEntries(new FormData(authBox));data.remember=authBox.elements.remember.checked
  await api(mode,data)
  authBox.elements.password.value=authBox.elements.confirm.value=''
  authBox.elements.otp.value=''
  await start()
 }catch(e){notify(e.message)}
}
createBox.onsubmit=async ev=>{
 ev.preventDefault()
 try{await api('create',{stats:statState.values,nick:createBox.elements.nick.value,look:createBox.elements.look.selectedIndex});await start()}catch(e){notify(e.message)}
}
function renderStats(list){
 const box=$('#stats'),{min,max}=statState
 statState.budget=list.reduce((n,s)=>n+s.initial,0)
 statState.values=Object.fromEntries(list.map(s=>[s.code,s.initial]))
 const used=()=>Object.values(statState.values).reduce((n,v)=>n+v,0)
 const draw=()=>{
  const left=statState.budget-used()
  box.replaceChildren()
  const head=append(box,'');head.className='statHead'
  const text=document.createElement('span');text.textContent='남은 포인트 '+left+' / '+statState.budget;head.append(text)
  const reset=document.createElement('button');reset.type='button';reset.textContent='초기화';reset.onclick=()=>{for(const s of list)statState.values[s.code]=s.initial;draw()};head.append(reset)
  for(const s of list){
   const row=append(box,'');row.className='statRow'
   const name=document.createElement('b');name.textContent=s.name
   const note=document.createElement('small');note.textContent=s.description
   const value=statState.values[s.code]
   const control=document.createElement('span');control.className='statControl'
   const minus=document.createElement('button'),plus=document.createElement('button'),number=document.createElement('output')
   minus.type=plus.type='button';minus.textContent='−';plus.textContent='+';number.textContent=String(value)
   minus.disabled=value<=min;plus.disabled=value>=max||left<=0
   minus.onclick=()=>{statState.values[s.code]--;draw()};plus.onclick=()=>{statState.values[s.code]++;draw()}
   const bar=document.createElement('i');bar.style.setProperty('--fill',((value-min)/(max-min)*100)+'%')
   control.append(minus,number,plus)
   row.append(name,control,note,bar)
  }
  createBox.querySelector('button[type=submit],button:not([type])').disabled=left!==0
 }
 draw()
}
async function start(){
 let me
 try{me=await api('me')}catch(e){if(!e.message.includes('로그인이'))notify('서버에 연결할 수 없습니다');return}
 authBox.hidden=$('#nav').hidden=true
 $('header').hidden=false;$('header a').hidden=!me.admin
 if(!me.nick){
  createBox.hidden=false;statState.min=balance.character.statMin;statState.max=balance.character.statMax
  renderStats(me.stats)
  return
 }
 connect()
}
$('#logout').onclick=async()=>{try{await api('logout');stop=true;ws?.close();location.reload()}catch{notify('로그아웃 실패')}}
function send(op,args={}){
 if(!sessionKey||ws.readyState!==1)return
 ws.send(JSON.stringify({...args,op,key:sessionKey,n:++seq,seq:selfPlayer?.seq}))
}
function connect(){
 const sock=ws=new WebSocket(location.origin.replace('http','ws')+'/ws')
 sock.onclose=e=>{
  sessionKey=null;keys.clear()
  if(stop)return
  if(e.code===4001){notify('세션 만료·점검 또는 다른 기기 접속');$('#logout').textContent='다시 로그인';$('#logout').onclick=()=>location.reload();return}
  notify('연결 복구 중')
  setTimeout(async()=>{try{await api('me');connect()}catch{location.reload()}},3500)
 }
 sock.onmessage=e=>{
  const m=JSON.parse(e.data,(_,x)=>x?.$map?new Map(x.$map):x?.$set?new Set(x.$set):x)
  if(m.changes){
   const base=initialBalance
   for(const path of appliedPaths){
    const keys=path.split('.'),k=keys.pop()
    keys.reduce((v,i)=>v[i],balance)[k]=structuredClone(keys.reduce((v,i)=>v[i],base)[k])
   }
   appliedPaths=[]
   for(const {path,value} of m.changes){
    const keys=path.split('.'),k=keys.pop()
    keys.reduce((v,i)=>v[i],balance)[k]=value;appliedPaths.push(path)
   }
  }
  if(m.key){sessionKey=m.key;others.clear()}
  if(m.now)offset=m.now-Date.now()
  if(m.notice||m.error){notify(m.notice||m.error);if(m.error){transit=false;moveActive=false;keys.clear()}}
  if(m.chat){append(log,m.chat);if(log.childElementCount>4)log.firstChild.remove()}
  if(m.left)others.delete(m.left)
  if(m.area)area=m.area
  if(m.stalls)stallList=m.stalls
  if(m.book){book=m.book;if(screen==='market')menu(screen)}
  if(m.peer&&selfPlayer){
   if(m.peer.nick===selfPlayer.nick){const {dir:facing,walk,...place}=m.peer;Object.assign(selfPlayer,place);if(!(canControl()&&(heading().dx||heading().dy))){selfPlayer.dir=facing;selfPlayer.walk=walk}if(!m.peer.working)selfPlayer.job=null}
   else others.set(m.peer.nick,{...m.peer,px:others.get(m.peer.nick)?.px??m.peer.x,py:others.get(m.peer.nick)?.py??m.peer.y,stamp:Date.now()})
  }
  if(m.self){
   const a=m.self,change=!selfPlayer||a.zone!==zone
   if(!change){a.px=selfPlayer.px??selfPlayer.x;a.py=selfPlayer.py??selfPlayer.y}
   const rebuild=change||a.zone==='base'&&(estate.revision!==a.estate.revision||estate.groundVersion!==a.estate.groundVersion)
   const entering=change&&transit&&transit.out,docked=a.ship.dock!==vessel.dock
   selfPlayer=a;estate=a.estate;vessel.dock=a.ship.dock
   $('#title').hidden=true;$('footer').hidden=false
   if(change){transit=false;moveActive=false;keys.clear();a.px=a.x;a.py=a.y;zone=a.zone;cx=a.x;cy=project(a.x,a.y);others.clear();menu('');fade=performance.now()}
   else if(transit?.sent)transit=false
   if(rebuild){props=fixtures(zone);indexRocks();objects=makeObjects();strips.clear();depths.clear();borderQueue=[]}
   else if(docked){strips.clear();depths.clear()}
   if(entering){
    const g=settlements[zone].exits.find(([,x,y])=>Math.hypot(x-a.x,y-a.y)<balance.ship.gateReach)
    if(g){transit={at:performance.now(),door:g,out:false,from:{x:a.x,y:a.y},to:{x:a.x,y:doorSpot(g).y}};fade=0}
   }
   $('header span').textContent=a.nick+'　Lv.'+rankOf(a.life)+'　'+settlements[zone].name+'　HP '+a.hp+' / '+a.max+'　'+a.life.cr+' CR　'
   if(screen&&screen!=='market')menu(screen)
  }
 }
}
const dist=o=>Math.hypot(o.x-(selfPlayer.px??selfPlayer.x),o.y-(selfPlayer.py??selfPlayer.y))
const closest=list=>list.reduce((v,o)=>!v||dist(o)<dist(v)?o:v,null)
function resident(){return frontier.npcs.find(n=>n.zone===zone&&dist(npcPos(n,now()))<=frontier.reach)}
function gate(){return settlements[zone].exits.find(([,x,y,kind])=>dist({x,y})<balance.ship.gateReach&&(kind!=='adit'||selfPlayer.y>y&&Math.abs((selfPlayer.px??selfPlayer.x)-x)<61))}
function ask(text,{value='',confirmOnly=false}={}){
 return new Promise(done=>{
  if(dialogOpen)return done(null)
  dialogOpen=true;keys.clear()
  const box=document.createElement('form'),msg=document.createElement('div'),input=document.createElement('input'),ok=document.createElement('button'),no=document.createElement('button')
  box.id='dialog';msg.textContent=text;input.value=value;input.hidden=confirmOnly;input.autocomplete='off'
  ok.textContent='확인';ok.type='submit';no.textContent='취소';no.type='button'
  const close=v=>{dialogOpen=false;box.remove();done(v)}
  box.onsubmit=e=>{e.preventDefault();close(confirmOnly?true:input.value)}
  no.onclick=()=>close(null)
  box.onkeydown=e=>{e.stopPropagation();if(e.code==='Escape'){e.preventDefault();close(null)}}
  box.append(msg,input,ok,no);document.body.append(box)
  if(confirmOnly)ok.focus();else{input.focus();input.select()}
 })
}
async function num(msg){const v=await ask(msg,{value:'1'});return v===null?0:Number(v)}
function menu(name){
 const scroll=name===screen?panel.scrollTop:0
 screen=name;panel.hidden=!name;panel.replaceChildren()
 $('header').style.visibility=name==='build'?'hidden':''
 if(!name){placing='';anchors=[];movingId=0;keys.clear();return}
 const a=selfPlayer,h=a.life,add=(s,fn)=>append(panel,s,fn),cmd=(s,op,data={})=>add(s,()=>send(op,data))
 add('× 닫기',()=>menu(''))
 if(name==='npc'){
  const n=npc
  const c=surface(72,104);c.drawImage(face(n,0,true),0,0,72,104);c.canvas.style.cssText='position:static;width:72px;height:104px';panel.append(c.canvas)
  add(n.name+' · '+n.role);add(frontier.quests.find(q=>q.npc===n.id&&h.done[q.id]&&q.after)?.after.split('|')[h.branch-1]||n.line)
  if(n.service==='market')add('거래소 · 노점',()=>{menu('market');send('orders')})
  if(n.service==='bank'){
   add('예금 '+h.bank+' CR')
   for(const deposit of [true,false])add(deposit?'입금':'출금',async()=>{const count=await num('CR');if(count>0)send('bank',{npc:n.id,count,deposit})})
   h.log.forEach(s=>add(s))
  }
  if(n.service==='research')cmd('지층 표본 분석','research',{npc:n.id})
  if(n.service==='game')cmd(h.startGame?'궤도 중앙에서 정지':'궤도 맞추기 '+frontier.gameCost+' CR','arcade',{npc:n.id})
  for(const q of frontier.quests.filter(q=>q.npc===n.id)){
   if(h.done[q.id])add(q.ending)
   if(!available(h,q,now()))continue
   add(q.title+' · '+q.line)
   const yes=h.active[q.id]
   if(yes)add(goals(q))
   const labels=yes&&q.choices?q.choices.split('|'):[yes?'완료 보고':'수락']
   labels.forEach((s,i)=>cmd(s,'quest',{npc:n.id,index:q.id,choice:i+1}))
  }
  frontier.goods.forEach((g,index)=>{
   if(g.shop!==n.id)return
   add(g.name+'　재고 '+h.stocks[index]+(g.effect?'　'+g.tier+'등급 / '+(g.item.startsWith('tool')?equipment[a.tool].rating:h[g.item])+' → '+g.effect:''))
   for(const sell of [false,true]){
    const price=sell?g.sell:g.buy
    if(price)add((sell?'판매 ':'구매 ')+price,async()=>{const count=g.effect?1:await num('수량');if(count>0&&await ask(g.name+' × '+count+'　'+count*price+' CR',{confirmOnly:true}))send('trade',{index,sell,npc:n.id,count})})
   }
  })
 }else if(name==='market'){
  add('보급함 거래 · 수수료 '+frontier.fee+'% · 세금 '+frontier.tax+'%')
  add('검색 '+search,async()=>{search=(await ask('품목명',{value:search}))||'';menu(name)})
  for(const o of book.orders.filter(o=>productName(o.item)?.includes(search)).sort((x,y)=>x.price-y.price)){
   const mine=o.owner===a.owner
   cmd((mine?'취소 ':o.op==='buy'?'납품 ':'구매 ')+productName(o.item)+' ×'+o.count+' 단가 '+o.price,mine?'cancel':'fill',{id:o.id})
  }
  for(const item of products.filter(o=>o.name.includes(search))){
   add(item.name+'　최근 '+book.history.filter(o=>o.item===item.id).slice(0,3).map(o=>o.price).join(' / '))
   for(const [op,label] of Object.entries({buy:'구매',sell:'판매',stall:'노점',direct:'직거래'}))add(label,async()=>{
    const count=await num('수량'),price=await num('단가 CR')
    if(count>0&&price>0)send(op,{item:item.id,count,price,peer:op==='direct'?await ask('상대 닉네임'):null})
   })
  }
 }else if(name==='journal'){
  frontier.jobs.forEach((j,index)=>cmd(j.name+' '+h.scores[index]+'/'+j.target,'title',{index}))
  add('설계도 '+h.plans.join(' · '))
  for(const q of frontier.quests)if(available(h,q,now())||h.done[q.id]){
   const n=frontier.npcs[q.npc]
   add((h.active[q.id]?'◆ ':h.done[q.id]?'✓ ':'! ')+q.title+' · '+settlements[n.zone].name+' '+n.name,()=>{track=track===q.id?null:q.id})
   if(h.active[q.id])add(goals(q))
  }
  add('광물 '+[...a.found].map(i=>minerals[i].name).join(' · '))
  add('생물 '+[...a.seen].map(([i,k])=>wild.species[i].name+' '+k).join(' · '))
  add('지역 '+[...a.regions].map(i=>wild.regions[i].area).join(' · '))
 }else if(name==='bag'){
  for(const index of a.owned)cmd((a.tool===index?'◆ ':'')+equipment[index].name+' '+a.gear[index].life,'tool',{index})
  cmd('수리','repair',{action:'parts'});cmd('충전','repair',{action:'battery'})
  for(const [label,from,slots] of [['가방','bag',a.bag],['보급함','stock',estate.stock],['화물','cargo',a.cargo]]){
   add(label)
   slots.forEach((o,slot)=>{if(o){
    const text=productName(o.id)+' ×'+o.count
    if(zone==='base'&&from!=='cargo'||zone==='cabin'&&from!=='stock')cmd(text,zone==='base'?'transfer':'cargo',{from,slot,single:false})
    else add(text)
   }})
  }
  for(const [k,n] of a.samples)add(k+' ×'+n)
 }else if(name==='build'){
  buildOpen()
 }else if(name==='plant'){
  const b=estate.buildings.find(o=>o.id===selected)
  if(!b)return menu('')
  add(designs.get(b.key).name+' '+(b.status||'')+' '+Math.floor((b.progress||0)*100)+'%')
  add('전력 '+(b.gridKW||0).toFixed(1)+' / '+(b.needKW||0).toFixed(1)+' kW · 누적 생산 '+(b.made||0))
  const recipe=formula(b)
  if(recipe)add(recipe.materials.map(([i,n])=>productName(i)+' ×'+n).join(' + ')+' → '+productName(recipe.product)+' ×'+recipe.amount)
  if(beltTile(b))cmd('운송 반전','reverseLine',{id:b.id})
  for(const v of b.contents)add(productName(v.id)+' ×'+v.count)
  for(const [action,label] of Object.entries({toggle:'가동 전환',recipe:'다음 공정',craft:'1회 제작',upgrade:'승급'}))if(action==='toggle'||action==='upgrade'&&(conveyor(b.key)||['rig','bore'].includes(b.key))||recipe&&['recipe','craft'].includes(action))cmd(label,'factory',{id:b.id,action})
  add(link?'전선 연결':'전선 시작',()=>{if(link){send('factory',{id:b.id,action:'link',target:link});link=null}else link=b.id;menu('')})
  for(const item of products){
   add(item.name)
   for(const [action,label] of Object.entries({load:'넣기',unload:'회수',filter:'필터'}))cmd(label,'factory',{id:b.id,action,item:item.id})
  }
 }
 panel.scrollTop=scroll
}
function goals(q){
 return objectives(selfPlayer.life,q,estate.stock).map(o=>(o.item!==null?productName(o.item)+' 납품':goalLabels[o.key]||frontier.npcs[+o.key.slice(4)]?.name||o.key)+' '+o.have+'/'+o.need).join(' · ')
}

;const offlineTime=now
function mouse(e){
 let x=e.clientX*W/innerWidth-X,y=(e.clientY*H/innerHeight-Y)*Math.SQRT2
 Object.assign(plan,{x:e.clientX*W/innerWidth,y:e.clientY*H/innerHeight,X,Y,shift:e.shiftKey,dir})
 const top=y
 for(let i=0;i<5;i++)y=top+height(x,y)
 const step=placing==='belt'?beltPitch:designs.get(placing)?.snap||1
 aim={x:Math.round(x/step)*step,y:Math.round(y/step)*step}
 if(placing==='rig'){const v=estate.veins.find(v=>Math.hypot(v.x-x,v.y-y)<34);if(v)aim={x:v.x,y:v.y}}
 else if(zone==='base'&&screen==='build'&&designs.has(placing)&&placing!=='belt'){const c=buildCandidate(x,y,dir,e.shiftKey);aim={x:c.x,y:c.y}}
}
const held=(x,y)=>Number(keys.has(x)||keys.has(y))
const heading=()=>({dx:held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),dy:held('KeyS','ArrowDown')-held('KeyW','ArrowUp')})
const doorSpot=g=>({x:g[1],y:g[2]+(g[3]==='ship'?25:2)})
function settleMove(){
 if(!moveActive)return
 const {dx,dy}=heading()
 if(dx||dy)return
 moveActive=false;send('move',moveLast)
}
function canControl(){return !!selfPlayer&&!transit&&!dialogOpen&&(!screen||screen==='build')&&chat.hidden&&createBox.hidden&&selfPlayer.hp>0&&selfPlayer.ship.arrive<=now()}
screenCanvas.onmousemove=e=>{if(selfPlayer)mouse(e)}
screenCanvas.onclick=e=>{
 if(!selfPlayer||transit||dialogOpen)return
 mouse(e)
 if(zone==='base'){
  if(placing==='belt'&&!movingId){
   const cell=beltPoint()
   if(e.detail===2){send('route',draftRoute().req);anchors=[]}
   else anchors.push(cell)
  }else if(placing==='pick'){
   const b=pickBuilding()
   if(b){movingId=b.id;placing=b.key;dir=b.dir}
  }
  else if(placing==='remove')send('remove',{id:pickBuilding()?.id})
  else if(placing){send(movingId?'relocate':'build',{key:placing,id:movingId||undefined,dir,...aim});if(movingId){movingId=0;placing='pick'}}
  else if(!screen)send('digStart',{...aim,layer:digLayer})
 }else if(inMine()){
  const v=area.veins?.find(v=>Math.hypot(v.x-aim.x,v.y-aim.y)<40)
  if(v)send('mine',{index:v.index})
 }else if(zone==='field')send('attack',{weapon})
}
function interact(){
 if(zone==='plaza'&&stallList.length&&dist({x:44,y:220})<frontier.reach){menu('market');send('orders');return}
 if(gate()){if(transit)return;const g=gate();transit={at:performance.now(),gate:g,door:g,out:true,from:{x:selfPlayer.px??selfPlayer.x,y:selfPlayer.py??selfPlayer.y},to:doorSpot(g)};keys.clear();return}
 if(zone==='cabin'){
  if(dist({x:0,y:-114})<balance.ship.reach){ask(vessel.dock==='plaza'?'개척지로 출항합니까?':'광장으로 귀항합니까?',{confirmOnly:true}).then(ok=>{if(ok)send('fly')});return}
  if(dist({x:balance.ship.lockerX,y:balance.ship.lockerY})<balance.ship.reach)return menu('bag')
 }
 npc=resident()
 if(npc){send('talk',{npc:npc.id});menu('npc')}
 else if(inMine())send('mine',{index:closest(area.veins||[])?.index})
}
addEventListener('blur',()=>{keys.clear();settleMove()})
addEventListener('keyup',e=>{keys.delete(e.code);settleMove()})
addEventListener('keydown',e=>{
 if(!selfPlayer||e.repeat||transit||dialogOpen)return
 const k=e.code
 if(selfPlayer.ship.arrive>now()){
  if(k==='Space'&&selfPlayer.ship.trips>balance.ship.skipAfter){send('skip');e.preventDefault()}
  return
 }
 if(!chat.hidden){
  if(k==='Enter'||k==='Escape'){
   const line=chat.value.trim(),whisper=line.match(/^\/w (\S+) (.*)$/)
   if(k==='Enter'&&line)send('chat',{text:whisper?.[2]||line,to:whisper?.[1]})
   chat.value='';chat.hidden=true;chat.blur()
  }
  return
 }
 if(k==='Escape'){menu('');return}
 if(k==='Enter'){
  e.preventDefault()
  if(placing==='belt'&&anchors.length){send('route',draftRoute().req);anchors=[]}
  else if(!screen){keys.clear();chat.hidden=false;chat.focus()}
  return
 }
 if(k==='KeyJ'||k==='KeyI'){const id=k==='KeyJ'?'journal':'bag';menu(screen===id?'':id);return}
 if(zone==='base'&&k==='KeyB'){menu(screen==='build'?'':'build');return}
 if(placing&&k==='KeyR'){dir=(dir+1)%4;plan.dir=dir;return}
 if(placing&&(e.ctrlKey||e.metaKey)&&k==='KeyZ'){e.preventDefault();anchors.pop();return}
 if(screen==='build'){
  if(/^Digit[1-5]$/.test(k))buildCategory(Number(k.slice(-1))-1)
  else if(k==='KeyV')buildMove()
  else if(k==='KeyX')buildRemove()
  else if(k==='KeyY'){const b=pickBuilding();if(b&&beltTile(b)&&!anchors.length)send('reverseLine',{id:b.id})}
  else if(/^Key[WASD]$|^Arrow/.test(k))keys.add(k)
  return
 }
 if(screen)return
 if(k==='KeyE')interact()
 if(k==='KeyF'&&zone==='base'){
  const b=closest(estate.buildings)
  if(b&&dist(b)<=plant.reach){selected=b.id;menu('plant')}else notify('설비로 접근하세요')
 }
 if(k==='Space'&&zone==='field'){send('attack',{weapon});e.preventDefault()}
 if(k==='KeyQ'){
  if(zone==='base'){const next=digLayer+1;digLayer=soil.layers[next]?.meters<=soil.limits[selfPlayer.tool]?next:0;notify('굴착 깊이 '+soil.layers[digLayer].meters+' m')}
  else{weapon=1-weapon;notify(wild.weapons[weapon].name)}
 }
 keys.add(k)
})
setInterval(()=>{
 const a=selfPlayer
 if(!a||!sessionKey||transit||dialogOpen||screen&&screen!=='build'||!chat.hidden||!createBox.hidden)return
 const {dx,dy}=heading()
 if(dx||dy){send('move',{dx,dy});moveActive=true;moveLast={dx,dy};lastMove=now()}
 const job=a.job||estate.dig
 if(job&&now()>=job.start+job.ms&&now()>refreshAt){send(a.job?'mine':'digFinish');refreshAt=now()+900}
 else if(now()>refreshAt&&zone==='base'&&estate.buildings.length){send('settle');refreshAt=now()+4000}
},100)
setInterval(()=>{if(selfPlayer)send('ping')},9000)
function label(s,x,y,col=white){
 ctx.font='bold 13px Malgun Gothic, Apple SD Gothic Neo, Noto Sans KR, sans-serif';ctx.textAlign='center';ctx.fillStyle='#101c29de'
 const w=ctx.measureText(s).width+12
 ctx.fillRect(x-w/2,y-16,w,21);ctx.fillStyle=col;ctx.fillText(s,x,y)
}
function transitFrame(t){
 const tr=transit,out=tr.out,progress=out?clamp((t-tr.at)/420):1-clamp((t-tr.at)/420),f=1-(1-progress)**1.55
 const dx=tr.to.x-tr.from.x,dy=tr.to.y-tr.from.y
 const sx=Math.abs(dx)>Math.abs(dy)*.4?Math.sign(dx):0,sy=Math.abs(dy)>Math.abs(dx)*.4?Math.sign(dy):0
 return {x:tr.from.x+dx*f,y:tr.from.y+dy*f,dir:out?4+sx+3*sy:7,index:Math.floor((out?f:1-f)*Math.hypot(dx,dy)/4)%8,progress,fade:progress*progress*(3-2*progress)}
}
function actor(a,t){
 let x=Math.round(a.px??a.x),groundY=a.py??a.y,alpha=1,door=null
 if(a===selfPlayer&&transit){door=transitFrame(t);x=Math.round(door.x);groundY=door.y;alpha=1-clamp((door.progress-.61)/.34)}
 const y=Math.round(project(x,groundY))
 if(x+X< -90||x+X>W+90||y+Y<0||y+Y>H+110)return
 const skin=skins[a.look]??=pilotFrames(fallbackPilot,tones[a.look])
 const pose=skin[door?door.dir:a.dir]||skin[7],active=door||now()-a.walk<220
 const img=door?pose.walk[door.index]:active?pose.walk[Math.floor(t/75)%8]:pose.idle[Math.floor(t/850)%2]
 if(door){ctx.save();ctx.globalAlpha=alpha}
 shadow(ctx,x,y,12,img)
 ctx.drawImage(img,x-100,y-180)
 if(door)ctx.restore()
 if(!door&&(a.job||a.working||now()-a.action<250)){
  ctx.fillStyle=gold;ctx.fillRect(x+8,y-20+Math.round(Math.sin(t/60)*5),18,3)
 }
 foreground(x,y,groundY,height(x,groundY))
 if(!door)label((a.life?.title||a.title||'')+' '+a.nick,x,y-57)
}
let previousFrame=0
function draw(t){
 const dt=Math.min(.05,(t-previousFrame)/1000||.016);previousFrame=t
 requestAnimationFrame(draw)
 const a=selfPlayer
 ctx.drawImage(sky,0,0,W,H)
 if(!a){
  ctx.drawImage(moon,Math.floor(W*.7-190+35*Math.sin(t/13000)),Math.floor(H*.4-160+12*Math.cos(t/18000)))
  ctx.fillStyle='#a0bdce'
  for(let i=0;i<120;i++)ctx.fillRect(W-Math.round((hash(i,1)*W+t*.002*(1+i%3))%W),Math.floor(hash(i,2)*H),2,1)
  return
 }
 if(a.ship.arrive>now()){
  const total=balance.ship.flightSec,time=Math.min(total-.001,Math.max(0,(now()-(a.ship.arrive-total*1000))/1000))
  drawFlight({dest:a.ship.dock,time,skip:a.ship.trips>balance.ship.skipAfter},a.ship.dock==='plaza'?'base':'plaza')
  return
 }
 // Local prediction with the shared movement rules. Server positions only correct drift.
 const {dx:mx,dy:my}=canControl()?heading():{dx:0,dy:0},pos={x:a.px??a.x,y:a.py??a.y}
 if(mx||my){
  const pace=zone==='field'?(1+a.stats.OPS*wild.speedOps)*atmosphere(pos.x,pos.y,now()/1000).pace:1
  advance(pos,mx,my,dt,pace);a.dir=4+mx+3*my;a.walk=now()
 }
 const drift=Math.hypot(pos.x-a.x,pos.y-a.y)
 if(drift>160){pos.x=a.x;pos.y=a.y}
 else if(!(mx||my)||drift>36){const k=1-Math.exp(-((mx||my)?3:12)*dt);pos.x+=(a.x-pos.x)*k;pos.y+=(a.y-pos.y)*k}
 a.px=pos.x;a.py=pos.y
 const follow=1-Math.exp(-10*dt)
 cx+=((a.px??a.x)-cx)*follow;cy+=(project(a.px??a.x,a.py??a.y)-cy)*follow
 X=Math.round(W/2-clamp(cx,-Math.max(0,1023-W/2),Math.max(0,rightLimit()-1-W/2)))
 Y=Math.round(zone==='field'?H*.56-cy:Math.max(H-501,H*.7-cy))
 if(outdoors())mountains.forEach((img,i)=>ctx.drawImage(img,Math.round(W/2-1050-Math.sin(cx/850)*300*(.23+i*.2)),Math.round(H*.7-340+i*31-cy*(.3+i*.22))))
 plan.X=X;plan.Y=Y
 ctx.save();ctx.translate(X,Y)
 ground(X,Y)
 if(zone==='base'){
  for(const b of estate.buildings){
   const y=Math.round(project(b.x,b.y))
   if(b.x+X<-100||b.x+X>W+100||y+Y<-40||y+Y>H+150)continue
   if(conveyor(b.key))drawTransport(b,y)
   if(['rig','bore','kiln','mill','assembly','gen'].includes(b.key)){
    ctx.fillStyle=b.rate?'#8ebbac':'#b78361'
    ctx.fillRect(b.x-4,y-22,8,3)
    if(b.rate&&b.status==='생산 중'){
     ctx.fillStyle=b.key==='kiln'?'#ec9c53':'#b9cdd1'
     ctx.fillRect(b.x-3,y-18+Math.floor(Math.sin(t/150)*3),6,4)
    }
   }
  }
  if(screen==='build')buildWorld()
 }
 if(zone==='plaza'&&stallList.length){
  const v=stallList[Math.floor(t/3000)%stallList.length],y=project(44,220)
  ctx.drawImage(sharedProps.get('market')??facility('market'),-56,y-180)
  label(productName(v.item)+' ×'+v.count+' · '+v.price+' CR',44,y-100,gold)
 }
 for(const v of area.veins||[]){
  const y=Math.round(project(v.x,v.y))
  ctx.drawImage(veinImage(v.left?v.id:-1),v.x-30,y-40)
  if(dist(v)<110)label(minerals[v.id].name+' '+v.left,v.x,y-43)
 }
 for(const m of area.mobs||[]){
  if(!m.hp)continue
  const y=project(m.x,m.y)
  ctx.drawImage(specimen(m.id,Math.floor(t/160)%4,false,district(m.x,m.y)),m.x-48,y-66)
  label(wild.species[m.id].name+' '+m.hp,m.x,y-62)
 }
 for(const n of frontier.npcs){
  if(n.zone!==zone||Math.abs(n.x+X-W/2)>W/2+75)continue
  const v=npcPos(n,now()),y=Math.round(project(v.x,v.y))
  ctx.drawImage(face(n,v.frame,screen==='npc'&&npc===n&&t%400<200),v.x-18,y-48)
  const qs=frontier.quests.filter(q=>q.npc===n.id&&available(a.life,q,now()))
  const done=qs.some(q=>a.life.active[q.id]&&objectives(a.life,q,estate.stock).every(o=>o.have>=o.need))
  label((done?'✓ ':qs.some(q=>!a.life.active[q.id])?'! ':'')+n.role,v.x,y-58,done?ice:gold)
 }
 for(const [id,v] of others){
  if(Date.now()-v.stamp>12500||v.zone!==zone){others.delete(id);continue}
  const k=1-Math.exp(-14*dt);v.px+=(v.x-v.px)*k;v.py+=(v.y-v.py)*k
 }
 const door=transit?transitFrame(t):null
 if(door)animateEntrance(door.progress)
 for(const v of [a,...others.values()].sort((x,y)=>x.y-y.y))actor(v,t)
 ctx.restore()
 if(transit){
  if(transit.out&&t-transit.at>=420&&!transit.sent){transit.sent=true;send('gate')}
  if(transit.out&&t-transit.at>12000){transit=false;notify('지역 이동 응답이 지연되고 있습니다. 다시 시도하세요.')}
  else if(!transit.out&&t-transit.at>=440)transit=false
  else{ctx.fillStyle='rgba(12,20,33,'+door.fade+')';ctx.fillRect(0,0,W,H)}
  return
 }
 const n=resident(),g=gate(),job=a.job||estate.dig
 const hint=!a.hp?'구조 대기':job?'채굴 '+Math.min(100,Math.floor((now()-job.start)*100/job.ms))+'%':g?'E  '+g[4]:n?'E  '+n.name:zone==='cabin'?'E 조종실 · 화물칸':zone==='field'?'Space 공격 · Q 무기':zone==='base'?'B 건설 · F 설비 · Q 굴착 깊이 · 클릭 굴착':inMine()?'E 채굴':'WASD 이동'
 if(screen!=='build')label(hint+'　 I 가방　J 의뢰　Enter 대화',W/2,H-38)
 const q=frontier.quests[track??a.life.track]
 if(q&&a.life.active[q.id])label(q.title+'  '+goals(q),W/2,74,gold)
 if(a.life.startGame){
  ctx.fillStyle=ice;ctx.fillRect(W/2-frontier.window*150,H/2,300*frontier.window,5)
  ctx.fillStyle=gold;ctx.fillRect(W/2+150*Math.cos((now()-a.life.startGame)*2*Math.PI/frontier.gameMs),H/2-9,5,22)
 }
 if(screen==='build')buildPanel();else drawOnlinePanels(t)
 if(t-fade<400){ctx.fillStyle='rgba(12,20,33,'+(1-(t-fade)/400)+')';ctx.fillRect(0,0,W,H)}
}
start();requestAnimationFrame(draw)

;// ASTER build panel and ground overlay, restored from the offline builder. Actions are server requests.
const categories=['기지','구조','설비','물류','공장']
let buildGroup=0,buildKey='home',buildNote='',buildUntil=0,gridCache=null
const buildScale=()=>Math.min(1,H/506,W/815)
const menuItems=()=>blueprint.buildings.filter(v=>v.group===buildGroup&&!['bend','reverse'].includes(v.key))
const buildMode=()=>placing==='remove'?'remove':placing==='pick'||movingId?'select':'build'
const haveOf=id=>[...selfPlayer.bag,...estate.stock].reduce((n,it)=>n+(it?.id===id?it.count:0),0)
function buildMessage(s){buildNote=s;buildUntil=performance.now()+2500}
function buildOpen(){
 if(!designs.has(placing)&&placing!=='pick'&&placing!=='remove')placing=buildKey
}
function buildChoose(key){buildKey=key;placing=key;anchors=[];movingId=0}
function buildCategory(i){buildGroup=clamp(i,0,4);buildChoose(menuItems()[0].key)}
function buildMove(){placing='pick';anchors=[];movingId=0}
function buildRemove(){placing='remove';anchors=[];movingId=0}
function buildCandidate(x,y,dir,shift){
 const spec=designs.get(placing),unit=shift?1:spec.snap
 const c={key:placing,x:Math.round(x/unit)*unit,y:Math.round(y/unit)*unit,dir}
 if(!shift&&placing!=='rig'&&spec.ports.length){
  let best=beltPitch
  for(const v of estate.buildings)if((conveyor(v.key)||conveyor(placing)||v.key==='store'||placing==='store')&&v.id!==movingId&&Math.abs(v.x-c.x)<96&&Math.abs(v.y-c.y)<96)
   for(const a of portsOf(c))for(const b of portsOf(v)){
    const d=Math.hypot(a.x-b.x,a.y-b.y)
    if(a.input!==b.input&&(a.face+2)%4===b.face&&d<best){best=d;c.x+=b.x-a.x;c.y+=b.y-a.y}
   }
 }
 return c
}
function pickBuilding(){
 const x=plan.x-plan.X,y=plan.y-plan.Y
 const hits=estate.buildings.filter(b=>Math.abs(b.x-x)<footprint(b).w/2&&Math.abs(y-project(b.x,b.y))<=footprint(b).d*.355+2)
 return hits.find(b=>b.key!=='floor')??hits[0]
}
function gridSheet(step){
 if(gridCache?.step===step)return gridCache.canvas
 const c=surface(2*claim.extent,700)
 c.fillStyle='#b1d6d455'
 for(let x=Math.ceil(-claim.extent/step)*step;x<claim.extent;x+=step)
  for(let y=Math.ceil((rim(x)+10)/step)*step;y<claim.south;y+=step)
   c.fillRect(x+claim.extent,Math.round(project(x,y))+310,1,1)
 gridCache={step,canvas:c.canvas}
 return c.canvas
}
function routeIssue(r){
 if(r.req.cells.some((p,i)=>i&&((p.x-r.req.cells[0].x)%beltPitch||(p.y-r.req.cells[0].y)%beltPitch)))return '포트 간격 불일치 · 설비 위치 조정'
 if(!r.tiles.length||r.tiles.length+estate.buildings.length>blueprint.limit)return '건설 한도 초과'
 if(r.tiles.some(b=>b.invalid))return '경로 충돌 · 간격 또는 방향 확인'
 if(r.cost.some(([id,n])=>haveOf(id)<n))return '재료 부족'
 for(const b of [r.tiles[0],r.tiles.at(-1)]){const hint=socketWarning(b);if(hint)return hint}
 return ''
}
function buildCaption(str,x,y,color=white,size=14){
 ctx.font='bold '+size+'px Malgun Gothic, Apple SD Gothic Neo, Noto Sans KR, sans-serif';ctx.textAlign='center'
 const w=Math.ceil(ctx.measureText(str).width/2)+10
 ctx.fillStyle='#172330ec';ctx.fillRect(Math.round(x)-w,Math.round(y)-17,w*2,25)
 ctx.fillStyle=color;ctx.fillText(str,Math.round(x),Math.round(y))
}
// World layer, drawn inside the camera translate.
function buildWorld(){
 const scale=buildScale(),spec=designs.get(placing),mode=buildMode()
 const step=(spec&&mode!=='remove'?spec.snap:designs.get('floor')?.snap)||4
 ctx.drawImage(gridSheet(step),-claim.extent,-310)
 for(const v of estate.buildings){
  if(v.x+X<-90||v.x+X>W+90)continue
  for(const port of portsOf(v)){ctx.fillStyle=port.input?'#53acff':'#ff973f';ctx.fillRect(Math.round(port.x)-3,Math.round(project(port.x,port.y))-3,6,6)}
 }
 for(const node of estate.veins){
  if(Math.abs(node.x+X-W/2)>W/2+60)continue
  buildCaption(springText(node),node.x,project(node.x,node.y)-46,ice,12)
 }
 const outside=plan.x>242*scale||plan.y>480*scale
 const route=placing==='belt'&&!movingId?draftRoute():null
 if(route){drawRoute(route);return}
 if(mode!=='remove'&&spec&&aim&&outside){
  const b={id:movingId||undefined,key:placing,dir,x:aim.x,y:aim.y},{w,d}=footprint(b),v=Math.round(project(b.x,b.y))
  let error=siteError(estate,selfPlayer,b)
  if(!error&&!movingId&&spec.cost.some(([id,n])=>haveOf(id)<n))error='재료 부족'
  ctx.globalAlpha=.75;ctx.drawImage(buildingImage(b),b.x-100,v-180);ctx.globalAlpha=1
  ctx.fillStyle=error?'#ff7f685e':'#80e7c458';ctx.strokeStyle=error?'#ff9c80':'#aeefd5'
  ctx.fillRect(b.x-w/2,v-d*.354,w,d*.707);ctx.strokeRect(b.x-w/2,v-d*.354,w,d*.707)
  for(const port of portsOf(b)){ctx.fillStyle=port.input?'#53acff':'#ff973f';ctx.fillRect(port.x-3,project(port.x,port.y)-3,6,6)}
  const tip=error||socketWarning(b)
  buildCaption(tip||'설치 가능',b.x,v+Math.ceil(d*.36)+25,tip?'#ffad92':ice,12)
 }else if(mode!=='build'&&outside){
  const target=pickBuilding()
  if(target){
   buildCaption(designs.get(target.key).name+(mode==='remove'?'  반환 '+(target.paid||[]).map(([id,n])=>minerals[id].name+' '+Math.floor(n*blueprint.refund)).join(' '):''),target.x,project(target.x,target.y)-65,gold)
  }
 }
}
// Screen layer: the 231 x 465 ASTER panel and bottom hints.
function buildPanel(){
 const scale=buildScale(),mode=buildMode(),spec=designs.get(buildKey)
 const route=placing==='belt'&&!movingId?draftRoute():null
 ctx.save();ctx.scale(scale,scale)
 const label=(s,x,y,color=white,size=13)=>{ctx.fillStyle=color;ctx.font='bold '+size+'px Malgun Gothic, Apple SD Gothic Neo, Noto Sans KR, sans-serif';ctx.textAlign='left';ctx.fillText(s,x,y)}
 ctx.fillStyle='#112130f5';ctx.fillRect(10,10,231,465)
 label('ASTER  /  건설',22,37,ice,16);label(estate.buildings.length+' 동',177,36)
 categories.forEach((name,i)=>label(i+1+' '+name,14+i*45,72,buildGroup===i?gold:white,11))
 menuItems().forEach((v,i)=>{
  const row=86+i*45
  ctx.fillStyle=v.key===buildKey&&mode!=='remove'?'#455d67':'#233542';ctx.fillRect(16,row,218,43)
  const icon=buildingImage({key:v.key,dir:0}),size=Math.min(156,Math.max(54,v.w,v.d+35))
  ctx.drawImage(icon,100-size/2,Math.min(224-size,165-size/2),size,size,21,row+2,48,40)
  label(v.name,79,row+19);label(v.w+' × '+v.d,79,row+35,ice,11)
 })
 const active=designs.get(placing)||spec
 label(mode==='select'&&movingId?'재배치 · 비용 없음':mode==='remove'?'철거':active.name+'  '+['남','동','북','서'][dir]+'  '+footprint({key:active.key,dir}).w+'×'+footprint({key:active.key,dir}).d,22,369,gold)
 if(mode!=='remove')(route?.cost??active.cost).forEach(([id,n],i)=>{
  const x=20+i*72,have=haveOf(id)
  ctx.drawImage(oreImage(id),x,380,22,22);label(minerals[id].name,x+22,395,white,11)
  label(have+' / '+n,x+5,417,have<n?'#ff9882':ice)
 })
 ;['설치','V 이동','X 철거'].forEach((name,i)=>{
  ctx.fillStyle=(i===0?mode==='build':i===2?mode==='remove':mode==='select')?'#526b71':'#2c4051'
  ctx.fillRect(16+i*74,433,70,34);label(name,28+i*74,454)
 })
 ctx.restore()
 const cx=(W+240*scale)/2
 if(route){
  buildCaption('클릭 연장 · R 꺾임 · Enter/더블클릭 설치 · Ctrl+Z 취소 · Esc 초기화',cx,H-28)
  buildCaption(performance.now()<buildUntil?buildNote:routeIssue(route)||route.tiles.length+'칸 · Y 기존 라인 반전',cx,H-59,gold)
  return
 }
 buildCaption('R 회전   Shift 자유 배치   WASD 이동   B 종료',cx,H-28)
 buildCaption(performance.now()<buildUntil?buildNote:mode==='build'?'클릭 배치  ·  파랑 입력 / 주황 출력':'시설 바닥 클릭  ·  Esc 취소',cx,H-59,gold)
}
function buildPanelClick(e){
 const scale=buildScale(),u=e.clientX*W/innerWidth/scale,v=e.clientY*H/innerHeight/scale
 if(!(u<242&&v<480))return false
 if(v>=52&&v<84)buildCategory(Math.floor((u-12)/45))
 else if(v>=86&&v<356){const next=menuItems()[Math.floor((v-86)/45)];if(next)buildChoose(next.key)}
 else if(v>=432&&v<474){if(u<83)buildChoose(buildKey);else if(u<159)buildMove();else buildRemove()}
 return true
}
screenCanvas.addEventListener('click',e=>{
 if(screen!=='build'||dialogOpen)return
 if(buildPanelClick(e)){e.stopImmediatePropagation();e.preventDefault()}
},true)

;// Reuse server-backed menu actions with the original canvas panel dimensions and palette.
let onlineRows=[],onlineChoice=0,onlinePage=0,onlineHits=[],panelToken=''
function panelRows(){
 return [...panel.children].filter(n=>n.tagName!=='CANVAS'&&n.textContent!=='× 닫기').map(node=>({node,text:node.textContent||node.getAttribute('placeholder')||'',action:node.tagName==='BUTTON'||node.tagName==='INPUT'}))
}
function activateOnlineRow(row){
 if(!row?.action)return
 if(row.node.tagName==='INPUT'){ask(row.text,{value:row.node.value}).then(value=>{if(value!==null){row.node.value=value;row.node.dispatchEvent(new Event('input'))}})}
 else row.node.click()
}
function drawOnlinePanels(t){
 if(!screen||screen==='build')return
 const rows=onlineRows=panelRows(),build=false
 const token=screen+':'+rows.length
 if(token!==panelToken){panelToken=token;onlineChoice=Math.min(onlineChoice,Math.max(0,rows.length-1))}
 const s=build?Math.min(1,W/960,H/510):Math.min(1,W/850,H/490)
 const w=build?246:800,h=build?482:452,x=build?10:(W-w*s)/2,y=build?10:(H-h*s)/2
 const count=build?8:6,start=Math.floor(onlineChoice/count)*count
 onlinePage=start;onlineHits=[]
 ctx.save();ctx.translate(x,y);ctx.scale(s,s)
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const text=(str,x,y,col=white,size=14,width=w-50)=>{ctx.fillStyle=col;ctx.font='bold '+size+'px Malgun Gothic, Apple SD Gothic Neo, Noto Sans KR, sans-serif';ctx.textAlign='left';ctx.fillText(str,x,y,width)}
 rect(-4,-4,w+8,h+8,'#121b26');rect(0,0,w,h,'#718691');rect(2,2,w-4,h-4,'#1b2935');rect(6,6,w-12,92,'#253947');rect(6,6,5,92,npc?.color??ice)
 const titles={npc:npc?.name+' · '+npc?.role,journal:'의뢰 · 도감',bag:'장비 · 가방 · 화물',build:'ASTER / 건설',plant:'설비 관리',market:'거래소 · 개인 노점'}
 let titleX=24
 if(screen==='npc'&&npc){ctx.drawImage(face(npc,0,t%480<160),20,8,58,84);titleX=92}
 text(titles[screen]||'개척 기록',titleX,37,gold,build?16:19)
 text(build?'R 회전 · 클릭 배치':selfPlayer.nick+'   레벨 '+rankOf(selfPlayer.life)+'   '+selfPlayer.life.cr+' 크레딧',titleX,66,ice,12)
 if(!build)text(screen==='npc'?npc?.line||'':'↑ ↓ 선택 · Enter 확인 · 마우스 클릭 · Esc 닫기',titleX,86,white,12)
 rows.slice(start,start+count).forEach((row,i)=>{
  const ry=108+i*(build?40:35),chosen=start+i===onlineChoice
  rect(build?12:19,ry,w-(build?24:38),build?37:32,chosen?'#405767':'#21323f')
  if(chosen)rect(build?12:19,ry,4,build?37:32,gold)
  const item=build?[...designs.values()].find(d=>row.text.startsWith(d.name+' · ')):null
  if(item){ctx.drawImage(buildingImage({key:item.key,dir}),12,ry-7,48,54);text(row.text,60,ry+21,chosen?gold:white,12,w-75)}
  else text(row.text,build?21:32,ry+22,chosen?gold:row.action?white:ice,build?12:14)
  onlineHits.push({x:x+(build?12:19)*s,y:y+ry*s,w:(w-(build?24:38))*s,h:(build?37:32)*s,index:start+i})
 })
 if(!build){text(rows[onlineChoice]?.text||'목록이 비어 있습니다.',26,352,ice,13);text('↑ ↓ 선택   Enter 확인   Esc 닫기',24,429,ice,14)}
 else text(placing?designs.get(placing)?.name||'대상 선택':'건축물을 선택하세요',17,h-18,gold,12)
 text(rows.length?(onlineChoice+1)+'/'+rows.length:'',w-65,h-23,gold,12,60)
 onlineHits.push({x:x+(w-35)*s,y:y+9*s,w:28*s,h:28*s,index:-1});text('×',w-30,31,ice,18,24)
 ctx.restore()
}
addEventListener('keydown',e=>{
 if(!screen||screen==='build'||dialogOpen||!selfPlayer||!['ArrowUp','ArrowDown','PageUp','PageDown','Enter','Escape'].includes(e.code))return
 e.preventDefault();e.stopImmediatePropagation();keys.clear()
 if(e.code==='Escape'){menu('');return}
 if(e.code==='Enter'){activateOnlineRow(onlineRows[onlineChoice]);return}
 onlineChoice=clamp(onlineChoice+(e.code==='ArrowUp'?-1:e.code==='ArrowDown'?1:e.code==='PageUp'?-6:6),0,Math.max(0,onlineRows.length-1))
},true)
screenCanvas.addEventListener('click',e=>{
 if(!screen||screen==='build'||dialogOpen)return
 const x=e.clientX*W/innerWidth,y=e.clientY*H/innerHeight,hit=onlineHits.find(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h)
 if(!hit){if(screen!=='build'){e.stopImmediatePropagation();e.preventDefault()}return}
 e.stopImmediatePropagation();e.preventDefault()
 if(hit.index===-1){menu('');return}
 onlineChoice=hit.index;activateOnlineRow(onlineRows[onlineChoice])
},true)
screenCanvas.addEventListener('wheel',e=>{
 if(!screen||screen==='build')return
 e.preventDefault();e.stopImmediatePropagation();onlineChoice=clamp(onlineChoice+Math.sign(e.deltaY),0,Math.max(0,onlineRows.length-1))
},{capture:true,passive:false})

;function animateEntrance(progress){
 const door=transit.door
 if(!door)return
 const [,x,y,kind]=door
 const base=Math.round(project(x,y))
 const open=clamp(progress*2.4)
 if(kind==='portal'){
  ctx.save()
  ctx.globalAlpha=open*.65
  ctx.fillStyle='#b6dcd9'
  ctx.beginPath();ctx.ellipse(x,base-53,30,35,0,0,Math.PI*2);ctx.fill()
  ctx.restore()
  return
 }
 if(['ship','stairs','tunnel'].includes(kind))return
 const item=objects.find(a=>a.x===x&&a.y===y&&a.type===kind)
 if(!item)return
 const half=kind==='adit'?38:35
 const h=kind==='adit'?54:74
 const slide=Math.round(half*open)
 const remain=half-slide
 const top=base-h
 ctx.fillStyle='#101921'
 ctx.fillRect(x-half,top,half*2,h+2)
 ctx.fillStyle='#27343e'
 ctx.fillRect(x-half+6,top+5,half*2-12,h-6)
 ctx.fillStyle='#151f2a'
 ctx.fillRect(x-half+10,top+9,half*2-20,h-10)
 ctx.fillStyle=kind==='hatch'?'#8baeb8':'#c49663'
 for(const side of [-1,1])ctx.fillRect(x+side*(half-9),top+12,2,h-24)
 for(let i=0;i<3;i++)ctx.fillRect(x-14-i*4,base-8+i*4,28+i*8,1)
 if(remain){
  ctx.drawImage(item.img,100-remain,180-h,remain,h+2,x-half,top,remain,h+2)
  ctx.drawImage(item.img,100,180-h,remain,h+2,x+slide,top,remain,h+2)
 }
}

})()