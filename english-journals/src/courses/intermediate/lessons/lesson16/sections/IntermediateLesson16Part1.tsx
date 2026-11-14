import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson16Part1() {
  return (
    <>
      <h2>УРОК 16. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Начинаем урок с повторения слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Вставьте в английские предложения одно из следующих слов: 1. clothes　2. buttons　3.
            hat　4. collar　5. sleeves　6. pocket　7. skirt　8. blouse　9. handbag　10.
            necklace　11. ear-ring　12. jersey
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Я потерял одну из пуговиц на пальто.",
                en: "I have lost one of the {{buttons}} on my coat.",
              },
              {
                ru: "Она всегда носит брюки; мы никогда не видели ее в юбке.",
                en: "She always wears trousers; we have never seen her in a {{skirt}}.",
              },
              {
                ru: "Ее кошелек в ее сумочке.",
                en: "Her purse is in her {{handbag}}.",
              },
              {
                ru: "Воротник вашей рубашки грязный.",
                en: "The {{collar}} of your shirt is dirty.",
              },
              {
                ru: "Она купила платье с короткими рукавами.",
                en: "She bought a dress with short {{sleeves}}.",
              },
              {
                ru: "Она носила серебряные серьги.",
                en: "She was wearing silver {{ear-rings}}.",
              },
              {
                ru: "Вам не нужно носить свитер летом.",
                en: "You needn’t wear a {{jersey}} in summer.",
              },
              {
                ru: "Вы когда-нибудь видели ее в этой одежде?",
                en: "Have you ever seen her in these {{clothes}}?",
              },
              {
                ru: "Его шляпу сдуло ветром.",
                en: "His {{hat}} was blown off by the wind.",
              },
              {
                ru: "Она получила золотое ожерелье от своего жениха.",
                en: "She got a golden {{necklace}} from her fiance.",
              },
              {
                ru: "У мальчика в кармане были самые странные вещи.",
                en: "The boy had the strangest things in his {{pocket}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            В следующем упражнении мы повторим уже знакомые слова и обороты. Заполните пропуски в
            английских предложениях:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Вскоре это выйдет из моды.",
                en: "It will be {{out of fashion}} after a short time.",
              },
              {
                ru: "Не знаю, нравится ли мне это. Мне придется это примерить.",
                en: "I don’t know if I like it. I’ll have to {{try it on}}.",
              },
              {
                ru: "Ей нравится носить эту шерстяную юбку.",
                en: "She likes to wear this {{woollen}} skirt.",
              },
              { ru: "Дайте нам время одеться.", en: "Give us time to {{dress}}." },
              {
                ru: "Они переодевались к ужину.",
                en: "They were {{changing}} for dinner.",
              },
              { ru: "Это подходит?", en: "Does it {{fit}}?" },
              {
                ru: "Я надеюсь, это водонепроницаемо?",
                en: "I hope it is {{waterproof}}?",
              },
              {
                ru: "Он носит это только по воскресеньям.",
                en: "He {{wears}} it only on Sundays.",
              },
              { ru: "Что вяжет твоя мать?", en: "What is your mother {{knitting}}?" },
              {
                ru: "Вскоре мы промокли.",
                en: "After a short time we were {{soaked}}.",
              },
              { ru: "Застегни свою куртку на молнию.", en: "{{Zip up}} your jacket." },
              {
                ru: "Он одевается по последней моде.",
                en: "He dresses in the {{latest}} fashion.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В грамматическом упражнении Вы повторите употребление прошедшего (
          <strong>Past Perfect</strong>) и настоящего завершенного (<strong>Present Perfect</strong>
          ) времен. Заполните пропуски в английских предложениях соответствующими временными формами
          глаголов:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Она торопилась.", en: "She {{was}} in a hurry." },
            { ru: "Вас там не было?", en: "{{Weren’t}} you there?" },
            { ru: "У них не было холодильника.", en: "They {{had}} no fridge." },
            {
              ru: "Перед нами было долгое путешествие.",
              en: "We {{had}} a long journey before us.",
            },
            {
              ru: "Они больше не работали в тот день.",
              en: "They {{didn’t}} work any more that day.",
            },
            { ru: "Что он сделал потом?", en: "What {{did}} he do then?" },
            { ru: "Она тебя ждала.", en: "She {{has waited}} for you." },
            { ru: "Я ездила туда в прошлом году.", en: "I {{went}} there last year." },
            { ru: "Он не видел этого фильма.", en: "He {{hasn’t}} seen this film." },
            { ru: "Я вижу, что прошел дождь.", en: "I see that it {{has rained}}." },
            {
              ru: "Жаль, что у них нет для меня времени.",
              en: "I wish they {{had}} time for me.",
            },
            {
              ru: "Подожди, пока мы не получим дальнейшей информации!",
              en: "Wait till we {{have made}} further enquiries!",
            },
            {
              ru: "Могли бы Вы взглянуть на это?",
              en: "{{Could}} you have a look at it?",
            },
            {
              ru: "Я положил это где-то здесь.",
              en: "I {{have put}} it somewhere here.",
            },
            { ru: "Мы еще не много выучили.", en: "We {{haven’t learnt}} much yet." },
            {
              ru: "На этой неделе я видел много программ.",
              en: "I {{have seen}} many programmes this week.",
            },
            {
              ru: "Они объявили это прошлой ночью.",
              en: "Last night they {{announced}} it.",
            },
            { ru: "Мы не получили денег.", en: "We {{haven’t got}} the money." },
            {
              ru: "Я помогу Вам, как только (я) почищу этот картофель.",
              en: "I shall help you as soon as I {{have peeled}} these potatoes.",
            },
            {
              ru: "Многие цены поднялись за этот год.",
              en: "Many prices {{have risen}} this year.",
            },
            {
              ru: "Что ты делал, когда пошел дождь?",
              en: "What {{did you do}} when it rained?",
            },
            {
              ru: "Сколько денег ты заработал?",
              en: "How much money {{have you earned}}?",
            },
            { ru: "Это случилось прошлым летом.", en: "It {{happened}} last summer." },
            {
              ru: "Мы ничего от них не слышали.",
              en: "We {{have heard}} nothing from them.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вот новые слова этого урока. Поработайте над их произношением и переводом:</p>
        <VocabList
          items={[
            { en: "the Bible", ru: "Библия" },
            { en: "the Devil", ru: "дьявол" },
            { en: "Pope", ru: "Папа" },
            { en: "Creation", ru: "сотворение (мира)" },
            { en: "creature", ru: "создание, существо" },
            { en: "commandment", ru: "заповедь" },
            { en: "blessing", ru: "благословение" },
            { en: "Holy Mass", ru: "святая месса" },
            { en: "Gospel", ru: "Евангелие" },
            { en: "baptism", ru: "крещение" },
            { en: "temptation", ru: "искушение" },
            { en: "reward", ru: "награда" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим их для лучшего запоминания в другой последовательности:</p>
        <VocabList
          items={[
            { en: "blessing", ru: "благословение" },
            { en: "Pope", ru: "Папа" },
            { en: "commandment", ru: "заповедь" },
            { en: "reward", ru: "награда" },
            { en: "the Devil", ru: "дьявол" },
            { en: "creature", ru: "создание, существо" },
            { en: "Gospel", ru: "Евангелие" },
            { en: "the Bible", ru: "Библия" },
            { en: "Creation", ru: "сотворение (мира)" },
            { en: "baptism", ru: "крещение" },
            { en: "Holy Mass", ru: "святая месса" },
            { en: "temptation", ru: "искушение" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим новые слова в предложениях. Читайте их вслух и следите за русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**The Devil** is the enemy of everything that is good.",
              ru: "Дьявол - враг всего, что есть хорошего.",
            },
            {
              en: "You have my **blessing**.",
              ru: "Я даю Вам (*досл.*: У Вас есть) мое благословение.",
            },
            {
              en: "Their **baptism** took place on the same day.",
              ru: "Их крещение состоялось в тот же день.",
            },
            {
              en: "**The Pope** is the head of the Roman Catholic Church.",
              ru: "Папа - глава Римско-католической церкви.",
            },
            {
              en: "The animals are God’s **creatures** too.",
              ru: "Животные - тоже создания божьи.",
            },
            {
              en: "We have to obey the Ten Commandments.",
              ru: "Мы должны следовать десяти заповедям.",
            },
            {
              en: "We attend **Holy Mass** every Sunday.",
              ru: "Мы ходим на святую мессу каждое воскресенье.",
            },
            {
              en: "**The Gospel** is God’s own word.",
              ru: "Евангелие - это слово Божье.",
            },
            {
              en: "Heaven will be your **reward**.",
              ru: "Небеса будут Вашей наградой.",
            },
            {
              en: "Where do we find the story about the **Creation** of the world?",
              ru: "Где мы найдем историю о сотворении мира?",
            },
            {
              en: "The temptation was too strong for me.",
              ru: "Искушение было слишком сильным для меня.",
            },
            {
              en: "What parts does **the Bible** consist of?",
              ru: "Из каких частей состоит Библия?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Самостоятельно заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "О чем вторая заповедь?",
              en: "What is the second {{Commandment}} about?",
            },
            {
              ru: "Папа (Римский) должен выступать сегодня вечером по телевизору.",
              en: "The {{Pope}} is to speak on television tonight.",
            },
            {
              ru: "Такие люди-благословение для мира.",
              en: "Such people are a {{blessing}} to the world.",
            },
            {
              ru: "Вы регулярно читаете Библию?",
              en: "Do you read the {{Bible}} regularly?",
            },
            {
              ru: "Когда начнется святая месса?",
              en: "What time will the {{Holy Mass}} begin?",
            },
            {
              ru: "Мы видели в зоопарке очень странные создания.",
              en: "We saw the strangest {{creatures}} at the zoo.",
            },
            {
              ru: "Закончилось ли сотворение мира за семь дней?",
              en: "Was {{Creation}} finished in seven days?",
            },
            {
              ru: "Мы дали им награду за их тяжелый труд.",
              en: "We gave them the {{reward}} for their hard work.",
            },
            { ru: "Дьявол очень коварен.", en: "The {{Devil}} is very cunning." },
            {
              ru: "Мы поднимаемся с мест, когда нам собираются читать Евангелие.",
              en: "We rise from our seats when the {{Gospel}} is going to be read to us.",
            },
            { ru: "Искушение повсюду.", en: "{{Temptation}} is everywhere." },
            {
              ru: "Крещение ребенка нельзя откладывать.",
              en: "The child’s {{baptism}} mustn’t be postponed.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь ознакомьтесь с последней группой новых слов:</p>
        <VocabList
          items={[
            { en: "biblical", ru: "библейский" },
            { en: "to resist", ru: "устоять, сопротивляться" },
            { en: "evil", ru: "зло" },
            { en: "to command", ru: "приказывать" },
            { en: "creative", ru: "творческий, созидательный" },
            { en: "to baptize", ru: "крестить" },
            { en: "to create", ru: "создавать" },
            { en: "edifying", ru: "поучительный" },
            { en: "to bless", ru: "благословить" },
            { en: "merciful", ru: "милостивый" },
            { en: "to tempt", ru: "искушать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          И еще одно новое слово - <strong>irresistible</strong>. Его значение хорошо передает
          следующее предложение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It is **irresistible**.",
              ru: "Перед этим нельзя устоять.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Внимательно прочитайте предложения, в которых употреблены новые слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We heard an **edifying** sermon this morning.",
              ru: "Сегодня утром мы слушали поучительную проповедь.",
            },
            {
              en: "The Pope **blessed** the people in the square.",
              ru: "Папа (Римский) благословил людей на площади.",
            },
            { en: "God is **merciful**.", ru: "Бог милостив." },
            {
              en: "Could you **resist** the temptation?",
              ru: "Вы могли устоять перед искушением?",
            },
            {
              en: "This is a beautiful **biblical** story.",
              ru: "Это великолепная библейская история.",
            },
            {
              en: "God **created** the world in six days.",
              ru: "Бог создал свет за шесть дней.",
            },
            {
              en: "One ought to return good for **evil**.",
              ru: "Следует отвечать добром на зло.",
            },
            {
              en: "He **commanded** his men to attack.",
              ru: "Он приказал своим людям атаковать.",
            },
            {
              en: "The discount was **irresistible**.",
              ru: "Нельзя было устоять перед скидкой.",
            },
            {
              en: "She has often been **tempted** to buy something new.",
              ru: "У нее часто было искушение купить что-то новое.",
            },
            {
              en: "The child will be **baptized**.",
              ru: "Ребенка окрестят.",
            },
            {
              en: "He has many **creative** ideas.",
              ru: "У него много творческих идей.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он раскаивается в дурном поведении.",
              en: "He repents the {{evil}} behaviour.",
            },
            {
              ru: "Какую библейскую историю читали дети?",
              en: "What {{biblical}} story did the children read?",
            },
            {
              ru: "Нельзя было устоять перед предложенной зарплатой.",
              en: "The offered wages were {{irresistible}}.",
            },
            {
              ru: "Труд того композитора не очень творческий.",
              en: "That composer’s work is not very {{creative}}.",
            },
            {
              ru: "В какой церкви тебя крестили?",
              en: "In what church were you {{baptized}}?",
            },
            {
              ru: "Поучительное слово может помочь людям поступать правильно.",
              en: "An {{edifying}} word can help people to do the right things.",
            },
            {
              ru: "Я дразнил собаку куском мяса.",
              en: "I {{tempted}} the dog with a piece of meat.",
            },
            {
              ru: "Может ли милостивый Бог проклять вас навечно?",
              en: "Can a {{merciful}} God condemn you forever?",
            },
            {
              ru: "Священник благословил всех нас.",
              en: "The priest {{blessed}} all of us.",
            },
            {
              ru: "Мы делали то, что нам приказали делать.",
              en: "We did what we were {{commanded}} to do.",
            },
            {
              ru: "Я не мог больше устоять перед соблазном открыть это.",
              en: "I could no longer {{resist}} the temptation to open it.",
            },
            {
              ru: "Мы создадим вам иную возможность.",
              en: "We shall {{create}} another opportunity for you.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вы уже знаете, что вспомогательный глагол <strong>shall</strong> употребляется для
            образования будущего времени (<strong>Future Indefinite Tense</strong>) в 1 лице
            единственного и множественного числа:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **shall do** it as soon as possible.",
              ru: "Я *сделаю* это, как только смогу.",
            },
            {
              en: "We **shall go** there tomorrow.",
              ru: "Мы *пойдем* туда завтра.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Как вспомогательный глагол <strong>shall</strong> употребляется также в вопросительных
            предложениях о желании сделать что-то:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Shall I** pour you another cup of tea?",
              ru: "Вам налить еще чашку чая?",
            },
            {
              en: "**Shall I** open the window?",
              ru: "Мне открыть окно?",
            },
            {
              en: "**Shall we** write a letter to him?",
              ru: "Нам написать ему письмо?",
            },
            { en: "**Shall they** check it?", ru: "Им проверить это?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вы уже познакомились со вспомогательным глаголом <strong>should</strong> в предложениях
            сослагательного наклонения:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **should buy** it if I had more money.",
              ru: "Я *бы купил* это, если бы у меня было больше денег.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Глагол <strong>should</strong> близок по значению к глаголу <strong>to ought to</strong>.
          Он употребляется для выражения
        </p>
        <p>
          1) <em>морального долга</em> или <em>обязанности</em>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **should** help them as much as he can.",
              ru: "Ему следует помочь им, насколько он может.",
            },
            {
              en: "You **should not** go out without a coat.",
              ru: "Вам не следует выходить без пальто.",
            },
            {
              en: "She **shouldn’t** say such things.",
              ru: "Ей не следует говорить такие вещи.",
            },
          ]}
        />
        <p>
          2) чего-то <em>вероятного</em>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **should** know this because he often goes there.",
              ru: "Он должен бы знать это, так как он часто туда ходит.",
            },
            {
              en: "It **should** be good, if so many people buy it.",
              ru: "Это должно быть хорошим, если столько людей покупают это.",
            },
          ]}
        />
        <p>
          В разговорной речи чаще употребляют <strong>should</strong>, чем <strong>ought to</strong>
          .
        </p>
      </Group>
      <Group>
        <p>
          <em>
            <strong>Should</strong> употребляется в условных предложениях во всех лицах и числах,
            если выполнение условия маловероятно. В русском языке при переводе употребляются
            выражения типа <strong>в случае, если</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**If** he **should** ask, don’t tell him.",
              ru: "Если он Вас спросит, не говорите ему.",
            },
            {
              en: "**If** that **should** happen, it would be better to leave.",
              ru: "Случись такое, лучше было бы уехать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Should</strong> можно также употреблять в вопросах, выражающих сомнение. В
            русском языке в таком предложении употребляется обычно слово <strong>зачем</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Why **should** I do such a thing?",
              ru: "*Зачем* мне это делать?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполняя следующее упражнение, Вы проверите, насколько Вы освоили грамматический материал.
          Переведите на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я буду проверять твою работу ежедневно.",
              en: "{{I shall check your work daily.}}",
            },
            {
              ru: "Мы будем поддерживать тебя, сколько сможем.",
              en: "{{We shall support you as much as we can.}}",
            },
            {
              ru: "Мне пойти и принести это Вам?",
              en: "{{Shall I go and get it for you?}}",
            },
            { ru: "Нам поднести Ваш багаж?", en: "{{Shall we carry your luggage?}}" },
            { ru: "Им подождать на улице?", en: "{{Shall they wait outside?}}" },
            {
              ru: "Вам следует научить этому своих детей.",
              en: "{{You should teach that to your children.}}",
            },
            {
              ru: "Дети должны слушаться своих родителей.",
              en: "{{Children should obey their parents.}}",
            },
            { ru: "Этого должно хватить.", en: "{{This should be sufficient.}}" },
            {
              ru: "Если он это сделал, это должно быть хорошо.",
              en: "{{If he has made it, it should be good.}}",
            },
            {
              ru: "Напишите ему, если он забудет.",
              en: "{{Write to him if he should forget.}}",
            },
            {
              ru: "В случае, если пойдет дождь, я приеду автобусом.",
              en: "{{If it should rain I’ll come by bus.}}",
            },
            { ru: "Зачем ему Вас слушать?", en: "{{Why should he listen to you?}}" },
            {
              ru: "Зачем ей выходить за него замуж?",
              en: "{{Why should she marry him?}}",
            },
            {
              ru: "Это должно быть теперь вам ясно.",
              en: "{{It should be clear to you now.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вспомогательный глагол <strong>will</strong> также употребляется при образовании
            простого будущего времени (<strong>Future Indefinite Tense</strong>) во всех лицах,
            кроме 1 лица:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **will finish** it tomorrow.",
              ru: "Он *закончит* это завтра.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вспомогательный глагол <strong>will</strong> также употребляется для выражения
          </em>
        </p>
        <p>
          <em>1) воли или намерения говорящего:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We can and **will** do it.",
              ru: "Мы можем и сделаем это.",
            },
            {
              en: "I **will** never believe it.",
              ru: "Я никогда в это не поверю.",
            },
          ]}
        />
        <p>
          <em>2) вежливой просьбы:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Will** you go and ask her, please?",
              ru: "Не пойдете ли Вы и не спросите ли ее?",
            },
            {
              en: "**Won’t** you join us?",
              ru: "Не хотите ли к нам присоединиться?",
            },
          ]}
        />
        <p>
          <em>3) приказа:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You **will** clean it before you leave.",
              ru: "Вы уберете это, прежде чем Вы уйти.",
            },
            {
              en: "You **will** wait here.",
              ru: "Вы подождете здесь.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В отрицательных предложениях, где подлежащим является неодушевленное существительное,
            глагол <strong>will</strong> может означать{" "}
            <strong>невозможность совершения действия</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This wood **will not (won’t)** burn.",
              ru: "Это дерево *не будет гореть*.",
            },
            {
              en: "The door **will not** open.",
              ru: "Дверь *не откроется*.",
            },
            {
              en: "The watch **will not (won’t)** work.",
              ru: "Часы *не будут работать*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В итоговом упражнении этой части урока обобщен весь изученный грамматический материал
          этого урока. Переведите предложения на английский язык и проверьте, как Вы усвоили
          изученное:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он это сделает независимо от того, что я скажу.",
              en: "{{He will do it, no matter what I say.}}",
            },
            { ru: "Это окно не откроется.", en: "{{This window will not open.}}" },
            {
              ru: "Вы разве не останетесь на ужин?",
              en: "{{Won’t you stay for dinner?}}",
            },
            {
              ru: "Согласитесь, этого нельзя изменить.",
              en: "{{You will agree it can’t be changed.}}",
            },
            {
              ru: "Ему следует подождать, пока он не узнает об этом больше.",
              en: "{{He should wait until he knows more about it.}}",
            },
            { ru: "Этого должно быть достаточно.", en: "{{This should be enough.}}" },
            {
              ru: "Вы вернетесь до шести часов.",
              en: "{{You will be back before six.}}",
            },
            {
              ru: "Я посмотрю, что в том письме.",
              en: "{{I shall see what is in that letter.}}",
            },
            {
              ru: "Зачем нам ждать еще неделю?",
              en: "{{Why should we wait another week?}}",
            },
            {
              ru: "Джон должен знать, так как он там долго жил.",
              en: "{{John should know because he lived there for a long time.}}",
            },
            {
              ru: "Сначала они захотят увидеть это.",
              en: "{{They will want to see it first.}}",
            },
            {
              ru: "Он поймет, что этого нельзя было сделать раньше.",
              en: "{{He will understand that it couldn’t be done any sooner.}}",
            },
            {
              ru: "Сначала мы получим свои деньги.",
              en: "{{We will have our money first.}}",
            },
            {
              ru: "Если нам случится опоздать, Вам не следует ждать нас.",
              en: "{{If we should be late, you needn’t wait for us.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В конце этого урока упражнение на произношение. Прочтите выразительно вслух группы слов с
          одинаковыми гласными:
        </p>
        <p>
          devil - bless - tempt - tell - edifying
          <br />
          evil - priest - eager - preach - green
          <br />
          creation - temptation - grace - table - same
          <br />
          baptism - mass - damn - charity - am
        </p>
      </Group>
    </>
  );
}
