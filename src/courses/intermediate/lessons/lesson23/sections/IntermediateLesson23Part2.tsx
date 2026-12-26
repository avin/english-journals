import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson23Part2() {
  return (
    <>
      <h2>УРОК 23. ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения следующими существительными:</p>
          <p>
            1. capital　2. inhabitants　3. outskirts　4. one-way street　5. centre　6. slums　7.
            side-street　8. suburbs　9. department-store　10. town hall　11. zoo　12. thoroughfare
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Люди с более высокими доходами переезжают в пригород.",
                en: "People with higher incomes are moving to the {{suburbs}}.",
              },
              {
                ru: "Как люди могут жить в таких трущобах?",
                en: "How can people live in such {{slums}}?",
              },
              {
                ru: "Какая столица Швейцарии?",
                en: "What is the {{capital}} of Switzerland?",
              },
              {
                ru: "На окраинах больше деревьев и полей.",
                en: "In the {{outskirts}} there are more trees and fields.",
              },
              {
                ru: "Вор побежал по боковой улице.",
                en: "The thief ran down a {{side-street}}.",
              },
              {
                ru: "Сколько жителей в Киеве?",
                en: "How many {{inhabitants}} are there in Kyiv?",
              },
              {
                ru: "На главных магистралях движение было совершенно блокировано.",
                en: "In the main {{thoroughfares}} the traffic got completely stuck.",
              },
              {
                ru: "В нашем зоопарке находятся две черные пантеры.",
                en: "In our {{zoo}} there are two black panthers.",
              },
              {
                ru: "Я должен отнести этот документ в ратушу.",
                en: "I have to take this paper to the {{town hall}}.",
              },
              {
                ru: "Центр - самая старая часть города.",
                en: "The {{centre}} is the oldest part of the town.",
              },
              {
                ru: "(Эти) большие универмаги продают почти всё, что Вам могло бы захотеться иметь.",
                en: "The large {{department-stores}} sell almost anything you might want to have.",
              },
              {
                ru: "На эту улицу с односторонним движением вы должны заехать с другой стороны.",
                en: "You have to enter this {{one-way street}} from the opposite direction.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Дополните английские предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Лучше всего попасть туда можно пешком.",
                en: "The best way to get there is {{on foot}}.",
              },
              {
                ru: "Ты не можешь позволить, чтобы этот ребенок переходил улицу без помощи.",
                en: "You cannot let this child {{cross}} the street without help.",
              },
              {
                ru: "Наш город индустриальный.",
                en: "Ours is an {{industrial}} town.",
              },
              { ru: "Здесь стоянка запрещена.", en: "Parking is {{forbidden}} here." },
              { ru: "Улицы были пустынны.", en: "The streets were {{deserted}}." },
              { ru: "Ты накормил кошек?", en: "Have you {{fed}} the cats?" },
              {
                ru: "Для меня это слишком многолюдное место.",
                en: "This is too {{crowded}} a place for me.",
              },
              {
                ru: "(Этот) ребенок очень хорошо умеет рисовать.",
                en: "The child can {{draw}} very well.",
              },
              {
                ru: "Ратуша - очень впечатляющее здание.",
                en: "The town hall is an {{impressive}} building.",
              },
              { ru: "Она ничего не разбила.", en: "She hasn’t {{broken}} anything." },
              {
                ru: "Это слишком ужасно, чтобы выразить словами.",
                en: "This is too {{horrible}} for words.",
              },
              { ru: "Когда она выехала?", en: "When did she {{depart}}?" },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В очередном упражнении повторим употребление будущего времени, а также будущего в
          прошедшем. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я вышлю это сегодня во второй половине дня.",
              en: "{{I will mail it this afternoon.}}",
            },
            {
              ru: "Мы не остановимся, пока не закончим это.",
              en: "{{We will not stop before we have finished this.}}",
            },
            {
              ru: "Они тоже будут присутствовать?",
              en: "{{Will they be present too?}}",
            },
            {
              ru: "Он уступит, если Вы будете настойчиво просить.",
              en: "{{He will yield if you keep asking.}}",
            },
            {
              ru: "(Этот) заключенный завтра будет освобожден.",
              en: "{{The prisoner will be released tomorrow.}}",
            },
            {
              ru: "Я буду рад присутствовать на вашей свадьбе.",
              en: "{{I will be glad to attend your wedding.}}",
            },
            {
              ru: "Я разведусь с ней, как только смогу.",
              en: "{{I will divorce her as soon as I can.}}",
            },
            { ru: "Она унаследует все.", en: "{{She will inherit everything.}}" },
            { ru: "Ты позволишь это?", en: "{{Will you permit it?}}" },
            {
              ru: "Я предположил, что они выедут днем позже.",
              en: "{{I supposed they would leave one day later.}}",
            },
            {
              ru: "Он написал, что останется на неделю.",
              en: "{{He wrote that he would stay for a week.}}",
            },
            {
              ru: "Мы не думали, что они заметят.",
              en: "{{We didn’t think they would notice.}}",
            },
            {
              ru: "Мы были проинформированы о том, что это будет решено до полуночи.",
              en: "{{We were informed that it would be decided before midnight.}}",
            },
            {
              ru: "Нам было сказано, что мы получим необходимые инструменты.",
              en: "{{We were told we would be given the necessary tools.}}",
            },
            {
              ru: "Моя тетя сказала, что присмотрит за детьми.",
              en: "{{My aunt said she would look after the children.}}",
            },
            {
              ru: "Я была уверена, что он это вернет.",
              en: "{{I was sure he would give it back.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучите новые слова. Читайте их вслух, знакомясь с переводом:</p>
        <VocabList
          items={[
            { en: "pile", ru: "пачка, связка, куча" },
            { en: "printed matter", ru: "(печатные) издания, бланки, формуляры" },
            { en: "overdraft", ru: "превышение банковского кредита" },
            { en: "correspondence", ru: "корреспонденция" },
            { en: "parcel", ru: "пакет, сверток" },
            { en: "rate of exchange", ru: "курс обмена (валют)" },
            { en: "debt", ru: "долг" },
            { en: "delivery", ru: "доставка, вручение" },
            { en: "surcharge", ru: "доплата" },
            { en: "transaction", ru: "сделка" },
            { en: "list", ru: "список" },
            { en: "statement", ru: "бюллетень, справка о состоянии счета" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим их в другой последовательности:</p>
        <VocabList
          items={[
            { en: "list", ru: "список" },
            { en: "correspondence", ru: "корреспонденция" },
            { en: "debt", ru: "долг" },
            { en: "overdraft", ru: "превышение банковского кредита" },
            { en: "statement", ru: "бюллетень, справка о состоянии счета" },
            { en: "parcel", ru: "пакет, сверток" },
            { en: "printed matter", ru: "(печатные) издания, бланки, формуляры" },
            { en: "surcharge", ru: "доплата" },
            { en: "rate of exchange", ru: "курс обмена (валют)" },
            { en: "transaction", ru: "сделка" },
            { en: "pile", ru: "пачка, связка, куча" },
            { en: "delivery", ru: "доставка, вручение" },
          ]}
        />
      </Group>
      <Group>
        <p>Внимательно прочтите предложения, в которых употребляются новые слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "There is one delivery a day.", ru: "Одна доставка в день." },
            {
              en: "There is a pile of wood behind the house.",
              ru: "За домом куча дров.",
            },
            {
              en: "Sometimes the addressee has to pay a surcharge.",
              ru: "Иногда адресату приходится делать доплату.",
            },
            {
              en: "My bank sends a statement every fortnight.",
              ru: "Мой банк высылает справку о состоянии счета каждые две недели.",
            },
            {
              en: "We speak of an overdraft when you have to withdraw more money than you have in your account.",
              ru: "Мы говорим о превышении банковского кредита, когда тебе нужно снять больше денег, чем у тебя на счете.",
            },
            {
              en: "Please give me that list of addresses.",
              ru: "Дайте мне, пожалуйста, тот список адресов.",
            },
            {
              en: "She could hardly wait to open that parcel.",
              ru: "Ей не терпелось открыть тот сверток.",
            },
            {
              en: "We need another employee to take care of our correspondence.",
              ru: "Нам нужен еще один работник, который занялся бы нашей корреспонденцией.",
            },
            {
              en: "The rate of exchange is favourable now.",
              ru: "Курс обмена валют сейчас выгоден.",
            },
            {
              en: "There is still a large debt to be paid.",
              ru: "Большой долг всё еще нужно уплатить.",
            },
            {
              en: "It is cheaper to send it as printed matter.",
              ru: "Дешевле выслать это как печатные издания.",
            },
            {
              en: "There have been many transactions during this week.",
              ru: "На этой неделе было много сделок.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В списке имен не было моего (имени).",
              en: "The {{list}} of names did not include mine.",
            },
            {
              ru: "Те сделки имели место в январе.",
              en: "Those {{transactions}} took place in January.",
            },
            {
              ru: "Какой сейчас курс обмена (валют)?",
              en: "What is the present {{rate of exchange}}?",
            },
            {
              ru: "Значительная часть нашей корреспонденции на французском языке.",
              en: "Much of our {{correspondence}} is in French.",
            },
            {
              ru: "Все его долги уплачены.",
              en: "His {{debts}} have all been paid.",
            },
            {
              ru: "Газеты могут быть высланы как печатные издания.",
              en: "Newspapers can be sent as {{printed matter}}.",
            },
            {
              ru: "На моем столе лежала огромная пачка писем.",
              en: "An enormous {{pile}} of letters lay on my desk.",
            },
            {
              ru: "Когда ты получил предыдущую справку о состоянии счета?",
              en: "When did you get the previous statement?",
            },
            {
              ru: "Знаешь ли ты, что содержит тот пакет?",
              en: "Do you know what that parcel contains?",
            },
            {
              ru: "Сегодняшняя справка о состоянии счета показывает превышение банковского кредита.",
              en: "Today’s statement shows an overdraft.",
            },
            {
              ru: "Мне жаль, что Вам пришлось сделать доплату.",
              en: "I’m sorry you had to pay a surcharge.",
            },
            {
              ru: "Я уверен, что его письмо будет в следующей доставке.",
              en: "I’m sure his letter will be in the next delivery.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучите еще одну группу новых слов, обращая внимание на произношение и перевод:</p>
        <VocabList
          items={[
            {
              en: "understamped",
              ru: "о конверте: не содержащий достаточного количества почтовых марок",
            },
            { en: "to hesitate", ru: "колебаться, сомневаться" },
            { en: "owing to", ru: "по причине, благодаря" },
            { en: "by cheque", ru: "(платить) чеком" },
            { en: "to contact", ru: "контактировать" },
            { en: "confidential", ru: "тайный, доверительный, конфиденциальный" },
            { en: "to list", ru: "вносить в список, перечислять" },
            { en: "confident", ru: "уверенный" },
            { en: "to owe", ru: "быть должным (что-то, кому-то)" },
            { en: "hesitant", ru: "нерешительный" },
            { en: "to pile up", ru: "накапливать, складывать (в кипу)" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите громко вслух предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This statement lists last month’s transactions.",
              ru: "Эта справка о состоянии счета перечисляет сделки за прошлый месяц.",
            },
            {
              en: "Owing to the strike your letter did not arrive in time.",
              ru: "Из-за забастовки твое письмо не пришло вовремя.",
            },
            {
              en: "Our correspondence has been piling up for weeks.",
              ru: "Наша корреспонденция накапливается уже несколько недель.",
            },
            {
              en: "We are confident that you will soon find a job.",
              ru: "Мы уверены, что скоро Вы найдете работу.",
            },
            {
              en: "I suppose I can pay by cheque?",
              ru: "Я предполагаю, что могу заплатить чеком?",
            },
            {
              en: "He accepted the present in a very hesitant way.",
              ru: "Он принял подарок очень нерешительно.",
            },
            {
              en: "Take care that the envelope is not understamped.",
              ru: "Позаботься, чтобы на конверте было достаточно марок.",
            },
            {
              en: "A debt is something that you owe to somebody.",
              ru: "Долг - это что-то, что Вы должны кому-то (вернуть).",
            },
            {
              en: "Contact me as soon as you get this information.",
              ru: "Вступи в контакт со мной, как только ты получишь эту информацию.",
            },
            {
              en: "Don’t hesitate to tell me everything you know.",
              ru: "Без колебаний расскажи мне все, что знаешь.",
            },
            {
              en: "I want you to remember that all this is confidential.",
              ru: "Я хочу, чтобы ты помнил, что всё это конфиденциально.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь вставьте в английские предложения недостающие слова:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты знаешь, где можно со мной связаться.",
              en: "You know where you can {{contact}} me.",
            },
            { ru: "Сколько я тебе должен?", en: "How much do I {{owe}} you?" },
            {
              ru: "Письма, которые не содержат необходимого количества марок, будут возвращены.",
              en: "{{Understamped}} letters will be returned.",
            },
            {
              ru: "Его нерешительное поведение привлекло наше внимание.",
              en: "His {{hesitant}} behaviour drew our attention.",
            },
            {
              ru: "Это отложено из-за погоды.",
              en: "It has been postponed {{owing}} to the weather.",
            },
            {
              ru: "Можете заплатить наличными или чеком.",
              en: "You can pay cash or {{by cheque}}.",
            },
            {
              ru: "(Эта) газета перечисляет много домов, которые выставлены на продажу.",
              en: "The newspaper {{lists}} a number of houses that are for sale.",
            },
            {
              ru: "Не говори никому: это конфиденциально.",
              en: "Don’t tell anybody: it’s {{confidential}}.",
            },
            {
              ru: "Они без колебаний присоединились к нам за столом.",
              en: "They did not {{hesitate}} to join us at the table.",
            },
            {
              ru: "Они уверены, что достигнут успеха.",
              en: "They are {{confident}} they will succeed.",
            },
            {
              ru: "Их приходится складывать у стены.",
              en: "They have to be {{piled up}} against the wall.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          После некоторых глаголов употребление отглагольного существительного или инфинитива с
          частицей <b>to</b> несколько изменяет смысл предложения. С некоторыми глаголами герундий
          часто обозначает общее предпочтение, а инфинитив может относиться к конкретной ситуации;
          возможны оба варианта.
        </p>

        <p>Примеры предложений.</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **like** __reading__.",
              ru: "Мне нравится читать.",
            },
            {
              en: "I **would like** __to go__ now.",
              ru: "Я хотел бы сейчас идти.",
            },
            {
              en: "He **prefers** __walking__ to sitting in a bus.",
              ru: "Он предпочитает ходить пешком вместо того, чтобы сидеть в автобусе.",
            },
            {
              en: "Please go now, he **prefers** __to be__ alone.",
              ru: "Пожалуйста, сейчас уйдите, он предпочитает быть один.",
            },
            {
              en: "She **loves** __going__ to the cinema.",
              ru: "Она любит ходить в кино.",
            },
            {
              en: "She **would love** __to see__ your room.",
              ru: "Она очень хотела бы увидеть твою комнату.",
            },
            {
              en: "I **hate** __having__ to wait.",
              ru: "Я ненавижу, когда приходится ждать.",
            },
            {
              en: "I **hate** __to disappoint__ you but he’s no longer here.",
              ru: "Мне очень жаль, что я тебя разочарую, но его здесь уже нет.",
            },
            {
              en: "It’s **no use** __talking__ to somebody who doesn’t want to listen.",
              ru: "Нет смысла разговаривать с тем, кто не хочет слушать.",
            },
            {
              en: "It’s **no use** __reading__ the letter again; you know what is in it.",
              ru: "Нет смысла читать письмо снова; ты знаешь, что в нем.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <i>
            Вы, конечно же, помните, что после глаголов <b>to need, to want</b> инфинитив
            употребляется с частицей <b>to</b>, например:
          </i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **wants** __to see__ you.",
              ru: "Она хочет Вас видеть.",
            },
            {
              en: "She **needs** __to sleep__ eight hours a night.",
              ru: "Ей необходимо спать восемь часов каждую ночь.",
            },
          ]}
        />

        <p>
          <i>
            Те же самые глаголы в сочетании с отглагольными существительными придают предложению{" "}
            <b>страдательное</b> значение. Вариант с <b>want</b> встречается в британской речи.
            Обычная форма — с <b>need</b>:
          </i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The cupboard **wants** __cleaning__.",
              ru: "(Этот) шкаф нуждается в чистке.",
            },
            {
              en: "The grass **needs** __cutting__.",
              ru: "Трава нуждается в стрижке.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <i>
            Когда глагол <b>to try</b> используется в значении «<b>пытаться, пробовать</b>», то
            после него употребляется <b>инфинитив</b> с частицей <b>to</b>, например:
          </i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We **tried** __to reach__ the other side of the street.",
              ru: "Мы пытались перейти на другую сторону улицы.",
            },
          ]}
        />

        <p>
          <i>
            Когда глагол <b>to try</b> употребляется в значении «<b>проводить эксперимент</b>», то
            после него следует <b>отглагольное существительное</b>, например:
          </i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **tried** __drinking__ a glass of hot milk before going to bed and it helped him to fall asleep.",
              ru: "Он попробовал выпить перед сном стакан горячего молока, и это помогло ему уснуть.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомимся с несколькими выражениями, которые часто применяются в повседневной речи.
          Прочтите их вслух:
        </p>
        <VocabList
          items={[
            { en: "Drop me a line, will you?", ru: "Напиши мне, хорошо?" },
            { en: "Do you have a phone?", ru: "У тебя есть телефон?" },
            { en: "Someone is on the phone for you.", ru: "Кто-то ждет тебя у телефона." },
            { en: "Hold on a minute.", ru: "Подожди минуту." },
            { en: "What is your home number?", ru: "Какой твой домашний номер?" },
            { en: "He hung up.", ru: "Он положил трубку." },
            { en: "Leave me alone.", ru: "Оставь меня в покое." },
          ]}
        />
      </Group>
      <Group>
        <p>В этом упражнении мы повторим материал всего урока. Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я хотел бы говорить с ним сейчас, я не могу ждать.",
              en: "{{I would like to speak to him now, I can’t wait.}}",
            },
            {
              ru: "Мой сын хочет изучать испанский язык.",
              en: "{{My son wants to learn Spanish.}}",
            },
            {
              ru: "Какое-то время она пробовала писать стихи, но это было не то, чем она действительно хотела заниматься.",
              en: "{{She tried writing poems for some time, but it was not what she really wanted to do.}}",
            },
            {
              ru: "Она взорвалась плачем, когда ей об этом сказали.",
              en: "{{She burst out crying when they told her about it.}}",
            },
            {
              ru: "Мой отец намеревается лишить меня наследства по какой-то причине.",
              en: "{{My father intends to disinherit/disinheriting me for some reason or other.}}",
            },
            {
              ru: "Им нравится путешествовать за границу.",
              en: "{{They like travelling abroad.}}",
            },
            {
              ru: "(Этот) автомобиль нуждается в мойке.",
              en: "{{The car needs washing.}}",
            },
            {
              ru: "Он пытался поднять стол, но он был слишком тяжелым.",
              en: "{{He tried to lift the table but it was too heavy.}}",
            },
            {
              ru: "Мне неприятно говорить тебе об этом, но они хотят, чтобы ты сейчас ушел.",
              en: "{{I hate to say this to you but they want you to leave now.}}",
            },
            { ru: "Пол нуждается в протирке.", en: "{{The floor needs mopping.}}" },
            {
              ru: "Нет смысла прятаться: они тебя уже видели.",
              en: "{{It’s no use hiding: they have already seen you.}}",
            },
            {
              ru: "Тот учитель ненавидит, когда ему приходится говорить что-то дважды.",
              en: "{{That teacher hates having to say things twice.}}",
            },
            {
              ru: "Нет смысла об этом говорить.",
              en: "{{It’s no use talking about it.}}",
            },
            {
              ru: "Твои ногти нуждаются в стрижке.",
              en: "{{Your fingernails need cutting.}}",
            },
            {
              ru: "(Это) Невероятно прочесть в газете, что ты умер!",
              en: "{{Fancy reading in the paper that you have died!}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух группы слов:</p>
        <p>
          postcard　-　owe　-　enclose　-　postage　-　home
          <br />
          return　-　surcharge　-　first　-　burn　-　learn
          <br />
          mail　-　dictate　-　exchange　-　statement　-　rate
          <br />
          hesitant　-　debt　-　register　-　envelope　-　cheque
        </p>
      </Group>
    </>
  );
}
