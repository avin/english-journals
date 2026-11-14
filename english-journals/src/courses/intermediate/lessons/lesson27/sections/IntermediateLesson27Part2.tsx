import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson27Part2() {
  return (
    <>
      <h2>УРОК 27. ЧАСТЬ ВТОРАЯ</h2>
      <p>Вернемся к повторению слов юридической тематики.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения следующими словами:</p>
          <p>
            1. sentence　2. remorse　3. police station　4. ticket　5. speeding　6. murders　7.
            murderer　8. evidence　9. behaviour　10. blackmail　11. capital punishment　12. death
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Получал ли ты когда-нибудь повестку (квитанцию о штрафе)?",
                en: "Have you ever been given a {{ticket}}?",
              },
              {
                ru: "Убийца был узнан тремя свидетелями.",
                en: "The {{murderer}} was recognized by three witnesses.",
              },
              {
                ru: "Полицейский участок расположен недалеко отсюда.",
                en: "The {{police station}} is not far from here.",
              },
              {
                ru: "Какой обычно бывает приговор за такое преступление?",
                en: "What is the usual {{sentence}} for such a crime?",
              },
              {
                ru: "Можешь ли ты объяснить его странное поведение?",
                en: "Can you account for his strange {{behaviour}}?",
              },
              {
                ru: "На протяжении одной недели произошло три убийства.",
                en: "There were three {{murders}} in one week.",
              },
              {
                ru: "Преступник вообще не чувствовал никаких угрызений совести.",
                en: "The criminal felt no {{remorse}} at all.",
              },
              {
                ru: "Чем была вызвана ее смерть?",
                en: "By what was her {{death}} caused?",
              },
              {
                ru: "Шантаж сделал его бедняком.",
                en: "{{Blackmail}} has made him a poor man.",
              },
              {
                ru: "Многие люди - противники смертной казни.",
                en: "Many people are against {{capital punishment}}.",
              },
              { ru: "Достаточно ли улик?", en: "Is there enough {{evidence}}?" },
              {
                ru: "На этой дороге бывает много случаев превышения скорости.",
                en: "There is a lot of {{speeding}} on this road.",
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
              {
                ru: "У него есть мягкий способ заставить людей сделать то, что он от них хочет.",
                en: "He has a {{gentle}} way of making people do what he wants them to do.",
              },
              { ru: "В чем его обвиняют?", en: "What do they {{accuse}} him of?" },
              {
                ru: "Она очень завистливая женщина.",
                en: "She is a very {{envious}} woman.",
              },
              {
                ru: "Есть достаточно много улик, чтобы признать его виновным.",
                en: "There is enough evidence to {{convict}} him.",
              },
              {
                ru: "Это единственная подходящая вещь, которую можно сделать.",
                en: "That is the only {{decent}} thing to do.",
              },
              {
                ru: "Он был убит одним из своих родственников.",
                en: "He was {{murdered}} by one of his relatives.",
              },
              {
                ru: "Мы были удивлены его жестоким поведением.",
                en: "We were surprised at his {{violent}} behaviour.",
              },
              {
                ru: "Было объявлено о другом ограблении.",
                en: "Another robbery has been {{reported}}.",
              },
              {
                ru: "Топлива хватит на шесть недель.",
                en: "There is {{sufficient}} fuel for six weeks.",
              },
              {
                ru: "Когда они будут освобождены?",
                en: "When will they be {{released}}?",
              },
              {
                ru: "Я почувствовал облегчение, когда нашел ее дома в безопасности.",
                en: "I was {{relieved}} to find her safe at home.",
              },
              {
                ru: "Какой наилучший способ наказать таких людей?",
                en: "What is the best way to {{punish}} such people?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Переведите предложения на английский язык, используя грамматические правила, пройденные в
          предыдущих уроках:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она обычно ждала меня каждый день вечером у одного и того же магазина.",
              en: "{{She would wait for me in front of the same shop every night.}}",
            },
            {
              ru: "Я попросил брата, чтобы он одолжил мне свой автомобиль, но он не хотел.",
              en: "{{I asked my brother to lend me his car, but he wouldn’t.}}",
            },
            {
              ru: "Ему сказали то же самое.",
              en: "{{The same thing was said to him.}}",
            },
            {
              ru: "Об аварии нам доложили после полуночи.",
              en: "{{The accident was reported to us after midnight.}}",
            },
            {
              ru: "Мне напомнили, что в ту ночь будет гроза.",
              en: "{{It has been mentioned to me that there would be the thunderstorms that night.}}",
            },
            {
              ru: "Тебе это никогда не объясняли?",
              en: "{{Has it never been explained to you?}}",
            },
            {
              ru: "Это будет им очень ясно описано.",
              en: "{{It will be described to them very clearly.}}",
            },
            {
              ru: "Те ее секреты доверялись только ее маме.",
              en: "{{Those secrets of hers were confided to her mother only.}}",
            },
            {
              ru: "Чем объясняется (досл.: чему приписывается) этот рост безработицы?",
              en: "{{What is this increase in unemployment ascribed to?}}",
            },
            {
              ru: "Везде искали этих людей.",
              en: "{{These people have been looked for everywhere.}}",
            },
            {
              ru: "На нее смотрели как на чужую.",
              en: "{{She was looked upon as a stranger.}}",
            },
            {
              ru: "Кто присмотрит за детьми? (страдательный залог)",
              en: "{{By whom will the children be looked after?}}",
            },
            {
              ru: "Почему не послали за врачом?",
              en: "{{Why wasn’t a doctor sent for?}}",
            },
            {
              ru: "Не было достигнуто никакого соглашения.",
              en: "{{No agreement was arrived at.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Изучите новые слова:</p>
        <VocabList
          items={[
            { en: "expanse", ru: "пространство, протяжение" },
            { en: "urge", ru: "толчок, побуждение, импульс, потребность" },
            { en: "expansion", ru: "экспансия, расширение, развитие" },
            { en: "treaty", ru: "трактат, договор" },
            { en: "access", ru: "доступ, вход, вступление" },
            {
              en: "nuisance",
              ru: "огорчение, беда; в словосочетании: to make a nuisance of oneself - надоедать кому-либо",
            },
            { en: "accessories", ru: "аксессуары, принадлежности" },
            { en: "violation", ru: "нарушение" },
            { en: "wreckage", ru: "обломки, осколки, остатки" },
            { en: "hospitality", ru: "гостеприимство, радушие" },
            { en: "dimension", ru: "измерение, размеры" },
            { en: "indifference", ru: "безразличие, равнодушие" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите их еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "access", ru: "доступ, вход, вступление" },
            { en: "dimension", ru: "измерение, размеры" },
            { en: "treaty", ru: "трактат, договор" },
            { en: "indifference", ru: "безразличие, равнодушие" },
            {
              en: "nuisance",
              ru: "огорчение, беда; в словосочетании: to make a nuisance of oneself - надоедать кому-либо",
            },
            { en: "hospitality", ru: "гостеприимство, радушие" },
            { en: "accessories", ru: "аксессуары, принадлежности" },
            { en: "expansion", ru: "экспансия, расширение, развитие" },
            { en: "wreckage", ru: "обломки, осколки, остатки" },
            { en: "violation", ru: "нарушение" },
            { en: "expanse", ru: "пространство, протяжение" },
            { en: "urge", ru: "толчок, побуждение, импульс, потребность" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. Читайте громко вслух, обращая внимание на
          произношение и перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There will be an **expansion** of our business.",
              ru: "Будет расширение нашего бизнеса.",
            },
            {
              en: "Those noisy neighbours are **a nuisance** for us.",
              ru: "Те шумные соседи - огорчение для нас.",
            },
            {
              en: "**Indifference** won’t get you very far.",
              ru: "Безразличие не позволит тебе продвигаться вперед.",
            },
            {
              en: "Has any **wreckage** been found?",
              ru: "Найдены ли какие-нибудь обломки?",
            },
            {
              en: "The **dimensions** of the new plane have not been revealed.",
              ru: "Размеры нового самолета не были раскрыты.",
            },
            {
              en: "We thank you for your **hospitality**.",
              ru: "Спасибо Вам за Ваше гостеприимство.",
            },
            {
              en: "Have you never felt the **urge** to go travelling?",
              ru: "Ты никогда не испытывал потребности отправиться в путешествие?",
            },
            {
              en: "This door gives **access** to a large cellar.",
              ru: "Эта дверь представляет собой вход в большой подвал.",
            },
            {
              en: "Before us lay a vast **expanse** of forest.",
              ru: "Перед нами находится огромное лесное пространство.",
            },
            {
              en: "This is a **violation** of our rights.",
              ru: "Это нарушение наших прав.",
            },
            {
              en: "A **treaty** is not considered probable.",
              ru: "Договор не представляется возможным.",
            },
            {
              en: "The article is supplied with many accessories.",
              ru: "(Этот) Товар поставляется со многими аксессуарами.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните предложения новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Говорят, что время является четвертым измерением.",
              en: "Time is said to be the fourth {{dimension}}.",
            },
            {
              ru: "Доступ в ту часть дома был запрещен.",
              en: "{{Access}} to that part of the house was forbidden.",
            },
            {
              ru: "Договор был принят всеми.",
              en: "The {{treaty}} was welcomed by everybody.",
            },
            {
              ru: "Ты создаешь огорчения сам себе.",
              en: "You are making a {{nuisance}} of yourself.",
            },
            {
              ru: "Среди обломков было найдено несколько людей.",
              en: "Several people were found among the {{wreckage}}.",
            },
            {
              ru: "Можно ли использовать это без всех этих аксессуаров?",
              en: "Can I use it without all these {{accessories}}?",
            },
            {
              ru: "Тихий океан является огромным водным пространством.",
              en: "The Pacific is an enormous {{expanse}} of water.",
            },
            {
              ru: "Его безразличие стоило ему работы.",
              en: "His {{indifference}} cost him his job.",
            },
            {
              ru: "Расширение бизнеса не будет возможным в ближайшее время.",
              en: "{{Expansion}} of the business will not be possible for some time to come.",
            },
            {
              ru: "Уже было сообщено о первых нарушениях договора.",
              en: "The first {{violations}} of the treaty have already been reported.",
            },
            {
              ru: "Те люди известны своим гостеприимством.",
              en: "Those people are well-known for their {{hospitality}}.",
            },
            {
              ru: "Это желание было слишком сильным, чтобы она могла ему сопротивляться.",
              en: "The {{urge}} was too strong for her to resist.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Изучите новые слова. Читайте их громко вслух и обращайте внимание на перевод:</p>
        <VocabList
          items={[
            { en: "at last", ru: "наконец" },
            { en: "to violate", ru: "нарушать" },
            { en: "meanwhile", ru: "тем временем" },
            { en: "to urge", ru: "убеждать, настаивать" },
            { en: "at first", ru: "прежде всего, сначала" },
            { en: "to float", ru: "плыть, удерживаться на поверхности" },
            { en: "afterwards", ru: "потом" },
            { en: "to gain", ru: "зарабатывать, выигрывать, добиваться; извлекать прибыль" },
            { en: "every other day", ru: "через день" },
            {
              en: "to recede",
              ru: "отступать, удаляться; в словосочетании: to recede into background - терять значение",
            },
            { en: "at a stretch", ru: "без перерыва" },
            { en: "to expand", ru: "расширять(ся), развивать(ся)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>
            Проследите за использованием новых слов в предложениях. Не забывайте о работе над
            произношением.
          </strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**All you can do is try to gain time.**",
              ru: "Все, что ты можешь сделать, - это попытаться выиграть время.",
            },
            {
              en: "**The planes receded into the distance.**",
              ru: "Самолеты удалялись.",
            },
            {
              en: "**At first** he didn’t know what to think of it.",
              ru: "Сначала он не знал, что об этом думать.",
            },
            {
              en: "Wood will **float** on water.",
              ru: "Дерево будет держаться на поверхности воды.",
            },
            {
              en: "They have been watching television for six hours **at a stretch**.",
              ru: "Они смотрят телевизор шесть часов без перерыва.",
            },
            {
              en: "An **agreement** has been reached at last.",
              ru: "Наконец-то достигнуто соглашение.",
            },
            {
              en: "We **urged** them to hurry.",
              ru: "Мы настаивали, чтобы они поспешили.",
            },
            {
              en: "**Meanwhile** I could finish my letter.",
              ru: "Тем временем я мог закончить мое письмо.",
            },
            {
              en: "Our trade with other countries is **expanding**.",
              ru: "Наша торговля с другими странами расширяется.",
            },
            {
              en: "I visit her every **other day**.",
              ru: "Я посещаю ее через день.",
            },
            {
              en: "It’s not good to violate people’s rights.",
              ru: "Нарушать права людей - это нехорошо.",
            },
            {
              en: "Only afterwards did I realize that I had said the wrong things.",
              ru: "Только потом я действительно осознал, что я сказал неправильные вещи.",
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
              ru: "Война, наконец, закончилась.",
              en: "The war has come to an end {{at last}}.",
            },
            {
              ru: "Я ничего не добьюсь, если обману тебя.",
              en: "I have nothing {{to gain}} by lying to you.",
            },
            {
              ru: "Только потом он почувствовал боль.",
              en: "He felt the pain only {{afterwards}}.",
            },
            {
              ru: "В воде плавало множество вещей.",
              en: "Lots of things {{floated}} in the water.",
            },
            {
              ru: "Сначала он не узнал ее.",
              en: "{{At first}} he didn’t recognize her.",
            },
            {
              ru: "Те воспоминания сейчас утратили свое значение.",
              en: "Those memories are {{receding}} into the background now.",
            },
            {
              ru: "Этих животных нужно кормить через день.",
              en: "These animals have to be fed {{every}} other day.",
            },
            {
              ru: "Я часто не видел его месяцы подряд.",
              en: "I often didn’t see him for months {{at a stretch}}.",
            },
            {
              ru: "Тем временем ты можешь побриться.",
              en: "{{Meanwhile}} you can shave.",
            },
            {
              ru: "Уже давно (было) заметно их желание расширить деятельность.",
              en: "Their wish to {{expand}} has been evident for a long time.",
            },
            {
              ru: "Он настаивал, чтобы я вел автомобиль осторожно.",
              en: "He {{urged}} me to drive carefully.",
            },
            {
              ru: "Они нарушили все правила.",
              en: "They have {{violated}} all the rules.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Обстоятельственные предложения образа действия соединяются с главным при помощи союзов{" "}
            <strong>as, as though, as if.</strong>
          </em>
        </p>

        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do as I do and speak **as** little **as** possible.",
              ru: "Делай, как я, и говори *как* можно меньше.",
            },
            {
              en: "The performance ended **as** we had been told it would.",
              ru: "Представление закончилось *так, как* нам раньше говорили.",
            },
            {
              en: "The sky looked **as though** it might start raining any moment.",
              ru: "Небо выглядело *так, как* будто в любой момент мог начаться дождь.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Обычно в обстоятельственных уступительных предложениях употребляются союзы:{" "}
            <strong>although, though, even if.</strong>
          </em>
        </p>

        <p>Примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Although** these things had been predicted, they came as a surprise to me.",
              ru: "*Несмотря* на то, что эти вещи были предсказаны, они стали сюрпризом для меня.",
            },
            {
              en: "They went out without their coats, **though** a cold wind was blowing.",
              ru: "Они вышли без своих пальто, *хотя* дул холодный ветер.",
            },
            {
              en: "He is a nice boy **even if** he is rather clumsy.",
              ru: "*Даже если* он довольно бестактен, он хороший парень.",
            },
            {
              en: "I shall stop at ten o’clock, **though** I may regret it later.",
              ru: "Я остановлюсь в десять часов, *хотя* могу пожалеть об этом позже.",
            },
            {
              en: "I don’t want it, **though** I should get it for nothing.",
              ru: "Я не хочу этого, *хотя* и должен получить это даром.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В сравнительных придаточных предложениях используются союзы{" "}
            <strong>as ... as, not so ... as</strong> и <strong>than</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It is **not so** easy **as** it may seem.",
              ru: "Это *не так* легко, *как* может показаться.",
            },
            {
              en: "The village was **as** peaceful **as** I remembered it.",
              ru: "Деревня была *такой же* спокойной, *какой* я ее запомнил.",
            },
            {
              en: "He can do it better **than** you could ever do it yourself.",
              ru: "Он может сделать это лучше, *чем* ты мог бы когда-либо сделать это сам.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Как Вы уже заметили, слово <strong>as</strong> имеет несколько значений и выступает во
            многих типах обстоятельственных предложений. Используется оно также в обстоятельственных
            предложениях пропорции и ограничительных.
          </em>
        </p>

        <p>Прочтите примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**As** hour after hour went by, he became more and more anxious.",
              ru: "*По мере того как* проходил час за часом, он становился все более и более беспокойным.",
            },
            {
              en: "**As far as** I’m concerned they can do whatever they like.",
              ru: "*Что касается* меня, то они могут делать все, что им нравится.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он действительно такой гордый, как люди говорят?",
              en: "{{Is he as proud as people say?}}",
            },
            {
              ru: "Хотя было очень поздно, она продолжала чтение.",
              en: "{{Although it was very late, she kept on reading.}}",
            },
            {
              ru: "Насколько мы знаем, встреча была отложена до завтра.",
              en: "{{As far as we know the meeting was postponed till tomorrow.}}",
            },
            {
              ru: "Он перевел это лучше, чем я ожидал.",
              en: "{{He translated it better than I expected.}}",
            },
            {
              ru: "Это животное не так опасно, как оно выглядит.",
              en: "{{This animal is not so dangerous as it looks.}}",
            },
            {
              ru: "Можешь делать так, как тебе нравится.",
              en: "{{You may do as you like.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык, используя знания, полученные в 27 уроке:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Насколько я знаю, сегодня вечером нет встречи.",
              en: "{{As far as I know there is no meeting tonight.}}",
            },
            {
              ru: "По мере того, как становилось темно, все сложнее было увидеть, кто входил в дом.",
              en: "{{As it grew darker, it became more and more difficult to see who entered the house.}}",
            },
            {
              ru: "Это сейчас не так дорого, как в прошлом году.",
              en: "{{It is not so expensive now as it was last year.}}",
            },
            {
              ru: "Мы сделали так, как было сказано.",
              en: "{{We did as we were told.}}",
            },
            {
              ru: "Стоял такой шум, что люди с трудом слышали друг друга.",
              en: "{{There was such a noise that people had trouble making themselves heard.}}",
            },
            {
              ru: "Они умерли ради того, чтобы другие могли жить.",
              en: "{{They died that others might live.}}",
            },
            {
              ru: "Она не смеялась бы, если бы знала правду.",
              en: "{{She would not laugh if she knew the truth.}}",
            },
            {
              ru: "Я могу приготовить тебе что-нибудь поесть, если ты не завтракал.",
              en: "{{I may get you something to eat in case you haven’t had breakfast.}}",
            },
            {
              ru: "Запиши мой номер, чтобы ты мог со мной связаться, если необходимо.",
              en: "{{Write down my number so that you can contact me if necessary.}}",
            },
            {
              ru: "Он был так рассержен, что едва мог говорить.",
              en: "{{He was so angry that he could hardly speak.}}",
            },
            {
              ru: "Казалось, что я снова буду должен начать с самого начала.",
              en: "{{It seemed as though I should have to start from scratch again.}}",
            },
            {
              ru: "Этот роман лучше, чем я думал.",
              en: "{{This novel is better than I thought.}}",
            },
            {
              ru: "Хотя он не видел ее многие годы, он тут же узнал ее.",
              en: "{{Though he hadn’t seen her for years, he recognized her immediately.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И в конце урока прочтите вслух группы слов с одинаковыми звуками:</p>
        <div>
          <p>
            urge – first – bird – third – search
            <br />
            lest – unless – stretch – extent – pet
            <br />
            last – alarm – father – arm – advance
            <br />
            overhear – persevere – clear – sincere – beer
          </p>
        </div>
      </Group>
    </>
  );
}
