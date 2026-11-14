import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson16Part1() {
  return (
    <>
      <h2>УРОК 16. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Все новые слова, которые мы сейчас выучим, касаются темы «Одежда».</p>
        <VocabList
          items={[
            { en: "clothes", ru: "одежда" },
            { en: "button", ru: "пуговица" },
            { en: "hat", ru: "шляпа" },
            { en: "collar", ru: "воротник" },
            { en: "sleeve", ru: "рукав" },
            { en: "pocket", ru: "карман" },
            { en: "skirt", ru: "юбка" },
            { en: "blouse", ru: "блузка" },
            { en: "handbag", ru: "дамская сумочка" },
            { en: "necklace", ru: "ожерелье" },
            { en: "ear-ring", ru: "серьга" },
            { en: "jersey", ru: "свитер" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим эти слова в иной последовательности. Читайте выразительно вслух.</p>
        <VocabList
          items={[
            { en: "hat", ru: "шляпа" },
            { en: "handbag", ru: "дамская сумочка" },
            { en: "ear-ring", ru: "серьга" },
            { en: "clothes", ru: "одежда" },
            { en: "collar", ru: "воротник" },
            { en: "pocket", ru: "карман" },
            { en: "skirt", ru: "юбка" },
            { en: "necklace", ru: "ожерелье" },
            { en: "jersey", ru: "свитер" },
            { en: "button", ru: "пуговица" },
            { en: "sleeve", ru: "рукав" },
            { en: "blouse", ru: "блуза" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдаем за употреблением новых слов. Следите за их переводом. Внимательно читайте
          английские предложения вслух:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Are there enough buttons?", ru: "Пуговиц достаточно?" },
            { en: "The sleeves are too short.", ru: "(Эти) Рукава слишком короткие." },
            { en: "When did you buy that skirt?", ru: "Когда ты купила эту юбку?" },
            { en: "My money is in my handbag.", ru: "Мои деньги в моей сумочке." },
            { en: "Those ear-rings are ugly.", ru: "Те серьги некрасивые." },
            { en: "What is in your pockets?", ru: "Что в твоих карманах?" },
            {
              en: "What kind of clothes do you like?",
              ru: "Какой тип одежды ты любишь?",
            },
            { en: "I have a red-and-white jersey.", ru: "У меня красно-белый свитер." },
            { en: "Is this necklace hers?", ru: "Это её ожерелье?" },
            { en: "The collars are wider.", ru: "(Эти) Воротники шире." },
            { en: "She has a new blouse.", ru: "У неё новая блузка." },
            { en: "Put on this hat.", ru: "Надень эту шляпу." },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения подходящими по смыслу словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они продают самые дешёвые шляпы.",
              en: "They sell the cheapest {{hats}}.",
            },
            {
              ru: "Она надевала свою новую юбку.",
              en: "She was putting on her new {{skirt}}.",
            },
            {
              ru: "Ты должен вернуть ту сумочку.",
              en: "You have to return that {{handbag}}.",
            },
            {
              ru: "Я хочу самый дорогой свитер.",
              en: "I want the most expensive {{jersey}}.",
            },
            {
              ru: "Ему не нравится этот воротник.",
              en: "He doesn’t like this {{collar}}.",
            },
            {
              ru: "Твоя одежда на том стуле.",
              en: "Your {{clothes}} are on that chair.",
            },
            { ru: "Я купила серьги.", en: "I bought {{the ear-rings}}." },
            {
              ru: "В (этом) костюме нет карманов!",
              en: "The suit has no {{pockets}}!",
            },
            {
              ru: "Вы хотите более простое ожерелье?",
              en: "Do you want a simpler {{necklace}}?",
            },
            { ru: "Она хочет черные пуговицы.", en: "She wants black {{buttons}}." },
            {
              ru: "Почему у (этой) блузки нет рукавов?",
              en: "Why has the blouse no {{sleeves}}?",
            },
            { ru: "Она взяла твою блузку.", en: "She has taken your {{blouse}}." },
          ]}
        />
      </Group>
      <Group>
        <p>
          После выполнения этого упражнения Вы уже, конечно, запомнили наши новые слова. Проверим!
          Переводите, пожалуйста, вслух:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "дамская сумочка", en: "{{handbag}}" },
            { ru: "одежда", en: "{{clothes}}" },
            { ru: "свитер", en: "{{jersey}}" },
            { ru: "пуговица", en: "{{button}}" },
            { ru: "шляпа", en: "{{hat}}" },
            { ru: "воротник", en: "{{collar}}" },
            { ru: "карман", en: "{{pocket}}" },
            { ru: "рукав", en: "{{sleeve}}" },
            { ru: "юбка", en: "{{skirt}}" },
            { ru: "блузка", en: "{{blouse}}" },
            { ru: "ожерелье", en: "{{necklace}}" },
            { ru: "серьги", en: "{{ear-rings}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Для образования настоящего завершенного времени (<strong>Present Perfect Tense</strong>),
          обозначающего законченное действие в настоящем, вспомогательным является глагол{" "}
          <strong>to have</strong> в соответствующей форме спряжения.
        </p>
        <p>
          <strong>have / has</strong> (для 3 лица ед. числа: <strong>he, she, it</strong>) + форма
          причастия прош. вр. смыслового глагола (III форма глагола)
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We have worked today.", ru: "Мы сегодня работали." },
            {
              en: "She has read the book this week.",
              ru: "Она прочитала книгу на этой неделе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Перейдем к следующей группе новых слов. Читайте вслух, следя за русским переводом:</p>
        <VocabList
          items={[
            { en: "out of fashion", ru: "немодный" },
            { en: "to change", ru: "переодеваться" },
            { en: "soaked", ru: "намокший" },
            { en: "worn", ru: "поношенный" },
            { en: "woollen", ru: "шерстяной" },
            { en: "waterproof", ru: "водонепроницаемый, непромокаемый, водоотталкивающий" },
            { en: "latest", ru: "последний, самый новый" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторите слова в другой последовательности. Будьте очень внимательны к их произношению:
        </p>
        <VocabList
          items={[
            { en: "soaked", ru: "намокший" },
            { en: "latest", ru: "последний, самый новый" },
            { en: "woollen", ru: "шерстяной" },
            { en: "worn", ru: "поношенный" },
            { en: "waterproof", ru: "водонепроницаемый" },
            { en: "to change", ru: "переодеваться" },
            { en: "out of fashion", ru: "немодный" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к примерам употребления новых слов. Вы не забыли о чтении вслух для отработки
          произношения?
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It is out of fashion already.", ru: "Это уже немодно." },
            { en: "Have you changed yet?", ru: "Ты уже переоделась?" },
            { en: "Your sleeves are soaked.", ru: "Твои рукава промокли." },
            {
              en: "Do you want this worn coat?",
              ru: "Ты хочешь этот поношенный плащ?",
            },
            { en: "I like woollen jerseys.", ru: "Я люблю шерстяные свитера." },
            { en: "These clothes are waterproof.", ru: "Эта одежда непромокаемая." },
            {
              en: "Do you like the latest fashion?",
              ru: "Тебе нравится последняя мода?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И снова упражнение с новыми словами. Вставьте подходящие по смыслу слова в английские
          предложения.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эта шерстяная юбка для зимы?",
              en: "Is this {{woollen}} skirt for winter days?",
            },
            { ru: "Шляпы немодные.", en: "Hats are {{out}} of fashion." },
            {
              ru: "Эта поношенная блуза некрасивая.",
              en: "This {{worn}} blouse is ugly.",
            },
            { ru: "(Этот) Плащ непромокаемый?", en: "Is the coat {{waterproof}}?" },
            { ru: "Он в спешке переоделся.", en: "He {{changed}} in a hurry." },
            {
              ru: "Самая модная одежда (досл.: последняя мода) дорогая.",
              en: "The {{latest}} fashion is expensive.",
            },
            {
              ru: "Они были промокшими, когда вошли.",
              en: "They were {{soaked}} when they entered.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь Вы без труда сможете перевести новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "поношенный", en: "{{worn}}" },
            { ru: "немодный", en: "{{out of fashion}}" },
            { ru: "промокший", en: "{{soaked}}" },
            { ru: "новейший", en: "{{latest}}" },
            { ru: "переодеваться", en: "{{to change}}" },
            { ru: "шерстяной", en: "{{woollen}}" },
            { ru: "непромокаемый, водоотталкивающий", en: "{{waterproof}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Приведем примеры, иллюстрирующие три важнейших случая употребления завершенного времени:
          </em>
        </p>
        <p>
          <em>
            1. Действие началось в прошлом и продолжается в момент речи. В этом случае употребляются
            предлоги <strong>for</strong> от или <strong>since</strong> - с.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I have known him for years.", ru: "Я знаю его много лет." },
            { en: "We have lived here since 1950.", ru: "Мы живем здесь с 1950 года." },
          ]}
        />
        <p>
          <em>
            2. Действие уже произошло, однако временной отрезок еще не завершился. При этом, как
            правило, имеет место обстоятельство времени типа: сегодня, на этой неделе, в этом году.
            Например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She has finished school this year.",
              ru: "В этом году она закончила школу.",
            },
            { en: "It has rained today.", ru: "Сегодня прошел дождь." },
          ]}
        />
        <p>
          <em>
            3. Действие произошло в прошлом, но его результаты сказываются в настоящем. В таких
            случаях предложение не содержит обозначения времени, в котором действие имело место,
            поскольку это несущественно. Важно то, что последствия его сказываются в момент речи.
            Например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Look, it has snowed!",
              ru: "Смотри, выпал снег! (подразумевается: В эту минуту снег лежит на земле.)",
            },
            {
              en: "I have read that book.",
              ru: "Я прочитала ту книгу. (подразумевается: Я теперь знаю, о чём она.)",
            },
            {
              en: "I have put the handbag on the table.",
              ru: "Я положила сумочку на стол. (подразумевается: Сумочка лежит на столе в данную минуту.)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполняя следующее упражнение, Вы потренируетесь в выборе соответствующей формы глагола в
          английском предложении. Не забывайте о произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мы живем в дешевом доме.", en: "We {{live}} in a cheap house." },
            { ru: "Я вчера помог ему.", en: "I {{helped}} him yesterday." },
            {
              ru: "Он надел свой новый костюм.",
              en: "He {{has put}} on his new suit.",
            },
            {
              ru: "Мы наслаждаемся своим перерывом.",
              en: "We {{are enjoying}} our break.",
            },
            { ru: "Она прождала три часа.", en: "She {{has waited}} for three hours." },
            { ru: "Я съела (это) яблоко.", en: "I {{have}} eaten the apple." },
            {
              ru: "Он вчера вечером много выпил.",
              en: "He {{drank}} a lot last night.",
            },
            { ru: "Ты слышал новости?", en: "{{Have}} you {{heard}} the news?" },
            { ru: "Она уже неделю не курит.", en: "She {{hasn’t}} smoked for a week." },
            {
              ru: "Мы не встречались с прошлого года.",
              en: "We {{haven’t}} met since last year.",
            },
            { ru: "Он дал ей эту книгу.", en: "He {{has given}} her this book." },
            { ru: "Они встают затемно.", en: "They {{get up}} when it is still dark." },
            {
              ru: "Ты его видел на матче?",
              en: "{{Did}} you {{see}} him at the match?",
            },
            {
              ru: "Она показала мне этот журнал.",
              en: "She {{has shown}} me this magazine.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь выучим пять новых глаголов. Прочитайте слова вслух и познакомьтесь с их значением.
        </p>
        <p>
          <em>а) неправильные:</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to wear — иметь на себе, быть одетым, носить</td>
              <td>wore</td>
              <td>worn</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) правильные:</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to fit — подходить, соответствовать</td>
              <td>fitted</td>
              <td>fitted</td>
            </tr>
            <tr>
              <td>to zip (up) — застегивать (на молнию)</td>
              <td>zipped (up)</td>
              <td>zipped (up)</td>
            </tr>
            <tr>
              <td>to try (on) — примерять</td>
              <td>tried (on)</td>
              <td>tried (on)</td>
            </tr>
            <tr>
              <td>to knit — вязать</td>
              <td>knitted</td>
              <td>knitted</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Употребим эти слова в предложениях. Читайте выразительно вслух, стараясь запомнить русские
          значения слов:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She wore a green jersey.", ru: "Она носила зеленый свитер." },
            {
              en: "These shoes have never fitted me.",
              ru: "Эти туфли мне никогда не подходили.",
            },
            { en: "He zipped up his coat.", ru: "Он застегнул свое пальто на молнию." },
            { en: "Have you tried it on yet?", ru: "Ты это уже примерил?" },
            { en: "She knitted a collar.", ru: "Она связала воротник." },
            {
              en: "Have you ever worn this shirt?",
              ru: "Ты когда-нибудь носил эту рубашку?",
            },
            {
              en: "The black blouse almost fitted.",
              ru: "(Эта) Черная блузка почти подошла (мне).",
            },
            {
              en: "Why haven’t you zipped it up?",
              ru: "Почему ты не застегнул (куртку) на молнию?",
            },
            {
              en: "He tried on the brown shoes.",
              ru: "Он примерил (эти) коричневые туфли.",
            },
            { en: "Have you knitted this?", ru: "Это ты связала?" },
          ]}
        />
      </Group>
      <Group>
        <p>На месте пропусков поставьте соответствующие формы глаголов:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Он ещё не примерил их.", en: "He {{hasn’t tried}} them on yet." },
            {
              ru: "Я не куплю этот костюм, если он мне не подойдет.",
              en: "I shall not buy the suit if it doesn’t {{fit}}.",
            },
            {
              ru: "Она застегивает свое пальто на молнию.",
              en: "She is {{zipping up}} her coat.",
            },
            { ru: "Я связала это для тебя.", en: "I {{have knitted}} this for you." },
            {
              ru: "Он был одет в свитер в тот ветреный день.",
              en: "He {{wore}} a jersey on that windy day.",
            },
            { ru: "Она примерила голубую юбку.", en: "She {{tried}} on a blue skirt." },
            {
              ru: "Дорогой костюм больше подходил тебе.",
              en: "The expensive suit {{fitted}} you better.",
            },
            {
              ru: "Застегивай свое пальто на молнию, когда выходишь на улицу.",
              en: "{{Zip up}} your coat when you go outside.",
            },
            { ru: "Что они вяжут?", en: "What are they {{knitting}}?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вопросительное местоимение <strong>who</strong>, кроме притяжательной формы{" "}
            <strong>whose</strong>, выступающей в роли определения, имеет также форму дополнения{" "}
            <strong>whom</strong>. Она используется, главным образом, в письменной речи. В
            разговорном языке ее чаще заменяет форма <strong>who</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Whom (разг.: who) did you meet there?",
              ru: "Кого ты там встретила?",
            },
            { en: "To whom have you given it?", ru: "Кому ты это отдал?" },
          ]}
        />
        <p>
          <em>
            Если перед этим местоимением в вопросительном предложении стоит предлог (смотри второй
            из приведенных выше примеров), то этот предлог обычно переносится в конец предложения:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Whom (разг.: who) have you given it to?", ru: "Кому ты это отдал?" },
            {
              en: "Whom (разг.: who) are you talking to?",
              ru: "С кем ты разговариваешь?",
            },
            { en: "Whom (разг.: who) will you go to?", ru: "К кому ты пойдешь?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Теперь рассмотрим формы образования степеней сравнения у двух часто употребляемых
            прилагательных. Просим их запомнить, так как они образуются не по правилам.
          </em>
        </p>
        <p>
          bad — worse — the worst
          <br />
          плохой — хуже — самый плохой, наихудший
          <br />
          little — less — the least
          <br />
          маленький — меньше — самый маленький
        </p>
        <p>
          <em>
            Из этой группы прилагательных Вам уже знакомы: <strong>much, many, good</strong>.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Между <strong>few</strong> и <strong>little</strong>, которые употребляются со значением
            «мало», существует такая же связь, как между <strong>many</strong> и{" "}
            <strong>much</strong>. <strong>Few</strong>, подобно <strong>many</strong>,
            употребляется перед исчисляемыми существительными, а <strong>little</strong>, подобно{" "}
            <strong>much</strong>, - перед неисчисляемыми.
          </em>
        </p>
        <p>Например:</p>
        <VocabList
          items={[
            { en: "few animals", ru: "мало животных" },
            { en: "few books", ru: "мало книг" },
            { en: "little water", ru: "мало воды" },
            { en: "little food", ru: "мало пищи" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Формы степеней сравнения прилагательного <strong>few</strong> образуются в соответствии
            с правилами об односложных прилагательных:
          </em>
        </p>
        <p>
          few — fewer — the fewest
          <br />
          мало — меньше — меньше всего
        </p>
      </Group>
      <Group>
        <p>
          В конце этой части урока находится упражнение, при выполнении которого Вы систематизируете
          весь изученный грамматический материал. Оно содержит все новые правила урока 16.
          Переведите с русского на английский, не забывая работать над произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Кому ты рассказал эти новости?",
              en: "{{Whom have you told the news?}}",
            },
            {
              ru: "Они пьют меньше всего кофе.",
              en: "{{They drink the least coffee.}}",
            },
            {
              ru: "Туч меньше, чем вчера.",
              en: "{{There are fewer clouds than yesterday.}}",
            },
            { ru: "Твой воротник промок.", en: "{{Your collar is soaked.}}" },
            {
              ru: "Это самая плохая шляпа, какую я когда-либо видел.",
              en: "{{This is the worst hat I have ever seen.}}",
            },
            {
              ru: "В его чашке меньше чая, чем в моей.",
              en: "{{There is less tea in his cup than in mine.}}",
            },
            { ru: "Мы убрали кухню.", en: "{{We have cleaned the kitchen.}}" },
            {
              ru: "Я сделал свою домашнюю работу.",
              en: "{{I have done my homework.}}",
            },
            {
              ru: "Мы гуляем с семи часов.",
              en: "{{We have walked since seven o’clock.}}",
            },
            {
              ru: "Она написала четыре письма.",
              en: "{{She has written four letters.}}",
            },
            {
              ru: "Она работает в этом офисе пять лет.",
              en: "{{She has worked at the office for five years.}}",
            },
            {
              ru: "Этот поношенный плащ непромокаем?",
              en: "{{Is this worn coat waterproof?}}",
            },
            {
              ru: "Ты носишь тот свитер много лет.",
              en: "{{You have worn that jersey for years.}}",
            },
            {
              ru: "Что на ней было надето на том собрании?",
              en: "{{What did she wear at that meeting?}}",
            },
            {
              ru: "В том магазине меньше юбок, чем в прошлом году.",
              en: "{{That shop has fewer skirts than last year.}}",
            },
            {
              ru: "Мы продали все наши блузки?",
              en: "{{Have we sold all our blouses?}}",
            },
            { ru: "Мы были тут всё утро.", en: "{{We have been here all morning.}}" },
            { ru: "Мы переодеваемся.", en: "{{We are changing.}}" },
            {
              ru: "На прошлой неделе она потеряла свои серьги.",
              en: "{{She lost her ear-rings last week.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И снова фонетическое упражнение. Поработайте над произношением, читая эти слова построчно
          несколько раз:
        </p>
        <p>
          skirt — jersey — heard — bird
          <br />
          knit — zip — little — fit — big
          <br />
          collar — pocket — lost — orange — clock
          <br />
          soaked — clothes — grow — know — go
        </p>
      </Group>
    </>
  );
}
