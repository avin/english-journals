import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson26Part1() {
  return (
    <>
      <h2>УРОК 26. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения одним из следующих слов:</p>
          <p>
            1. frost　2. ditch　3. rainbow　4. thunder　5. distance　6. shelter　7. twilight　8.
            sunset　9. heatwaves　10. hailstones　11. dawn　12. lightning
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Расстояние между нашими домами довольно небольшое.",
                en: "The {{distance}} between our houses is quite short.",
              },
              {
                ru: "В дом рядом с нашим ударила молния.",
                en: "The house next to ours was struck by {{lightning}}.",
              },
              {
                ru: "В этой канаве почти нет воды.",
                en: "There is hardly any water in this {{ditch}}.",
              },
              {
                ru: "Это самые большие градины из тех, которые я когда-либо видел.",
                en: "These are the biggest {{hailstones}} I’ve ever seen.",
              },
              {
                ru: "В тропических странах вскоре после захода солнца темно.",
                en: "In tropical countries it is dark soon after {{sunset}}.",
              },
              {
                ru: "После грозы на небе появилась прекрасная радуга.",
                en: "After the thunderstorm there was a beautiful {{rainbow}} in the sky.",
              },
              {
                ru: "Сильный дождь заставил нас бежать в укрытие.",
                en: "The heavy rain made us run for {{shelter}}.",
              },
              {
                ru: "Прошлой зимой не было сильных морозов.",
                en: "There wasn’t much {{frost}} last winter.",
              },
              {
                ru: "Мы проснулись перед рассветом.",
                en: "We woke up before {{dawn}}.",
              },
              { ru: "Он испугался грома.", en: "The {{thunder}} frightened him." },
              {
                ru: "Периоды сильной жары нечасто бывают в этой стране.",
                en: "We don’t get many {{heatwaves}} in this country.",
              },
              {
                ru: "В сумерках мне было трудно разглядеть дорогу (досл.: куда я шел).",
                en: "In the {{twilight}} it was difficult for me to see where I was going.",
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
                ru: "Период морозов казался бесконечным.",
                en: "The period of frost seemed {{endless}}.",
              },
              { ru: "Я дрожал от холода.", en: "I {{shivered}} with cold." },
              {
                ru: "Их забрали в промозглое зимнее утро.",
                en: "They were taken away on a {{raw}} winter morning.",
              },
              {
                ru: "Возле океана климат мягкий.",
                en: "Near the ocean the climate is {{mild}}.",
              },
              {
                ru: "Много пожилых людей умирает в периоды сильной жары.",
                en: "Many older people {{die}} during heatwaves.",
              },
              {
                ru: "Хмурая погода удерживалась много недель.",
                en: "The weather stayed {{gloomy}} for weeks.",
              },
              {
                ru: "Мороз повредил молодое растение.",
                en: "The frost {{damaged}} the young plant.",
              },
              {
                ru: "Прохладный ветер был очень желанным.",
                en: "The {{cool}} breeze was very welcome.",
              },
              {
                ru: "Эти животные страдают от жары.",
                en: "These animals {{suffer}} in the heat.",
              },
              {
                ru: "Погода по-прежнему неустойчивая.",
                en: "The weather is still {{unsettled}}.",
              },
              {
                ru: "Кажется, будет прекрасный день.",
                en: "It {{seems}} it’s going to be a fine day.",
              },
              {
                ru: "Никто не вышел на пронизывающий холод.",
                en: "Nobody went out into the {{piercing}} cold.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В грамматическом упражнении повторим употребление некоторых союзов и наречий. Переведите
          на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Дай мне знать, когда будешь готов.",
              en: "{{Let me know when you are ready.}}",
            },
            {
              ru: "Гостям предложили выпить, когда они приехали.",
              en: "{{The guests were offered a drink when they arrived.}}",
            },
            {
              ru: "Пожалуйста, напиши мне несколько слов, когда туда приедешь.",
              en: "{{Please drop me a line when you get there.}}",
            },
            {
              ru: "Если будешь больше стараться, то можешь преуспеть.",
              en: "{{If you try harder you may succeed.}}",
            },
            {
              ru: "Если сейчас слишком поздно, то я, возможно, вернусь завтра.",
              en: "{{If it is too late now I might come back tomorrow.}}",
            },
            {
              ru: "Когда закончишь, то тебе заплатят.",
              en: "{{When you have finished you will be paid.}}",
            },
            {
              ru: "Если я это найду, то верну тебе.",
              en: "{{If I find it I will return it to you.}}",
            },
            {
              ru: "Не создавай шума, когда будешь выходить.",
              en: "{{Make no noise when you leave.}}",
            },
            { ru: "Какая она рассеянная!", en: "{{How absent-minded she is!}}" },
            {
              ru: "Как щедры эти люди!",
              en: "{{How generous these people are!}}",
            },
            {
              ru: "Как сильно шел снег, когда мы выехали в Киев!",
              en: "{{How hard it snowed when we left for Kyiv!}}",
            },
            {
              ru: "Как мы работали, чтобы исправить повреждение!",
              en: "{{How we worked to repair the damage!}}",
            },
            { ru: "Какие дорогие это часы!", en: "{{How expensive a watch this is!}}" },
            {
              ru: "Какая она дотошная женщина!",
              en: "{{How meddlesome a woman she is!}}",
            },
            { ru: "Какой глупый это был вопрос!", en: "{{How foolish a question that was!}}" },
            {
              ru: "Какая это спокойная деревня!",
              en: "{{How peaceful a village this is!}}",
            },
            {
              ru: "Совершена еще одна серьезная ошибка.",
              en: "{{Another bad mistake has been made.}}",
            },
            {
              ru: "Я не могу писать этой ручкой; дай мне другую.",
              en: "{{I can’t write with this pen; give me another one.}}",
            },
            {
              ru: "Мы останемся еще на неделю.",
              en: "{{We will stay for another week.}}",
            },
            {
              ru: "С прошлого месяца я работаю в другом офисе.",
              en: "{{I have worked at another office since last month.}}",
            },
            {
              ru: "Какой скучной была эта речь!",
              en: "{{How boring a speech that was!}}",
            },
            {
              ru: "Вскоре будет другая возможность.",
              en: "{{There will be another opportunity soon.}}",
            },
            {
              ru: "Ему нужна другая пара очков.",
              en: "{{He needs another pair of glasses.}}",
            },
            {
              ru: "Как они ликовали, когда узнали новости!",
              en: "{{How they cheered when they got the news!}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь представляем новые слова. Читайте их вслух:</p>
        <VocabList
          items={[
            { en: "apology", ru: "извинения" },
            { en: "nerves", ru: "нервы" },
            { en: "reassurance", ru: "облегчение, успокоение" },
            { en: "chat", ru: "дружеский разговор, беседа" },
            { en: "error", ru: "ошибка" },
            { en: "vanity", ru: "тщеславие" },
            { en: "march", ru: "марш, поход, переход" },
            { en: "doormat", ru: "половик (для вытирания ног)" },
            { en: "insult", ru: "обида, оскорбление" },
            { en: "mood", ru: "настроение" },
            { en: "gossip", ru: "сплетня, сплетни" },
            { en: "to have the nerve", ru: "иметь наглость (дерзость)" },
            { en: "to lose one’s nerve", ru: "терять уверенность, трусить" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "insult", ru: "обида, оскорбление" },
            { en: "chat", ru: "дружеский разговор, беседа" },
            { en: "mood", ru: "настроение" },
            { en: "reassurance", ru: "облегчение, успокоение" },
            { en: "error", ru: "ошибка" },
            { en: "apology", ru: "извинения" },
            { en: "gossip", ru: "сплетня, сплетни" },
            { en: "vanity", ru: "тщеславие" },
            { en: "march", ru: "марш, поход, переход" },
            { en: "doormat", ru: "половик (для вытирания ног)" },
            { en: "nerves", ru: "нервы" },
            { en: "to have the nerve", ru: "иметь наглость (дерзость)" },
            { en: "to lose one’s nerve", ru: "терять уверенность, трусить" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. Читайте громко и старательно, обращая внимание на
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The **nerves** have not been damaged.",
              ru: "Нервы не были повреждены.",
            },
            {
              en: "Her **vanity** is beyond words.",
              ru: "Ее тщеславие невозможно выразить словами.",
            },
            {
              en: "There’s a letter on the **doormat**.",
              ru: "На половике (есть) письмо.",
            },
            {
              en: "I consider it an **insult**.",
              ru: "Я считаю это оскорблением.",
            },
            {
              en: "She accepts your **apology**.",
              ru: "Она принимает ваши извинения.",
            },
            {
              en: "It was quite a **reassurance** to see him in good health.",
              ru: "Было большим облегчением увидеть его в добром здравии.",
            },
            {
              en: "We stopped in the street for a brief **chat**.",
              ru: "Мы остановились на улице для короткой беседы.",
            },
            {
              en: "My **moods** are affected by music.",
              ru: "Музыка влияет на мое настроение.",
            },
            {
              en: "It is a grave **error** to think that.",
              ru: "Думать так — большая ошибка.",
            },
            {
              en: "He didn’t **have the nerve** to say anything.",
              ru: "Ему не хватило дерзости что-нибудь сказать.",
            },
            {
              en: "Don’t listen to all this **gossip**.",
              ru: "Не слушай всех этих сплетен.",
            },
            {
              en: "We still had a long **march** ahead of us.",
              ru: "Перед нами был еще длинный переход.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Услышав те слова, он потерял уверенность.",
              en: "Hearing those words made him lose his {{nerve}}.",
            },
            {
              ru: "Я должен перед тобой извиниться (досл.: должен тебе извинения).",
              en: "I owe you an {{apology}}.",
            },
            {
              ru: "Назвать его вором было наихудшим оскорблением.",
              en: "Calling him a thief was the worst {{insult}} of all.",
            },
            {
              ru: "У нас состоялся длинный и приятный телефонный разговор.",
              en: "We had a nice long {{chat}} over the telephone.",
            },
            {
              ru: "Это меня не очень успокоило.",
              en: "I didn’t get much {{reassurance}} from that.",
            },
            {
              ru: "В этом нет опечаток.",
              en: "There are no printing {{errors}} in it.",
            },
            {
              ru: "Для этого Вы должны иметь крепкие нервы.",
              en: "You have to have strong {{nerves}} for that.",
            },
            {
              ru: "Собака спала на половике.",
              en: "The dog lay sleeping on the {{doormat}}.",
            },
            {
              ru: "Он находится в одном из самых худших своих настроений.",
              en: "He is in one of his worst {{moods}}.",
            },
            {
              ru: "Удивительно, как быстро распространяются сплетни.",
              en: "It is amazing how fast {{gossip}} spreads.",
            },
            {
              ru: "Только немногие из нас не закончили марш.",
              en: "Only a few of us did not finish the {{march}}.",
            },
            {
              ru: "Такое тщеславие трудно понять.",
              en: "Such {{vanity}} is hard to understand.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь последняя порция новых слов. Читайте их громко вслух, обращайте внимание на
          перевод:
        </p>
        <VocabList
          items={[
            { en: "on tiptoe", ru: "на цыпочках, украдкой" },
            { en: "to acknowledge", ru: "сознавать, признавать" },
            { en: "actually", ru: "фактически, на самом деле" },
            { en: "to march", ru: "маршировать" },
            { en: "vain", ru: "тщетный, напрасный, тщеславный" },
            { en: "to apologize", ru: "извиняться" },
            { en: "delicate", ru: "деликатный, нежный" },
            { en: "to insult", ru: "обижать, оскорблять" },
            { en: "shy", ru: "несмелый, застенчивый" },
            { en: "to reassure", ru: "успокаивать, утешать" },
            { en: "adequate", ru: "адекватный, соответствующий" },
            { en: "to wipe", ru: "вытирать" },
          ]}
        />
      </Group>
      <Group>
        <p>А вот примеры использования этих слов в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I tried to **reassure** her.",
              ru: "Я пытался ее успокоить.",
            },
            {
              en: "Those **vain** girls only think of beautiful clothes.",
              ru: "Те тщеславные девушки думают только о красивой одежде.",
            },
            {
              en: "Be careful not **to insult** these people.",
              ru: "Будь осторожен, чтобы не обидеть этих людей.",
            },
            {
              en: "You should keep out of the sun with that **delicate** skin of yours.",
              ru: "Ты должен избегать солнца со своей нежной кожей.",
            },
            {
              en: "Soldiers were **marching** through the streets.",
              ru: "По улицам маршировали солдаты.",
            },
            {
              en: "I have to **acknowledge** that I was wrong.",
              ru: "Должен признать, что я ошибался.",
            },
            {
              en: "What a **shy** child she is!",
              ru: "Какой она застенчивый ребенок!",
            },
            {
              en: "They walked on **tiptoe** to avoid making any sound.",
              ru: "Они шли на цыпочках, чтобы не шуметь (досл.: издавать никаких звуков).",
            },
            {
              en: "Yes, I said that, but **actually** I’m not sure.",
              ru: "Да, я это сказал, но на самом деле я не уверен.",
            },
            {
              en: "We have an **adequate** supply of these.",
              ru: "У нас есть соответствующий запас этого.",
            },
            {
              en: "Wipe your feet on the **doormat**.",
              ru: "Вытри ноги о половик.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вытри свои руки тем полотенцем вон там.",
              en: "{{Wipe}} your hands on that towel over there.",
            },
            {
              ru: "Будут приняты соответствующие меры.",
              en: "{{Adequate}} measures will be taken.",
            },
            {
              ru: "Благодарю, но на самом деле я пришел за чем-то другим.",
              en: "Thank you, but {{actually}} I came for something else.",
            },
            {
              ru: "Хочешь ли ты признать свои ошибки?",
              en: "Are you willing to {{acknowledge}} your mistakes?",
            },
            {
              ru: "Этот застенчивый ребенок спрятал свое лицо в платье своей мамы.",
              en: "The {{shy}} child hid their face in their mother’s dress.",
            },
            {
              ru: "Большую часть пути мы прошли маршем ночью.",
              en: "We {{marched}} most of the distance at night.",
            },
            {
              ru: "Родители ходили на цыпочках, чтобы не разбудить ребенка.",
              en: "The parents walked {{on tiptoe}} in order not to wake up the child.",
            },
            {
              ru: "Мы должны обсудить несколько деликатных дел.",
              en: "We have some {{delicate}} matters to discuss.",
            },
            {
              ru: "Он предпринял напрасную попытку добраться до тонущего человека.",
              en: "He made a {{vain}} attempt to reach the drowning man.",
            },
            {
              ru: "Я не знаю, почему я должен извиняться перед тобой.",
              en: "I don’t know why I should {{apologize}} to you.",
            },
            {
              ru: "Я надеюсь, что мне удалось тебя успокоить.",
              en: "I hope I have been able to {{reassure}} you.",
            },
            {
              ru: "Не позволяй, чтобы тебя обижали таким образом.",
              en: "Don’t let yourself be {{insulted}} like that.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вопросительные и отрицательные предложения, которые относятся к глаголу{" "}
          <strong>to have</strong>, если он используется в значении, отличном от{" "}
          <em>обладать, иметь</em>, образуются при помощи вспомогательного глагола{" "}
          <strong>to do</strong>.
        </p>
        <p>Примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Did** you **have** any letters this morning?",
              ru: "Получил ли ты утром какие-нибудь письма?",
            },
            {
              en: "They **didn’t have** a good time, did they?",
              ru: "Они плохо провели время, не так ли?",
            },
            {
              en: "He **doesn’t have** breakfast before seven.",
              ru: "Он не завтракает до семи часов.",
            },
            {
              en: "Do you **have** sugar in your coffee?",
              ru: "Вы кладете сахар в свой кофе?",
            },
            {
              en: "We **didn’t have** any trouble with those people.",
              ru: "У нас не было (досл.: мы не имели) никаких хлопот с теми людьми.",
            },
            {
              en: "Do you **have** any work to do?",
              ru: "У тебя есть какая-нибудь работа, которую нужно сделать?",
            },
            {
              en: "It was late already, so we **didn’t have** another game.",
              ru: "Было уже поздно, поэтому мы не сыграли еще одну игру.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, используя подходящую форму глагола{" "}
          <strong>to have</strong>:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они пообедали со своими родственниками?",
              en: "{{Did they have lunch with their relatives?}}",
            },
            {
              ru: "У тебя были от них какие-нибудь новости?",
              en: "{{Did you have any news from them?}}",
            },
            { ru: "Она не ест соль с яйцом.", en: "{{She doesn’t have salt with her egg.}}" },
            {
              ru: "Были ли у тебя какие-нибудь проблемы с приездом сюда?",
              en: "{{Did you have any trouble getting here?}}",
            },
            {
              ru: "Дети хорошо там провели время?",
              en: "{{Did the children have a good time there?}}",
            },
            {
              ru: "У него не было никаких писем для диктовки.",
              en: "{{He didn’t have any letters to dictate.}}",
            },
            {
              ru: "У тебя не болит голова, правда?",
              en: "{{You don’t have a headache, do you?}}",
            },
            {
              ru: "Я знаю, что она там была, но я не имел удовольствия встретиться с ней.",
              en: "{{I know she was there, but I didn’t have the pleasure of meeting her.}}",
            },
            {
              ru: "Была ли у тебя твоя обычная вечерняя прогулка?",
              en: "{{Did you have your usual evening walk?}}",
            },
            {
              ru: "Я думаю, что у тебя нет лихорадки.",
              en: "{{I don’t think you have a fever.}}",
            },
            {
              ru: "Ты получил моё письмо до отъезда?",
              en: "{{Did you have my letter before you left?}}",
            },
            {
              ru: "После того инцидента у них больше не было (досл.: они не имели) с ним никаких затруднений.",
              en: "{{After that incident they didn’t have any more trouble with him.}}",
            },
            {
              ru: "Они не получили информации вплоть до следующего дня.",
              en: "{{They didn’t have the information until the next day.}}",
            },
            {
              ru: "После обеда ты куришь сигарету?",
              en: "{{Do you have a cigarette after dinner?}}",
            },
          ]}
        />
      </Group>
      <p>
        В грамматическом разделе мы подробно познакомимся с обстоятельственными предложениями и
        используемыми в них союзами.
      </p>
      <Group>
        <p>
          <em>
            Союзы — это слова, которые связывают предложения или другие слова. Если связываемые
            элементы однородны, то связывающие их союзы называют сочинительными.
          </em>
        </p>
        <p>
          <em>
            К таким союзам относятся <strong>and</strong> — и, <strong>but</strong> — но,{" "}
            <strong>nor</strong> — ни, <strong>or</strong> — или.
          </em>
        </p>

        <p>Взгляните на примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **and** I are of the same age.",
              ru: "Он и я одинакового возраста.",
            },
            {
              en: "Either he **or** you will be chosen.",
              ru: "Будет выбран он или ты.",
            },
            {
              en: "He went home **and (but)** I stayed longer.",
              ru: "Он пошел домой, а я остался дольше.",
            },
            {
              en: "I don’t know what it costs **or** where to buy it.",
              ru: "Я не знаю, сколько это стоит и где это можно купить.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Сочинительный союз <strong>for</strong> может вводить объяснение причины —{" "}
            <strong>так как, поскольку, потому что</strong>. Такой <strong>for</strong> характерен
            для книжной речи. В разговоре обычно употребляют <strong>because</strong>. Например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You can’t speak to him, **for** he is not here.",
              ru: "Ты не можешь с ним говорить, так как его тут нет.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите на английский язык предложения, в которых используются сочинительные союзы, а
          также союз <strong>for</strong>:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Им невозможно заплатить, так как не осталось денег.",
              en: "{{They cannot be paid, for there is no money left.}}",
            },
            {
              ru: "Я не могу им позвонить, так как их номера нет в телефонном справочнике.",
              en: "{{I can’t call them, for their number is not listed in the directory.}}",
            },
            {
              ru: "Становилось холодно, а автобус опаздывал.",
              en: "{{It was getting cold and the bus was overdue.}}",
            },
            {
              ru: "Ты и я должны видеться менее часто.",
              en: "{{You and I should see each other less often.}}",
            },
            {
              ru: "Он или ты будете должны за это заплатить.",
              en: "{{Either he or you will have to pay for it.}}",
            },
            {
              ru: "Это положили где-то в другом месте, или ты недостаточно хорошо искал.",
              en: "{{It has been put somewhere else or you haven’t looked well enough.}}",
            },
            {
              ru: "Это трудно, но не опасно.",
              en: "{{It is difficult but it is not dangerous.}}",
            },
            {
              ru: "Она сказала, что времени мало, но она попытается.",
              en: "{{She said there was little time but she would try.}}",
            },
            {
              ru: "Я не могу сказать тебе, когда они ушли, и не могу сказать, куда они пошли.",
              en: "{{I can’t tell you when they left, nor can I tell you where they went.}}",
            },
            {
              ru: "Не важно, что он сделал или что он сказал.",
              en: "{{It doesn’t matter what he did or what he said.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Подчинительный союз соединяет обычно главное предложение с придаточным. Придаточное
            предложение, перед которым стоит такой союз, может стоять впереди главного. Такие союзы,
            в частности, употребляются в обстоятельственных предложениях времени.
          </em>
        </p>

        <p>Внимательно изучите примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It was snowing **when** we arrived.",
              ru: "Падал снег, когда мы приехали.",
            },
            {
              en: "**When** she saw me she crossed the street.",
              ru: "Когда она меня увидела, то перешла на другую сторону улицы.",
            },
            {
              en: "Show it to me **after** you have finished.",
              ru: "Покажи мне это после того, как закончишь.",
            },
            {
              en: "**Before** he left he made a call.",
              ru: "Прежде чем выйти, он позвонил по телефону.",
            },
            {
              en: "Do it **whenever** there is an opportunity.",
              ru: "Делай это всякий раз, когда есть возможность.",
            },
            {
              en: "It has happened twice **since** we met.",
              ru: "Это случилось два раза с тех пор, как мы встретились.",
            },
            {
              en: "My wife got my things ready **while** I shaved.",
              ru: "Моя жена приготовила мои вещи, пока я брился.",
            },
            {
              en: "As I said this I heard the car outside.",
              ru: "Когда я это говорил, то услышал автомобиль на улице.",
            },
            {
              en: "I will wait here **until** he returns.",
              ru: "Я подожду здесь, пока он вернется.",
            },
            {
              en: "Let me know **as soon as** you have it.",
              ru: "Дай мне знать, как только ты получишь это.",
            },
            {
              en: "**Hardly** had I finished **when** they burst out laughing.",
              ru: "Едва я закончил, как они взорвались смехом.",
            },
            {
              en: "**No sooner** had we heard the news **than** we told our neighbours.",
              ru: "Как только мы услышали эти новости, то рассказали соседям.",
            },
          ]}
        />
      </Group>
      <p>
        <em>
          Союзы, состоящие из двух и более слов, называются составными союзами, например:{" "}
          <strong>as soon as, no sooner как только, едва.</strong>
        </em>
      </p>
      <Group>
        <p>Переведите предложения на английский, особое внимание обращая на союзы:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Перед тем, как идти спать, я всегда выпиваю стакан молока.",
              en: "{{I always have a glass of milk before I go to bed.}}",
            },
            {
              ru: "После закрытия магазинов улицы были пустыми.",
              en: "{{After the shops had closed the streets were empty.}}",
            },
            {
              ru: "Мы вышли, когда все (из нас) были готовы.",
              en: "{{When all of us were ready we left.}}",
            },
            {
              ru: "Когда мы шли домой, то говорили об этих новостях.",
              en: "{{As we walked home we talked about the news.}}",
            },
            {
              ru: "Я буду помогать тебе, когда смогу.",
              en: "{{I will help you whenever I can.}}",
            },
            {
              ru: "Много вещей изменилось с тех пор, как закончилась война.",
              en: "{{Many things have changed since the war ended.}}",
            },
            {
              ru: "Врач успокаивал меня, когда перевязывал мою руку.",
              en: "{{The doctor reassured me while he bandaged my arm.}}",
            },
            {
              ru: "Вы должны будете подождать, пока откроются магазины.",
              en: "{{You will have to wait until the shops open.}}",
            },
            {
              ru: "Как только он выздоровел, то снова начал играть в футбол.",
              en: "{{As soon as he recovered he started playing football again.}}",
            },
            {
              ru: "Едва началась война, как мы потеряли большинство наших самолетов.",
              en: "{{Hardly had the war begun when we lost most of our planes.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В обстоятельственных предложениях причины используются союзы{" "}
            <strong>
              because потому что, as как, так как, since так как, поскольку, с тех пор как
            </strong>
            , например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He could not go in **because** the door was locked.",
              ru: "Он не мог войти, потому что дверь была заперта.",
            },
            {
              en: "**As** I had visitors I could not do any work.",
              ru: "Так как у меня были посетители, я не мог работать.",
            },
            {
              en: "**Since** you won’t do it, I will have to do it myself.",
              ru: "Поскольку ты не хочешь это делать, мне придется сделать это самому.",
            },
          ]}
        />
        <p>
          Придаточное с <strong>because</strong> может стоять как перед главным предложением, так и
          после него.
        </p>
        <p>
          Предложение, которое начинается с <strong>as</strong>, обычно предшествует главному.
        </p>
        <p>
          Союз <strong>since</strong> применяется тогда, когда выражаемая предложением причина уже
          известна говорящему.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Союзами в обстоятельственных предложениях места являются слова{" "}
            <strong>where, wherever</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Wherever** you go, you leave muddy footprints.",
              ru: "Куда бы ты ни пошёл, ты оставляешь грязные следы.",
            },
            {
              en: "I found an empty space **where** our house used to be.",
              ru: "Там, где когда-то стоял наш дом, я нашел пустое место.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он не пообедал с ними, так как должен был вернуться в офис.",
              en: "{{He didn’t have lunch with them because he had to return to the office.}}",
            },
            {
              ru: "Были ли у тебя сообщения от коллег?",
              en: "{{Did you have any messages from your colleagues?}}",
            },
            {
              ru: "Он никогда не кладет сахар в чай, правда?",
              en: "{{He never has sugar in his tea, does he?}}",
            },
            {
              ru: "Она говорит, что это слишком трудно и она прекратила попытки.",
              en: "{{She says that it’s too difficult and that she has stopped trying.}}",
            },
            {
              ru: "Нам было сказано подождать, но это было невозможно.",
              en: "{{We were told to wait, but that was impossible.}}",
            },
            {
              ru: "Всякий раз, когда я слушаю радио, они просят меня уменьшить громкость.",
              en: "{{Whenever I listen to the radio they ask me to turn the volume down.}}",
            },
            {
              ru: "Она много страдает с тех пор, как попала в ту аварию.",
              en: "{{She has suffered a lot since she was in that accident.}}",
            },
            {
              ru: "Сними деньги, как только ты туда попадешь.",
              en: "{{Withdraw the money as soon as you get there.}}",
            },
            {
              ru: "Так как ты не можешь ждать, я скажу тебе прямо сейчас.",
              en: "{{Since you can’t wait I will tell you right now.}}",
            },
            {
              ru: "Он не может это купить, так как это слишком дорого.",
              en: "{{He can’t buy it because it is much too expensive.}}",
            },
            {
              ru: "Так как они не хотят платить, мы не будем поставлять им больше никаких товаров.",
              en: "{{As they won’t pay we will not supply any more goods to them.}}",
            },
            {
              ru: "Я всегда покупаю вещи там, где они дешевле.",
              en: "{{I always buy things wherever they’re cheaper.}}",
            },
            {
              ru: "Он нашел деньги там, где вовсе не надеялся их найти.",
              en: "{{He found the money where he least expected it.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь прочтите вслух группы слов, которые содержат одинаковые звуки:</p>
        <div>
          <p>
            delicate – error – render – ten – when
            <br />
            actually – chat – mat – that – narrow
            <br />
            apology – gossip – doctor – lock – sock
            <br />
            march – last – hearty – dark – father
          </p>
        </div>
      </Group>
    </>
  );
}
