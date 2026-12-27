// Line icons of the component cards (24 x 24, drawn with the text colour).
// The first pattern that matches the class name without TCWS / TCWSFMX wins;
// a component without a pattern gets the icon of its palette page.
window.CWS_ICONS = (() => {
  const box = '<rect x="3" y="5" width="18" height="14" rx="2"/>';
  const field = '<rect x="2.5" y="7" width="19" height="10" rx="2"/>';
  const calendar = '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>';
  const grid = '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 9.5h18M3 14.5h18M9 9.5v10"/>';
  const button = '<rect x="2.5" y="7" width="19" height="10" rx="3"/>';

  const byName = [
    // shapes and people
    [/^Shape$/, '<rect x="3" y="3" width="11" height="11" rx="2"/><circle cx="15" cy="15" r="6"/>'],
    [/Avatar|PersonPicture/, '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.2 18.5c1-3 3.200-4 5.800-4s4.800 1 5.800 4"/>'],
    [/^Shadow/, '<rect x="3" y="3" width="13" height="13" rx="2"/><path d="M20 8v10a2 2 0 0 1-2 2H8"/>'],
    // panels
    [/CornerPanel/, '<path d="M3 9V6a3 3 0 0 1 3-3h3M15 3h3a3 3 0 0 1 3 3v3M21 15v3a3 3 0 0 1-3 3h-3M9 21H6a3 3 0 0 1-3-3v-3"/>'],
    [/HelpViewer/, '<path d="M6 3.500h8l4.500 4.500v12.500H6zM14 3.500V8h4.500M9 12h6M9 15.500h6"/>'],
    [/HelpContainer/, box + '<path d="M9 5v14M5.200 9h1.600M5.200 12h1.600M12 9.500h6M12 13h6"/>'],
    [/HelpManager/, '<circle cx="12" cy="12" r="8.500"/><path d="M9.500 9.800a2.500 2.500 0 1 1 3.600 2.200c-.8.400-1.100.900-1.100 1.700"/><circle class="fill" cx="12" cy="16.500" r="1"/>'],
    [/HelpWinUISkin|HelpFluentSkin/, '<circle cx="12" cy="12" r="8.500"/><path class="fill" d="M12 3.500a8.500 8.500 0 0 1 0 17z"/>'],
    [/AcrylicPanel/, '<circle cx="9" cy="9" r="6"/><rect x="8" y="9" width="13" height="11" rx="2"/><path d="M11.500 13h6M11.500 16h4"/>'],
    [/StackPanel/, '<rect x="4" y="3" width="16" height="4.500" rx="1"/><rect x="4" y="9.750" width="16" height="4.500" rx="1"/><rect x="4" y="16.500" width="16" height="4.500" rx="1"/>'],
    [/Expander|OptionsPanel/, '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M14.500 6.200l1.800 1.800 1.800-1.800M7 14h10M7 17h6"/>'],
    [/Settings(Card|Panel)/, '<rect x="2.500" y="6" width="19" height="12" rx="2"/><circle cx="7" cy="12" r="1.800"/><path d="M11 10.500h6M11 13.500h4"/>'],
    [/InfoBar/, '<rect x="2.500" y="6" width="19" height="12" rx="2"/><circle cx="7.500" cy="12" r="2.500"/><path d="M13 12h5.500"/>'],
    [/^Panel$/, box],
    // buttons and toggles
    [/CheckBox/, '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.200l2.800 2.800L16.200 9.500"/>'],
    [/RadioButtons/, '<circle cx="6.500" cy="7" r="3.500"/><circle cx="6.500" cy="17" r="3.500"/><circle class="fill" cx="6.500" cy="7" r="1.200"/><path d="M13.500 7H21M13.500 17H21"/>'],
    [/RadioButton/, '<circle cx="12" cy="12" r="8.500"/><circle class="fill" cx="12" cy="12" r="3.500"/>'],
    [/Switch/, '<rect x="2.500" y="6.500" width="19" height="11" rx="5.500"/><circle class="fill" cx="16" cy="12" r="3"/>'],
    [/Slider/, '<path d="M3 12h8M17 12h4"/><circle cx="14" cy="12" r="3"/>'],
    [/Rating/, '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>'],
    [/Hyperlink/, '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700L12 7M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700L12 17"/>'],
    [/Split/, button + '<path d="M15 7v10M16.800 11.300l1.400 1.400 1.400-1.400M6 12h5.500"/>'],
    [/DropDownButton/, button + '<path d="M6 12h6M15.500 11l1.800 1.800 1.800-1.800"/>'],
    [/RepeatButton/, '<path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300L20 9.200M20 4.500v4.700h-4.700"/>'],
    [/ToggleButton/, button + '<path d="M9 12.200l2 2 4-4.200"/>'],
    [/StoreButton/, '<path d="M4 8h16l-1 12H5zM8.500 8V6.500a3.500 3.500 0 0 1 7 0V8"/>'],
    [/MenuButton/, '<path d="M4 6.500h16M4 12h16M4 17.500h16"/>'],
    [/RailButton/, '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9.500 3v18M5.500 7h1.500M5.500 11h1.500M5.500 15h1.500"/>'],
    // input
    [/EditMask/, field + '<path d="M6 14h2.500M10.800 14h2.500M15.500 14H18"/>'],
    [/PasswordBox/, field + '<circle class="fill" cx="7" cy="12" r="1"/><circle class="fill" cx="11" cy="12" r="1"/><circle class="fill" cx="15" cy="12" r="1"/>'],
    [/NumberBox/, field + '<path d="M6.500 10.500L8 9.700v4.800M15.500 10.800l1.600-1.600 1.600 1.600M15.500 13.200l1.600 1.600 1.600-1.600"/>'],
    [/SuggestBox/, '<rect x="2.500" y="4" width="19" height="7" rx="2"/><circle cx="16.500" cy="7.300" r="1.500"/><path d="M17.600 8.400l1.200 1.200M5 15h11M5 19h8"/>'],
    [/ComboBox/, field + '<path d="M6 12h5.500M14.500 10.800l2 2 2-2"/>'],
    [/Memo/, '<rect x="3.500" y="4" width="17" height="16" rx="2"/><path d="M7 8.500h10M7 12h10M7 15.500h6"/>'],
    [/ColorPicker/, '<path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.600-2.200-.5-1.500.4-2.800 2-2.800h1.900c1.800 0 3-1.300 3-3.300 0-4.800-3.800-8.700-8.500-8.700z"/><circle class="fill" cx="8" cy="11" r="1.200"/><circle class="fill" cx="11.500" cy="7.700" r="1.200"/><circle class="fill" cx="15.800" cy="9.500" r="1.200"/>'],
    [/^Edit$|TextBox/, field + '<path d="M6.500 9.800v4.400M9.500 12H15"/>'],
    // date and time
    [/TimePicker/, '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.300 2"/>'],
    [/CalendarView/, calendar + '<path d="M7.500 13.500h1.500M11.300 13.500h1.500M15 13.500h1.500M7.500 16.800h1.500M11.300 16.800h1.500"/>'],
    [/DatePicker/, calendar + '<rect class="fill" x="13" y="13" width="4" height="4" rx="1"/>'],
    // progress
    [/ProgressGauge/, '<path d="M4.500 17a8.500 8.500 0 1 1 15 0M12 14l3.500-4.500"/>'],
    [/SectionProgress/, '<rect x="2.500" y="9" width="19" height="6" rx="3"/><path d="M10.500 9v6M16 9v6"/>'],
    [/ProgressBar/, '<rect x="2.500" y="9.500" width="19" height="5" rx="2.500"/><path d="M5 12h7.500"/>'],
    [/ProgressCircle|ProgressRing/, '<circle cx="12" cy="12" r="8.500" opacity=".35"/><path d="M12 3.500A8.500 8.500 0 0 1 18.500 17.500"/>'],
    [/Indicator/, '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.600 5.600l2.900 2.900M15.500 15.500l2.900 2.900M5.600 18.400l2.900-2.900M15.500 8.500l2.900-2.900"/>'],
    // menus and navigation
    [/SystemMenu/, box + '<path d="M3 9.500h18M5.800 7.300h2.500M6 13h6M6 16h4"/>'],
    [/Fla?youtPopup|CommandBar/, '<rect x="2.500" y="6.500" width="19" height="11" rx="2"/><path d="M6 12h2.500M11 12h2.500"/><circle class="fill" cx="16.300" cy="12" r=".9"/><circle class="fill" cx="18.800" cy="12" r=".9"/>'],
    [/PopupMenu/, '<rect x="5" y="3.500" width="14" height="17" rx="2"/><path d="M8.500 8h7M8.500 12h7M8.500 16h4.500"/>'],
    [/MenuBar/, box + '<path d="M3 10h18M6 7.500h2M10.500 7.500h2M15 7.500h2"/>'],
    [/NavigationView/, box + '<path d="M9 5v14M5.200 9h1.600M5.200 12h1.600M5.200 15h1.600"/>'],
    [/^Frame$/, '<rect x="7" y="3.500" width="13.500" height="13.500" rx="2"/><path d="M16 20.500H5.500a2 2 0 0 1-2-2V8"/>'],
    [/^Page$/, '<path d="M6 3.500h8l4.500 4.500v12.500H6zM14 3.500V8h4.500"/>'],
    // grids and lists
    [/DBGrid|DBTable/, '<ellipse cx="12" cy="6" rx="7.500" ry="2.800"/><path d="M4.500 6v12c0 1.500 3.400 2.800 7.500 2.800s7.500-1.300 7.500-2.800V6M4.500 12c0 1.500 3.400 2.800 7.500 2.800s7.500-1.300 7.500-2.800"/>'],
    [/Grid|TableView/, grid],
    [/List(Box|View)/, '<path d="M9 6h12M9 12h12M9 18h12"/><circle class="fill" cx="4.500" cy="6" r="1.300"/><circle class="fill" cx="4.500" cy="12" r="1.300"/><circle class="fill" cx="4.500" cy="18" r="1.300"/>'],
    [/ScrollBox/, '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M17.500 8v5M6.500 9h7M6.500 12.500h7M6.500 16h4"/>'],
    // labels
    [/LabelColumn/, '<path d="M3.500 7h6M3.500 12h6M3.500 17h4M14.500 7h6M14.500 12h6M14.500 17h4"/>'],
    [/TrendLabel|LabelTrend/, '<path d="M3 17l6-6 4 4 8-8.500M15.500 6.500H21V12"/>'],
    [/InfoBadge/, '<rect x="3" y="7" width="14" height="14" rx="2"/><circle class="fill" cx="18" cy="6" r="3.500"/>'],
    [/TextBlock/, '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>'],
    // forms
    [/ContentDialog|DialogForm/, '<rect x="2.500" y="3.500" width="19" height="17" rx="2" opacity=".4"/><rect x="6" y="7.500" width="12" height="9" rx="1.500"/><path d="M12.500 14h3"/>'],
    [/DimOverlay/, '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12l8-8M3 19L18 4M9 20L21 8M16 20l5-5"/>'],
    [/TitleBar/, box + '<path d="M3 10h18M13 7.500h1M16 7.500h1M19 7.500h.1"/>'],
    [/Hint|ToolTip/, '<path d="M5 4.500h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-5L12 19l-2-3.500H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7.500 10h9"/>'],
    [/TrayIcon/, '<path d="M2.500 18.500h19M6 14.500l0-6M6 8.500h12v6M9 14.500h6"/><circle class="fill" cx="18" cy="14.800" r="1.200"/>'],
    [/AppVersion/, '<path d="M3.500 12.500V4.500a1 1 0 0 1 1-1h8l8 8-9 9z"/><circle class="fill" cx="8" cy="8" r="1.300"/>'],
    [/AfterFormShow/, '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8.500h18M10 11.500v5.500l4.500-2.750z"/>'],
    [/Form/, box + '<path d="M3 9.500h18"/>'],
    [/Button/, button + '<path d="M8 12h8"/>']
  ];

  const byGroup = {
    CWStudio_Shapes: 'Shape', CWStudio_Panels: 'Panel', CWStudio_Buttons: 'Button', CWStudio_Edits: 'Edit',
    CWStudio_DateTime: 'DatePicker', CWStudio_ProgressBars: 'ProgressBar', CWStudio_Menus: 'PopupMenu',
    CWStudio_ScrollBoxes: 'ScrollBox', CWStudio_Forms: 'Form', CWStudio_ListBoxes: 'ListBox',
    CWStudio_Grids: 'StringGrid', CWStudio_Labels: 'TextBlock'
  };
  const find = name => (byName.find(([pattern]) => pattern.test(name)) || [])[1];

  return component => find(component.name.replace(/^TCWS(FMX)?/, '')) || find(byGroup[component.group] || '')
    || '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>';
})();
