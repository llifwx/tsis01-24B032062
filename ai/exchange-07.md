---
id: 7
date: 2026-12-03
tool: Claude Code (Claude desktop app)
model: claude-opus-5-5
stage: debugging
---
## Prompt summary
The student asked why the terminal header was missing in their browser.

## Exact prompt
````text
почемц в моем браузере нет этих штук наверху
````

## Complete response
The assistant's text messages of this turn, in order. Tool calls and their output are not included.

````text
Сайт в порядке: ваш браузер показывает **старую копию** страницы «Образование» из кеша. Главная у вас уже новая, поэтому на ней верхняя строка есть. На старой странице этой строки ещё не было, а новые стили к ней подтянулись, отсюда такой вид.

Вы открывали эту страницу до того, как я отключил долгое кеширование, а хостинг тогда велел хранить её 30 дней. Мои правки на сервере такую копию не удаляют, её можно сбросить только в браузере.

**Быстрый способ:** откройте каждую страницу, где нет верхней строки, и нажмите **Ctrl+F5** (Образование, Портфолио, О себе, Планы, Контакты).

**Сразу для всех страниц (Chrome или Edge):**
1. Откройте https://aminatoktarova.free.je и нажмите **F12**.
2. Не закрывая панель, нажмите правой кнопкой на значок обновления слева от адресной строки.
3. Выберите **«Очистка кеша и жёсткая перезагрузка»**.
4. Закройте панель и откройте остальные страницы.

Если на какой-то странице строки всё ещё нет, откройте сайт в режиме инкогнито (**Ctrl+Shift+N**): там старого кеша нет, и вы увидите то же, что увидит преподаватель.

Это касается только тех, кто заходил на сайт до исправления. Если преподаватель или тестировщик откроет его впервые, старой копии у них не будет. Новые правки тоже должны появляться сразу, без Ctrl+F5.
````

## Output used
Explanation: an old cached copy.

## Problems found
The cause was inferred from screenshots, not measured in the student's browser.

## Changes made
No code change.

## Verification sources
The student was asked to hard-reload.
