# Wuertbuerg — приложение на iPhone

## Как установить (один раз, ~5 минут, с компьютера)
1. Зайди на github.com под своим аккаунтом (kovaldmitry) → New repository → имя `wuertbuerg` → Public → Create.
2. На странице репозитория: «uploading an existing file» → перетащи ВСЁ содержимое этой папки (index.html, sw.js, manifest.json, иконки и папку pics) → Commit changes.
3. Settings → Pages → Source: «Deploy from a branch» → Branch: main, папка / (root) → Save.
4. Через 1–2 минуты сайт будет по адресу: https://kovaldmitry.github.io/wuertbuerg/

## На iPhone
1. Открой этот адрес в Safari (именно Safari).
2. Кнопка «Поделиться» → «На экран Домой» → «Добавить».
3. Запускай с иконки замка: откроется на весь экран, без адресной строки, и работает без интернета.

## Обновления
Новые версии Claude загружает в этот репозиторий сам. На телефоне закрой приложение и открой его снова.
Прогресс хранится в самом приложении на телефоне и при обновлении не пропадает.
Не удаляй иконку с экрана «Домой» — вместе с ней iOS удаляет и прогресс.

## Источники
- `snd/`: записи слов из открытых данных Lëtzebuerger Online Dictionnaire (LOD, Zenter fir d'Lëtzebuerger Sprooch, лицензия CC0), сжатые для телефона. Копия данных: github.com/robertoentringer/lod-mp3-mirror.
- Слова, уровни A1 и A2, род, множественное число и примеры: LOD, лицензия CC0. Записи примеров приложение берёт с lod.lu.
- Тренажёр «Мой, твой, его»: таблица форм по «Aspekte der luxemburgischen Syntax» (Melusina Press) и правилам LLO.lu, фразы со звуком из LOD (CC0). Виды заданий как в материалах INLL, LLO.lu и Lingolia, сами задания и истории написал Claude.
- Формы слов: spellux, Christoph Purschke, лицензия MIT.
- Выпуски подкаста и их тексты приложение загружает со страницы INLL, в этом репозитории их нет.
- Русские переводы слов и примеров сделал Claude, переводы фраз выпусков даёт MyMemory.
