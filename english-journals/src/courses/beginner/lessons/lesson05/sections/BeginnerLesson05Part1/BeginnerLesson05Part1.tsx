import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson05Part1() {
  return (
    <>
      <h2>УРОК 5. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Познакомьтесь с новыми словами. Повторяйте их, обращая внимание на произношение:</p>
        <VocabList
          items={[
            { en: "the letter", ru: "(это) письмо" },
            { en: "the book", ru: "(эта) книга" },
            { en: "the post office", ru: "(этот) почтамт" },
            { en: "the pen", ru: "(эта) ручка" },
            { en: "the kitchen", ru: "(эта) кухня" },
            { en: "on Monday", ru: "в понедельник" },
            { en: "the week", ru: "неделя" },
            { en: "the man", ru: "(этот) мужчина" },
            { en: "Ukraine", ru: "Украина" },
            { en: "the son", ru: "(этот) сын" },
            { en: "yes", ru: "да" },
            { en: "the third", ru: "третий" },
          ]}
        />
      </Group>
      <Group>
        <p>Поупражняемся в произношении, повторяя слова в иной последовательности:</p>
        <VocabList
          items={[
            { en: "the kitchen", ru: "(эта) кухня" },
            { en: "the post office", ru: "(этот) почтамт" },
            { en: "on Monday", ru: "в понедельник" },
            { en: "the son", ru: "(этот) сын" },
            { en: "the pen", ru: "(эта) ручка" },
            { en: "yes", ru: "да" },
            { en: "the third", ru: "третий" },
            { en: "the week", ru: "неделя" },
            { en: "the book", ru: "(эта) книга" },
            { en: "Ukraine", ru: "Украина" },
            { en: "the letter", ru: "(это) письмо" },
            { en: "the man", ru: "(этот) мужчина" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочитайте вслух новые слова, следя за своим произношением и стараясь сразу назвать
          русское значение слова. Наверное, это Вам удастся, хотя бы в некоторых случаях.
        </p>
        <VocabList
          items={[
            { en: "the post office", ru: "(этот) почтамт" },
            { en: "yes", ru: "да" },
            { en: "Ukraine", ru: "Украина" },
            { en: "on Monday", ru: "в понедельник" },
            { en: "the pen", ru: "(эта) ручка" },
            { en: "the third", ru: "третий" },
            { en: "the son", ru: "(этот) сын" },
            { en: "the week", ru: "неделя" },
            { en: "the man", ru: "(этот) мужчина" },
            { en: "the letter", ru: "(это) письмо" },
            { en: "the book", ru: "(эта) книга" },
            { en: "the kitchen", ru: "(эта) кухня" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения с русского на английский. Прочтите их вслух, проверяя правильность
          своего перевода:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Да, это ручка.", en: "{{Yes, it’s a pen.}}" },
            { ru: "(Этот) Мужчина и его сын.", en: "{{The man and his son.}}" },
            {
              ru: "(Эта) Книга в (этой) кухне.",
              en: "{{The book is in the kitchen.}}",
            },
            {
              ru: "Его третье письмо на почтамте.",
              en: "{{His third letter is at the post office.}}",
            },
            {
              ru: "В понедельник я еду в Украину.",
              en: "{{On Monday I go to Ukraine.}}",
            },
            {
              ru: "На этой неделе я пишу письмо.",
              en: "{{This week I write a letter.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Последнее упражнение было трудным. Дальше будет легче. Переведите на английский и
          посмотрите, верен ли перевод:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "(эта) ручка", en: "{{the pen}}" },
            { ru: "(это) письмо", en: "{{the letter}}" },
            { ru: "(эта) книга", en: "{{the book}}" },
            { ru: "(этот) почтамт", en: "{{the post office}}" },
            { ru: "(этот) мужчина", en: "{{the man}}" },
            { ru: "(этот) сын", en: "{{the son}}" },
            { ru: "(эта) неделя", en: "{{the week}}" },
            { ru: "понедельник", en: "{{Monday}}" },
            { ru: "(эта) кухня", en: "{{the kitchen}}" },
            { ru: "да", en: "{{yes}}" },
            { ru: "третий", en: "{{the third}}" },
            { ru: "Украина", en: "{{Ukraine}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте в следующие предложения недостающие слова:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "(Есть) Он в кухне?", en: "Is he in the {{kitchen}}?" },
            { ru: "Да. (он есть).", en: "{{Yes}}, he is." },
            { ru: "Он там третий раз.", en: "He’s there for the {{third}} time." },
            {
              ru: "Она пишет письма этому мужчине.",
              en: "She writes {{letters}} to this {{man}}.",
            },
            {
              ru: "Она также пишет своему сыну.",
              en: "She also writes to her {{son}}.",
            },
            {
              ru: "На этой неделе мы получаем книгу.",
              en: "This {{week}} we get a {{book}}.",
            },
            {
              ru: "Понедельник - первый день недели.",
              en: "{{Monday}} is the first day of the week.",
            },
            { ru: "Ты на почтамте?", en: "Are you at the {{post office}}?" },
            { ru: "У меня есть 3 голубые ручки.", en: "I have three blue {{pens}}." },
            { ru: "Я работаю в Украине.", en: "I work in {{Ukraine}}." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>To be</strong> по-русски означает <strong>быть</strong>. Познакомьтесь еще с
            одной его личной формой:
          </em>
        </p>
        <VocabList items={[{ en: "I am", ru: "я есть" }]} />
        <p>
          <em>Часто её употребляют в сокращенном виде:</em>
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я мужчина.", en: "I am a man. = I’m a man." },
            { ru: "Я в Украине.", en: "I am in Ukraine. = I’m in Ukraine." },
          ]}
        />
      </Group>
      <Group>
        <p>
          После ответа на вопрос <strong>yes</strong> <em>да</em> или <strong>no</strong>{" "}
          <em>нет</em> добавляется краткое подтверждение или отрицание:
        </p>
        <p>
          Are you in Ukraine? — Yes, <strong>I am</strong>. — No, <strong>I am not</strong>.<br />
          Are we at school? — Yes, <strong>we are</strong>. — No, <strong>we are not</strong>.<br />
          Are they at home? — Yes, <strong>they are</strong>. — No, <strong>they are not</strong>.
        </p>
      </Group>
      <Group>
        <p>Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ты дома?", en: "{{Are you at home?}}" },
            { ru: "Да, я в кухне.", en: "{{Yes, I’m in the kitchen.}}" },
            {
              ru: "Ты хочешь иметь эту книгу?",
              en: "{{Do you want to have this book?}}",
            },
            { ru: "Нет, я хочу ту книгу.", en: "{{No, I want that book.}}" },
            { ru: "Тот мужчина на работе?", en: "{{Is that man at work?}}" },
            { ru: "Да.", en: "{{Yes, he is.}}" },
            { ru: "Он пишет шесть писем.", en: "{{He writes six letters.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>I was</strong> - это прошедшее время от <strong>I am</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "I am", ru: "я есть" },
            { en: "I was", ru: "я был (была)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Попробуем сразу употребить эту форму в предложениях. Переведите на английский, проверяя
          правильность своего перевода с помощью фильтра:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты даёшь эту ручку (этому) мужчине? -Да.",
              en: "{{Do you give this pen to the man? Yes, I do.}}",
            },
            {
              ru: "Я был в Киеве в половине четвертого.",
              en: "{{I was in Kiev at half past three.}}",
            },
            {
              ru: "Мы благодарим сына за письмо.",
              en: "{{We thank the son for the letter.}}",
            },
            {
              ru: "Тот поезд также идет в Украину?",
              en: "{{Does that train also go to Ukraine?}}",
            },
            { ru: "Да.", en: "{{Yes, it does.}}" },
            {
              ru: "Я часто бывал на почтамте.",
              en: "{{I was often at the post office.}}",
            },
            {
              ru: "На этой неделе я был там третий раз.",
              en: "{{This week I was there for the third time.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучим 5 новых глаголов.</p>
        <VocabList
          items={[
            { en: "to talk (to)", ru: "говорить (кому-то)" },
            { en: "to talk (with)", ru: "разговаривать (с), беседовать (с)" },
            { en: "to read", ru: "читать" },
            { en: "to come", ru: "приходить, прибывать" },
            { en: "to love", ru: "любить" },
            { en: "to understand", ru: "понимать" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в другой последовательности. Прочитайте вслух еще раз:</p>
        <VocabList
          items={[
            { en: "to talk (to)", ru: "говорить (кому-то)" },
            { en: "to understand", ru: "понимать" },
            { en: "to read", ru: "читать" },
            { en: "to love", ru: "любить" },
            { en: "to come", ru: "приходить, прибывать" },
            { en: "to talk (with)", ru: "разговаривать (с), беседовать (с)" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим новые глаголы в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She **reads** this book.", ru: "Она читает эту книгу." },
            {
              en: "The man **loves** his son.",
              ru: "(Этот) Мужчина любит своего сына.",
            },
            {
              en: "He **comes** to the post office.",
              ru: "Он приходит на (этот) почтамт.",
            },
            {
              en: "He **talks** to his third son.",
              ru: "Он разговаривает со своим третьим сыном.",
            },
            { en: "Do you **understand** this?", ru: "Ты это понимаешь?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Мы уже выучили два притяжательных местоимения: <strong>her</strong> <em>её</em> и{" "}
          <strong>his</strong> <em>его</em>:
        </p>
        <VocabList
          items={[
            { en: "her bicycle", ru: "ее велосипед" },
            { en: "his statue", ru: "его памятник" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Запомните еще несколько новых притяжательных местоимений (отвечают на вопрос <em>чей?</em>
          ):
        </p>
        <VocabList
          items={[
            { en: "our", ru: "наш (наша, наше)" },
            { en: "their", ru: "их" },
            { en: "your", ru: "ваш (ваша, ваше)" },
            { en: "your", ru: "твой (твоя, твое)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях Вы встретитесь с новыми глаголами и местоимениями. Прочитайте
          вслух английские предложения, работая над произношением и стараясь перевести их на русский
          язык самостоятельно:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She **loves our** son.", ru: "Она любит нашего сына." },
            { en: "They **read your** letter.", ru: "Они читают твое письмо." },
            { en: "He **comes** to **our** house.", ru: "Он приходит в наш дом." },
            { en: "I **talk** with **their** father.", ru: "Я беседую с их отцом." },
            { en: "I **love your** country.", ru: "Я люблю Вашу страну." },
            { en: "We **understand their** books.", ru: "Мы понимаем их книги." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Помните ли Вы все новые слова? Переведите их на английский язык и проверьте правильность
          своего перевода.
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "третий", en: "{{the third}}" },
            { ru: "приходить", en: "{{to come}}" },
            { ru: "я был (была)", en: "{{I was}}" },
            { ru: "читать", en: "{{to read}}" },
            { ru: "(эта) кухня", en: "{{the kitchen}}" },
            { ru: "говорить (кому-то)", en: "{{to talk (to)}}" },
            { ru: "понедельник", en: "{{Monday}}" },
            { ru: "почтамт", en: "{{a post office}}" },
            { ru: "любить", en: "{{to love}}" },
            { ru: "наш мужчина", en: "{{our man}}" },
            { ru: "ваша неделя", en: "{{your week}}" },
            { ru: "понимать", en: "{{to understand}}" },
            { ru: "их ручка", en: "{{their pen}}" },
            { ru: "(это) письмо", en: "{{the letter}}" },
            { ru: "да", en: "{{yes}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используйте новые знания для перевода предложений. Проверьте свою работу с помощью
          фильтра-закладки:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Сегодня мне нравится читать эту книгу.",
              en: "{{Today I like to read this book.}}",
            },
            {
              ru: "Я даю эти письма твоему отцу.",
              en: "{{I give these letters to your father.}}",
            },
            {
              ru: "Они приходят вечером на (эту) площадь.",
              en: "{{They come to this square in the evening.}}",
            },
            {
              ru: "Она беседует со своим сыном каждый день.",
              en: "{{She talks to her son every day.}}",
            },
            {
              ru: "Я благодарю ее маму за эти письма.",
              en: "{{I thank her mother for these letters.}}",
            },
            {
              ru: "Ты понимаешь их третью книгу?",
              en: "{{Do you understand their third book?}}",
            },
            {
              ru: "Разве (эта) девушка не любит того парня?",
              en: "{{Doesn’t the girl love that boy?}}",
            },
            { ru: "Он приходит на кухню.", en: "{{He comes to the kitchen.}}" },
            {
              ru: "Посещение почты занимает много времени.",
              en: "{{A visit to the post office takes a long time.}}",
            },
            {
              ru: "Мне нравится (я люблю) иметь семь зеленых ручек.",
              en: "{{I like to have seven green pens.}}",
            },
            {
              ru: "Да, он часто бывает в России по понедельникам.",
              en: "{{Yes, he is often in Russia on Mondays.}}",
            },
            {
              ru: "Я разговариваю с их сыном ежедневно, в шесть часов вечера.",
              en: "{{I talk with their son at six o’clock every evening.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Если в предложении употребляются два обстоятельства времени, то более конкретное ставится
          на первое место:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "__at eight o’clock__ in the evening", ru: "вечером в восемь часов" },
            { en: "__at six o’clock__ on Monday", ru: "в понедельник в шесть" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перевод слова <strong>right</strong> зависит от контекста:
        </p>
        <VocabList
          items={[
            { en: "right", ru: "правильный, правдивый, правый" },
            { en: "All right!", ru: "Хорошо! Пусть будет так!" },
            { en: "to the right", ru: "направо" },
            { en: "Am I right?", ru: "Я прав?" },
          ]}
        />
      </Group>
      <Group>
        <p>Понаблюдайте за этим словом в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is this the **right** bus?",
              ru: "Это подходящий (правильный) автобус?",
            },
            { en: "Yes, look to the **right**.", ru: "Да, посмотри направо." },
            {
              en: "You see some houses on your **right**.",
              ru: "Ты видишь несколько домов справа от тебя.",
            },
            { en: "All **right**! Then we go!", ru: "Хорошо! Идем!" },
            { en: "I think you’re **right**.", ru: "Я думаю, ты прав." },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните новые слова и предложения.</p>
        <VocabList
          items={[
            { en: "Ukraine", ru: "Украина" },
            { en: "Russia", ru: "Россия" },
            { en: "England", ru: "Англия" },
            { en: "a Russian car", ru: "русская машина" },
            { en: "an English bicycle", ru: "английский велосипед" },
            { en: "I speak Russian.", ru: "Я говорю по-русски." },
            { en: "I speak English.", ru: "Я говорю по-английски." },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Do you speak English?", ru: "{{Ты говоришь по-английски?}}" },
            { en: "Yes, I do.", ru: "{{Да.}}" },
            { en: "I also speak Russian.", ru: "{{Я также говорю по-русски.}}" },
            { en: "All right!", ru: "{{Хорошо !}}" },
            { en: "We speak Russian.", ru: "{{Мы говорим по-русски.}}" },
            { en: "I think that’s right.", ru: "{{Я думаю, что это правильно.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>В следующем упражнении научимся задавать вопросы. Например:</p>
        <p>
          <strong>The church is on the right. Is the church on the right?</strong>
        </p>
        <p>Теперь попробуйте сами:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "There’s a big town in this country.",
              en2: "{{Is there a big town in this country?}}",
            },
            { en: "You are all right.", en2: "{{Are you all right?}}" },
            {
              en: "I give this pen to your son.",
              en2: "{{Do I give this pen to your son?}}",
            },
            {
              en: "She asks their father today.",
              en2: "{{Does she ask their father today?}}",
            },
            {
              en: "In half an hour she comes home.",
              en2: "{{Does she come home in half an hour?}}",
            },
            {
              en: "I understand that English book.",
              en2: "{{Do I understand that English book?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Вопросы о времени по-английски можно задать так:</em>
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Который час?", en: "**What time is it?**" },
            {
              ru: "Ты (Вы) знаешь (знаете), который час?",
              en: "**Do you know what time it is?**",
            },
            {
              ru: "Когда (в какое время) Вы идете?",
              en: "**(At) what time do you go?**",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И еще несколько новых слов:</p>
        <VocabList
          items={[
            { en: "here", ru: "здесь" },
            { en: "little", ru: "маленький, мало" },
            { en: "never", ru: "никогда" },
            { en: "always", ru: "всегда" },
          ]}
        />
      </Group>
      <Group>
        <p>И новое числительное:</p>
        <VocabList items={[{ en: "twenty", ru: "двадцать" }]} />
      </Group>
      <Group>
        <p>
          Прочтите вслух следующие английские предложения и проверьте правильность своего
          произношения:
        </p>
        <p>
          What time is it?
          <br />
          It’s twenty minutes past five.
          <br />
          There’s little time to read a book.
          <br />I always look to the right.
          <br />
          Here’s an English letter.
          <br />
          Monday is the first day of the week.
          <br />
          Today is the third day.
          <br />I never talk to the driver.
        </p>
      </Group>
    </>
  );
}
