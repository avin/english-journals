import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson27Part1() {
  return (
    <>
      <h2>УРОК 27. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Урок начнем с повторения слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения подходящими словами или словосочетаниями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Ты установил будильник?", en: "Did you set the {{alarm-clock?}}" },
              {
                ru: "Детство было самым счастливым периодом в моей жизни.",
                en: "My {{childhood}} was the happiest time of my life.",
              },
              {
                ru: "Мне не улыбается перспектива увольнения с работы за два года перед пенсией.",
                en: "I don't relish the {{prospect}} of being dismissed two years before my retirement.",
              },
              {
                ru: "Я надеюсь, что ваши предсказания сбудутся.",
                en: "I hope that your {{predictions}} will come true.",
              },
              {
                ru: "От вас требуется проявить немного больше упорства.",
                en: "You're required to display a little more {{perseverance.}}",
              },
              {
                ru: "Мы должны рассмотреть несколько аспектов этого дела.",
                en: "We must consider several {{aspects}} of this matter.",
              },
              {
                ru: "Пружины, сделанные из этого металла, ненадежны.",
                en: "The {{springs}} made of this metal are not reliable.",
              },
              {
                ru: "Его достижениями восхищаются все его друзья.",
                en: "His {{accomplishments}} are admired by all his friends.",
              },
              {
                ru: "Я еще не знаю масштабов исследований, которые они собираются выполнить.",
                en: "I am still unfamiliar with the {{extent}} of the research they intend to conduct.",
              },
              {
                ru: "Моему покойному дедушке было более ста лет.",
                en: "My late grandfather was a {{centenarian.}}",
              },
              {
                ru: "Необходимо расширить амбар.",
                en: "An {{extension}} of the barn is necessary.",
              },
              {
                ru: "Совершенно невозможно запомнить так много вещей одновременно.",
                en: "It is by no means possible to {{memorize}} so many things at a time.",
              },
              {
                ru: "Весь тот год ты ничего не делал, чтобы повысить свою квалификацию.",
                en: "{{Throughout}} that year you did nothing to improve your qualifications.",
              },
              {
                ru: "Как ты смеешь подслушивать наши разговоры?",
                en: "How dare you {{overhear}} our conversations?",
              },
              {
                ru: "Никто не может предвидеть, будем ли мы нуждаться в их согласии.",
                en: "Nobody can {{predict}} whether we'll need their consent.",
              },
              {
                ru: "Современные писатели не хотят касаться этой темы.",
                en: "{{Present-day}} writers don't want to touch upon this subject.",
              },
              {
                ru: "Последний срок будет отодвинут.",
                en: "The deadline will be {{extended.}}",
              },
              {
                ru: "То, что он совершил в своей жизни, заслуживает восхищения.",
                en: "What he has {{accomplished}} in his life is admirable.",
              },
              {
                ru: "Это было своевременное прибытие войск.",
                en: "It was a {{timely}} arrival of the troops.",
              },
              {
                ru: "Никто не ожидал, что они будут так упорны в достижении своих целей.",
                en: "Nobody expected they'd {{persevere}} in reaching their goals.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим использование союзов в условных предложениях и придаточные предложения цели и
            следствия. Переведите на английский:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Поедем первым поездом, если ты не хочешь остаться здесь дольше.",
                en: "{{We'll go on the first train unless you want to stay here longer.}}",
              },
              {
                ru: "Если ты хочешь с ним поговорить, позвони ему.",
                en: "{{If you want to talk to him, give him a call.}}",
              },
              {
                ru: "Я тебе помогу при условии, что ты бросишь курить.",
                en: "{{I'll help you provided you quit smoking.}}",
              },
              {
                ru: "Возьми какую-нибудь теплую одежду на случай, если станет холодно.",
                en: "{{Take some warm clothes in case it gets cold.}}",
              },
              {
                ru: "Предположим, что-то вышло из строя, что бы ты сказал тогда?",
                en: "{{Suppose something should go wrong, what would you say then?}}",
              },
              {
                ru: "Я связался с ним, чтобы он мог знать, что затем произошло.",
                en: "{{I contacted him so that he could know what had happened then.}}",
              },
              {
                ru: "Он использовал простые слова, чтобы каждый его понял.",
                en: "{{He used simple words so that everybody would understand him.}}",
              },
              {
                ru: "Оставь мне весточку, чтобы я мог знать, где ты будешь.",
                en: "{{Drop me a note so that I will know where you'll be.}}",
              },
              {
                ru: "Запиши его голос, чтобы я тоже мог его послушать.",
                en: "{{Record his voice so that I can listen to it too.}}",
              },
              {
                ru: "Он изменил свою прическу, чтобы его не узнали.",
                en: "{{He had changed his hairstyle lest he should be recognized.}}",
              },
              {
                ru: "Возьми зонт (для того), чтобы не промокнуть.",
                en: "{{Take the umbrella in order that you may not get wet.}}",
              },
              {
                ru: "Я вышел раньше, чтобы они могли поговорить между собой.",
                en: "{{I left earlier that they might talk to each other.}}",
              },
              {
                ru: "Он выглядел так бедно, что моя мама разразилась слезами.",
                en: "{{He looked so poor that my mother burst out crying.}}",
              },
              {
                ru: "Он унаследовал такое большое состояние, что сначала не знал, что с ним делать.",
                en: "{{He inherited such a big fortune that he didn't initially know what to do about it.}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В обеих частях этого урока мы познакомим Вас с диалогами, в которых встретится много
          разговорных слов и словосочетаний. Вот группа слов и словосочетаний, которые встречаются в
          первом диалоге. Прочтите их несколько раз:
        </p>
        <VocabList
          items={[
            { en: "to be up to", ru: "быть в состоянии (что-то сделать)" },
            { en: "cut it out", ru: "перестань, перестаньте" },
            { en: "to be by oneself", ru: "быть самому, быть одному" },
            { en: "to come up with", ru: "предлагать" },
            {
              en: "to be fed up with",
              ru: "иметь чего-то сверх меры, быть сытым по горло (чем-либо, кем-либо)",
            },
            { en: "bizarre", ru: "странный, причудливый" },
            { en: "moody", ru: "печальный, угрюмый, в плохом настроении, невыносимое поведение" },
            { en: "promotion", ru: "продвижение" },
            { en: "to frame", ru: "втянуть (кого-то во что-то), посадить (в тюрьму)" },
            { en: "ex-wife", ru: "бывшая жена" },
            { en: "embezzlement", ru: "растрата" },
            { en: "criminal record", ru: "криминальное прошлое" },
            {
              en: "to blight",
              ru: "уничтожить, разбить (о надежде), обременять (например, о прошлом)",
            },
            { en: "pull oneself together", ru: "взять себя в руки" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Are you up to singing that song?",
              ru: "Ты в состоянии петь ту песню?",
            },
            {
              en: "Cut it out! I don't want to talk about it any more.",
              ru: "Перестань! Я не хочу об этом больше разговаривать.",
            },
            {
              en: "I'm not going anywhere. I want to be by myself.",
              ru: "Я никуда не иду. Я хочу побыть один.",
            },
            {
              en: "What questions did they come up with?",
              ru: "С какими вопросами они обратились?",
            },
            {
              en: "We are fed up with your constant complaints.",
              ru: "Мы сыты по горло твоими постоянными замечаниями.",
            },
            {
              en: "His ideas are sort of bizarre.",
              ru: "Его взгляды несколько странные.",
            },
            {
              en: "It's hard to talk to moody people.",
              ru: "Тяжело разговаривать с угрюмыми людьми.",
            },
            {
              en: "This promotion calls for a celebration.",
              ru: "Это повышение (продвижение) следует отметить.",
            },
            { en: "Who framed him?", ru: "Кто его посадил в тюрьму?" },
            {
              en: "My ex-wife has remarried recently.",
              ru: "Моя бывшая жена недавно повторно вышла замуж.",
            },
            {
              en: "Embezzlement is a serious crime.",
              ru: "Растрата - серьезное преступление.",
            },
            {
              en: "Does he have a long criminal record?",
              ru: "У него богатое криминальное прошлое?",
            },
            { en: "All his hopes were blighted.", ru: "Все его надежды были разбиты." },
            {
              en: "Stop being a crybaby. Pull yourself together.",
              ru: "Перестань быть плаксивым ребенком. Возьми себя в руки.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Самостоятельно дополните английские предложения новыми словами и словосочетаниями:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Почему он всегда хочет быть один?",
              en: "Why does he always want to {{be by himself?}}",
            },
            {
              ru: "Я не в состоянии это сделать.",
              en: "I am not {{up to}} doing that.",
            },
            {
              ru: "Перестань и принимайся за работу.",
              en: "{{Cut it out}} and get down to work.",
            },
            {
              ru: "Мы не можем принять то, что они предложили.",
              en: "We can't accept what they've {{come up}} with.",
            },
            {
              ru: "Его бывшая жена вступила во владение его предприятием.",
              en: "His {{ex-wife}} took over his company.",
            },
            {
              ru: "Это - один из наиболее удивительных обычаев, которые я видел.",
              en: "It's one of the most {{bizarre}} customs that I have seen.",
            },
            { ru: "Какой же он угрюмый человек!", en: "What a {{moody}} man he is!" },
            {
              ru: "Это повышение (продвижение) - важный шаг вперед в моей профессиональной карьере.",
              en: "This {{promotion}} is an important step forward in my professional career.",
            },
            {
              ru: "Я сыт по горло твоим поведением.",
              en: "I'm {{fed up}} with your behaviour.",
            },
            {
              ru: "Слабое здоровье отравило ее жизнь. (страд. залог)",
              en: "Her life was {{blighted}} by ill health.",
            },
            {
              ru: "Он ищет человека, который втянул его в это.",
              en: "He is looking for the man who {{framed}} him.",
            },
            {
              ru: "За растрату ты можешь сесть в тюрьму.",
              en: "You may go to prison for {{embezzlement.}}",
            },
            {
              ru: "Возьми себя в руки и перестань быть невыносимым.",
              en: "{{Pull yourself together}} and stop being a nuisance.",
            },
            {
              ru: "Я не верю, чтобы у него было какое-нибудь криминальное прошлое.",
              en: "I don't believe him to have a {{criminal record.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вот наш первый диалог, в котором Том и Джон разговаривают о том, как они пойдут на
          вечеринку. Прочтите его внимательно:
        </p>
        <div>
          <h3>Tom and John are talking about going to a party.</h3>
          <p>T: I don't feel up to a party tonight.</p>
          <p>
            J: Come on! We're going to have a good time. Everybody will be waiting for you. You
            can't disappoint them.
          </p>
          <p>T: Cut it out! I need to be by myself tonight.</p>
          <p>J: What has got into you? Why are you being so boring?</p>
          <p>
            T: I am fed up with those people and their silly views. They always talk about the same
            things. They can no longer come up with new ideas.
          </p>
          <p>
            J: Don't you think your behaviour is getting a little bizarre? You're becoming more and
            more moody, you don't even want to have a drink with your old friends. Is it because of
            your new job and your recent promotion that you have changed so much?
          </p>
          <p>
            T: Well, I want to change and start a new life. My ex-wife says she doesn't want the
            children to spend time with me the way I am. You know I was framed and had to go to
            prison for embezzlement. My criminal record has blighted me since then.
          </p>
          <p>J: Aren't you exaggerating?</p>
          <p>
            T: You don't know how I feel now. None of the people you want me to go together with
            tonight helped me when I needed help, so seeing them tonight is the last thing I want to
            do.
          </p>
          <p>
            J: Come on! Pull yourself together. It was you who rejected their help and it was you
            who talked badly about them. Despite that I am sure they don't bear a grudge against you
            and they'll be happy to see you again. They knew how you felt after your wife abandoned
            you just before you came out of prison. Now they would like to see you again. I'll give
            you a call later and I hope you'll change your mind.
          </p>
        </div>
      </Group>
      <Group>
        <p>
          Самостоятельно переведите предложения с новыми словами и словосочетаниями на русский язык:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I don't feel up to a party tonight.",
              ru: "{{Я не в состоянии пойти сегодня вечером на вечеринку.}}",
            },
            {
              en: "Cut it out! I need to be by myself tonight.",
              ru: "{{Перестань! Я хочу побыть один сегодня вечером.}}",
            },
            {
              en: "I am fed up with those people and their silly views.",
              ru: "{{Я сыт по горло теми людьми и их глупыми мнениями.}}",
            },
            {
              en: "They can no longer come up with new ideas.",
              ru: "{{Они больше не могут придумать ничего нового.}}",
            },
            {
              en: "Don't you think your behaviour is getting a little bizarre?",
              ru: "{{Не думаешь ли ты, что твое поведение становится немного странным?}}",
            },
            {
              en: "You're becoming more and more moody.",
              ru: "{{Ты становишься все более и более угрюмым.}}",
            },
            {
              en: "Is it because of your new job and your recent promotion that you have changed so much?",
              ru: "{{Или это из-за твоей новой работы и твоего последнего повышения ты так сильно изменился?}}",
            },
            {
              en: "My ex-wife says she doesn't want the children to spend time with me the way I am.",
              ru: "{{Моя бывшая жена говорит, что не хочет, чтобы дети проводили время с таким, как я.}}",
            },
            {
              en: "You know I was framed and had to go to prison for embezzlement.",
              ru: "{{Ты знаешь, что на меня сфабриковали ложное обвинение, и я должен был сесть в тюрьму за растрату.}}",
            },
            {
              en: "My criminal record has blighted me since then.",
              ru: "{{Мое криминальное прошлое обременяет меня с тех пор.}}",
            },
            { en: "Pull yourself together.", ru: "{{Возьми себя в руки.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Если Вы не помните все новые слова, то прочтите диалог еще раз, чтобы безошибочно ответить
          на вопросы:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What isn't Tom up to tonight?",
              en2: "{{He isn't up to a party tonight.}}",
            },
            {
              en: "What is John saying to that?",
              en2: "{{He is saying they're going to have a good time.}}",
            },
            { en: "What does Tom need?", en2: "{{He needs to be by himself.}}" },
            {
              en: "Why is Tom fed up with those people?",
              en2: "{{Because they always talk about the same things.}}",
            },
            {
              en: "Can they any longer come up with new ideas?",
              en2: "{{No, they can't.}}",
            },
            {
              en: "What does John think about Tom's behaviour?",
              en2: "{{John thinks Tom's behaviour is getting a little bizarre.}}",
            },
            {
              en: "What does Tom want to do?",
              en2: "{{He wants to change and start a new life.}}",
            },
            {
              en: "What does Tom's ex-wife say?",
              en2: "{{She says she doesn't want the children to spend time with Tom the way he is.}}",
            },
            {
              en: "Why did Tom go to prison?",
              en2: "{{He went to prison for embezzlement.}}",
            },
            {
              en: "What does John advise Tom to do?",
              en2: "{{He advises him to pull himself together.}}",
            },
            { en: "Will John give Tom a call later on?", en2: "{{Yes, he will.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>В очередном упражнении переведите фразы и предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "Мы хорошо проведем время.",
              en: "{{We're going to have a good time. }}",
            },
            { ru: "Перестань!", en: "{{Cut it out!}}" },
            { ru: "Что на тебя нашло?", en: "{{What has got into you?}}" },
            {
              ru: "Это ты сам отказался от их помощи.",
              en: "{{It was you who rejected their help.}}",
            },
            { ru: "Возьми себя в руки.", en: "{{Pull yourself together.}}" },
            { ru: "позвонить кому-то", en: "{{to give somebody a call}}" },
            { ru: "немного странный", en: "{{a little bizarre}}" },
            { ru: "выпить, напиться", en: "{{to have a drink}}" },
            { ru: "говорить о ком-то плохо", en: "{{to talk badly about somebody}}" },
            {
              ru: "питать отвращение к кому-то",
              en: "{{to bear a grudge against somebody}}",
            },
            { ru: "несмотря на это", en: "{{despite that}}" },
            { ru: "выйти из тюрьмы", en: "{{to come out of prison}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обсудим теперь особенности использования настоящего длительного времени - The Present
          Continuous (Progressive) Tense с глаголом to be. Этот глагол в длительной форме
          употребляется в сочетании с некоторыми прилагательными и служит для описания действия или
          поведения, которое имеет проходящий, временный характер.
        </p>

        <p>Познакомимся с несколькими примерами (одно из предложений встретилось в диалоге):</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Your sister is being very annoying this morning.",
              ru: "Твоя сестра очень надоедлива сегодня утром.",
            },
            {
              en: "He was being a fool yesterday.",
              ru: "Он вчера вел себя, как глупец.",
            },
            {
              en: "He is being very patient with me.",
              ru: "Он очень терпелив по отношению ко мне.",
            },
            { en: "He is being stupid.", ru: "Он (сейчас) (глупец) глупо себя ведет." },
            { en: "Why are you being so boring?", ru: "Почему ты такой скучный?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Эти предложения можно противопоставить предложениям в простом настоящем времени, которое
          описывает стабильное состояние и поведение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Your sister is usually very annoying.",
              ru: "Обычно твоя сестра очень надоедливая.",
            },
            {
              en: "As far as I remember he was never a fool.",
              ru: "Насколько я помню, он никогда не был глупым.",
            },
            {
              en: "He is usually very patient with me.",
              ru: "Он обычно очень терпелив по отношению ко мне.",
            },
            { en: "He is very stupid.", ru: "Он - глупец. (это его черта характера)" },
          ]}
        />
      </Group>
      <Group>
        <p>Использование длительной формы being иногда изменяет значение предложения, например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He is being sick.", ru: "Его тошнит." },
            { en: "He is sick.", ru: "Он болен." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Конструкция с формой being не может использоваться с прилагательными tired, happy, hungry
          или thirsty. Следующие предложения неправильные:
        </p>
        <p>
          <s>
            He is being tired.
            <br />
            He is being happy.
            <br />
            He is being hungry.
            <br />
            He is being thirsty.
          </s>
        </p>
      </Group>
      <Group>
        <p>
          Попробуем перевести несколько предложений на английский язык, используя изученные правила:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ну, я и глупец! Что я делаю?",
              en: "{{I am being silly! What am I doing?}}",
            },
            {
              ru: "Он сегодня капризный мальчик. Не играй с ним.",
              en: "{{Today he is being a naughty boy. Don't play with him.}}",
            },
            {
              ru: "Вчера вечером его тошнило (рвало).",
              en: "{{He was being sick yesterday evening.}}",
            },
            {
              ru: "Сегодня я очень уставший и голодный.",
              en: "{{Today I am very tired and hungry.}}",
            },
            {
              ru: "Почему ты сегодня такой надоедливый?",
              en: "{{Why are you being so annoying today?}}",
            },
            {
              ru: "Он обычно болеет в конце своего отпуска.",
              en: "{{He is usually sick at the end of his holidays.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Некоторые глаголы изменяют свое значение в зависимости от того, используются ли они в
          длительной форме или в простой. Вам, наверное, знакомы следующие глаголы, использованные в
          простом времени:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He will soon appear here.", ru: "Он вскоре здесь появится." },
            {
              en: "I feel we should talk to him.",
              ru: "Я чувствую, что мы должны с ним поговорить.",
            },
            { en: "I never forget anything.", ru: "Я никогда ничего не забываю." },
            { en: "I can hear you very well.", ru: "Я слышу тебя очень хорошо." },
            {
              en: "I hope he'll change his mind.",
              ru: "Я надеюсь, что он изменит свое мнение.",
            },
            { en: "I live in New York.", ru: "Я живу в Нью-Йорке." },
            {
              en: "How much do you measure around the waist?",
              ru: "Какой у тебя объем талии (досл.: имеешь размер)?",
            },
            {
              en: "He remembers all the facts very well.",
              ru: "Он помнит все факты очень хорошо.",
            },
            { en: "It smells bad.", ru: "Это пахнет плохо." },
            { en: "I suppose you're right.", ru: "Я полагаю, ты прав." },
            {
              en: "It tastes great.",
              ru: "Это великолепно на вкус (досл.: имеет прекрасный вкус).",
            },
            { en: "He thinks I am right.", ru: "Он думает, что я прав." },
            { en: "What can you see over there?", ru: "Что ты там можешь видеть?" },
            {
              en: "I weighed a hundred kilos two weeks ago.",
              ru: "Я весил сто килограммов две недели тому назад.",
            },
          ]}
        />
        <p>
          Эти глаголы несколько изменяют свое значение, если их использовать в длительном времени:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He is appearing in a new play.",
              ru: "Он выступает в новом спектакле.",
            },
            { en: "I am feeling fine.", ru: "Я чувствую себя прекрасно." },
            {
              en: "I am forgetting this language little by little.",
              ru: "Постепенно я забываю этот язык.",
            },
            {
              en: "The judge is hearing this case today.",
              ru: "Сегодня судья слушает это дело.",
            },
            {
              en: "I was hoping to invite you to dinner.",
              ru: "Я надеялся пригласить тебя на обед.",
            },
            {
              en: "I am living in New York.",
              ru: "В данный момент я живу в Нью-Йорке.",
            },
            { en: "What are you measuring?", ru: "Что ты измеряешь?" },
            {
              en: "He is remembering all the facts (little by little).",
              ru: "Он вспоминает (постепенно) все факты.",
            },
            { en: "What are you smelling?", ru: "Что ты нюхаешь?" },
            { en: "I am supposing him to be right.", ru: "Я полагаю, что он прав." },
            { en: "What are you tasting?", ru: "Что ты пробуешь?" },
            { en: "He is thinking about me a lot.", ru: "Он много думает обо мне." },
            {
              en: "I am seeing her a lot these days.",
              ru: "Я часто с ней вижусь последнее время.",
            },
            { en: "Yesterday I was weighing myself.", ru: "Вчера я взвешивался." },
          ]}
        />
        <p>Сравним значение этих глаголов в простой и длительной формой:</p>
        <table>
          <thead>
            <tr>
              <th>ГЛАГОЛ</th>
              <th>ПРОСТАЯ ФОРМА</th>
              <th>ДЛИТЕЛЬНАЯ ФОРМА</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>appear</td>
              <td>появляться</td>
              <td>выступать (в спектакле), участвовать</td>
            </tr>
            <tr>
              <td>feel</td>
              <td>чувствовать (иметь мнение)</td>
              <td>чувствовать себя</td>
            </tr>
            <tr>
              <td>forget</td>
              <td>забыть</td>
              <td>забывать</td>
            </tr>
            <tr>
              <td>hear</td>
              <td>слышать</td>
              <td>прислушиваться, слушать (дело)</td>
            </tr>
            <tr>
              <td>hope</td>
              <td>надеяться</td>
              <td>надеяться (в форме вежливого предложения или приглашения)</td>
            </tr>
            <tr>
              <td>live</td>
              <td>жить</td>
              <td>пребывать (временно)</td>
            </tr>
            <tr>
              <td>measure</td>
              <td>иметь размер</td>
              <td>измерять (что-то, кого-то)</td>
            </tr>
            <tr>
              <td>remember</td>
              <td>помнить, запоминать (постепенно), вспоминать</td>
              <td>вспоминать</td>
            </tr>
            <tr>
              <td>smell</td>
              <td>пахнуть</td>
              <td>нюхать</td>
            </tr>
            <tr>
              <td>suppose</td>
              <td>предполагать</td>
              <td>держать пари</td>
            </tr>
            <tr>
              <td>taste</td>
              <td>иметь вкус</td>
              <td>пробовать (на вкус)</td>
            </tr>
            <tr>
              <td>think</td>
              <td>думать, предполагать</td>
              <td>думать (в данный момент)</td>
            </tr>
            <tr>
              <td>see</td>
              <td>видеть</td>
              <td>видеться, встречаться</td>
            </tr>
            <tr>
              <td>weigh</td>
              <td>иметь вес</td>
              <td>взвешивать (что-то, кого-то)</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Если глагол to feel относится к физическим ощущениям, то он без изменения значения может
          использоваться в обеих формах. Подобным образом могут использоваться глаголы to ache и to
          hurt:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "How are you feeling today? = How do you feel today?",
              ru: "Как ты себя чувствуешь сегодня?",
            },
            { en: "My hand is aching. = My hand aches.", ru: "У меня болит рука." },
            { en: "It hurts me. = It is hurting me.", ru: "Это у меня болит." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Без изменения значения можно использовать и длительную, и обычную форму глагола to look
          forward to:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I am looking forward to seeing you. = I look forward to seeing you.",
              ru: "Я надеюсь на встречу с тобой.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите несколько предложений на английский, используя правила, с которыми Вы
          познакомились:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этот цыпленок ужасно пахнет.",
              en: "{{This chicken smells awful.}}",
            },
            {
              ru: "Я попытаюсь отгадать, о чем ты думаешь.",
              en: "{{I'll try to guess what you're thinking about.}}",
            },
            {
              ru: "Когда ты с ней встречаешься в следующий раз?",
              en: "{{When are you seeing her next time?}}",
            },
            {
              ru: "Когда ты выступаешь в этом спектакле?",
              en: "{{When are you appearing in this play?}}",
            },
            {
              ru: "Я чувствую, что мы должны изменить нашу линию поведения.",
              en: "{{I feel we must change our policy.}}",
            },
            {
              ru: "Как он себя вчера чувствовал?",
              en: "{{How did he feel yesterday? How was he feeling yesterday?}}",
            },
            {
              ru: "Зачем ты измеряешь эту квартиру?",
              en: "{{Why are you measuring this flat?}}",
            },
            {
              ru: "Почему ты нюхаешь это мясо?",
              en: "{{Why are you smelling this meat?}}",
            },
            {
              ru: "Я вижу вдалеке много танков.",
              en: "{{I can see many tanks in the distance.}}",
            },
            {
              ru: "Я надеялся поговорить с тобой сегодня вечером.",
              en: "{{I was hoping to talk to you this evening.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
