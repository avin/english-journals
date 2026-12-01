import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson07Part1() {
  return (
    <>
      <h2>УРОК 7. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Дополните предложения новыми словами:</p>
          <p>
            1. brother　2. friend　3. horse　4. ship　5. cigarette　6. fourth
            <br />
            7. year　8. foot　9. radio　10. song　11. music　12. family
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Что ты делал четвертого числа этого месяца?",
                en: "What did you do on the {{fourth}} of this month?",
              },
              {
                ru: "Эта сигарета будет моей последней.",
                en: "This {{cigarette}} will be my last one.",
              },
              { ru: "Моя нога очень болит.", en: "My {{foot}} hurts badly." },
              {
                ru: "Важно иметь хороших друзей.",
                en: "It is important to have good {{friends}}",
              },
              {
                ru: "Его семья - одна из самых богатых в городе.",
                en: "His {{family}} is one of the richest in town.",
              },
              {
                ru: "Ты встречался (знаком) с моим младшим братом?",
                en: "Have you met my younger {{brother}}?",
              },
              {
                ru: "Она уехала во Францию год назад.",
                en: "She left for France a {{year}} ago.",
              },
              {
                ru: "(Эта) Новость была сегодня утром по радио.",
                en: "The news was on the {{radio}} this morning.",
              },
              {
                ru: "Лошадь — также четвероногое животное.",
                en: "A {{horse}} is also a quadruped.",
              },
              {
                ru: "Я слышал музыку наверху.",
                en: "I could hear {{music}} upstairs.",
              },
              { ru: "Кто поет эту песню?", en: "Who is singing this {{song}}?" },
              {
                ru: "На прошлой неделе несколько кораблей потерпели крушение.",
                en: "Several {{ships}} were wrecked last week.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Вставьте пропущенные слова в следующие английские предложения:</p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Она одна из твоих кузин?", en: "Is she one {{of}} your cousins?" },
              {
                ru: "Это нехорошо - все время беспокоиться.",
                en: "It is not good to {{worry}} all the time.",
              },
              {
                ru: "Некоторые из них уже ушли.",
                en: "{{Some}} of them have already left.",
              },
              { ru: "Ты еще не показал это.", en: "You haven’t {{shown}} it yet." },
              {
                ru: "Я думаю, машина недостаточно быстрая.",
                en: "I think the car isn’t {{fast}} enough.",
              },
              {
                ru: "Тебе не кажется, что она прекрасно пела?",
                en: "Don’t you think she {{sang}} beautifully?",
              },
              {
                ru: "Люди смеялись вокруг меня.",
                en: "People were laughing all {{around}} me.",
              },
              {
                ru: "Он не курит три недели.",
                en: "He hasn’t {{smoked}} for three weeks.",
              },
              {
                ru: "Это не так легко, как кажется.",
                en: "It is not so {{easy}} as it looks.",
              },
              { ru: "Ты не присядешь?", en: "Won’t you {{sit down}}?" },
              {
                ru: "А как насчет того, чтобы сходить в кино?",
                en: "{{What about}} going to the cinema?",
              },
              {
                ru: "Они купили все, что им нужно.",
                en: "They have {{bought}} all they need.",
              },
              {
                ru: "Мы зарабатываем меньше, чем наши друзья.",
                en: "We earn {{less than}} our friends.",
              },
              {
                ru: "Многие люди этому не верят.",
                en: "{{A lot of}} people don’t believe that.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Вставьте в следующие предложения пропущенные прилагательные в различных степенях сравнения
          (материал об этом Вы найдете в пунктах «Грамматического справочника», указанных на полях):
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они никогда не были *дешевле*.",
              en: "They have never been {{cheaper}}.",
            },
            {
              ru: "Кто *самый старый* из этих людей?",
              en: "Who is the {{oldest}} of these people?",
            },
            {
              ru: "Наше путешествие было *короче*, чем их.",
              en: "Our journey was {{shorter}} than theirs.",
            },
            {
              ru: "Он выбрал *самый полный* стакан.",
              en: "He chose the {{fullest}} glass.",
            },
            {
              ru: "*Самое важное* - это быть терпеливым.",
              en: "The {{most important}} thing is to be patient.",
            },
            {
              ru: "Он хочет купить *более дорогое* радио.",
              en: "He wants to buy a {{more expensive}} radio.",
            },
            {
              ru: "Вы когда-нибудь видели что-либо *более впечатляющее*?",
              en: "Have you ever seen anything {{more impressive}}?",
            },
            {
              ru: "Что было *самым неприятным* из того, что Вам пришлось делать?",
              en: "What was the {{most unpleasant}} thing you had to do?",
            },
            {
              ru: "Это гораздо *проще*, чем то.",
              en: "It is much {{simpler}} than that.",
            },
            {
              ru: "Он *самый умный* мальчик.",
              en: "He is the {{cleverest}} boy.",
            },
            {
              ru: "Эта улица не *уже*.",
              en: "This street is not {{narrower}}.",
            },
            {
              ru: "Этот стул *тяжелее*, чем *тот*.",
              en: "This chair is {{heavier}} than that one.",
            },
            {
              ru: "Он был *самым красивым мужчиной* из них.",
              en: "He was the {{most handsome}} man of them all.",
            },
            {
              ru: "Они построили *более крупный* (досл.: большой) самолет.",
              en: "They built a {{bigger}} plane.",
            },
            {
              ru: "(Эти) Мальчики были *ленивее*, чем (эти) девочки.",
              en: "The boys were {{lazier}} than the girls.",
            },
            {
              ru: "Мы хотим иметь сад *побольше*. (досл.: больший).",
              en: "We want to have a {{larger}} garden.",
            },
            {
              ru: "(Эти) Магазины находятся на *самых широких* улицах.",
              en: "The shops are in the {{widest}} streets.",
            },
            {
              ru: "Они рассказывали нам *самые странные* вещи.",
              en: "They told us the {{strangest}} things.",
            },
            {
              ru: "Вы слышали *последние* новости?",
              en: "Have you heard the {{latest}} news?",
            },
            {
              ru: "Он *толще*, чем в прошлом году.",
              en: "He is {{fatter}} than last year.",
            },
            {
              ru: "Это были мои *самые приятные* каникулы.",
              en: "They were my {{nicest}} holidays.",
            },
            {
              ru: "Это *самая замечательная* история, которую я когда-либо слышал.",
              en: "It is the {{most remarkable}} story I have ever heard.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые существительные вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "reptile", ru: "рептилия" },
            { en: "insect", ru: "насекомое" },
            { en: "beetle", ru: "жук" },
            { en: "crocodile", ru: "крокодил" },
            { en: "cage", ru: "клетка" },
            { en: "bear", ru: "медведь" },
            { en: "shark", ru: "акула" },
            { en: "prey", ru: "добыча" },
            { en: "beast of prey", ru: "хищник (книжн.)" },
            { en: "tusks", ru: "клыки, бивни" },
            { en: "cheetah", ru: "гепард" },
            { en: "vulture", ru: "стервятник, хищник" },
          ]}
        />
      </Group>
      <Group>
        <p>Еще раз повторим эти слова, теперь уже в другом порядке:</p>
        <VocabList
          items={[
            { en: "prey", ru: "добыча" },
            { en: "insect", ru: "насекомое" },
            { en: "beetle", ru: "жук" },
            { en: "vulture", ru: "стервятник, хищник" },
            { en: "crocodile", ru: "крокодил" },
            { en: "beast of prey", ru: "хищник (книжн.)" },
            { en: "bear", ru: "медведь" },
            { en: "tusks", ru: "клыки, бивни" },
            { en: "cheetah", ru: "гепард" },
            { en: "shark", ru: "акула" },
            { en: "cage", ru: "клетка" },
            { en: "reptile", ru: "рептилия" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употребляются новые слова. Прочтите их вслух и проанализируйте
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "An elephant has big **tusks**.",
              ru: "У слона большие бивни.",
            },
            {
              en: "There are many **beetles** on those leaves.",
              ru: "На тех листьях много жуков.",
            },
            {
              en: "The **cheetah** is the fastest quadruped we know.",
              ru: "Гепард - самое быстрое четвероногое животное, которое мы знаем.",
            },
            { en: "Snakes are **reptiles**.", ru: "Змеи - рептилии." },
            {
              en: "Is it good to keep wild animals in **cages**?",
              ru: "Хорошо ли держать диких животных в клетках?",
            },
            {
              en: "“**Beast of prey**” is an older name for a predator.",
              ru: "Beast of prey — более старое название хищника.",
            },
            {
              en: "Many **bears** live in cold climates.",
              ru: "Много медведей живут в холодном климате.",
            },
            {
              en: "Many people are afraid of **insects**.",
              ru: "Многие люди боятся насекомых.",
            },
            {
              en: "The lion was silently following its **prey**.",
              ru: "(Этот) Лев бесшумно следовал за своей добычей.",
            },
            {
              en: "Africa is one of the continents where **crocodiles** live.",
              ru: "Африка - один из континентов, где живут крокодилы.",
            },
            {
              en: "**Sharks** have been on the Earth for a very long time.",
              ru: "Акулы живут на Земле очень давно (досл.: очень долгое время).",
            },
            {
              en: "**Vultures** eat the flesh of dead animals.",
              ru: "Стервятники едят мясо мертвых животных.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте одно из новых слов в данные предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "На слонов охотятся из-за их бивней.",
              en: "Elephants are hunted for their {{tusks}}.",
            },
            {
              ru: "Многие хищники ищут добычу ночью.",
              en: "Many predators look for {{prey}} at night.",
            },
            {
              ru: "Некоторым животным нужны более крупные (досл.: большие) клетки, чем другим.",
              en: "Some animals need larger {{cages}} than others.",
            },
            {
              ru: "Гепард не может долго бежать.",
              en: "The {{cheetah}} cannot run for a long time.",
            },
            {
              ru: "Стервятник - одна из самых уродливых птиц.",
              en: "The {{vulture}} is one of the ugliest birds.",
            },
            {
              ru: "Акулы редко нападают на людей.",
              en: "{{Sharks}} rarely attack people.",
            },
            {
              ru: "Какой медведь (досл.: вид медведя) полностью белый?",
              en: "What kind of {{bear}} is completely white?",
            },
            {
              ru: "Листья (этого) растения были съедены насекомыми.",
              en: "The leaves of the plant have been eaten by {{insects}}.",
            },
            {
              ru: "Хищники убивают только тогда, когда они голодны?",
              en: "Do {{predators}} kill only when they are hungry?",
            },
            {
              ru: "Смотри! Крокодил входит в воду.",
              en: "Look! A {{crocodile}} is going into the water.",
            },
            {
              ru: "Жуки ловятся и поедаются пауками.",
              en: "{{Beetles}} are caught and eaten by spiders.",
            },
            {
              ru: "Все рептилии откладывают яйца?",
              en: "Do all {{reptiles}} lay eggs?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите следующую группу новых слов вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "savage", ru: "дикий, свирепый" },
            { en: "to sting", ru: "жалить" },
            { en: "beastly", ru: "грубый, ужасный, отвратительный (брит., разг.)" },
            { en: "to outrun", ru: "опережать, обгонять" },
            { en: "striped", ru: "полосатый" },
            { en: "to tear", ru: "рвать, царапать, ранить" },
            { en: "restless", ru: "беспокойный, без отдыха" },
            { en: "to exist", ru: "существовать" },
            { en: "caged", ru: "заключенный в клетку" },
            { en: "to feed on", ru: "кормить(ся), питаться" },
            { en: "polar", ru: "полярный" },
            { en: "to stalk", ru: "подкрадываться (к дичи)" },
          ]}
        />
        <p>
          <em>
            Глаголы <strong>to sting</strong> и <strong>to tear</strong> - неправильные. Запомните
            их основные формы:
          </em>
        </p>
        <p>
          <strong>sting</strong>　　stung　　stung
          <br />
          <strong>tear</strong>　　tore　　torn
        </p>
      </Group>
      <Group>
        <p>
          В следующих предложениях использованы новые слова. Прочтите предложения вслух и обратите
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "“**Beastly**” can mean “very unpleasant” in British English.",
              ru: "В британском английском beastly может означать «очень неприятный».",
            },
            {
              en: "Wasps **sting** when they are made angry.",
              ru: "Осы жалят, когда их разозлят.",
            },
            {
              en: "The tiger is a **savage** animal.",
              ru: "Тигр - свирепое животное.",
            },
            {
              en: "The lion **tore** its prey into pieces.",
              ru: "Лев разорвал свою добычу на куски.",
            },
            {
              en: "What animals have **striped** skins?",
              ru: "У каких животных полосатая шкура?",
            },
            {
              en: "Some bears **feed on** fish.",
              ru: "Некоторые медведи питаются рыбой.",
            },
            {
              en: "The animals were **restless** in the oppressive heat.",
              ru: "(Эти) Животные не находили себе места (досл.: были беспокойны) в гнетущей жаре.",
            },
            {
              en: "How long have mammals **existed**?",
              ru: "Как долго существуют млекопитающие?",
            },
            {
              en: "I don’t like seeing a **caged** animal.",
              ru: "Мне не нравится смотреть на зверя в клетке.",
            },
            {
              en: "The cheetah can **outrun** any other land animal.",
              ru: "Гепард может обогнать любое другое наземное животное.",
            },
            {
              en: "Most whales live in the **polar** regions.",
              ru: "Большинство китов живет в полярных районах.",
            },
            {
              en: "The animals were **stalking** their prey in the long grass.",
              ru: "Животные подкрадывались к добыче в высокой траве.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте одно из новых слов в данные предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Лев беспокойно двигался в своей клетке.",
              en: "The lion was moving {{restlessly}} in its cage.",
            },
            {
              ru: "(Этого) Ребенка ужалила оса.",
              en: "A wasp has {{stung}} the child.",
            },
            {
              ru: "Люди могут быть такими же отвратительными, как и животные.",
              en: "People can be as {{beastly}} as animals.",
            },
            {
              ru: "Добыча была разорвана на куски.",
              en: "The prey has been {{torn}} into pieces.",
            },
            {
              ru: "В (этом) зоопарке есть белые медведи?",
              en: "Are there any {{polar}} bears at the zoo?",
            },
            {
              ru: "Хищники питаются другими животными.",
              en: "Predators {{feed}} on other animals.",
            },
            {
              ru: "Их полосатые шкуры можно было легко увидеть на расстоянии.",
              en: "Their {{striped}} skins could easily be seen in the distance.",
            },
            {
              ru: "Львы часто подкрадываются к своей добыче по двое.",
              en: "Lions often {{stalk}} their prey in pairs.",
            },
            {
              ru: "Животное, конечно, в клетке.",
              en: "The animal is {{caged}}, of course.",
            },
            {
              ru: "Я знаю, он может меня легко обогнать.",
              en: "I know he can easily {{outrun}} me.",
            },
            {
              ru: "Они надеялись, что не встретят никаких свирепых животных.",
              en: "They hoped they would not meet any {{savage}} animals.",
            },
            {
              ru: "Этот зоопарк существует 50 лет.",
              en: "This zoo has {{existed}} for fifty years.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Существительное, употребляющееся в предложении второй раз, не повторяется после
          притяжательного падежа:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "My **bicycle** has been stolen and now I am using *my sister’s*.",
              ru: "Мой велосипед был украден, и теперь я пользуюсь (велосипедом) моей сестры.",
            },
            {
              en: "Having no **tools**, he used *his brother’s*.",
              ru: "Не имея инструментов, он пользовался (инструментами) своего брата.",
            },
            {
              en: "**The car** in front of the house is *my father’s*.",
              ru: "Машина перед домом - (это машина) моего отца.",
            },
            {
              en: "Those **books** are *Henry’s*.",
              ru: "Те книги - (книги) Генри.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В ряде устойчивых выражений отношения притяжательного (родительного) падежа можно
            выразить только с помощью <strong>-’s</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "to be at one’s wits’ end", ru: "быть в тупике" },
            { en: "to keep out of harm’s way", ru: "держаться от греха подальше" },
            { en: "to enjoy oneself to one’s heart’s (hearts’) content", ru: "веселиться от души" },
            { en: "to keep somebody at arm’s length", ru: "держать кого-то на расстоянии" },
            { en: "to be at death’s door", ru: "быть на пороге смерти, при смерти, умирать" },
            { en: "a stone’s throw from", ru: "очень близко" },
            { en: "For goodness’ sake!", ru: "Ради бога!" },
            { en: "for my uncle’s (sister’s) sake", ru: "ради моего дяди (сестры)" },
          ]}
        />
        <p>
          Эти выражения содержатся в следующих предложениях. Внимательно прочитайте их и их перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **is at his wits’ end** after losing his job.",
              ru: "После потери работы он в тупике.",
            },
            {
              en: "I hope my daughter **will keep out of harm’s way**.",
              ru: "Я надеюсь, моя дочь будет держаться от греха подальше.",
            },
            {
              en: "The children **enjoyed themselves to their hearts’ content**.",
              ru: "Дети от души повеселились.",
            },
            {
              en: "The best thing would be **to keep them at arm’s length**.",
              ru: "Было бы лучше всего держать их на расстоянии.",
            },
            {
              en: "We could not believe that she **was at death’s door**.",
              ru: "Мы не могли поверить, что она при смерти.",
            },
            {
              en: "**For goodness’ sake**, can’t you wait a minute?",
              ru: "Ради бога, не можете подождать минутку?",
            },
            {
              en: "I think we have to do it **for our parents’ sake**.",
              ru: "Я думаю, мы должны это сделать ради наших родителей.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          В притяжательном падеже с названиями животных иногда употребляется <strong>-’s</strong>.
          Для названий животных также возможна конструкция с предлогом <strong>of</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Their dog’s tail** is very long. **The tail of their dog** is very long.",
              ru: "Хвост их собаки очень длинный. Хвост их собаки очень длинный.",
            },
            {
              en: "**The cat’s eyes** were closed. **The eyes of the cat** were closed.",
              ru: "Глаза кота были закрыты. Глаза кота были закрыты.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Конструкции родительного падежа можно разделить на две группы:</em>
        </p>
        <p>
          <em>
            А. <strong>Выделяющий родительный падеж</strong> относится к особому, единственному
            человеку или животному и означает принадлежность, происхождение:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "John’s house", ru: "дом Джона" },
            { en: "Anna’s bus", ru: "автобус Анны" },
            { en: "father’s office", ru: "офис отца" },
            { en: "my sister’s husband", ru: "муж моей сестры" },
          ]}
        />
        <p>
          <em>
            В. <strong>Классифицирующий родительный падеж</strong> обозначает вид или класс вещей, к
            которому принадлежит предмет, обозначенный этим словом:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "a farmer’s wife", ru: "жена фермера" },
            { en: "a grocer’s shop", ru: "магазин бакалейщика" },
            { en: "children’s clothes", ru: "детская одежда" },
          ]}
        />
        <p>
          <em>
            Существительное в выделяющем родительном падеже и следующее за ним существительное
            произносятся с одинаковым ударением.
          </em>
        </p>
        <p>
          <em>
            Существительное в классифицирующем родительном падеже выделяется больше, чем последующее
            существительное.
          </em>
        </p>
      </Group>
      <Group>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мой дом старее, чем (дом) моего друга.",
              en: "{{My house is older than my friend’s.}}",
            },
            {
              ru: "Она держала своих родственников на расстоянии.",
              en: "{{She kept her relatives at arm’s length.}}",
            },
            {
              ru: "Почему ты не можешь держаться от греха подальше?",
              en: "{{Why can’t you keep out of harm’s way?}}",
            },
            {
              ru: "(Эти) Рабочие в тупике.",
              en: "{{Labourers are at their wits’ end.}}",
            },
            {
              ru: "Моя племянница при смерти (на пороге смерти).",
              en: "{{My niece is at death’s door.}}",
            },
            {
              ru: "Ты видел голову того коня?",
              en: "{{Have you seen that horse’s head?}}",
            },
            {
              ru: "Это случилось очень близко от больницы.",
              en: "{{It happened a stone’s throw from the hospital.}}",
            },
            {
              ru: "Мы пойдем ради моей матери.",
              en: "{{We will go for my mother’s sake.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
