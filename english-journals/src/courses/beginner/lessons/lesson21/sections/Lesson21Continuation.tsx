import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function Lesson21Continuation() {
  return (
    <>
      <Group>
        <p>Проверьте, как Вы усвоили новые слова. Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "двигатель", en: "{{engine}}" },
            { ru: "индикатор", en: "{{indicator}}" },
            { ru: "неисправность", en: "{{trouble}}" },
            { ru: "аккумулятор", en: "{{battery}}" },
            { ru: "литр", en: "{{litre}}" },
            { ru: "техпомощь", en: "{{breakdown van}}" },
            { ru: "покрышка", en: "{{tyre}}" },
            { ru: "тормоз", en: "{{brake}}" },
            { ru: "масло", en: "{{oil}}" },
            { ru: "бензин", en: "{{petrol}}" },
            { ru: "грузовик", en: "{{lorry}}" },
            { ru: "механик", en: "{{mechanic}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вернёмся к теме образования <strong>степеней сравнения прилагательных и наречий.</strong>
        </p>
        <p>
          <em>
            При сравнении по качеству двух предметов в английском языке, как и в русском,
            используется сравнительная степень прилагательных, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This is the **cheaper** of the two cars.",
              ru: "Из двух машин эта *дешевле.*",
            },
            {
              en: "The **older** of the two tables was a beautiful one.",
              ru: "*Более старый* из этих двух столов был красивый.",
            },
            {
              en: "Is this the **taller** of the two buildings?",
              ru: "Из этих двух зданий это *выше?*",
            },
            {
              en: "She is the **cleverer** of their two children.",
              ru: "Из их двоих детей она *смышленее.*",
            },
            {
              en: "Which is the **stranger** of these two stories?",
              ru: "Какая из этих двух историй *удивительнее?*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Для выражения изменения качества или явления в английском языке также используется
            сравнительная степень прилагательного или наречия, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The car moved **faster** and **faster.**",
              ru: "Машина двигалась *всё быстрее и быстрее.*",
            },
            {
              en: "Petrol is becoming **more** and **more expensive.**",
              ru: "Бензин становится *всё более и более дорогим.*",
            },
            {
              en: "It became **more** and **more difficult.**",
              ru: "Становилось *всё труднее и труднее.*",
            },
            {
              en: "It blew **harder** and **harder.**",
              ru: "Дуло *всё сильнее и сильнее.*",
            },
            {
              en: "They talked **less** and **less quietly.**",
              ru: "Они разговаривали *всё менее и менее спокойно (тихо).*",
            },
            {
              en: "She sang **better** and **better.**",
              ru: "Она пела *всё лучше и лучше.*",
            },
            {
              en: "He drove **worse** and **worse.**",
              ru: "Он ехал *всё хуже и хуже.*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перейдём к группе новых прилагательных. Читайте их вслух и запоминайте их русское
          значение:
        </p>
        <VocabList
          items={[
            { en: "spare", ru: "запасной" },
            { en: "left", ru: "левый" },
            { en: "rear", ru: "задний" },
            { en: "economical", ru: "экономный, бережливый" },
            { en: "reliable", ru: "надежный; солидный" },
          ]}
        />
      </Group>
      <Group>
        <p>Приведём примеры их употребления. Читайте вслух, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You have to have a **spare** tyre.",
              ru: "Ты должен иметь запасную покрышку.",
            },
            {
              en: "The **left** indicator is out of order.",
              ru: "Левый указатель не в порядке.",
            },
            {
              en: "The **rear** tyres were very bad, but the front ones were not.",
              ru: "Задние покрышки были очень плохие, а передние - нет.",
            },
            { en: "Is this car **economical?**", ru: "Эта машина экономична?" },
            {
              en: "No, but it is very **reliable.**",
              ru: "Нет, но она очень надежна.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребите новые прилагательные в предложениях самостоятельно, заполнив ими пропуски в
          английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты можешь дать мне *запасные* покрышки?",
              en: "Can you give me your {{spare}} tyres?",
            },
            {
              ru: "Машины становятся всё более *надежными.*",
              en: "The cars are becoming more and more {{reliable}}.",
            },
            {
              ru: "У него что-то в *левом* глазу.",
              en: "There is something in his {{left}} eye.",
            },
            {
              ru: "Какая машина самая *экономичная?*",
              en: "What is the most {{economical}} car?",
            },
            {
              ru: "Правая *задняя* покрышка становится всё хуже и хуже.",
              en: "The right {{rear}} tyre is getting worse and worse.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведите новые прилагательные с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "левый", en: "{{left}}" },
            { ru: "запасной", en: "{{spare}}" },
            { ru: "экономный, экономичный", en: "{{economical}}" },
            { ru: "задний", en: "{{rear}}" },
            { ru: "надежный; солидный", en: "{{reliable}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Мы уже знакомились с употреблением глагола <strong>to do</strong> в роли вспомогательного
          при образовании вопросительных и отрицательных предложений.
        </p>
        <p>
          <em>
            Глагол <strong>to do</strong> употребляется в предложении также для того, чтобы
            подчеркнуть важность значения основного глагола. Ударение в таком случае падает на
            вспомогательный глагол, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Do** come and visit me!",
              ru: "Приходи, наконец, меня проведать!",
            },
            { en: "**Do** sit down!", ru: "Садись же!" },
            {
              en: "I can tell you that he **does** work.",
              ru: "Я могу тебе сказать, что он действительно работает.",
            },
            { en: "**Do** listen to me!", ru: "Но послушай меня!" },
            {
              en: "You tell me you don't know, but what **do** you know?",
              ru: "Ты говоришь мне, что не знаешь, так что же ты знаешь?",
            },
            {
              en: "You say you know him, but **do** you know him?",
              ru: "Ты говоришь, что знаешь его, но действительно ли ты его знаешь?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Запомните еще несколько новых глаголов. Читайте вслух и запоминайте их русское значение:
        </p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to fill up — filled — filled", ru: "наполнять (напр., бак)" },
            { en: "to check — checked — checked", ru: "контролировать, проверять" },
            { en: "to repair — repaired — repaired", ru: "ремонтировать, налаживать" },
            { en: "to brake — braked — braked", ru: "тормозить" },
            {
              en: "to accelerate — accelerated — accelerated",
              ru: "ускорять(ся), набирать скорость",
            },
          ]}
        />
        <p>
          <em>б) неправильный:</em>
        </p>
        <VocabList
          items={[
            { en: "to overtake — overtook — overtaken", ru: "догонять, обгонять, опережать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обратите внимание на их употребление в предложениях. Следите за переводом и работайте над
          произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Will you **fill it up**, please?",
              ru: "Вы можете заполнить это доверху?",
            },
            { en: "Have you **checked** the oil?", ru: "Ты проверил масло?" },
            {
              en: "They **repaired** the bus in a hurry.",
              ru: "Они в спешке ремонтировали автобус.",
            },
            { en: "Did you **brake** in time?", ru: "Ты притормозил вовремя?" },
            { en: "The car **accelerated** easily.", ru: "Машина легко набирала ход." },
            {
              en: "They **overtook** us near Kiev.",
              ru: "Они обогнали нас возле Киева.",
            },
            { en: "I have **filled it up**.", ru: "Я наполнила бак." },
            {
              en: "They **checked** the indicators only yesterday.",
              ru: "Они только вчера проверили индикаторы.",
            },
            {
              en: "This car has not been **repaired** yet.",
              ru: "Эта машина ещё не отремонтирована.",
            },
            {
              en: "They often **braked** on that bad road.",
              ru: "Они часто тормозили на той плохой дороге.",
            },
            {
              en: "The bus **accelerated** more and more.",
              ru: "Автобус набирал скорость всё больше и больше.",
            },
            { en: "We have **overtaken** him.", ru: "Мы обогнали его." },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте новые глаголы в соответствующей форме вместо пропусков:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Машина всегда ремонтируется тем же самым механиком.",
              en: "The car is always {{repaired}} by the same mechanic.",
            },
            { ru: "Кто это наполнил (бак)?", en: "Who has {{filled}} it up?" },
            { ru: "Он пытается обогнать её.", en: "He is trying to {{overtake}} her." },
            { ru: "Она затормозила очень резко.", en: "She {{braked}} very hard." },
            {
              ru: "Индикаторы были мной проверены.",
              en: "The indicators have been {{checked}} by me.",
            },
            {
              ru: "Он (автомобиль) прекрасно набирает скорость.",
              en: "It {{accelerates}} beautifully.",
            },
            {
              ru: "Он наполнил бак этого зелёного (автомобиля)?",
              en: "Has he {{filled}} up the green one?",
            },
            {
              ru: "Его машину отремонтировали первой.",
              en: "They {{repaired}} his car first.",
            },
            { ru: "Это можно легко проверить.", en: "It can be easily {{checked}}." },
            {
              ru: "Ты тормозил когда-нибудь на скользкой дороге?",
              en: "Have you ever {{braked}} on a slippery road?",
            },
            {
              ru: "Он (автомобиль) никогда не набирал скорость хорошо.",
              en: "It has never {{accelerated}} well.",
            },
            {
              ru: "Тот большой (грузовик) обогнал меня несколько минут назад.",
              en: "That big one {{overtook}} me a few minutes ago.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Снова обратимся к глаголу <strong>to do.</strong>
        </p>
        <p>
          <em>Он употребляется:</em>
        </p>
        <p>
          <em>1) как смысловой глагол в значении делать, например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She will **do** your hair.",
              ru: "Она *причешет (сделает)* тебе волосы.",
            },
            { en: "I have to **do** this now.", ru: "Я должен это *сделать* сейчас." },
            {
              en: "What can I **do** for you? (Чем могу служить?)",
              ru: "Что я могу для Вас *сделать?*",
            },
          ]}
        />
        <p>
          <em>2) в конце предложения, замещая глагол, упомянутый ранее, например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She works as hard as you **do.**",
              ru: "Она работает так же усердно, как и ты *(работаешь).*",
            },
            {
              en: "He writes as beautifully as his father **did.**",
              ru: "Он пишет так же красиво, как это *делал* его отец.",
            },
            {
              en: "Who knows this man? I **do.**",
              ru: "Кто знает этого мужчину? Я *(знаю).*",
            },
          ]}
        />
        <p>
          <em>
            В таких конструкциях форма <strong>to do</strong> не акцентируется, а иногда и не
            упоминается вообще.
          </em>
        </p>
        <p>
          <em>3) как дополнительный к ранее упомянутому глаголу, например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I asked him to repair the car and he **did** so.",
              ru: "Я просила его отремонтировать машину, и он *отремонтировал (досл.: это сделал).*",
            },
            {
              en: "We told them to leave quietly and they **did** so.",
              ru: "Мы им сказали тихо выйти, и они *вышли (досл.: так и сделали).*",
            },
            {
              en: "She told him to wait, but he **didn't.**",
              ru: "Она сказала ему подождать, но он *не подождал (досл.: этого не сделал).*",
            },
          ]}
        />
        <p>
          <em>
            В конструкции такого типа глагол <strong>to do</strong> обязателен, на него обычно
            падает ударение.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Проанализируйте следующие примеры употребления глагола <strong>to do:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "1) It is difficult **to do** this well.",
              ru: "Трудно это *сделать* хорошо.",
            },
            {
              en: "You will have **to do** this at home.",
              ru: "Тебе придется *сделать* это дома.",
            },
            {
              en: "2) I bought as little as he (**did**).",
              ru: "Я купил так же мало, как и он *(купил).*",
            },
            {
              en: "He dreams as often as you (**did**).",
              ru: "Он мечтает так же часто, как и ты *(мечтал).*",
            },
            {
              en: "3) He asked us to tell everything and we **did** so.",
              ru: "Он просил нас всё рассказать, и мы *рассказали (досл.: так и сделали).*",
            },
            {
              en: "I asked him to come early and he **did** so.",
              ru: "Я просила его прийти рано, и он *пришел (досл.: так и сделал).*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заключительное упражнение этого урока содержит весь пройденный материал. И только в том
          случае, если оно не представит для Вас трудности, мы советуем Вам приступать к выполнению
          домашнего задания.
        </p>
        <p>Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "То изобретение впечатляет.", en: "{{That invention is exciting.}}" },
            { ru: "Это задание трудное.", en: "{{This task is a difficult one.}}" },
            {
              ru: "(Этот) Фильм был очень печальным.",
              en: "{{The film was very disappointing.}}",
            },
            {
              ru: "Какая из тех двух болезней более опасна?",
              en: "{{Which is the more dangerous of those two diseases?}}",
            },
            {
              ru: "Я думаю, что это заграничная.",
              en: "{{I think it is the foreign one.}}",
            },
            {
              ru: "Это становится всё более и более утомительным.",
              en: "{{It is getting more and more tiring.}}",
            },
            {
              ru: "Было много яблок, но я выбрала зелёные.",
              en: "{{There were many apples, but I have chosen the green ones.}}",
            },
            {
              ru: "Я просила его пойти со мной на эту пьесу, и он пошел.",
              en: "{{I asked him to go to the play with me and he did so.}}",
            },
            {
              ru: "Он движется спокойней, чем ты.",
              en: "{{He moves more quietly than you (do).}}",
            },
            {
              ru: "Эта ситуация тревожна.",
              en: "{{This situation is an alarming one.}}",
            },
            {
              ru: "Ты умеешь делать себе прическу (досл.: делать свои волосы)?",
              en: "{{Can you do your own hair?}}",
            },
            {
              ru: "Его борьба была бесполезной.",
              en: "{{His struggle was a useless one.}}",
            },
            {
              ru: "Двигатели становятся всё более и более экономичными.",
              en: "{{The engines are getting more and more economical.}}",
            },
            {
              ru: "Она обгоняет так же много машин, как и ты.",
              en: "{{She overtakes as many cars as you (do).}}",
            },
            { ru: "Этот механик надежен.", en: "{{This mechanic is a reliable one.}}" },
            {
              ru: "Какая из передних шин более старая?",
              en: "{{Which is the older of the front tyres?}}",
            },
            {
              ru: "Я просила его подождать техпомощь, и он так и сделал.",
              en: "{{I asked him to wait for the breakdown van and he did so.}}",
            },
            {
              ru: "Ты поменял передние покрышки, а как с задними?",
              en: "{{You have changed the front tyres, but what about the rear ones?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В заключение упражнение на произношение. Читайте выразительно вслух английские слова с
          одинаковыми звуками:
        </p>
        <p>
          hide - spy - tyre - try
          <br />
          spare - repair - pair - hair
          <br />
          play - brake - day - say - May
          <br />
          alarm - remarkable - task - ask - garden.
        </p>
      </Group>
    </>
  );
}
