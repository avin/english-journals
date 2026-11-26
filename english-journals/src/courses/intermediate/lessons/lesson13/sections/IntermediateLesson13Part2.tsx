import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson13Part2() {
  return (
    <>
      <h2>УРОК 13 ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="А">
        <Group>
          <p>Употребите в английских предложениях одно из слов:</p>
          <p>
            1. arm　2. knee　3. toes　4. nails　5. fingers　6. belly　7. chest　8. elbow　9.
            wrist　10. wrist-watch　11. back　12. shoulders.
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Не наступай мне на пальцы (ног).",
                en: "Don’t stand on my {{toes}}.",
              },
              {
                ru: "Мои пальцы такие холодные, что я не могу писать.",
                en: "My {{fingers}} are so cold that I can’t write.",
              },
              {
                ru: "Он лежал на спине, глядя в небо.",
                en: "He was lying on his {{back}} looking at the sky.",
              },
              {
                ru: "Твои ногти отросли слишком длинными.",
                en: "Your {{nails}} have grown too long.",
              },
              {
                ru: "Она купила новые наручные часы.",
                en: "She has bought a new {{wrist-watch}}.",
              },
              {
                ru: "Ребенок сидел на плечах отца.",
                en: "The child was sitting on their father’s {{shoulders}}.",
              },
              {
                ru: "Доктор что-то услышал в моей грудной клетке.",
                en: "The doctor heard something in my {{chest}}.",
              },
              {
                ru: "Она взяла ребенка на руки.",
                en: "She took her baby in her {{arms}}.",
              },
              {
                ru: "Она положила одеяло себе на колени.",
                en: "She put a blanket over her {{knees}}.",
              },
              {
                ru: "На рукаве в районе локтя-дыра.",
                en: "There is a hole in the sleeve at the {{elbow}}.",
              },
              {
                ru: "Он был человеком с огромным животом.",
                en: "He was a man with an enormous {{belly}}.",
              },
              {
                ru: "У того докера очень широкие запястья.",
                en: "That docker has very thick {{wrists}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Для повторения употребите в английских предложениях знакомые Вам слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Зачем ты это сделал?", en: "{{Why}} have you done that?" },
              {
                ru: "В тот день выпало всего немного снега.",
                en: "Only a little snow {{fell}} that day.",
              },
              {
                ru: "Мы ушли, потому что мы не могли больше ждать.",
                en: "We left {{because}} we could no longer wait.",
              },
              {
                ru: "Ты успел на последний поезд?",
                en: "Did you {{catch}} the last train?",
              },
              {
                ru: "Электрогитары дорогие.",
                en: "{{Electric}} guitars are expensive.",
              },
              {
                ru: "Они построили это перед войной.",
                en: "They {{built}} it before the war.",
              },
              { ru: "Ты выглядишь уставшим.", en: "You look very {{tired}}." },
              {
                ru: "Это началось пять минут спустя.",
                en: "It {{began}} five minutes later.",
              },
              {
                ru: "Большинству детей нравятся сладости.",
                en: "Most children like {{sweet}} things.",
              },
              {
                ru: "Со вчерашнего дня она почувствовала себя лучше.",
                en: "She has {{felt}} better since yesterday.",
              },
              {
                ru: "Это - единственная возможность, которую ты получишь.",
                en: "This is the {{only}} opportunity you have.",
              },
              { ru: "Это ужасно на вкус.", en: "It {{tastes}} horrible." },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В грамматическом упражнении повторим слова «much, many, little, few, a lot», а также их
          сравнительную степень.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Сколько групп будут выступать здесь?",
              en: "{{How many groups will perform here?}}",
            },
            {
              ru: "Людей больше, чем в прошлом году.",
              en: "{{There are more people than last year.}}",
            },
            {
              ru: "Они переписали большинство пластинок.",
              en: "{{They have rerecorded most of the records.}}",
            },
            {
              ru: "Ты положил в него слишком много соли.",
              en: "{{You have put too much salt on it.}}",
            },
            { ru: "Завтра будет ещё дождь.", en: "{{More rain will fall tomorrow.}}" },
            {
              ru: "То-область, в которой каждый год больше всего снега.",
              en: "{{That is the region with the most snow every year.}}",
            },
            {
              ru: "Они используют много удобрения.",
              en: "{{They use a lot of fertiliser.}}",
            },
            {
              ru: "За окном мы видели много птиц.",
              en: "{{We saw a lot of birds outside our window.}}",
            },
            {
              ru: "Мало людей помнят те времена.",
              en: "{{Few people remember those times.}}",
            },
            {
              ru: "Всё меньше и меньше людей в этой стране читают книги.",
              en: "{{Fewer and fewer people in this country read books.}}",
            },
            {
              ru: "Она вызвала меньше всего происшествий.",
              en: "{{She caused the fewest accidents.}}",
            },
            {
              ru: "Для этого нужно только немного денег.",
              en: "{{Only a little money is needed for it.}}",
            },
            {
              ru: "Чем меньше ты об этом слышишь, тем лучше.",
              en: "{{The less you hear about it the better.}}",
            },
            {
              ru: "На той дороге ты встретишь меньше всего движения.",
              en: "{{On that route you will meet the least traffic.}}",
            },
            {
              ru: "Осталось мало зеленых листьев.",
              en: "{{There are few green leaves left.}}",
            },
            {
              ru: "В этих магазинах все так же мало мяса?",
              en: "{{Is there still so little meat in the shops?}}",
            },
            {
              ru: "Он продал меньше всего усилителей.",
              en: "{{He sold the fewest amplifiers.}}",
            },
            {
              ru: "Это займет меньше времени, чем ты думаешь.",
              en: "{{It will take less time than you think.}}",
            },
            {
              ru: "Многие офисы сегодня закрыты.",
              en: "{{Many offices are closed today.}}",
            },
            {
              ru: "На той неделе был достигнут незначительный прогресс.",
              en: "{{Little progress was made that week.}}",
            },
            { ru: "Лучше есть меньше.", en: "{{It is better to eat less.}}" },
            {
              ru: "Теперь всё больше и больше людей покупают переносные телевизоры.",
              en: "{{More and more people buy portable television sets now.}}",
            },
            {
              ru: "Этот громкоговоритель стоит меньше всего.",
              en: "{{This loudspeaker costs the least.}}",
            },
            {
              ru: "Этот мальчик делает меньше ошибок.",
              en: "{{The boy makes fewer mistakes.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомимся с новыми существительными. Прочитайте их внимательно вслух:</p>
        <VocabList
          items={[
            { en: "DJ (disc jockey)", ru: "диск-жокей" },
            { en: "disco", ru: "дискотека" },
            { en: "record-shop", ru: "магазин грампластинок" },
            { en: "melody", ru: "мелодия" },
            { en: "performance", ru: "выступление" },
            { en: "fan", ru: "поклонник, фан" },
            { en: "single", ru: "сингл, одинокий" },
            { en: "pop festival", ru: "фестиваль поп-музыки" },
            { en: "lyrics", ru: "текст песни" },
            { en: "tune", ru: "мелодия, мотив" },
            { en: "piano", ru: "пианино" },
            { en: "composer", ru: "композитор" },
          ]}
        />
      </Group>
      <Group>
        <p>Для лучшего запоминания повторим в другом порядке:</p>
        <VocabList
          items={[
            { en: "single", ru: "сингл, одинокий" },
            { en: "tune", ru: "мелодия, мотив" },
            { en: "record-shop", ru: "магазин грампластинок" },
            { en: "composer", ru: "композитор" },
            { en: "DJ (disc jockey)", ru: "диск-жокей" },
            { en: "piano", ru: "пианино" },
            { en: "melody", ru: "мелодия" },
            { en: "disco", ru: "дискотека" },
            { en: "lyrics", ru: "текст песни" },
            { en: "performance", ru: "выступление" },
            { en: "fan", ru: "поклонник, фан" },
            { en: "pop festival", ru: "фестиваль поп-музыки" },
          ]}
        />
      </Group>
      <Group>
        <p>Просим еще раз прочитать английские предложения, в которых употреблены новые слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have heard that tune before.",
              ru: "Я слышал эту мелодию раньше.",
            },
            {
              en: "He buys all his records at that record-shop.",
              ru: "Все свои пластинки он покупает в том магазине грампластинок.",
            },
            { en: "It was a great performance.", ru: "Это было отличное выступление." },
            {
              en: "There will be a pop festival on the third of May.",
              ru: "Третьего мая будет фестиваль поп-музыки.",
            },
            { en: "I am not a fan of that group.", ru: "Я не поклонник той группы." },
            {
              en: "The DJ announces and plays the records.",
              ru: "Диск-жокей объявляет и проигрывает пластинки.",
            },
            {
              en: "The disco was crowded as usual.",
              ru: "Дискотека была, как всегда, переполнена.",
            },
            {
              en: "Can you remember the lyrics of that song?",
              ru: "Ты помнишь слова той песни?",
            },
            {
              en: "That melody is not easy to play.",
              ru: "Ту мелодию нелегко сыграть.",
            },
            { en: "Do you ever buy singles?", ru: "Ты когда-нибудь покупаешь синглы?" },
            {
              en: "She learnt to play the piano at the age of five.",
              ru: "Она научилась играть на пианино в пятилетнем возрасте.",
            },
            {
              en: "He is one of the greatest composers.",
              ru: "Он-один из величайших композиторов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к упражнению, в котором нужно заполнить пропуски в английских предложениях.
          Помните о произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Диск-жокей объявил последнюю пластинку.",
              en: "The {{DJ}} announced the last record.",
            },
            {
              ru: "Фестиваль поп-музыки длился три дня.",
              en: "The {{pop-festival}} lasted three days.",
            },
            {
              ru: "Тот композитор жил в восемнадцатом веке.",
              en: "That {{composer}} lived in the eighteenth century.",
            },
            {
              ru: "Я собираюсь продать все свои старые синглы.",
              en: "I’m going to sell all my old {{singles}}.",
            },
            {
              ru: "Та мелодия была популярна 20 лет назад.",
              en: "That {{tune}} was popular twenty years ago.",
            },
            {
              ru: "Тысячи поклонников были разочарованы.",
              en: "Thousands of {{fans}} were disappointed.",
            },
            {
              ru: "В этом городе несколько магазинов грампластинок.",
              en: "There are several {{record-shops}} in the town.",
            },
            {
              ru: "Пианино-это тяжелый инструмент.",
              en: "A {{piano}} is a heavy instrument.",
            },
            {
              ru: "Это-слова их последней песни.",
              en: "These are the {{lyrics}} of their last song.",
            },
            {
              ru: "Это звучит, как классическая мелодия.",
              en: "It sounds like a classical {{melody}}.",
            },
            {
              ru: "Мы ходим на дискотеку каждый субботний вечер.",
              en: "We go to a {{disco}} every Saturday night.",
            },
            {
              ru: "Она собирается купить билеты на их следующее представление.",
              en: "She is going to buy tickets for their next {{performance}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомимся с новой порцией слов, читаем их выразительно вслух:</p>
        <VocabList
          items={[
            { en: "relatively", ru: "относительно" },
            { en: "to scream", ru: "кричать" },
            { en: "obscure", ru: "туманный, мрачный, облачный, неясный" },
            { en: "to compose", ru: "сочинять" },
            { en: "out of tune", ru: "фальшиво" },
            { en: "to faint", ru: "терять сознание" },
            { en: "melodious", ru: "мелодичный" },
            { en: "colourful", ru: "цветной, яркий" },
            { en: "to adapt", ru: "адаптировать(ся), упрощать, аранжировать" },
            { en: "immortal", ru: "бессмертный" },
            { en: "to replace", ru: "заменять" },
          ]}
        />
      </Group>
      <Group>
        <p>В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You are singing out of tune.", ru: "Ты поешь фальшиво." },
            {
              en: "The lyrics are very obscure to me.",
              ru: "Те слова мне очень непонятны.",
            },
            {
              en: "Dozens of fans fainted.",
              ru: "Десятки поклонников теряли сознание.",
            },
            {
              en: "Who will replace their sick drummer?",
              ru: "Кто заменит их барабанщика, который болен?",
            },
            {
              en: "You will find a lot of screaming teenagers there.",
              ru: "Там вы найдете много кричащих подростков.",
            },
            { en: "By whom was it composed?", ru: "Кем это было написано (сочинено)?" },
            {
              en: "Music written by them is immortal.",
              ru: "Музыка, написанная ими,- бессмертна.",
            },
            {
              en: "Singles are relatively expensive.",
              ru: "Синглы относительно дорогие.",
            },
            {
              en: "She has a very melodious voice.",
              ru: "У неё очень мелодичный голос.",
            },
            {
              en: "It has been adapted for a large orchestra.",
              ru: "Это было адаптировано для большого оркестра.",
            },
            {
              en: "She likes wearing colourful clothes.",
              ru: "Ей нравится носить яркую одежду.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В следующих предложениях заполните пропуски новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ему было трудно адаптироваться на новой работе.",
              en: "It was difficult for him to {{adapt}} to his new job.",
            },
            {
              ru: "После того, как его ударили, он лежал на земле и кричал.",
              en: "After being hit he lay {{screaming}} on the ground.",
            },
            {
              ru: "Эту деталь нужно заменить.",
              en: "This component has to be {{replaced}}.",
            },
            {
              ru: "Разве ты не слышишь-это пианино расстроено?",
              en: "Can’t you hear this piano is {{out of tune}}?",
            },
            {
              ru: "Эта музыка не очень мелодична, не правда ли?",
              en: "This music is not very {{melodious}}, is it?",
            },
            {
              ru: "Ту песню сочинил их гитарист.",
              en: "That song was {{composed}} by their guitarist.",
            },
            {
              ru: "Красочная толпа пришла посмотреть на их выступление.",
              en: "A {{colourful}} crowd came to see their performance.",
            },
            {
              ru: "В прошлом году он вступил в малоизвестную группу.",
              en: "He joined an {{obscure}} group last year.",
            },
            {
              ru: "Ты, как и я, знаешь, что мы не бессмертны.",
              en: "You know as well as I do that we’re not {{immortal}}.",
            },
            {
              ru: "Достать билеты относительно легко.",
              en: "It is {{relatively}} easy to get tickets.",
            },
            {
              ru: "Они потеряли сознание, когда увидели всю ту кровь.",
              en: "They {{fainted}} when they saw all that blood.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В грамматической части поговорим об употреблении известных Вам модальных глаголов, а также
          изучим новый глагол, обозначающий обязанность.
        </p>
        <p>
          <em>Модальный глагол «must» в простом настоящем времени выражает:</em>
        </p>
        <p>
          <em>1. Команду, приказ:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You must give it back!", ru: "Ты должен это отдать обратно!" },
            { en: "You must leave now!", ru: "Теперь ты должен уйти!" },
          ]}
        />
        <p>
          <em>2. Что-то, что необходимо или неизбежно:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He must be careful not to say too much.",
              ru: "Он должен быть осторожен и не говорить слишком много.",
            },
            {
              en: "They must leave now if they want to catch that train.",
              ru: "Если они хотят успеть на тот поезд, они должны уйти сейчас.",
            },
            { en: "All people must die.", ru: "Все люди должны умереть." },
          ]}
        />
        <p>
          <em>3. Настойчивое намерение:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I must know what happened there.",
              ru: "Я должен знать, что там случилось.",
            },
            {
              en: "I must get what I have a right to.",
              ru: "Я должен получить то, на что имею право.",
            },
          ]}
        />
        <p>
          <em>4. То, что считается очевидным, безусловным:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It must be clear to everybody that I could not do anything else.",
              ru: "Это должно быть понятно каждому, что я не смог больше ничего сделать.",
            },
            { en: "They must be there now.", ru: "Они сейчас должны быть там." },
          ]}
        />
        <p>
          <em>5. Эмоции, обычно злость и раздражение:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Must you be late again?", ru: "Тебе опять нужно было опоздать?" },
            {
              en: "Of course you must ask a stupid question like that.",
              ru: "Конечно, тебе просто необходимо задавать такие глупые вопросы.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>В следующих предложениях «must» употребляется в косвенной речи:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He said that I must give it back.",
              ru: "Он сказал, что я должен вернуть это.",
            },
            {
              en: "He told me he must be careful not to say too much.",
              ru: "Он сказал мне, что должен быть осторожным, чтобы не сказать слишком много.",
            },
            {
              en: "They said they must leave to catch the train.",
              ru: "Они сказали, что им нужно уходить, чтобы успеть на поезд.",
            },
            {
              en: "She told us that she must know where her son went every night.",
              ru: "Она сказала нам, что должна знать, куда ее сын ходит каждую ночь.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В простом прошедшем или совершенном времени для выражения необходимого или неизбежного
            действия используется конструкция «to have to» вместо «must»:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We will have to be very careful not to say too much.",
              ru: "Нам нужно будет быть очень осторожными, чтобы не сказать слишком много.",
            },
            {
              en: "He has always had to walk.",
              ru: "Ему всегда приходилось ходить пешком.",
            },
            {
              en: "Will she have to stay till we have finished?",
              ru: "Ей придется остаться, пока мы закончим?",
            },
            {
              en: "They had to sell their house last month.",
              ru: "Им пришлось продать дом в прошлом месяце.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Соответствующая форма глагола «to have to» также может употребляться в косвенной речи.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He told me he had to feed the cows first.",
              ru: "Он сказал мне, что сначала должен накормить коров.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>«Must not» обозначает запрещение. Сокращенная форма-«mustn’t». Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You must not walk on the grass.", ru: "Не ходите по траве." },
            { en: "You must not smoke here.", ru: "Не курите здесь." },
            {
              en: "He must not be admitted without a ticket.",
              ru: "Его нельзя пускать без билета.",
            },
            {
              en: "They mustn’t enter the room yet.",
              ru: "Им ещё нельзя входить в комнату.",
            },
          ]}
        />
        <p>
          <em>
            Просим запомнить, что «must not» выражает запрет; отсутствие необходимости передается выражением
            «do not have to».
          </em>
        </p>
        <p>
          <em>Предложения, начинающиеся с «You must not» можно переводить «нельзя» или «не».</em>
        </p>
      </Group>
      <Group>
        <p>Модальный глагол «ought to» обозначает:</p>
        <p>1. моральный долг, то, что положено делать:</p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "He ought to help them.", ru: "Он должен им помочь." }]}
        />
        <p>2. предположение:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Go and ask him, he ought to know.",
              ru: "Иди и спроси у него-он должен знать.",
            },
            {
              en: "It oughtn’t to be too expensive to repair it.",
              ru: "Ремонт, должно быть, не будет слишком дорогим.",
            },
          ]}
        />
        <p>Глагол «ought to» переводите «следует».</p>
      </Group>
      <Group>
        <p>Следующее упражнение содержит весь материал данного урока. Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они могут уехать из страны, если хотят.",
              en: "{{They may leave the country if they want to.}}",
            },
            {
              ru: "Можно мне положить это на стол?",
              en: "{{May I put it on the table?}}",
            },
            { ru: "Он может это забыть.", en: "{{He may forget about it.}}" },
            {
              ru: "Возможно, они купят это по дороге домой.",
              en: "{{They may buy it on their way home.}}",
            },
            {
              ru: "Ей разрешено читать все письма.",
              en: "{{She is allowed to read all the letters.}}",
            },
            {
              ru: "Детям разрешат смотреть эту программу.",
              en: "{{The children will be allowed to watch the programme.}}",
            },
            {
              ru: "Тебе не позволят делать это.",
              en: "{{You won’t be permitted to do that.}}",
            },
            {
              ru: "Он бы пришел, если бы ему разрешили.",
              en: "{{He would have come if he had been permitted to.}}",
            },
            {
              ru: "Она сказала, что, возможно, она уйдет рано.",
              en: "{{She said she might leave early.}}",
            },
            {
              ru: "Возможно, я бы это и нашел, если бы хорошенько постарался.",
              en: "{{I might find it if I tried very hard.}}",
            },
            {
              ru: "Возможно, у тебя и получится, если всё пойдёт хорошо.",
              en: "{{You might succeed if everything goes well.}}",
            },
            { ru: "Ты должен прийти со мной.", en: "{{You must come with me.}}" },
            {
              ru: "Он должен сделать всё, что может, чтобы это остановить.",
              en: "{{He must do all he can to stop it.}}",
            },
            {
              ru: "Я должен иметь ещё одну возможность.",
              en: "{{I must have another opportunity.}}",
            },
            {
              ru: "Я чувствовал, что-то, должно быть не так.",
              en: "{{I felt there must be something wrong.}}",
            },
            {
              ru: "Я должен был быть там каждое утро в 8.",
              en: "{{I had to be there at eight every morning.}}",
            },
            {
              ru: "Нам придётся заплатить до субботы?",
              en: "{{Will we have to pay before Saturday?}}",
            },
            {
              ru: "Нам ещё не приходилось занимать денег.",
              en: "{{We haven’t had to borrow money so far.}}",
            },
            {
              ru: "Ты не должен брать это домой.",
              en: "{{You must not take it home.}}",
            },
            {
              ru: "Он должен был бы это знать лучше.",
              en: "{{He ought to know better.}}",
            },
            {
              ru: "Найти его не должно представлять труда.",
              en: "{{It oughtn’t to be hard to find him.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заканчиваем урок упражнением на произношение. Прочитаем вслух слова с одинаковыми
          гласными:
        </p>
        <p>
          vocal — compose — open — sold — those
          <br />
          popular — musician — usual — queue — used
          <br />
          fan — classical — adapt — can — piano
          <br />
          beat — release — scream — zebra — beast
        </p>
      </Group>
    </>
  );
}
