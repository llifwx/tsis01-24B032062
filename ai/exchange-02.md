---
id: 2
date: 2026-12-03
tool: Claude Code (Claude desktop app)
model: claude-opus-5-5
stage: implementation
---
## Prompt summary
The student supplied facts and answered the question form; the assistant built the first usable version.

## Exact prompt
````text
@"C:\Users\amina\Downloads\Telegram Desktop\amina-toktarova.zip" @"C:\Users\amina\Downloads\Toktarova Amina [redacted: student ID].pdf"
вот
````

## Complete response
The assistant's text messages of this turn, in order. Tool calls and their output are not included.

````text
[Question form shown to the student]
- Какую школу вы окончили? В присланных файлах её нет, а для сайта она обязательна. Напишите название (и город) через Other.
- Хобби, достижения и внеучебная активность: в файлах их нет. Отметьте подходящее и/или допишите через Other.
- Публиковать на сайте работу в Avantage One (должности и что вы делаете)?
- Какие контакты показать? Телефон и личную почту не публикую.
[Answers by the student]
- общеобразовательная школа 157
- играю на фортепиано гитаре и укулеле а так же на курсе волонтерства у меня был проект книжного клуба и игрового вечера,Волонтёрство,Музыка
- Кратко (Recommended)
- GitHub + LinkedIn
````

````text
Сайт собран локально: 6 страниц на трёх языках, на главной пианино, на котором можно сыграть. 13 автотестов проходят. В браузере проверила ширину 320 px (казахские страницы), форму и звук. Агентское ревью кода ещё идёт, потом исправлю найденное. Ничего не опубликовано, отчётов и презентации пока нет.

[redacted: discussion of another assignment, and private details from a CV and transcript]

Оценки, ID, дату рождения, телефон, почту и внутренние цифры работодателя на сайт не вынесла.

**Что нужно от вас:**
1. **InfinityFree.** Создайте аккаунт и поддомен, войдите в панели браузера.
2. **Тексты.** Прочитайте все три языка, особенно казахский. Я взяла «планы» из вашего LinkedIn-файла, а «достижение» (повышение) из CV. Проверьте и фразу «вечером сажусь за клавиши».
3. **AI Evidence.** Нужны не менее 6 **настоящих** промптов с полными ответами. Подделывать их я не буду, поэтому пишите правки сюда своими словами: дизайн, ошибки, тесты, рефакторинг.
4. **Тестировщик.** Покажите сайт одному человеку и пришлите его реальные замечания.
5. **Чекпоинты.** Какие прошли и что изменилось после них? Если их не было, спросите преподавателя сейчас, дедлайн 6 декабря.
6. **Рефлексия.** Пришлите свои мысли тезисами, помогу оформить в 400–600 слов.
````

## Output used
First usable version, commit 0780fa4: six pages in three languages, piano, message helper, 13 tests.

## Problems found
Kazakh wording, tests that did not prove their titles, no HTTPS redirect (found in the review).

## Changes made
See exchange 3.

## Verification sources
13 of 13 tests; layout checks at 320 px.
