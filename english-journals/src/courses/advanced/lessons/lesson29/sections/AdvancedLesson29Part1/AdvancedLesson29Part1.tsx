import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson29Part1() {
  return (
    <>
      <h2>УРОК 29. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Урок начнем с повторения слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами или словосочетаниями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Его почерк неразборчивый.",
                en: "His {{handwriting}} is illegible.",
              },
              {
                ru: "Ты мог бы дать определение языка?",
                en: "Could you give a {{definition}} of the language?",
              },
              {
                ru: "Никто не слышал его восклицание.",
                en: "Nobody heard his {{exclamation.}}",
              },
              {
                ru: "Они записали это в тетрадях.",
                en: "They wrote it down in their {{exercise-books.}}",
              },
              {
                ru: "(Этот) абзац (параграф) следует сократить.",
                en: "The {{paragraph}} needs to be shortened.",
              },
              {
                ru: "Он работает над новым текстом.",
                en: "He is working on a new {{text.}}",
              },
              {
                ru: "Из скольких слов состоит это предложение?",
                en: "How many words does the {{sentence}} consist of?",
              },
              { ru: "Этот слог безударный.", en: "This {{syllable}} isn't stressed." },
              {
                ru: "Ты забыл написать вопросительный знак в конце.",
                en: "You forgot to write a {{question mark}} at the end.",
              },
              {
                ru: "Когда ты закончишь это упражнение?",
                en: "When will you finish the {{exercise?}}",
              },
              {
                ru: "Я всегда использую карманный словарь.",
                en: "I always use a {{pocket dictionary.}}",
              },
              {
                ru: "Сколько восклицательных знаков на этой странице?",
                en: "How many {{exclamation marks}} are there on this page?",
              },
              {
                ru: "Ты должен много упражняться, чтобы поддержать форму (физическую).",
                en: "You must exercise a lot to keep {{fit.}}",
              },
              {
                ru: "Он нарочно ее дразнил.",
                en: "He was {{deliberately}} teasing her.",
              },
              {
                ru: "Подчеркни те два предложения.",
                en: "{{Underline}} those two sentences.",
              },
              { ru: "Поупражняй свою память.", en: "{{Exercise}} your memory." },
              {
                ru: "Как дать определение тому явлению?",
                en: "How to {{define}} that phenomenon?",
              },
              {
                ru: "Подчеркнутые предложения должны быть напечатаны.",
                en: "The {{underlined}} sentences must be printed out.",
              },
              {
                ru: "Твое указание было ошибочным.",
                en: "Your clue was {{misleading.}}",
              },
              {
                ru: "Предложение в скобках также важно.",
                en: "The clause {{in brackets}} is also important.",
              },
              {
                ru: "Кто собирается редактировать этот сборник стихотворений?",
                en: "Who's going to {{edit}} this collection of poetry?",
              },
              { ru: "Что заставило его вскрикнуть?", en: "What made him {{exclaim?}}" },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим использование пар предлогов: during - for, above-over и below - under.
            Переведите предложения на английский язык:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Это произошло во время моих путешествий в Африке.",
                en: "{{It happened during my travels in Africa.}}",
              },
              {
                ru: "Пять лет он был старшим ассистентом перед тем, как его повысили.",
                en: "{{He had been a senior assistant for five years before he was promoted.}}",
              },
              {
                ru: "Над своей головой я увидел большую черную птицу.",
                en: "{{Over my head I saw a big black bird.}}",
              },
              {
                ru: "Ожидается, что солнце взойдет над горизонтом через двадцать минут.",
                en: "{{The sun is expected to rise above the horizon in twenty minutes.}}",
              },
              {
                ru: "Эта деревня расположена ниже уровня моря.",
                en: "{{This village is below sea-level.}}",
              },
              {
                ru: "Я не имею понятия, упадет ли температура ниже нуля.",
                en: "{{I have no idea whether the temperature will drop below zero.}}",
              },
              {
                ru: "Что ты нашел под столом?",
                en: "{{What did you find under the table?}}",
              },
              {
                ru: "Во время кризиса многие люди умерли от голода.",
                en: "{{During the crisis many people died of hunger.}}",
              },
              {
                ru: "Небо над нашими головами было голубым.",
                en: "{{The sky over our heads was blue.}}",
              },
              {
                ru: "Это озеро расположено на высоте 500 метров над уровнем моря.",
                en: "{{This lake is 500 metres above sea-level.}}",
              },
              {
                ru: "Дети младше 15 лет не должны смотреть тот фильм.",
                en: "{{Children below 15 shouldn't watch that film.}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В нашем первом диалоге речь идет о рождении ребенка. Вот новые слова, которые в нем
          используются. Прочтите их несколько раз:
        </p>
        <VocabList
          items={[
            { en: "caesarean section", ru: "кесарево сечение" },
            { en: "crib", ru: "детская кроватка" },
            { en: "pram", ru: "детская коляска" },
            { en: "bathtub", ru: "детская ванночка" },
            { en: "nappy", ru: "подгузник" },
            { en: "bib", ru: "детский нагрудник" },
            { en: "to breast feed", ru: "кормить грудью" },
            { en: "nutritious", ru: "питательный" },
            { en: "immunity", ru: "иммунитет" },
            { en: "would-be", ru: "предполагаемый, потенциальный, будущий" },
            { en: "midwife", ru: "акушерка" },
            { en: "to sterilize", ru: "стерилизовать, истощать" },
            { en: "teat", ru: "соска (для бутылки)" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Their baby was born by **caesarean section**.",
              ru: "Для рождения ребенка потребовалась операция *кесарево сечение*. (досл.: Их ребенок родился в результате кесарева сечения.)",
            },
            {
              en: "This **crib** will soon be too small for our baby.",
              ru: "Эта *кроватка* скоро будет маленькой для нашего ребенка.",
            },
            {
              en: "Which **pram** do you like most?",
              ru: "Какая *коляска* нравится тебе больше всего?",
            },
            {
              en: "In this shop there is a big variety of baby **bathtubs**.",
              ru: "В этом магазине большой выбор *ванночек* для детей.",
            },
            {
              en: "How many **nappies** must you buy?",
              ru: "Сколько *подгузников* ты должен купить?",
            },
            {
              en: "My wife will be **breast feeding**.",
              ru: "Моя жена будет *кормить грудью*.",
            },
            {
              en: "Milk is very **nutritious**.",
              ru: "Молоко очень *питательное*.",
            },
            {
              en: "Our baby daughter hates wearing **a bib**.",
              ru: "Наша дочь ненавидит надевать *нагрудник*.",
            },
            {
              en: "His **immunity** is impaired after the disease.",
              ru: "Его *иммунитет* ослаблен после болезни.",
            },
            {
              en: "We should support **would-be** artists.",
              ru: "Мы должны поддерживать *будущих* артистов.",
            },
            {
              en: "The **midwife** gave us a few precious hints.",
              ru: "*Акушерка* дала нам несколько ценных советов.",
            },
            {
              en: "The needle must be **sterilized** before it is reused.",
              ru: "Эта игла должна быть *продезинфицирована* перед повторным использованием.",
            },
            {
              en: "The **teat** is too big for this bottle.",
              ru: "(Эта) *соска* слишком большая для этой бутылки.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь самостоятельно дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эти вещества должны укрепить иммунитет вашего организма.",
              en: "These substances should strengthen the {{immunity}} of your organism.",
            },
            {
              ru: "Кесарево сечение опасно для женщины и ее ребенка?",
              en: "Is {{caesarean section}} dangerous for the woman and her baby?",
            },
            {
              ru: "Эту бутылку нужно стерилизовать перед использованием.",
              en: "This bottle needs to be {{sterilized}} before use.",
            },
            { ru: "Все нагрудники грязные.", en: "All the {{bibs}} are dirty." },
            {
              ru: "Детей следует кормить грудью.",
              en: "Babies should be {{breast fed.}}",
            },
            {
              ru: "Это руководство для будущих учителей.",
              en: "This is a guide for {{would-be}} teachers.",
            },
            {
              ru: "Сколько времени тебе потребуется для того, чтобы погладить эти подгузники?",
              en: "How much time do you need to iron the {{nappies?}}",
            },
            {
              ru: "Кроватка не должна стоять возле окна.",
              en: "The {{crib}} shouldn't be near the window.",
            },
            {
              ru: "Не оставляй коляску перед магазином.",
              en: "Don't leave the {{pram}} in front of the shop.",
            },
            {
              ru: "У меня нет достаточного количества сосок.",
              en: "I don't have enough {{teats.}}",
            },
            {
              ru: "Ты должен есть более питательную пищу.",
              en: "You should eat more {{nutritious}} meals.",
            },
            {
              ru: "Ни одна из этих ванночек не подойдет.",
              en: "Neither of these {{bathtubs}} will be suitable.",
            },
            {
              ru: "Акушерка вымоет ребенка.",
              en: "The {{midwife}} will wash the baby.",
            },
          ]}
        />
        <p>
          <em>
            Слово <strong>caesarean</strong> также употребляется в упрощенной форме{" "}
            <strong>caesarian</strong>, при этом его произношение не изменяется.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Познакомьтесь с нашим первым диалогом, в котором Роберт и Том разговаривают о
          новорожденном ребенке Тома. Прочтите его внимательно:
        </p>
        <div>
          <h3>Robert and Tom are talking about Tom’s new-born baby.</h3>
          <p>
            <strong>R:</strong> Is it true that your wife gave birth to a baby boy a fortnight ago?
          </p>
          <p>
            <strong>T:</strong> Yes, she did. I'm now the happy father of a cute boy.
          </p>
          <p>
            <strong>R:</strong> Congratulations! Did everything go all right? How are they both
            feeling?
          </p>
          <p>
            <strong>T:</strong> They're fine but Kate had to have a caesarean section. Luckily,
            there were no other complications.
          </p>
          <p>
            <strong>R:</strong> That's good. I guess your life has changed a lot since then.
            Everything is new and exciting with the first baby.
          </p>
          <p>
            <strong>T:</strong> It sure is. A month ago I was very busy buying things like the crib,
            the pram and the bathtub. Now I help Kate wash and iron nappies and bibs. She is still
            weak and quite busy breast feeding. I must tell you our baby has a hearty appetite.
          </p>
          <p>
            <strong>R:</strong> Kate's breast feeding? That's great! Breast milk is the most
            nutritious food for an infant and it provides immunity to many diseases.
          </p>
          <p>
            <strong>T:</strong> We've read a lot about that in medical guides for would-be parents.
            When Kate was still in hospital after the birth she was given a lot of advice by a
            midwife. Now she knows what to do. For example, between his main meals she gives him
            weak tea to drink.
          </p>
          <p>
            <strong>R:</strong> You must remember to sterilize all the bottles and teats.
          </p>
          <p>
            <strong>T:</strong> Thanks, we will, but I've got to run. You and Betty must come and
            see our baby. I'll call you some time next week.
          </p>
          <p>
            <strong>R:</strong> Yes, that would be great. We'd love to see you soon. Say hello to
            Kate from us. Bye.
          </p>
          <p>
            <strong>T:</strong> Bye.
          </p>
        </div>
      </Group>
      <Group>
        <p>Переведите предложения, в которых встретились новые слова, на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They're fine but Kate had to have a caesarean section.",
              ru: "{{Они чувствуют себя хорошо, но Кэйт должна была перенести кесарево сечение.}}",
            },
            {
              en: "A month ago I was very busy buying things like the crib, the pram and the bathtub.",
              ru: "{{Месяц тому назад я был очень занят покупкой таких вещей, как кроватка, коляска и ванночка.}}",
            },
            {
              en: "Now I help Kate wash and iron nappies and bibs.",
              ru: "{{Теперь я помогаю Кэйт стирать и гладить пеленки и нагрудники.}}",
            },
            {
              en: "She is still weak and quite busy breast feeding.",
              ru: "{{Она еще слабая и полностью занята кормлением грудью.}}",
            },
            {
              en: "Breast milk is the most nutritious food for an infant and it provides immunity to many diseases.",
              ru: "{{Грудное молоко матери - самая питательная пища для новорожденного и оно обеспечивает иммунитет против многих болезней.}}",
            },
            {
              en: "We've read a lot about that in medical guides for would-be parents.",
              ru: "{{Мы прочитали много на эту тему в медицинских справочниках для будущих родителей.}}",
            },
            {
              en: "When Kate was still in hospital after the birth she was given a lot of advice by a midwife.",
              ru: "{{Когда Кэйт еще была в больнице после родов, акушерка дала ей много советов.}}",
            },
            {
              en: "You must remember to sterilize all the bottles and teats.",
              ru: "{{Вы не должны забывать стерилизовать все бутылочки и соски.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Этот диалог был не слишком трудным, попробуйте ответить на вопросы, относящиеся к нему:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "Is it true that Tom's wife gave birth to a baby boy a fortnight ago?",
              en2: "{{Yes, it is.}}",
            },
            {
              en: "Why was Tom busy a month ago?",
              en2: "{{Because he had to buy the crib, the pram and the bathtub.}}",
            },
            {
              en: "How does Tom help Kate?",
              en2: "{{He helps her wash and iron nappies and bibs.}}",
            },
            { en: "Why is Kate busy?", en2: "{{She is busy breast feeding.}}" },
            {
              en: "What are the properties of breast milk?",
              en2: "{{Breast milk is the most nutritious food for an infant and it provides immunity to many diseases.}}",
            },
            {
              en: "Where have Tom and Kate read a lot about that?",
              en2: "{{They've read a lot about that in medical guides for would-be parents.}}",
            },
            {
              en: "Who was Kate given advice by in hospital?",
              en2: "{{She was given advice by a midwife.}}",
            },
            {
              en: "What does she give her son between his main meals?",
              en2: "{{She gives him weak tea to drink.}}",
            },
            {
              en: "What must Tom and Kate remember?",
              en2: "{{They must remember to sterilize all the bottles and teats.}}",
            },
            {
              en: "Will Robert and Betty come to see the baby?",
              en2: "{{Yes, they will.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведите фразы на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "родить ребенка", en: "{{to give birth to a baby}}" },
            { ru: "кормить грудью", en: "{{to breast feed}}" },
            { ru: "питательная пища", en: "{{nutritious food}}" },
            {
              ru: "обеспечивать иммунитет против многих болезней",
              en: "{{to provide immunity to many diseases}}",
            },
            { ru: "будущие родители", en: "{{would-be parents}}" },
            {
              ru: "стерилизовать бутылки и соски",
              en: "{{to sterilize bottles and teats}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В обоих уроках мы будем обсуждать различия между британским и американским вариантами
            английского языка. Они относятся к грамматике, словам, правописанию и особенностям
            произношения.
          </em>
        </p>
        <p>
          Вот основные грамматические различия между American English (AE) и British English (BE):
        </p>
        <p>1. Perfect:</p>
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
              <td>
                He <strong>has</strong> just <strong>broken</strong> his hand.
              </td>
              <td>
                He just <strong>broke</strong> his hand.
              </td>
              <td>Он только что сломал себе руку.</td>
            </tr>
            <tr>
              <td>
                He <strong>has</strong> just <strong>called</strong> me.
              </td>
              <td>
                He just <strong>called</strong> me.
              </td>
              <td>Он как раз мне звонил.</td>
            </tr>
          </tbody>
        </table>
        <p>
          2. В AE не используется в вопросах и ответах конструкция to have got, она заменяется
          использованием глагола to have и вспомогательных слов do (does):
        </p>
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
              <td>
                I <strong>haven't got</strong> a car.
              </td>
              <td>
                I <strong>don't have</strong> a car.
              </td>
              <td>У меня нет автомобиля.</td>
            </tr>
            <tr>
              <td>
                <strong>Have</strong> you <strong>got</strong> a dog?
              </td>
              <td>
                <strong>Do</strong> you <strong>have</strong> a dog?
              </td>
              <td>Есть ли у тебя собака?</td>
            </tr>
          </tbody>
        </table>

        <p>
          Конструкция со словом do/does замещает в BE to have got, если мы имеем дело с
          повторяющимся действием:
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "Do you often have a headache?", ru: "У тебя часто болит голова?" }]}
        />

        <p>
          В AE конструкция to have got может быть использована в разговорном языке и при этом обычно
          опускают to have:
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "Got a cigarette?", ru: "У тебя есть сигарета?" }]}
        />

        <p>
          3. В AE наречие, заканчивающееся на -ly, часто теряет этот суффикс. Это особенно
          характерно для слова really, которое изменяется на real:
        </p>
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
              <td>
                He looked <strong>really</strong> good.
              </td>
              <td>
                He looked <strong>real</strong> good.
              </td>
              <td>Он выглядел действительно хорошо.</td>
            </tr>
          </tbody>
        </table>
        <p>4. В AE опускают should с формой subjunctive:</p>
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
              <td>
                He insisted that we <strong>should go</strong>.
              </td>
              <td>
                He insisted that we <strong>go</strong>.
              </td>
              <td>Он настаивал, чтобы мы пошли.</td>
            </tr>
            <tr>
              <td>
                We insist the letter <strong>should be published</strong>.
              </td>
              <td>
                We insist the letter <strong>be published</strong>.
              </td>
              <td>Мы настаиваем, чтобы письмо было опубликовано.</td>
            </tr>
          </tbody>
        </table>
        <p>5. Формы некоторых глаголов отличаются в BE и AE:</p>
        <p>а) форма страдательного причастия get - это gotten в AE:</p>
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
              <td>
                I've never <strong>got</strong> the letter.
              </td>
              <td>
                I've never <strong>gotten</strong> the letter.
              </td>
              <td>Я никогда не получал это письмо.</td>
            </tr>
          </tbody>
        </table>
        <p>б) глаголы to quit и to dive являются неправильными в AE:</p>
        <p>BE: quit - quitted - quitted; AE: quit - quit - quit.</p>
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
              <td>He has quitted smoking.</td>
              <td>He has quit smoking.</td>
              <td>Он бросил курить.</td>
            </tr>
          </tbody>
        </table>
        <p>BE: dive - dived - dived; AE: dive - dove - dived.</p>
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
              <td>He dived very well.</td>
              <td>He dove very well.</td>
              <td>Он очень хорошо нырял.</td>
            </tr>
          </tbody>
        </table>
        <p>
          в) глаголы to burn, to dream, to learn, to smell, to spell, to spill, to spoil являются
          правильными в AE и BE, хотя в BE они имеют также и неправильные формы, которые
          используются чаще, чем правильные:
        </p>
        <table>
          <thead>
            <tr>
              <th>BE</th>
              <th />
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>burn</td>
              <td>burned / burnt</td>
              <td>burned / burnt</td>
            </tr>
            <tr>
              <td>dream</td>
              <td>dreamed / dreamt</td>
              <td>dreamed / dreamt</td>
            </tr>
            <tr>
              <td>lean</td>
              <td>leaned / leant</td>
              <td>leaned / leant</td>
            </tr>
            <tr>
              <td>learn</td>
              <td>learned / learned</td>
              <td>learnt / learnt</td>
            </tr>
            <tr>
              <td>smell</td>
              <td>smelt / smelled</td>
              <td>smelt / smelt</td>
            </tr>
            <tr>
              <td>spell</td>
              <td>spelled / spelled</td>
              <td>spelt / spelt</td>
            </tr>
            <tr>
              <td>spill</td>
              <td>spilled / spilled</td>
              <td>spilt / spilt</td>
            </tr>
            <tr>
              <td>spoil</td>
              <td>spoiled / spoiled</td>
              <td>spoilt / spoilt</td>
            </tr>
          </tbody>
        </table>
        <table>
          <thead>
            <tr>
              <th>AE</th>
              <th />
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>burn</td>
              <td>burned</td>
              <td>burned</td>
            </tr>
            <tr>
              <td>dream</td>
              <td>dreamed</td>
              <td>dreamed</td>
            </tr>
            <tr>
              <td>lean</td>
              <td>leaned</td>
              <td>leaned</td>
            </tr>
            <tr>
              <td>learn</td>
              <td>learned</td>
              <td>learned</td>
            </tr>
            <tr>
              <td>smell</td>
              <td>smelt</td>
              <td>smelled</td>
            </tr>
            <tr>
              <td>spell</td>
              <td>spelled</td>
              <td>spelled</td>
            </tr>
            <tr>
              <td>spill</td>
              <td>spilled</td>
              <td>spilled</td>
            </tr>
            <tr>
              <td>spoil</td>
              <td>spoiled</td>
              <td>spoiled</td>
            </tr>
          </tbody>
        </table>
        <p>6. В AE используется like вместо as или as if (в разговорном языке):</p>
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
              <td>
                Nobody can swim <strong>as</strong> I can.
              </td>
              <td>
                Nobody can swim <strong>like</strong> I can.
              </td>
              <td>Никто не умеет плавать так, как я.</td>
            </tr>
            <tr>
              <td>
                He opened his mouth <strong>as if</strong> he wanted to say something.
              </td>
              <td>
                He opened his mouth <strong>like</strong> he wanted to say something.
              </td>
              <td>Он открыл рот, как будто хотел что-то сказать.</td>
            </tr>
            <tr>
              <td>
                <strong>As</strong> I said we were against his proposal.
              </td>
              <td>
                <strong>Like</strong> I said we were against his proposal.
              </td>
              <td>Как я уже говорил, мы были против его предложения.</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, приводя сначала британскую версию, а затем
          американскую.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он только что обжег себе палец.",
              en: "{{He has just burnt his finger.}} {{He just burned his finger.}}",
            },
            {
              ru: "Мы настаиваем на том, чтобы открыть новый офис в Москве.",
              en: "{{We insist a new office should be opened in Moscow.}} {{We insist a new office be opened in Moscow.}}",
            },
            {
              ru: "Я мечтал о великих путешествиях.",
              en: "{{I dreamt about great travels.}} {{I dreamed about great travels.}}",
            },
            {
              ru: "Он говорит так, как будто он был президентом.",
              en: "{{He is talking as if he was the president.}} {{He is talking like he was the president.}}",
            },
            {
              ru: "Он как раз бросил свою работу.",
              en: "{{He has just quitted his job.}} {{He just quit his job.}}",
            },
            {
              ru: "Я никогда ничего не получал от тебя.",
              en: "{{I have never got anything from you.}} {{I have never gotten anything from you.}}",
            },
            {
              ru: "Он нырял очень глубоко.",
              en: "{{He dived very deep.}} {{He dove very deep.}}",
            },
            {
              ru: "Эта гитара звучит действительно хорошо.",
              en: "{{The guitar sounds really good.}} {{The guitar sounds real good.}}",
            },
            {
              ru: "У тебя есть прикурить? (разговорное)",
              en: "{{Have you got a light?}} {{Got a light?}}",
            },
            {
              ru: "Нам нечего прятать.",
              en: "{{We haven't got anything to hide.}} {{We don't have anything to hide. }}",
            },
            {
              ru: "Никто не верил в тебя так, как я.",
              en: "{{Nobody believed in you as I did.}} {{Nobody believed in you like I did.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
