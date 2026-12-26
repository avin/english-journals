import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson09Part1() {
  return (
    <>
      <h2>УРОК 9. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Дополните каждое предложение одним из данных слов:</p>
          <p>
            1. bread　2. quarter　3. husband　4. bookcase　5. lamp　6. plant　7. tie　8.
            dining-room　9. breakfast　10. parents　11. shirt　12. hospital
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Мы уезжаем в четверть восьмого.",
                en: "We are leaving at a {{quarter}} past seven.",
              },
              {
                ru: "Эти растения растут в тропических странах.",
                en: "These {{plants}} grow in tropical countries.",
              },
              {
                ru: "Когда её забрали в больницу?",
                en: "When was she taken to {{hospital}}?",
              },
              {
                ru: "Эта лампа не дает достаточно света.",
                en: "This {{lamp}} doesn’t give enough light.",
              },
              {
                ru: "Моего мужа еще нет дома.",
                en: "My {{husband}} isn’t at home yet.",
              },
              {
                ru: "В какой булочной вы покупаете этот хлеб?",
                en: "Which baker’s do you buy this {{bread}} from?",
              },
              {
                ru: "Мой книжный шкаф становится слишком маленьким для всех моих книг.",
                en: "My {{bookcase}} is getting too small for all my books.",
              },
              {
                ru: "В офисе тебе нужно носить галстук.",
                en: "At the office you have to wear a {{tie}}.",
              },
              { ru: "Какого размера эта рубашка?", en: "What size is this {{shirt}}?" },
              {
                ru: "Завтрак в половине восьмого.",
                en: "{{Breakfast}} is at half past seven.",
              },
              {
                ru: "Я хочу, чтобы ты познакомился с моими родителями.",
                en: "I want you to meet my {{parents}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Вставьте в данные предложения пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Давай теперь пойдем *вниз*.",
                en: "Let’s go {{downstairs}} now.",
              },
              {
                ru: "Ты еще *не завтракал*, не так ли?",
                en: "You {{haven’t had}} breakfast yet, have you?",
              },
              {
                ru: "*Когда* их уволят?",
                en: "{{When}} will they be fired?",
              },
              {
                ru: "Они *припарковали* машину не там, где надо.",
                en: "They have {{parked}} the car in the wrong place.",
              },
              {
                ru: "Мы нашли их *перед* (этим) отелем.",
                en: "We found them {{in front of}} the hotel.",
              },
              {
                ru: "Он собирается *остаться* здесь на неделю.",
                en: "He is going to {{stay}} here for a week.",
              },
              {
                ru: "*Всё ещё* идёт дождь.",
                en: "It is {{still}} raining.",
              },
              {
                ru: "Они всегда *встают* поздно.",
                en: "They always {{get up}} late.",
              },
              {
                ru: "(Этот) Магазин на *противоположной* стороне улицы.",
                en: "The shop is on the {{opposite}} side of the street.",
              },
              {
                ru: "*Надень* свой плащ: холодно!",
                en: "{{Put}} on your coat: it’s cold!",
              },
              {
                ru: "Я увижу тебя *после* (этого) собрания.",
                en: "I’ll see you {{after}} the meeting.",
              },
              {
                ru: "Они уже это *отослали*?",
                en: "Have they {{sent}} it yet?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Упражнение на этой странице содержит материал пунктов «Грамматического справочника»,
          указанных на полях. В каждое из следующих предложений вставьте подходящее местоимение:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Те велосипеды *твои*?",
              en: "Are those bicycles {{yours}}?",
            },
            {
              ru: "Те машины *их*.",
              en: "Those cars are {{theirs}}.",
            },
            {
              ru: "Я всё ещё не могу поверить, что оно *моё*.",
              en: "I still can’t believe it’s {{mine}}.",
            },
            {
              ru: "Которое из ожерелий *её*?",
              en: "Which necklace is {{hers}}?",
            },
            {
              ru: "Я думаю, те сигареты *его*.",
              en: "I think those cigarettes are {{his}}.",
            },
            {
              ru: "Ему нравится *тот* журнал.",
              en: "He likes {{that}} magazine.",
            },
            {
              ru: "*Эти* туфли очень старые.",
              en: "{{These}} shoes are very old.",
            },
            {
              ru: "Я думаю, что я знаю *тех* мальчиков.",
              en: "I think I know {{those}} boys.",
            },
            {
              ru: "Моя тётя живет в *этой* деревне.",
              en: "My aunt lives in {{this}} village.",
            },
            {
              ru: "*То* были её собственные слова.",
              en: "{{Those}} were her own words.",
            },
            {
              ru: "*Это* - самая новая библиотека.",
              en: "{{This}} is the newest library.",
            },
            {
              ru: "Не слишком ли *это* много?",
              en: "Isn’t {{that}} too much?",
            },
            {
              ru: "Мы предпочитаем *эти*.",
              en: "We prefer {{these}} ones.",
            },
            {
              ru: "*Кто* те гости?",
              en: "{{Who}} are those guests?",
            },
            {
              ru: "*Какой* коллега сказал тебе это?",
              en: "{{What}} colleague told you that?",
            },
            {
              ru: "*Что* у тебя в руке?",
              en: "{{What}} have you got in your hand?",
            },
            {
              ru: "*Какой* сорт яблок ты хочешь?",
              en: "{{What}} kind of apples do you want?",
            },
            {
              ru: "*Который* из твоих родственников придёт?",
              en: "{{Which}} of your relatives will come?",
            },
            {
              ru: "*Которая* из его дочерей выходит замуж?",
              en: "{{Which}} of his daughters is getting married?",
            },
            {
              ru: "*Что* ты предпочитаешь, книгу или юбку?",
              en: "{{Which}} do you prefer, a book or a skirt?",
            },
            {
              ru: "*Какое* колено ты ушиб?",
              en: "{{Which}} knee did you hurt?",
            },
            {
              ru: "*Чью* машину ты одолжил?",
              en: "{{Whose}} car have you borrowed?",
            },
            {
              ru: "*Чьи* те очки?",
              en: "{{Whose}} are those spectacles?",
            },
            {
              ru: "*Кого* они арестовали?",
              en: "{{Whom}} have they arrested?",
            },
            {
              ru: "*Кем* это написано?",
              en: "By {{whom}} was it written?",
            },
            {
              ru: "*Какого* человека на этой фотографии ты узнаёшь?",
              en: "{{Which}} person in this photograph do you recognise?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте следующие существительные вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "carpenter", ru: "столяр" },
            { en: "painter", ru: "художник" },
            { en: "docker", ru: "докер" },
            { en: "shoemaker", ru: "сапожник" },
            { en: "plumber", ru: "слесарь, сантехник" },
            { en: "postman", ru: "почтальон" },
            { en: "profession", ru: "профессия" },
            { en: "trade", ru: "торговля, ремесло" },
            { en: "tradesman", ru: "лавочник" },
            { en: "factory worker", ru: "рабочий на фабрике" },
            { en: "discharge", ru: "разгрузка, освобождение; увольнение" },
            { en: "brush", ru: "щетка, кисть" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим эти слова ещё раз, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "factory worker", ru: "рабочий на фабрике" },
            { en: "plumber", ru: "слесарь, сантехник" },
            { en: "shoemaker", ru: "сапожник" },
            { en: "profession", ru: "профессия" },
            { en: "brush", ru: "щетка, кисть" },
            { en: "carpenter", ru: "столяр" },
            { en: "discharge", ru: "разгрузка, освобождение; увольнение" },
            { en: "painter", ru: "художник" },
            { en: "tradesman", ru: "лавочник" },
            { en: "docker", ru: "докер" },
            { en: "trade", ru: "торговля, ремесло" },
            { en: "postman", ru: "почтальон" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочитайте эти предложения и посмотрите
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He is **a doctor** by profession.",
              ru: "Он врач по профессии.",
            },
            {
              en: "What **trade** have you learnt?",
              ru: "Каким ремеслом вы овладели?",
            },
            {
              en: "He is a very good **painter**.",
              ru: "Он очень хороший художник.",
            },
            {
              en: "Where have I put my **brushes**?",
              ru: "Куда я положил свои кисти?",
            },
            {
              en: "My wife has taken them to **the shoemaker’s**.",
              ru: "Моя жена отнесла их к сапожнику (в мастерскую).",
            },
            {
              en: "What time does the **postman** come?",
              ru: "В котором часу приходит почтальон?",
            },
            {
              en: "After his **discharge** he was at his wits’ end.",
              ru: "После увольнения он был в тупике.",
            },
            {
              en: "The **factory workers** met last night.",
              ru: "Рабочие фабрики встретились прошлой ночью.",
            },
            {
              en: "**Dockers** have to work hard.",
              ru: "Докерам приходится усердно работать.",
            },
            {
              en: "She has married a **carpenter**.",
              ru: "Она вышла замуж за столяра.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь употребите одно из новых слов в предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Профессия учителя хорошо оплачивается?",
              en: "Is the teaching {{profession}} well-paid?",
            },
            {
              ru: "(Эти) Докеры работают в (этом) порту.",
              en: "The {{dockers}} work in the harbour.",
            },
            {
              ru: "Пожалуйста, сходи и получи мои ботинки в сапожной мастерской.",
              en: "Please go and get my boots from the {{shoemaker’s}}.",
            },
            {
              ru: "Художники иногда пользуются очень маленькими кисточками.",
              en: "{{Painters}} sometimes use very small brushes.",
            },
            {
              ru: "Какой столяр сделал этот шкаф для посуды?",
              en: "What {{carpenter}} has made this cupboard?",
            },
            {
              ru: "Какими инструментами пользуется водопроводчик?",
              en: "What tools does a {{plumber}} use?",
            },
            {
              ru: "Я ожидаю своего увольнения в любой момент.",
              en: "I’m expecting my {{discharge}} at any moment.",
            },
            {
              ru: "(Этот) Почтальон принес вам сегодня утром письмо?",
              en: "Did the {{postman}} bring you a letter this morning?",
            },
            {
              ru: "(Этот) Художник не мог найти свою кисть.",
              en: "The painter couldn’t find his {{brush}}.",
            },
            {
              ru: "Хорошие ремесленники могут зарабатывать высокую зарплату.",
              en: "Good {{tradesmen}} can earn high wages.",
            },
            {
              ru: "Тому автомобильному заводу нужно гораздо больше рабочих.",
              en: "That car factory needs a lot more {{factory}} workers.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые слова вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "manual", ru: "ручной, инструкция" },
            { en: "to discharge", ru: "увольнять" },
            { en: "unemployed", ru: "безработный" },
            { en: "to strike", ru: "бастовать" },
            { en: "regular", ru: "регулярный, обычный" },
            { en: "to leak", ru: "течь, просачиваться" },
            { en: "temporary", ru: "временный" },
            { en: "to unload", ru: "разгружать" },
            { en: "paper-mill", ru: "бумажная фабрика" },
            { en: "to paint", ru: "рисовать" },
            { en: "close by", ru: "рядом, поблизости" },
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
              en: "How long has he been **unemployed**?",
              ru: "Как долго он безработный?",
            },
            {
              en: "Labourers do **manual** work.",
              ru: "Рабочие выполняют ручную работу.",
            },
            {
              en: "Is it wise **to strike** now?",
              ru: "Разумно сейчас бастовать?",
            },
            {
              en: "There is a greengrocer’s **close by**.",
              ru: "Поблизости есть овощная лавка.",
            },
            {
              en: "They work at a **paper-mill**.",
              ru: "Они работают на бумажной фабрике.",
            },
            {
              en: "This door has to be **painted** again.",
              ru: "Эта дверь должна быть снова покрашена.",
            },
            {
              en: "Ten factory workers have been **discharged**.",
              ru: "10 рабочих фабрики были уволены.",
            },
            {
              en: "She has found a **temporary** job.",
              ru: "Она нашла временную работу.",
            },
            {
              en: "I’m glad I have a **regular** job.",
              ru: "Я рада, что у меня постоянная работа.",
            },
            {
              en: "Who can repair our **leaking** roof?",
              ru: "Кто может починить нашу протекающую крышу?",
            },
            {
              en: "The dockers will **unload** two more ships this week.",
              ru: "(Эти) Докеры на этой неделе разгрузят еще два корабля.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите одно из новых слов в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это всего лишь временная мера.",
              en: "It is only a {{temporary}} measure.",
            },
            {
              ru: "Мой отец работает на бумажной фабрике.",
              en: "My father works at a {{paper-mill}}.",
            },
            { ru: "С какой целью они бастуют?", en: "What do they {{strike}} for?" },
            {
              ru: "(Эти) Безработные не будут молчать еще долго.",
              en: "The {{unemployed}} will not be quiet much longer.",
            },
            {
              ru: "Эта крыша никогда не будет течь.",
              en: "This roof will never {{leak}}.",
            },
            {
              ru: "Их уволили за кражу древесины.",
              en: "They were {{discharged}} for stealing wood.",
            },
            {
              ru: "Я работаю в бакалейной лавке недалеко отсюда.",
              en: "I work at the grocer’s {{close by}}.",
            },
            {
              ru: "Это его первая постоянная работа.",
              en: "This is his first {{regular}} job.",
            },
            {
              ru: "Сколько времени понадобится, чтобы разгрузить эти грузовики?",
              en: "How long will it take to {{unload}} these lorries?",
            },
            {
              ru: "Эта работа все еще выполняется вручную.",
              en: "This work is still done {{manually}}.",
            },
            {
              ru: "Ты сам нарисовал эту картину?",
              en: "Have you {{painted}} this picture yourself?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Притяжательное местоимение употребляется перед существительными, обозначающими части тела,
          если «владелец» этой части тела является подлежащим в данном предложении:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**She** has cut **her finger**.",
              ru: "Она порезала *(свой) палец*.",
            },
            {
              en: "**He** has broken **his nose**.",
              ru: "Он сломал *(свой) нос*.",
            },
            {
              en: "**I** put up **my hand** when the bus appeared.",
              ru: "Я поднял *(свою) руку*, когда появился автобус.",
            },
          ]}
        />
        <p>
          В некоторых конструкциях, описывающих прикосновение или удар, перед частью тела
          употребляется определенный артикль:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She took the child by **the hand**.",
              ru: "Она взяла ребенка за руку.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Самостоятельные притяжательные местоимения часто употребляются после существительного с
            предлогом
          </em>{" "}
          <strong>of</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He is a **colleague of mine**.",
              ru: "Он *мой коллега*.",
            },
            {
              en: "We met a few **colleagues of mine**.",
              ru: "Мы встретили нескольких *моих коллег*.",
            },
            {
              en: "Four **colleagues of mine** will be fired.",
              ru: "Четверо *моих коллег* будут уволены.",
            },
            {
              en: "Do you know these **colleagues of mine**?",
              ru: "Ты знаешь этих *моих коллег*?",
            },
            {
              en: "Which **colleague of mine** did you see?",
              ru: "Которого из *моих коллег* ты видел?",
            },
            {
              en: "Were there any **colleagues of mine**?",
              ru: "Были ли там *мои коллеги*?",
            },
            {
              en: "This is **the colleague of mine** that I told you about.",
              ru: "Это *мой коллега*, о котором я тебе говорил.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Местоимения</em> <strong>this</strong> <em>и</em> <strong>that</strong>{" "}
          <em>в разговорном английском выступают в роли наречий степени:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We didn’t know it was **that expensive**.",
              ru: "Мы не знали, что это *так дорого. (дорого - как? в какой степени?)*",
            },
            {
              en: "I am not used to getting up **this early**.",
              ru: "Я не привык вставать *так рано. (рано - как? в какой степени?)*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В начале вопроса <strong>whoever</strong> и <strong>whatever</strong> могут выражать
          удивление или раздражение. При выборе из нескольких вариантов обычно спрашивают с{" "}
          <strong>which</strong>. <strong>Whichever</strong> часто означает «любой из вариантов».
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Which** one should I choose?",
              ru: "*Какой* из них мне выбрать?",
            },
            {
              en: "**Whatever** are you talking about?",
              ru: "О *чем* это ты говоришь?",
            },
            {
              en: "**Whoever** told you that?",
              ru: "*Кто* же тебе такое сказал?",
            },
            {
              en: "Choose **whichever** school suits the children best.",
              ru: "Выберите любую школу, которая лучше всего подходит детям.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите следующие предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я ушиб спину.", en: "{{I have hurt my back.}}" },
            { ru: "Пожалуйста, закрой глаза.", en: "{{Close your eyes, please.}}" },
            {
              ru: "Она положила руки на стол.",
              en: "{{She put her hands on the table.}}",
            },
            { ru: "Они выстрелили ему в ногу.", en: "{{They shot him in the leg.}}" },
            {
              ru: "Он ударил человека по носу.",
              en: "{{He hit the man on the nose.}}",
            },
            {
              ru: "Ты встретил там кого-либо из моих друзей?",
              en: "{{Did you meet any friends of mine there?}}",
            },
            {
              ru: "Я думаю, они твои соседи.",
              en: "{{I think they are neighbours of yours.}}",
            },
            {
              ru: "Почему ты встал так поздно?",
              en: "{{Why did you get up that late?}}",
            },
            {
              ru: "Я не знал, что это так легко.",
              en: "{{I didn’t know it was this easy.}}",
            },
            {
              ru: "И для чего мы это будем использовать?",
              en: "{{Whatever shall we use it for?}}",
            },
            {
              ru: "И кто бы стал такое делать?",
              en: "{{Whoever would do such a thing?}}",
            },
            {
              ru: "Какие часы мне выбрать, цифровые или те золотые?",
              en: "{{Which watch should I choose, the digital one or that gold one?}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
