import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson24Part1() {
  return (
    <>
      <h2>УРОК 24. ЧАСТЬ ПЕРВАЯ</h2>
      <p>
        Как обычно, начнем урок с повторения слов. На этот раз слова относятся к
        сельскохозяйственной тематике.
      </p>
      <ExerciseSection title="A.">
        <Group>
          <p>Вставьте данные слова в английские предложения:</p>
          <p>
            1. village　2. farmers　3. crops　4. meadow　5. produce　6. river　7. fields　8.
            fertiliser　9. soil　10. rye　11. wheat
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Пшеница нуждается в более теплом климате, чем рожь.",
                en: "Wheat needs a warmer climate than {{rye}}.",
              },
              {
                ru: "Он живет в маленьком селе недалеко отсюда.",
                en: "He lives in a small {{village}} not far from here.",
              },
              {
                ru: "Что выращивают на этих полях?",
                en: "What is grown on these {{fields}}?",
              },
              {
                ru: "Река здесь не очень широкая.",
                en: "The {{river}} is not very wide here.",
              },
              {
                ru: "На этой почве всё будет расти.",
                en: "Anything will grow on this {{soil}}.",
              },
              {
                ru: "Мой дядя предложил использовать больше удобрений.",
                en: "My uncle suggested using more {{fertiliser}}.",
              },
              {
                ru: "Значительная часть нашей продукции продается в другие страны.",
                en: "Much of our {{produce}} is sold to other countries.",
              },
              {
                ru: "В начале зимы коровы по-прежнему находились на лугу.",
                en: "At the start of the winter the cows were still in the {{meadow}}.",
              },
              {
                ru: "Мужчины в нашей семье всегда были фермерами.",
                en: "The men in our family have always been {{farmers}}.",
              },
              {
                ru: "Дождь был полезен для урожая.",
                en: "The rain has been good for the {{crops}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Заполните пропуски в английских предложениях нужными словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Урожай не такой обильный, как в прошлом году.",
                en: "The crops are not so {{abundant}} as last year.",
              },
              {
                ru: "Я думаю, вам не нужно удобрять эту прекрасную почву.",
                en: "I think you needn’t {{fertilise}} this excellent soil.",
              },
              {
                ru: "Погода была благоприятной.",
                en: "The weather has been {{favourable}}.",
              },
              {
                ru: "Рожь еще не была перемолота.",
                en: "The rye hasn’t been {{ground}} yet.",
              },
              {
                ru: "Отечественное земледелие может прокормить всех жителей страны.",
                en: "{{Domestic}} agriculture can feed all the country’s inhabitants.",
              },
              {
                ru: "Поля вспахивают весной.",
                en: "The fields are {{ploughed}} in spring.",
              },
              {
                ru: "Сельхозрабочие убирали сено на сильном солнцепеке.",
                en: "Farmhands were {{making hay}} in the hot sun.",
              },
              {
                ru: "Сначала нужно обмолотить пшеницу.",
                en: "The wheat has to be {{threshed}} first.",
              },
              {
                ru: "Ему нравилась здешняя сельская атмосфера.",
                en: "He liked the {{rural}} atmosphere here.",
              },
              {
                ru: "Целый день мы копали картошку.",
                en: "We’ve been {{digging}} potatoes all day.",
              },
              {
                ru: "Нравится ли тебе жить в деревне?",
                en: "Do you like living {{in the country}}?",
              },
              {
                ru: "Мы уже в течение многих лет не выращивали овощей.",
                en: "We haven’t {{grown}} vegetables for years.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторим теперь образование и употребление в речи конструкций с причастием настоящего
          времени. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Посылая письмо, он заметил, что следующая выемка писем будет в шесть.",
              en: "{{Posting the letter, he saw that the next collection would be at six o’clock.}}",
            },
            {
              ru: "Складывая книги в стопку, я уронил несколько.",
              en: "{{Piling up the books, I dropped a few.}}",
            },
            {
              ru: "Приклеивая марку на конверт, она увидела, что там не было ее адреса.",
              en: "{{Sticking a stamp on the envelope, she saw that her address was not on it.}}",
            },
            {
              ru: "Диктуя письма, он отметил, что в офисе становится все жарче и жарче.",
              en: "{{Dictating the letters, he noticed that the office was getting hotter and hotter.}}",
            },
            {
              ru: "Вкладывая деньги, я не мог удержаться от мысли, что это бесполезно.",
              en: "{{Enclosing the money, I could not help thinking it was no use.}}",
            },
            {
              ru: "Выздоравливая после болезни, она имела много времени для чтения.",
              en: "{{Recovering from her illness, she had plenty of time to read.}}",
            },
            {
              ru: "Защищая глаза от солнца, я пытался разглядеть приближающиеся самолеты.",
              en: "{{Protecting my eyes from the sun, I tried to discover the approaching planes.}}",
            },
            {
              ru: "Сильно потея, он толкал книжный шкаф под стену.",
              en: "{{Perspiring heavily, he pushed the bookcase against the wall.}}",
            },
            {
              ru: "Вырвав третий раз за полчаса, он решил, что уже никогда не будет пить.",
              en: "{{Vomiting for the third time in half an hour, he decided never to drink again.}}",
            },
            {
              ru: "Истекая кровью из множества ран, мужчина упал.",
              en: "{{Bleeding from many wounds, the man fell down.}}",
            },
            {
              ru: "Глотая еду, я почувствовал боль в горле.",
              en: "{{Swallowing the food, I felt a pain in my throat.}}",
            },
            {
              ru: "Кашляя и чихая все время, я едва мог продолжать писать.",
              en: "{{Coughing and sneezing all the time, I could hardly go on writing.}}",
            },
            {
              ru: "Поднимая трубку, он сел.",
              en: "{{Picking up the receiver, he sat down.}}",
            },
            {
              ru: "Громко крича, публика поприветствовала популярную группу.",
              en: "{{Loudly screaming, the audience welcomed the pop group.}}",
            },
            {
              ru: "Записывая музыку, он записал имена музыкантов.",
              en: "{{Taping the music, he wrote down the names of the musicians.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомимся с первой группой новых слов этого урока. Читайте их вслух, стараясь запомнить
          перевод. Некоторые примеры относятся к стационарной телефонной связи:
        </p>
        <VocabList
          items={[
            { en: "directory inquiries", ru: "справочное бюро (телефонов)" },
            { en: "telephone conversation", ru: "телефонный разговор" },
            { en: "operator", ru: "телефонист(ка) на телефонной станции" },
            { en: "reduced rates", ru: "льготный тариф (оплаты телефонного разговора)" },
            { en: "phone", ru: "телефон" },
            { en: "secret", ru: "секрет, тайна" },
            { en: "receiver", ru: "телефонная трубка" },
            { en: "phone box", ru: "телефонная будка, телефон-автомат" },
            { en: "telephone directory", ru: "телефонный справочник" },
            { en: "bug", ru: "подслушивающее устройство" },
            { en: "revolving door", ru: "вращающаяся дверь" },
            { en: "policy", ru: "политика, тактика" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите слова еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "telephone directory", ru: "телефонный справочник" },
            { en: "reduced rates", ru: "льготный тариф (оплаты телефонного разговора)" },
            { en: "phone", ru: "телефон" },
            { en: "policy", ru: "политика, тактика" },
            { en: "directory inquiries", ru: "справочное бюро (телефонов)" },
            { en: "secret", ru: "секрет, тайна" },
            { en: "operator", ru: "телефонист(ка) на телефонной станции" },
            { en: "phone box", ru: "телефонная будка, телефон-автомат" },
            { en: "bug", ru: "подслушивающее устройство" },
            { en: "receiver", ru: "телефонная трубка" },
            { en: "revolving door", ru: "вращающаяся дверь" },
            { en: "telephone conversation", ru: "телефонный разговор" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь употребим новые слова в предложениях. Читайте громко вслух, обращая внимание на
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You enter the post office through the revolving door.",
              ru: "В здание почты Вы входите через вращающуюся дверь.",
            },
            { en: "Can you keep a secret?", ru: "Ты можешь хранить тайну?" },
            {
              en: "The telephone conversation lasted only a minute.",
              ru: "Телефонный разговор продолжался только минуту.",
            },
            {
              en: "The operator asked me to hold on.",
              ru: "Телефонистка попросила, чтобы я не клал трубку.",
            },
            {
              en: "Our policy is highly successful.",
              ru: "Наша политика очень успешна.",
            },
            {
              en: "The bug was not found.",
              ru: "Подслушивающее устройство не было найдено.",
            },
            { en: "The phone is ringing.", ru: "Звонит телефон." },
            {
              en: "Call me in the evening, when reduced rates apply.",
              ru: "Позвони мне вечером: тогда действует льготный тариф.",
            },
            {
              en: "When I entered she put down the receiver.",
              ru: "Когда я вошел, она положила трубку.",
            },
            {
              en: "He phoned his wife from a phone box.",
              ru: "Он позвонил своей жене из телефона-автомата.",
            },
            {
              en: "Directory inquiries may be able to tell you.",
              ru: "Может, тебе смогут сказать в справочном бюро.",
            },
            {
              en: "Is this the latest telephone directory?",
              ru: "Это последний телефонный справочник?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поработайте с новыми словами самостоятельно. Заполните пропуски в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Моя двоюродная сестра - телефонистка.",
              en: "A cousin of mine is a telephone {{operator}}.",
            },
            {
              ru: "Подслушивающее устройство должно быть очень маленьким, чтобы быть незаметным.",
              en: "In order not to be noticed, a {{bug}} has to be very small.",
            },
            {
              ru: "Его номер не включен в телефонный справочник.",
              en: "His number is not listed in the {{telephone directory}}.",
            },
            {
              ru: "Тайна скоро откроется.",
              en: "The {{secret}} will soon be revealed.",
            },
            {
              ru: "В определенное время действует льготный тариф.",
              en: "{{Reduced rates}} apply at certain times.",
            },
            { ru: "Мой телефон неисправен.", en: "My {{phone}} is out of order." },
            {
              ru: "Телефонная трубка была положена неправильно.",
              en: "The {{receiver}} had not been properly put down.",
            },
            {
              ru: "Моё правило - пользоваться телефоном только тогда, когда это необходимо.",
              en: "It is my {{policy}} to use the phone only when necessary.",
            },
            {
              ru: "Справочное бюро не смогло помочь ей.",
              en: "{{Directory inquiries}} could not help her.",
            },
            {
              ru: "Не разрешайте этому ребенку играть вращающейся дверью.",
              en: "Don’t let this child play with the {{revolving door}}.",
            },
            {
              ru: "Когда-то здесь был телефон-автомат.",
              en: "There used to be a {{phone box}} here.",
            },
            {
              ru: "Эти телефонные разговоры обошлись мне в целое состояние.",
              en: "These {{telephone conversations}} were costing me a fortune.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь последняя группа новых слов. Прочтите их вслух, обращая внимание на произношение:
        </p>
        <VocabList
          items={[
            { en: "direct", ru: "прямо, непосредственно" },
            { en: "to bug", ru: "подслушивать, устанавливать подслушивающее устройство" },
            { en: "long distance", ru: "междугородный (телефонный разговор)" },
            { en: "to answer", ru: "отвечать, брать телефонную трубку" },
            { en: "engaged", ru: "занят (телефонный номер)" },
            { en: "to hang up", ru: "класть трубку" },
            { en: "secret", ru: "тайный, секретный" },
            { en: "to look up", ru: "искать (в справочнике)" },
            { en: "engaging", ru: "обаятельный, милый" },
            { en: "to make a call", ru: "позвонить (по телефону)" },
            { en: "clumsy", ru: "неудобный, неловкий, грубый" },
            { en: "to lift", ru: "поднять" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух предложения с новыми словами, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You can call me direct there.",
              ru: "Вы можете позвонить мне прямо туда.",
            },
            {
              en: "When she had told him the news she hung up.",
              ru: "Сообщив ему новости, она положила трубку.",
            },
            {
              en: "Jan has a secret phone number.",
              ru: "У Яна есть секретный телефонный номер.",
            },
            { en: "I have to make a call first.", ru: "Я должен сначала позвонить." },
            {
              en: "The number has been engaged all afternoon.",
              ru: "(Этот) номер был занят всю вторую половину дня.",
            },
            {
              en: "I was just going to lift the receiver when somebody entered.",
              ru: "Я как раз собирался поднять трубку, когда кто-то вошел.",
            },
            {
              en: "A long distance call is expensive.",
              ru: "Междугородный разговор дорого стоит.",
            },
            {
              en: "You can look it up in the telephone directory.",
              ru: "Вы можете поискать это в телефонном справочнике.",
            },
            {
              en: "He did the job in a clumsy way.",
              ru: "Он сделал эту работу небрежно.",
            },
            { en: "Will you answer the call, please?", ru: "Вы ответите на звонок?" },
            {
              en: "The man had an engaging smile.",
              ru: "(Этот) мужчина имел обаятельную улыбку.",
            },
            {
              en: "All the telephones had been bugged.",
              ru: "Во всех телефонных аппаратах были установлены подслушивающие устройства.",
            },
          ]}
        />
      </Group>
      <Group>
        <h3>Дополните английские предложения недостающими словами:</h3>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы получили большой счет за телефон из-за большого количества междугородных переговоров.",
              en: "We had a large telephone bill because of the many {{long distance}} calls.",
            },
            {
              ru: "Он положил трубку до того, как я закончил.",
              en: "He {{hung up}} before I had finished.",
            },
            {
              ru: "Мы никогда не видели такого неловкого человека.",
              en: "We have never seen such a {{clumsy}} person.",
            },
            {
              ru: "Она должна позвонить еще раз.",
              en: "She has to {{make}} one more {{call}}.",
            },
            { ru: "Почему ты не отвечаешь?", en: "Why don’t you {{answer}} it?" },
            {
              ru: "Когда Вы можете звонить напрямую, телефонистка вам не нужна.",
              en: "When you can call {{direct}} you don’t need an operator.",
            },
            {
              ru: "Ты должен сначала поднять трубку.",
              en: "You have to {{lift}} the receiver first.",
            },
            {
              ru: "Она мило поприветствовала гостей.",
              en: "She welcomed the guests in an {{engaging}} way.",
            },
            {
              ru: "Должен ли я искать этот номер для тебя?",
              en: "Shall I {{look up}} the number for you?",
            },
            {
              ru: "Я попробую позже: номер занят.",
              en: "I will try later; it’s {{engaged}}.",
            },
            {
              ru: "Как Вы можете получить секретный номер?",
              en: "How can you get a {{secret}} phone number?",
            },
            {
              ru: "Попробуем установить подслушивающее устройство в (этот) телефон.",
              en: "Let’s try {{bugging}} the phone.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Употребление инфинитива после глаголов{" "}
            <strong>to forget, to regret, to remember</strong> обычно указывает на действие в
            момент, о котором говорится, или после него, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Don’t **forget** __to close__ the door when you leave.",
              ru: "Не забудь закрыть дверь, когда будешь уходить.",
            },
            {
              en: "I **regret** __to say__ it’s no use.",
              ru: "Мне жаль так говорить, но это не имеет смысла.",
            },
            {
              en: "She **remembered** __to phone__ him before she left.",
              ru: "Она не забыла позвонить ему перед уходом.",
            },
          ]}
        />
        <p>
          <em>Употребление герундия указывает на предшествующее действие:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He will never **forget** __driving__ that car.",
              ru: "Он никогда не забудет, как вел тот автомобиль.",
            },
            {
              en: "She **regrets** __having__ told him.",
              ru: "Она жалеет, что сказала ему.",
            },
            {
              en: "Do you **remember** __hearing__ anything at the time?",
              ru: "Помните ли Вы, что слышали что-нибудь в то время?",
            },
          ]}
        />
      </Group>
      <Group>
        <h3>Переведите предложения на английский язык, используя новые грамматические правила:</h3>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Никогда не забуду, как я был там целую неделю.",
              en: "{{I will never forget being there for a week.}}",
            },
            {
              ru: "Он жалеет, что причинил ей боль.",
              en: "{{He regrets having hurt her.}}",
            },
            {
              ru: "Пожалуйста, не забудь отправить это письмо заказным.",
              en: "{{Please remember to register this letter.}}",
            },
            {
              ru: "Я надеюсь, что ты не забудешь снять эти деньги со счета.",
              en: "{{I hope you will not forget to withdraw the money.}}",
            },
            {
              ru: "Мне жаль забирать у ребенка эту игрушку, но я думаю, что она опасна.",
              en: "{{I regret having to take the toy from the child, but I think it’s dangerous.}}",
            },
            {
              ru: "Я помню, как каждый день сидел там часами.",
              en: "{{I remember sitting there for hours every day.}}",
            },
            {
              ru: "Я должен помнить о покраске этой двери.",
              en: "{{I must remember to paint this door.}}",
            },
            {
              ru: "Мне жаль отправлять тебя обратно сейчас; ты можешь вернуться завтра.",
              en: "{{I regret having to send you away now; you may come back tomorrow.}}",
            },
            {
              ru: "Не забудь вернуть эту книгу до пятницы.",
              en: "{{Don’t forget to return the book before Friday.}}",
            },
            {
              ru: "Помнишь ли ты, как первый раз входил в здание этой школы?",
              en: "{{Do you remember entering the school building for the first time?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Когда речь идёт о невыполненном действии, после глагола <strong>to forget</strong>
            употребляется <strong>инфинитив</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **forgot** __to shave__ before leaving.",
              ru: "Он забыл побриться перед уходом.",
            },
            {
              en: "She **has forgotten** __to change__ the money.",
              ru: "Она забыла поменять деньги.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Чтобы рассказать о том, что некто забыл о чем-то, что имело место перед определенным
            моментом в прошлом, используется <strong>придаточное</strong> предложение после глагола{" "}
            <strong>to forget</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The secretary **forgot** __that__ the letter had already been dictated.",
              ru: "Секретарша забыла, что это письмо уже было продиктовано.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Запомните несколько выражений, которые употребляются в повседневной речи. Читаем вслух:
        </p>
        <VocabList
          items={[
            { en: "Can I have a word with you?", ru: "Могу ли я с вами обмолвиться словом?" },
            { en: "Take your time.", ru: "Спокойно. Не торопись." },
            {
              en: "I fail to see why we should do that.",
              ru: "Я не вижу причины, по которой мы должны это делать.",
            },
            { en: "Let me have a shot at it.", ru: "Разреши мне попробовать." },
            { en: "You must wait your turn, sir.", ru: "Вы должны подождать своей очереди." },
            { en: "You needn’t have bothered.", ru: "Вам не стоило беспокоиться." },
            { en: "I’m inclined to believe you.", ru: "Я склонен этому верить." },
            { en: "As far as I’m concerned ...", ru: "Если это касается меня..." },
            { en: "I ran into her the other day.", ru: "Я встретил ее несколько дней назад." },
            { en: "That reminds me!", ru: "Кстати! Вспомнил!" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Герундий с пассивным значением, употребляющийся после глаголов <strong>to want</strong>{" "}
            и <strong>to need</strong>, появляется также:
          </em>
        </p>

        <p>
          <em>
            1) после глагола <strong>to bear</strong> (в вопросительных и отрицательных
            предложениях), например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This work can’t **bear** __comparing__ with his previous compositions.",
              ru: "Эта работа не выдерживает сравнения с его предыдущими сочинениями.",
            },
            {
              en: "Can it **bear** __looking__ at critically?",
              ru: "Это выдерживает критический взгляд?",
            },
          ]}
        />

        <p>
          <em>
            2) после наречия <strong>worth</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It is **worth** __reading__.",
              ru: "Это стоит прочесть.",
            },
            {
              en: "Is it **worth** __waiting for__?",
              ru: "Стоит ли этого ждать?",
            },
          ]}
        />

        <p>
          <em>
            3) после <strong>beyond</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Those young criminals are **beyond** __saving__.",
              ru: "Этих молодых преступников уже невозможно спасти.",
            },
            {
              en: "The car is damaged **beyond** __repairing__.",
              ru: "Автомобиль поврежден так, что не подлежит ремонту.",
            },
          ]}
        />

        <p>
          <em>
            4) после <strong>past</strong>. Первая форма звучит книжно. В обычной речи чаще
            употребляют второй вариант:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The patient is past operating on. / The patient can no longer be operated on.",
              ru: "(Этого) пациента уже нельзя оперировать.",
            },
          ]}
        />

        <p>
          <em>
            Слово <strong>beyond</strong> означает <strong>«вне, сверх»</strong>. В сочетании с
            отглагольным существительным оно дословно означает{" "}
            <strong>«вне возможности сделать что-то»</strong> или <strong>«не подлежит ...»</strong>{" "}
            (исправлению, спасению и т.п.) Подобное значение в таких конструкциях имеет и слово{" "}
            <strong>past</strong>.
          </em>
        </p>
      </Group>
      <Group>
        <h3>Переведите на английский язык, используя изученный грамматический материал:</h3>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они забыли проверить двигатель автомобиля.",
              en: "{{They forgot to check the engine of the car.}}",
            },
            {
              ru: "Я забыл спросить, где я могу с ним связаться.",
              en: "{{I forgot to ask where I can contact him.}}",
            },
            {
              ru: "Он забыл, что уже потратил все свои деньги.",
              en: "{{He forgot that he had already spent all his money.}}",
            },
            {
              ru: "Вам не стоило беспокоиться, покупая мне билет.",
              en: "{{You needn’t have bothered to buy a ticket for me.}}",
            },
            {
              ru: "Я считаю, что это не стоит смотреть.",
              en: "{{As far as I am concerned it isn’t worth watching.}}",
            },
            {
              ru: "Кстати, в восемь я должен быть на собрании.",
              en: "{{That reminds me! I have to be at a meeting at eight.}}",
            },
            {
              ru: "Это не выдерживает настоящей критики.",
              en: "{{It cannot bear judging by a real critic.}}",
            },
            {
              ru: "Эти овощи нельзя употреблять в пищу.",
              en: "{{These vegetables are beyond eating.}}",
            },
            {
              ru: "Письмо было так повреждено, что невозможно было прочесть.",
              en: "{{The letter was damaged beyond reading.}}",
            },
            {
              ru: "(Эти) носки не поддавались штопке.",
              en: "{{The socks were past mending.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Часто для выражения <strong>будущего</strong> времени применяется простое настоящее
            время. Это относится к:
          </em>
        </p>

        <p>
          <em>
            1) простым и главным предложениям. В таких случаях упоминают о времени, а будущее
            действие вытекает из заранее установленного плана или программы, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It **takes place** on the sixth.",
              ru: "Это состоится шестого (числа).",
            },
            {
              en: "The bus **leaves** at a quarter to four.",
              ru: "Автобус выедет без четверти четыре.",
            },
            {
              en: "They **go** the day after tomorrow.",
              ru: "Они выедут послезавтра.",
            },
            {
              en: "School **begins** next week.",
              ru: "Занятия в школе начнутся на следующей неделе.",
            },
            {
              en: "They **arrive** shortly after seven.",
              ru: "Они приедут сразу после семи.",
            },
          ]}
        />

        <p>
          <em>
            2) временным придаточным предложениям. Будущее время в них выражается при помощи наречия
            времени. Главное предложение в составе сложного также может выражать или содержать
            указание на будущее время, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I will go as soon as I **have** the information.",
              ru: "Я выйду, как только буду иметь эту информацию.",
            },
            {
              en: "Wait till they **get** there.",
              ru: "Подожди, пока они туда приедут.",
            },
            {
              en: "You must call us the moment you **arrive** there.",
              ru: "Ты должен будешь нам позвонить, как только туда прибудешь.",
            },
            {
              en: "You will miss the train if you **stay** any longer.",
              ru: "Ты опоздаешь на поезд, если останешься дольше.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Простое настоящее время иногда употребляют для описания чего-то, что произошло в
            прошлом, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In 1939 the Second World War **starts**.",
              ru: "В 1939 году началась Вторая Мировая война.",
            },
            {
              en: "Then the man standing in front of me **turns** around and **threatens** me with the gun.",
              ru: "Внезапно человек, стоявший передо мной, обернулся и стал угрожать мне пистолетом.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с выражениями, часто употребляемыми в разговорной речи. Прочтите их
          внимательно вслух:
        </p>
        <VocabList
          items={[
            { en: "He spoke in a low voice.", ru: "Он говорил тихим голосом." },
            { en: "It’s my turn.", ru: "Сейчас моя очередь." },
            { en: "Nothing of the kind.", ru: "Ничего подобного!" },
            { en: "It won’t do any harm.", ru: "Это не повредит." },
            { en: "How boring!", ru: "Как скучно!" },
            { en: "That’s really too bad.", ru: "Действительно, жаль." },
            { en: "That’s the limit.", ru: "Это переходит всякие границы." },
            { en: "Don’t look at me like that.", ru: "Не смотри так на меня." },
            { en: "Can you manage?", ru: "Ты справишься?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В очередном упражнении мы повторим правила, изученные в первой части этого урока.
          Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В конце 1942 года война начала приобретать нежелательный оборот для немцев.",
              en: "{{At the end of 1942 the war begins to go wrong for the Germans.}}",
            },
            {
              ru: "Затем человек за стойкой сказал, что сейчас моя очередь.",
              en: "{{Then the man behind the counter says it’s my turn.}}",
            },
            {
              ru: "Подожди, пока не убедишься, что это не принесет никакого вреда.",
              en: "{{Wait till you are sure it will not do any harm.}}",
            },
            {
              ru: "Я вступлю в контакт с тобой, как только буду иметь дальнейшие новости.",
              en: "{{I will contact you as soon as I have further news.}}",
            },
            {
              ru: "Магазины откроются через пять минут.",
              en: "{{The shops open in five minutes.}}",
            },
            {
              ru: "Завтра мы с ними будем обедать.",
              en: "{{We dine with them tomorrow.}}",
            },
            {
              ru: "Матч начнется в половину третьего.",
              en: "{{The match begins at half past two.}}",
            },
            {
              ru: "Тем людям уже нельзя помочь.",
              en: "{{Those people are beyond helping.}}",
            },
            {
              ru: "Эта ситуация неуправляема.",
              en: "{{The situation is past control.}}",
            },
            {
              ru: "В самом деле, стоит попробовать?",
              en: "{{Is it really worth trying?}}",
            },
            {
              ru: "Стоит ли за этим ехать так далеко?",
              en: "{{Is it worth travelling a long distance for?}}",
            },
            {
              ru: "Это не может выдержать критики здравомыслящих людей.",
              en: "{{It cannot bear judging by sensible people.}}",
            },
            {
              ru: "Даже если Вы спешите, Вы должны ждать своей очереди.",
              en: "{{Even if you are in a hurry you must wait your turn.}}",
            },
            {
              ru: "Она забыла, что уже накормила кота.",
              en: "{{She forgot that she had already fed the cat.}}",
            },
            {
              ru: "Я забыл известить моих родителей.",
              en: "{{I have forgotten to let my parents know.}}",
            },
            {
              ru: "Она забыла взять с собой свой зонт.",
              en: "{{She forgot to take her umbrella with her.}}",
            },
            {
              ru: "Они никогда не забудут, как проводили здесь эти недели.",
              en: "{{They will never forget spending these weeks here.}}",
            },
            {
              ru: "Помни, что нужно купить несколько апельсинов.",
              en: "{{Remember to buy a few oranges.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Закончим эту часть урока фонетическим упражнением. Прочтите громко вслух слова с
          одинаковыми гласными:
        </p>
        <div>
          <p>
            secret — receiver — cheap — three — feel
            <br />
            operator — policy — contract — confident — mop
            <br />
            phone — owe — post — enclose — so
            <br />
            answer — parcel — car — overdraft — half
          </p>
        </div>
      </Group>
    </>
  );
}
