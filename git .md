git switch -c feature/device-registration - значит создать и переключиться на новую ветку с именем feature/device-registration

git branch --show-current - показать текущую ветку

git add . - добавить все изменения в индекс (staging area) перед коммитом

git commit -m "сообщение" - создать коммит с указанным сообщением

git push - отправить изменения на удаленный репозиторий

git pull - получить изменения с удаленного репозитория и объединить с локальными

git merge branch-name - объединить указанную ветку с текущей веткой

git checkout branch-name - переключиться на указанную ветку

git log - показать историю коммитов текущей ветки

git status - показать текущее состояние рабочего каталога и индекса (staging area)

git diff - показать изменения в файлах, которые еще не были добавлены в индекс (staging area)

git reset HEAD file - удалить файл из индекса (staging area), оставив изменения в рабочем каталоге

git rm file - удалить файл из рабочего каталога и индекса (staging area)

git stash - временно сохранить все изменения в рабочем каталоге и индексе (staging area) для последующего восстановления

git stash pop - восстановить сохраненные изменения из stash и удалить их из stash

git stash apply - восстановить сохраненные изменения из stash без удаления их из stash

git stash list - показать список всех сохраненных stash

git stash drop stash@{0} - удалить указанный stash из списка stash

git stash clear - удалить все сохраненные stash из списка stash