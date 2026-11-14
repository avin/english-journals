import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson01Part1() {
  return (
    <>
      <h2>УРОК 1. ЧАСТЬ ПЕРВАЯ</h2>
      <p>
        Урок начнем с повторения слов, с которыми мы познакомились в уроках курса «Английский для
        среднего уровня».
      </p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами, пользуясь красным фильтром:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Отправь эту посылку железной дорогой.",
                en: "Send this parcel **{{by rail}}**.",
              },
              {
                ru: "Твой сезонный билет уже недействителен.",
                en: "Your *{{season ticket}}* is no longer valid.",
              },
              {
                ru: "Наша поездка в Африку была организована этим бюро путешествий.",
                en: "Our trip to Africa was arranged through this __{{travel agency}}__.",
              },
              {
                ru: "Если ты собираешься в путешествие в Англию, убедись, что твой автомобиль исправен (досл.: в хорошем состоянии).",
                en: "If you're making a {{journey}} to England, make sure that your car is in good condition.",
              },
              {
                ru: "Я с Джоном, который будет нашим гидом в течение нескольких последующих дней.",
                en: "I'm with John, who's going to be our {{guide}} for the next few days.",
              },
              {
                ru: "Не высовывайся из окна.",
                en: "Do not {{lean}} out of the window.",
              },
              {
                ru: "Проводник поезда уже закомпостировал наши билеты.",
                en: "The guard has already {{clipped}} our tickets.",
              },
              {
                ru: "Мы очень здесь скучаем.",
                en: "We're having a {{boring}} time here.",
              },
              {
                ru: "На следующей неделе я буду в отъезде по делам.",
                en: "Next week I'll be away {{on business}}.",
              },
              {
                ru: "Путешествие на самолете очень волнующее.",
                en: "Travelling {{by air}} is very exciting.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            В следующем упражнении повторим использование неопределенного артикля <strong>a</strong>
            . Дополните английские предложения недостающими словами:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Они не впустят тебя без действительного билета.",
                en: "They won't let you in {{without a}} valid ticket.",
              },
              {
                ru: "Для разнообразия ты можешь остаться здесь.",
                en: "You can stay here {{for a}} change.",
              },
              {
                ru: "Нам бы пригодилась двуспальная кровать.",
                en: "We could do {{with a}} double bed.",
              },
              {
                ru: "Он невысокий для взрослого человека.",
                en: "He is small {{for an}} adult.",
              },
              { ru: "Пожалуйста, ешьте вилкой.", en: "Eat {{with a}} fork, please." },
              {
                ru: "Эта фотография была выполнена хорошим фотоаппаратом.",
                en: "This picture was taken {{with a}} good camera.",
              },
              { ru: "Какой же он глупец!", en: "{{What a}} fool he is!" },
              {
                ru: "Это такой прекрасный день для пикника.",
                en: "It is {{such a}} lovely day for a picnic.",
              },
              {
                ru: "Жаль, что они не могли к нам присоединиться.",
                en: "It's {{a pity}} they couldn't join us.",
              },
              {
                ru: "Он как раз ждал такой возможности.",
                en: "He has been waiting for just {{such an}} occasion.",
              },
              {
                ru: "Можно ли сейчас найти работу (в качестве) учителя?",
                en: "Is it possible to get {{a}} job {{as a}} teacher these days?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>

      <Group>
        <p>
          В первой части урока представим слова, которые облегчат Вам написание автобиографии и
          обращения к работодателю на английском языке. Прочтите вслух первую группу новых слов и
          познакомьтесь с их переводом:
        </p>
        <VocabList
          items={[
            { en: "City Council", ru: "Городской Совет, муниципалитет" },
            { en: "to seek", ru: "искать" },
            { en: "resourceful", ru: "изобретательный, находчивый, инициативный" },
            { en: "degree", ru: "степень, звание, диплом" },
            { en: "master’s degree", ru: "звание/степень магистра" },
            { en: "doctor’s degree (or: doctorate)", ru: "звание/степень доктора" },
            { en: "preferably", ru: "предпочтительно, лучше" },
            { en: "willing", ru: "готовый, охотно делающий что-то" },
            { en: "to take on", ru: "брать на себя, приниматься за дело" },
            { en: "challenging", ru: "трудный, требующий усилий и компетентности" },
            { en: "task", ru: "задание, задача" },
            { en: "to launch", ru: "запускать, начинать" },
            { en: "to provide", ru: "обеспечивать, снабжать" },
          ]}
        />
        <p>
          Частицу <strong>to</strong>, которая используется перед инфинитивом глаголов, в
          транскрипции мы будем опускать.
        </p>
      </Group>
      <Group>
        <p>
          Используем теперь новые слова в предложениях. Прочтите их вслух и познакомьтесь с
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**City Council** meetings are held every second week.",
              ru: "Заседания *Городского Совета* происходят каждые две недели.",
            },
            {
              en: "The company is **seeking** commercial travellers.",
              ru: "Фирма *ищет* коммивояжеров.",
            },
            {
              en: "I would never have thought he was such a **resourceful** man.",
              ru: "Я бы никогда не подумал, что он такой *изобретательный* человек.",
            },
            {
              en: "He has a university **degree**.",
              ru: "У него есть университетский *диплом*.",
            },
            {
              en: "I have a **master's degree**.",
              ru: "У меня *степень магистра*.",
            },
            {
              en: "Which of them has a **doctor's degree**?",
              ru: "Кто из них имеет *степень доктора*?",
            },
            {
              en: "I can talk to him at any time, but **preferably** not before two o'clock.",
              ru: "Я могу с ним поговорить в любое время, но *лучше всего* не раньше двух часов.",
            },
            {
              en: "Is John **willing** to cooperate with us?",
              ru: "*Готов* ли Джон сотрудничать с нами?",
            },
            {
              en: "Don't **take on** any extra work.",
              ru: "*Не бери* никакой дополнительной работы.",
            },
            {
              en: "This is a **challenging** problem.",
              ru: "Это очень *трудная, но интересная* проблема.",
            },
            {
              en: "They're **launching** a new attack.",
              ru: "Они *начинают* новую атаку.",
            },
            {
              en: "This letter will **provide** us with the information we need.",
              ru: "Это письмо *даст* нам ту информацию, которая нам нужна.",
            },
            {
              en: "This is a thankless **task**.",
              ru: "Это неблагодарная *задача*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Представим Вам очередную группу новых слов. Читайте их вслух, старательно работая над
          произношением:
        </p>
        <VocabList
          items={[
            { en: "accommodation", ru: "квартира, жилье, приют" },
            { en: "required", ru: "требуемый" },
            { en: "extensively", ru: "широко, значительно" },
            { en: "all over", ru: "везде, повсюду, в целом" },
            { en: "to handle", ru: "управлять, держать в руках, справляться (с чем-то)" },
            { en: "various", ru: "разный, разнообразный" },
            { en: "commensurate (with)", ru: "соразмерный (с)" },
            { en: "essential", ru: "существенный, необходимый" },
            { en: "application", ru: "заявление" },
            { en: "resume", ru: "резюме, анкетные данные, автобиография" },
            { en: "to submit", ru: "представлять (на рассмотрение)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          А вот примеры их использования в предложениях. Прочтите их вслух и познакомьтесь с
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The travel agency will arrange **accommodation** for us.",
              ru: "Бюро путешествий обеспечит нас *жильем*.",
            },
            {
              en: "We're all **required** to show our passports.",
              ru: "Мы все *должны* показать наши паспорта. (досл.: От нас всех требуется показать паспорта.)",
            },
            {
              en: "You will have to read **extensively** this academic year.",
              ru: "В этом академическом году Вы *должны будете много* читать.",
            },
            {
              en: "It was a difficult situation but he **handled** it very well.",
              ru: "Это была сложная ситуация, но он *справился* с ней очень хорошо.",
            },
            {
              en: "For **various** reasons I refuse to do that.",
              ru: "По *разным* причинам я отказываюсь делать это.",
            },
            {
              en: "This salary isn't **commensurate** with your experience.",
              ru: "Эта оплата не *соразмерна* с твоим опытом.",
            },
            {
              en: "Your experience is **essential** for our work.",
              ru: "Твой опыт *необходим* в нашей работе.",
            },
            {
              en: "Write this **application** as quickly as possible.",
              ru: "Напиши это *заявление* как можно быстрее.",
            },
            {
              en: "I'm not sure whether this fact should be included in my **resume**.",
              ru: "Я не уверен, должен ли этот факт входить в мои *анкетные данные*.",
            },
            {
              en: "Your essays should be **submitted** by the end of the week.",
              ru: "Ваши наброски должны быть *представлены* на рассмотрение к концу недели.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь посмотрите, как новые слова используются в связном тексте. Он представляет собой
          объявление, размещенное в газете:
        </p>
        <div>
          <p>
            The City Council seeks a resourceful person with a university degree (preferably a
            master&apos;s or a doctor&apos;s degree), who is willing to take on challenging tasks.
            The Council is now launching a campaign to provide meals and accommodation for children
            in need, and wants a person to take care of it. The person will be required to travel
            extensively all over the country and handle various kinds of situations. Salary
            commensurate with ability and experience. Driving licence essential. Application and
            resume should be submitted to the City Council, Northampton.
          </p>
        </div>

        <p>Сравните текст объявления с переводом:</p>
        <div>
          <p>
            Городской совет ищет инициативного человека с университетским дипломом (желательно со
            степенью магистра или доктора), который готов решать задачи, требующие усилий и
            компетентности. Совет в настоящее время начинает кампанию, целью которой является
            обеспечение продуктами питания и жильем нуждающихся детей. Поэтому совет ищет человека,
            который позаботится об этом. Этот человек должен будет много путешествовать по всей
            стране и уметь найти выход из различных положений. Вознаграждение соответствует
            способностям и опыту. Наличие водительских прав обязательно. Заявление и анкетные данные
            (автобиографию) следует подавать в Городской Совет Нортхэмптона.
          </p>
        </div>
      </Group>
      <p>
        И еще одно замечание по поводу английских университетских степеней и званий. Кроме магистра
        и доктора, можно получить более низкую степень бакалавра:{" "}
        <strong>bachelor&apos;s degree</strong>. Его получают после 2–3 лет учебы.
      </p>
      <Group>
        <p>
          Дополните английские предложения недостающими новыми словами из первой группы. Используйте
          фильтр:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Городской Совет примет окончательное решение по этому делу сегодня после полудня.",
              en: "The {{City Council}} will finally decide about the matter this afternoon.",
            },
            {
              ru: "Она будет искать государственную должность.",
              en: "She will {{seek}} public office.",
            },
            {
              ru: "Почему ты не такой изобретательный, как муж Джейн?",
              en: "Why aren't you as {{resourceful}} as Jane's husband?",
            },
            {
              ru: "Хотелось бы знать, есть ли у него степень магистра.",
              en: "I wonder whether he has a {{master's degree}}.",
            },
            {
              ru: "Моя мама имеет степень доктора.",
              en: "My mother has a {{doctor's degree}}.",
            },
            {
              ru: "Я займусь этой проблемой на этой неделе, вероятнее всего, в пятницу.",
              en: "I'll take care of this problem this week, {{preferably}} on Friday.",
            },
            {
              ru: "Я не понимаю, почему у тебя нет желания учить английский.",
              en: "I don't understand why you're not {{willing}} to learn English.",
            },
            {
              ru: "Я должен брать дополнительную работу, чтобы заработать деньги на отпуск.",
              en: "I have to {{take on}} extra work to earn money for my holiday.",
            },
            {
              ru: "Я надеюсь, что выполню это трудное задание без ошибок.",
              en: "I hope to perform this {{challenging}} task without a mistake.",
            },
            {
              ru: "Твое задание заключается в том, чтобы как можно быстрее решить эту проблему.",
              en: "Your {{task}} is to find a solution to the problem as quickly as possible.",
            },
            {
              ru: "Вы хотите атаковать еще раз?",
              en: "Are you willing to {{launch}} another attack?",
            },
            {
              ru: "Правительство не может обеспечить всех молодых людей работой.",
              en: "The government can't {{provide}} all young people with a job.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Теперь дополните английские предложения недостающими словами из второй группы:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Какое агентство обеспечивает студентов жильем?",
              en: "Which agency arranges student {{accommodation}}?",
            },
            {
              ru: "Никому не нужно к ним присоединяться. (следует использовать слово required)",
              en: "No one is {{required}} to join them.",
            },
            {
              ru: "Автомобиль будет значительно модифицирован.",
              en: "The car will be {{extensively}} modified.",
            },
            {
              ru: "Я хотел бы путешествовать по всему миру так же много, как и он.",
              en: "I'd like to travel {{all over}} the world as much as he does.",
            },
            {
              ru: "Не возьмешься ли ты за это дело?",
              en: "Will you {{handle}} this matter?",
            },
            {
              ru: "Есть много разных вопросов, которые я ему хочу задать.",
              en: "There are {{various}} questions I want to ask him.",
            },
            {
              ru: "Я не хочу здесь дольше работать, так как зарплата не соответствует моим способностям.",
              en: "I no longer want to work here because the salary is not {{commensurate with}} my ability.",
            },
            {
              ru: "В этом случае его квалификация обязательна.",
              en: "In this case his qualifications are {{essential}}.",
            },
            {
              ru: "До завтра твое заявление должно быть готово.",
              en: "By tomorrow your {{application}} must be ready.",
            },
            {
              ru: "Завтра я представлю на рассмотрение заявление об уходе с должности.",
              en: "Tomorrow I'll {{submit}} my resignation.",
            },
            {
              ru: "Я не могу представить свою автобиографию, так как она неполная.",
              en: "I can't submit my {{resume}} because it's incomplete.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Расширим наши знания <strong>о герундии</strong> (gerund), или отглагольном
          существительном, которое имеет окончание <strong>-ing</strong>.
        </p>
        <p>
          <em>Вот словосочетания и глаголы, после которых используется герундий:</em>
        </p>
        <VocabList
          items={[
            { en: "(I) can't help", ru: "(я) не могу удержаться" },
            { en: "mind", ru: "возражать, иметь что-то против" },
            { en: "admit", ru: "соглашаться, допускать, признавать" },
            { en: "evade", ru: "избегать, уклоняться" },
            { en: "oppose", ru: "возражать" },
            { en: "envisage", ru: "предусматривать, предполагать" },
          ]}
        />
        <p>Рассмотрите примеры их использования в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **couldn't help** __laughing__ when I saw her.",
              ru: "Я не мог удержаться от *смеха*, когда ее увидел.",
            },
            {
              en: "I don't **mind** __watching__ this programme.",
              ru: "Я не возражаю против *просмотра* этой программы.",
            },
            {
              en: "He **admitted** __stealing__ the money.",
              ru: "Он признался в *краже* денег.",
            },
            {
              en: "Don't **evade** __paying__ taxes.",
              ru: "Не уклоняйся от *уплаты* налогов.",
            },
            {
              en: "I **oppose** __expelling__ him from the school.",
              ru: "Я возражаю против *исключения* его из школы.",
            },
            {
              en: "When do you **envisage** __being__ able to start working on the project?",
              ru: "Когда ты предполагаешь, что будешь в состоянии начать работу над проектом?",
            },
          ]}
        />
      </Group>
      <Group>
        <div>
          <p>
            Форма <strong>gerund</strong> используется после определенных выражений и слов с
            предлогом.
          </p>
        </div>
        <p>Вот некоторые из них:</p>
        <VocabList
          items={[
            { en: "bent on", ru: "решаться на, склоняться к" },
            { en: "congratulate on", ru: "поздравлять по случаю" },
            { en: "a flair for", ru: "склонность к, дар (к какой-то деятельности)" },
            { en: "exempt from", ru: "освобожденный, свободный от" },
            { en: "discourage from", ru: "отговаривать от, отсоветовать" },
            { en: "ashamed of", ru: "пристыженный чем-то, стыдиться чего-то" },
            { en: "tired of", ru: "уставший от (чего-то)" },
            { en: "the pleasure of", ru: "удовольствие от (чего-то)" },
            { en: "I don't relish the prospect of ...", ru: "Мне не улыбается перспектива ..." },
          ]}
        />
        <p>А вот примеры их использования в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**He is bent on** __becoming__ a translator.",
              ru: "Он склонился к тому, чтобы *стать* переводчиком.",
            },
            {
              en: "**I congratulate you on** __passing__ the exam.",
              ru: "Я поздравляю тебя по случаю *сдачи* экзамена.",
            },
            {
              en: "**She has a flair for** __making__ friends.",
              ru: "У нее дар *завязывать* дружбу.",
            },
            {
              en: "**The company is exempt from** __paying__ taxes.",
              ru: "Это предприятие освобождено от *уплаты* налогов.",
            },
            {
              en: "**Tom discouraged me from** __taking__ this course.",
              ru: "Том отсоветовал мне *записываться* на этот курс.",
            },
            {
              en: "**You should be ashamed of** __telling__ lies.",
              ru: "Тебе должно быть стыдно за то, что ты *лжешь*.",
            },
            {
              en: "**I'm tired of** __working__ here.",
              ru: "Я устал от *работы* здесь.",
            },
            {
              en: "**Haven't I had the pleasure of** __talking__ to you before?",
              ru: "Не имел ли я удовольствия *разговаривать* с Вами раньше?",
            },
            {
              en: "**I don't relish the prospect of** __spending__ the best years of my life in prison.",
              ru: "Мне не улыбается перспектива *провести* лучшие годы своей жизни в тюрьме.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Форма <strong>gerund</strong> используется также с <strong>phrasal verbs</strong> — или
          сложными глаголами, которые являются сочетанием глагола и предлога. Вот примеры этих
          глаголов:
        </p>
        <p>
          <strong>give up</strong> — прекратить, отказаться, бросить (например, курить);{" "}
          <strong>put off</strong> — отложить (на более поздний срок)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "My doctor advised me to **give up** drinking beer.",
              ru: "Мой доктор посоветовал мне *прекратить* пить пиво.",
            },
            {
              en: "We had to **put off** meeting him.",
              ru: "Мы должны были *отложить* встречу с ним.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь поработайте самостоятельно: дополните английские предложения недостающими
          словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты решился стать актером?",
              en: "Are you {{bent on becoming}} an actor?",
            },
            {
              ru: "У Анны есть дар написания стихов.",
              en: "Ann has {{a flair for writing}} poetry.",
            },
            {
              ru: "Я надеюсь, что ты не имеешь ничего против моего отъезда.",
              en: "I hope you don't {{mind my leaving}}.",
            },
            {
              ru: "Я освобожден от посещения этих занятий.",
              en: "I'm {{exempt from attending}} this class.",
            },
            {
              ru: "Я не предвижу каких-либо проблем.",
              en: "I don't {{envisage having}} any trouble.",
            },
            {
              ru: "Я не мог удержаться от этого замечания.",
              en: "I {{couldn't help making}} this remark.",
            },
            {
              ru: "Я устал от разговора с тобой.",
              en: "I'm {{tired of talking}} to you.",
            },
            {
              ru: "Мне не улыбается перспектива стать учителем.",
              en: "I don't {{relish the prospect of becoming}} a teacher.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторим еще раз новые слова этой части урока. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Можешь ли ты сегодня доставить эти инструменты, лучше всего до часа дня?",
              en: "{{Can you deliver these tools today, preferably before one o'clock?}}",
            },
            {
              ru: "Если у тебя есть желание провести переговоры с нами, мы можем начать разговор сегодня.",
              en: "{{If you're willing to negotiate with us, we can start talks today.}}",
            },
            {
              ru: "Я не думаю, что смогу найти решение этой трудной проблемы.",
              en: "{{I don't think I'll be able to find a solution to this challenging problem.}}",
            },
            {
              ru: "Я слишком устал, чтобы начинать браться за какую-нибудь дополнительную работу.",
              en: "{{I'm too tired to take on any extra work.}}",
            },
            {
              ru: "Мы не начнем никаких новых проектов, так как у нас недостаточно денег.",
              en: "{{We won't launch any new project because we're short of money.}}",
            },
            {
              ru: "Я хотел бы очень много путешествовать по миру.",
              en: "{{I'd like to travel extensively all over the world.}}",
            },
            {
              ru: "Я не в состоянии обеспечить тебя жильем.",
              en: "{{I'm not able to arrange accommodation for you.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь упражнения на произношение. Поупражняемся в чтении сокращенных форм глагола{" "}
          <strong>to be</strong> <em>быть</em>.
        </p>
        <div>
          <p>
            Сокращенные формы глагола используются тогда, когда на него не падает основное ударение
            предложения.
          </p>
        </div>
        <p>
          <strong>Читайте вслух:</strong> I&apos;m; you&apos;re; he&apos;s; she&apos;s; it&apos;s;
          we&apos;re; you&apos;re; they&apos;re.
        </p>
        <p>
          При произношении <strong>we&apos;re, you&apos;re, they&apos;re</strong> звук r
          произносится, если следующее слово начинается с гласной.
        </p>
        <p>
          <strong>Прочтите вслух примеры предложений:</strong>
        </p>
        <ul>
          <li>
            <strong>You&apos;re</strong> a good boy.
          </li>
          <li>
            <strong>They&apos;re</strong> amusing.
          </li>
          <li>
            <strong>We&apos;re</strong> amusing.
          </li>
        </ul>
      </Group>
    </>
  );
}
