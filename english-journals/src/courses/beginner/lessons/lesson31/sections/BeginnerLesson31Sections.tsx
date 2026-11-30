import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson31Part1() {
  return (
    <>
      <h2>УРОК 31. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Как всегда, начнем с новых слов. Читайте вслух и старайтесь запомнить их русское значение:
        </p>
        <VocabList
          items={[
            { en: "matter", ru: "дело, сущность, материя" },
            { en: "fact", ru: "факт" },
            { en: "object", ru: "предмет, объект, цель" },
            { en: "idea", ru: "идея, замысел" },
            { en: "peace", ru: "мир (мирное состояние)" },
            { en: "war", ru: "война" },
            { en: "mistake", ru: "ошибка" },
            { en: "complaint", ru: "жалоба, недовольство" },
            { en: "incident", ru: "случай, инцидент" },
            { en: "space", ru: "пространство, космос" },
            { en: "space travel", ru: "космический полет" },
            { en: "luggage", ru: "багаж" },
          ]}
        />
      </Group>
      <Group>
        <p>Перечислим их ещё раз:</p>
        <VocabList
          items={[
            { en: "peace", ru: "мир" },
            { en: "object", ru: "предмет, объект, цель" },
            { en: "luggage", ru: "багаж" },
            { en: "matter", ru: "материя, дело" },
            { en: "incident", ru: "случай, инцидент" },
            { en: "idea", ru: "идея, замысел" },
            { en: "fact", ru: "факт" },
            { en: "space travel", ru: "космический полет" },
            { en: "war", ru: "война" },
            { en: "mistake", ru: "ошибка" },
            { en: "space", ru: "пространство, космос" },
            { en: "complaint", ru: "жалоба, недовольство" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем эти слова в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We don’t know everything about the **matter** yet.",
              ru: "Мы ещё не всё знаем о деле.",
            },
            { en: "The **facts** are alarming.", ru: "(Эти) Факты тревожны." },
            {
              en: "They saw a strange **object** in the sky.",
              ru: "Они увидели (какой-то) странный объект в небе.",
            },
            { en: "These **ideas** are not new.", ru: "Эти идеи не новы." },
            {
              en: "How long do we have to wait for **peace**?",
              ru: "Как долго мы должны ждать мира?",
            },
            { en: "What do you know about the **war**?", ru: "Что Вы знаете о войне?" },
            {
              en: "She has made a serious **mistake**.",
              ru: "Она допустила серьезную ошибку.",
            },
            {
              en: "You can return it if there are **complaints**.",
              ru: "Вы можете вернуть это, если есть жалобы.",
            },
            {
              en: "The **incident** was in all the papers.",
              ru: "Инцидент был (описан) во всех газетах.",
            },
            {
              en: "Is there enough **space** for our furniture?",
              ru: "Есть достаточно места для нашей мебели?",
            },
            {
              en: "**Space travel** started in 1957.",
              ru: "Космические полеты начались в 1957 году.",
            },
            { en: "Is that **luggage** yours?", ru: "Тот багаж твой?" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я много прочитал о той войне.",
              en: "I have read much about that {{war}}.",
            },
            {
              ru: "Переговоры принесут мир?",
              en: "Will the negotiations bring {{peace}}?",
            },
            {
              ru: "Те идеи трудны для понимания.",
              en: "Those {{ideas}} are difficult to understand.",
            },
            {
              ru: "Наша цель - как можно быстрее получить повышение (надбавку).",
              en: "Our {{object}} is to get a pay rise as soon as possible.",
            },
            {
              ru: "Постарайся раздобыть (получить) все факты.",
              en: "Try to get all the {{facts}}.",
            },
            {
              ru: "Он не может потратить много времени на это дело.",
              en: "He cannot spend much time on this {{matter}}",
            },
            {
              ru: "Мне нравится путешествовать без какого-либо багажа.",
              en: "I like travelling without any {{luggage}}.",
            },
            { ru: "Космический полет опасен?", en: "Is {{space}} travel dangerous?" },
            { ru: "Космос невероятно огромен.", en: "{{Space}} is incredibly vast." },
            {
              ru: "Эти инциденты происходят регулярно?",
              en: "Do these {{incidents}} happen regularly?",
            },
            {
              ru: "Эти жалобы стоит выслушать.",
              en: "These {{complaints}} are worth listening to.",
            },
            {
              ru: "Ты дважды совершил ту же ошибку.",
              en: "You have made the same {{mistake}} twice.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вам уже не составит труда перевод новых слов с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "случай, инцидент", en: "{{incident}}" },
            { ru: "ошибка", en: "{{mistake}}" },
            { ru: "мир", en: "{{peace}}" },
            { ru: "война", en: "{{war}}" },
            { ru: "дело, материя", en: "{{matter}}" },
            { ru: "космический полет", en: "{{space travel}}" },
            { ru: "космос, пространство", en: "{{space}}" },
            { ru: "жалоба, недовольство", en: "{{complaint}}" },
            { ru: "цель, объект, предмет", en: "{{object}}" },
            { ru: "идея, замысел", en: "{{idea}}" },
            { ru: "факт", en: "{{fact}}" },
            { ru: "багаж", en: "{{luggage}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вернемся к грамматической конструкции с причастием настоящего времени.</p>
        <p>
          <em>
            В известных нам примерах подлежащее главного предложения было связано и с причастием в
            придаточном:
          </em>
        </p>
        <p>
          <strong>Having no time</strong>, I told him to ask somebody else. (=I had no time, I told
          him...)
          <br />
          Не имея времени, я сказал ему, чтобы он попросил кого-либо другого.
        </p>
        <p>
          <em>Теперь сравните этот пример со следующим:</em>
        </p>
        <p>
          My brother <strong>having no time</strong>, I had to ask somebody else.
          <br />
          Поскольку мой брат не имел времени, я должна была попросить кого-либо другого.
        </p>
        <p>
          <em>
            Оказывается, что есть случаи, когда причастие связано с другим подлежащим, а не с тем,
            которое стоит в главном предложении.
          </em>
        </p>
        <p>
          <em>
            В вышеприведенном примере конструкция с причастием настоящего времени заменяет
            придаточное предложение <strong>обстоятельства причины.</strong>
          </em>
        </p>
      </Group>
      <Group>
        <p>Для запоминания таких случаев переведите следующие предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Поскольку здание было очень высоким, мы могли видеть его издалека.",
              en: "{{The building being very high, we could see it in the distance.}}",
            },
            {
              ru: "Поскольку солнце было очень жарким, на нас не было свитеров.",
              en: "{{The sun being very hot, we were not wearing jerseys.}}",
            },
            {
              ru: "Поскольку магазины закрываются в шесть, он не спешит.",
              en: "{{The shops closing at six, he is not in a hurry.}}",
            },
            {
              ru: "Поскольку ее туфли были слишком малы, она не могла идти быстро.",
              en: "{{Her shoes being too small, she could not walk fast.}}",
            },
            {
              ru: "Поскольку этот костюм очень дорогой, я не ношу его каждый день.",
              en: "{{This suit being very expensive, I don’t wear it every day.}}",
            },
            {
              ru: "Поскольку наш самолет летел низко, мы могли видеть всё хорошо.",
              en: "{{Our plane flying low, we could see everything well.}}",
            },
            {
              ru: "Поскольку у нее сильно болела рука, она не могла ею пользоваться.",
              en: "{{Her arm hurting very badly, she couldn’t use it.}}",
            },
            {
              ru: "Поскольку другие возвращались рано, он не смог окончить свое письмо.",
              en: "{{The others returning early, he couldn’t finish his letter.}}",
            },
            {
              ru: "Поскольку переговоры всё ещё продолжаются, мы ещё не получили надбавку.",
              en: "{{The negotiations still continuing, we haven’t got a pay rise yet.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к новой группе слов. Обратите внимание на их произношение и запомните русский
          перевод:
        </p>
        <VocabList
          items={[
            { en: "objective", ru: "объективный" },
            { en: "decisive", ru: "решающий" },
            { en: "urgent", ru: "безотлагательный, настоятельный" },
            { en: "concrete", ru: "конкретный" },
            { en: "abstract", ru: "абстрактный" },
            { en: "peaceful", ru: "спокойный, мирный" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем их в предложениях. Будьте внимательны к переводу:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Can you be **objective** about this?",
              ru: "Ты можешь быть объективен по этому поводу?",
            },
            {
              en: "Tomorrow will be the **decisive** day.",
              ru: "Завтра будет решающий день.",
            },
            { en: "This is an **urgent** matter.", ru: "Это - безотлагательное дело." },
            {
              en: "Is there **concrete** information?",
              ru: "Есть конкретная информация?",
            },
            {
              en: "I don’t like **abstract** subjects.",
              ru: "Мне не нравятся абстрактные темы.",
            },
            {
              en: "The surroundings are very **peaceful**.",
              ru: "Окрестности очень спокойны.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь заполните пропуски в английских предложениях новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Абстрактные идеи трудно понять.",
              en: "{{Abstract}} ideas are difficult to understand.",
            },
            {
              ru: "Нам безотлагательно требуется больше удобрений.",
              en: "We {{urgently}} need more fertilizer.",
            },
            {
              ru: "Это должно быть показано объективным образом.",
              en: "It has to be shown in an {{objective}} way.",
            },
            {
              ru: "Они живут в спокойном регионе.",
              en: "They live in a {{peaceful}} region.",
            },
            {
              ru: "Стол - конкретный предмет.",
              en: "A table is a {{concrete}} object.",
            },
            {
              ru: "Трудно быть объективным в этом деле.",
              en: "It is difficult to be {{objective}} in this matter.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И ещё одна попытка перевода на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "конкретный", en: "{{concrete}}" },
            { ru: "решающий", en: "{{decisive}}" },
            { ru: "срочный, безотлагательный", en: "{{urgent}}" },
            { ru: "абстрактный", en: "{{abstract}}" },
            { ru: "спокойный, мирный", en: "{{peaceful}}" },
            { ru: "объективный", en: "{{objective}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Конструкция с причастием несовершенного вида (наст. вр.) может также заменять
            придаточное предложение <strong>обстоятельства времени.</strong>
          </em>
        </p>
        <p>
          <em>Обратите внимание на следующий пример:</em>
        </p>
        <p>
          <strong>When our friends had departed</strong>, we went to bed.
        </p>
        <p>
          <em>
            Придаточное предложение обстоятельства времени теперь заменим конструкцией с причастием:
          </em>
        </p>
        <p>
          <strong>Our friends having departed</strong> we went to bed.
          <br />
          <em>Когда наши друзья ушли</em>, мы отправились спать.
        </p>
      </Group>
      <Group>
        <p>Теперь закрепим употребление этой конструкции в предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Когда солнце восходило на востоке, мы съели лёгкий завтрак.",
              en: "{{The sun rising in the East, we had a light breakfast.}}",
            },
            {
              ru: "Когда моя домашняя работа была окончена, я включил радио.",
              en: "{{My homework being finished, I switched on the radio.}}",
            },
            {
              ru: "Когда последний клиент ушёл, магазин был закрыт.",
              en: "{{The last customer having left, the shop was closed.}}",
            },
            {
              ru: "Когда звонил будильник, он был голоден.",
              en: "{{The alarm clock ringing, he was hungry.}}",
            },
            {
              ru: "Когда моя сестра сообщила нам новость, мы выбежали из дому.",
              en: "{{My sister telling us the news, we ran out of the house.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Получилось? Тогда перейдем к группе новых глаголов (все они правильные):</p>
        <VocabList
          items={[
            { en: "to matter — mattered — mattered", ru: "иметь значение, значить" },
            { en: "to notice — noticed — noticed", ru: "замечать" },
            { en: "to complain — complained — complained", ru: "жаловаться" },
            { en: "to agree — agreed — agreed", ru: "соглашаться" },
            { en: "to disagree — disagreed — disagreed", ru: "не соглашаться" },
            { en: "to decide — decided — decided", ru: "решать(ся)" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь попробуем употребить эти слова в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это имело для меня большое значение.",
              en: "It {{mattered}} a lot to me.",
            },
            {
              ru: "Ты заметила, что он слишком много выпил?",
              en: "{{Have}} you {{noticed}} that he has drunk too much?",
            },
            { ru: "Они жаловались на жару.", en: "They {{complained}} of the heat." },
            {
              ru: "Я знаю, что они не соглашаются.",
              en: "I know they don’t {{agree}}.",
            },
            {
              ru: "Мы не соглашались в том вопросе.",
              en: "We {{disagreed}} on that matter.",
            },
            {
              ru: "Мы решили не ждать их.",
              en: "We {{decided}} not to wait for them.",
            },
            {
              ru: "Это никогда не имело для нее значения.",
              en: "It has never {{mattered}} to her.",
            },
            {
              ru: "Мы заметили, что похолодало.",
              en: "We {{noticed}} that it had become colder.",
            },
            {
              ru: "Он всегда жалуется на погоду.",
              en: "He is always {{complaining}} about the weather.",
            },
            { ru: "Она согласилась прийти?", en: "{{Has}} she {{agreed}} to come?" },
            {
              ru: "Мы не соглашаемся почти ни с чем.",
              en: "We {{disagree}} about almost everything.",
            },
            {
              ru: "Ты уже решил, куда идти?",
              en: "Have you {{decided}} where to go yet?",
            },
            {
              ru: "Ты согласен со мной, что это возмутительно?",
              en: "Do you {{agree}} with me that this is outrageous?",
            },
            {
              ru: "Они сказали нам, что это не имело значения.",
              en: "They told us it didn’t {{matter}}.",
            },
          ]}
        />
      </Group>
    </>
  );
}
