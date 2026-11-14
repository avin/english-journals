import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson03Part2() {
  return (
    <>
      <h2>УРОК 3. ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Вставьте в предложения данные слова:</p>
          <p>
            1. through　2. behind　3. green　4. blue　5. short
            <br />
            6. long　7. four　8. seven　9. five times　10. to do
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Что за этой стеной?", en: "What is {{behind}} that wall?" },
              {
                ru: "Сколько раз Вы пытались? - Пять раз.",
                en: "How often have you tried? - {{Five times}}",
              },
              {
                ru: "Существует четыре времени года.",
                en: "There are {{four}} seasons.",
              },
              {
                ru: "Летом небо часто голубое.",
                en: "In summer the sky is often {{blue}}.",
              },
              {
                ru: "Он не собирается этого делать.",
                en: "He is not going {{to do}} that.",
              },
              {
                ru: "В той стране листья всегда зеленые.",
                en: "In that country the leaves are always {{green}}.",
              },
              {
                ru: "Длительное путешествие занимает много времени.",
                en: "A {{long}} journey takes much time.",
              },
              { ru: "В неделе семь дней.", en: "There are {{seven}} days in a week." },
              {
                ru: "Из окна пробивался слабый свет.",
                en: "Only little light came {{through}} the window.",
              },
              {
                ru: "Это пальто очень короткое для высокого человека.",
                en: "This coat is too {{short}} for a tall person.",
              },
              {
                ru: "Твои волосы снова становятся слишком длинными.",
                en: "You hair is getting too {{long}} again.",
              },
              {
                ru: "В часе четыре четверти.",
                en: "There are {{four}} quarters in an hour.",
              },
              {
                ru: "Они путешествовали через старую деревню.",
                en: "They travelled {{through}} an old village.",
              },
              {
                ru: "Летом он часто носит шорты.",
                en: "In summer he often wears {{short}} trousers.",
              },
              { ru: "Почему ты это сделал?", en: "Why did you {{do}} that?" },
              {
                ru: "Восемь минус один равно семи.",
                en: "Eight minus one makes {{seven}}.",
              },
              {
                ru: "Те голубые цветы красивы.",
                en: "Those {{blue}} flowers are beautiful.",
              },
              {
                ru: "Эта трава уже не зеленая.",
                en: "This grass is no longer {{green}}.",
              },
              {
                ru: "Книга упала за парту.",
                en: "The book has fallen {{behind}} that desk.",
              },
              {
                ru: "Тебе придется делать это пять раз.",
                en: "You will have to do this {{five times}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Упражнение на этой странице связано с разделом «Грамматического справочника», пункты
          которого указаны на полях.
        </p>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "(Вы) Веселитесь?", en: "Are you enjoying {{yourself}}?" },
            { ru: "Он видит себя учителем.", en: "He sees {{himself}} as a teacher." },
            {
              ru: "Им нужно укрыться на таком холоде.",
              en: "They have to cover {{themselves}} in this cold.",
            },
            {
              ru: "Она действительно может сама себя обеспечивать?",
              en: "Can she really support {{herself}}?",
            },
            {
              ru: "Я предложу себя в качестве шофера.",
              en: "I shall offer {{myself}} as a driver.",
            },
            {
              ru: "Сначала тебе нужно на себя посмотреть.",
              en: "You have to look at {{yourself}} first.",
            },
            {
              ru: "Тот ребенок сам научился ходить.",
              en: "That child taught {{itself}} to walk.",
            },
            {
              ru: "После несчастного случая мы вскоре пришли в себя.",
              en: "After the accident we were soon {{ourselves}} again.",
            },
            {
              ru: "Ты должен сам написать то письмо.",
              en: "You have to write that letter {{yourself}}.",
            },
            {
              ru: "Мы сами починили (эту) машину.",
              en: "We repaired the car {{ourselves}}.",
            },
            {
              ru: "Он и сам забыл это сделать.",
              en: "He {{himself}} has forgotten to do it.",
            },
            {
              ru: "Мне нравится стакан, но само пиво плохое.",
              en: "I like the glass but the beer {{itself}} is bad.",
            },
            {
              ru: "Вы сами должны присматривать (ухаживать) за своими детьми.",
              en: "You {{yourself}} have to look after your children.",
            },
            {
              ru: "Он может сам пойти и посмотреть.",
              en: "He can go and see for {{himself}}.",
            },
            {
              ru: "Она когда-нибудь летала сама?",
              en: "Has she ever flown {{herself}}?",
            },
            {
              ru: "Я купил себе новое пальто.",
              en: "I have bought {{myself}} a new coat.",
            },
            {
              ru: "В нашем распоряжении была вся квартира.",
              en: "We had all the apartment to {{ourselves}}.",
            },
            {
              ru: "Они могут это сами сделать?",
              en: "Can they do this {{themselves}}?",
            },
            {
              ru: "Она сама заработала (эти) деньги.",
              en: "She has earned the money {{herself}}.",
            },
            {
              ru: "Мы сами почти никогда не выходим.",
              en: "We hardly ever go out {{ourselves}}.",
            },
            { ru: "Я сам проверю шины.", en: "I shall check the tyres {{myself}}." },
            {
              ru: "Мы сами набрали (этот) номер.",
              en: "We have dialled the number {{ourselves}}.",
            },
            {
              ru: "Капитан сам вел самолет.",
              en: "The captain flew the plane {{himself}}.",
            },
            {
              ru: "Сам вход был не виден.",
              en: "The entrance {{itself}} was not visible.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте новые существительные вслух и обратите внимание на их перевод:</p>
        <VocabList
          items={[
            { en: "rack", ru: "подставка, вешалка, полка (в поезде)" },
            { en: "view", ru: "вид (из окна)" },
            { en: "emergency", ru: "чрезвычайная ситуация" },
            { en: "corridor", ru: "коридор" },
            { en: "sleeping-car", ru: "спальный вагон" },
            { en: "dining-car", ru: "вагон-ресторан" },
            { en: "porter", ru: "носильщик" },
            { en: "emergency brake", ru: "стоп-кран" },
            { en: "emergency exit", ru: "запасной выход" },
            { en: "fellow-passengers", ru: "попутчики" },
            { en: "queue", ru: "очередь" },
            { en: "draught", ru: "сквозняк" },
          ]}
        />
      </Group>
      <Group>
        <p>Еще раз прочитаем их в другом порядке:</p>
        <VocabList
          items={[
            { en: "emergency exit", ru: "запасной выход" },
            { en: "draught", ru: "сквозняк" },
            { en: "sleeping-car", ru: "спальный вагон" },
            { en: "rack", ru: "подставка, вешалка, полка (в поезде)" },
            { en: "emergency brake", ru: "стоп-кран" },
            { en: "porter", ru: "носильщик" },
            { en: "fellow-passengers", ru: "попутчики" },
            { en: "queue", ru: "очередь" },
            { en: "corridor", ru: "коридор" },
            { en: "dining-car", ru: "вагон-ресторан" },
            { en: "view", ru: "вид из окна" },
            { en: "emergency", ru: "чрезвычайная ситуация" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим новые слова в простых предложениях. Прочитайте их вслух, обращая внимание на
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "What a **view** we have from here!",
              ru: "Какой у нас отсюда вид!",
            },
            {
              en: "Don’t forget where the **emergency exit** is.",
              ru: "Не забудьте, где запасной выход.",
            },
            {
              en: "The rest of our luggage is in **the corridor**.",
              ru: "Остальной наш багаж в коридоре.",
            },
            {
              en: "Do you know any of our **fellow-passengers**?",
              ru: "Ты знаешь кого-нибудь из наших попутчиков?",
            },
            {
              en: "There is a **draught** here.",
              ru: "Здесь сквозняк.",
            },
            {
              en: "**The dining-car** is crowded.",
              ru: "Вагон-ресторан переполнен.",
            },
            {
              en: "Put it on the **rack**.",
              ru: "Положи это на полку.",
            },
            {
              en: "There is a **queue** at the ticket-window.",
              ru: "В кассу очередь.",
            },
            {
              en: "Something has been stolen from **the sleeping-car**.",
              ru: "Из спального вагона что-то украли.",
            },
            {
              en: "What will you do in an **emergency**?",
              ru: "Что ты будешь делать в чрезвычайной ситуации?",
            },
            {
              en: "Use the **emergency brake** only if necessary.",
              ru: "Пользуйтесь стоп-краном только в случае необходимости.",
            },
            {
              en: "I can’t find a **porter**.",
              ru: "Я не могу найти носильщика.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь самостоятельно употребите одно из новых слов в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Если ты откроешь окно, будет сквозняк.",
              en: "If you open the window, there will be a {{draught}}.",
            },
            {
              ru: "Наши попутчики были итальянцами.",
              en: "Our {{fellow-passengers}} were Italians.",
            },
            { ru: "Не срывайте стоп-кран!", en: "Don’t pull the {{emergency}} brake!" },
            {
              ru: "Я голоден. Идем в вагон-ресторан.",
              en: "I’m hungry, let’s go to the {{dining-car}}.",
            },
            {
              ru: "Не кладите багаж в коридоре.",
              en: "Don’t put your luggage in the {{corridor}}.",
            },
            {
              ru: "Из поезда у нас был вид на море.",
              en: "From the train we had the {{view}} of the sea.",
            },
            {
              ru: "Очередь становится длиннее и длиннее.",
              en: "The {{queue}} is growing longer and longer.",
            },
            {
              ru: "Мы не могли найти запасной выход.",
              en: "We couldn’t find the {{emergency}} exit.",
            },
            {
              ru: "Носильщик отнес мой чемодан в поезд.",
              en: "The {{porter}} carried my suitcase into the train.",
            },
            {
              ru: "Я рад, что (в этом поезде) есть спальный вагон.",
              en: "I’m glad there is a {{sleeping-car}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите группу новых слов вслух, работая над произношением и переводом:</p>
        <VocabList
          items={[
            { en: "incomplete", ru: "неполный" },
            { en: "to entrust to", ru: "вверять, поручать, доверять" },
            { en: "incorrect", ru: "неправильный, неверный" },
            { en: "to recognize", ru: "узнавать" },
            { en: "brief", ru: "краткий, короткий" },
            { en: "to smuggle", ru: "заниматься контрабандой" },
            { en: "timid", ru: "робкий" },
            { en: "to book for", ru: "заранее записаться (приобрести), забронировать место" },
            { en: "talkative", ru: "болтливый, разговорчивый" },
            { en: "to act", ru: "вести себя" },
            { en: "anxious", ru: "озабоченный, стремящийся, желающий" },
            { en: "to wave", ru: "махать рукой" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь эти же слова в другом порядке. Прочитайте их еще раз очень внимательно:</p>
        <VocabList
          items={[
            { en: "timid", ru: "робкий" },
            { en: "to book for", ru: "записаться, занять место заранее, заказать" },
            { en: "anxious", ru: "озабоченный, стремящийся, желающий" },
            { en: "incomplete", ru: "неполный" },
            { en: "to wave", ru: "махать рукой" },
            { en: "to entrust to", ru: "вверять, поручать, доверять" },
            { en: "brief", ru: "краткий, короткий" },
            { en: "talkative", ru: "болтливый, разговорчивый" },
            { en: "to recognize", ru: "узнавать" },
            { en: "to smuggle", ru: "заниматься контрабандой" },
            { en: "to act", ru: "вести себя" },
            { en: "incorrect", ru: "неправильный, неверный" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите предложения вслух в
          соответствии с транскрипцией, стараясь запомнить перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They are **waving** to us from the platform.",
              ru: "Они машут нам с платформы.",
            },
            {
              en: "He is **anxious** to see his parents again.",
              ru: "Он очень хочет снова увидеть своих родителей.",
            },
            {
              en: "He is too **timid** to speak to people he doesn’t know.",
              ru: "Он слишком робок для того, чтобы разговаривать с людьми, которых он не знает.",
            },
            {
              en: "I am back from a **brief** holiday.",
              ru: "Я вернулся из короткого отпуска.",
            },
            {
              en: "This information is **incorrect**.",
              ru: "Эта информация неверна.",
            },
            {
              en: "She knows how to **act** in an emergency.",
              ru: "Она знает, как вести себя в чрезвычайной ситуации.",
            },
            {
              en: "This time-table is **incomplete**.",
              ru: "Это расписание неполное.",
            },
            {
              en: "Is it easy to **smuggle** things?",
              ru: "Легко заниматься контрабандой товаров?",
            },
            {
              en: "The people in our compartment were very **talkative**.",
              ru: "Люди в нашем купе были очень разговорчивыми.",
            },
            {
              en: "Can I **entrust** this to the porter?",
              ru: "Могу я это доверить носильщику?",
            },
            {
              en: "He **didn’t recognize** her.",
              ru: "Он ее не узнал.",
            },
            {
              en: "They **have booked** for Austria.",
              ru: "Они заказали билеты в Австрию.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь вставьте одно из новых слов в каждое из следующих предложений:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эти новости неполные. Я должен знать больше.",
              en: "This news is {{incomplete}}. I have to know more.",
            },
            {
              ru: "Его задержали за контрабанду.",
              en: "He has been arrested for {{smuggling}}.",
            },
            {
              ru: "Болтливому человеку трудно молчать.",
              en: "It is difficult for a {{talkative}} person to be silent.",
            },
            {
              ru: "Ей очень хочется прибыть на станцию назначения.",
              en: "She is {{anxious}} to arrive at her destination.",
            },
            {
              ru: "Я знаю, что могу доверить детей Вам.",
              en: "I know I can {{entrust}} the children to you.",
            },
            {
              ru: "Сведения, которые Вам сообщили, неверны.",
              en: "The things you have been told are {{incorrect}}.",
            },
            {
              ru: "У нас была лишь короткая беседа.",
              en: "We had only a {{brief}} talk.",
            },
            {
              ru: "Вы когда-нибудь видели такого застенчивого ребенка?",
              en: "Have you ever seen such a {{timid}} child?",
            },
            {
              ru: "Я только что заказал билеты во Львов.",
              en: "I have just {{booked}} for Lvov.",
            },
            {
              ru: "В данной ситуации он может действовать быстро.",
              en: "In such a situation he can {{act}} quickly.",
            },
            {
              ru: "Узнаете ли Вы меня после стольких лет?",
              en: "Will you {{recognize}} me after all these years?",
            },
            {
              ru: "Ребенок махал отцу с платформы.",
              en: "The child {{waved}} to its father from the platform.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Обычно местоимения <strong>he - он, his - его</strong> и <strong>him - ему</strong>{" "}
            употребляются, когда речь идет о человеке (реже животном) мужского пола.
            Существительные, которые могут быть заменены данными местоимениями, соответственно
            являются существительными <strong>мужского рода.</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Where is **John**? -**He** is at school.",
              ru: "Где *Джон*? -*Он* в школе.",
            },
            {
              en: "My **father** lives in Kiev. I’m going to visit **him**.",
              ru: "Мой *отец* живет в Киеве. Я собираюсь посетить *его*.",
            },
            {
              en: "My **friend** told me that **his** father had died.",
              ru: "Мой *друг* сказал мне, что *его* отец умер.",
            },
            {
              en: "That **bull** is very heavy. **He** looks dangerous.",
              ru: "Этот *бык* очень большой. *Он* выглядит угрожающе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Местоимения <strong>she - она</strong> и <strong>her - её</strong> употребляются для
            обозначения человека (реже животного) женского пола. Существительные, которые могут быть
            заменены данными местоимениями, соответственно являются существительными{" "}
            <strong>женского рода.</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Please visit my **mother**. **She** is anxious to see you.",
              ru: "Пожалуйста, навести мою *мать*. *Она* очень хочет тебя видеть.",
            },
            {
              en: "Have you got a **sister**? I would like to meet **her**.",
              ru: "У тебя есть *сестра*? Мне бы хотелось *её* видеть.",
            },
            {
              en: "**Anna** is very sad because **she** has lost **her** purse.",
              ru: "*Анна* очень расстроена, так как *она* потеряла свой кошелек.",
            },
            {
              en: "That is a very good **cow**. Can I buy **her**?",
              ru: "Это очень хорошая *корова*. Я могу *её* купить?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Если у кого-либо есть домашнее животное, то этот человек может обращаться к нему и
            говорить о нем, употребляя местоимения, указывающие на пол животного, а не слова{" "}
            <strong>it</strong> и <strong>its.</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "How long have you had that **dog**? I have had **her** for six years.",
              ru: "Как давно у Вас эта *собака*? *Она* живет у меня уже шесть лет.",
            },
            {
              en: "Have you seen that **cat**? Yes, **she** was in the garden a few minutes ago.",
              ru: "Вы видели ту *кошку*? Да, *она* была в саду несколько минут назад.",
            },
            {
              en: "My **dog** is getting old; **he** sleeps most of the day.",
              ru: "Мой *пес* стареет; *он* спит большую часть дня.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте в следующие предложения необходимые местоимения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Посмотрите на этого утенка. *Он* держится рядом со *своей* (его) матерью.",
              en: "Look at that little duck. {{It}} stays close to {{its}} mother.",
            },
            {
              ru: "Мне все еще нравится этот стол. *Ему* восемь лет.",
              en: "I still like that table. {{It}} is eight years old now.",
            },
            {
              ru: "Вы видели моего сына? Я нигде не могу *его* найти.",
              en: "Have you seen my son? I can’t find {{him}} anywhere.",
            },
            {
              ru: "Пришлите свою сестру ко мне. У меня есть для *нее* работа.",
              en: "Send your sister to me. I have a job for {{her}}.",
            },
            {
              ru: "Вы когда-нибудь видели осла? *У него* очень длинные уши.",
              en: "Have you ever seen a donkey? {{It}} has very long ears.",
            },
            {
              ru: "Я жду автобус. *Он* снова опаздывает.",
              en: "I’m waiting for the bus. {{It}} is late again.",
            },
            {
              ru: "Кошка следит за *своим* (её) котенком очень хорошо.",
              en: "The cat looks after {{her}} young very well.",
            },
            {
              ru: "Его жена преподает английский. *Она* хороший педагог.",
              en: "His wife teaches English. {{She}} is a good teacher.",
            },
            {
              ru: "Я знал, что там была крыса, но я *ее* не видел.",
              en: "I knew there was a rat there but I didn’t see {{it}}.",
            },
            {
              ru: "Вы не сможете купить эту корову. *Она* слишком дорогая.",
              en: "You can’t buy that cow. {{She}} is too much expensive.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Названия сильных и больших животных в английском языке обычно мужского рода, независимо
            от пола самого животного. Аналогично названия маленьких и слабых животных обычно
            женского рода. В соответствии с этим правилом употребляются местоимения{" "}
            <strong>he, his, him</strong> или <strong>she</strong> и <strong>her.</strong>
          </em>
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We saw the **wolf** in the distance. **He** was looking in our direction.",
              ru: "Мы видели *волка* на расстоянии. *Он* смотрел в нашу сторону. (досл.: Он смотрел в нашем направлении.)",
            },
            {
              en: "What do you do with the **cat** during the holidays? I always take **her** with me.",
              ru: "Что Вы делаете с *кошкой* во время отпуска? Я всегда беру *ее* с собой.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вот еще названия нескольких животных:</p>
        <VocabList
          items={[
            { en: "sparrow", ru: "воробей" },
            { en: "ant", ru: "муравей" },
            { en: "eagle", ru: "орел" },
            { en: "otter", ru: "выдра" },
            { en: "badger", ru: "барсук" },
            { en: "weasel", ru: "ласка" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Упражнение на этой странице обобщает изученный новый материал урока. Переведите с русского
          на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Понятно, денег больше не осталось.",
              en: "{{I see, there is no money left.}}",
            },
            {
              ru: "Это необходимо. Неужели ты не понимаешь?",
              en: "{{It is necessary. Don’t you understand?}}",
            },
            {
              ru: "Тебе не нужно мне рассказывать. Я знаю.",
              en: "{{You don’t have to tell me. I know.}}",
            },
            {
              ru: "В (этой) комнате мышь. Она где-то прячется.",
              en: "{{There is a mouse in the room. It is hiding somewhere.}}",
            },
            {
              ru: "Выдра в основном живет в воде. Она хорошо плавает.",
              en: "{{An otter lives mainly in the water. It can swim well.}}",
            },
            {
              ru: "Осторожно, оса! Ее укус очень болезненный.",
              en: "{{Watch out for that wasp! Its sting is very painful.}}",
            },
            { ru: "Я уверен, что ты помнишь.", en: "{{I’m sure you remember.}}" },
            {
              ru: "Не убивай того паука. Это полезное насекомое.",
              en: "{{Don’t kill that spider. It is a useful animal.}}",
            },
            { ru: "Попробуй еще раз!", en: "{{Try again!}}" },
            {
              ru: "Что случилось с собакой? Она не ест.",
              en: "{{What’s wrong with the dog? She doesn’t eat.}}",
            },
            {
              ru: "Вы не возражаете, если я закурю?",
              en: "{{Do you mind if I smoke?}}",
            },
            {
              ru: "Орел ловит мышей. У него очень хорошее зрение.",
              en: "{{The eagle catches mice. It has very good eyes.}}",
            },
            {
              ru: "Этот конь очень сильный. Мы без него не можем обойтись.",
              en: "{{This horse is very strong. We can’t do without him.}}",
            },
            {
              ru: "Не забудь спросить перед тем, как уйдешь.",
              en: "{{Don’t forget to ask before you leave.}}",
            },
            {
              ru: "Где мой багаж? Я положил его на полку.",
              en: "{{Where is my luggage? I’ve put it on the rack.}}",
            },
            {
              ru: "Спроси маму. Она тебе покажет.",
              en: "{{Ask mother. She will show you.}}",
            },
            {
              ru: "Я купил ослика. Он может носить большие тяжести.",
              en: "{{I’ve bought a donkey. It can carry heavy weights.}}",
            },
            {
              ru: "Вот письмо. Прочти его снова.",
              en: "{{Here is the letter. Read it again.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие цепочки слов, работая над произношением гласных:</p>
        <p>
          v<u>iew</u> — n<u>ew</u> — y<u>ou</u> — b<u>eau</u>tiful — f<u>ew</u> — qu<u>eue</u>
          <br />f<u>are</u> — c<u>are</u> — p<u>air</u> — <u>air</u>
          <br />
          dr<u>augh</u>t — <u>a</u>fter — <u>a</u>sk — f<u>ar</u>m — <u>ar</u>m<br />w<u>a</u>ve —
          pl
          <u>a</u>ne — s<u>a</u>me — st<u>a</u>ke
        </p>
      </Group>
    </>
  );
}
