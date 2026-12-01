import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson29Part1() {
  return (
    <>
      <h2>УРОК 29. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Вначале повторим слова, которые обозначают периоды и интервалы времени.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения одним из следующих слов: 1. season　2. moment　3.
            midnight　4. noon　5. fortnight　6. weekday　7. leap year　8. century　9. the day before
            yesterday　10. the day after tomorrow　11. past　12. future
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Она никогда не ходит в ресторан в рабочие дни.",
                en: "She never goes out to a restaurant on a {{weekday}}.",
              },
              {
                ru: "Подождите минутку, пожалуйста.",
                en: "Wait a {{moment}}, please.",
              },
              {
                ru: "Зима - самое холодное время года.",
                en: "Winter is the coldest {{season}}.",
              },
              {
                ru: "(Этот) Город был разрушен в X веке.",
                en: "The city was destroyed in the 10th {{century}}.",
              },
              {
                ru: "Я купил это позавчера.",
                en: "I bought it {{the day before yesterday}}.",
              },
              {
                ru: "Солнце достигает своей наивысшей точки на небе в солнечный полдень.",
                en: "The Sun reaches its highest point in the sky at solar {{noon}}.",
              },
              {
                ru: "Встреча состоится послезавтра.",
                en: "The meeting will be {{the day after tomorrow}}.",
              },
              {
                ru: "Новый год начинается в полночь.",
                en: "The new year begins at {{midnight}}.",
              },
              {
                ru: "Мы многому учимся на наших прошлых ошибках (*досл.:* ошибках прошлого).",
                en: "We learn much from our mistakes in the {{past}}.",
              },
              {
                ru: "Через две недели начинается наш отпуск.",
                en: "Our holidays start in a {{fortnight}}.",
              },
              {
                ru: "Високосный год имеет один дополнительный день.",
                en: "A {{leap year}} has one extra day.",
              },
              {
                ru: "Мы не знаем, что принесет нам будущее.",
                en: "We don’t know what the {{future}} will bring us.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Дополните английские предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Однажды ты поверишь мне.", en: "{{One day}} you’ll believe me." },
              {
                ru: "Не было времени, чтобы хоронить мертвых.",
                en: "There was no time to {{bury}} the dead.",
              },
              {
                ru: "Я всегда встаю в 7 часов утра.",
                en: "I always get up at 7 {{a.m}}.",
              },
              {
                ru: "Он вышел на пенсию недавно.",
                en: "He retired from his job {{recently}}.",
              },
              {
                ru: "Можешь ли ты описать, что чувствуешь?",
                en: "Can you {{describe}} what you feel?",
              },
              {
                ru: "Сегодня солнце зайдет в 20.30.",
                en: "The sun will set today at 8.30 {{p.m}}.",
              },
              {
                ru: "Казалось, ничего серьезного нет.",
                en: "It {{appeared}} to be nothing serious.",
              },
              {
                ru: "Раньше много вещей нужно было делать вручную.",
                en: "{{Formerly}} many things had to be done by hand.",
              },
              {
                ru: "Шум заставил лошадь подскочить вверх.",
                en: "The noise made the horse {{leap}} into the air.",
              },
              {
                ru: "В будущем будь осторожнее.",
                en: "Be more careful in {{future}}.",
              },
              { ru: "Почему ты позволил это?", en: "Why have you {{permitted}} it?" },
              {
                ru: "Они исчезли за углом.",
                en: "They {{disappeared}} round the corner.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В очередном упражнении повторим грамматические правила, уже изученные в нашем курсе.
          Переведите на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Необходимо ли им уже выезжать?",
              en: "{{Is it necessary for them to leave already?}}",
            },
            {
              ru: "Я по-прежнему жду, что ты мне скажешь.",
              en: "{{I am still waiting for you to tell me.}}",
            },
            {
              ru: "Для меня слишком жарко, чтобы спать.",
              en: "{{It’s too hot for me to sleep.}}",
            },
            {
              ru: "Будет ли что-нибудь, чем заняться детям?",
              en: "{{Will there be anything for the children to do?}}",
            },
            {
              ru: "Это для меня слишком сложно, чтобы понять.",
              en: "{{This is too difficult for me to understand.}}",
            },
            {
              ru: "Это был шанс для нас убежать.",
              en: "{{That was a chance for us to get away.}}",
            },
            {
              ru: "Если бы им удалось, это был бы сюрприз для всех нас.",
              en: "{{For them to succeed would be a surprise to all of us.}}",
            },
            {
              ru: "Быть терпеливой - для нее самая трудная вещь на свете.",
              en: "{{For her to be patient is the most difficult thing in the world.}}",
            },
            {
              ru: "Вовсе нет необходимости, чтобы ты туда шел.",
              en: "{{For you to go there is not necessary at all.}}",
            },
            {
              ru: "Чтобы он выздоровел, ему понадобился бы длительный отдых.",
              en: "{{For him to recover, a long rest would be necessary.}}",
            },
            {
              ru: "Чтобы урожай был большим, почва должна быть плодородной.",
              en: "{{For the crop to be abundant the soil has to be fertile.}}",
            },
            {
              ru: "Вот немного денег, чтобы ты потратил.",
              en: "{{Here is some money for you to spend.}}",
            },
            { ru: "Сейчас нам время идти.", en: "{{It’s time for us to go now.}}" },
            {
              ru: "Слушать других было бы очень необычным для них.",
              en: "{{For them to listen to others would be very unusual.}}",
            },
            {
              ru: "Решением был бы твой выход на пенсию.",
              en: "{{A solution would be for you to retire.}}",
            },
            {
              ru: "Единственная возможность - тебе вернуть все назад.",
              en: "{{The only possibility is for you to give everything back.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые слова, особое внимание уделяя произношению и переводу:</p>
        <VocabList
          items={[
            { en: "handwriting", ru: "почерк" },
            { en: "paragraph", ru: "параграф, абзац" },
            { en: "exclamation", ru: "окрик, восклицание, восклицательное предложение" },
            { en: "syllable", ru: "слог" },
            { en: "exclamation mark", ru: "восклицательный знак" },
            { en: "question mark", ru: "вопросительный знак" },
            { en: "exercise", ru: "упражнение" },
            { en: "exercise book", ru: "тетрадь" },
            { en: "definition", ru: "определение" },
            { en: "sentence", ru: "предложение" },
            { en: "text", ru: "текст" },
            { en: "dictionary", ru: "словарь" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "sentence", ru: "предложение" },
            { en: "question mark", ru: "вопросительный знак" },
            { en: "paragraph", ru: "параграф, абзац" },
            { en: "dictionary", ru: "словарь" },
            { en: "exercise book", ru: "тетрадь" },
            { en: "exclamation mark", ru: "восклицательный знак" },
            { en: "syllable", ru: "слог" },
            { en: "definition", ru: "определение" },
            { en: "exclamation", ru: "окрик, восклицание, восклицательное предложение" },
            { en: "text", ru: "текст" },
            { en: "exercise", ru: "упражнение" },
            { en: "handwriting", ru: "почерк" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим новые слова в предложениях. Читайте их вслух и обращайте внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The children are writing in their **exercise books**.",
              ru: "Дети пишут в своих тетрадях.",
            },
            {
              en: "Look it up in your **dictionary**.",
              ru: "Посмотри это в своем словаре.",
            },
            {
              en: "Keep your **sentences** as short as possible.",
              ru: "Пусть твои предложения будут как можно короче.",
            },
            {
              en: "Do you know the **definition** by heart?",
              ru: "Знаешь ли ты определение наизусть?",
            },
            {
              en: "You have to start a new **paragraph** here.",
              ru: "Здесь ты должен начать новый абзац.",
            },
            {
              en: "I want to finish this **exercise** before four o’clock.",
              ru: "Я хочу закончить это упражнение до четырех часов.",
            },
            {
              en: "This word consists of two **syllables**.",
              ru: "Это слово состоит из двух слогов.",
            },
            {
              en: "The letter is in my father’s **handwriting**.",
              ru: "(Это) Письмо написано почерком моего отца.",
            },
            {
              en: "The original **text** has never been found.",
              ru: "Оригинальный текст (первоисточник) так и не был найден.",
            },
            {
              en: "At the end of an **exclamation** you put an **exclamation mark**.",
              ru: "В конце восклицательного предложения вы ставите восклицательный знак.",
            },
            {
              en: "You have forgotten the **question mark**.",
              ru: "Ты забыл вопросительный знак.",
            },
            {
              en: "My **exclamation** made her look up from the paper.",
              ru: "Мое восклицание заставило ее оторваться от газеты.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Разве ты не можешь разобрать свой собственный почерк?",
              en: "Can’t you read your own {{handwriting}}?",
            },
            {
              ru: "Трудно дать определение искусству.",
              en: "It is difficult to give a {{definition}} of art.",
            },
            {
              ru: "Его восклицание было услышано всеми нами.",
              en: "His {{exclamation}} was heard by all of us.",
            },
            {
              ru: "Запишите это в своих тетрадях.",
              en: "Write it down in your {{exercise books}}.",
            },
            {
              ru: "Это объяснено в следующем абзаце.",
              en: "It is explained in the next {{paragraph}}.",
            },
            {
              ru: "Требуется немного времени, чтобы прочесть этот короткий текст.",
              en: "It takes little time to read this short {{text}}.",
            },
            {
              ru: "Предложение может состоять всего из одного слова.",
              en: "A {{sentence}} may consist of only one word.",
            },
            {
              ru: "Последний слог этого слова не произносится.",
              en: "The last {{syllable}} of this word is not pronounced.",
            },

            {
              ru: "Вопрос должен заканчиваться вопросительным знаком.",
              en: "A question should end in a {{question mark}}.",
            },
            {
              ru: "Это упражнение для меня слишком трудное.",
              en: "This {{exercise}} is too difficult for me.",
            },
            {
              ru: "Я всегда пользуюсь этим маленьким словарем.",
              en: "I always use this small {{dictionary}}.",
            },
            {
              ru: "Это обычное предложение не нуждается в восклицательном знаке.",
              en: "This ordinary statement does not need an {{exclamation mark}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь представим очередные новые слова. Читайте их вслух, обращая внимание на перевод:
        </p>
        <VocabList
          items={[
            { en: "underlined", ru: "подчеркнутый" },
            { en: "to cross out", ru: "зачеркнуть, вычеркнуть" },
            { en: "fit", ru: "годный, подходящий, в хорошей физической форме" },
            { en: "to edit", ru: "редактировать" },
            { en: "in brackets", ru: "в скобках" },
            { en: "to exercise", ru: "упражняться, тренироваться" },
            { en: "ambiguous", ru: "двусмысленный, неоднозначный" },
            { en: "to underline", ru: "подчеркивать" },
            { en: "deliberate", ru: "преднамеренный, умышленный" },
            { en: "to exclaim", ru: "вскрикнуть, восклицать" },
            { en: "misleading", ru: "ошибочный, вводящий в заблуждение" },
            { en: "to define", ru: "определять, давать определение" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите громко вслух предложения с новыми словами. Обращайте внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**To edit** is to prepare for publication.",
              ru: "Редактировать - означает готовить к публикации.",
            },
            {
              en: "Put those words **in brackets**.",
              ru: "Возьми те слова в скобки.",
            },
            {
              en: "He **exclaimed** that it was not true.",
              ru: "Он воскликнул, что это неправда.",
            },
            {
              en: "I think her words are highly **ambiguous**.",
              ru: "Я думаю, ее слова очень неоднозначны.",
            },
            {
              en: "Why are these words **underlined**?",
              ru: "Почему подчеркнуты эти слова?",
            },
            {
              en: "He made a **deliberate** mistake.",
              ru: "Он сделал умышленную ошибку.",
            },
            {
              en: "It is better **to cross out** the next sentence.",
              ru: "Лучше вычеркнуть следующее предложение.",
            },
            {
              en: "This paragraph is rather **misleading**.",
              ru: "Этот абзац довольно сильно вводит в заблуждение.",
            },
            {
              en: "She is still very **fit** for her age.",
              ru: "Для своего возраста она по-прежнему в очень хорошей физической форме.",
            },
            {
              en: "We have underlined the most important parts.",
              ru: "Мы подчеркнули самые важные части.",
            },
            {
              en: "It is good for your health to exercise daily.",
              ru: "Ежедневные упражнения полезны для твоего здоровья.",
            },
            {
              en: "That feeling is hard to define.",
              ru: "Это чувство трудно определить.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Поупражняйтесь в употреблении новых слов, дополняя ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он поддерживает хорошую физическую форму, много гуляя.",
              en: "He keeps {{fit}} by walking a lot.",
            },
            {
              ru: "Вычеркни слова, которые не нужны.",
              en: "{{Cross out}} the words that are not necessary.",
            },
            {
              ru: "Это была умышленная попытка повредить автомобиль.",
              en: "It was a {{deliberate}} attempt to damage the car.",
            },
            {
              ru: "Это хорошо - упражнять вашу память регулярно.",
              en: "It’s good to {{exercise}} your memory regularly.",
            },
            {
              ru: "Выучите подчеркнутые фрагменты наизусть.",
              en: "Learn the {{underlined}} parts by heart.",
            },
            {
              ru: "Какое бы Вы дали определение классической музыке?",
              en: "How would you {{define}} classical music?",
            },
            {
              ru: "Его речь была полна двусмысленных замечаний.",
              en: "His speech was full of {{ambiguous}} remarks.",
            },
            {
              ru: "Подчеркните то, что вы считаете правильным ответом.",
              en: "{{Underline}} what you think is the right answer.",
            },
            {
              ru: "Не доверяй тем людям: то, что они говорят, сильно вводит в заблуждение.",
              en: "Don’t trust those people: what they say is very {{misleading}}.",
            },
            {
              ru: "Часть, взятую в скобки, можно опустить.",
              en: "The part {{in brackets}} can be left out.",
            },
            {
              ru: "Неожиданная боль заставила его вскрикнуть.",
              en: "The sudden pain made him {{exclaim}}.",
            },
            {
              ru: "Его попросили, чтобы он редактировал (эту) местную газету.",
              en: "He has been asked to {{edit}} the local newspaper.",
            },
          ]}
        />
      </Group>
      <p>
        Теперь рассмотрим несколько предлогов, правильное употребление которых обычно вызывает
        затруднения у студентов.
      </p>
      <Group>
        <p>
          <em>
            Предлоги <strong>during</strong> и <strong>for</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "during", ru: "во время, в течение, в продолжение" },
            { en: "for", ru: "в течение, в продолжение, через (некоторое время)" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I met some interesting people **during** my holidays.",
              ru: "Я встретил несколько интересных людей *во время* своего отпуска.",
            },
            {
              en: "She has been ill **for** half a year.",
              ru: "Она болеет *в течение* полугода.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Предлоги <strong>above</strong> и <strong>over</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "above", ru: "над, выше (чего-то или кого-то)" },
            { en: "over", ru: "над" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This town lies a hundred feet **above** sea-level.",
              ru: "Этот город расположен на высоте ста футов *над* уровнем моря.",
            },
            {
              en: "Many planes were seen **over** the capital.",
              ru: "*Над* столицей видели много самолетов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Предлоги <strong>below</strong> и <strong>under</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "below", ru: "ниже (чего-то или кого-то)" },
            { en: "under", ru: "под (чем-то)" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Temperatures have dropped **below** zero.",
              ru: "Температура упала *ниже* нуля.",
            },
            {
              en: "The dog was lying **under** the table.",
              ru: "Собака лежала *под* столом.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Солнце скоро взойдет над горизонтом.",
              en: "{{The sun will soon rise above the horizon.}}",
            },
            {
              ru: "Это случилось в моё отсутствие.",
              en: "{{It happened during my absence.}}",
            },
            { ru: "Мы спрятали это под полом.", en: "{{We hid it under the floor.}}" },
            {
              ru: "Я жду уже в течение недели.",
              en: "{{I have been waiting for a week now.}}",
            },
            {
              ru: "Небо над нашими головами было темно-синим.",
              en: "{{The sky over our heads was deep blue.}}",
            },
            {
              ru: "Часть страны расположена ниже уровня моря.",
              en: "{{Part of the country lies below sea-level.}}",
            },
            {
              ru: "Во время войны жизнь не была легкой.",
              en: "{{Life was not easy during the war.}}",
            },
            {
              ru: "Деревья не будут расти выше того уровня.",
              en: "{{Trees will not grow above that level.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с прилагательными, и образованными от них существительными с суффиксами{" "}
          <strong>-cy, -sy</strong>:
        </p>
        <VocabList
          items={[
            { en: "jealous — jealousy", ru: "ревнивый; завистливый; ревность; зависть" },
            { en: "decent — decency", ru: "порядочный; порядочность" },
            { en: "secret — secrecy", ru: "секретный; секретность" },
            { en: "frequent — frequency", ru: "частый; частота" },
            { en: "hypocritical — hypocrisy", ru: "двуличный; лицемерный; двуличие; лицемерие" },
            { en: "obstinate — obstinacy", ru: "упорный, упрямый; упорство, упрямство" },
            { en: "vacant — vacancy", ru: "свободный, вакантный; свободное место, вакансия" },
            { en: "accurate — accuracy", ru: "точный; точность" },
            { en: "delicate — delicacy", ru: "деликатный; деликатность" },
            { en: "private — privacy", ru: "частный; частность, частная жизнь, уединение" },
            { en: "urgent — urgency", ru: "срочный; срочность, срочное дело, срочная потребность" },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я ищу свободную должность в офисе.",
              en: "I’m looking for a {{vacant}} position in an office.",
            },
            {
              ru: "Двуличие разъединило много друзей.",
              en: "{{Hypocrisy}} has driven many friends apart.",
            },
            {
              ru: "Секретность - важное условие успеха плана.",
              en: "{{Secrecy}} is an important condition for the plan to succeed.",
            },
            {
              ru: "Он не мог убедить этого упрямого ребенка, чтобы он играл с другими.",
              en: "He couldn’t persuade this {{obstinate}} child to play with the others.",
            },
            {
              ru: "После нескольких недель она стала приходить реже (*досл.:*частота ее визитов сократилась).",
              en: "After a few weeks the {{frequency}} of her visits decreased.",
            },
            {
              ru: "Я хочу, чтобы Вы подружились только с порядочными людьми.",
              en: "I want you to make friends with {{decent}} people only.",
            },
            {
              ru: "Высадка на Луну была выполнена с невероятной точностью.",
              en: "The landing on the Moon was carried out with unbelievable {{accuracy}}.",
            },
            {
              ru: "Эти срочные ремонтные работы откладывались уже слишком долго.",
              en: "These {{urgent}} repairs have been postponed too long already.",
            },
            {
              ru: "Деликатность (этого) дела сделала его более осторожным, чем когда-либо.",
              en: "The {{delicacy}} of the matter made him more careful than ever.",
            },
            {
              ru: "Тому браку угрожает распад из-за ревности жены.",
              en: "That marriage is in danger of being wrecked by the wife’s {{jealousy}}.",
            },
          ]}
        />
      </Group>
    </>
  );
}
