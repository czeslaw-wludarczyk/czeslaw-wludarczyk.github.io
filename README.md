# Strona CWStudio

Statyczna strona (PL/EN, motyw jasny i ciemny) prezentująca CWS VCL Components i CWS FMX Components.
Nie wymaga serwera ani instalacji: wystarczy otworzyć `index.html`.

## Aktualizacja po zmianach w bibliotekach

Uruchom `Update-Catalog.bat`. Skrypt czyta biblioteki z Catalog Repository RAD Studio (niczego tam nie zmienia)
i odświeża `data\` oraz `assets\`: wersje, listę komponentów z unitu rejestrującego, ikony i zrzuty ekranu.

- **Nowy komponent w istniejącej bibliotece** pojawia się sam, gdy jest zarejestrowany na palecie.
  Opis pochodzi z README biblioteki; własny, dwujęzyczny wpisz w `descriptions` w `catalog\<id>.json`.
- **Nowa biblioteka**: skopiuj `catalog\_template.json` i wypełnij. Zapisz go jako `catalog\<id>.json`
  albo jako `cws-site.json` w folderze biblioteki w Catalog Repository (zostanie wykryty sam).
  Sekcja na stronie, pozycja w menu, filtr i blok instalacji powstają automatycznie.
- **Tabela porównania**: wiersze z pola `facts` w manifeście; ta sama etykieta łączy biblioteki w jednym wierszu.
- **Nowa kategoria palety**: dodaj jej polską i angielską nazwę w `catalog\groups.json`.

Inny folder Catalog Repository: `Update-Catalog.bat -CatalogRepository "D:\Sciezka"`.

## Pliki

| Plik | Rola |
| --- | --- |
| `index.html` | układ strony i polskie teksty |
| `js\site.js` | teksty angielskie, sekcje bibliotek, wyszukiwarka |
| `js\icons.js` | ikony na kartach, dobierane po nazwie klasy; nowy komponent bez wzorca dostaje ikonę kategorii |
| `css\site.css` | wygląd |
| `catalog\` | opisy bibliotek (edytowane ręcznie) |
| `data\`, `assets\` | pliki generowane, nie edytuj ręcznie |

## Publikacja

Strona działa na GitHub Pages: https://czeslaw-wludarczyk.github.io/

Po zmianach uruchom `Update-Catalog.bat`, sprawdź `index.html` w przeglądarce i wyślij zmiany:

```
git add -A
git commit -m "Aktualizacja katalogu"
git push
```

GitHub odświeża stronę sam, zwykle w ciągu kilku minut.
