import { EnLine } from "@/components/common/EnLine/EnLine";
import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson31Part2() {
  return (
    <>
      <h2>УРОК 31. ЧАСТЬ ВТОРАЯ</h2>
      <p>Очередную часть урока начнем с повторения слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами или словосочетаниями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Жаль, что я не смог поехать на этот известный курорт.",
                en: "I wish I could have gone to that well-known {{resort.}}",
              },
              {
                ru: "Этот рассказ полон напряжения.",
                en: "The story is full of {{suspense.}}",
              },
              {
                ru: "Он сделал ей предложение и получил отказ.",
                en: "He {{proposed}} to her and he was rejected.",
              },
              {
                ru: "Он не хотел разговаривать на эту тему.",
                en: "He was {{reluctant}} to talk on that subject.",
              },
              {
                ru: "Я предупреждал вас, чтобы Вы его не провоцировали.",
                en: "I {{cautioned}} you not to provoke him.",
              },
              {
                ru: "Скупые люди не в состоянии дать какие-нибудь свои вещи для благотворительных целей.",
                en: "{{Stingy}} people aren’t able to give away any of their things for charity.",
              },
              {
                ru: "Он справляется с этими делами особым способом.",
                en: "He handles these matters in a {{particular}} way.",
              },
              {
                ru: "Я не знаю, как поступать с этим делом.",
                en: "I don’t know how to {{proceed}} with the matter.",
              },
              {
                ru: "Эти мошенники могут тебя обмануть.",
                en: "These {{dishonest}} people may cheat you.",
              },
              {
                ru: "Я не уважаю тех, кто обманывает.",
                en: "I don’t {{respect}} somebody who tells lies.",
              },
              {
                ru: "В чем они тренируются на летном поле?",
                en: "What are they {{practising}} on the airfield?",
              },
              {
                ru: "Он повышает голос, когда говорит со своими учениками.",
                en: "He {{raises}} his voice whenever he speaks to his pupils.",
              },
              {
                ru: "Он очень осмотрителен, если речь идет о трате денег.",
                en: "He is very {{cautious}} about spending money.",
              },
              {
                ru: "Как долго это оборудование стоит бездействующим?",
                en: "How long has the equipment been standing {{idle?}}",
              },
              {
                ru: "В подобных случаях мы обычно поступаем согласно этой процедуре.",
                en: "In cases like that we usually follow this {{procedure.}}",
              },
              {
                ru: "Я не понимаю, почему ты любишь встречаться с теми лентяями.",
                en: "I don’t understand why you like getting together with those {{idlers.}}",
              },
              {
                ru: "Эта книга о выживании в экстремальных условиях.",
                en: "The book is about {{survival}} under extreme conditions.",
              },
              {
                ru: "Его скупость стала уже легендарной.",
                en: "His {{avarice}} has already become legendary.",
              },
              {
                ru: "К нему нужно подходить осторожно.",
                en: "He must be approached with {{caution.}}",
              },
              {
                ru: "Не обращайся к этому скряге за деньгами.",
                en: "Don’t turn to this {{miser}} for money.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим использование словосочетаний с предлогами from и to. Дополните ими английские
            предложения:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Эти картины созданы на юге Франции.",
                en: "These pictures {{originate from}} the south of France.",
              },
              {
                ru: "Я не могу отличить один дом от другого.",
                en: "I can’t {{distinguish}} one house {{from}} another.",
              },
              {
                ru: "Не могли бы вы воздержаться сейчас от курения?",
                en: "Could you {{refrain from}} smoking now?",
              },
              {
                ru: "Эти два компьютера очень отличаются один от другого.",
                en: "The two computers {{differ from}} each other very much.",
              },
              {
                ru: "Когда они сбежали из трудового лагеря?",
                en: "When did they {{escape from}} the labour camp?",
              },
              {
                ru: "Судя по его виду, кажется, что у него было много приключений, когда он возвращался домой.",
                en: "{{Judging from}} his appearance, he seems to have had many adventures on his way back home.",
              },
              {
                ru: "Он мешал ей совершить преступление.",
                en: "He {{prevented her from}} committing a crime.",
              },
              {
                ru: "Почему ты пытался скрыть от меня правду?",
                en: "Why did you try to {{conceal}} the truth {{from}} me?",
              },
              {
                ru: "У кого ты занял деньги?",
                en: "Who did you {{borrow}} the money {{from?}}",
              },
              {
                ru: "Я возражаю против того, чтобы обращаться со мной таким образом.",
                en: "I am {{opposed to}} being treated like that.",
              },
              {
                ru: "Он не обращал никакого внимания на наши предупреждения.",
                en: "He {{paid no attention to}} our warnings.",
              },
              {
                ru: "Мне никогда не приходило в голову, что они могли прятаться здесь.",
                en: "It has never {{occurred to}} me that they might be hiding here.",
              },
              {
                ru: "Чему приписывается эта катастрофа?",
                en: "What is this disaster {{attributed to?}}",
              },
              {
                ru: "Для того, чтобы ответить на вопрос, я должен воспользоваться своими записями.",
                en: "In order to answer the question, I must {{refer to}} my notes.",
              },
              {
                ru: "Я привязан к моему старому автомобилю.",
                en: "I am {{attached to}} my old car.",
              },
              {
                ru: "Это правило относится ко всем оптовикам.",
                en: "The regulation {{applies to}} all wholesalers.",
              },
              {
                ru: "Я должен согласиться с этим фактом.",
                en: "I have to {{resign myself to}} that fact.",
              },
              {
                ru: "Ты имеешь право делать то, что считаешь верным.",
                en: "You’re {{entitled to}} do whatever you think is right.",
              },
              {
                ru: "Я хотел бы сказать тебе один секрет.",
                en: "I’d like to {{confide}} a secret {{to}} you.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Прочитайте новые слова, которые встречаются в диалоге этой части урока. Повторите их
          несколько раз:
        </p>
        <VocabList
          items={[
            { en: "to slim down", ru: "сокращать, уменьшать" },
            { en: "personnel", ru: "персонал" },
            { en: "to turn down", ru: "отклонить, отказать" },
            { en: "credentials", ru: "рекомендации" },
            {
              en: "to live up to",
              ru: "выполнить (например, обещания), быть достойным, удовлетворить",
            },
            { en: "searching", ru: "любознательный, любопытный, каверзный" },
            { en: "background", ru: "происхождение, прошлое (человека)" },
            { en: "at ease", ru: "расслабленный" },
            { en: "trustworthy", ru: "заслуживающий доверия, надежный" },
            { en: "dotted", ru: "разбросанный, рассеянный" },
            { en: "in terms of", ru: "если речь идет о, с точки зрения" },
            { en: "to stand a good chance of", ru: "иметь высокие шансы" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They’re **slimming down** now.",
              ru: "Они сейчас *проводят сокращения*.",
            },
            {
              en: "How many members of **personnel** do they have?",
              ru: "Какова численность их *персонала*?",
            },
            {
              en: "Why **have you been turned down**?",
              ru: "Почему тебе *отказали*?",
            },
            {
              en: "We can’t employ you without any **credentials**.",
              ru: "Мы не можем нанять Вас на работу без всяких *рекомендаций*.",
            },
            {
              en: "Nobody can **live up to** his expectations.",
              ru: "Никто не сможет *удовлетворить* его ожиданиям.",
            },
            {
              en: "The examiner asked **searching** questions.",
              ru: "Экзаменатор задавал *каверзные* вопросы.",
            },
            {
              en: "I don’t know your **background**.",
              ru: "Я не знаю твоего *прошлого*.",
            },
            {
              en: "After what he said everybody was **at ease**.",
              ru: "После того, что он сказал, все *расслабились*.",
            },
            {
              en: "**In terms of** food products we are the best company in our region.",
              ru: "*Если речь идет о* продуктах питания, мы лучшая фирма в нашем районе.",
            },
            {
              en: "They have their agencies **dotted** all over the world.",
              ru: "У них есть агентства, *разбросанные* по всему миру.",
            },
            {
              en: "I **stand a good chance of** being promoted this year.",
              ru: "У меня *высокие шансы* на продвижение в этом году.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Словосочетание <strong>in terms of</strong> встречается также в двух более длинных
          выражениях:
        </p>
        <p>to think in terms of... — мыслить категориями...</p>
        <p>in terms of money — пересчитав (это) на деньги</p>
      </Group>
      <Group>
        <p>Закрепим новые слова, дополняя ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я расслабился после того, как самолет взлетел.",
              en: "I was {{at ease}} after the plane had taken off.",
            },
            {
              ru: "Мыслите грамматическими категориями.",
              en: "Think {{in terms of}} grammar.",
            },
            {
              ru: "В данное время мы не собираемся сокращать наш персонал.",
              en: "For the time being we’re not going to {{slim down}} our personnel.",
            },
            {
              ru: "Почему ты задаешь так много каверзных вопросов?",
              en: "Why are you asking so many {{searching}} questions?",
            },
            {
              ru: "У нас есть филиалы, разбросанные по всей стране.",
              en: "We have our branches {{dotted}} all over the country.",
            },
            {
              ru: "Их персонал должен быть сокращен наполовину.",
              en: "Their {{personnel}} must be reduced by half.",
            },
            {
              ru: "Мы хотим сотрудничать только с людьми, заслуживающими доверия.",
              en: "We want to cooperate with {{trustworthy}} people only.",
            },
            {
              ru: "У нас хорошие шансы получить эту стипендию.",
              en: "We {{stand a good chance of}} being granted the scholarship.",
            },
            {
              ru: "Их предложение было отклонено нашим парламентом.",
              en: "Their proposal has been {{turned down}} by our Parliament.",
            },
            {
              ru: "Я сделаю все, чтобы соответствовать его ожиданиям.",
              en: "I’ll do everything to {{live up to}} his expectations.",
            },
            {
              ru: "Знаешь ли ты, из какой семьи он происходит?",
              en: "Do you know his family {{background?}}",
            },
            { ru: "Каковы Ваши рекомендации?", en: "What are your {{credentials?}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Все новые слова и словосочетания встречаются в диалоге. Прочтите его внимательно:</p>
        <div>
          <h3>Jenny and Robert are talking about Robert’s attempts to find a new job.</h3>
          <p>
            <strong>J:</strong> Robert, when were you made redundant?
          </p>
          <p>
            <strong>R:</strong> Oh, about six months ago. The company I was working for decided to
            slim down the company’s personnel.
          </p>
          <p>
            <strong>J:</strong> So, I guess you’ve been looking for a new job since then.
          </p>
          <p>
            <strong>R:</strong> Of course, I have. But I’ve been turned down every time.
          </p>
          <p>
            <strong>J:</strong> Why? I can’t believe it! You have excellent credentials.
          </p>
          <p>
            <strong>R:</strong> That’s right. But most of the employers I have talked to claimed
            they weren’t seeking top specialists because they didn’t know how they could live up to
            my financial expectations. Anyway, yesterday I went for an interview.
          </p>
          <p>
            <strong>J:</strong> What was it like?
          </p>
          <p>
            <strong>R:</strong> They asked me many searching questions about my background. I was
            very nervous, but the interviewers were very friendly, so I was soon put at ease.
          </p>
          <p>
            <strong>J:</strong> Do you think you’ll get the job?
          </p>
          <p>
            <strong>R:</strong> Well, I don’t know. They’re regarded as being a reliable company
            which is expanding rapidly. Yesterday they told me they were seeking trustworthy and
            responsible employees to send to their offices dotted about the country. And the
            position we were talking about seems to be interesting, particularly in terms of salary.
            I think I stand a good chance of getting it.
          </p>
          <p>
            <strong>J:</strong> I hope you’ll get it.
          </p>
          <p>
            <strong>R:</strong> So do I, thanks.
          </p>
        </div>
      </Group>
      <Group>
        <p>
          На этот раз попробуйте ответить на вопросы, прежде чем перевести предложения на русский
          язык:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "When was Robert made redundant?",
              en2: "{{He was made redundant about six months ago.}}",
            },
            {
              en: "Why was Robert made redundant?",
              en2: "{{Because the company he was working for decided to slim down the company’s personnel.}}",
            },
            {
              en: "Why has he been turned down every time he applied for a job?",
              en2: "{{Because most of the employers he has talked to claimed they weren’t seeking top specialists. They didn’t know how to live up to his financial expectations.}}",
            },
            { en: "Did Robert go for an interview yesterday?", en2: "{{Yes, he did.}}" },
            {
              en: "What questions did they ask him?",
              en2: "{{They asked him many searching questions about his background.}}",
            },
            {
              en: "Who is the company seeking?",
              en2: "{{They are seeking trustworthy and responsible employees to send to their offices dotted about the country.}}",
            },
            {
              en: "Why was the position they were talking about interesting?",
              en2: "{{The position was interesting because of the high salary.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Очередное упражнение заключается в переводе предложений с новыми словами на русский язык:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The company I was working for decided to slim down the company’s personnel.",
              ru: "{{Фирма, в которой я работал, решила сократить персонал предприятия.}}",
            },
            {
              en: "But I’ve been turned down every time.",
              ru: "{{Но мне каждый раз отказывали.}}",
            },
            {
              en: "You have excellent credentials.",
              ru: "{{У тебя великолепные рекомендации.}}",
            },
            {
              en: "They didn’t know how they could live up to my financial expectations.",
              ru: "{{Они не знали, как удовлетворить мои финансовые ожидания.}}",
            },
            {
              en: "They asked me many searching questions about my background.",
              ru: "{{Они задали мне много каверзных вопросов о моем прошлом.}}",
            },
            { en: "I was soon put at ease.", ru: "{{Вскоре я расслабился.}}" },
            {
              en: "Yesterday they told me they were seeking trustworthy and responsible employees to send to their offices dotted about the country.",
              ru: "{{Вчера они мне сказали, что они ищут заслуживающих доверия и ответственных работников, чтобы направить их в офисы, разбросанные по стране.}}",
            },
            {
              en: "And the position we were talking about seems to be interesting, particularly in terms of salary.",
              ru: "{{Должность, о которой мы говорили, кажется особенно привлекательной с точки зрения зарплаты.}}",
            },
            {
              en: "I think I stand a good chance of getting it.",
              ru: "{{Я думаю, что у меня есть хороший шанс получить ее.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведите следующие словосочетания и предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "попасть под сокращение", en: "{{to be made redundant}}" },
            {
              ru: "сокращать персонал предприятия",
              en: "{{to slim down the company’s personnel}}",
            },
            { ru: "получить отказ", en: "{{to be turned down}}" },
            { ru: "великолепные рекомендации", en: "{{excellent credentials}}" },
            {
              ru: "удовлетворить чьи-то финансовые требования",
              en: "{{to live up to one’s financial expectations}}",
            },
            { ru: "каверзные вопросы", en: "{{searching questions}}" },
            {
              ru: "искать заслуживающих доверия и ответственных работников",
              en: "{{to seek trustworthy and responsible employees}}",
            },
            {
              ru: "офисы, разбросанные по всей стране",
              en: "{{offices dotted about the country}}",
            },
            {
              ru: "особенно интересное с точки зрения зарплаты",
              en: "{{interesting particularly in terms of salary}}",
            },
            {
              ru: "иметь хороший шанс получить это",
              en: "{{to stand a good chance of getting it}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В этой части урока повторим косвенную речь, согласование времен и употребление придаточных
          предложений времени:
        </p>

        <p>В первом упражнении переделайте прямую речь в косвенную:</p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "“What time is it?”", en2: "He asked me {{what time it was.}}" },
            {
              en: "“Was he ill yesterday?”",
              en2: "They wanted to know if {{he had been ill the day before.}}",
            },
            {
              en: "“Have you ever travelled by air?”",
              en2: "We wondered whether {{you had ever travelled by air.}}",
            },
            {
              en: "“Whose play did we watch last night?”",
              en2: "He wanted to find out whose play {{we had watched the previous night.}}",
            },
            {
              en: "“All the tickets are sold out.”",
              en2: "We were told that {{all the tickets were sold out.}}",
            },
            {
              en: "“I have changed my mind.”",
              en2: "He answered that {{he had changed his mind.}}",
            },
            {
              en: "“Will he come soon?”",
              en2: "We were asked whether {{he would come soon.}}",
            },
            {
              en: "“I will win the match if I try hard.”",
              en2: "He announced {{he would win the match if he tried hard.}}",
            },
            {
              en: "“The lecture is cancelled today.”",
              en2: "They informed us {{that the lecture was cancelled that day.}}",
            },
            {
              en: "“I understand you perfectly.”",
              en2: "He said {{he understood me perfectly.}}",
            },
            {
              en: "“I have known him for many years.”",
              en2: "She admitted {{she had known him for many years.}}",
            },
            {
              en: "“I would quit smoking if I knew how.”",
              en2: "He said {{he would quit smoking if he knew how.}}",
            },
            {
              en: "“What was the weather like a few days ago?”",
              en2: "We asked {{what the weather had been like a few days before.}}",
            },
            {
              en: "“There must be a dog inside the building because I hear barking.”",
              en2: "He said {{there must be a dog inside the building because he heard barking.}}",
            },
            {
              en: "“You needn’t say how you feel.”",
              en2: "She said {{I needn’t say how I felt.}}",
            },
          ]}
        />
        <p>
          В косвенной речи обстоятельства времени меняются, когда нужна другая точка отсчёта.
          Например, если пересказываем слова позже:{" "}
          <strong>yesterday — the day before.</strong>
        </p>
      </Group>
      <Group>
        <p>
          В следующем упражнении переведите предложения на английский язык, не забывая о
          соответствующих правилах для косвенной речи:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он хотел знать, сколько у него есть времени, чтобы закончить это строительство.",
              en: "{{He wanted to know how much time he had been given to complete the construction.}}",
            },
            {
              ru: "Он спросил меня, сколько лет племяннице моей жены.",
              en: "{{He asked me how old my wife’s niece was.}}",
            },
            {
              ru: "Он сказал, что он отремонтировал бы это, если бы знал как.",
              en: "{{He said he would repair it if he knew how.}}",
            },
            {
              ru: "Он подтвердил, что им нельзя входить в ту комнату.",
              en: "{{He confirmed that they mustn’t enter that room.}}",
            },
            {
              ru: "Он сказал, что если бы я его случайно встретил, то мне нужно было посоветовать ему, чтобы он обдумал дело снова.",
              en: "{{He said that if I happened to meet him, I should advise him to reconsider the matter.}}",
            },
            {
              ru: "Я спросил их, разговаривали ли они со всеми, и они сказали, что да.",
              en: "{{I asked them if they had talked to everybody and they said they had.}}",
            },
            {
              ru: "Он кричал, что если поездка туда и обратно займет больше двух часов, то он не поедет.",
              en: "{{He shouted that if the journey there and back took longer than two hours, he wouldn’t go.}}",
            },
            {
              ru: "Она предполагала, что мы, должно быть, сажаем деревья в саду.",
              en: "{{She supposed we must be planting trees in the orchard.}}",
            },
            {
              ru: "Он спросил меня, часто ли я хожу в воскресенье в церковь.",
              en: "{{He asked me if I often went to church on Sunday.}}",
            },
            {
              ru: "Они сказали, что не приедут до десяти часов.",
              en: "{{They said they wouldn’t come until ten o’clock.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим теперь временные придаточные предложения и встречающиеся в них союзы.</p>

        <p>
          В следующих предложениях используйте подходящий союз:{" "}
          <strong>as, by the time, whenever, when</strong> или <strong>until</strong>:
        </p>
        <ul>
          <li>
            <EnLine text={"{{As}} I was leaving the house, I saw a taxi."} />
          </li>
          <li>
            <EnLine text={"{{By the time}} we return they’ll be away."} />
          </li>
          <li>
            <EnLine text={"{{As}} he grew older he became more and more eccentric."} />
          </li>
          <li>
            <EnLine text={"{{When}} I’ve finished the work I’ll take a shower."} />
          </li>
          <li>
            <EnLine text={"{{Whenever}} he is ill his wife substitutes for him."} />
          </li>
          <li>
            <EnLine
              text={
                "{{When}} I have worked for his company for five years they’ll send me to New York."
              }
            />
          </li>
          <li>
            <EnLine
              text={"I won’t let you play with your toys {{until}} you’ve finished eating."}
            />
          </li>
          <li>
            <EnLine text={"{{Whenever}} I go out he spies on me."} />
          </li>
          <li>
            <EnLine text={"{{By the time}} he has retired he’ll have saved a lot of money."} />
          </li>
          <li>
            <EnLine text={"She said I could borrow the tool from her {{whenever}} I needed it."} />
          </li>
        </ul>
      </Group>
      <Group>
        <p>
          В последнем упражнении урока повторим некоторые слова, с которыми Вы познакомились.
          Переведите предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Сейчас нет необходимости в сокращении персонала.",
              en: "{{There’s no need to slim down the personnel now.}}",
            },
            { ru: "Он все время мечтает.", en: "{{He keeps daydreaming.}}" },
            {
              ru: "Все проекты были отклонены.",
              en: "{{All the projects have been turned down.}}",
            },
            {
              ru: "Он партнер, заслуживающий доверия.",
              en: "{{He is a trustworthy partner.}}",
            },
            {
              ru: "Их офисы разбросаны по всему миру.",
              en: "{{Their offices are dotted all over the world.}}",
            },
            {
              ru: "У меня хорошие шансы быть представленным на должность директора этой корпорации.",
              en: "{{I stand a good chance of being appointed the director of this corporation.}}",
            },
            {
              ru: "Как ты привлечешь больше людей?",
              en: "{{How will you lure more people?}}",
            },
            {
              ru: "Я не могу оправдать его ожиданий.",
              en: "{{I can’t live up to his expectations.}}",
            },
            {
              ru: "Их банкротство неизбежно.",
              en: "{{Their bankruptcy is inevitable.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В фонетической части поупражняемся с разными вариантами произношения окончания -ough.</p>
        <p>
          <EnLine
            text={
              "[ʌf]: tough, rough, enough; [ɔːt]: thought, bought, fought, ought; [aʊ]: plough; [ə] в безударном слоге: thorough; [əʊ]: though; [ɒf]: cough; [uː]: through."
            }
          />
        </p>
        <p>Поупражняемся теперь с этими словами в предложениях:</p>
        <div>
          <p>
            He <u>ought</u>n’t to look <u>through</u> the keyhole.
          </p>
          <p>
            Yesterday he <u>fought</u> a lot and now he is <u>cough</u>ing.
          </p>
          <p>
            <u>Enough</u> is <u>enough</u>.
          </p>
          <p>
            What he <u>brought</u> with him looked like a <u>plough</u>.
          </p>
          <p>
            He <u>bought</u> <u>tough</u> meat.
          </p>
        </div>
      </Group>
    </>
  );
}
