import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson26Part1() {
  return (
    <>
      <h2>УРОК 26. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами или словосочетаниями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "У него не было смелости, чтобы сказать ей правду.",
                en: "He didn't have the {{nerve}} to tell her the truth.",
              },
              {
                ru: "Я думаю, что это оскорбление с его стороны.",
                en: "I consider it an {{insult}} on his part.",
              },
              {
                ru: "Сегодня после полудня у нас была приятная дружеская беседа.",
                en: "This afternoon we had a nice {{chat.}}",
              },
              {
                ru: "У меня не слишком крепкие нервы для этого.",
                en: "I don't have strong enough {{nerves}} for that.",
              },
              {
                ru: "Я не нашел никаких орфографических ошибок в его очерке.",
                en: "I've found no spelling {{errors}} in his essay.",
              },
              { ru: "Я обязан ему извинением.", en: "I owe him an {{apology.}}" },
              { ru: "Я ненавижу ее тщеславие.", en: "I hate her {{vanity.}}" },
              {
                ru: "Я нашел успокоение в его словах.",
                en: "I found {{reassurance}} in his words.",
              },
              {
                ru: "Этот марш был утомительным для каждого.",
                en: "The {{march}} was exhausting for everybody.",
              },
              {
                ru: "Мне не нравятся его настроения.",
                en: "I don't like his {{moods.}}",
              },
              {
                ru: "Вы уронили что-то на половик.",
                en: "You've dropped something on the {{doormat.}}",
              },
              {
                ru: "Тебе не следует слушать эти сплетни.",
                en: "You shouldn't listen to that {{gossip.}}",
              },
              { ru: "Вытри свои ноги.", en: "{{Wipe}} your feet." },
              {
                ru: "У нас недостаточный запас продовольствия.",
                en: "We haven't got an {{adequate}} supply of food.",
              },
              {
                ru: "Они готовы признать, что были неправы.",
                en: "They are willing to {{acknowledge}} that they were wrong.",
              },
              {
                ru: "Застенчивые дети боятся разговаривать с незнакомцами.",
                en: "{{Shy}} children are afraid of talking to strangers.",
              },
              {
                ru: "Это очень деликатное дело. Ты знаешь, как с этим поступить?",
                en: "This is a very {{delicate}} matter. Do you know how to handle it?",
              },
              {
                ru: "Я не могу ее сейчас успокоить.",
                en: "I can't {{reassure}} her now.",
              },
              {
                ru: "Почему ты позволяешь ему оскорблять себя таким образом?",
                en: "Why do you let him {{insult}} you like that?",
              },
              {
                ru: "Ты должен сейчас идти на цыпочках, чтобы не разбудить наших детей.",
                en: "You must now walk {{on tiptoe}} not to wake up our children.",
              },
              {
                ru: "Ты должен немедленно извиниться перед ним.",
                en: "You should immediately {{apologize}} to him.",
              },
              {
                ru: "Те тщеславные парни не хотят ходить в школу.",
                en: "Those {{vain}} boys don't want to go to school.",
              },
              {
                ru: "Вообще-то, мне не следовало это говорить.",
                en: "{{Actually}}, I shouldn't have said that.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим еще раз использование глагола to have и различных союзов. Переведите
            предложения:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Они хорошо провели время?", en: "{{Did they have a good time?}}" },
              {
                ru: "В котором часу ты завтракаешь?",
                en: "{{What time do you have breakfast?}}",
              },
              {
                ru: "Ты пьешь чай с сахаром?",
                en: "{{Do you have sugar in your tea?}}",
              },
              {
                ru: "У меня нет никакой работы, которую нужно делать.",
                en: "{{I don't have any work to do.}}",
              },
              {
                ru: "Он и я проведем этот эксперимент.",
                en: "{{He and I will carry out the experiment.}}",
              },
              {
                ru: "Вы или мы будем отвечать за это предприятие.",
                en: "{{You or we will be responsible for the undertaking.}}",
              },
              {
                ru: "Я позвоню ему после того, как закончу работу.",
                en: "{{I'll phone him after I've finished the work.}}",
              },
              {
                ru: "Позвони мне, когда хочешь.",
                en: "{{Give me a call whenever you want to.}}",
              },
              {
                ru: "Не было дождя с тех пор, как мы были здесь две недели назад.",
                en: "{{It hasn't rained since we were here a fortnight ago.}}",
              },
              {
                ru: "Я не перестану это делать, пока она не вернется.",
                en: "{{I won't stop doing that until she returns.}}",
              },
              {
                ru: "Я сделаю это, как только он мне позвонит.",
                en: "{{I'll do that as soon as he phones me.}}",
              },
              {
                ru: "Едва я перескочил через изгородь, когда увидел собак, бегущих ко мне.",
                en: "{{Hardly had I jumped over the fence when I saw dogs running towards me.}}",
              },
              {
                ru: "Едва я сказал ей эту новость, она потеряла сознание.",
                en: "{{No sooner had I told her the news than she fainted.}}",
              },
              {
                ru: "В то время как я смотрел телевизор, он вошел.",
                en: "{{While I was watching TV, he came in.}}",
              },
              {
                ru: "Как только я сказал эти слова, все замолчали.",
                en: "{{As soon as I said the words, everybody fell silent.}}",
              },
              {
                ru: "Я не мог тебе позвонить, так как у меня с собой не было телефонной карточки.",
                en: "{{I couldn't phone you because I didn't have a phone card with me.}}",
              },
              {
                ru: "Так как я был занят, я его не заметил.",
                en: "{{As I was busy, I didn't notice him.}}",
              },
              {
                ru: "Так как ты не хочешь об этом разговаривать, я должен обратиться к твоему шефу.",
                en: "{{Since you don't want to talk about it, I must turn to your boss.}}",
              },
              {
                ru: "Я нашел мои деньги там, где их потерял.",
                en: "{{I found my money where I'd lost it.}}",
              },
              {
                ru: "Где бы ты ни путешествовал, бери с собой путеводители.",
                en: "{{Wherever you travel, take some guide books with you.}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Вот последняя группа новых слов. Прочтите их несколько раз, чтобы запомнить их
          произношение и значение:
        </p>
        <VocabList
          items={[
            { en: "stomach upsets", ru: "расстройство желудка, проблемы с желудком" },
            { en: "rigours", ru: "трудности (например, путешествия)" },
            { en: "to pose", ru: "позировать, принимать позу; представлять (собой)" },
            { en: "to prove", ru: "оказаться" },
            { en: "debilitating", ru: "ослабляющий, изнурительный" },
            {
              en: "overseas",
              ru: "заморский, заграничный, в заморских странах, в заморские страны",
            },
            { en: "brand", ru: "сорт, разновидность" },
            { en: "non-carbonated", ru: "негазированный" },
            { en: "alternately", ru: "по очереди" },
            { en: "prolonged", ru: "продолжающийся, длительный" },
            { en: "hospitalization", ru: "госпитализация" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь используем новые слова в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He often complains about his stomach upsets.",
              ru: "Он часто жалуется на расстройство желудка.",
            },
            {
              en: "I won't be able to bear the rigours of the road.",
              ru: "Я буду не в состоянии вынести трудности путешествия.",
            },
            {
              en: "His behaviour poses a real danger to the entire community.",
              ru: "Его поведение представляет собой реальную опасность для всего общества.",
            },
            {
              en: "His latest novel proved (to be) a bestseller.",
              ru: "Его последний роман оказался бестселлером.",
            },
            {
              en: "I am afraid of the changes debilitating our social care system.",
              ru: "Я боюсь перемен, ослабляющих нашу систему социального обеспечения.",
            },
            {
              en: "We don't sell our products overseas.",
              ru: "Мы не продаем наши товары за границу.",
            },
            {
              en: "They want to make a new brand of wine.",
              ru: "Они хотят производить новый сорт вина.",
            },
            {
              en: "They don't sell non-carbonated water.",
              ru: "Они не продают негазированную воду.",
            },
            {
              en: "I'll drink tea and water alternately.",
              ru: "Я буду по очереди пить чай и воду.",
            },
            {
              en: "His prolonged illness is worrying his parents.",
              ru: "Его родители обеспокоены его длительной болезнью.",
            },
            {
              en: "You shouldn't be afraid of hospitalization.",
              ru: "Ты не должен бояться госпитализации.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Поупражняемся с новыми словами, дополняя ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Едва можно вынести трудности, возникающие в этой ситуации.",
              en: "The {{rigours}} of the situation are hardly bearable.",
            },
            {
              ru: "Если эти анализы ничего не выявят, тебе понадобится госпитализация.",
              en: "If these tests don't reveal anything, you'll need {{hospitalization.}}",
            },
            {
              ru: "Я против перемен, ослабляющих наш контроль.",
              en: "I am against the changes {{debilitating}} our control.",
            },
            {
              ru: "Это была длительная и изнуряющая битва.",
              en: "That was a {{prolonged}} and exhausting struggle.",
            },
            {
              ru: "Эта негазированная вода на вкус ужасна.",
              en: "This {{non-carbonated}} water tastes awful.",
            },
            {
              ru: "При твоих проблемах с желудком тебе следует избегать обильной пищи.",
              en: "With your {{stomach upsets}} you should avoid eating heavy meals.",
            },
            {
              ru: "У него есть много друзей за границей.",
              en: "He has many friends {{overseas.}}",
            },
            {
              ru: "Что ты думаешь о марке крепких напитков, которые мы собираемся импортировать?",
              en: "What do you think of the {{brand}} of spirits we're about to import?",
            },
            {
              ru: "Он представляет собой реальную угрозу для нашей власти.",
              en: "He {{poses}} a real threat to our authority.",
            },
            {
              ru: "Он оказался ответственным человеком.",
              en: "He {{proved}} to be a responsible person.",
            },
            {
              ru: "Втирай по очереди мазь и жидкость.",
              en: "Rub in the ointment and the liquid {{alternately}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомимся с последней частью нашего текста:</p>
        <p>
          Это учебный текст с устаревшими медицинскими советами. При диарее важно восполнять потерю
          жидкости и солей; при тяжелых симптомах обратитесь за медицинской помощью.
        </p>
        <div>
          <h3>Advice for stomach upsets</h3>
          <p>
            Stomach upsets are one of the inevitable rigours of the road. In a strange country,
            because of a sudden change in climate and diet, they can pose a significant threat and
            sometimes even prove debilitating. Then you may be offered medicine. Avoid buying
            medicines overseas. The standards and brands differ from country to country. The best
            advice for travellers is to let your stomach rest for a few days and drink
            non-carbonated water and weak tea alternately. A prolonged illness or fever, however,
            means you need medical treatment and, if the worst comes to the worst, hospitalization.
          </p>
        </div>
      </Group>
      <Group>
        <p>Самостоятельно переведите предложения текста на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Stomach upsets are one of the inevitable rigours of the road.",
              ru: "{{Желудочные проблемы - одна из неизбежных трудностей путешествия (досл.: дороги).}}",
            },
            {
              en: "In a strange country, because of a sudden change in climate and diet, they can pose a significant threat and sometimes even prove debilitating.",
              ru: "{{В чужой стране из-за резкого изменения климата и диеты они могут представлять собой значительную угрозу и иногда даже оказаться ослабляющими для организма.}}",
            },
            {
              en: "Then you may be offered medicine.",
              ru: "{{В таком случае Вам могут предложить лекарство.}}",
            },
            {
              en: "Avoid buying medicines overseas.",
              ru: "{{Избегайте покупать лекарства за границей.}}",
            },
            {
              en: "The standards and brands differ from country to country.",
              ru: "{{Стандарты и разновидности (лекарств) различны в разных странах.}}",
            },
            {
              en: "The best advice for travellers is to let your stomach rest for a few days and drink non-carbonated water and weak tea alternately.",
              ru: "{{Самый лучший совет для путешественников - дать желудку отдохнуть в течение нескольких дней и пить по очереди негазированную воду и слабый чай.}}",
            },
            {
              en: "A prolonged illness or fever, however, means you need medical treatment and, if the worst comes to the worst, hospitalization.",
              ru: "{{Продолжительная болезнь или повышенная температура означают, однако, что вам необходимо лечение, а в самом худшем случае - госпитализация.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите текст еще раз, чтобы безошибочно ответить на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What is one of the inevitable rigours of the road?",
              en2: "{{Stomach upsets are one of the inevitable rigours of the road.}}",
            },
            {
              en: "What are they like in a strange country?",
              en2: "{{In a strange country they can pose a significant threat and sometimes even prove debilitating.}}",
            },
            {
              en: "Why are travellers advised to avoid buying medicines overseas?",
              en2: "{{Because the standards and brands differ from country to country.}}",
            },
            {
              en: "What is the best advice for travellers?",
              en2: "{{The best advice for travellers is to let your stomach rest for a few days and drink non-carbonated water and weak tea alternately.}}",
            },
            {
              en: "What does a prolonged illness or fever mean?",
              en2: "{{A prolonged illness or fever means you need medical treatment and, if the worst comes to the worst, hospitalization.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведите следующие фразы и предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "желудочные проблемы", en: "{{stomach upsets}}" },
            {
              ru: "неизбежные трудности путешествия",
              en: "{{inevitable rigours of the road}}",
            },
            {
              ru: "представлять значительную угрозу",
              en: "{{to pose a significant threat}}",
            },
            { ru: "дать желудку отдохнуть", en: "{{to let your stomach rest}}" },
            {
              ru: "пить по очереди негазированную воду и слабый чай",
              en: "{{to drink non-carbonated water and weak tea alternately}}",
            },
            { ru: "продолжительная болезнь", en: "{{prolonged illness}}" },
            { ru: "смена климата", en: "{{a change in climate}}" },
            {
              ru: "Стандарты различны в разных странах.",
              en: "{{The standards differ from country to country.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В грамматической части рассмотрим образование множественного числа сложных
          существительных, состоящих из двух или трех элементов:
        </p>

        <p>1. Существительные, состоящие из главного слова (существительного) и предлога:</p>
        <VocabList
          items={[
            { en: "passer-by", ru: "пешеход" },
            { en: "passers-by", ru: "пешеходы" },
          ]}
        />

        <p>
          Множественное число таких существительных образуется добавлением окончания -s к главному
          существительному.
        </p>

        <p>2. Сложные существительные без главного существительного:</p>
        <VocabList
          items={[
            { en: "forget-me-not", ru: "незабудка" },
            { en: "forget-me-nots", ru: "незабудки" },
            { en: "grown-up", ru: "взрослый" },
            { en: "grown-ups", ru: "взрослые" },
            { en: "lay-off", ru: "увольнение с работы" },
            { en: "lay-offs", ru: "увольнения с работы" },
            { en: "take-off", ru: "взлет самолета" },
            { en: "take-offs", ru: "взлеты самолетов" },
          ]}
        />

        <p>
          3. В сложных именах существительных и существительных, пишущихся через дефис, форму
          множественного числа обычно принимает основное в смысловом значении слово:
        </p>
        <VocabList
          items={[
            { en: "court-martial", ru: "военный суд" },
            { en: "courts-martial", ru: "военные суды" },
            { en: "mother-in-law", ru: "теща" },
            { en: "mothers-in-law", ru: "тещи" },
            { en: "notary public", ru: "нотариус" },
            { en: "notaries public", ru: "нотариусы" },
          ]}
        />
        <p>Слово spoonful обычно образует множественное число с окончанием в конце: spoonfuls.</p>
      </Group>
      <Group>
        <p>Поупражняемся в использовании этих правил. Переведите предложения на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В то время было много военных судов.",
              en: "{{At that time there were many courts-martial.}}",
            },
            {
              ru: "Ты должен добавить три ложки сахара.",
              en: "{{You must add three spoonfuls of sugar.}}",
            },
            {
              ru: "На следующей неделе в нашем городе встречаются нотариусы со всей страны.",
              en: "{{Next week notaries public from all over the country will meet in our town.}}",
            },
            {
              ru: "Нравятся ли вам ваши тещи?",
              en: "{{Do you like your mothers-in-law?}}",
            },
            {
              ru: "В этом месяце на нашей фабрике будет много увольнений.",
              en: "{{This month there will be many lay-offs in our factory.}}",
            },
            {
              ru: "Автобус сбил двух пешеходов.",
              en: "{{The bus hit two passers-by.}}",
            },
            {
              ru: "Я подарю ей букетик (досл.: пучок) незабудок.",
              en: "{{I'll give her a bunch of forget-me-nots. }}",
            },
            {
              ru: "Сегодня было не много взлетов самолетов.",
              en: "{{Today there haven't been many take-offs.}}",
            },
            {
              ru: "Как правило, взрослые не знают, как играть с детьми.",
              en: "{{As a rule, grown-ups don't know how to play with children.}}",
            },
            {
              ru: "В этом году у нас уже было два генеральных прокурора.",
              en: "{{This year we've already had two attorneys general.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В фонетической части вернемся к носовому звуку <span data-transcription>[ŋ]</span> на
          примере прилагательного long во всех степенях сравнения: long - longer - the longest.
        </p>
        <p>
          Обратите внимание на то, что “чистый” <span data-transcription>[ŋ]</span> - без{" "}
          <span data-transcription>[k]</span> или <span data-transcription>[g]</span> - встречается
          только в положительной степени, тогда как в двух оставшихся словах ему соседствует звук{" "}
          <span data-transcription>[g]</span>.
        </p>
        <p>Поупражняемся с этим звуком в предложениях:</p>
        <div>
          <p>
            This singer has long hair.
            <br />
            It took me longer than I had expected.
            <br />
            The singer has the longest microphone.
            <br />
            This long ruler is the longest of all.
          </p>
        </div>
      </Group>
    </>
  );
}
