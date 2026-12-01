import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson08Part1() {
  return (
    <>
      <h2>УРОК 8. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Дополните данные предложения следующими словами:</p>
          <p>
            1. people　2. east　3. west　4. date　5. August　6. December
            <br />
            7. winter　8. leg　9. shoe　10. barber　11. hair　12. sun
            <br />
            13. weather　14. snow
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Не лежи на солнце слишком долго.",
                en: "Don’t lie in the {{sun}} too long.",
              },
              { ru: "Зимой дни короткие.", en: "In {{winter}} the days are short." },
              {
                ru: "Германия находится к западу от Украины.",
                en: "Germany lies {{west}} of Ukraine.",
              },
              {
                ru: "Много людей погибло в аварии.",
                en: "Many {{people}} died in the accident.",
              },
              {
                ru: "К какому парикмахеру ты обычно ходишь?",
                en: "What {{barber}} do you usually go to?",
              },
              {
                ru: "Я собираюсь купить пару туфель.",
                en: "I’m going to buy a pair of {{shoes}}.",
              },
              { ru: "Какое сегодня число?", en: "What’s the {{date}} today?" },
              { ru: "У страуса две ноги.", en: "An ostrich has two {{legs}}." },
              {
                ru: "Декабрь - последний месяц года.",
                en: "{{December}} is the last month of the year.",
              },
              {
                ru: "Швеция находится к востоку от Норвегии.",
                en: "Sweden lies {{east}} of Norway.",
              },
              {
                ru: "Август - последний месяц лета.",
                en: "{{August}} is the last month of summer.",
              },
              {
                ru: "За время нашего отпуска погода была плохая.",
                en: "The {{weather}} was bad during our holidays.",
              },
              {
                ru: "Твои волосы нужно подстричь.",
                en: "Your {{hair}} needs cutting.",
              },
              {
                ru: "Деревья, покрытые снегом, были прекрасны.",
                en: "The {{snow-covered}} trees were beautiful.",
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
                ru: "*Что еще* ты купил?",
                en: "{{What else}} have you bought?",
              },
              {
                ru: "Она *порезала* палец.",
                en: "She has {{cut}} her finger.",
              },
              {
                ru: "*Скоро* будет весна.",
                en: "It will {{soon}} be spring.",
              },
              {
                ru: "Он *сделал* это из дерева.",
                en: "He has {{made}} it of wood.",
              },
              {
                ru: "У меня их *почти* две дюжины.",
                en: "I have {{almost}} two dozen of them.",
              },
              {
                ru: "Солнце *не светит* много дней.",
                en: "The sun hasn’t {{shone}} for many days.",
              },
              {
                ru: "Перед грозой небо было *черным*.",
                en: "The sky was {{black}} before the thunderstorm.",
              },
              {
                ru: "Сегодня будет *дождь*?",
                en: "Will it {{rain}} today?",
              },
              {
                ru: "Я не знал, что это так *трудно*.",
                en: "I didn’t know it was so {{difficult}}.",
              },
              {
                ru: "Куда ты это *положил*?",
                en: "Where have you {{put}} it?",
              },
              {
                ru: "*Лучше всего* подождать.",
                en: "It will be {{best}} to wait.",
              },
              {
                ru: "*Все* гости ушли.",
                en: "{{All}} the guests have left.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Упражнение на этой странице содержит материал разделов «Грамматического справочника»,
          указанных на полях. В каждое из данных предложений вставьте пропущенное наречие:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я *с радостью* это сделаю для тебя.",
              en: "I will do it for you {{gladly}}.",
            },
            {
              ru: "Он был *жестоко* наказан.",
              en: "He was punished {{severely}}.",
            },
            {
              ru: "Они *тихо* вышли из комнаты.",
              en: "They left the room {{quietly}}.",
            },
            {
              ru: "Она *благополучно* вернулась.",
              en: "She has returned {{safely}}.",
            },
            {
              ru: "Я *каждую неделю* посещаю своих родителей.",
              en: "I visit my parents {{weekly}}.",
            },
            {
              ru: "Он еще не *совсем одет*.",
              en: "He is not {{fully dressed}} yet.",
            },
            {
              ru: "Это *просто* невозможно.",
              en: "It is {{simply}} impossible.",
            },
            {
              ru: "Это было *абсолютно* бесполезно.",
              en: "That was {{wholly}} useless.",
            },
            {
              ru: "Это можно *легко* починить.",
              en: "It can be {{easily}} repaired.",
            },
            {
              ru: "(Эту) Информацию предоставляли *каждый день*.",
              en: "The information was given {{daily}}.",
            },
            {
              ru: "Он оставил дверь *широко* открытой.",
              en: "He left the door {{wide}} open.",
            },
            {
              ru: "Они очень *упорно* трудятся.",
              en: "They work very {{hard}}.",
            },
            {
              ru: "Мы хотим уехать *рано*.",
              en: "We want to leave {{early}}.",
            },
            {
              ru: "Я встречаю тебя *чаще*, чем ее.",
              en: "I meet you {{more often}} than her.",
            },
            {
              ru: "Они купили это *дешевле всего*.",
              en: "They have bought it {{cheapest}}.",
            },
            {
              ru: "Тебе нужно работать *усерднее*.",
              en: "You have to work {{harder}}.",
            },
            {
              ru: "Теперь она поет *более* прекрасно.",
              en: "She sings {{more}} beautifully now.",
            },
            {
              ru: "Этот ребенок читает *хуже* всех остальных.",
              en: "This child reads {{worse}} than all the others.",
            },
            {
              ru: "Лучше курить *меньше*.",
              en: "It is better to smoke {{less}}.",
            },
            {
              ru: "Я не могу *хорошо* это видеть.",
              en: "I can’t see it {{well}}.",
            },
            {
              ru: "Он говорил со мной *по-отечески*.",
              en: "He spoke to me {{in a fatherly manner}}.",
            },
            {
              ru: "Они *дружелюбно* улыбались.",
              en: "They smiled {{in a friendly way}}.",
            },
            {
              ru: "Не смейся *так глупо*!",
              en: "Don’t laugh {{in such a silly way}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые существительные вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "pet", ru: "домашнее животное, любимец" },
            { en: "lamb", ru: "ягненок" },
            { en: "whiskers", ru: "усы (у кошки и т. п.)" },
            { en: "sideburns", ru: "бакенбарды" },
            { en: "kitten", ru: "котенок" },
            { en: "puppy", ru: "щенок" },
            { en: "pigeon", ru: "голубь" },
            { en: "gnat", ru: "комар" },
            { en: "lizard", ru: "ящерица" },
            { en: "blood", ru: "кровь" },
            { en: "drop", ru: "капля" },
            { en: "parrot", ru: "попугай" },
            { en: "panther", ru: "пантера" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите их еще раз, но уже в другом порядке:</p>
        <VocabList
          items={[
            { en: "blood", ru: "кровь" },
            { en: "puppy", ru: "щенок" },
            { en: "pet", ru: "домашнее животное, любимец" },
            { en: "panther", ru: "пантера" },
            { en: "lamb", ru: "ягненок" },
            { en: "drop", ru: "капля" },
            { en: "gnat", ru: "комар" },
            { en: "pigeon", ru: "голубь" },
            { en: "whiskers", ru: "усы (у кошки и т. п.)" },
            { en: "sideburns", ru: "бакенбарды" },
            { en: "parrot", ru: "попугай" },
            { en: "kitten", ru: "котенок" },
            { en: "lizard", ru: "ящерица" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух и
          обратите внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She has to use eye **drops**.",
              ru: "Она должна пользоваться глазными каплями.",
            },
            {
              en: "A **gnat** can keep you awake all night.",
              ru: "Комар может не давать Вам спать всю ночь.",
            },
            {
              en: "What are the **whiskers** of a cat for?",
              ru: "Для чего у кошки усы?",
            },
            {
              en: "He has lost a lot of **blood**.",
              ru: "Он потерял много крови.",
            },
            {
              en: "A **lizard** is a reptile.",
              ru: "Ящерица - это рептилия.",
            },
            {
              en: "They have three **pets** at home.",
              ru: "У них в доме трое домашних животных.",
            },
            {
              en: "Look at those **kittens** playing!",
              ru: "Посмотри, как играют те котята.",
            },
            {
              en: "**Pigeons** can easily find their way home.",
              ru: "Голуби могут легко найти дорогу домой.",
            },
            {
              en: "You can teach a **parrot** to speak.",
              ru: "Ты можешь научить попугая говорить.",
            },
            {
              en: "A **lamb** is a young sheep.",
              ru: "Ягненок - это молодая овца.",
            },
            {
              en: "The **panther** is a member of the cat family.",
              ru: "Пантера - член семейства кошачьих.",
            },
            {
              en: "The children wanted to have both **puppies**.",
              ru: "Дети хотели иметь обоих щенков.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте одно из новых слов в следующие предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Котят еще нельзя забирать у матери-кошки.",
              en: "The {{kittens}} cannot be taken away from their mother cat yet.",
            },
            {
              ru: "Мы видели пять ягнят на лугу.",
              en: "We saw five {{lambs}} in the meadow.",
            },
            {
              ru: "Ужалить тебя могут только самки комаров.",
              en: "It is only the female {{gnats}} that can sting you.",
            },
            {
              ru: "Многие ящерицы живут в тропических странах.",
              en: "Many {{lizards}} live in tropical countries.",
            },
            {
              ru: "Пантера немного похожа на тигра.",
              en: "A {{panther}} resembles a tiger a bit.",
            },
            {
              ru: "Какие домашние животные тебе больше всего нравятся?",
              en: "What {{pets}} do you like most?",
            },
            {
              ru: "Я попросил парикмахера также подстричь мои бакенбарды.",
              en: "I asked the barber to cut my {{sideburns}} too.",
            },
            {
              ru: "У многих попугаев очень красивые расцветки.",
              en: "Many {{parrots}} have very beautiful colours.",
            },
            {
              ru: "(Эти) Щенки еще не открыли глаза.",
              en: "The {{puppies}} have not opened their eyes yet.",
            },
            {
              ru: "Этот голубь обычно возвращается первым.",
              en: "This {{pigeon}} usually returns first.",
            },
            {
              ru: "Упали первые капли дождя.",
              en: "The first {{drops}} of rain have fallen.",
            },
            {
              ru: "Иногда ваша кровь может спасти жизнь другого человека.",
              en: "Sometimes your {{blood}} can save another person’s life.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Некоторые слова в указанных ниже значениях обычно стоят перед существительным:
        </p>
        <p>1) прилагательные, обозначающие материал, из которого сделан предмет:</p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "a **gold** watch", ru: "золотые часы" },
            { en: "a **silver** plate", ru: "серебряная тарелка" },
            { en: "a **wooden** spoon", ru: "деревянная ложка" },
          ]}
        />
        <p>2) а также следующие прилагательные:</p>
        <VocabList
          items={[
            { en: "late", ru: "поздний, опоздавший, умерший" },
            { en: "right", ru: "правый" },
            { en: "left", ru: "левый" },
            { en: "favourite", ru: "любимый" },
            { en: "spare", ru: "запасной" },
            { en: "recent", ru: "недавний" },
            { en: "live", ru: "живой" },
          ]}
        />
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "the **late** Mr. Wright",
              ru: "покойный мистер Райт",
            },
            { en: "my **right** foot", ru: "моя правая нога" },
            { en: "his **left** eye", ru: "его левый глаз" },
            { en: "her **favourite** actor", ru: "ее любимый актер" },
            { en: "a **live** fox", ru: "живая лиса" },
            { en: "a **spare** tyre", ru: "запасная покрышка" },
            {
              en: "a **recent** photograph",
              ru: "недавняя фотография",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Многие двусложные прилагательные образуют степени сравнения при помощи слов{" "}
            <strong>more</strong> и <strong>most</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "stupid　　more stupid　　the most stupid",
              ru: "глупый　　глупее　　самый глупый",
            },
            {
              en: "foolish　　more foolish　　the most foolish",
              ru: "глупый　　более глупый　　самый глупый",
            },
            {
              en: "decent　　more decent　　the most decent",
              ru: "порядочный　　порядочнее　　самый порядочный",
            },
            {
              en: "tired　　more tired　　the most tired",
              ru: "усталый　　более усталый　　самый усталый",
            },
            {
              en: "severe　　more severe　　the most severe",
              ru: "суровый　　суровее　　наиболее суровый",
            },
            {
              en: "sincere　　more sincere　　the most sincere",
              ru: "искренний　　искреннее　　самый искренний",
            },
            {
              en: "profound　　more profound　　the most profound",
              ru: "глубокий (о знаниях и т.д.)　　глубже　　самый глубокий",
            },
          ]}
        />
        <p>
          <em>
            Некоторые двусложные прилагательные также образуют степени сравнения с помощью суффиксов{" "}
            <strong>-er, -est</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "polite　　politer　　politest",
              ru: "вежливый　　вежливее　　самый вежливый",
            },
          ]}
        />
        <p>
          <em>
            Степени сравнения трехсложных прилагательных, образованных от двусложных, образуются
            аналогично:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "unhappy　　unhappier　　unhappiest",
              ru: "несчастный　　несчастнее　　самый несчастный",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Запомните</strong> одно из прилагательных, образующее степени сравнения особым
          образом:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "far　　farther　　farthest",
              ru: "далекий　　более далекий　　самый далекий",
            },
            {
              en: "far　　further　　furthest",
              ru: "дальний　　более дальний　　самый дальний",
            },
          ]}
        />
        <p>
          <strong>Further</strong> означает также <em>дополнительный, еще один</em>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Can we get any **further** information?",
              ru: "Можем ли мы получить дополнительную информацию?",
            },
            {
              en: "There will be a **further** delay.",
              ru: "Будет еще одна задержка.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Формы <strong>elder старший, eldest самый старший</strong> (среди членов семьи: сестер,
            братьев) являются сравнительной и превосходной степенью от <strong>old</strong> и
            часто употребляются, когда речь идет о старшинстве в семье:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "His **elder sister** is a journalist.",
              ru: "Его старшая сестра - журналист.",
            },
            {
              en: "Where does your **eldest brother** live?",
              ru: "Где живет ваш самый старший брат?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Most</strong> употребляется перед прилагательным не только для образования
            превосходной степени, но и со значением <strong>крайне, весьма, очень</strong>. В этом
            случае существительное в ед.ч. употребляется с артиклем <strong>a</strong>, а во мн. ч.
            - без артикля:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That was **a most surprising** incident.",
              ru: "То было очень удивительное происшествие.",
            },
            {
              en: "Those were **most surprising** incidents.",
              ru: "То были весьма удивительные происшествия.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните следующие конструкции, включающие степени сравнения прилагательных:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The **darker** it grew, **the more restless** they became.",
              ru: "Чем темнее становилось, тем беспокойнее они становились.",
            },
            {
              en: "She gets **more impatient** because there is not much time left.",
              ru: "Она становится нетерпеливее, так как остается немного времени.",
            },
            { en: "**So much the better**.", ru: "Тем лучше." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите данные ниже предложения. Проверьте, усвоили ли вы грамматический материал.
          Пользуйтесь красным фильтром:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Его старшая сестра живет в Швеции.",
              en: "{{His elder sister lives in Sweden.}}",
            },
            {
              ru: "Это был самый скучный фильм, который я когда-либо видел.",
              en: "{{That was the most boring film I’ve ever seen.}}",
            },
            { ru: "Я не могу работать дальше.", en: "{{I can’t work any further.}}" },
            {
              ru: "Ее любимый писатель - Хемингуэй.",
              en: "{{Her favourite writer is Hemingway.}}",
            },
            {
              ru: "Чем больше у него было, тем больше он хотел иметь.",
              en: "{{The more he had, the more he wanted to have.}}",
            },
            { ru: "Это в высшей степени полезная книга.", en: "{{It’s a most useful book.}}" },
            {
              ru: "Она говорит, что она самая несчастная девушка в мире.",
              en: "{{She says she is the unhappiest girl in the world.}}",
            },
            {
              ru: "Новости по радио более свежие, чем в газетах.",
              en: "{{The news on the radio is more recent than that in the newspapers.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И еще одна группа новых слов. Читайте их, как обычно, вслух:</p>
        <VocabList
          items={[
            { en: "alert", ru: "тревога, настороженный" },
            { en: "to swoop down on", ru: "устремляться вниз, (на)падать" },
            { en: "constantly", ru: "постоянно" },
            { en: "to growl", ru: "рычать, ворчать" },
            { en: "playful", ru: "игривый" },
            { en: "to meow", ru: "мяукать" },
            { en: "to mew", ru: "тихо мяукать (особенно о котятах)" },
            { en: "seldom", ru: "редко" },
            { en: "to purr", ru: "мурлыкать" },
            { en: "cold-blooded", ru: "хладнокровный" },
            { en: "to lick", ru: "лизать" },
            { en: "stagnant", ru: "стоячий, инертный" },
            { en: "to wag", ru: "вилять (хвостом)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите вслух и проанализируйте
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The cat lay **purring** on the armchair.",
              ru: "Кошка лежала, мурлыкая, в кресле.",
            },
            {
              en: "Kittens are very **playful**.",
              ru: "Котята очень игривы.",
            },
            {
              en: "The dog **growled** when it heard a sound.",
              ru: "Собака зарычала, когда услышала звук.",
            },
            {
              en: "Reptiles are **cold-blooded** animals.",
              ru: "Рептилии - холоднокровные животные.",
            },
            {
              en: "The dog followed me, **wagging** its tail.",
              ru: "Виляя хвостом, собака последовала за мной.",
            },
            {
              en: "We **seldom** have breakfast before seven.",
              ru: "Мы редко завтракаем до семи.",
            },
            {
              en: "The eagle **swooped down** on the rabbit.",
              ru: "Орел устремился вниз на кролика.",
            },
            {
              en: "Gnats are abundant near **stagnant** water.",
              ru: "Комаров много возле стоячей воды.",
            },
            {
              en: "The cat sat **licking** its forelegs.",
              ru: "Кошка сидела, облизывая передние лапы.",
            },
            {
              en: "We **constantly** watched the wolves.",
              ru: "Мы постоянно наблюдали за волками.",
            },
            {
              en: "The cats **meowed** because they were hungry.",
              ru: "Кошки мяукали, потому что были голодны.",
            },
            {
              en: "Wild animals are always **alert**.",
              ru: "Дикие животные всегда настороже.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Заполните пропуски в английских предложениях. Пользуясь красным фильтром, проверьте себя:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Она игривый ребенок.", en: "She is a {{playful}} child." },
            {
              ru: "Наши истребители устремились вниз на вражеские бомбардировщики.",
              en: "Our fighters {{swooped}} down on the enemy bombers.",
            },
            {
              ru: "Он хладнокровно убил человека.",
              en: "He killed the man in a {{cold-blooded}} way.",
            },
            {
              ru: "Их собака всегда рычит на котов.",
              en: "Their dog always {{growls}} at cats.",
            },
            {
              ru: "Кошка побежала к своим тихо мяукающим котятам.",
              en: "The cat ran to her {{mewing}} kittens.",
            },
            {
              ru: "Она постоянно осознавала их присутствие.",
              en: "She was {{constantly}} aware of their presence.",
            },
            {
              ru: "Коты мурлыкают, когда они довольны.",
              en: "Cats {{purr}} when they are content.",
            },
            {
              ru: "Вы должны быть настороже ночью и днем.",
              en: "You have to be {{alert}} night and day.",
            },
            {
              ru: "Собаки дружелюбно виляли хвостами.",
              en: "The dogs {{wagged}} their tails in a friendly way.",
            },
            {
              ru: "Застоявшаяся вода иногда дурно пахнет.",
              en: "{{Stagnant}} water sometimes smells bad.",
            },
            {
              ru: "Коты облизывали друг друга.",
              en: "The cats were {{licking}} each other.",
            },
            {
              ru: "Тигры редко нападают на человека.",
              en: "Tigers seldom attack {{human beings}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Многие прилагательные могут выступать в роли существительных, обозначая класс или
          категорию людей, обладающих определенным качеством. В этой функции прилагательные всегда
          употребляются с определенным артиклем:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "How can we help **the injured**?",
              ru: "Как мы можем помочь раненым?",
            },
            {
              en: "**The poor** will be given warm clothes.",
              ru: "Бедным будет роздана теплая одежда.",
            },
          ]}
        />
        <p>
          Но если речь идет о конкретном лице, то прилагательное употребляется в сочетании с
          существительным в роли его определения:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**The injured woman** was taken to hospital.",
              ru: "Раненую женщину отвезли в больницу.",
            },
            {
              en: "We gave some money to **those poor people**.",
              ru: "Мы дали немного денег тем бедным людям.",
            },
          ]}
        />
        <p>Исключения:</p>
        <VocabList
          items={[
            { en: "the unknown", ru: "неизвестный (предмет или человек)" },
            { en: "the accused", ru: "обвиняемый (один или несколько человек)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Когда речь идет об отдельных вещах и предметах, после прилагательного часто ставят
            существительное, например <strong>thing вещь, предмет</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**The strange thing** is that he has not returned.",
              ru: "Странно то, что он не вернулся.",
            },
            {
              en: "That was **the only thing** they had forgotten.",
              ru: "То было единственное, о чем они забыли.",
            },
            {
              en: "What is **the most important part** of it?",
              ru: "Какая самая важная часть этого?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Слова <strong>later, latest</strong> обозначают отношения во времени. Обратите внимание на
          их значение в предложениях:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I said I could not go by a **later** train.",
              ru: "Я сказал, что не могу ехать более поздним поездом.",
            },
            {
              en: "Have you heard about the **latest** discovery?",
              ru: "Вы слышали о последнем открытии?",
            },
          ]}
        />
        <p>
          Слово <strong>last</strong> может означать <em>последний по порядку</em> или <em>прошлый</em>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He was the **last** to leave.",
              ru: "Он ушел последним.",
            },
            {
              en: "The **last** match will be played tomorrow.",
              ru: "Последний матч будет сыгран завтра.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Обратите внимание на слова <strong>last</strong> и <strong>latest</strong>. Оба они
            переводятся как <strong>последний</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "last", ru: "последний по порядку" },
            { en: "latest", ru: "последний по времени" },
          ]}
        />
        <p>
          <em>А вот два слова для обозначения первого и второго из ранее упомянутых:</em>
        </p>
        <VocabList items={[{ en: "the former", ru: "первый (из двух, о ком шла речь)" }]} />
        <p>
          <em>
            Но если упоминались два лица или предмета, то <strong>former</strong> означает первое
            лицо, о котором шла речь.
          </em>
        </p>
        <VocabList items={[{ en: "the latter", ru: "второй (тот, о ком шла речь)" }]} />
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We could ask **John** and **Henry**, but **the former** is ill and **the latter** has no time.",
              ru: "Мы могли бы попросить Джона и Генри, но первый болен, а у второго нет времени.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Если прилагательное оканчивается на <strong>-ic</strong>, то наречие от него образуется с
          помощью суффикса <strong>-ally</strong>, например: automatic - automatically и т.д.:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The door is opened **electrically**.",
              ru: "Дверь открывается электрически.",
            },
            {
              en: "Things have **drastically** changed.",
              ru: "Все изменилось коренным образом.",
            },
          ]}
        />
        <p>
          Исключение: <strong>publicly</strong> <em>публично</em>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The measure was **publicly** announced.",
              ru: "Об этой мере было объявлено публично.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Наречие <strong>impossibly невероятно</strong>, образованное от прилагательного{" "}
            <strong>impossible невероятный</strong>, является обстоятельством степени по отношению к
            следующему за ним прилагательному или наречию:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He is **impossibly stupid**.",
              ru: "Он невероятно туп. (туп (как? в какой степени?) невероятно)",
            },
          ]}
        />
        <p>
          <em>
            В сочетании с глаголом употребляется форма <strong>not possibly</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We **cannot possibly tell** you.",
              ru: "Мы никак не можем Вам сказать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Словосочетание <strong>with difficulty с трудом</strong> - обстоятельственный оборот со значением, близким к
            прилагательного <strong>difficult трудный</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In the dark he saw them **with difficulty**.",
              ru: "В темноте он увидел их с трудом.",
            },
          ]}
        />
      </Group>
      <Group>
        <div>
          <p>
            Наречия на{" "}
            <strong>-ly</strong> иногда отличаются по значению от соответствующих форм без этого суффикса:
          </p>
          <VocabList
            items={[
              { en: "lately", ru: "недавно, в последнее время" },
              { en: "hardly", ru: "едва ли" },
              { en: "widely", ru: "широко; значительно (при сравнении)" },
              { en: "closely", ru: "внимательно" },
              { en: "nearly", ru: "почти, чуть не" },
            ]}
          />
        </div>
        <p>Приведем примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We haven’t seen her **lately**.",
              ru: "Мы ее не видели в последнее время.",
            },
            {
              en: "I can **hardly** believe it is true.",
              ru: "Мне едва ли верится, что это - правда.",
            },
            {
              en: "They have **widely** different jobs.",
              ru: "У них совершенно разные работы.",
            },
            {
              en: "We will watch them **closely**.",
              ru: "Мы будем за ними внимательно наблюдать.",
            },
            {
              en: "He **nearly** fell from his chair.",
              ru: "Он чуть не (почти) упал со стула.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Следующее упражнение систематизирует весь материал, изученный в первой части данного
          урока. Вставьте в данные предложения пропущенные прилагательные и наречия:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В своей комнате он нашел *живую* змею.",
              en: "He has found a {{live}} snake in his room.",
            },
            {
              ru: "Это *чрезвычайно глупое* изобретение.",
              en: "This is a {{most foolish}} invention.",
            },
            {
              ru: "Пока это была *самая суровая* зима.",
              en: "It was the {{most severe}} winter so far.",
            },
            {
              ru: "Это часть страны, *наиболее* неблагоприятная для здоровья.",
              en: "It is the {{unhealthiest}} part of the country.",
            },
            {
              ru: "Она *самый вежливый* ребенок.",
              en: "She is the {{politest}} child.",
            },
            {
              ru: "Какая из книг *самая волнующая*?",
              en: "Which of the books is the {{most exciting}}?",
            },
            {
              ru: "Он был в *самой дальней* части сада.",
              en: "He was in the {{farthest}} part of the garden.",
            },
            {
              ru: "Были ли *ещё* землетрясения?",
              en: "Were there any {{further}} earthquakes?",
            },
            {
              ru: "Как зовут их *старшего* сына?",
              en: "What is their {{eldest}} son’s name?",
            },
            {
              ru: "*Чем богаче* он становился, *тем меньше* тратил.",
              en: "The richer he grew, {{the less}} he spent.",
            },
            {
              ru: "Он был *еще более удивлен*, так как он уже заплатил.",
              en: "He was {{even more surprised}} because he had already paid.",
            },
            {
              ru: "*Богатых* не волнует цена.",
              en: "The {{rich}} don’t care about price.",
            },
            {
              ru: "*Неквалифицированный* человек не мог найти работу.",
              en: "The {{unskilled man}} could not find a job.",
            },
            {
              ru: "*Самое худшее* в этой стране - это климат.",
              en: "The {{worst thing}} in this country is the climate.",
            },
            {
              ru: "Это *последнее* расписание?",
              en: "Is this the {{latest}} time-table?",
            },
            {
              ru: "*Первая* слишком дорогая, а *вторая* недостаточно быстрая.",
              en: "The {{former}} is too expensive and the {{latter}} is not fast enough.",
            },
            {
              ru: "Не будь таким *невероятно* мрачным!",
              en: "Don’t be so {{impossibly}} gloomy!",
            },
            {
              ru: "Он *никак* не мог быть вовремя.",
              en: "He could {{not possibly}} be in time.",
            },
            {
              ru: "Он *с трудом* ходил.",
              en: "He walked {{with difficulty}}.",
            },
            {
              ru: "Вы летали *в последнее время*?",
              en: "Have you flown {{lately}}?",
            },
            {
              ru: "Я *чуть* не сел не на тот автобус.",
              en: "I {{nearly}} took the wrong bus.",
            },
            {
              ru: "Он *почти не* знал, где находился.",
              en: "He {{hardly}} knew where he was.",
            },
            {
              ru: "Это было *коренным образом* изменено.",
              en: "It has been {{drastically}} changed.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие цепочки слов, работая над произношением гласных:</p>
        <p>
          lamb — and — gnat — fat — panther
          <br />
          growl — brown — sound — out — cloud
          <br />
          mew — new — you — grew — knew
          <br />
          lick — kitten — lizard — pigeon — whiskers
        </p>
      </Group>
    </>
  );
}
