window.CWS_CATALOG = {
    "generated":  "2026-12-27",
    "libraries":  [
                      {
                          "id":  "vcl",
                          "name":  "CWS VCL Components",
                          "framework":  "VCL",
                          "version":  "1.9.44",
                          "repo":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library",
                          "branch":  "master",
                          "video":  null,
                          "palette":  null,
                          "download":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/releases/latest",
                          "code":  "uses\n  CWSFluentColorsMulti;\n\nprocedure TForm1.FormCreate(Sender: TObject);\nbegin\n  RegisterThemeChange(HandleThemeChange);\n  FluentApplySystemTheme;            // auto-detect from Windows registry\n  HandleThemeChange;                 // first paint\nend;\n\nprocedure TForm1.HandleThemeChange;\nbegin\n  Color           := flNeutralBackground1;\n  Label1.Font.Color := flNeutralForeground1;\n  Invalidate;\nend;\n\nprocedure TForm1.FormDestroy(Sender: TObject);\nbegin\n  UnregisterThemeChange(HandleThemeChange);\nend;",
                          "facts":  [
                                        {
                                            "label":  {
                                                          "pl":  "RAD Studio",
                                                          "en":  "RAD Studio"
                                                      },
                                            "value":  {
                                                          "pl":  "Zalecane 11 Alexandria lub nowsze (rozwijana w 13.1)",
                                                          "en":  "11 Alexandria or newer recommended (developed in 13.1)"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "Platformy",
                                                          "en":  "Platforms"
                                                      },
                                            "value":  {
                                                          "pl":  "Win32, Win64",
                                                          "en":  "Win32, Win64"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "System",
                                                          "en":  "Operating system"
                                                      },
                                            "value":  {
                                                          "pl":  "Windows 10 lub nowszy",
                                                          "en":  "Windows 10 or newer"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "Instalacja",
                                                          "en":  "Installation"
                                                      },
                                            "value":  {
                                                          "pl":  "Pakiet GetIt lub ręcznie",
                                                          "en":  "GetIt package or manual"
                                                      }
                                        }
                                    ],
                          "license":  {
                                          "pl":  "MIT (wymagane przypisanie autorstwa)",
                                          "en":  "MIT (attribution required)"
                                      },
                          "tagline":  {
                                          "pl":  "Nowoczesne komponenty VCL w stylu Windows 11 / WinUI 3 dla Delphi",
                                          "en":  "Modern Windows 11 / WinUI 3 styled VCL components for Delphi"
                                      },
                          "summary":  {
                                          "pl":  "Kontrolki VCL oparte na tokenach kolorów Fluent UI v9: przyciski, pola edycji, siatki (także bazodanowa), menu, panele i wskaźniki postępu. Motyw jasny i ciemny podąża za ustawieniem Windows, rysowanie GDI+ uwzględnia DPI monitora.",
                                          "en":  "VCL controls based on the Fluent UI v9 color tokens: buttons, edits, grids (including a data-aware one), menus, panels and progress indicators. The light and dark theme follows the Windows setting; GDI+ drawing is DPI-aware."
                                      },
                          "requirements":  {
                                               "pl":  [
                                                          "Embarcadero Delphi / RAD Studio z frameworkiem VCL. Biblioteka powstała i jest rozwijana w RAD Studio 13.1 Florence (kompilator 37.0); zalecane RAD Studio 11 Alexandria lub nowsze.",
                                                          "Platformy docelowe: Win32 oraz Win64.",
                                                          "Windows 10 lub nowszy do uruchomienia aplikacji; Windows 11 (build 22000 lub nowszy) dla pełnego wyglądu Windows 11. Na starszych systemach komponenty działają poprawnie, lecz narożniki pozostają proste.",
                                                          "Brak wymaganych zależności firm trzecich — pakiety linkują się wyłącznie ze standardowymi rtl i vcl.",
                                                          "Wymagane przypisanie autorstwa: aplikacja zawierająca komponenty CWStudio musi w widoczny sposób (np. w oknie „O programie”) podawać informację: „Ta aplikacja wykorzystuje komponenty CWStudio autorstwa Czesława Włudarczyka”."
                                                      ],
                                               "en":  [
                                                          "Embarcadero Delphi / RAD Studio with the VCL framework. The library was created and is developed in RAD Studio 13.1 Florence (compiler 37.0); RAD Studio 11 Alexandria or newer recommended.",
                                                          "Target platforms: Win32 and Win64.",
                                                          "Windows 10 or newer to run your application; Windows 11 (build 22000 or newer) for the full Windows 11 look. On older systems the components still work correctly, but corners stay square.",
                                                          "No required third-party dependencies — the packages link only against the standard rtl and vcl.",
                                                          "Attribution required: an application built with CWStudio components must visibly include attribution (e.g. in the About box): \"This application uses CWStudio components by Czesław Włudarczyk\"."
                                                      ]
                                           },
                          "install":  {
                                          "pl":  [
                                                     "GetIt (zalecane): pobierz plik CWStudioComponents-github.json z najnowszego wydania na GitHubie.",
                                                     "W RAD Studio: Tools > GetIt Package Manager > Load Local Package i wskaż pobrany plik (wymaga aktywnej subskrypcji Update Subscription).",
                                                     "Zaakceptuj licencję. GetIt pobierze paczkę z GitHuba, zbuduje oba pakiety dla Win32 i Win64, doda ścieżki do Library path / Browsing path i zarejestruje pakiet projektowy w IDE 32- i 64-bitowym. Zrestartuj IDE, gdy GetIt o to poprosi.",
                                                     "Ręcznie: otwórz grupę projektów CWStudio_Components.groupproj i zbuduj CWStudio_ComponentsRT, a potem CWStudio_ComponentsDT, dla Win32 i Win64.",
                                                     "Ręcznie: kliknij prawym przyciskiem CWStudio_ComponentsDT i wybierz Install — komponenty pojawią się na palecie w zakładkach CWStudio_*.",
                                                     "Ręcznie: w Tools > Options > Language > Delphi > Library dodaj katalog z plikami .dcu do Library path (dla każdej platformy)."
                                                 ],
                                          "en":  [
                                                     "GetIt (recommended): download CWStudioComponents-github.json from the latest release on GitHub.",
                                                     "In RAD Studio: Tools > GetIt Package Manager > Load Local Package and select the downloaded file (requires an active Update Subscription).",
                                                     "Accept the license. GetIt downloads the payload from GitHub, builds both packages for Win32 and Win64, adds the Library path / Browsing path entries and registers the design-time package in both the 32-bit and the 64-bit IDE. Restart the IDE when GetIt asks for it.",
                                                     "Manual: open the CWStudio_Components.groupproj project group and build CWStudio_ComponentsRT, then CWStudio_ComponentsDT, for Win32 and Win64.",
                                                     "Manual: right-click CWStudio_ComponentsDT and choose Install — the components appear on the palette under the CWStudio_* pages.",
                                                     "Manual: in Tools > Options > Language > Delphi > Library add the folder containing the .dcu files to the Library path (for each platform)."
                                                 ]
                                      },
                          "images":  [
                                         {
                                             "src":  "assets/img/vcl/demo-dark.png",
                                             "alt":  {
                                                         "pl":  "CWStudio Components - motyw ciemny",
                                                         "en":  "CWStudio Components - dark theme"
                                                     },
                                             "theme":  "dark",
                                             "width":  1650,
                                             "height":  902
                                         },
                                         {
                                             "src":  "assets/img/vcl/demo-light.png",
                                             "alt":  {
                                                         "pl":  "CWStudio Components - motyw jasny",
                                                         "en":  "CWStudio Components - light theme"
                                                     },
                                             "theme":  "light",
                                             "width":  1650,
                                             "height":  902
                                         }
                                     ],
                          "groups":  [
                                         {
                                             "id":  "CWStudio_Shapes",
                                             "label":  {
                                                           "pl":  "Kształty",
                                                           "en":  "Shapes"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Panels",
                                             "label":  {
                                                           "pl":  "Panele",
                                                           "en":  "Panels"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Buttons",
                                             "label":  {
                                                           "pl":  "Przyciski",
                                                           "en":  "Buttons"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Edits",
                                             "label":  {
                                                           "pl":  "Pola edycji",
                                                           "en":  "Edits"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_ProgressBars",
                                             "label":  {
                                                           "pl":  "Wskaźniki postępu",
                                                           "en":  "Progress"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Menus",
                                             "label":  {
                                                           "pl":  "Menu i nawigacja",
                                                           "en":  "Menus and navigation"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_ScrollBoxes",
                                             "label":  {
                                                           "pl":  "Kontenery przewijane",
                                                           "en":  "Scroll boxes"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Forms",
                                             "label":  {
                                                           "pl":  "Formularze i okna",
                                                           "en":  "Forms and windows"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_ListBoxes",
                                             "label":  {
                                                           "pl":  "Listy",
                                                           "en":  "Lists"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Grids",
                                             "label":  {
                                                           "pl":  "Siatki i tabele",
                                                           "en":  "Grids and tables"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Labels",
                                             "label":  {
                                                           "pl":  "Etykiety",
                                                           "en":  "Labels"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Miscellaneous",
                                             "label":  {
                                                           "pl":  "Różne",
                                                           "en":  "Miscellaneous"
                                                       }
                                         }
                                     ],
                          "components":  [
                                             {
                                                 "name":  "TCWSShape",
                                                 "group":  "CWStudio_Shapes",
                                                 "unit":  "CWSShape",
                                                 "desc":  {
                                                              "pl":  "Lekka kontrolka graficzna GDI+: prostokąt, zaokrąglony prostokąt lub koło z wypełnieniem i opcjonalną ramką.",
                                                              "en":  "Lightweight GDI+ shape control: rectangle, rounded rectangle or circle with a fill and optional border."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSShape.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSAvatar",
                                                 "group":  "CWStudio_Shapes",
                                                 "unit":  "CWSAvatar",
                                                 "desc":  {
                                                              "pl":  "Awatar w kształcie koła lub prostokąta, pokazujący zdjęcie albo wyśrodkowane inicjały.",
                                                              "en":  "Circular, rectangular or rounded avatar showing a picture or centered initials."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSAvatar.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSCornerPanel",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSCornerPanel",
                                                 "desc":  {
                                                              "pl":  "Panel z konfigurowalnymi zaokrąglonymi narożnikami i kolorową ramką.",
                                                              "en":  "Panel with configurable rounded corners and a colored border."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSCornerPanel.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSSettingsPanel",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSSettingsPanel",
                                                 "desc":  {
                                                              "pl":  "Klikalny panel w stylu karty z zaokrąglonym tłem GDI+ oraz zdarzeniami hover i click.",
                                                              "en":  "Clickable card-style container with a GDI+ rounded background and hover and click events."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSSettingsPanel.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSOptionsPanel",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSOptionsPanel",
                                                 "desc":  {
                                                              "pl":  "Rozwijana karta ustawień w stylu Windows 11 z nagłówkiem i dowolną liczbą sekcji.",
                                                              "en":  "Windows 11 style expandable settings card with a header and any number of content sections."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSOptionsPanel.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk Fluent (Primary, Neutral, Custom) z ikoną z fontu lub listy obrazów w dowolnym położeniu.",
                                                              "en":  "Fluent button (Primary, Neutral or Custom) with font-glyph or image-list icons placed on any side."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSStoreButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSStoreButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk w stylu Microsoft Store z opisem i animowanym wskaźnikiem aktywności.",
                                                              "en":  "Microsoft Store style button with a description and an animated activity indicator."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSStoreButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSMenuButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSMenuButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk paska bocznego (menu hamburger) z obsługą grupowania.",
                                                              "en":  "Sidebar (hamburger menu) button with grouping support."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSMenuButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSRadioButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSRadioButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk radiowy w stylu Windows 11 z wygładzonym pierścieniem i kolorami dla każdego stanu.",
                                                              "en":  "Windows 11 style radio button with an anti-aliased ring and dot and per-state colors."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSRadioButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSCheckBox",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSCheckBox",
                                                 "desc":  {
                                                              "pl":  "Pole wyboru w stylu Windows 11 z zaokrąglonym wskaźnikiem i kolorami dla każdego stanu.",
                                                              "en":  "Windows 11 style check box with a rounded box, anti-aliased check mark and per-state colors."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSCheckBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSSwitch",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSSwitch",
                                                 "desc":  {
                                                              "pl":  "Przełącznik w stylu Windows 11 z charakterystyczną animacją rozciągającej się gałki.",
                                                              "en":  "Windows 11 style toggle switch with the characteristic stretching-knob animation."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSSwitch.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSEdit",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSEdit",
                                                 "desc":  {
                                                              "pl":  "Pole edycji Fluent z wbudowanymi przyciskami akcji: czyszczenie, szukanie, pokaż hasło i własne.",
                                                              "en":  "Fluent edit box with built-in action buttons: clear, search, password reveal and custom."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSEdit.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSEditMask",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSEditMask",
                                                 "desc":  {
                                                              "pl":  "Pole edycji z maską wejścia, walidacją i standardowym edytorem maski w czasie projektowania.",
                                                              "en":  "Edit box with an input mask, validation and the standard Input Mask Editor at design time."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSEditMask.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSComboBox",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSComboBox",
                                                 "desc":  {
                                                              "pl":  "ComboBox z listą rozwijaną rysowaną przez GDI+, własnym paskiem przewijania i obsługą klawiatury.",
                                                              "en":  "ComboBox with a GDI+ drop-down, its own scroll bar and full keyboard support."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSComboBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSMemo",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSMemo",
                                                 "desc":  {
                                                              "pl":  "Wielowierszowe pole tekstowe z dyskretnymi, zanikającymi paskami przewijania w stylu Fluent.",
                                                              "en":  "Multi-line text box with subtle, fading Fluent scroll bars in both directions."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSMemo.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSDatePicker",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSDatePicker",
                                                 "desc":  {
                                                              "pl":  "Wybór daty z rozwijanym kalendarzem w stylu Windows 11 oraz widokami dni, miesięcy i lat.",
                                                              "en":  "Date picker with a Windows 11 style drop-down calendar and day, month and year views."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSDatePicker.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSProgressCircle",
                                                 "group":  "CWStudio_ProgressBars",
                                                 "unit":  "CWSProgressCircle",
                                                 "desc":  {
                                                              "pl":  "Animowany kołowy wskaźnik postępu z kątem startowym, etykietą tekstową i zaokrąglonymi końcami.",
                                                              "en":  "Animated circular progress indicator with a start angle, text label and rounded line caps."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSProgressCircle.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSProgressBar",
                                                 "group":  "CWStudio_ProgressBars",
                                                 "unit":  "CWSProgressBar",
                                                 "desc":  {
                                                              "pl":  "Poziomy pasek postępu w stylu Windows 11 z zaokrąglonymi lub prostymi końcami i płynną animacją.",
                                                              "en":  "Windows 11 style horizontal progress bar with rounded or flat ends and smooth value animation."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSProgressBar.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSIndicatorLoading",
                                                 "group":  "CWStudio_ProgressBars",
                                                 "unit":  "CWSIndicatorLoading",
                                                 "desc":  {
                                                              "pl":  "Przezroczysty, animowany wskaźnik aktywności w czterech stylach, bez własnego okna.",
                                                              "en":  "Transparent animated activity indicator in four styles, drawn without a window of its own."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSIndicatorLoading.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSPopupMenu",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSPopupMenu",
                                                 "desc":  {
                                                              "pl":  "Menu kontekstowe w stylu Windows 11 oparte na TPopupMenu, z zaokrąglonymi rogami, cieniem i podmenu.",
                                                              "en":  "Windows 11 style context menu based on TPopupMenu, with rounded corners, soft shadow and submenus."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSPopupMenu.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSFlayoutPopupMenu",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSFlayoutPopupMenu",
                                                 "desc":  {
                                                              "pl":  "CommandBarFlyout z WinUI 3: poziomy pasek poleceń z listą poleceń dodatkowych.",
                                                              "en":  "WinUI 3 CommandBarFlyout: a horizontal command bar with an overflow list of secondary commands."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSFlayoutPopupMenu.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSSystemMenu",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSSystemMenu",
                                                 "desc":  {
                                                              "pl":  "Systemowe menu okna (Alt+Spacja, ikona paska tytułu) narysowane jako menu w stylu Windows 11.",
                                                              "en":  "Window system menu (Alt+Space, title bar icon) drawn as a Windows 11 style popup menu."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSSystemMenu.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSScrollBox",
                                                 "group":  "CWStudio_ScrollBoxes",
                                                 "unit":  "CWSScrollBox",
                                                 "desc":  {
                                                              "pl":  "Przewijany kontener z pływającymi paskami przewijania w stylu Fluent, które nie zajmują miejsca.",
                                                              "en":  "Scrollable container with floating Fluent overlay scroll bars that do not take up space."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSScrollBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSDimOverlay",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSDimOverlay",
                                                 "desc":  {
                                                              "pl":  "Warstwa przyciemniająca formularz pod okna modalne, z wbudowanym wskaźnikiem aktywności.",
                                                              "en":  "Form dimming layer for modal dialogs, with a built-in activity indicator and fade animation."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSDimOverlay.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSAfterFormShow",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSAfterFormShow",
                                                 "desc":  {
                                                              "pl":  "Wywołuje zdarzenie OnAfterShow po pełnym wyrenderowaniu formularza.",
                                                              "en":  "Raises OnAfterShow once the form has been fully rendered."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSAfterFormShow.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSHint",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSHint",
                                                 "desc":  {
                                                              "pl":  "Zastępuje standardowy hint aplikacji dymkiem w stylu Windows 11; wystarczy jeden na formie głównej.",
                                                              "en":  "Replaces the application's standard hint with a Windows 11 style bubble; drop one on the main form."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSHint.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSListBox",
                                                 "group":  "CWStudio_ListBoxes",
                                                 "unit":  "CWSListBox",
                                                 "desc":  {
                                                              "pl":  "Lista w stylu Fluent z dyskretnym, zanikającym paskiem przewijania.",
                                                              "en":  "Fluent list box with a discreet, fading scroll bar."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSListBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSStringGrid",
                                                 "group":  "CWStudio_Grids",
                                                 "unit":  "CWSStringGrid",
                                                 "desc":  {
                                                              "pl":  "Siatka tekstowa z paskami Fluent, naprzemiennymi kolorami wierszy i zaokrąglonymi narożnikami.",
                                                              "en":  "Plain text grid with Fluent scroll bars, alternating row colors and rounded corners."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSStringGrid.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSDBGrid",
                                                 "group":  "CWStudio_Grids",
                                                 "unit":  "CWSDBGrid",
                                                 "desc":  {
                                                              "pl":  "Siatka danych opakowująca TDBGrid: paski Fluent, sortowanie kliknięciem w nagłówek i zaznaczanie wielu rekordów.",
                                                              "en":  "Data grid wrapping TDBGrid with Fluent scroll bars, click-to-sort headers and multi-record selection."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSDBGrid.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSLabelColumn",
                                                 "group":  "CWStudio_Labels",
                                                 "unit":  "CWSLabelColumn",
                                                 "desc":  {
                                                              "pl":  "Dwukolumnowa etykieta z niezależnymi czcionkami i automatycznym przewijaniem tekstu, który się nie mieści.",
                                                              "en":  "Two-column label with independent fonts and automatic marquee scrolling for text that does not fit."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSLabelColumn.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSLabelTrend",
                                                 "group":  "CWStudio_Labels",
                                                 "unit":  "CWSLabelTrend",
                                                 "desc":  {
                                                              "pl":  "Etykieta-pigułka do tagów statusu, z opcjonalną ramką i ikonami po obu stronach tekstu.",
                                                              "en":  "Pill-shaped badge label for status tags, with optional border and icons on either side."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSLabelTrend.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             },
                                             {
                                                 "name":  "TCWSShadow",
                                                 "group":  "CWStudio_Miscellaneous",
                                                 "unit":  "CWSShadow",
                                                 "desc":  {
                                                              "pl":  "Miękki, półprzezroczysty cień dla dowolnej kontrolki, podążający za jej kształtem i położeniem.",
                                                              "en":  "Soft semi-transparent shadow for any control, following its shape, size and position."
                                                          },
                                                 "icon":  "assets/icons/vcl/TCWSShadow.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Components-Library/blob/master/README.md#-components"
                                             }
                                         ]
                      },
                      {
                          "id":  "fmx",
                          "name":  "CWS FMX Components",
                          "framework":  "FMX",
                          "version":  "1.0.29",
                          "repo":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library",
                          "branch":  "master",
                          "video":  "https://youtu.be/SeDfsjH6dpA",
                          "palette":  "assets/palette/fmx.html",
                          "download":  null,
                          "code":  "uses CWSFMX.WinUI.Form, CWSFMX.WinUI.TitleBar, CWSFMX.WinUI.Theme;\n\ntype\n  TMainForm = class(TCWSFMXFormWinUI)   // instead of TForm\n\nProgress := TCWSFMXSectionProgress.Create(Self);\nProgress.Parent := Self;\nProgress.SetBounds(16, 16, 760, 64);\nProgress.Sections.Add('New', 52);\nProgress.Sections.Add('Accepted', 27);\nProgress.Sections.Add('Reserve list', 13, TAlphaColors.Gold);\nProgress.Sections.Add('Rejected', 8);",
                          "facts":  [
                                        {
                                            "label":  {
                                                          "pl":  "RAD Studio",
                                                          "en":  "RAD Studio"
                                                      },
                                            "value":  {
                                                          "pl":  "13",
                                                          "en":  "13"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "Platformy",
                                                          "en":  "Platforms"
                                                      },
                                            "value":  {
                                                          "pl":  "Win32, Win64",
                                                          "en":  "Win32, Win64"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "System",
                                                          "en":  "Operating system"
                                                      },
                                            "value":  {
                                                          "pl":  "Windows; tło Mica od Windows 11 22H2",
                                                          "en":  "Windows; Mica backdrop from Windows 11 22H2"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "Instalacja",
                                                          "en":  "Installation"
                                                      },
                                            "value":  {
                                                          "pl":  "Skrypt Install.bat lub ręcznie",
                                                          "en":  "Install.bat script or manual"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "Paleta kolorów",
                                                          "en":  "Color palette"
                                                      },
                                            "value":  {
                                                          "pl":  "Strona HTML z tokenami motywu jasnego i ciemnego (od 1.0.25)",
                                                          "en":  "HTML page with the light and dark theme tokens (since 1.0.25)"
                                                      }
                                        }
                                    ],
                          "license":  {
                                          "pl":  "MIT z wymogiem przypisania autorstwa",
                                          "en":  "MIT with attribution requirement"
                                      },
                          "tagline":  {
                                          "pl":  "Komponenty FireMonkey w stylu WinUI 3 / Windows 11",
                                          "en":  "FireMonkey components with the WinUI 3 / Windows 11 look"
                                      },
                          "summary":  {
                                          "pl":  "Kontrolki FireMonkey odwzorowujące WinUI 3: formularz z własnym paskiem tytułu i tłem Mica, NavigationView, ContentDialog, TableView i ListView z trybem wirtualnym, pola edycji oraz selektory daty i czasu. W zestawie aplikacja demo.",
                                          "en":  "FireMonkey controls modelled on WinUI 3: a form with a custom title bar and Mica backdrop, NavigationView, ContentDialog, TableView and ListView with a virtual mode, edit controls, date and time pickers. A demo application is included."
                                      },
                          "requirements":  {
                                               "pl":  [
                                                          "RAD Studio 13 (Delphi z frameworkiem FireMonkey); IDE musi być zamknięte podczas instalacji, a repozytorium może leżeć w dowolnym folderze (klon Git lub kopia).",
                                                          "Platformy: Win32 i Win64 (Windows).",
                                                          "Własny pasek tytułu jest zaimplementowany tylko dla Windows; na innych platformach formularz używa natywnego paska.",
                                                          "Tło Mica / Mica Alt / Acrylic wymaga Windows 11 22H2 lub nowszego; starsze systemy pokazują jednolity kolor motywu.",
                                                          "Wymagane przypisanie autorstwa: aplikacja zbudowana z komponentami CWStudio musi w widocznym miejscu (np. w oknie „O programie”) wymienić autora, na przykład: „Uses CWStudio components by Czesław Włudarczyk”."
                                                      ],
                                               "en":  [
                                                          "RAD Studio 13 (Delphi with the FireMonkey framework); the IDE must be closed during installation, and the repository can be in any folder (a Git clone or a copy).",
                                                          "Platforms: Win32 and Win64 (Windows).",
                                                          "The custom title bar chrome is implemented only for Windows; on other platforms the form uses the native caption.",
                                                          "The Mica / Mica Alt / Acrylic backdrop needs Windows 11 22H2 or newer; older systems show the solid theme color.",
                                                          "Attribution required: an application built with CWStudio components has to name the author somewhere visible, for example in its About box: \"Uses CWStudio components by Czesław Włudarczyk\"."
                                                      ]
                                           },
                          "install":  {
                                          "pl":  [
                                                     "Zamknij RAD Studio i uruchom Install.bat (lub powershell -NoProfile -ExecutionPolicy Bypass -File Install.ps1) w folderze repozytorium.",
                                                     "Skrypt buduje CWSFMXComponents (runtime) i dclCWSFMXComponents (design-time) dla Win32 i Win64 przez msbuild.",
                                                     "Skrypt rejestruje pakiet projektowy w 32- i 64-bitowym IDE oraz dodaje <repo>\\Lib\\$(Platform)\\Release do Library Path i <repo>\\Source do Browsing Path.",
                                                     "Ręcznie: otwórz CWSFMXComponents.groupproj, zbuduj CWSFMXComponents dla Win32 (i Win64), kliknij prawym przyciskiem dclCWSFMXComponents (Win32) i wybierz Install, a potem dodaj <repo>\\Source do Library Path."
                                                 ],
                                          "en":  [
                                                     "Close RAD Studio and run Install.bat (or powershell -NoProfile -ExecutionPolicy Bypass -File Install.ps1) in the repository folder.",
                                                     "The script builds CWSFMXComponents (runtime) and dclCWSFMXComponents (design time) for Win32 and Win64 with msbuild.",
                                                     "It registers the design-time package for the 32-bit and the 64-bit IDE and adds <repo>\\Lib\\$(Platform)\\Release to the Library Path and <repo>\\Source to the Browsing Path.",
                                                     "Manual: open CWSFMXComponents.groupproj, build CWSFMXComponents for Win32 (and Win64), right-click dclCWSFMXComponents (Win32) and choose Install, then add <repo>\\Source to the Library Path."
                                                 ]
                                      },
                          "images":  [
                                         {
                                             "src":  "assets/img/fmx/demo.gif",
                                             "alt":  {
                                                         "pl":  "Aplikacja demo z tłem Mica: strona główna, sortowanie tabeli, SectionProgress i przełączenie z motywu ciemnego na jasny",
                                                         "en":  "The demo application with the Mica backdrop: home page, sorting a table, SectionProgress and the switch from the dark to the light theme"
                                                     },
                                             "theme":  "any",
                                             "width":  1100,
                                             "height":  720
                                         },
                                         {
                                             "src":  "assets/img/fmx/home-dark.png",
                                             "alt":  {
                                                         "pl":  "Strona główna, motyw ciemny",
                                                         "en":  "Home page, dark theme"
                                                     },
                                             "theme":  "dark",
                                             "width":  1186,
                                             "height":  733
                                         },
                                         {
                                             "src":  "assets/img/fmx/home-light.png",
                                             "alt":  {
                                                         "pl":  "Strona główna, motyw jasny",
                                                         "en":  "Home page, light theme"
                                                     },
                                             "theme":  "light",
                                             "width":  1186,
                                             "height":  733
                                         },
                                         {
                                             "src":  "assets/img/fmx/sections-dark.png",
                                             "alt":  {
                                                         "pl":  "TCWSFMXSectionProgress: pasek, wykres kołowy, pierścień, paski i linie",
                                                         "en":  "TCWSFMXSectionProgress: bar, pie, ring, bars and lines"
                                                     },
                                             "theme":  "dark",
                                             "width":  1186,
                                             "height":  733
                                         },
                                         {
                                             "src":  "assets/img/fmx/tablecells-light.png",
                                             "alt":  {
                                                         "pl":  "TCWSFMXTableView z awatarami, ocenami, postępem i przyciskami w komórkach",
                                                         "en":  "TCWSFMXTableView with avatars, ratings, progress and buttons in cells"
                                                     },
                                             "theme":  "light",
                                             "width":  1186,
                                             "height":  733
                                         },
                                         {
                                             "src":  "assets/img/fmx/settings-dark.png",
                                             "alt":  {
                                                         "pl":  "TCWSFMXSettingsCard i TCWSFMXSettingsExpander",
                                                         "en":  "TCWSFMXSettingsCard and TCWSFMXSettingsExpander"
                                                     },
                                             "theme":  "dark",
                                             "width":  1186,
                                             "height":  733
                                         },
                                         {
                                             "src":  "assets/img/fmx/dialog-light.png",
                                             "alt":  {
                                                         "pl":  "TCWSFMXContentDialog z formularzem logowania",
                                                         "en":  "TCWSFMXContentDialog with a sign-in form"
                                                     },
                                             "theme":  "light",
                                             "width":  1186,
                                             "height":  733
                                         }
                                     ],
                          "groups":  [
                                         {
                                             "id":  "CWStudio_Buttons",
                                             "label":  {
                                                           "pl":  "Przyciski",
                                                           "en":  "Buttons"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_ProgressBars",
                                             "label":  {
                                                           "pl":  "Wskaźniki postępu",
                                                           "en":  "Progress"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Edits",
                                             "label":  {
                                                           "pl":  "Pola edycji",
                                                           "en":  "Edits"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_DateTime",
                                             "label":  {
                                                           "pl":  "Data i czas",
                                                           "en":  "Date and time"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_ScrollBoxes",
                                             "label":  {
                                                           "pl":  "Kontenery przewijane",
                                                           "en":  "Scroll boxes"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Labels",
                                             "label":  {
                                                           "pl":  "Etykiety",
                                                           "en":  "Labels"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Panels",
                                             "label":  {
                                                           "pl":  "Panele",
                                                           "en":  "Panels"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Grids",
                                             "label":  {
                                                           "pl":  "Siatki i tabele",
                                                           "en":  "Grids and tables"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_ListBoxes",
                                             "label":  {
                                                           "pl":  "Listy",
                                                           "en":  "Lists"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Shapes",
                                             "label":  {
                                                           "pl":  "Kształty",
                                                           "en":  "Shapes"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Menus",
                                             "label":  {
                                                           "pl":  "Menu i nawigacja",
                                                           "en":  "Menus and navigation"
                                                       }
                                         },
                                         {
                                             "id":  "CWStudio_Forms",
                                             "label":  {
                                                           "pl":  "Formularze i okna",
                                                           "en":  "Forms and windows"
                                                       }
                                         }
                                     ],
                          "components":  [
                                             {
                                                 "name":  "TCWSFMXButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.Button",
                                                 "desc":  {
                                                              "pl":  "Przycisk WinUI 3 w stylach standardowym, akcentowym i subtelnym, z ikoną z glifu, SVG lub listy obrazów.",
                                                              "en":  "WinUI 3 button in standard, accent and subtle styles, with glyph, SVG or image-list icons."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxbutton"
                                             },
                                             {
                                                 "name":  "TCWSFMXRepeatButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.RepeatButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk powtarzający OnClick w ustawionych odstępach, dopóki jest wciśnięty.",
                                                              "en":  "Button that repeats OnClick at a set interval while it is held down."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXRepeatButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxrepeatbutton"
                                             },
                                             {
                                                 "name":  "TCWSFMXDropDownButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.DropDownButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk ze strzałką, który rozwija menu WinUI MenuFlyout.",
                                                              "en":  "Button with a chevron that drops down a WinUI MenuFlyout."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXDropDownButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxdropdownbutton"
                                             },
                                             {
                                                 "name":  "TCWSFMXToggleButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.ToggleButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk zachowujący stan wciśnięcia, ze stanami: wyłączony, włączony i pośredni.",
                                                              "en":  "Button that stays pressed, with unchecked, checked and indeterminate states."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXToggleButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtogglebutton"
                                             },
                                             {
                                                 "name":  "TCWSFMXHyperlinkButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.HyperlinkButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk w formie łącza z subtelnym tłem, otwierający adres URI w domyślnej aplikacji.",
                                                              "en":  "Link-style button with subtle backgrounds that opens a URI in the default application."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXHyperlinkButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxhyperlinkbutton"
                                             },
                                             {
                                                 "name":  "TCWSFMXSplitButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.SplitButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk z akcją główną i osobną częścią rozwijającą menu lub siatkę wyboru.",
                                                              "en":  "Button with a primary action and a separate drop-down part for a menu or a grid flyout."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXSplitButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxsplitbutton-tcwsfmxtogglesplitbutton"
                                             },
                                             {
                                                 "name":  "TCWSFMXToggleSplitButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.SplitButton",
                                                 "desc":  {
                                                              "pl":  "SplitButton, którego część główna przełącza stan zaznaczenia, z opcjonalną siatką ikon.",
                                                              "en":  "SplitButton whose primary part toggles a checked state, with an optional grid of icons."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXToggleSplitButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxsplitbutton-tcwsfmxtogglesplitbutton"
                                             },
                                             {
                                                 "name":  "TCWSFMXCheckBox",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.CheckBox",
                                                 "desc":  {
                                                              "pl":  "Pole wyboru WinUI 3 z animowanym znacznikiem i opcjonalnym trzecim stanem.",
                                                              "en":  "WinUI 3 check box with an animated check mark and an optional third state."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXCheckBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxcheckbox"
                                             },
                                             {
                                                 "name":  "TCWSFMXToggleSwitch",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.ToggleSwitch",
                                                 "desc":  {
                                                              "pl":  "Przełącznik WinUI 3 z przeciąganą gałką, nagłówkiem i tekstami włączony / wyłączony.",
                                                              "en":  "WinUI 3 toggle switch with a draggable knob, header and On / Off text."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXToggleSwitch.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtoggleswitch"
                                             },
                                             {
                                                 "name":  "TCWSFMXSlider",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.Slider",
                                                 "desc":  {
                                                              "pl":  "Suwak WinUI 3 ze znacznikami, krokami, orientacją pionową i obsługą klawiatury.",
                                                              "en":  "WinUI 3 slider with ticks, steps, vertical orientation and keyboard control."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXSlider.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxslider"
                                             },
                                             {
                                                 "name":  "TCWSFMXRadioButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.RadioButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk radiowy WinUI 3 z wyborem opartym na nazwie grupy.",
                                                              "en":  "WinUI 3 radio button with selection based on a group name."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXRadioButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxradiobutton-tcwsfmxradiobuttons"
                                             },
                                             {
                                                 "name":  "TCWSFMXRadioButtons",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.RadioButton",
                                                 "desc":  {
                                                              "pl":  "Grupa przycisków radiowych WinUI 3 z nagłówkiem, wieloma kolumnami i nawigacją strzałkami.",
                                                              "en":  "WinUI 3 radio button group with a header, multiple columns and arrow-key navigation."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXRadioButtons.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxradiobutton-tcwsfmxradiobuttons"
                                             },
                                             {
                                                 "name":  "TCWSFMXRatingControl",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.RatingControl",
                                                 "desc":  {
                                                              "pl":  "Kontrolka oceny gwiazdkami z połówkami, podpisem i podglądem po najechaniu.",
                                                              "en":  "Star rating control with half-star values, a caption and hover preview."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXRatingControl.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxratingcontrol"
                                             },
                                             {
                                                 "name":  "TCWSFMXRailButton",
                                                 "group":  "CWStudio_Buttons",
                                                 "unit":  "CWSFMX.WinUI.RailButton",
                                                 "desc":  {
                                                              "pl":  "Przycisk paska nawigacji z ikoną nad krótką etykietą, jak w aplikacji Microsoft Store.",
                                                              "en":  "Navigation rail button with an icon above a short label, as in the Microsoft Store app."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXRailButton.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxrailbutton"
                                             },
                                             {
                                                 "name":  "TCWSFMXProgressBar",
                                                 "group":  "CWStudio_ProgressBars",
                                                 "unit":  "CWSFMX.WinUI.Progress",
                                                 "desc":  {
                                                              "pl":  "Pasek postępu WinUI 3 w trybie określonym i nieokreślonym, ze stanami wstrzymania i błędu.",
                                                              "en":  "WinUI 3 progress bar with determinate and indeterminate modes and paused and error states."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXProgressBar.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxprogressbar-tcwsfmxprogressring"
                                             },
                                             {
                                                 "name":  "TCWSFMXProgressRing",
                                                 "group":  "CWStudio_ProgressBars",
                                                 "unit":  "CWSFMX.WinUI.Progress",
                                                 "desc":  {
                                                              "pl":  "Pierścień postępu WinUI 3, określony lub nieokreślony, z zaokrąglonymi końcami.",
                                                              "en":  "WinUI 3 progress ring, determinate or indeterminate, with round caps."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXProgressRing.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxprogressbar-tcwsfmxprogressring"
                                             },
                                             {
                                                 "name":  "TCWSFMXProgressGauge",
                                                 "group":  "CWStudio_ProgressBars",
                                                 "unit":  "CWSFMX.WinUI.ProgressGauge",
                                                 "desc":  {
                                                              "pl":  "Kołowy wskaźnik postępu jako pierścień lub półpierścień, z segmentami i tekstem wartości.",
                                                              "en":  "Circular determinate gauge as a ring or half ring, with segments and value text."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXProgressGauge.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxprogressgauge"
                                             },
                                             {
                                                 "name":  "TCWSFMXSectionProgress",
                                                 "group":  "CWStudio_ProgressBars",
                                                 "unit":  "CWSFMX.WinUI.SectionProgress",
                                                 "desc":  {
                                                              "pl":  "Wskaźnik postępu podzielony na nazwane, kolorowe sekcje: pasek, wykres kołowy lub pierścień z legendą.",
                                                              "en":  "Progress control split into named, colored sections, as bar, pie or ring, with a legend."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXSectionProgress.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxsectionprogress"
                                             },
                                             {
                                                 "name":  "TCWSFMXTextBox",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSFMX.WinUI.TextBox",
                                                 "desc":  {
                                                              "pl":  "Jednowierszowe pole tekstowe WinUI 3 z nagłówkiem, podpowiedzią i przyciskiem czyszczenia.",
                                                              "en":  "WinUI 3 single-line text box with header, placeholder and clear button."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXTextBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtextbox"
                                             },
                                             {
                                                 "name":  "TCWSFMXPasswordBox",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSFMX.WinUI.PasswordBox",
                                                 "desc":  {
                                                              "pl":  "Pole hasła WinUI 3 z przyciskiem podglądu i ochroną schowka.",
                                                              "en":  "WinUI 3 password box with a reveal button and clipboard protection."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXPasswordBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxpasswordbox"
                                             },
                                             {
                                                 "name":  "TCWSFMXNumberBox",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSFMX.WinUI.NumberBox",
                                                 "desc":  {
                                                              "pl":  "Numeryczne pole tekstowe z obliczaniem wyrażeń, zakresem, krokiem i opcjonalnymi przyciskami.",
                                                              "en":  "Numeric text box with expression evaluation, range, steps and optional spin buttons."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXNumberBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxnumberbox"
                                             },
                                             {
                                                 "name":  "TCWSFMXAutoSuggestBox",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSFMX.WinUI.AutoSuggestBox",
                                                 "desc":  {
                                                              "pl":  "Pole tekstowe z listą podpowiedzi rozwijaną podczas pisania.",
                                                              "en":  "Text box with a drop-down list of suggestions that appears while the user types."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXAutoSuggestBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxautosuggestbox"
                                             },
                                             {
                                                 "name":  "TCWSFMXMemo",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSFMX.WinUI.Memo",
                                                 "desc":  {
                                                              "pl":  "Wielowierszowe pole tekstowe WinUI 3 z paskami Fluent, zawijaniem wierszy i nagłówkiem.",
                                                              "en":  "Multi-line WinUI 3 text box with Fluent scroll bars, wrapping and a header."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXMemo.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxmemo"
                                             },
                                             {
                                                 "name":  "TCWSFMXComboBox",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSFMX.WinUI.ComboBox",
                                                 "desc":  {
                                                              "pl":  "ComboBox WinUI 3 z listą rozwijaną w stylu motywu, zamknięty lub edytowalny.",
                                                              "en":  "WinUI 3 combo box with a themed drop-down list, closed or editable."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXComboBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxcombobox"
                                             },
                                             {
                                                 "name":  "TCWSFMXColorPicker",
                                                 "group":  "CWStudio_Edits",
                                                 "unit":  "CWSFMX.WinUI.ColorPicker",
                                                 "desc":  {
                                                              "pl":  "Selektor koloru WinUI 3 ze spektrum, suwakami, polami RGB/HSV, hex i obsługą przezroczystości.",
                                                              "en":  "WinUI 3 color picker with a spectrum, sliders, RGB/HSV and hex inputs and alpha support."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXColorPicker.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxcolorpicker"
                                             },
                                             {
                                                 "name":  "TCWSFMXCalendarView",
                                                 "group":  "CWStudio_DateTime",
                                                 "unit":  "CWSFMX.WinUI.CalendarView",
                                                 "desc":  {
                                                              "pl":  "Kalendarz WinUI 3 z widokami miesiąca, roku i dekady oraz animowaną nawigacją.",
                                                              "en":  "WinUI 3 calendar with month, year and decade views and animated navigation."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXCalendarView.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxcalendarview"
                                             },
                                             {
                                                 "name":  "TCWSFMXCalendarDatePicker",
                                                 "group":  "CWStudio_DateTime",
                                                 "unit":  "CWSFMX.WinUI.CalendarDatePicker",
                                                 "desc":  {
                                                              "pl":  "Pole daty otwierające kalendarz; wybór dnia ustawia datę.",
                                                              "en":  "Date box that opens a calendar flyout; picking a day sets the date."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXCalendarDatePicker.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxcalendardatepicker"
                                             },
                                             {
                                                 "name":  "TCWSFMXDatePicker",
                                                 "group":  "CWStudio_DateTime",
                                                 "unit":  "CWSFMX.WinUI.DatePicker",
                                                 "desc":  {
                                                              "pl":  "Selektor daty WinUI 3 z kolumnami miesiąca, dnia i roku według formatu daty systemu.",
                                                              "en":  "WinUI 3 date picker with month, day and year columns that follow the system date format."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXDatePicker.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxdatepicker"
                                             },
                                             {
                                                 "name":  "TCWSFMXTimePicker",
                                                 "group":  "CWStudio_DateTime",
                                                 "unit":  "CWSFMX.WinUI.TimePicker",
                                                 "desc":  {
                                                              "pl":  "Selektor czasu WinUI 3 z zapętlonymi kolumnami godzin i minut oraz opcjonalną kolumną AM/PM.",
                                                              "en":  "WinUI 3 time picker with looping hour and minute columns and an optional AM/PM column."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXTimePicker.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtimepicker"
                                             },
                                             {
                                                 "name":  "TCWSFMXScrollBox",
                                                 "group":  "CWStudio_ScrollBoxes",
                                                 "unit":  "CWSFMX.WinUI.ScrollBox",
                                                 "desc":  {
                                                              "pl":  "Kontener przewijany z paskami ScrollViewer z WinUI 3, zaokrąglonymi narożnikami i przewijaniem klawiaturą.",
                                                              "en":  "Scroll box with WinUI 3 ScrollViewer scroll bars, rounded corners and keyboard scrolling."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXScrollBox.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxscrollbox"
                                             },
                                             {
                                                 "name":  "TCWSFMXTextBlock",
                                                 "group":  "CWStudio_Labels",
                                                 "unit":  "CWSFMX.WinUI.TextBlock",
                                                 "desc":  {
                                                              "pl":  "Tekst tylko do odczytu WinUI 3 ze stylami typografii, zawijaniem i skracaniem.",
                                                              "en":  "Read-only WinUI 3 text with type ramp styles, wrapping and trimming."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXTextBlock.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtextblock"
                                             },
                                             {
                                                 "name":  "TCWSFMXTrendLabel",
                                                 "group":  "CWStudio_Labels",
                                                 "unit":  "CWSFMX.WinUI.TrendLabel",
                                                 "desc":  {
                                                              "pl":  "Etykieta-odznaka w stylu WinUI 3 z kolorami wagi i ikonami po obu stronach.",
                                                              "en":  "Badge or pill label in WinUI 3 style with severity colors and icons on either side."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXTrendLabel.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtrendlabel"
                                             },
                                             {
                                                 "name":  "TCWSFMXInfoBadge",
                                                 "group":  "CWStudio_Labels",
                                                 "unit":  "CWSFMX.WinUI.InfoBadge",
                                                 "desc":  {
                                                              "pl":  "Mała kropka, ikona lub liczba zwracająca uwagę na przycisk lub element nawigacji.",
                                                              "en":  "Small dot, icon or number badge that draws attention to a button or navigation item."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXInfoBadge.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxinfobadge"
                                             },
                                             {
                                                 "name":  "TCWSFMXPanel",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSFMX.WinUI.Panel",
                                                 "desc":  {
                                                              "pl":  "Kontener w stylu karty z zaokrąglonymi lub gładkimi narożnikami, opcjonalnym cieniem i przycinaniem.",
                                                              "en":  "Card-style container with rounded or smooth corners, optional shadow and child clipping."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXPanel.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxpanel"
                                             },
                                             {
                                                 "name":  "TCWSFMXAcrylicPanel",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSFMX.WinUI.AcrylicPanel",
                                                 "desc":  {
                                                              "pl":  "Panel z rozmytym i zabarwionym tłem (acrylic) wskazanej kontrolki; elementy na panelu pozostają ostre.",
                                                              "en":  "Panel with a blurred, tinted (acrylic) view of a chosen control as its background; the controls on it stay sharp."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXAcrylicPanel.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxacrylicpanel"
                                             },
                                             {
                                                 "name":  "TCWSFMXStackPanel",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSFMX.WinUI.StackPanel",
                                                 "desc":  {
                                                              "pl":  "Przezroczysty kontener układający widoczne elementy pionowo lub poziomo.",
                                                              "en":  "Transparent container that stacks its visible children vertically or horizontally."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXStackPanel.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxstackpanel"
                                             },
                                             {
                                                 "name":  "TCWSFMXExpander",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSFMX.WinUI.Expander",
                                                 "desc":  {
                                                              "pl":  "Expander WinUI 3: nagłówek pokazujący lub ukrywający zawartość pod nim lub nad nim, z animacją.",
                                                              "en":  "WinUI 3 expander: a header that shows or hides the content below or above it, with animation."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXExpander.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxexpander"
                                             },
                                             {
                                                 "name":  "TCWSFMXSettingsExpander",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSFMX.WinUI.SettingsCard",
                                                 "desc":  {
                                                              "pl":  "Karta ustawień rozwijająca dodatkowe wiersze, jak w aplikacji Ustawienia systemu Windows 11.",
                                                              "en":  "Settings card that rolls out additional rows, as in the Windows 11 Settings app."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXSettingsExpander.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxsettingscard-tcwsfmxsettingsexpander"
                                             },
                                             {
                                                 "name":  "TCWSFMXSettingsCard",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSFMX.WinUI.SettingsCard",
                                                 "desc":  {
                                                              "pl":  "Wiersz ustawień z Windows Community Toolkit: nagłówek, opis, ikona i dowolna zawartość.",
                                                              "en":  "Windows Community Toolkit settings row with header, description, icon and any content."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXSettingsCard.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxsettingscard-tcwsfmxsettingsexpander"
                                             },
                                             {
                                                 "name":  "TCWSFMXInfoBar",
                                                 "group":  "CWStudio_Panels",
                                                 "unit":  "CWSFMX.WinUI.InfoBar",
                                                 "desc":  {
                                                              "pl":  "Wbudowany pasek powiadomień z wagą, tytułem, komunikatem, akcją i przyciskiem zamknięcia.",
                                                              "en":  "Inline notification bar with severity, title, message, action and close button."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXInfoBar.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxinfobar"
                                             },
                                             {
                                                 "name":  "TCWSFMXTableView",
                                                 "group":  "CWStudio_Grids",
                                                 "unit":  "CWSFMX.WinUI.TableView",
                                                 "desc":  {
                                                              "pl":  "Tabela WinUI 3 z definiowanymi kolumnami, sortowaniem, szablonami komórek i wirtualnymi wierszami.",
                                                              "en":  "WinUI 3 table with developer-defined columns, sorting, rich cells and virtual rows for huge data."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXTableView.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtableview"
                                             },
                                             {
                                                 "name":  "TCWSFMXDBTableView",
                                                 "group":  "CWStudio_Grids",
                                                 "unit":  "CWSFMX.WinUI.DBTableView",
                                                 "desc":  {
                                                              "pl":  "TableView powiązany z TDataSource jak TDBGrid, z edytorem kolumn i dodawaniem pól.",
                                                              "en":  "TableView bound to a TDataSource like TDBGrid, with a columns editor and Add fields."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXDBTableView.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxdbtableview"
                                             },
                                             {
                                                 "name":  "TCWSFMXListView",
                                                 "group":  "CWStudio_ListBoxes",
                                                 "unit":  "CWSFMX.WinUI.ListView",
                                                 "desc":  {
                                                              "pl":  "Wirtualizowana lista rysowana przez komponent, z szablonem elementu projektowanym w IDE.",
                                                              "en":  "Virtualized, owner-drawn list with an item template designed in the IDE."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXListView.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxlistview"
                                             },
                                             {
                                                 "name":  "TCWSFMXPersonPicture",
                                                 "group":  "CWStudio_Shapes",
                                                 "unit":  "CWSFMX.WinUI.PersonPicture",
                                                 "desc":  {
                                                              "pl":  "Zdjęcie profilowe z inicjałami, grupą lub plakietką: koło, zaokrąglony prostokąt lub kwadrat.",
                                                              "en":  "Profile picture with initials, group or badge, as a circle, rounded rectangle or square."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXPersonPicture.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxpersonpicture"
                                             },
                                             {
                                                 "name":  "TCWSFMXNavigationView",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSFMX.WinUI.NavigationView",
                                                 "desc":  {
                                                              "pl":  "NavigationView WinUI 3 z trybami: lewy, kompaktowy, minimalny i górny, z podelementami i stylem Store.",
                                                              "en":  "WinUI 3 NavigationView with left, compact, minimal and top modes, sub items and a Store style."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXNavigationView.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxnavigationview"
                                             },
                                             {
                                                 "name":  "TCWSFMXFrame",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSFMX.WinUI.Frame",
                                                 "desc":  {
                                                              "pl":  "Frame WinUI 3 pokazujący każdą stronę jako osobny formularz, ze stosem nawigacji i animacją wejścia.",
                                                              "en":  "WinUI 3 Frame that shows each page as a separate form, with a back stack and entrance transition."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXFrame.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxframe-tcwsfmxpage"
                                             },
                                             {
                                                 "name":  "TCWSFMXPopupMenu",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSFMX.WinUI.PopupMenu",
                                                 "desc":  {
                                                              "pl":  "Menu kontekstowe w stylu MenuFlyout z WinUI 3, z edytorem pozycji w czasie projektowania.",
                                                              "en":  "Context menu in the WinUI 3 MenuFlyout style with a design-time items editor."
                                                          },
                                                 "icon":  null,
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxmenubar"
                                             },
                                             {
                                                 "name":  "TCWSFMXMenuBar",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSFMX.WinUI.MenuBar",
                                                 "desc":  {
                                                              "pl":  "Pasek menu WinUI 3 oparty na menu kontekstowym, ze skrótami dostępu i nawigacją klawiaturą.",
                                                              "en":  "WinUI 3 menu bar whose menus come from a popup menu, with access keys and keyboard navigation."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXMenuBar.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxmenubar"
                                             },
                                             {
                                                 "name":  "TCWSFMXCommandBar",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSFMX.WinUI.CommandBar",
                                                 "desc":  {
                                                              "pl":  "Pasek poleceń WinUI 3 z poleceniami głównymi i menu przepełnienia za przyciskiem Więcej.",
                                                              "en":  "WinUI 3 command bar with primary commands and an overflow menu behind the More button."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXCommandBar.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxcommandbar"
                                             },
                                             {
                                                 "name":  "TCWSFMXContentDialog",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSFMX.WinUI.ContentDialog",
                                                 "desc":  {
                                                              "pl":  "Niewizualne okno dialogowe WinUI 3 z warstwą przyciemniającą formularz i wyśrodkowaną kartą.",
                                                              "en":  "Non-visual WinUI 3 dialog with a smoke layer over the form and a centered card."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXContentDialog.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxcontentdialog"
                                             },
                                             {
                                                 "name":  "TCWSFMXTitleBar",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSFMX.WinUI.TitleBar",
                                                 "desc":  {
                                                              "pl":  "Własny pasek tytułu WinUI 3 z przyciskami okna, własnymi przyciskami i menu systemowym w stylu motywu.",
                                                              "en":  "Custom WinUI 3 title bar with caption buttons, custom buttons and a themed system menu."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXTitleBar.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxformwinui"
                                             },
                                             {
                                                 "name":  "TCWSFMXToolTip",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSFMX.WinUI.ToolTip",
                                                 "desc":  {
                                                              "pl":  "Komponent niewizualny zastępujący podpowiedzi kontrolek dymkami WinUI 3 na każdym formularzu.",
                                                              "en":  "Non-visual component that replaces control hints with WinUI 3 tooltips on every form."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXToolTip.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtooltip"
                                             },
                                             {
                                                 "name":  "TCWSFMXTrayIcon",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSFMX.WinUI.TrayIcon",
                                                 "desc":  {
                                                              "pl":  "Ikona w zasobniku systemowym z menu, dymkami oraz ukrywaniem, minimalizacją i startem do zasobnika.",
                                                              "en":  "System tray icon with a flyout menu, balloons, and hide-to-tray, minimize-to-tray and start-in-tray."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXTrayIcon.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxtrayicon"
                                             },
                                             {
                                                 "name":  "TCWSFMXAppVersion",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSFMX.WinUI.AppVersion",
                                                 "desc":  {
                                                              "pl":  "Komponent niewizualny odczytujący informacje o wersji pliku wykonywalnego i formatujący je jako tekst.",
                                                              "en":  "Non-visual component that reads the executable's version info and formats it as text."
                                                          },
                                                 "icon":  "assets/icons/fmx/TCWSFMXAppVersion.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxappversion"
                                             },
                                             {
                                                 "name":  "TCWSFMXFormWinUI",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSFMX.WinUI.Form",
                                                 "desc":  {
                                                              "pl":  "Formularz z własnym paskiem tytułu WinUI 3, obsługą motywu i koloru akcentu oraz tłem Mica lub Acrylic.",
                                                              "en":  "Form with a custom WinUI 3 title bar, theme and accent color control, and a Mica or Acrylic backdrop."
                                                          },
                                                 "icon":  null,
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxformwinui"
                                             },
                                             {
                                                 "name":  "TCWSFMXPage",
                                                 "group":  "CWStudio_Menus",
                                                 "unit":  "CWSFMX.WinUI.Frame",
                                                 "desc":  {
                                                              "pl":  "Formularz-strona pokazywana wewnątrz TCWSFMXFrame, ze zdarzeniami nawigacji i buforowaniem.",
                                                              "en":  "Page form shown inside a TCWSFMXFrame, with navigation events and caching."
                                                          },
                                                 "icon":  null,
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#tcwsfmxframe-tcwsfmxpage"
                                             },
                                             {
                                                 "name":  "TCWSFMXDialogForm",
                                                 "group":  "CWStudio_Forms",
                                                 "unit":  "CWSFMX.WinUI.DialogForm",
                                                 "desc":  {
                                                              "pl":  "Formularz projektowany jak każdy inny, pokazywany jako okno dialogowe w stylu WinUI 3 ContentDialog.",
                                                              "en":  "Form designed like any other form and shown as a WinUI 3 ContentDialog style dialog."
                                                          },
                                                 "icon":  null,
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-FMX-Components-Library/blob/master/README.md#a-dialog-designed-as-a-form-tcwsfmxdialogform"
                                             }
                                         ]
                      },
                      {
                          "id":  "help",
                          "name":  "CWSHelp",
                          "framework":  "VCL, FMX",
                          "version":  "1.0.0",
                          "repo":  "https://github.com/czeslaw-wludarczyk/CWStudio-Help-Components",
                          "branch":  "main",
                          "video":  null,
                          "palette":  null,
                          "download":  "https://github.com/czeslaw-wludarczyk/CWStudio-Help-Components/releases/latest",
                          "code":  "uses\n  CWS.Help.Core.Style, CWS.Help.Vcl.HelpForm;\n\nprocedure TMainForm.FormCreate(Sender: TObject);\nbegin\n  HelpManager.ContentPath := ExtractFilePath(ParamStr(0)) + 'Help';\n  HelpManager.StylePreset := hspLight;\n  HelpManager.Active := True;\n  EditName.HelpContext := 200;               // F1 opens this topic\nend;\n\nprocedure TMainForm.HelpButtonClick(Sender: TObject);\nbegin\n  HelpManager.ShowTopic('install#steps');\nend;",
                          "facts":  [
                                        {
                                            "label":  {
                                                          "pl":  "RAD Studio",
                                                          "en":  "RAD Studio"
                                                      },
                                            "value":  {
                                                          "pl":  "13",
                                                          "en":  "13"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "Frameworki",
                                                          "en":  "Frameworks"
                                                      },
                                            "value":  {
                                                          "pl":  "VCL i FireMonkey",
                                                          "en":  "VCL and FireMonkey"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "Edytor pomocy",
                                                          "en":  "Help editor"
                                                      },
                                            "value":  {
                                                          "pl":  "Gotowy program w wydaniu (Win64)",
                                                          "en":  "Ready-made program in the release (Win64)"
                                                      }
                                        },
                                        {
                                            "label":  {
                                                          "pl":  "Instalacja",
                                                          "en":  "Installation"
                                                      },
                                            "value":  {
                                                          "pl":  "Skrypt Install.bat lub ręcznie",
                                                          "en":  "Install.bat script or manual"
                                                      }
                                        }
                                    ],
                          "license":  {
                                          "pl":  "MIT z wymogiem przypisania autorstwa",
                                          "en":  "MIT with attribution requirement"
                                      },
                          "tagline":  {
                                          "pl":  "Pomoc i podręczniki w aplikacjach Delphi, pisane w Markdown",
                                          "en":  "Help and manuals inside Delphi applications, written in Markdown"
                                      },
                          "summary":  {
                                          "pl":  "Natywna przeglądarka pomocy i podręczników dla aplikacji VCL i FMX. Treść piszesz w Markdown, a komponenty pokazują ją ze spisem treści, wyszukiwaniem pełnotekstowym, kolorowaniem kodu i obsługą F1, bez przeglądarki internetowej. W zestawie edytor pomocy z podglądem na żywo.",
                                          "en":  "Native help and manual viewer for VCL and FMX applications. You write the content in Markdown; the components show it with a contents tree, full-text search, syntax highlighting and F1 support, without a web browser. A help editor with live preview is included."
                                      },
                          "requirements":  {
                                               "pl":  [
                                                          "RAD Studio 13 (Delphi); IDE musi być zamknięte podczas instalacji.",
                                                          "Same komponenty pomocy, z wyglądem natywnym w VCL i wbudowanym w FMX, nie wymagają żadnej innej biblioteki.",
                                                          "Gotowy edytor pomocy z wydania na GitHubie nie wymaga RAD Studio ani innych bibliotek (64-bitowy Windows).",
                                                          "Samodzielne zbudowanie edytora oraz wygląd WinUI 3 w FMX wymagają pakietu CWS FMX Components.",
                                                          "Wygląd Fluent w VCL wymaga pakietu CWS VCL Components.",
                                                          "Wymagane przypisanie autorstwa: aplikacja używająca komponentów musi w widocznym miejscu (np. w oknie „O programie”) wymienić autora, na przykład: „Uses CWStudio components by Czesław Włudarczyk”."
                                                      ],
                                               "en":  [
                                                          "RAD Studio 13 (Delphi); the IDE must be closed during installation.",
                                                          "The help components themselves, with the native look in VCL and the built-in look in FMX, need no other library.",
                                                          "The ready-made help editor from the GitHub release needs no RAD Studio and no other library (64-bit Windows).",
                                                          "Building the editor yourself and the WinUI 3 look in FMX need the CWS FMX Components package.",
                                                          "The Fluent look in VCL needs the CWS VCL Components package.",
                                                          "Attribution required: an application that uses the components has to name the author somewhere visible, for example in its About box: \"Uses CWStudio components by Czesław Włudarczyk\"."
                                                      ]
                                           },
                          "install":  {
                                          "pl":  [
                                                     "Sam edytor pomocy: pobierz CWSHelpEditor z najnowszego wydania na GitHubie, rozpakuj i uruchom.",
                                                     "Komponenty: do zbudowania edytora i dla wyglądu WinUI 3 zainstaluj najpierw CWS FMX Components, a dla wyglądu Fluent w VCL – CWS VCL Components.",
                                                     "Pobierz kod źródłowy (Source code) z wydania lub sklonuj repozytorium do dowolnego folderu i zamknij RAD Studio.",
                                                     "Uruchom Install.bat. Skrypt zbuduje pakiety dla Win32 i Win64, zarejestruje je w IDE, doda ścieżki bibliotek i zbuduje edytor pomocy. Części, dla których brakuje biblioteki, pominie.",
                                                     "Komponenty są na palecie w zakładce CWS Help, a edytor w menu Tools > CWS Help Editor.",
                                                     "Odinstalowanie: Install.bat -Uninstall."
                                                 ],
                                          "en":  [
                                                     "Only the help editor: download CWSHelpEditor from the latest release on GitHub, unpack and run it.",
                                                     "Components: to build the editor and for the WinUI 3 look install CWS FMX Components first; for the Fluent look in VCL, CWS VCL Components.",
                                                     "Download the source code from the release or clone the repository into any folder and close RAD Studio.",
                                                     "Run Install.bat. It builds the packages for Win32 and Win64, registers them in the IDE, adds the library paths and builds the help editor. Parts whose library is missing are skipped.",
                                                     "The components are on the palette page CWS Help, the editor is in the menu Tools > CWS Help Editor.",
                                                     "To uninstall: Install.bat -Uninstall."
                                                 ]
                                      },
                          "images":  [
                                         {
                                             "src":  "assets/img/help/editor-light.png",
                                             "alt":  {
                                                         "pl":  "Edytor pomocy: spis treści, tekst Markdown i podgląd na żywo, motyw jasny",
                                                         "en":  "The help editor: contents tree, Markdown text and live preview, light theme"
                                                     },
                                             "theme":  "light",
                                             "width":  1242,
                                             "height":  792
                                         },
                                         {
                                             "src":  "assets/img/help/editor-dark.png",
                                             "alt":  {
                                                         "pl":  "Edytor pomocy, motyw ciemny",
                                                         "en":  "The help editor, dark theme"
                                                     },
                                             "theme":  "dark",
                                             "width":  1242,
                                             "height":  792
                                         },
                                         {
                                             "src":  "assets/img/help/fmxwinui-light.png",
                                             "alt":  {
                                                         "pl":  "FMX w stylu WinUI 3, motyw jasny",
                                                         "en":  "FMX with the WinUI 3 look, light theme"
                                                     },
                                             "theme":  "light",
                                             "width":  1082,
                                             "height":  752
                                         },
                                         {
                                             "src":  "assets/img/help/fmxwinui-dark.png",
                                             "alt":  {
                                                         "pl":  "FMX w stylu WinUI 3, motyw ciemny",
                                                         "en":  "FMX with the WinUI 3 look, dark theme"
                                                     },
                                             "theme":  "dark",
                                             "width":  1082,
                                             "height":  752
                                         },
                                         {
                                             "src":  "assets/img/help/vclfluent-light.png",
                                             "alt":  {
                                                         "pl":  "VCL w stylu Fluent, motyw jasny",
                                                         "en":  "VCL with the Fluent look, light theme"
                                                     },
                                             "theme":  "light",
                                             "width":  1082,
                                             "height":  752
                                         },
                                         {
                                             "src":  "assets/img/help/vclfluent-dark.png",
                                             "alt":  {
                                                         "pl":  "VCL w stylu Fluent, motyw ciemny",
                                                         "en":  "VCL with the Fluent look, dark theme"
                                                     },
                                             "theme":  "dark",
                                             "width":  1082,
                                             "height":  752
                                         },
                                         {
                                             "src":  "assets/img/help/vcl-light.png",
                                             "alt":  {
                                                         "pl":  "VCL z wyglądem natywnym, bez dodatkowych bibliotek",
                                                         "en":  "VCL with the native look, no other library needed"
                                                     },
                                             "theme":  "light",
                                             "width":  1042,
                                             "height":  712
                                         },
                                         {
                                             "src":  "assets/img/help/fmx-light.png",
                                             "alt":  {
                                                         "pl":  "FMX z wyglądem wbudowanym, bez dodatkowych bibliotek",
                                                         "en":  "FMX with the built-in look, no other library needed"
                                                     },
                                             "theme":  "light",
                                             "width":  1002,
                                             "height":  712
                                         }
                                     ],
                          "groups":  [
                                         {
                                             "id":  "CWS Help",
                                             "label":  {
                                                           "pl":  "Pomoc",
                                                           "en":  "Help"
                                                       }
                                         },
                                         {
                                             "id":  "Looks",
                                             "label":  {
                                                           "pl":  "Wygląd",
                                                           "en":  "Looks"
                                                       }
                                         }
                                     ],
                          "components":  [
                                             {
                                                 "name":  "TCWSHelpViewer",
                                                 "group":  "CWS Help",
                                                 "unit":  "CWS.Help.Vcl.Viewer, CWS.Help.Fmx.Viewer",
                                                 "desc":  {
                                                              "pl":  "Kontrolka pokazująca dokument Markdown: zaznaczanie i kopiowanie tekstu, powiększanie, wyszukiwanie, linki i obrazy.",
                                                              "en":  "Control that shows a Markdown document: text selection and copy, zoom, search, links and images."
                                                          },
                                                 "icon":  "assets/icons/help/TCWSHelpViewer.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Help-Components/blob/main/README.md#tcwshelpviewer-cwshelpvclviewer-tcustomcontrol"
                                             },
                                             {
                                                 "name":  "TCWSHelpContainer",
                                                 "group":  "CWS Help",
                                                 "unit":  "CWS.Help.Vcl.Container, CWS.Help.Fmx.Container",
                                                 "desc":  {
                                                              "pl":  "Gotowy panel pomocy: przeglądarka z paskiem narzędzi, spisem treści i wyszukiwaniem.",
                                                              "en":  "Ready-made help panel: the viewer with a toolbar, contents tree and search."
                                                          },
                                                 "icon":  "assets/icons/help/TCWSHelpContainer.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Help-Components/blob/main/README.md#tcwshelpcontainer-cwshelpvclcontainer-tcustompanel"
                                             },
                                             {
                                                 "name":  "TCWSHelpManager",
                                                 "group":  "CWS Help",
                                                 "unit":  "CWS.Help.Vcl.HelpForm, CWS.Help.Fmx.HelpForm",
                                                 "desc":  {
                                                              "pl":  "Niewizualny komponent otwierający okno pomocy klawiszem F1 dla HelpContext i HelpKeyword.",
                                                              "en":  "Non-visual component that opens the help window on F1 for HelpContext and HelpKeyword."
                                                          },
                                                 "icon":  "assets/icons/help/TCWSHelpManager.png",
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Help-Components/blob/main/README.md#tcwshelpmanager-and-tcwshelpform-cwshelpvclhelpform"
                                             },
                                             {
                                                 "name":  "TCWSHelpWinUISkin",
                                                 "group":  "Looks",
                                                 "unit":  "CWS.Help.Fmx.WinUI",
                                                 "desc":  {
                                                              "pl":  "Nadaje kontrolkom FMX wygląd WinUI 3. Wymaga CWS FMX Components.",
                                                              "en":  "Gives the FMX controls the WinUI 3 look. Needs CWS FMX Components."
                                                          },
                                                 "icon":  null,
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Help-Components/blob/main/README.md#winui-3-look-cwshelpfmxwinui"
                                             },
                                             {
                                                 "name":  "TCWSHelpFluentSkin",
                                                 "group":  "Looks",
                                                 "unit":  "CWS.Help.Vcl.Fluent",
                                                 "desc":  {
                                                              "pl":  "Nadaje kontrolkom VCL wygląd Fluent. Wymaga CWS VCL Components.",
                                                              "en":  "Gives the VCL controls the Fluent look. Needs CWS VCL Components."
                                                          },
                                                 "icon":  null,
                                                 "docs":  "https://github.com/czeslaw-wludarczyk/CWStudio-Help-Components/blob/main/README.md#fluent-look-cwshelpvclfluent"
                                             }
                                         ]
                      }
                  ]
};
