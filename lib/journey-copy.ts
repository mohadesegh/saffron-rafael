import type {Locale} from './catalog';

type SceneText={eyebrow:string;title:string;body:string};
type JourneyText={heroEyebrow:string;journeyLink:string;fromCorm:string;toTable:string;chapter:string;finaleEyebrow:string;finaleTitle:string;scenes:SceneText[]};

export const journeyCopy:Partial<Record<Locale,JourneyText>>={
 es:{
  heroEyebrow:'AZAFRÁN PERSA / NACIDO DE LA NATURALEZA',journeyLink:'Descubrir el viaje',fromCorm:'Desde el cormo',toTable:'Hasta la mesa',chapter:'Capítulo',finaleEyebrow:'LA COLECCIÓN',finaleTitle:'Lleva el oro a tu mesa.',
  scenes:[
   {eyebrow:'01 / El comienzo',title:'Vida bajo la tierra.',body:'Un cormo discreto guarda la promesa de una floración extraordinaria.'},
   {eyebrow:'02 / Crecimiento',title:'La naturaleza despierta.',body:'Hojas delicadas atraviesan la tierra.'},
   {eyebrow:'03 / Floración',title:'Una flor de belleza singular.',body:'Seis pétalos violetas revelan tres preciados estigmas carmesí.'},
   {eyebrow:'04 / Origen',title:'Nacido en Persia.',body:'Un paisaje de otoño marcado por el ritmo de la naturaleza.'},
   {eyebrow:'05 / Cosecha',title:'Recolectado a mano.',body:'Una cosecha delicada, flor a flor.'},
   {eyebrow:'06 / Hebras',title:'Tres hebras preciosas.',body:'Los estigmas carmesí se separan cuidadosamente uno a uno.'},
   {eyebrow:'07 / Secado',title:'Donde el aroma se intensifica.',body:'Un secado cuidadoso preserva el carácter del azafrán.'},
   {eyebrow:'08 / Presentación',title:'Un tesoro se revela.',body:'La artesanía persa se une a un refinado ritual de obsequio.'},
   {eyebrow:'09 / Infusión',title:'Y entonces, oro.',body:'En agua templada, las hebras carmesí liberan su color dorado.'},
   {eyebrow:'10 / Ritual',title:'Un toque de Persia.',body:'Lleva color y aroma a la mesa.'},
  ],
 },
 de:{
  heroEyebrow:'PERSISCHER SAFRAN / AUS DER NATUR',journeyLink:'Die Reise entdecken',fromCorm:'Von der Knolle',toTable:'Bis zum Tisch',chapter:'Kapitel',finaleEyebrow:'DIE KOLLEKTION',finaleTitle:'Bringen Sie Gold auf Ihren Tisch.',
  scenes:[
   {eyebrow:'01 / Der Anfang',title:'Leben unter der Erde.',body:'Eine unscheinbare Knolle trägt das Versprechen einer außergewöhnlichen Blüte.'},
   {eyebrow:'02 / Wachstum',title:'Die Natur erwacht.',body:'Schlanke Blätter durchbrechen die Erde.'},
   {eyebrow:'03 / Blüte',title:'Eine Blüte von seltener Schönheit.',body:'Sechs violette Blütenblätter enthüllen drei kostbare karmesinrote Narben.'},
   {eyebrow:'04 / Herkunft',title:'Geboren in Persien.',body:'Eine herbstliche Landschaft, geprägt vom Rhythmus der Natur.'},
   {eyebrow:'05 / Ernte',title:'Von Hand geerntet.',body:'Eine behutsame Ernte, Blüte für Blüte.'},
   {eyebrow:'06 / Fäden',title:'Drei kostbare Fäden.',body:'Die karmesinroten Narben werden sorgfältig voneinander getrennt.'},
   {eyebrow:'07 / Trocknung',title:'Wo sich das Aroma vertieft.',body:'Sorgfältiges Trocknen bewahrt den Charakter des Safrans.'},
   {eyebrow:'08 / Präsentation',title:'Ein Schatz offenbart sich.',body:'Persische Kunstfertigkeit trifft auf ein erlesenes Geschenkritual.'},
   {eyebrow:'09 / Aufguss',title:'Und dann: Gold.',body:'In warmem Wasser entfalten die karmesinroten Fäden ihre goldene Farbe.'},
   {eyebrow:'10 / Ritual',title:'Ein Hauch von Persien.',body:'Bringen Sie Farbe und Aroma auf den Tisch.'},
  ],
 },
 ru:{
  heroEyebrow:'ПЕРСИДСКИЙ ШАФРАН / СОЗДАНО ПРИРОДОЙ',journeyLink:'Исследовать путь',fromCorm:'От клубнелуковицы',toTable:'К столу',chapter:'Глава',finaleEyebrow:'КОЛЛЕКЦИЯ',finaleTitle:'Добавьте золота к вашему столу.',
  scenes:[
   {eyebrow:'01 / Начало',title:'Жизнь под землёй.',body:'В скромной клубнелуковице таится обещание необыкновенного цветения.'},
   {eyebrow:'02 / Рост',title:'Природа пробуждается.',body:'Тонкие листья появляются из земли.'},
   {eyebrow:'03 / Цветение',title:'Цветок редкой красоты.',body:'Шесть фиолетовых лепестков открывают три драгоценных алых рыльца.'},
   {eyebrow:'04 / Происхождение',title:'Рождён в Персии.',body:'Осенний пейзаж, созданный ритмом природы.'},
   {eyebrow:'05 / Сбор',title:'Собрано вручную.',body:'Бережный сбор — по одному цветку за раз.'},
   {eyebrow:'06 / Нити',title:'Три драгоценные нити.',body:'Алые рыльца осторожно отделяют друг от друга.'},
   {eyebrow:'07 / Сушка',title:'Где аромат становится глубже.',body:'Бережная сушка сохраняет характер шафрана.'},
   {eyebrow:'08 / Презентация',title:'Сокровище открывается.',body:'Персидское искусство встречается с изысканным ритуалом дарения.'},
   {eyebrow:'09 / Настой',title:'А затем — золото.',body:'В тёплой воде алые нити раскрывают свой золотой цвет.'},
   {eyebrow:'10 / Ритуал',title:'Прикосновение Персии.',body:'Добавьте блюдам цвет и аромат.'},
  ],
 },
 zh:{
  heroEyebrow:'波斯藏红花 / 天然臻品',journeyLink:'探索旅程',fromCorm:'始于球茎',toTable:'抵达餐桌',chapter:'篇章',finaleEyebrow:'典藏系列',finaleTitle:'为餐桌添上一抹金色。',
  scenes:[
   {eyebrow:'01 / 初始',title:'土壤之下的生命。',body:'一枚朴素的球茎，孕育着非凡绽放的承诺。'},
   {eyebrow:'02 / 生长',title:'自然苏醒。',body:'纤细的叶片破土而出。'},
   {eyebrow:'03 / 绽放',title:'一朵罕见之美。',body:'六片紫色花被，显露三根珍贵的绯红柱头。'},
   {eyebrow:'04 / 源起',title:'生于波斯。',body:'秋日风景，随自然的节律铺展。'},
   {eyebrow:'05 / 采收',title:'坚持手工采摘。',body:'一朵一朵，细心完成珍贵的收获。'},
   {eyebrow:'06 / 花丝',title:'三缕珍贵花丝。',body:'绯红柱头被细致地逐一分离。'},
   {eyebrow:'07 / 干燥',title:'香气由此愈发深邃。',body:'悉心干燥，保留藏红花的独特风韵。'},
   {eyebrow:'08 / 呈现',title:'珍宝徐徐揭晓。',body:'波斯匠艺与精致赠礼仪式在此相遇。'},
   {eyebrow:'09 / 浸泡',title:'继而，化为金色。',body:'绯红花丝在温水中释放出澄澈金色。'},
   {eyebrow:'10 / 仪式',title:'一抹波斯风情。',body:'为餐桌带来色彩与芬芳。'},
  ],
 },
};
