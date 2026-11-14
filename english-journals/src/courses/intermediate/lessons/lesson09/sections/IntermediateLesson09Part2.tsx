import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson09Part2() {
  return (
    <>
      <h2>УРОК 9. ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Дополните каждое предложение одним из данных слов:</p>
          <p>
            1. bird　2. cellar　3. corner　4. television set　5. moon　6. child　7. thing　8.
            cinema　9. shed　10. sock　11. living-room　12. seat
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Тот кинотеатр далеко отсюда?",
                en: "Is that {{cinema}} far from here?",
              },
              {
                ru: "В ту ночь луны не было.",
                en: "There was no {{moon}} that night.",
              },
              {
                ru: "Я не могу себе позволить (иметь) телевизор.",
                en: "I cannot afford a {{television}} set.",
              },
              {
                ru: "На рассвете пели (эти) птицы.",
                en: "The {{birds}} were singing at dawn.",
              },
              {
                ru: "Она нашла только один носок.",
                en: "She has found only one {{sock}}.",
              },
              { ru: "Мы встали с (наших) мест.", en: "We rose from our {{seats}}." },
              {
                ru: "Он поставил (эту) бутылку молока в погреб.",
                en: "He has put the bottle of milk in the {{cellar}}.",
              },
              {
                ru: "Я храню все свои инструменты в (этом) сарае.",
                en: "I keep all my tools in the {{shed}}.",
              },
              {
                ru: "В (этой) гостиной был камин.",
                en: "In the {{living-room}} there was a fireplace.",
              },
              {
                ru: "Ты можешь купить это в бакалейной лавке на углу.",
                en: "You can get it at the grocer’s on the {{corner}}.",
              },
              {
                ru: "Ты когда-нибудь слышал про такое?",
                en: "Have you ever heard of such a {{thing}}?",
              },
              {
                ru: "Ребенку было всего четыре года.",
                en: "The {{child}} was only four years old.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Вставьте слова, пропущенные в английских предложениях:</p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Они снова опоздали.", en: "They were late {{again}}." },
              {
                ru: "Он никогда со мной не разговаривал.",
                en: "He has never {{spoken}} to me.",
              },
              { ru: "Ты как раз вовремя.", en: "You are just {{in time}}." },
              { ru: "Что у тебя там?", en: "What have you {{got}} there?" },
              { ru: "Ты хочешь это или то?", en: "Do you want this {{or}} that?" },
              { ru: "Она знала, что делать.", en: "She {{knew}} what to do." },
              {
                ru: "Ты можешь прийти до восьми?",
                en: "Can you come {{before}} eight?",
              },
              {
                ru: "Ты когда-нибудь водил автобус?",
                en: "Have you ever {{driven}} a bus?",
              },
              { ru: "Я навещаю её каждый день.", en: "I visit her {{every}} day." },
              { ru: "Мы увидели это слишком поздно.", en: "We {{saw}} it too late." },
              {
                ru: "Он купил это на прошлой неделе.",
                en: "He bought it {{last}} week.",
              },
              { ru: "Они пошли все вместе.", en: "They all {{went}} together." },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В следующем упражнении закрепляется материал, повторить который Вы сможете, прочитав
          соответствующие пункты «Грамматического справочника», указанные на полях.
        </p>
        <p>В каждое английское предложение нужно вставить подходящее по смыслу местоимение:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "*Чей* велосипед ты одолжил?",
              en: "{{Whose}} bicycle have you borrowed?",
            },
            {
              ru: "*Кого* они там видели?",
              en: "{{Whom}} did they see there?",
            },
            {
              ru: "Для *кого* ты это записал?",
              en: "For {{whom}} have you written that down?",
            },
            {
              ru: "С *кем* ты туда пойдёшь?",
              en: "With {{whom}} will you go there?",
            },
            {
              ru: "*Кому* она собирается написать?",
              en: "{{Who}} is she going to write to?",
            },
            {
              ru: "*Чьи* те сигареты?",
              en: "{{Whose}} cigarettes are those?",
            },
            {
              ru: "*Какой* это большой сад!",
              en: "{{What}} a large garden this is!",
            },
            {
              ru: "*Какие* они приятные люди!",
              en: "{{What}} nice people they are!",
            },
            {
              ru: "*Какая* то красивая птичка!",
              en: "{{What}} a beautiful bird that is!",
            },
            { ru: "*Какой* шум!", en: "{{What}} a noise!" },
            {
              ru: "*Какое* она имела терпение!",
              en: "{{What}} patience she had!",
            },
            {
              ru: "О *чем* ты будешь писать?",
              en: "{{What}} will you write about?",
            },
            {
              ru: "Для *чего* они это сделали?",
              en: "{{What}} have they done it for?",
            },
            {
              ru: "*Откуда* поступят остальные деньги?",
              en: "{{Where}} will the rest of the money come from?",
            },
            {
              ru: "*Куда* она это отнесет?",
              en: "{{Where}} will she take it to?",
            },
            {
              ru: "Мой дядя, *который* очень богат, пригласил нас.",
              en: "My uncle, {{who}} is very rich, has invited us.",
            },
            {
              ru: "Эти люди, *которые* являются моими родственниками, неприятны.",
              en: "These people, {{who}} are relatives of mine, are not nice.",
            },
            {
              ru: "То дерево, *которое* еще не старое, потеряло все свои листья.",
              en: "That tree, {{which}} is not old yet, has lost all its leaves.",
            },
            {
              ru: "Этот дом, *который* становится слишком тесным, будет продан.",
              en: "This house, {{which}} is getting too small, will be sold.",
            },
            {
              ru: "Тот крокодил, *(который)* очень старый, всё ещё очень быстрый. *(досл. перевод)*",
              en: "That crocodile, {{which}} is very old, is still very fast.",
            },
            {
              ru: "*Что* он ищет?",
              en: "{{What}} is he looking for?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте вслух новые существительные и обратите внимание на перевод:</p>
        <VocabList
          items={[
            { en: "tobacconist", ru: "продавец табачных изделий" },
            { en: "family allowance", ru: "деньги на содержание семьи" },
            { en: "employer", ru: "работодатель" },
            { en: "pension", ru: "пенсия" },
            { en: "income", ru: "доход" },
            { en: "take-home pay", ru: "чистый заработок" },
            { en: "agreement", ru: "соглашение, согласие" },
            { en: "retirement", ru: "уход на пенсию" },
            { en: "wage-freeze", ru: "замораживание уровня заработной платы" },
            { en: "benefit", ru: "выгода, пособие" },
            { en: "demand", ru: "спрос, требование" },
            { en: "plant", ru: "фабрика, завод" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь те же слова, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "income", ru: "доход" },
            { en: "demand", ru: "спрос, требование" },
            { en: "tobacconist", ru: "продавец табачных изделий" },
            { en: "plant", ru: "фабрика, завод" },
            { en: "pension", ru: "пенсия" },
            { en: "family allowance", ru: "деньги на содержание семьи" },
            { en: "employer", ru: "работодатель" },
            { en: "take-home pay", ru: "чистый заработок" },
            { en: "retirement", ru: "уход на пенсию" },
            { en: "benefit", ru: "выгода, пособие" },
            { en: "wage-freeze", ru: "замораживание уровня заработной платы" },
            { en: "agreement", ru: "соглашение, согласие" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Поработайте над произношением и
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He wants early **retirement**.",
              ru: "Он хочет рано уйти на пенсию.",
            },
            {
              en: "Will they reach an **agreement**?",
              ru: "Они достигнут согласия?",
            },
            {
              en: "She is drawing a good **pension**.",
              ru: "Она получает хорошую пенсию.",
            },
            {
              en: "Is there a **tobacconist’s** close by?",
              ru: "Поблизости есть табачная лавка?",
            },
            {
              en: "There are no further **demands**.",
              ru: "Дальнейших требований нет.",
            },
            {
              en: "My **take-home pay** has decreased.",
              ru: "Мой чистый заработок уменьшился.",
            },
            {
              en: "Will there be a **wage-freeze**?",
              ru: "Произойдет ли замораживание уровня заработной платы?",
            },
            {
              en: "The **employers** disagree with us.",
              ru: "(Эти) Работодатели с нами не согласны.",
            },
            {
              en: "They have a large **income**.",
              ru: "У них большой доход.",
            },
            {
              en: "He gets unemployment **benefit**.",
              ru: "Он получает пособие по безработице.",
            },
            {
              en: "We haven’t got this month’s **family allowance** yet.",
              ru: "В этом месяце мы еще не получили деньги на содержание семьи.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте одно из новых слов в каждое из следующих предложений:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "То, что в конце концов остается от твоей зарплаты, — твой чистый заработок.",
              en: "What is finally left of your wages is your {{take-home}} pay.",
            },
            {
              ru: "Он зарабатывает на жизнь как продавец табачных изделий.",
              en: "He earns his living as a {{tobacconist}}.",
            },
            {
              ru: "Я едва могу прожить на мой доход.",
              en: "I can hardly live on my {{income}}.",
            },
            {
              ru: "По поводу этих новых требований будут проведены переговоры.",
              en: "There will be negotiations about these new {{demands}}.",
            },
            {
              ru: "Моя пенсия по старости была увеличена.",
              en: "My retirement {{pension}} has been raised.",
            },
            {
              ru: "После увольнения ты получишь пособие.",
              en: "After being fired you’ll get {{benefit}}.",
            },
            {
              ru: "Я не думаю, что они придут к какому-либо соглашению.",
              en: "I don’t think they will come to an {{agreement}}.",
            },
            {
              ru: "Уход на пенсию придет (приблизится) быстрее, чем ты думаешь.",
              en: "{{Retirement}} will come sooner than you think.",
            },
            {
              ru: "Замораживание уровня заработной платы не может продлиться очень долго.",
              en: "The {{wage-freeze}} cannot last very long.",
            },
            {
              ru: "(Эти) Работодатели хотят дать нам повышение.",
              en: "The {{employers}} are willing to give us a raise.",
            },
            {
              ru: "Ты получаешь деньги на содержание семьи, если у тебя есть дети.",
              en: "You get a {{family}} allowance if you have children.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите следующую группу новых слов, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "collective", ru: "коллективный" },
            { en: "to employ", ru: "принимать на работу" },
            { en: "gross", ru: "валовой, общий" },
            { en: "to charge", ru: "брать деньги (за товар или услуги)" },
            { en: "net", ru: "нетто, сальдо, чистый" },
            { en: "to demand", ru: "требовать" },
            { en: "to underpay", ru: "недоплачивать" },
            { en: "to turn down", ru: "отменять, отвергать" },
            { en: "obsolete", ru: "устаревший, вышедший из употребления" },
            { en: "to retire", ru: "уходить на пенсию" },
            { en: "thriving", ru: "процветающий, преуспевающий" },
            { en: "to apply to", ru: "обращаться в..., относиться к..." },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Читайте предложения вслух и обращайте
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "How much did the plumber **charge**?",
              ru: "Сколько денег взял (этот) водопроводчик?",
            },
            {
              en: "We have reached a favourable **collective** agreement.",
              ru: "Мы достигли благоприятного коллективного согласия.",
            },
            {
              en: "These factory workers are seriously **underpaid**.",
              ru: "Этим рабочим фабрики существенно недоплачивают.",
            },
            {
              en: "He has a **thriving** business in furniture.",
              ru: "У него процветающий мебельный бизнес.",
            },
            {
              en: "This **applies to** all office workers.",
              ru: "Это относится ко всем служащим.",
            },
            {
              en: "This plant has been **obsolete** for years.",
              ru: "Этот завод устарел много лет назад.",
            },
            {
              en: "Your **gross** income is not what you can spend.",
              ru: "Твой общий доход-это не то, что ты можешь потратить.",
            },
            {
              en: "The unions **demand** more.",
              ru: "(Эти) Профсоюзы требуют большего.",
            },
            {
              en: "Our **net** income hasn’t changed.",
              ru: "Наш чистый доход не изменился.",
            },
            {
              en: "Their demands were **turned down**.",
              ru: "Их требования были отвергнуты.",
            },
            {
              en: "He will **retire** at sixty-five.",
              ru: "Он уйдет на пенсию в 65 лет.",
            },
            {
              en: "This business **employs** five thousand people.",
              ru: "На этом предприятии работают пять тысяч человек.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь употребите одно из новых слов в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Конечно, ваш чистый доход ниже.",
              en: "Your {{net}} income is lower, of course.",
            },
            {
              ru: "Это соглашение относится и к нам тоже?",
              en: "Does the agreement also {{apply}} to us?",
            },
            {
              ru: "(Эти) Рабочие, которым недоплачивают, получат повышение.",
              en: "The {{underpaid}} employees will get a raise.",
            },
            {
              ru: "Они обычно берут меньше денег.",
              en: "They usually {{charge}} less.",
            },
            { ru: "Какой твой общий заработок?", en: "What are your {{gross}} wages?" },
            {
              ru: "Эта идея была отклонена всеми нашими коллегами.",
              en: "This idea was {{turned}} down by all our colleagues.",
            },
            {
              ru: "Он рано уйдёт на пенсию из-за своего слабого здоровья.",
              en: "He will {{retire}} early because of his poor health.",
            },
            {
              ru: "Коллективное соглашение относится ко многим людям.",
              en: "A {{collective}} agreement applies to many people.",
            },
            {
              ru: "В этом городе много преуспевающих фирм.",
              en: "There are many {{thriving}} businesses in this town.",
            },
            {
              ru: "Мы почти не принимаем на работу тех, кто выполняет ручной труд.",
              en: "We {{employ}} hardly any manual labourers.",
            },
            {
              ru: "Эти устаревшие инструменты не следует больше использовать.",
              en: "These {{obsolete}} tools should not be used any more.",
            },
            {
              ru: "Они потребовали восьмичасовой рабочий день.",
              en: "They have {{demanded}} an eight-hour working day.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Относительное местоимение <strong>which</strong> <em>что</em> в роли союзного слова
          относится ко всему предыдущему главному или придаточному предложению:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This morning I slept late, **which** doesn’t happen very often.",
              ru: "Сегодня утром я долго спал, *что* случается не так часто.",
            },
            {
              en: "The wind blew harder and harder, **which** the boys thought was very exciting.",
              ru: "Ветер дул всё сильнее и сильнее, *что* казалось мальчикам очень волнующим.",
            },
            {
              en: "They say they will not demand more, **which** we don’t believe.",
              ru: "Они говорят, что не будут требовать большего, *чему* мы не верим.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Если придаточное предложение выступает как группа подлежащего, то используется слово
          </em>{" "}
          <strong>what</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**What** he says is not true.",
              ru: "То, *что он говорит*, - неправда.",
            },
            {
              en: "**What** disappointed us was that they left so early.",
              ru: "*Что нас расстроило*, так это то, что они уехали так рано.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Слово</em> <strong>which</strong>{" "}
          <em>
            присоединяет классифицирующее определительное придаточное предложение, относящееся к
            существительному в главном предложении:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They called him __a criminal__, **which** he was.",
              ru: "Они называли его __преступником__, *кем* он и был.",
            },
            {
              en: "She wanted to be __an air hostess__, **which** later she became.",
              ru: "Она хотела стать __стюардессой__, *кем* и стала впоследствии.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>В таких предложениях относительное местоимение</em> <strong>which</strong>{" "}
          <em>
            выступает в функции именной части сказуемого. Однако в индивидуализирующих
            определительных придаточных предложениях употребляется местоимение
          </em>{" "}
          <strong>that</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Years later he was still __the__ same quiet __man__ **that** he had been then.",
              ru: "Годы спустя он был всё тем же тихим __человеком__, *которым* был тогда.",
            },
            {
              en: "She was not __the__ nice __woman__ **that** we thought she was.",
              ru: "Она не была такой милой __женщиной__, *какой* она нам казалась.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Если ограничительное определительное предложение относится к двум и более определяемым
            словам, обозначающим и людей, и неодушевленные предметы, придаточное вводится
            местоимением
          </em>{" "}
          <strong>that</strong>,{" "}
          <em>которое может относиться к любому существительному и местоимению.</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**The pilots** and **the planes that** were shown to me looked quite impressive.",
              ru: "*Пилоты* и *самолеты, которых* мне показали, выглядели довольно впечатляюще.",
            },
            {
              en: "I will never forget **the people** and **the houses that** I saw there.",
              ru: "Я никогда не забуду *людей* и *дома, которые* я там видел.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Наречия <strong>when</strong> <em>когда</em>, <strong>where</strong> <em>где</em>,{" "}
          <strong>how</strong> <em>как</em>, <strong>why</strong> <em>почему</em> употребляются в
          роли союзных слов для связи придаточных предложений с главным (в определительных и
          обстоятельственных придаточных предложениях).
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That was the time **when** most of us were unemployed.",
              ru: "То было время, *когда* большинство из нас были безработными.",
            },
            {
              en: "This is the house **where** (in which) we stayed.",
              ru: "Это дом, в *котором* мы останавливались.",
            },
            {
              en: "That was the reason **why** (for which) she left later.",
              ru: "То была причина, из-за *которой* она ушла позже.",
            },
            {
              en: "We spent these weeks in France, **where** the weather was still good.",
              ru: "Мы провели эти недели во Франции, *где* погода всё ещё была хорошей.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Спросить о времени по-английски можно с помощью вопроса:</em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "**What’s the time?**",
              ru: "**Который час?**",
            },
            { en: "10:00　ten o’clock", ru: "десять часов" },
            {
              en: "10:08　eight minutes **past** ten",
              ru: "8 минут одиннадцатого",
            },
            {
              en: "10:15　a quarter **past** ten",
              ru: "четверть одиннадцатого",
            },
            {
              en: "10:23　twenty-three minutes **past** ten",
              ru: "двадцать три минуты одиннадцатого",
            },
            {
              en: "10:30　half **past** ten",
              ru: "половина одиннадцатого",
            },
            {
              en: "10:35　twenty-five minutes **to** eleven",
              ru: "без двадцати пяти одиннадцать",
            },
            {
              en: "10:45　a quarter **to** eleven",
              ru: "без четверти одиннадцать",
            },
            {
              en: "10:56　four minutes **to** eleven",
              ru: "без четырех минут одиннадцать",
            },
            { en: "11:00　eleven o’clock", ru: "одиннадцать часов" },
          ]}
        />
      </Group>
      <Group>
        <p>Следующее упражнение содержит весь материал этого урока. Вставьте пропущенные слова:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Он ушиб локоть.", en: "He has hurt {{his}} elbow." },
            {
              ru: "(Этот) Столяр порезал палец.",
              en: "The carpenter cut {{his}} finger.",
            },
            { ru: "Я взял её за запястье.", en: "I took her by {{the}} wrist." },
            {
              ru: "Те торговцы - мои коллеги.",
              en: "Those tradesmen are colleagues {{of}} mine.",
            },
            {
              ru: "Его дядя нашел временную работу.",
              en: "An uncle {{of his}} has found a temporary job.",
            },
            { ru: "Их друзья-докеры.", en: "Friends {{of theirs}} are dockers." },
            {
              ru: "Ты так устал, что не можешь мне помочь?",
              en: "Are you {{that}} tired, that you can’t help me?",
            },
            {
              ru: "Вы когда-нибудь видели такую устаревшую фабрику?",
              en: "Have you ever seen a plant {{this}} obsolete?",
            },
            {
              ru: "Что же я буду делать, когда уйду на пенсию?",
              en: "{{Whatever}} shall I do when I am retired?",
            },
            {
              ru: "Кто же согласился на это замораживание заработной платы?",
              en: "{{Whoever}} agreed to this wage-freeze?",
            },
            {
              ru: "Ещё три завода будут закрыты, что ещё ухудшит обстановку.",
              en: "Three more plants will be closed, {{which}} will make things worse.",
            },
            {
              ru: "И что ещё важно, это то, что у них есть постоянная работа.",
              en: "And {{what}} is more important, it is a regular job they have.",
            },
            {
              ru: "Все они были уволены, что действительно расстроило нас.",
              en: "All of them were discharged, {{which}} really disappointed us.",
            },
            {
              ru: "Он выглядел как докер, хотя им не был.",
              en: "He looked like a docker, {{which}} he wasn’t.",
            },
            {
              ru: "Я помню его тем сильным мужчиной, которым он был тогда.",
              en: "I remember the strong man {{that}} he was then.",
            },
            {
              ru: "Для всех работников и инструментов, что я видел, места было недостаточно.",
              en: "There wasn’t enough room for all the labourers and tools {{that}} I saw there.",
            },
            {
              ru: "Я нашёл место, куда оно упало.",
              en: "I found the place {{where}} it had fallen.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие цепочки слов, работая над произношением гласных звуков:</p>
        <p>
          regular - mend - pet - net - pension
          <br />
          plumber - brush - cut - number - but
          <br />
          gross - unload - bone - close - boat
          <br />
          thriving - nine - fine - shine
        </p>
      </Group>
    </>
  );
}
