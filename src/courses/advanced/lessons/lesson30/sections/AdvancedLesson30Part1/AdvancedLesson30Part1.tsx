import { EnLine } from "@/components/common/EnLine/EnLine";
import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson30Part1() {
  return (
    <>
      <h2>УРОК 30. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Слова, которые мы повторим в этой части урока, связаны с темой «Математика».</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Результат деления был неверный.",
                en: "The result of the {{division}} was incorrect.",
              },
              {
                ru: "Арифметика - сложный предмет.",
                en: "{{Arithmetic}} is a difficult subject.",
              },
              {
                ru: "Я не знаю эту сумму (результат этого сложения).",
                en: "I don’t know the {{sum}} of this addition.",
              },
              {
                ru: "Ты знаешь таблицу умножения?",
                en: "Do you know the {{multiplication}} table?",
              },
              {
                ru: "Этот карманный калькулятор никуда не годится.",
                en: "This {{pocket calculator}} is no good.",
              },
              {
                ru: "Я должен проанализировать эти цифры.",
                en: "I’ve got to analyse these {{figures.}}",
              },
              { ru: "Я увидел его случайно.", en: "I saw him by {{chance.}}" },
              {
                ru: "В этом сложении есть ошибка.",
                en: "There is a mistake in this {{addition.}}",
              },
              {
                ru: "Что мы должны сделать с остатком товара?",
                en: "What shall we do about the {{remainder}} of the merchandise?",
              },
              { ru: "Эти дроби трудные.", en: "These {{fractions}} are difficult." },
              {
                ru: "Каков результат этого вычитания?",
                en: "What’s the result of this {{subtraction?}}",
              },
              {
                ru: "Я вчера был свидетелем странного события.",
                en: "I witnessed an {{odd}} event yesterday.",
              },
              {
                ru: "Приведи мне пример нечетного числа.",
                en: "Give me an example of an {{odd}} number.",
              },
              { ru: "Четыре делится на два.", en: "Four is {{divisible by}} two." },
              {
                ru: "У нас не было дополнительных проблем.",
                en: "We didn’t have {{additional}} problems.",
              },
              {
                ru: "Та страна пользуется десятичной системой?",
                en: "Does that country use the {{decimal}} system?",
              },
              { ru: "Два минус два равно нулю.", en: "Two {{minus}} two is zero." },
              {
                ru: "Она добавила, что я не должен звонить ее маме.",
                en: "She {{added}} I shouldn’t phone her mother.",
              },
              { ru: "Это четные числа?", en: "Are these {{even}} numbers?" },
              {
                ru: "Мы могли бы умножить число этих примеров.",
                en: "We could {{multiply}} these examples.",
              },
              {
                ru: "Какой же он вульгарный человек!",
                en: "What a {{vulgar}} man he is!",
              },
              { ru: "Не рассчитывай на него.", en: "Don’t {{count}} on him." },
              {
                ru: "Что надо отнять от этого дохода?",
                en: "What must be {{subtracted from}} that income?",
              },
              {
                ru: "Как это должно быть вычислено?",
                en: "How should that be {{calculated?}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим использование предлогов и союзов till - as far as, in-into и against - towards
            - by. Переведите предложения на английский язык:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Они ждали, пока он приедет?",
                en: "{{Did they wait till he arrived?}}",
              },
              {
                ru: "Я хотел бы сопровождать вас до конца дороги.",
                en: "{{I’d like to accompany you as far as the end of the road.}}",
              },
              { ru: "Он находится в городе.", en: "{{He is in town.}}" },
              {
                ru: "Я не знаю, как попасть в эту комнату.",
                en: "{{I don’t know how to get into that room.}}",
              },
              {
                ru: "Ты должен принять решение до конца дня.",
                en: "{{You must make up your mind by the end of the day.}}",
              },
              { ru: "Кто был против этого?", en: "{{Who was against it?}}" },
              {
                ru: "Он шел по направлению к нам.",
                en: "{{He was walking towards us.}}",
              },
              {
                ru: "Я закончу это до понедельника.",
                en: "{{I’ll have finished it by Monday.}}",
              },
              {
                ru: "Я видел, как он входил в тот магазин.",
                en: "{{I saw him going into that shop.}}",
              },
              { ru: "Положи хлеб в духовку.", en: "{{Put the bread into the oven.}}" },
              {
                ru: "Кто сегодня играет против нашей команды?",
                en: "{{Who is playing against our team today?}}",
              },
              {
                ru: "Я шел за ней до перекрестка с круговым движением.",
                en: "{{I followed her as far as the roundabout.}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Познакомьтесь с последней группой новых слов. Прочтите их несколько раз и запомните их
          перевод:
        </p>
        <VocabList
          items={[
            { en: "rigid", ru: "строгий, жесткий" },
            { en: "to be made redundant", ru: "попасть под сокращение" },
            { en: "rumour", ru: "слух, молва, толки" },
            { en: "to have an affair", ru: "иметь роман, быть в любовной связи с кем-либо" },
            { en: "convent", ru: "женский монастырь" },
            { en: "classmate", ru: "одноклассник(-ца)" },
            { en: "by letter", ru: "письмом, по переписке" },
            { en: "to keep to oneself", ru: "держаться самому по себе, быть некомпанейским" },
            { en: "shyness", ru: "несмелость" },
            { en: "to stammer", ru: "заикаться" },
            { en: "to blush", ru: "краснеть, разрумяниться, смутиться" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "These monks follow a **rigid** discipline.",
              ru: "Эти монахи придерживаются *строгой* дисциплины.",
            },
            {
              en: "When **was he made redundant**?",
              ru: "Когда его *сократили*?",
            },
            {
              en: "**Rumour has it** they are engaged.",
              ru: "*Ходят слухи*, что они обручены.",
            },
            {
              en: "Recently he’s **had an affair** with his secretary.",
              ru: "Недавно у него *был роман* с его секретаршей.",
            },
            {
              en: "The **convent** school was founded in the eleventh century.",
              ru: "Школа *при женском монастыре* была основана в одиннадцатом веке.",
            },
            {
              en: "I haven’t seen any of my **classmates** since I left school.",
              ru: "Я не видел никого из моих *одноклассников* с тех пор, как я закончил школу.",
            },
            {
              en: "He was informed **by letter**.",
              ru: "Он был проинформирован *письмом*.",
            },
            {
              en: "She’s always **kept to herself**.",
              ru: "Она всегда *была некомпанейской*.",
            },
            {
              en: "His **shyness** will not help him get this job.",
              ru: "Его *стеснительность* не поможет ему получить эту работу.",
            },
            {
              en: "I can’t control my **stammering**.",
              ru: "Я не могу не *заикаться* (досл.: контролировать свое заикание).",
            },
            {
              en: "He always **blushes** when her name is mentioned.",
              ru: "Он всегда *краснеет*, когда упоминается ее имя.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Запомните выражение со словом <strong>rumour</strong>:
        </p>
        <div>
          <p>Rumour has it... — Ходят слухи, что ...</p>
        </div>
      </Group>
      <Group>
        <p>Закрепим новые слова, дополняя ими предложения на английском языке:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "У него очень строгий подход к детям.",
              en: "He has a very {{rigid}} approach to children.",
            },
            {
              ru: "Он покраснел, потому что снова не знал ответа.",
              en: "He {{blushed}} because he didn’t know the answer again.",
            },
            { ru: "Почему его сократили?", en: "Why was he {{made redundant?}}" },
            {
              ru: "У ее мужа снова роман со своей служащей.",
              en: "Her husband is {{having an affair}} with an employee of his again.",
            },
            {
              ru: "Мы учились в известной школе при женском монастыре.",
              en: "We attended a famous {{convent}} school.",
            },
            {
              ru: "Многие из моих одноклассников уже умерли.",
              en: "Many of my {{classmates}} are already dead.",
            },
            {
              ru: "Ходят слухи, что его когда-то обвинили в вымогательстве.",
              en: "{{Rumour}} has it he was once accused of extortion.",
            },
            {
              ru: "Мы поддерживаем контакт перепиской.",
              en: "We’re in touch {{by letter.}}",
            },
            {
              ru: "Он некомпанейский человек. Он избегает компаний.",
              en: "He is not a sociable man. He {{keeps to himself.}}",
            },
            {
              ru: "Его застенчивость иногда раздражает.",
              en: "His {{shyness}} is sometimes irritating.",
            },
            {
              ru: "Его высмеяли потому, что он заикался.",
              en: "He was ridiculed because he {{stammered.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вот наш последний диалог, в котором Роберт и Том разговаривают об их школьных днях:</p>
        <div>
          <h3>Robert and Tom are talking about their school days.</h3>
          <p>
            <strong>R:</strong> Do you remember our school?
          </p>
          <p>
            <strong>T:</strong> Perfectly. It’s been over thirty years since we left, hasn’t it?
          </p>
          <p>
            <strong>R:</strong> That’s right. Do you still remember the strict teachers?
          </p>
          <p>
            <strong>T:</strong> How could I forget them! They were very rigid. But sometimes it was
            interesting to talk to them. Do you remember our literature teacher?
          </p>
          <p>
            <strong>R:</strong> Oh, yes. We loved him. But he was suddenly made redundant. I still
            don’t know why.
          </p>
          <p>
            <strong>T:</strong> There was a rumour that he had an affair with the headmaster’s
            eldest daughter. She was even sent by her father to a convent school for some time to
            forget him.
          </p>
          <p>
            <strong>R:</strong> Oh, yes. I remember hearing something about that. Are you in touch
            with any of our other classmates?
          </p>
          <p>
            <strong>T:</strong> Not really. I can hardly remember any of them. And you?
          </p>
          <p>
            <strong>R:</strong> I don’t meet them very often but I am in touch with some of them by
            letter, even with that boy, Jim, who always kept to himself. He never talked much or
            went to parties. But later on he became a famous scholar.
          </p>
          <p>
            <strong>T:</strong> So he overcame his shyness.
          </p>
          <p>
            <strong>R:</strong> Yes, he did. He no longer stammers or blushes.
          </p>
          <p>
            <strong>T:</strong> It’s a pity we can’t go back to those school days.
          </p>
          <p>
            <strong>R:</strong> It sure is.
          </p>
        </div>
      </Group>
      <Group>
        <p>Как обычно, переведите предложения с новыми словами на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They were very rigid.", ru: "{{Они были очень строгие.}}" },
            {
              en: "But he was suddenly made redundant.",
              ru: "{{Но его неожиданно сократили.}}",
            },
            {
              en: "There was a rumour that he had an affair with the headmaster’s eldest daughter.",
              ru: "{{Ходили слухи, что у него роман со старшей дочерью директора школы.}}",
            },
            {
              en: "She was even sent by her father to a convent school for some time to forget him.",
              ru: "{{Её даже отправили на некоторое время в школу при женском монастыре, чтобы она его забыла.}}",
            },
            {
              en: "Are you in touch with any of our other classmates?",
              ru: "{{Ты поддерживаешь контакты с кем-нибудь из наших одноклассников?}}",
            },
            {
              en: "I don’t meet them very often but I am in touch with some of them by letter, even with that boy, Jim, who always kept to himself.",
              ru: "{{Я не встречаюсь с ними очень часто, но я поддерживаю отношения с некоторыми из них по переписке, даже с тем парнем Джимом, который всегда держался особняком.}}",
            },
            {
              en: "So he overcame his shyness.",
              ru: "{{Так, значит, он преодолел свою робость.}}",
            },
            {
              en: "He no longer stammers or blushes.",
              ru: "{{Он уже не заикается и не краснеет.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите диалог еще раз и ответьте на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "When did Robert and Tom leave school?",
              en2: "{{They left school over thirty years ago.}}",
            },
            {
              en: "Does Tom still remember the strict teachers?",
              en2: "{{Yes, he does.}}",
            },
            {
              en: "Why was the literature teacher made redundant?",
              en2: "{{There was a rumour that he had an affair with the headmaster’s eldest daughter, but they do not know why.}}",
            },
            {
              en: "What happened to the headmaster’s daughter?",
              en2: "{{She was sent to a convent school.}}",
            },
            {
              en: "Is Robert in touch with any of his classmates?",
              en2: "{{Yes, he is.}}",
            },
            {
              en: "Who is he even in touch with?",
              en2: "{{He’s even in touch with Jim who always kept to himself.}}",
            },
            { en: "Did he overcome his shyness?", en2: "{{Yes, he did.}}" },
            { en: "Does he stammer or blush any longer?", en2: "{{No, he doesn’t.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите словосочетания и предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "строгие учителя", en: "{{strict teachers}}" },
            { ru: "учитель литературы", en: "{{literature teacher}}" },
            { ru: "попасть под сокращение", en: "{{to be made redundant}}" },
            { ru: "иметь роман", en: "{{to have an affair}}" },
            {
              ru: "быть отправленным в школу при женском монастыре",
              en: "{{to be sent to a convent school}}",
            },
            { ru: "перепиской", en: "{{by letter}}" },
            { ru: "быть самому по себе", en: "{{to keep to oneself}}" },
            { ru: "преодолеть стеснительность", en: "{{to overcome one’s shyness}}" },
            {
              ru: "поддерживать контакт с кем-то",
              en: "{{to be in touch with someone}}",
            },
            {
              ru: "Я их вряд ли могу вспомнить.",
              en: "{{I can hardly remember any of them.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Различие между британским и американским вариантами английского языка относится также к
            написанию слов. Вот самые важные отличия в написании между AE и BE:
          </em>
        </p>
        <p>
          1. У некоторых глаголов в BE есть варианты на -ize и -ise, а в AE обычно пишут -ize.
          Например, realize/realise — realize (осознавать).
        </p>
        <p>
          2. В BE конечное l в ряде слов удваивается при добавлении суффикса даже после безударной
          гласной. Например, traveller в BE и traveler в AE (путешественник).
        </p>
        <p>3. Окончание -our в BE изменяется на -or в AE: honour — honor — честь.</p>
        <p>
          4. Некоторые слова на -ogue имеют в AE вариант на -og: dialogue — dialogue/dialog —
          диалог.
        </p>
        <p>5. Окончание -re в BE изменяется на -er в AE: theatre — theater — театр.</p>
        <p>А вот отличия в написании конкретных слов:</p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th>AE</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>cheque</td>
              <td>check</td>
              <td>чек</td>
            </tr>
            <tr>
              <td>defence</td>
              <td>defense</td>
              <td>оборона</td>
            </tr>
            <tr>
              <td>jewellery</td>
              <td>jewelry</td>
              <td>драгоценности, ювелирные изделия</td>
            </tr>
            <tr>
              <td>licence (noun)</td>
              <td>license</td>
              <td>лицензия, водительские права</td>
            </tr>
            <tr>
              <td>offence</td>
              <td>offense</td>
              <td>обида, оскорбление, проступок</td>
            </tr>
            <tr>
              <td>pyjamas</td>
              <td>pajamas</td>
              <td>пижама</td>
            </tr>
            <tr>
              <td>plough</td>
              <td>plow</td>
              <td>плуг</td>
            </tr>
            <tr>
              <td>to practise</td>
              <td>to practice</td>
              <td>упражняться, практиковаться</td>
            </tr>
            <tr>
              <td>programme</td>
              <td>program</td>
              <td>программа</td>
            </tr>
            <tr>
              <td>(computer) program</td>
              <td>(computer) program</td>
              <td>(компьютерная) программа</td>
            </tr>
            <tr>
              <td>speciality</td>
              <td>specialty</td>
              <td>специальность</td>
            </tr>
            <tr>
              <td>tyre</td>
              <td>tire</td>
              <td>шина</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, обращая внимание на два варианта написания:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Где я могу получить деньги по этому чеку?",
              en: "{{Where can I cash the cheque/check?}}",
            },
            {
              ru: "Я собираюсь сегодня пахать.",
              en: "{{I am going to plough/plow today.}}",
            },
            {
              ru: "Как часто ты в этом упражняешься?",
              en: "{{How often do you practise/practice it?}}",
            },
            {
              ru: "Не надевай ту ужасную пижаму.",
              en: "{{Don’t put on those terrible pyjamas/pajamas.}}",
            },
            {
              ru: "Покажите, пожалуйста, Ваши права.",
              en: "{{Can I see your driving licence/license, please?}}",
            },
            {
              ru: "Ваша оборона бессмысленна.",
              en: "{{Your defence/defense is purposeless.}}",
            },
            {
              ru: "У меня не хватит средств, чтобы купить ей те дорогие ювелирные изделия.",
              en: "{{I can’t afford to buy her that expensive jewellery/jewelry.}}",
            },
            {
              ru: "Он много путешествовал, когда был мальчиком.",
              en: "{{He travelled/traveled a lot when he was a boy.}}",
            },
            {
              ru: "Как часто ты ходишь в театр?",
              en: "{{How often do you go to the theatre/theater?}}",
            },
            {
              ru: "Какого цвета у нее глаза?",
              en: "{{What colour/color are her eyes?}}",
            },
            {
              ru: "Нужно найти эту публикацию в каталоге.",
              en: "{{This publication must be found in the catalogue/catalog.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Наша традиционная фонетическая часть посвящена отличиям в произношении между типичным
            южноанглийским и американским словарным произношением. В обоих вариантах есть
            региональные различия:
          </em>
        </p>
        <p>
          <EnLine
            text={
              "1. В этих словах на юге Англии обычно звучит [ɑː], а в американском и многих североанглийских акцентах — краткая гласная."
            }
          />
        </p>
        <p>BE — AE</p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "can’t", en2: "[kɑːnt] — [kænt]" },
            { en: "grass", en2: "[ɡrɑːs] — [ɡræs]" },
            { en: "after", en2: "[ˈɑːftə] — [ˈæftə]" },
            { en: "castle", en2: "[ˈkɑːsəl] — [ˈkæsəl]" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <EnLine
            text={"2. В этих словах британскому [ɒ] обычно соответствует американское [ɑː]."}
          />
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "pot", en2: "[pɒt] — [pɑːt]" },
            { en: "not", en2: "[nɒt] — [nɑːt]" },
            { en: "cod", en2: "[kɒd] — [kɑːd]" },
            { en: "rotten", en2: "[ˈrɒtən] — [ˈrɑːtən]" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <EnLine
            text={"3. Британскому дифтонгу [əʊ] в этих примерах соответствует американский [oʊ]."}
          />
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "no", en2: "[nəʊ] — [noʊ]" },
            { en: "go", en2: "[ɡəʊ] — [ɡoʊ]" },
            { en: "home", en2: "[həʊm] — [hoʊm]" },
          ]}
        />
      </Group>
      <Group>
        <p>
          4. В типичном южноанглийском произношении r после гласной звучит, если за ним идёт другая
          гласная. В большинстве американских, а также в некоторых британских акцентах, например во
          многих шотландских, r произносится и перед согласной, и в конце слова.
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "work", en2: "[wɜːk] — [wɝːk]" },
            { en: "part", en2: "[pɑːt] — [pɑːrt]" },
            { en: "car", en2: "[kɑː] — [kɑːr]" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <EnLine
            text={
              "5. В американской речи t и d между ударной и безударной гласными часто звучат как короткий одноударный [ɾ]."
            }
          />
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "water", en2: "[ˈwɔːtə] — [ˈwɑːɾɚ]" },
            { en: "writer", en2: "[ˈraɪtə] — [ˈraɪɾɚ]" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <EnLine
            text={
              "6. У отдельных слов есть несколько вариантов произношения. В director оба варианта первой гласной встречаются и в BE, и в AE."
            }
          />
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "director", en2: "[daɪˈrektə] / [dɪˈrektə] — [daɪˈrektɚ] / [dɪˈrektɚ]" },
            { en: "fertile", en2: "[ˈfɜːtaɪl] — [ˈfɝːɾəl]" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <EnLine
            text={
              "7. В таких словах, как new и duke, в британском произношении сохраняется [j] перед [uː], а в американском оно обычно выпадает."
            }
          />
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "new", en2: "[njuː] — [nuː]" },
            { en: "duke", en2: "[djuːk] — [duːk]" },
            { en: "dew", en2: "[djuː] — [duː]" },
            { en: "reduce", en2: "[rɪˈdjuːs] — [rɪˈduːs]" },
          ]}
        />
      </Group>
    </>
  );
}
