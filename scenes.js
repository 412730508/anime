// 場景腳本定義
const SceneScripts = {
    // 第一幕：講壇之爭
    act1: [
        {
            time: 0,
            duration: 3000,
            type: 'narration',
            text: '第一幕：講壇之爭',
            background: 'lectureHall'
        },
        {
            time: 3000,
            duration: 2000,
            type: 'narration',
            text: '露義書院講堂，晨霧微開',
            background: 'lectureHall'
        },
        {
            time: 5000,
            duration: 8000,
            type: 'dialog',
            character: '黃挺偉',
            text: '諸君,今日首講,願不談章句,不論名次,只問心之所向。',
            position: { x: 600, y: 450 },
            emotion: 'happy',
            action: 'gesture'
        },
        {
            time: 13000,
            duration: 7000,
            type: 'dialog',
            character: '黃挺偉',
            text: '夫學者,非徒背書應試而已。心若不動,文安得靈?',
            position: { x: 600, y: 450 },
            emotion: 'happy',
            action: 'gesture'
        },
        {
            time: 20000,
            duration: 10000,
            type: 'dialog',
            character: '周葉皮言洋',
            text: '黃講師之言雖高遠,然恐誤學子前程。朝廷取士,以文為階。',
            position: { x: 300, y: 500 },
            emotion: 'angry',
            action: 'stand'
        },
        {
            time: 30000,
            duration: 8000,
            type: 'dialog',
            character: '周葉皮言洋',
            text: '無八股之法,焉得名第?學宮之責,在教人登科,不在談玄。',
            position: { x: 300, y: 500 },
            emotion: 'angry',
            action: 'gesture'
        },
        {
            time: 38000,
            duration: 7000,
            type: 'dialog',
            character: '黃挺偉',
            text: '登科者眾,然真知者寡。',
            position: { x: 600, y: 450 },
            emotion: 'neutral',
            action: 'stand'
        },
        {
            time: 45000,
            duration: 8000,
            type: 'dialog',
            character: '黃挺偉',
            text: '若人人皆為名而學,則學問何以為人立命之本?',
            position: { x: 600, y: 450 },
            emotion: 'neutral',
            action: 'gesture'
        },
        {
            time: 53000,
            duration: 6000,
            type: 'dialog',
            character: '露宜',
            text: '先生之言,似有真意。然司教之語,亦不可忽。',
            position: { x: 450, y: 550 },
            emotion: 'sad',
            action: 'stand'
        },
        {
            time: 59000,
            duration: 5000,
            type: 'dialog',
            character: '鹿竹',
            text: '昔我亦如汝,欲寫心中之波,終被逐。',
            position: { x: 750, y: 550 },
            emotion: 'sad',
            action: 'stand'
        },
        {
            time: 64000,
            duration: 5000,
            type: 'dialog',
            character: '鹿竹',
            text: '然今觀先生,知真學未絕。',
            position: { x: 750, y: 550 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 69000,
            duration: 6000,
            type: 'dialog',
            character: '阿莓',
            text: '先生談性靈,官府講名次。孰真孰妄?吾懶得聽。',
            position: { x: 200, y: 580 },
            emotion: 'neutral',
            action: 'walk'
        },
        {
            time: 75000,
            duration: 6000,
            type: 'dialog',
            character: '金城武',
            text: '婢女懶而聰,士人勤而愚,世理如是耳。',
            position: { x: 100, y: 300 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 81000,
            duration: 4000,
            type: 'narration',
            text: '周葉皮言洋命人張榜',
            background: 'lectureHall'
        },
        {
            time: 85000,
            duration: 4000,
            type: 'narration',
            text: '「諸生作文限八百字,時限三刻。」',
            background: 'lectureHall'
        },
        {
            time: 89000,
            duration: 4000,
            type: 'narration',
            text: '黃挺偉默然,低首而笑。',
            background: 'lectureHall'
        }
    ],
    
    // 第二幕：夜誦與倦心
    act2: [
        {
            time: 0,
            duration: 3000,
            type: 'narration',
            text: '第二幕：夜誦與倦心',
            background: 'studyRoom'
        },
        {
            time: 3000,
            duration: 2000,
            type: 'narration',
            text: '夜色書舍,燈影搖動',
            background: 'studyRoom'
        },
        {
            time: 5000,
            duration: 5000,
            type: 'dialog',
            character: '黃挺偉',
            text: '露宜,夜深矣,何故未歇?',
            position: { x: 300, y: 450 },
            emotion: 'neutral',
            action: 'stand'
        },
        {
            time: 10000,
            duration: 8000,
            type: 'dialog',
            character: '露宜',
            text: '弟子近欲習性靈之文,然司教以為不合格律,心甚懼。',
            position: { x: 700, y: 450 },
            emotion: 'sad',
            action: 'stand'
        },
        {
            time: 18000,
            duration: 6000,
            type: 'dialog',
            character: '露宜',
            text: '若不合制,恐遭斥退。',
            position: { x: 700, y: 450 },
            emotion: 'sad',
            action: 'stand'
        },
        {
            time: 24000,
            duration: 7000,
            type: 'dialog',
            character: '黃挺偉',
            text: '法度可學,性靈難得。',
            position: { x: 300, y: 450 },
            emotion: 'happy',
            action: 'gesture'
        },
        {
            time: 31000,
            duration: 7000,
            type: 'dialog',
            character: '黃挺偉',
            text: '若以分數縛心,學將何用?文者,誠於中也,非徒應制。',
            position: { x: 300, y: 450 },
            emotion: 'happy',
            action: 'gesture'
        },
        {
            time: 38000,
            duration: 6000,
            type: 'dialog',
            character: '阿莓',
            text: '先生言高,我卻思飯。人無飽腹,焉談靈性?',
            position: { x: 900, y: 500 },
            emotion: 'neutral',
            action: 'walk'
        },
        {
            time: 44000,
            duration: 6000,
            type: 'dialog',
            character: '黃挺偉',
            text: '汝言亦理。然腹可飽於粥,心何以飽於俗?',
            position: { x: 300, y: 450 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 50000,
            duration: 5000,
            type: 'dialog',
            character: '阿莓',
            text: '若真如此,懶亦成學矣。',
            position: { x: 900, y: 500 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 55000,
            duration: 7000,
            type: 'dialog',
            character: '露宜',
            text: '先生之語,使我心動。',
            position: { x: 700, y: 450 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 62000,
            duration: 6000,
            type: 'dialog',
            character: '露宜',
            text: '願試一篇,不問分數,只問真意。',
            position: { x: 700, y: 450 },
            emotion: 'happy',
            action: 'gesture'
        },
        {
            time: 68000,
            duration: 4000,
            type: 'narration',
            text: '黃挺偉在燈下書字：',
            background: 'studyRoom'
        },
        {
            time: 72000,
            duration: 4000,
            type: 'narration',
            text: '「學問之道,在誠於中。」',
            background: 'studyRoom'
        }
    ],
    
    // 第三幕：誰之學問為滿？
    act3: [
        {
            time: 0,
            duration: 3000,
            type: 'narration',
            text: '第三幕：誰之學問為滿？',
            background: 'courtyard'
        },
        {
            time: 3000,
            duration: 2000,
            type: 'narration',
            text: '月夜書院庭中,比試文會',
            background: 'courtyard'
        },
        {
            time: 5000,
            duration: 7000,
            type: 'dialog',
            character: '周葉皮言洋',
            text: '今題：論學與治。諸生限時三刻,文限八百字。',
            position: { x: 600, y: 450 },
            emotion: 'neutral',
            action: 'gesture'
        },
        {
            time: 12000,
            duration: 5000,
            type: 'narration',
            text: '諸生伏案疾書',
            background: 'courtyard'
        },
        {
            time: 17000,
            duration: 5000,
            type: 'narration',
            text: '露宜沉思片刻,提筆書《心海之波》',
            background: 'courtyard'
        },
        {
            time: 22000,
            duration: 7000,
            type: 'dialog',
            character: '周葉皮言洋',
            text: '文理雜亂,違制！此非應試之文,乃妄談性靈！',
            position: { x: 300, y: 450 },
            emotion: 'angry',
            action: 'gesture'
        },
        {
            time: 29000,
            duration: 7000,
            type: 'dialog',
            character: '黃挺偉',
            text: '然其文氣真切,誠出性靈。',
            position: { x: 700, y: 450 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 36000,
            duration: 8000,
            type: 'dialog',
            character: '黃挺偉',
            text: '教育之本,不在規矩,而在啟悟。',
            position: { x: 700, y: 450 },
            emotion: 'happy',
            action: 'gesture'
        },
        {
            time: 44000,
            duration: 7000,
            type: 'dialog',
            character: '黃挺偉',
            text: '若人人皆守章法,則學問何以進?',
            position: { x: 700, y: 450 },
            emotion: 'happy',
            action: 'gesture'
        },
        {
            time: 51000,
            duration: 4000,
            type: 'dialog',
            character: '周葉皮言洋',
            text: '子亂學風！',
            position: { x: 300, y: 450 },
            emotion: 'angry',
            action: 'gesture'
        },
        {
            time: 55000,
            duration: 7000,
            type: 'dialog',
            character: '阿莓',
            text: '若教人皆成一樣之人,則書院何異織坊?',
            position: { x: 500, y: 500 },
            emotion: 'neutral',
            action: 'gesture'
        },
        {
            time: 62000,
            duration: 7000,
            type: 'dialog',
            character: '金城武',
            text: '士人爭道,婢女悟理,世風顛倒,可喜可悲。',
            position: { x: 150, y: 300 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 69000,
            duration: 8000,
            type: 'dialog',
            character: '鹿竹',
            text: '昔吾因不循章法被逐,今觀露宜之文,知真學未死。',
            position: { x: 900, y: 480 },
            emotion: 'happy',
            action: 'gesture'
        },
        {
            time: 77000,
            duration: 4000,
            type: 'narration',
            text: '周葉皮言洋怒而離席',
            background: 'courtyard'
        },
        {
            time: 81000,
            duration: 7000,
            type: 'dialog',
            character: '黃挺偉',
            text: '學之為道,非徒功名。',
            position: { x: 600, y: 450 },
            emotion: 'happy',
            action: 'bow'
        },
        {
            time: 88000,
            duration: 6000,
            type: 'dialog',
            character: '黃挺偉',
            text: '願以此身,證真學之一線光。',
            position: { x: 600, y: 450 },
            emotion: 'happy',
            action: 'bow'
        },
        {
            time: 94000,
            duration: 5000,
            type: 'dialog',
            character: '露宜',
            text: '誠於中,行於外。',
            position: { x: 400, y: 500 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 99000,
            duration: 5000,
            type: 'dialog',
            character: '阿莓',
            text: '此味,比功名更濃。',
            position: { x: 800, y: 500 },
            emotion: 'happy',
            action: 'stand'
        },
        {
            time: 104000,
            duration: 5000,
            type: 'narration',
            text: '── 全劇終 ──',
            background: 'courtyard'
        }
    ]
};
