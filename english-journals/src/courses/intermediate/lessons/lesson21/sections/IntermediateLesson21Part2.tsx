import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson21Part2() {
  return (
    <>
      <h2>УРОК 21. ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Сначала повторим слова, которые Вы уже знаете. Вставьте в английские предложения
            следующие слова: 1. trouble　2. petrol　3. litres　4. lorries　5. oil　6. battery　7.
            mechanic　8. tyre　9. brakes　10. indicators　11. engine　12. breakdown van
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Это то, что может обнаружить только механик.",
                en: "That is something for the {{mechanic}} to find out.",
              },
              {
                ru: "Я думаю, что аккумулятор сел.",
                en: "I think the {{battery}} is dead.",
              },
              {
                ru: "Если двигатель разогреется слишком сильно, вам, вероятно, придётся добавить масла.",
                en: "If the engine gets too hot you may have to add {{oil}}.",
              },
              {
                ru: "Уже послали за технической помощью?",
                en: "Has a {{breakdown}} van been sent for?",
              },
              {
                ru: "Едва слышно, как работает двигатель.",
                en: "You can hardly hear the {{engine}} running.",
              },
              {
                ru: "Мы были почти на месте, когда спустило колесо.",
                en: "We were almost there when we had a flat {{tyre}}.",
              },
              {
                ru: "Разобрался ли ты, в чём проблема?",
                en: "Have you discovered what the {{trouble}} is?",
              },
              {
                ru: "Съезжая с горы, Вы должны аккуратно пользоваться тормозами.",
                en: "Going down the mountain you have to use your {{brakes}} carefully.",
              },
              {
                ru: "Реактивный двигатель не работает на обычном бензине.",
                en: "A jet engine doesn’t run on ordinary {{petrol}}.",
              },
              {
                ru: "Эти индикаторы не работают.",
                en: "The {{indicators}} are out of order.",
              },
              {
                ru: "В воскресенье на дорогах немного грузовиков.",
                en: "On Sundays there are not many {{lorries}} on the roads.",
              },
              {
                ru: "Сколько литров нам нужно, чтобы доехать до Киева?",
                en: "How many {{litres}} will we need to get to Kiev?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Вставьте пропущенные слова в английские предложения:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Передние колёса застряли в песке.",
                en: "The {{front}} wheels got stuck in the sand.",
              },
              {
                ru: "Я надеюсь, что у нас есть запасной аккумулятор.",
                en: "I hope we have a {{spare}} battery.",
              },
              { ru: "Всё ли ты проверил?", en: "Have you {{checked}} everything?" },
              {
                ru: "Самые маленькие автомобили обычно наиболее экономичны.",
                en: "The smallest cars are usually the most {{economical}}.",
              },
              {
                ru: "Заправлена ли она полностью?",
                en: "Has she been {{filled up}} yet?",
              },
              {
                ru: "Должен ли ты обгонять каждый автомобиль, который видишь?",
                en: "Do you have to {{overtake}} every car you see?",
              },
              {
                ru: "Заднее стекло необходимо почистить.",
                en: "The {{rear}} window has to be cleaned.",
              },
              {
                ru: "Он затормозил как раз вовремя.",
                en: "He {{braked}} just in time.",
              },
              {
                ru: "Держись левой стороны как можно дольше.",
                en: "Keep {{left}} as long as you can.",
              },
              {
                ru: "Мы не можем ее здесь отремонтировать.",
                en: "We cannot {{repair}} it here.",
              },
              {
                ru: "Чувствуешь, как быстро она ускоряется?",
                en: "Do you feel how fast it {{accelerates}} ?",
              },
              {
                ru: "Он постоянно смотрел направо.",
                en: "He kept looking to the {{right}} .",
              },
              {
                ru: "Эти автомобили считаются очень надежными.",
                en: "These cars are supposed to be very {{reliable}} .",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В грамматическом упражнении повторим длительное время и конструкции с глаголами настоящего
          времени. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Шел дождь, когда они пошли в кино.",
              en: "{{It was raining when they left for the cinema.}}",
            },
            {
              ru: "Когда я вошел, большинство из них смотрели телевизор.",
              en: "{{When I came in most of them were watching television.}}",
            },
            {
              ru: "Что ты делал, когда услышал (эти) печальные новости?",
              en: "{{What were you doing when you heard the sad news?}}",
            },
            {
              ru: "Я работал вчера целый день, так как работа должна была быть закончена.",
              en: "{{I was working all day yesterday because the job had to be finished.}}",
            },
            {
              ru: "Он ремонтировал автомобиль, когда услышал приближающиеся самолеты.",
              en: "{{He was repairing the car when he heard the planes approaching.}}",
            },
            {
              ru: "Мы собираемся навестить там некоторых родственников.",
              en: "{{We are going to visit some relatives there.}}",
            },
            {
              ru: "Каких друзей ты собираешься посетить сегодня вечером?",
              en: "{{What friends are you going to visit tonight?}}",
            },
            {
              ru: "Они были у своего дяди всю прошлую неделю.",
              en: "{{They were staying at their uncle’s all last week.}}",
            },
            {
              ru: "Неужели ты не поздравишь меня?",
              en: "{{Aren’t you going to congratulate me?}}",
            },
            {
              ru: "Во второй половине недели будет дождь.",
              en: "{{There’s going to be rain in the latter half of the week.}}",
            },
            {
              ru: "Не считаешь ли ты, что эта информация тревожна?",
              en: "{{Don’t you think that this information is alarming?}}",
            },
            {
              ru: "Это не так интересно, как тебе кажется.",
              en: "{{It is not so interesting as you seem to think.}}",
            },
            { ru: "(Этот) Шум был оглушительным.", en: "{{The noise was deafening.}}" },
            {
              ru: "Их развод совсем меня не удивляет.",
              en: "{{Their divorce is not at all surprising to me.}}",
            },
            {
              ru: "Я как раз занимался, когда зазвонил телефон.",
              en: "{{I was just learning when the telephone rang.}}",
            },
            { ru: "Фильм был очень волнующим.", en: "{{The film was very exciting.}}" },
            {
              ru: "Говорю тебе, что я слушал радио и поэтому тебя не слышал.",
              en: "{{I tell you I was listening to the radio, and that’s why I didn’t hear you.}}",
            },
            {
              ru: "Этот мальчик очень смышлёный для своего возраста.",
              en: "{{That boy is very cunning for his age.}}",
            },
            {
              ru: "Я все время наблюдал, как он боролся со смертью.",
              en: "{{I was constantly watching him as he struggled with death.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух и запомните новые слова:</p>
        <VocabList
          items={[
            { en: "suicide", ru: "самоубийство" },
            { en: "funeral", ru: "похороны" },
            { en: "corpse", ru: "труп, останки" },
            { en: "deceased", ru: "покойник, усопший" },
            { en: "will", ru: "завещание, воля" },
            { en: "coffin", ru: "гроб" },
            { en: "estate", ru: "состояние, имущество, имение, поместье" },
            { en: "fortune", ru: "удача, состояние, наследство" },
            { en: "funeral procession", ru: "похоронная процессия" },
            { en: "cremation", ru: "кремация" },
            { en: "heir", ru: "наследник" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите их в другой последовательности:</p>
        <VocabList
          items={[
            { en: "coffin", ru: "гроб" },
            { en: "funeral", ru: "похороны" },
            { en: "heir", ru: "наследник" },
            { en: "corpse", ru: "труп, останки" },
            { en: "cremation", ru: "кремация" },
            { en: "will", ru: "завещание, воля" },
            { en: "suicide", ru: "самоубийство" },
            { en: "funeral procession", ru: "похоронная процессия" },
            { en: "deceased", ru: "покойник, усопший" },
            { en: "estate", ru: "состояние, имущество, имение, поместье" },
            { en: "fortune", ru: "удача, состояние, наследство" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. Прочтите их вслух, обращая внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Her **funeral** will be televised next Friday.",
              ru: "Ее похороны будут показывать по телевидению в следующую пятницу.",
            },
            {
              en: "Many people were present at his **cremation**.",
              ru: "Много людей присутствовало на его кремации.",
            },
            {
              en: "The **estate** to be divided is not a large one.",
              ru: "Имущество для раздела не очень большое.",
            },
            {
              en: "The **funeral** procession was half a mile long.",
              ru: "Похоронная процессия была длиной в полмили.",
            },
            {
              en: "**Corpses** were everywhere.",
              ru: "Везде лежали трупы.",
            },
            {
              en: "How many **heirs** are there?",
              ru: "Сколько здесь наследников?",
            },
            {
              en: "A **fortune** was left behind by the old woman.",
              ru: "Счастье осталось позади у этой старой женщины.",
            },
            {
              en: "They had a last look at **the coffin**.",
              ru: "Они посмотрели на гроб последний раз.",
            },
            {
              en: "She hopes she will be mentioned in his **will**.",
              ru: "Она надеется, что будет упомянута в его завещании.",
            },
            {
              en: "People who say they are going to commit **suicide** usually don’t.",
              ru: "Люди, которые говорят, что они собираются покончить жизнь самоубийством, обычно не делают этого.",
            },
            {
              en: "Are you a relative of **the deceased**?",
              ru: "Вы родственник покойного?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами. Прочтите их вслух:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Некоторые наследники не были удовлетворены.",
              en: "Some of the {{heirs}} were not satisfied.",
            },
            {
              ru: "(Этот) Дом стоял в большом поместье.",
              en: "The house stood on a large {{estate}}.",
            },
            {
              ru: "Я не очень хорошо знал покойного.",
              en: "I did not know the {{deceased}} very well.",
            },
            {
              ru: "Она оставила наследство своим котам.",
              en: "She left a {{fortune}} to her cats.",
            },
            {
              ru: "Его завещание нельзя вскрывать до следующего года.",
              en: "His {{will}} may not be opened until next year.",
            },
            {
              ru: "Некоторые гробы сделаны из очень дорогого дерева.",
              en: "Some {{coffins}} are made of very expensive wood.",
            },
            {
              ru: "Ему были устроены похороны с военными почестями (досл.: военные похороны).",
              en: "He was given a military {{funeral}}.",
            },
            {
              ru: "Если ты предпочитаешь кремацию, могила тебе не будет нужна.",
              en: "If you prefer {{cremation}} you won’t need a grave.",
            },
            {
              ru: "Останки по-прежнему находились в сгоревшем самолёте.",
              en: "The {{corpses}} were still in the burnt-out plane.",
            },
            {
              ru: "Количество самоубийств увеличивается в осенние месяцы.",
              en: "The {{suicide}} rate goes up in the autumn months.",
            },
            {
              ru: "Похоронную процессию наблюдали тысячи людей.",
              en: "The {{funeral procession}} was watched by thousands of people.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите и выучите новые слова:</p>
        <VocabList
          items={[
            { en: "to lower", ru: "снизиться, спустить, опустить" },
            { en: "accidental", ru: "случайный" },
            { en: "to mourn", ru: "оплакивать" },
            { en: "natural", ru: "натуральный, естественный" },
            { en: "to cremate", ru: "кремировать" },
            { en: "sole", ru: "единственный" },
            { en: "in mourning", ru: "в трауре" },
            { en: "to disinherit", ru: "лишить наследства" },
            { en: "grave", ru: "серьёзный, опасный" },
            { en: "to inherit", ru: "унаследовать, получить в наследство" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно вслух предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They are discussing **grave** matters.",
              ru: "Они обсуждают серьёзные дела.",
            },
            {
              en: "The police say it is a case of **accidental** death.",
              ru: "Полиция говорит, что это случайная смерть.",
            },
            {
              en: "They are going **to lower** this wall.",
              ru: "Они собираются сделать ниже (досл.: понизить) эту стену.",
            },
            {
              en: "We **are mourning** the death of a good friend of ours.",
              ru: "Мы оплакиваем смерть нашего хорошего друга.",
            },
            {
              en: "Many older people don’t like the idea of **being cremated**.",
              ru: "Многим старым людям не нравится мысль о кремации.",
            },
            {
              en: "He **has disinherited** his only son.",
              ru: "Он лишил наследства своего единственного сына.",
            },
            {
              en: "All the women were **in mourning**.",
              ru: "Все женщины были в трауре.",
            },
            {
              en: "My brother hopes he **will inherit** the farm.",
              ru: "Мой брат надеется, что он унаследует ферму.",
            },
            {
              en: "As far as I know, he is the **sole** heir.",
              ru: "Насколько я знаю, он является единственным наследником.",
            },
            {
              en: "He has died a **natural** death.",
              ru: "Он умер естественной смертью.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я случайно выбросил это письмо.",
              en: "I {{accidentally}} threw the letter away.",
            },
            {
              ru: "Гроб был опущен в могилу.",
              en: "The coffin was {{lowered}} into the grave.",
            },
            {
              ru: "Он по-прежнему оплакивал ребенка, которого потерял уже давно.",
              en: "He was still {{mourning}} the child he had lost so long ago.",
            },
            {
              ru: "Это вполне нормально, что они должны так говорить.",
              en: "It is quite {{natural}} that they should say that.",
            },
            {
              ru: "Он выразил пожелание, чтобы его кремировали.",
              en: "He expressed a wish to be {{cremated}}.",
            },
            {
              ru: "Она должна находиться в трауре целый год.",
              en: "She has to remain {{in mourning}} for a whole year.",
            },
            {
              ru: "Если ты это сделаешь, я лишу тебя наследства.",
              en: "If you do this I shall {{disinherit}} you.",
            },
            {
              ru: "Немного можно унаследовать после моего бедного отца.",
              en: "There is not much to be {{inherited}} from my poor father.",
            },
            {
              ru: "Мы находимся в опасной ситуации.",
              en: "We find ourselves in a {{grave}} situation.",
            },
            {
              ru: "Единственным человеком, который пережил аварию, была их маленькая дочь.",
              en: "The {{sole}} survivor of the accident was their little daughter.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Теперь Вы уже достаточно знаете о настоящем и прошедшем длительном времени, и у Вас не
            должно быть проблем с их употреблением.
          </em>
        </p>
        <p>
          Во многих случаях в качестве вспомогательных могут выступать глаголы:{" "}
          <strong>to come, to go, to lie, to sit, to stand</strong>. Конструкции, которые образуются
          при соединении этих глаголов с последующим причастием настоящего времени, часто образуют
          устойчивые выражения, не всегда выражающие длительность действия.
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **came running** across the fields.",
              ru: "Они прибежали через поля.",
            },
            {
              en: "I usually **go shopping** in the morning.",
              ru: "Я обычно иду за покупками утром.",
            },
            {
              en: "He **lay watching** television in an easy chair.",
              ru: "Он лежал в удобном кресле, смотря телевизор.",
            },
            {
              en: "He **sat knitting** a jersey.",
              ru: "Она сидела и вязала свитер.",
            },
            {
              en: "For a minute he **stood trying** to remember his visitor’s name.",
              ru: "С минуту он стоял, вспоминая имя своего гостя.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>В английском языке длительное время не употребляется в следующих случаях:</em>
        </p>
        <p>
          <em>
            1. Если описывается действие, которое длится только мгновение, и поэтому трудно говорить
            о его длительности:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **decided** to telephone her.",
              ru: "Я *решил* ей позвонить.",
            },
            {
              en: "They **stopped** in front of our door.",
              ru: "Они *задержались* у нашей двери.",
            },
            {
              en: "She **recognized** him.",
              ru: "Она его *узнала*.",
            },
          ]}
        />
        <p>
          <em>
            2. Когда описывается какое-то привычное действие (в этом случае используется глагол в
            простом настоящем времени):
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **dines** at seven every night.",
              ru: "Она *обедает* в семь каждый вечер.",
            },
            {
              en: "I **shave** before breakfast.",
              ru: "Я *бреюсь* перед завтраком.",
            },
            {
              en: "They **go** to church on Sundays.",
              ru: "По воскресеньям они *ходят* в церковь.",
            },
          ]}
        />
        <p>
          <em>
            3. Когда описываются общеизвестные истины или факты, не относящиеся к конкретному
            времени:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "A shopkeeper **sells** things.",
              ru: "Хозяин магазина *продаёт* товары.",
            },
            {
              en: "She **works** in an office.",
              ru: "Она *работает* в офисе.",
            },
            {
              en: "He **hates** walking.",
              ru: "Он *ненавидит* ходить пешком.",
            },
            {
              en: "I don’t **live** in this town.",
              ru: "Я *не живу* в этом городе.",
            },
            {
              en: "Belgium **lies** north of France.",
              ru: "Бельгия *расположена* севернее Франции.",
            },
          ]}
        />
        <p>
          <em>4. С некоторыми глаголами, которые не имеют формы длительного времени:</em>{" "}
          <strong>
            to belong, to consist of, to contain, to know, to possess, to resemble, to understand
          </strong>
          :
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "These books **belong** to my father.",
              ru: "Эти книги *принадлежат* моему отцу.",
            },
            {
              en: "What parts does it **consist of**?",
              ru: "Из каких частей это *состоит*?",
            },
            {
              en: "It **contains** nothing but water.",
              ru: "Оно *не содержит* ничего, кроме воды.",
            },
            {
              en: "He **knows** it is not true.",
              ru: "Он *знает*, что это неправда.",
            },
            {
              en: "His father **possesses** a great many houses.",
              ru: "Его отец *владеет* многими домами.",
            },
            {
              en: "She doesn’t **resemble** her mother much.",
              ru: "Она не очень *похожа* на свою мать.",
            },
            {
              en: "You needn’t tell me any more. I **understand**.",
              ru: "Вам не следует говорить мне ничего больше. Я *понимаю*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, обращая внимание на применение грамматических
          правил этого урока:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Для неё это была возможность выйти из дома незамеченной.",
              en: "{{This was an opportunity for her to leave the house without being seen.}}",
            },
            {
              ru: "Идти туда - слишком опасно для тебя.",
              en: "{{It is too dangerous for you to go there.}}",
            },
            {
              ru: "Мы по-прежнему надеемся, что он вскоре выздоровеет.",
              en: "{{We still hope that he will recover soon.}}",
            },
            {
              ru: "Дешевле всего было бы мне доставить это самому.",
              en: "{{The cheapest way would be for me to deliver it myself.}}",
            },
            {
              ru: "Чтобы быть экономичным, (этот) самолет должен вмещать сто пассажиров.",
              en: "{{For the plane to be economical, it would have to accommodate a hundred passengers.}}",
            },
            {
              ru: "Он лежал, размышляя о вещах, которые он мог бы сделать тем летом.",
              en: "{{He lay thinking about the things he could do that summer.}}",
            },
            { ru: "Она выключила радио.", en: "{{She switched off the radio.}}" },
            { ru: "Мы завтракаем в восемь.", en: "{{We have breakfast at eight.}}" },
            {
              ru: "Эта деревня находится в прекрасной долине.",
              en: "{{The village lies in a beautiful valley.}}",
            },
            {
              ru: "Та семья владеет большим количеством земли.",
              en: "{{That family possesses lots of land.}}",
            },
            {
              ru: "Ты похожа на кого-то, кого я знал очень давно.",
              en: "{{You resemble somebody I knew long ago.}}",
            },
            {
              ru: "(Эта) Поп-группа состоит из четырех человек.",
              en: "{{The pop group consists of four members.}}",
            },
            {
              ru: "Он очень хотел знать, что там находится.",
              en: "{{He was anxious to know what it contained.}}",
            },
            {
              ru: "Место этого ножа в кухонном шкафу.",
              en: "{{That knife belongs in the kitchen cupboard.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие слова, работая над произношением гласных звуков:</p>
        <p>
          m<u>i</u>nor　-　surv<u>i</u>ve　-　l<u>i</u>vely　-　f<u>i</u>ve　-　k<u>i</u>nd;
        </p>
        <p>
          b<u>ea</u>r　-　h<u>ei</u>r　-　c<u>a</u>re　-　d<u>a</u>re　-　m<u>a</u>re;
        </p>
        <p>
          <u>a</u>ge　-　cr<u>a</u>dle　-　l<u>a</u>te　-　est<u>a</u>te　-　gr<u>a</u>ve;
        </p>
        <p>
          t<u>oo</u>l　-　sm<u>oo</u>th　-　f<u>oo</u>d;
        </p>
      </Group>
    </>
  );
}
