import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson11Part2() {
  return (
    <>
      <h2>УРОК 11. ЧАСТЬ ВТОРАЯ</h2>
      <p>Очередную часть урока начнем с повторения слов.</p>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Где ты купил этот тюнер?", en: "Where did you buy this {{tuner}}?" },
            {
              ru: "Можешь ли ты понимать английские фильмы без субтитров?",
              en: "Can you understand English films without {{subtitles}}?",
            },
            {
              ru: "Не мог бы ты переключиться на другой канал, пожалуйста?",
              en: "Can you switch over to another {{channel}}, please?",
            },
            {
              ru: "Пожалуйста, нажми эту кнопку.",
              en: "Please, press this {{button}}.",
            },
            {
              ru: "Около пятидесяти миллионов зрителей будут смотреть эту программу.",
              en: "About fifty million {{viewers}} will watch this programme.",
            },
            {
              ru: "Не прикасайся к этому переключателю!",
              en: "Don't touch this {{switch}}!",
            },
            {
              ru: "Эта трансляция идет по-английски.",
              en: "This {{broadcast}} is in English.",
            },
            {
              ru: "Я не знаю, где производятся эти компоненты.",
              en: "I don't know where these {{components}} are made.",
            },
            {
              ru: "Контрастность по-прежнему слишком слабая.",
              en: "There is still too little {{contrast}}.",
            },
            {
              ru: "Всех наших слушателей просим перестать звонить нам.",
              en: "All our {{listeners}} are requested to stop phoning us.",
            },
            {
              ru: "Этот кинескоп должен быть заменен новым.",
              en: "This {{picture tube}} must be replaced with a new one.",
            },
            {
              ru: "Эта программа по заявкам будет показана сегодня вечером.",
              en: "This {{request programme}} will be on tonight.",
            },
            {
              ru: "Сделай радио потише, пожалуйста. Я сейчас работаю!",
              en: "Can you {{turn the radio down}}, please? I am working now!",
            },
            {
              ru: "Почему ты настроен так критично по отношению к нему?",
              en: "Why are you so {{critical}} of him?",
            },
            {
              ru: "С меня довольно. Ты перебиваешь меня вот уже полчаса.",
              en: "I'm fed up with it. You've been {{interrupting}} me for half an hour.",
            },
            {
              ru: "Можно ли в эти районы добраться на автомобиле?",
              en: "Are these regions {{accessible}} by car?",
            },
            {
              ru: "Какой день наиболее удобен для тебя?",
              en: "What day is the most {{convenient}} to you?",
            },
            {
              ru: "Когда вы собираетесь транслировать эту программу?",
              en: "When do you intend to {{broadcast}} this programme?",
            },
            {
              ru: "Он утверждает, что коммерческие станции обычно показывают программы низкого качества.",
              en: "He claims that {{commercial}} stations usually broadcast rubbishy programmes.",
            },
            { ru: "Сделай громче.", en: "{{Turn up}} the volume." },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> Вернемся к повторению местоимений <strong>either</strong>,{" "}
          <strong>neither</strong> и <strong>both</strong>. Дополните ими английские предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Все шансы за то, что ты сдашь этот экзамен.",
              en: "There's {{every chance}} that you'll pass this exam.",
            },
            {
              ru: "Я доволен их работой во всех отношениях.",
              en: "I'm satisfied with their work in {{every respect}}.",
            },
            {
              ru: "Я имею все основания ненавидеть ее.",
              en: "I have {{every reason}} to hate her.",
            },
            {
              ru: "Каждый родитель может присмотреть за детьми.",
              en: "{{Every parent}} can look after the children.",
            },
            { ru: "Оба ее родителя умерли.", en: "{{Both}} her parents are dead." },
            { ru: "Обе идеи хорошие.", en: "{{Both}} ideas are good." },
            {
              ru: "Все они говорят или по-немецки, или по-английски, или на обоих языках.",
              en: "All of them speak {{either German or English or both}}.",
            },
            {
              ru: "Эти планы и волнуют нас, и беспокоят.",
              en: "These plans {{both}} excite {{and}} worry us.",
            },
            {
              ru: "Эти проблемы сложны как для мужчин, так и для женщин.",
              en: "These problems are difficult for {{both}} women {{and}} men.",
            },
            {
              ru: "Ни один из нас (двоих) еще не обедал.",
              en: "{{Neither of us}} has had lunch yet.",
            },
            {
              ru: "Я никогда не пью кофе. Я тоже.",
              en: "I never drink coffee. {{Neither}} do I.",
            },
            {
              ru: "У меня два английских словаря, но я не могу найти ни один из них.",
              en: "I have two English dictionaries but I can find {{neither of them}}.",
            },
            {
              ru: "Сломал ли он обе ноги в аварии?",
              en: "Did he break {{both}} legs in the accident?",
            },
            {
              ru: "Ни один из чемоданов не является достаточно большим.",
              en: "{{Neither of the suitcases}} is big enough.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          А вот новые для Вас слова из второй части нашего текста. Прочтите их несколько раз и
          познакомьтесь с переводом:
        </p>
        <VocabList
          items={[
            { en: "ancient", ru: "древний, античный" },
            { en: "civilization", ru: "цивилизация" },
            { en: "suitable", ru: "подходящий, соответствующий" },
            { en: "clothing", ru: "одежда" },
            { en: "as well as", ru: "а также, так же как" },
            { en: "to assist", ru: "помогать, содействовать" },
            { en: "therapy", ru: "терапия" },
            { en: "development", ru: "здесь: событие" },
            { en: "familiar", ru: "известный, знакомый" },
            { en: "yet", ru: "однако" },
            { en: "to aid", ru: "помогать, оказывать помощь" },
            { en: "to impair", ru: "ухудшать, ослаблять" },
            { en: "to use a wheelchair", ru: "пользоваться инвалидной коляской" },
            { en: "to undergo", ru: "перенести (операцию), пережить" },
            { en: "rehabilitation", ru: "реабилитация" },
            { en: "horseback", ru: "конный" },
            { en: "physician", ru: "врач" },
            { en: "coordination", ru: "координация" },
            { en: "balance", ru: "равновесие" },
          ]}
        />

        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I'm going to take a course in **ancient** culture.",
              ru: "Я собираюсь записаться на курс (по изучению) античной культуры.",
            },
            {
              en: "And this is the entire history of Western **civilization**.",
              ru: "И это вся история западной цивилизации.",
            },
            {
              en: "You must take with you waterproof **clothing**.",
              ru: "Ты должен взять с собой водонепроницаемую одежду.",
            },
            {
              en: "He turned out to be honest **as well as** very helpful.",
              ru: "Он оказался как честным, так и очень полезным.",
            },
            {
              en: "It is my duty to **assist** people in need.",
              ru: "Это моя обязанность — помогать нуждающимся людям.",
            },
            {
              en: "This **therapy** is indispensable.",
              ru: "Эта терапия необходима.",
            },
            {
              en: "Recent **developments** suggest that the situation in this country is getting worse and worse.",
              ru: "Последние события указывают на то, что ситуация в этой стране становится все хуже и хуже.",
            },
            {
              en: "His name is **familiar** to millions of people.",
              ru: "Его имя известно миллионам людей.",
            },
            {
              en: "I agree he is very clever. **Yet**, he is not suitable for this position.",
              ru: "Я согласен с тем, что он очень умён. Однако он не подходит для этой должности.",
            },
            {
              en: "He was accused of **aiding** the murderer.",
              ru: "Его обвинили в пособничестве убийце.",
            },
            {
              en: "This illness has **impaired** his efficiency.",
              ru: "Эта болезнь ослабила его работоспособность.",
            },
            {
              en: "He has been **using a wheelchair** for many years.",
              ru: "Он пользуется инвалидной коляской много лет.",
            },
            {
              en: "The country has to **undergo** radical changes.",
              ru: "Страна должна претерпеть коренные перемены.",
            },
            {
              en: "This is a **rehabilitation** centre for disabled people.",
              ru: "Это реабилитационный центр для людей-инвалидов.",
            },
            {
              en: "I hate **horseback** riding.",
              ru: "Я ненавижу верховую езду.",
            },
            {
              en: "There are no **physicians** in this room.",
              ru: "В этой комнате нет врачей.",
            },
            {
              en: "He has a good sense of **coordination**.",
              ru: "У него хорошая координация движений.",
            },
            {
              en: "I lost my **balance** and fell off the ladder.",
              ru: "Я потерял равновесие и упал с лестницы.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Посмотрим, как новые слова используются во второй части текста. Читайте вслух:</p>
        <div>
          <p>
            <strong>Animal Assisted Therapy</strong>
          </p>
          <p>
            Ancient civilizations first discovered that some animals could be suitable for
            companionship as well as for food and clothing, but animal-assisted therapy is a
            relatively new development. Guide dogs for blind people are the most familiar images of
            helpful pets, yet companion animals aid those with impaired hearing, those who use
            wheelchairs and those undergoing physical rehabilitation as well. The use of horseback
            riding for disabled people has been documented for centuries in Europe and is prescribed
            by physicians today to improve coordination, balance and strength.
          </p>
        </div>
        <p>Самостоятельно переведите предложения текста на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Ancient civilizations first discovered that some animals could be suitable for companionship as well as for food and clothing,",
              ru: "Древние цивилизации первыми обнаружили, что некоторые животные могут подходить для общения, а также для пищи и одежды,",
            },
            {
              en: "but animal-assisted therapy is a relatively new development.",
              ru: "но терапия с помощью животных — относительно новое достижение.",
            },
            {
              en: "Guide dogs for blind people are the most familiar images of helpful pets,",
              ru: "Собаки-поводыри для слепых — наиболее известные образы животных-помощников,",
            },
            {
              en: "yet companion animals aid those with impaired hearing, those who use wheelchairs and those undergoing physical rehabilitation as well.",
              ru: "однако животные-компаньоны помогают также людям с ослабленным слухом, тем, кто пользуется инвалидными колясками, и тем, кто проходит физическую реабилитацию.",
            },
            {
              en: "The use of horseback riding for disabled people has been documented for centuries in Europe and is prescribed by physicians today to improve coordination, balance and strength.",
              ru: "Использование верховой езды для инвалидов документировано в Европе на протяжении столетий и предписывается врачами сегодня для улучшения координации, равновесия и силы.",
            },
          ]}
        />
        <p>Прочтите текст еще раз и ответьте на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What did ancient civilizations first discover?",
              en2: "{{Ancient civilizations first discovered that some animals could be suitable for companionship as well as for food and clothing.}}",
            },
            {
              en: "Is animal therapy a relatively new development?",
              en2: "{{Yes, it is.}}",
            },
            {
              en: "What are the most familiar examples of helpful animals?",
              en2: "{{Guide dogs for blind people are the most familiar images of helpful pets.}}",
            },
            {
              en: "Who do companion animals aid?",
              en2: "{{Companion animals aid those with impaired hearing, those who use wheelchairs and those undergoing physical rehabilitation.}}",
            },
            {
              en: "Why do physicians prescribe horseback riding for disabled people?",
              en2: "{{Physicians prescribe horseback riding for disabled people to improve their coordination, balance and strength.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Переведите следующие слова и словосочетания на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "античные цивилизации", en: "{{ancient civilizations}}" },
            { ru: "подходящие для товарищества", en: "{{suitable for companionship}}" },
            { ru: "терапия с помощью животных", en: "{{animal-assisted therapy}}" },
            {
              ru: "относительно новое достижение",
              en: "{{a relatively new development}}",
            },
            { ru: "собаки-поводыри", en: "{{guide dogs}}" },
            { ru: "животные-помощники", en: "{{companion animals}}" },
            { ru: "люди с ослабленным слухом", en: "{{people with impaired hearing}}" },
            {
              ru: "люди, пользующиеся инвалидными колясками",
              en: "{{wheelchair users}}",
            },
            {
              ru: "те, кто проходит реабилитацию",
              en: "{{those undergoing rehabilitation}}",
            },
            {
              ru: "Это предписывается врачами.",
              en: "{{It is prescribed by physicians.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          В этой части урока займемся отличиями между глаголами <strong>tell</strong> и{" "}
          <strong>say</strong>. Кроме того, познакомьтесь с устойчивыми выражениями с глаголом{" "}
          <strong>tell</strong>.
        </p>
        <p>
          <strong>tell</strong> — сказать (кому-то, что-то), отвечать, просить сделать что-то (tell
          us; tell me to leave).
        </p>
        <p>
          <strong>say</strong> — сказать (что-то); после него не может сразу следовать косвенное
          дополнение.
        </p>
        <p>He told us about his adventures. He said, (that) she was stupid.</p>
        <p>He told me that he was stupid. He said to me that he was stupid.</p>
      </Group>

      <Group>
        <p>Используйте полученные знания в упражнении. Переведите предложения на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Скажи ему, чтобы он перестал копать в саду.",
              en: "{{Tell him to stop digging in the garden.}}",
            },
            {
              ru: 'Он сказал своей жене: "Я тебя уже не люблю".',
              en: '{{He said to his wife, "I no longer love you".}}',
            },
            {
              ru: "Она сказала мне, чтобы я старательно учился.",
              en: "{{She told me to study hard.}}",
            },
            {
              ru: "Ты должен сказать ему, что ты завтра уезжаешь.",
              en: "{{You must tell him that you're leaving tomorrow.}}",
            },
            {
              ru: "Собираешься ли ты рассказать ей о своих проблемах на работе?",
              en: "{{Are you going to tell her about your problems at work?}}",
            },
            { ru: "Что он сказал?", en: "{{What did he say?}}" },
            {
              ru: "Он сказал, что хотел бы еще один апельсин.",
              en: "{{He said he would like to have one more orange.}}",
            },
            {
              ru: "Что он сказал о твоей жене?",
              en: "{{What did he say about your wife?}}",
            },
            {
              ru: "Что он им сказал о твоей жене?",
              en: "{{What did he tell them about your wife?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь познакомьтесь с несколькими словосочетаниями, в которых используется слово tell:
        </p>
        <p>I tell you. — Я тебе говорю.</p>
        <p>I'll tell you what. — Знаешь, что?</p>
        <p>I told you so. — А я тебе говорил.</p>
        <p>Don't tell me (that)... — Не говори мне, что...</p>

        <p>Теперь познакомьтесь с несколькими примерами предложений:</p>
        <p>Why did your boss tell you off?</p>
        <p>There is no telling what will happen if he stops supporting us.</p>
        <p>I'll tell you what - let's have a game of chess.</p>
        <p>He is wrong, I'll tell you.</p>
        <p>I can't tell these two sisters apart.</p>
      </Group>
      <Group>
        <p>
          В очередном упражнении переведите предложения на английский язык, применяя подходящие
          выражения с глаголом tell:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она сказала мне, что она врач.",
              en: "{{She told me she was a physician.}}",
            },
            {
              ru: "Я расскажу тебе историю моей жизни.",
              en: "{{I'll tell you the story of my life.}}",
            },
            {
              ru: "Она хорошо рассказывает шутки.",
              en: "{{She is good at telling jokes.}}",
            },
            { ru: "Ты по-прежнему врешь!", en: "{{You keep telling lies!}}" },
            { ru: "Делай, что тебе говорят.", en: "{{Just do as you're told.}}" },
            {
              ru: "Я должен сказать себе, что это только игра.",
              en: "{{I must tell myself it's only a game.}}",
            },
            {
              ru: "Можешь ли ты мне сказать, который час?",
              en: "{{Can you tell me the time, please?}}",
            },
            {
              ru: "Моя интуиция подсказывала мне уехать.",
              en: "{{My intuition told me to leave.}}",
            },
            {
              ru: "Не говори мне, что ты забыл деньги.",
              en: "{{Don't tell me you've forgotten the money.}}",
            },
            {
              ru: "Правду говоря, я не хочу говорить с ним сегодня.",
              en: "{{To tell the truth, I don't want to talk to him today.}}",
            },
            {
              ru: "Я говорю тебе, что он был замешан в этом.",
              en: "{{I tell you, he was involved in that.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Следующее упражнение посвящено повторению. В нем Вы сможете закрепить изученные в этом
          уроке слова и грамматический материал. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Твои аргументы уязвимы для их критики.",
              en: "{{Your arguments are vulnerable to their criticism.}}",
            },
            {
              ru: "Ты никогда не пытаешься сказать мне правду.",
              en: "{{You never try to tell me the truth.}}",
            },
            {
              ru: "Почему ты отказался сказать ему, который час?",
              en: "{{Why did you refuse to tell him the time?}}",
            },
            {
              ru: "Она по-прежнему рассказывает шутки, которые все знают.",
              en: "{{She keeps telling jokes everybody knows.}}",
            },
            {
              ru: "Нет смысла жаловаться. Они ничего с этим не сделают.",
              en: "{{It's no use complaining. They won't do anything about it.}}",
            },
            {
              ru: "Врачи уже не выписывают это лекарство.",
              en: "{{Physicians no longer prescribe this medicine.}}",
            },
            {
              ru: "Наши узы дружбы были разорваны очень давно.",
              en: "{{Our bonds of friendship were broken off a long time ago.}}",
            },
            {
              ru: "Я тебе говорил, что он глуп, но ты не хотел меня слушать.",
              en: "{{I told you he was a fool, but you wouldn't listen to me.}}",
            },
            {
              ru: "Мы не знакомы с этими фактами.",
              en: "{{We are not familiar with these facts.}}",
            },
            {
              ru: "Если ты знал, что ты не придешь, то почему ты мне не сказал?",
              en: "{{If you knew you wouldn't come, why didn't you tell me?}}",
            },
            {
              ru: "После этого потрясения его способность говорить по-прежнему ослаблена.",
              en: "{{After this shock his speech is still impaired.}}",
            },
            {
              ru: "Ты пробовал когда-нибудь ездить верхом?",
              en: "{{Have you ever tried horseback riding?}}",
            },
            {
              ru: "Честно говоря, с меня хватит.",
              en: "{{To tell the truth, I'm fed up with it.}}",
            },
            {
              ru: "Я ненавижу, когда меня отчитывает начальник.",
              en: "{{I hate being told off by my boss.}}",
            },
            {
              ru: "Я тебе говорю, что он скрывает некоторые факты.",
              en: "{{I tell you he is concealing some facts.}}",
            },
            {
              ru: "Я не могу сказать тебе, который час, так как у меня нет при себе часов.",
              en: "{{I can't tell you the time because I haven't got my watch with me.}}",
            },
            {
              ru: "Можешь ли ты отличить реальные факты от ложных?",
              en: "{{Can you tell real facts from false ones?}}",
            },
            {
              ru: "Он утверждает, что никогда не врет. Я ему не верю.",
              en: "{{He claims he never tells lies. I don't believe him.}}",
            },
            { ru: "А я тебе говорил.", en: "{{I told you so.}}" },
          ]}
        />
      </Group>

      <Group>
        <p>
          В фонетическом разделе повторим нейтральный звук <span data-transcription>[ə]</span>.
          Прочтите примеры вслух:
        </p>
        <p>America; Austria; never; copper; smaller; better; mirror; contain; complain; about</p>
        <p>Поупражняйтесь произносить этот звук в предложениях:</p>
        <div>
          <p>Is it better because it is bigger?</p>
          <p>America is larger than Austria.</p>
          <p>He never complains about his job.</p>
          <p>This mirror is older than that one.</p>
        </div>
      </Group>
    </>
  );
}
