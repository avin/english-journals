import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson13Part1() {
  return (
    <>
      <h2>УРОК 13 ЧАСТЬ ПЕРВАЯ</h2>
      <p>Начинаем урок повторением слов.</p>
      <ExerciseSection title="А.">
        <Group>
          <p>Заполните предложения следующими словами:</p>
          <p>
            1. plate　2. fork　3. spoon　4. salt-cellar　5. salt　6. butter　7. egg　8. saucer　9.
            cheese　10. napkin　11. toaster　12. egg-cup
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Не клади столько масла на хлеб.",
                en: "Don’t put so much {{butter}} on your bread.",
              },
              { ru: "Солонка снова пуста.", en: "The {{salt-cellar}} is empty again." },
              {
                ru: "Она положила себе на тарелку ещё немного овощей.",
                en: "She put some more vegetables on her {{plate}}.",
              },
              {
                ru: "Эти яйца уже не свежие.",
                en: "These {{eggs}} are no longer fresh.",
              },
              {
                ru: "Тебе нравится швейцарский сыр?",
                en: "Do you like Swiss {{cheese}}?",
              },
              {
                ru: "В тостере есть хлеб?",
                en: "Is there any bread in the {{toaster}}?",
              },
              { ru: "Поставь чашку на блюдце.", en: "Put the cup on the {{saucer}}." },
              {
                ru: "Эти яйца слишком большие для наших подставок.",
                en: "These eggs are too big for our {{egg-cups}}.",
              },
              {
                ru: "Не употребляй слишком много соли.",
                en: "Don’t use too much {{salt}}.",
              },
              {
                ru: "Ешь это мясо своей вилкой.",
                en: "Use your {{fork}} for this meat.",
              },
              { ru: "Это серебряные ложки?", en: "Are these silver {{spoons}}?" },
              {
                ru: "Рядом с каждой тарелкой была чистая салфетка.",
                en: "There was a clean {{napkin}} next to each plate.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Вставьте в предложения пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Почитай эту газету, пока я закончу это письмо.",
                en: "Read the newspaper {{while}} I finish this letter.",
              },
              {
                ru: "Вари эти яйца 5 минут.",
                en: "{{Boil}} these eggs for five minutes.",
              },
              {
                ru: "Почему ты всегда спешишь?",
                en: "Why are you always {{in a hurry}}?",
              },
              {
                ru: "Ты для этого пользуешься ножом?",
                en: "Do you {{use}} a knife for that?",
              },
              { ru: "Он стал слишком толстым.", en: "He has grown much too {{fat}}." },
              { ru: "Пожалуйста, налей чай.", en: "Please {{pour out}} the tea." },
              {
                ru: "Ты любишь жареную картошку?",
                en: "Do you like {{fried}} potatoes?",
              },
              {
                ru: "Передай мне, пожалуйста, солонку.",
                en: "{{Pass}} me the salt-cellar, please.",
              },
              {
                ru: "Это очень вкусно, не так ли?",
                en: "It tastes {{delicious}}, doesn’t it?",
              },
              {
                ru: "Она сказала что-нибудь ещё?",
                en: "Did she {{say}} anything else?",
              },
              { ru: "Твоя чашка еще не пуста.", en: "Your cup isn’t {{empty}} yet." },
              { ru: "Мы им не сказали.", en: "We haven’t {{told}} them." },
              {
                ru: "Они уже позавтракали.",
                en: "They have {{already}} had breakfast.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Следующее упражнение содержит материал пунктов грамматики, указанных на полях. Переведите
          на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Жди здесь!", en: "{{Wait here!}}" },
            {
              ru: "Запишите следующие слова!",
              en: "{{Write down the following words!}}",
            },
            { ru: "Включи телевизор.", en: "{{Switch on the television set!}}" },
            { ru: "Отдай это своему брату!", en: "{{Give this to your brother!}}" },
            {
              ru: "В прошлую пятницу мы встретили их напротив этого отеля.",
              en: "{{We met them opposite the hotel last Friday.}}",
            },
            {
              ru: "В прошлом году мы провели отпуск в Бельгии.",
              en: "{{Last year we spent our holidays in Belgium.}}",
            },
            {
              ru: "Я говорил с ней на рыночной площади.",
              en: "{{I spoke to her in the market square.}}",
            },
            {
              ru: "Мы встретимся здесь сегодня вечером в восемь.",
              en: "{{We shall meet here at night tonight.}}",
            },
            {
              ru: "Этот матч начнется днем в половине третьего.",
              en: "{{The match will start at half past two in the afternoon.}}",
            },
            {
              ru: "Они согласились быть там во вторник в 10 часов.",
              en: "{{They agreed to be there at ten o’clock on Tuesday.}}",
            },
            {
              ru: "Он часто оставляет двери открытыми.",
              en: "{{He often leaves the door open.}}",
            },
            {
              ru: "Я всегда настраиваюсь на ту станцию.",
              en: "{{I always tune in to this station.}}",
            },
            {
              ru: "Мы никогда раньше это не видели.",
              en: "{{We have never seen it before.}}",
            },
            {
              ru: "Ты когда-нибудь пытался сделать это по-другому?",
              en: "{{Have you ever tried to do it in another way?}}",
            },
            {
              ru: "Он никогда не ложится спать очень поздно.",
              en: "{{He never goes to bed very late.}}",
            },
            {
              ru: "Я не знаю, читают ли они когда-нибудь ту газету.",
              en: "{{I don’t know if they ever read that newspaper.}}",
            },
            {
              ru: "Мы иногда беспокоимся за неё.",
              en: "{{We sometimes worry about her.}}",
            },
            {
              ru: "Там также преподают французский.",
              en: "{{They also teach French there.}}",
            },
            {
              ru: "Там часто бывало очень шумно.",
              en: "{{It was often very noisy there.}}",
            },
            {
              ru: "Иногда их трудно понять.",
              en: "{{They are sometimes difficult to understand.}}",
            },
            { ru: "Они всегда опаздывают?", en: "{{Are they always late?}}" },
            {
              ru: "Здесь никогда не бывает очень жарко.",
              en: "{{It is never very hot here.}}",
            },
            {
              ru: "Я думаю, это тоже дорого.",
              en: "{{I think it is also expensive.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Новые слова этого урока связаны прежде всего с музыкой. Вот новые существительные, которые
          нужно прочитать внимательно вслух:
        </p>
        <VocabList
          items={[
            { en: "musician", ru: "музыкант" },
            { en: "pop music", ru: "поп-музыка" },
            { en: "group", ru: "группа" },
            { en: "teenager", ru: "тинэйджер, подросток" },
            { en: "drums", ru: "ударные инструменты" },
            { en: "beat", ru: "ритм" },
            { en: "drummer", ru: "ударник" },
            { en: "guitar", ru: "гитара" },
            { en: "guitarist", ru: "гитарист" },
            { en: "orchestra", ru: "оркестр" },
            { en: "conductor", ru: "дирижер" },
            { en: "instrument", ru: "инструмент" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь те же слова, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "beat", ru: "ритм" },
            { en: "guitar", ru: "гитара" },
            { en: "instrument", ru: "инструмент" },
            { en: "pop music", ru: "поп-музыка" },
            { en: "drummer", ru: "ударник" },
            { en: "group", ru: "группа" },
            { en: "conductor", ru: "дирижер" },
            { en: "teenager", ru: "тинэйджер, подросток" },
            { en: "musician", ru: "музыкант" },
            { en: "drums", ru: "ударные инструменты" },
            { en: "orchestra", ru: "оркестр" },
            { en: "guitarist", ru: "гитарист" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочитайте эти предложения вслух,
          обращая внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do you play an instrument?",
              ru: "Ты играешь на каком-нибудь инструменте?",
            },
            { en: "I like large orchestras.", ru: "Мне нравятся большие оркестры." },
            {
              en: "Teenagers love that kind of music.",
              ru: "Подросткам нравится такая музыка.",
            },
            {
              en: "How many members has that group?",
              ru: "Сколько в той группе членов?",
            },
            { en: "My nephew is a drummer.", ru: "Мой племянник-ударник." },
            {
              en: "He collects pictures of pop music singers.",
              ru: "Он собирает картинки с поп-музыкантами.",
            },
            {
              en: "Can you feel the beat of the music?",
              ru: "Ты чувствуешь ритм музыки?",
            },
            {
              en: "How much does an electric guitar",
              ru: "Сколько стоит электрогитара?",
            },
            {
              en: "He plays the drums very well.",
              ru: "Он очень хорошо играет на ударных инструментах.",
            },
            { en: "What is that conductor’s name?", ru: "Как зовут этого дирижера?" },
            {
              en: "The guitarist has come from another group recently.",
              ru: "Этот гитарист недавно пришел из другой группы.",
            },
            {
              en: "He earns a living as a musician.",
              ru: "Он зарабатывает на жизнь тем, что он музыкант.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите новые существительные в предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты бы хотел быть в оркестре?",
              en: "Would you like to be in an {{orchestra}}?",
            },
            {
              ru: "Не думай, что на барабане просто играть.",
              en: "Don’t think that the {{drums}} are easy to play.",
            },
            {
              ru: "Многие люди учатся играть на инструментах.",
              en: "Many people learn to play an {{instrument}}.",
            },
            {
              ru: "Дирижер был недоволен тем, как играет оркестр.",
              en: "The {{conductor}} was not satisfied with the way the orchestra played.",
            },
            {
              ru: "Гитара-важный инструмент в поп-музыке.",
              en: "The {{guitar}} is an important instrument in pop music.",
            },
            {
              ru: "Не только подростки любят поп-музыку.",
              en: "It is not only {{teenagers}} that like pop music.",
            },
            {
              ru: "Эта группа больше не существует.",
              en: "That {{group}} no longer exists.",
            },
            {
              ru: "Ритм этой музыки очень волнует.",
              en: "The {{beat}} of the music is very exciting.",
            },
            {
              ru: "Тот гитарист поранил пальцы.",
              en: "That {{guitarist}} has insured his fingers.",
            },
            {
              ru: "Поп-музыку может исполнять большой оркестр.",
              en: "{{Pop music}} can be played by a large orchestra.",
            },
            {
              ru: "Кто ударник в этой группе?",
              en: "Who is the {{drummer}} of this group?",
            },
            {
              ru: "Только небольшое число музыкантов становится богатыми.",
              en: "Only a few {{musicians}} become very rich.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с еще одной группой новых слов:</p>
        <VocabList
          items={[
            { en: "popular", ru: "популярный" },
            { en: "to release", ru: "освобождать, выпускать" },
            { en: "classical", ru: "классический" },
            { en: "to cheer", ru: "веселить, поддерживать" },
            { en: "middle-aged", ru: "среднего возраста" },
            { en: "to tune", ru: "настраивать" },
            { en: "instrumental", ru: "инструментальный" },
            { en: "to perform", ru: "исполнять, выступать" },
            { en: "vocal", ru: "вокал, вокальный" },
            { en: "to dance", ru: "танцевать" },
            { en: "musical", ru: "музыкальный" },
            { en: "to conduct", ru: "дирижировать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения выразительно
          вслух:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The group was loudly cheered.",
              ru: "Группу громко приветствовали.",
            },
            { en: "He is a popular writer.", ru: "Он-популярный писатель." },
            {
              en: "Classical music is liked by many young people.",
              ru: "Классическая музыка нравится многим молодым людям.",
            },
            {
              en: "Now you will hear an instrumental piece of music.",
              ru: "Теперь вы услышите немного инструментальной музыки.",
            },
            { en: "This guitar needs tuning.", ru: "Эту гитару нужно настроить." },
            {
              en: "They have never performed here.",
              ru: "Они никогда здесь не выступали.",
            },
            {
              en: "This group is mostly liked by middle-aged people.",
              ru: "Эту группу, в основном, любят люди среднего возраста.",
            },
            {
              en: "She comes from a very musical family.",
              ru: "Она - из очень музыкальной семьи.",
            },
            { en: "We like dancing very much.", ru: "Мы очень любим танцевать." },
            {
              en: "When will their next record be released?",
              ru: "Когда выйдет их следующая пластинка?",
            },
            { en: "Who is conducting tonight?", ru: "Кто дирижирует сегодня вечером?" },
            {
              en: "I like the vocal parts best.",
              ru: "Больше всего я люблю вокальные партии.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите одно из новых слов в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он часто дирижировал этим оркестром.",
              en: "He has often {{conducted}} this orchestra.",
            },
            {
              ru: "На этом заводе делают музыкальные инструменты.",
              en: "At this factory they make {{musical}} instruments.",
            },
            {
              ru: "Это вокальная пьеса для трех мужчин-певцов.",
              en: "This is a {{vocal}} piece for three male singers.",
            },
            {
              ru: "Разве ты не можешь настроить свой собственный инструмент?",
              en: "Can’t you {{tune}} your own instrument?",
            },
            {
              ru: "Эта книга выйдет на следующей неделе.",
              en: "This book will be {{released}} next week.",
            },
            {
              ru: "Мы исполняем это впервые.",
              en: "This is the first time we have {{performed}} it.",
            },
            {
              ru: "Все радостно закричали, когда появились музыканты.",
              en: "Everybody {{cheered}} when the musicians appeared.",
            },
            {
              ru: "В этом году они стали очень популярны.",
              en: "They have become very {{popular}} this year.",
            },
            {
              ru: "Для инструментальной музыки певцы не нужны.",
              en: "For {{instrumental}} music you need no singers.",
            },
            {
              ru: "Я не могу танцевать под эту музыку.",
              en: "I can’t {{dance}} to this music.",
            },
            {
              ru: "Мистер Браун-мужчина средних лет.",
              en: "Mr. Brown is a {{middle-aged}} man.",
            },
            {
              ru: "Она предпочитает классическую музыку популярной.",
              en: "She prefers {{classical}} music to pop music.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с новыми модальными глаголами и их употреблением.</p>
        <p>
          Модальный глагол «<strong>may</strong>» обозначает разрешение, возможность или желание в
          простом настоящем времени:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You may spend all of the money.",
              ru: "Ты можешь потратить все свои деньги.",
            },
            { en: "May I sit down?", ru: "Можно садиться?" },
            { en: "They may arrive early.", ru: "Они могут приехать рано." },
            {
              en: "It may rain this afternoon.",
              ru: "Сегодня днем может пойти дождь.",
            },
            {
              en: "May you live to see it happen.",
              ru: "Доживи до тех пор, пока это случится.",
            },
            { en: "Long may she live!", ru: "Пусть она живет долго!" },
          ]}
        />
        <p>В вопросительных предложениях «may» стоит перед подлежащим.</p>
      </Group>
      <Group>
        <p>
          <em>
            Глагол «may» не образует сложных времен, в таких случаях используется конструкция «to be
            allowed to».
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Up till now I haven’t been allowed to write to them.",
              ru: "До настоящего времени мне не позволяли писать им.",
            },
            {
              en: "Tomorrow she will be allowed to leave half an hour earlier.",
              ru: "Завтра ей позволят уйти на полчаса раньше.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Эта конструкция может использоваться в простом прошедшем времени:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We were not allowed to tell anybody.",
              ru: "Нам не позволили рассказывать кому-либо.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Конструкция, используемая вместо «to be allowed to» - это:</p>
        <VocabList items={[{ en: "to be permitted to", ru: "иметь разрешение" }]} />
        <p>Эта конструкция может использоваться в сложных временах. Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Will they be permitted to see how we make the picture tubes?",
              ru: "Им разрешат увидеть, как мы изготавливаем телевизионные трубки?",
            },
            {
              en: "I told him we hadn’t been permitted to build such a high office there.",
              ru: "Я сказал ему, что ему не было разрешено строить там такое высокое здание офиса.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Глагол «might» используется для обозначения разрешения в косвенной речи:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He said that I might not do that in a live programme.",
              ru: "Он сказал, что мне нельзя это делать в программе, которая идет в прямом эфире.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Иногда «might» употребляется вместо глаголов «may» и «could» для обозначения очень
            слабой вероятности:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "My cousin might telephone.", ru: "Возможно, позвонит мой кузен." }]}
        />
      </Group>
      <Group>
        <p>
          <em>
            «Might» также употребляется в сослагательном наклонении. В этом случае «might» выражает
            предположение или критическое замечание и употребляется во втором лице:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You might ask before you borrow my car.",
              ru: "Мог бы спросить прежде, чем брать мою машину.",
            },
            { en: "You might help your sister.", ru: "Мог бы помочь своей сестре." },
          ]}
        />
      </Group>
      <p>Это последнее грамматическое правило в этой части урока.</p>
      <Group>
        <p>Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Можешь одолжить мои пластинки.",
              en: "{{You may borrow my records.}}",
            },
            {
              ru: "Тебе разрешат присутствовать на этом митинге?",
              en: "{{Will you be allowed to attend the meeting?}}",
            },
            {
              ru: "Она сказала, что, возможно, она уйдет через четверть часа.",
              en: "{{She said that she might leave in a quarter of an hour.}}",
            },
            {
              ru: "Нам разрешили вернуться последним поездом.",
              en: "{{We were allowed to return by the last train.}}",
            },
            { ru: "Ты должен работать больше.", en: "{{You might work harder.}}" },
            {
              ru: "Возможно, они это сделают, если ты попросишь их об этом.",
              en: "{{They might do it if you ask them to.}}",
            },
            {
              ru: "Там они могут замерзнуть насмерть",
              en: "{{They may freeze to death there.}}",
            },
            {
              ru: "Нам ещё не разрешили садиться на борт самолета.",
              en: "{{We haven’t been allowed to board the plane yet.}}",
            },
            { ru: "Скоро всё может измениться.", en: "{{Things may change soon.}}" },
            {
              ru: "Желаю, чтобы ты получил то, на что имеешь право.",
              en: "{{May you get what you have a right to.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
