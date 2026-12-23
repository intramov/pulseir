(() => {
  const I18N = {
    en: {
      subtitle: ".ir signal inspector",
      loadSample: "Load sample",
      openFiles: "Open .ir",
      exportFile: "Export .ir",
      signalsLabel: "Signals",
      searchPlaceholder: "Filter signals",
      newSignal: "New signal",
      clearAll: "Clear",
      dropTitle: "Drop .ir signal files",
      dropDesc: "Inspect pulse timings, clean up noisy raw captures, merge remotes, and export a clean .ir file. Everything stays in your browser.",
      chooseFiles: "Choose .ir files",
      copy: "Copy",
      delete: "Delete",
      statDuration: "Frame length",
      statPulses: "Intervals",
      statCarrier: "Carrier",
      statDetected: "Detected",
      waveformTitle: "Waveform",
      fit: "Fit",
      mark: "Mark (IR on)",
      space: "Space (IR off)",
      cleanupTitle: "Signal cleanup",
      autoClean: "Auto-clean",
      cleanAll: "Clean all",
      singleFrame: "Keep 1 frame",
      copyPronto: "Copy Pronto Hex",
      importPronto: "Import Pronto",
      copyEsphome: "Copy ESPHome",
      copyArduino: "Copy Arduino C++",
      copyBroadlink: "Copy BroadLink",
      esphomeCopied: "Copied ESPHome YAML",
      arduinoCopied: "Copied Arduino C++ array",
      broadlinkCopied: "Copied BroadLink Base64",
      helpEsphome: "Copies a ready-to-paste remote_transmitter YAML block with +/- raw timings.",
      helpArduino: "Copies a uint16_t raw[] array ready for Arduino IRremote sketches.",
      helpBroadlink: "Encodes the raw signal into a Base64 packet for BroadLink IR blasters.",
      makeMacro: "Combine to macro",
      macroCreated: "Created macro ({n} signals)",
      macroNeedTwo: "Need at least 2 raw signals to combine",
      moreTools: "More tools",
      helpTitle: "Quick guide",
      helpAuto: "Removes short glitches, trims idle noise, and levels out jittery microsecond timings in one click.",
      helpCleanAll: "Runs Auto-clean on every raw button in the file at once.",
      helpFrame: "Cuts repeated copies of a command down to one clean frame.",
      helpPronto: "Converts signals between .ir and Pronto Hex format.",
      helpMacro: "Joins all loaded raw buttons into one sequence with a 150 ms pause between them.",
      helpFields: "Frequency (Hz) is how fast the IR LED blinks (usually 38000 Hz). Duty cycle (0.33) is how long it stays lit per pulse.",
      autoCleaned: "Cleaned: -{g} glitch(es), {q} timings normalized",
      cleanedAll: "Cleaned {n} raw signal(s) (-{g} glitches, {q} normalized)",
      frameKept: "Kept 1 frame ({n} intervals)",
      prontoCopied: "Copied Pronto Hex",
      prontoPrompt: "Paste Pronto Hex (starting with 0000):",
      prontoInvalid: "Invalid Pronto Hex string",
      glitchLabel: "Strip marks under",
      apply: "Apply",
      trimNoise: "Trim idle gaps",
      convertParsed: "Convert to parsed",
      fieldsTitle: "Signal fields",
      fieldProtocol: "Protocol",
      fieldAddress: "Address",
      fieldCommand: "Command",
      fieldFreq: "Frequency (Hz)",
      fieldDuty: "Duty cycle",
      fieldData: "Raw timings (µs)",
      intervals: "intervals",
      bits: "bits",
      copied: "Copied signal block",
      exported: "Exported .ir file",
      loadedFiles: "Loaded {n} signal(s)",
      stripped: "Removed {n} short mark(s)",
      trimmed: "Trimmed idle noise",
      converted: "Converted to {p}",
      noMatches: "No matching signals",
      emptyRaw: "Enter raw microsecond timings separated by spaces"
    },
    ru: {
      subtitle: "инспектор .ir сигналов",
      loadSample: "Пример",
      openFiles: "Открыть .ir",
      exportFile: "Экспорт .ir",
      signalsLabel: "Сигналы",
      searchPlaceholder: "Поиск сигнала",
      newSignal: "Новый сигнал",
      clearAll: "Очистить",
      dropTitle: "Перетащи .ir файлы от пультов",
      dropDesc: "Смотри точные тайминги импульсов, чисти шум из raw-захватов, объединяй пульты и сохраняй чистый .ir. Всё работает прямо в браузере.",
      chooseFiles: "Выбрать .ir файлы",
      copy: "Копировать",
      delete: "Удалить",
      statDuration: "Длина кадра",
      statPulses: "Интервалы",
      statCarrier: "Несущая",
      statDetected: "Определён",
      waveformTitle: "Осциллограмма",
      fit: "Сброс",
      mark: "Импульс (ИК вкл)",
      space: "Пауза (ИК выкл)",
      cleanupTitle: "Очистка сигнала",
      autoClean: "Автоочистка",
      cleanAll: "Очистить всё",
      singleFrame: "Оставить 1 кадр",
      copyPronto: "Копировать Pronto",
      importPronto: "Импорт Pronto",
      copyEsphome: "Копировать ESPHome",
      copyArduino: "Копировать Arduino C++",
      copyBroadlink: "Копировать BroadLink",
      esphomeCopied: "ESPHome YAML скопирован",
      arduinoCopied: "Массив Arduino C++ скопирован",
      broadlinkCopied: "BroadLink Base64 скопирован",
      helpEsphome: "Копирует готовый YAML-блок remote_transmitter с таймингами +/-.",
      helpArduino: "Копирует массив uint16_t raw[] для скетчей Arduino IRremote.",
      helpBroadlink: "Кодирует raw-сигнал в Base64-пакет для ИК-бластеров BroadLink.",
      makeMacro: "Склеить в макрос",
      macroCreated: "Создан макрос ({n} сигн.)",
      macroNeedTwo: "Нужно минимум 2 raw-сигнала",
      moreTools: "Ещё инструменты",
      helpTitle: "Справка по функциям",
      helpAuto: "Убирает короткие помехи, чистит шум по краям и выравнивает плавающие тайминги в один клик.",
      helpCleanAll: "Прогоняет автоочистку сразу по всем raw-кнопкам в файле.",
      helpFrame: "Обрезает повторы команды и оставляет один чистый кадр.",
      helpPronto: "Переводит сигнал между форматами .ir и Pronto Hex.",
      helpMacro: "Склеивает все загруженные raw-кнопки в одну команду с паузой 150 мс между ними.",
      helpFields: "Частота (Гц) — как часто мигает ИК-диод (обычно 38000 Гц). Скважность (0.33) — какую часть времени он горит.",
      autoCleaned: "Готово: -{g} помех, {q} таймингов выровнено",
      cleanedAll: "Очищено {n} сигналов (-{g} помех, {q} выровнено)",
      frameKept: "Оставлен 1 кадр ({n} интерв.)",
      prontoCopied: "Pronto Hex скопирован",
      prontoPrompt: "Вставь Pronto Hex (начинается с 0000):",
      prontoInvalid: "Некорректный Pronto Hex",
      glitchLabel: "Убрать импульсы короче",
      apply: "Применить",
      trimNoise: "Обрезать пустые края",
      convertParsed: "Перевести в parsed",
      fieldsTitle: "Параметры сигнала",
      fieldProtocol: "Протокол",
      fieldAddress: "Адрес",
      fieldCommand: "Команда",
      fieldFreq: "Частота (Гц)",
      fieldDuty: "Скважность",
      fieldData: "Тайминги (µs)",
      intervals: "интерв.",
      bits: "бит",
      copied: "Блок сигнала скопирован",
      exported: "Файл .ir сохранён",
      loadedFiles: "Загружено сигналов: {n}",
      stripped: "Удалено коротких импульсов: {n}",
      trimmed: "Края очищены",
      converted: "Переведено в {p}",
      noMatches: "Ничего не найдено",
      emptyRaw: "Введи тайминги в микросекундах через пробел"
    },
    uk: {
      subtitle: "інспектор .ir сигналів",
      loadSample: "Приклад",
      openFiles: "Відкрити .ir",
      exportFile: "Експорт .ir",
      signalsLabel: "Сигнали",
      searchPlaceholder: "Пошук сигналу",
      newSignal: "Новий сигнал",
      clearAll: "Очистити",
      dropTitle: "Перетягни .ir файли від пультів",
      dropDesc: "Дивись точні таймінги імпульсів, чисть шум із raw-захоплень, об'єднуй пульти та експортуй чистий .ir. Усе працює прямо в браузері.",
      chooseFiles: "Вибрати .ir файли",
      copy: "Копіювати",
      delete: "Видалити",
      statDuration: "Довжина кадру",
      statPulses: "Інтервали",
      statCarrier: "Несуча",
      statDetected: "Визначено",
      waveformTitle: "Осцилограма",
      fit: "Скинути",
      mark: "Імпульс (ІЧ увімк)",
      space: "Пауза (ІЧ вимк)",
      cleanupTitle: "Очищення сигналу",
      autoClean: "Автоочищення",
      cleanAll: "Очистити все",
      singleFrame: "Залишити 1 кадр",
      copyPronto: "Копіювати Pronto",
      importPronto: "Імпорт Pronto",
      makeMacro: "Склеїти в макрос",
      moreTools: "Ще інструменти",
      glitchLabel: "Прибрати імпульси коротші за",
      apply: "Застосувати",
      trimNoise: "Обрізати порожні краї",
      convertParsed: "Перевести у parsed",
      fieldsTitle: "Параметри сигналу",
      fieldProtocol: "Протокол",
      fieldAddress: "Адреса",
      fieldCommand: "Команда",
      fieldFreq: "Частота (Гц)",
      fieldDuty: "Шпаруватість",
      fieldData: "Таймінги (µs)",
      intervals: "інтерв.",
      bits: "біт",
      copied: "Блок сигналу скопійовано",
      exported: "Файл .ir збережено",
      loadedFiles: "Завантажено сигналів: {n}",
      stripped: "Видалено коротких імпульсів: {n}",
      trimmed: "Краї очищено",
      converted: "Переведено у {p}",
      noMatches: "Нічого не знайдено",
      emptyRaw: "Введи таймінги в мікросекундах через пробіл"
    },
    de: {
      subtitle: ".ir-Signalinspektor",
      loadSample: "Beispiel",
      openFiles: ".ir öffnen",
      exportFile: ".ir exportieren",
      signalsLabel: "Signale",
      searchPlaceholder: "Signale filtern",
      newSignal: "Neues Signal",
      clearAll: "Leeren",
      dropTitle: ".ir-Dateien ablegen",
      dropDesc: "Impulszeiten prüfen, verrauschte Raw-Aufnahmen bereinigen, Fernbedienungen zusammenführen und als saubere .ir-Datei exportieren. Alles bleibt im Browser.",
      chooseFiles: ".ir-Dateien wählen",
      copy: "Kopieren",
      delete: "Löschen",
      statDuration: "Rahmenlänge",
      statPulses: "Intervalle",
      statCarrier: "Träger",
      statDetected: "Erkannt",
      waveformTitle: "Wellenform",
      fit: "Einpassen",
      mark: "Mark (IR an)",
      space: "Space (IR aus)",
      cleanupTitle: "Signalbereinigung",
      autoClean: "Auto-Bereinigung",
      cleanAll: "Alle bereinigen",
      singleFrame: "1 Rahmen behalten",
      copyPronto: "Pronto kopieren",
      importPronto: "Pronto importieren",
      makeMacro: "Zu Makro verbinden",
      moreTools: "Weitere Tools",
      glitchLabel: "Impulse kürzer als entfernen",
      apply: "Anwenden",
      trimNoise: "Leerlauf trimmen",
      convertParsed: "In parsed umwandeln",
      fieldsTitle: "Signalfelder",
      fieldProtocol: "Protokoll",
      fieldAddress: "Adresse",
      fieldCommand: "Befehl",
      fieldFreq: "Frequenz (Hz)",
      fieldDuty: "Tastgrad",
      fieldData: "Raw-Zeiten (µs)",
      intervals: "Intervalle",
      bits: "Bits",
      copied: "Signalblock kopiert",
      exported: ".ir-Datei exportiert",
      loadedFiles: "{n} Signal(e) geladen",
      stripped: "{n} kurze Impulse entfernt",
      trimmed: "Leerlaufrauschen entfernt",
      converted: "Zu {p} konvertiert",
      noMatches: "Keine Treffer",
      emptyRaw: "Mikrosekunden-Werte getrennt durch Leerzeichen eingeben"
    },
    pl: {
      subtitle: "inspektor sygnałów .ir",
      loadSample: "Przykład",
      openFiles: "Otwórz .ir",
      exportFile: "Eksportuj .ir",
      signalsLabel: "Sygnały",
      searchPlaceholder: "Filtruj sygnały",
      newSignal: "Nowy sygnał",
      clearAll: "Wyczyść",
      dropTitle: "Upuść pliki .ir w formacie .ir",
      dropDesc: "Sprawdź czasy impulsów, wyczyść szum z nagrań raw, połącz piloty i wyeksportuj czysty plik .ir. Wszystko działa lokalnie w przeglądarce.",
      chooseFiles: "Wybierz pliki .ir",
      copy: "Kopiuj",
      delete: "Usuń",
      statDuration: "Długość ramki",
      statPulses: "Interwały",
      statCarrier: "Nośna",
      statDetected: "Wykryto",
      waveformTitle: "Przebieg",
      fit: "Dopasuj",
      mark: "Mark (IR wł.)",
      space: "Space (IR wył.)",
      cleanupTitle: "Czyszczenie sygnału",
      autoClean: "Auto-czyszczenie",
      cleanAll: "Wyczyść wszystko",
      singleFrame: "Zostaw 1 ramkę",
      copyPronto: "Kopiuj Pronto",
      importPronto: "Importuj Pronto",
      makeMacro: "Połącz w makro",
      moreTools: "Więcej narzędzi",
      glitchLabel: "Usuń impulsy krótsze niż",
      apply: "Zastosuj",
      trimNoise: "Przytnij puste końce",
      convertParsed: "Konwertuj na parsed",
      fieldsTitle: "Pola sygnału",
      fieldProtocol: "Protokół",
      fieldAddress: "Adres",
      fieldCommand: "Polecenie",
      fieldFreq: "Częstotliwość (Hz)",
      fieldDuty: "Wypełnienie",
      fieldData: "Czasy raw (µs)",
      intervals: "interw.",
      bits: "bitów",
      copied: "Skopiowano blok sygnału",
      exported: "Wyeksportowano plik .ir",
      loadedFiles: "Wczytano sygnałów: {n}",
      stripped: "Usunięto krótkich impulsów: {n}",
      trimmed: "Przycięto szum na końcach",
      converted: "Przekonwertowano na {p}",
      noMatches: "Brak wyników",
      emptyRaw: "Wpisz czasy w mikrosekundach oddzielone spacją"
    },
    es: {
      subtitle: "inspector de señales .ir",
      loadSample: "Ejemplo",
      openFiles: "Abrir .ir",
      exportFile: "Exportar .ir",
      signalsLabel: "Señales",
      searchPlaceholder: "Filtrar señales",
      newSignal: "Nueva señal",
      clearAll: "Limpiar",
      dropTitle: "Suelta archivos .ir en formato .ir",
      dropDesc: "Inspecciona tiempos de pulso, limpia capturas raw con ruido, combina mandos y exporta un .ir limpio. Todo se procesa en tu navegador.",
      chooseFiles: "Elegir archivos .ir",
      copy: "Copiar",
      delete: "Eliminar",
      statDuration: "Duración",
      statPulses: "Intervalos",
      statCarrier: "Portadora",
      statDetected: "Detectado",
      waveformTitle: "Forma de onda",
      fit: "Ajustar",
      mark: "Mark (IR on)",
      space: "Space (IR off)",
      cleanupTitle: "Limpieza de señal",
      autoClean: "Autolimpieza",
      cleanAll: "Limpiar todo",
      singleFrame: "1 trama",
      copyPronto: "Copiar Pronto",
      importPronto: "Importar Pronto",
      makeMacro: "Crear macro",
      moreTools: "Más herramientas",
      glitchLabel: "Quitar pulsos menores a",
      apply: "Aplicar",
      trimNoise: "Recortar bordes",
      convertParsed: "Convertir a parsed",
      fieldsTitle: "Campos de señal",
      fieldProtocol: "Protocolo",
      fieldAddress: "Dirección",
      fieldCommand: "Comando",
      fieldFreq: "Frecuencia (Hz)",
      fieldDuty: "Ciclo útil",
      fieldData: "Tiempos raw (µs)",
      intervals: "intervalos",
      bits: "bits",
      copied: "Bloque de señal copiado",
      exported: "Archivo .ir exportado",
      loadedFiles: "{n} señal(es) cargada(s)",
      stripped: "{n} pulso(s) corto(s) eliminado(s)",
      trimmed: "Bordes limpios",
      converted: "Convertido a {p}",
      noMatches: "Sin coincidencias",
      emptyRaw: "Introduce tiempos en microsegundos separados por espacios"
    },
    fr: {
      subtitle: "inspecteur de signaux .ir",
      loadSample: "Exemple",
      openFiles: "Ouvrir .ir",
      exportFile: "Exporter .ir",
      signalsLabel: "Signaux",
      searchPlaceholder: "Filtrer les signaux",
      newSignal: "Nouveau signal",
      clearAll: "Effacer",
      dropTitle: "Déposez des fichiers .ir .ir",
      dropDesc: "Inspectez les durées d'impulsion, nettoyez les captures raw bruitées, fusionnez des télécommandes et exportez un fichier .ir propre. Tout reste dans le navigateur.",
      chooseFiles: "Choisir des .ir",
      copy: "Copier",
      delete: "Supprimer",
      statDuration: "Durée trame",
      statPulses: "Intervalles",
      statCarrier: "Porteuse",
      statDetected: "Détecté",
      waveformTitle: "Chronogramme",
      fit: "Ajuster",
      mark: "Mark (IR on)",
      space: "Space (IR off)",
      cleanupTitle: "Nettoyage du signal",
      autoClean: "Auto-nettoyage",
      cleanAll: "Tout nettoyer",
      singleFrame: "1 trame",
      copyPronto: "Copier Pronto",
      importPronto: "Importer Pronto",
      makeMacro: "Créer une macro",
      moreTools: "Plus d'outils",
      glitchLabel: "Retirer impulsions sous",
      apply: "Appliquer",
      trimNoise: "Couper les silences",
      convertParsed: "Convertir en parsed",
      fieldsTitle: "Champs du signal",
      fieldProtocol: "Protocole",
      fieldAddress: "Adresse",
      fieldCommand: "Commande",
      fieldFreq: "Fréquence (Hz)",
      fieldDuty: "Rapport cyclique",
      fieldData: "Durées raw (µs)",
      intervals: "intervalles",
      bits: "bits",
      copied: "Bloc signal copié",
      exported: "Fichier .ir exporté",
      loadedFiles: "{n} signal(s) chargé(s)",
      stripped: "{n} impulsion(s) courte(s) retirée(s)",
      trimmed: "Silences coupés",
      converted: "Converti en {p}",
      noMatches: "Aucun résultat",
      emptyRaw: "Saisissez des durées en microsecondes séparées par des espaces"
    },
    pt: {
      subtitle: "inspetor de sinais .ir",
      loadSample: "Exemplo",
      openFiles: "Abrir .ir",
      exportFile: "Exportar .ir",
      signalsLabel: "Sinais",
      searchPlaceholder: "Filtrar sinais",
      newSignal: "Novo sinal",
      clearAll: "Limpar",
      dropTitle: "Solte arquivos .ir do .ir",
      dropDesc: "Inspecione tempos de pulso, limpe capturas raw com ruído, una controles e exporte um .ir limpo. Tudo roda no seu navegador.",
      chooseFiles: "Escolher arquivos .ir",
      copy: "Copiar",
      delete: "Excluir",
      statDuration: "Duração",
      statPulses: "Intervalos",
      statCarrier: "Portadora",
      statDetected: "Detectado",
      waveformTitle: "Forma de onda",
      fit: "Ajustar",
      mark: "Mark (IR lig.)",
      space: "Space (IR desl.)",
      cleanupTitle: "Limpeza do sinal",
      autoClean: "Limpeza auto",
      cleanAll: "Limpar tudo",
      singleFrame: "1 quadro",
      copyPronto: "Copiar Pronto",
      importPronto: "Importar Pronto",
      makeMacro: "Criar macro",
      moreTools: "Mais ferramentas",
      glitchLabel: "Remover pulsos menores que",
      apply: "Aplicar",
      trimNoise: "Aparar bordas",
      convertParsed: "Converter para parsed",
      fieldsTitle: "Campos do sinal",
      fieldProtocol: "Protocolo",
      fieldAddress: "Endereço",
      fieldCommand: "Comando",
      fieldFreq: "Frequência (Hz)",
      fieldDuty: "Ciclo de trabalho",
      fieldData: "Tempos raw (µs)",
      intervals: "intervalos",
      bits: "bits",
      copied: "Bloco copiado",
      exported: "Arquivo .ir exportado",
      loadedFiles: "{n} sinal(is) carregado(s)",
      stripped: "{n} pulso(s) curto(s) removido(s)",
      trimmed: "Bordas aparadas",
      converted: "Convertido para {p}",
      noMatches: "Nenhum resultado",
      emptyRaw: "Digite os tempos em microssegundos separados por espaços"
    },
    it: {
      subtitle: "ispettore segnali .ir",
      loadSample: "Esempio",
      openFiles: "Apri .ir",
      exportFile: "Esporta .ir",
      signalsLabel: "Segnali",
      searchPlaceholder: "Filtra segnali",
      newSignal: "Nuovo segnale",
      clearAll: "Svuota",
      dropTitle: "Trascina file .ir in .ir",
      dropDesc: "Analizza la durata degli impulsi, pulisci le catture raw rumorose, unisci telecomandi ed esporta un .ir pulito. Tutto resta nel browser.",
      chooseFiles: "Scegli file .ir",
      copy: "Copia",
      delete: "Elimina",
      statDuration: "Durata frame",
      statPulses: "Intervalli",
      statCarrier: "Portante",
      statDetected: "Rilevato",
      waveformTitle: "Forma d'onda",
      fit: "Adatta",
      mark: "Mark (IR on)",
      space: "Space (IR off)",
      cleanupTitle: "Pulizia segnale",
      autoClean: "Pulizia auto",
      cleanAll: "Pulisci tutto",
      singleFrame: "1 frame",
      copyPronto: "Copia Pronto",
      importPronto: "Importa Pronto",
      makeMacro: "Crea macro",
      moreTools: "Altri strumenti",
      glitchLabel: "Rimuovi impulsi sotto",
      apply: "Applica",
      trimNoise: "Ritaglia pause",
      convertParsed: "Converti in parsed",
      fieldsTitle: "Campi segnale",
      fieldProtocol: "Protocollo",
      fieldAddress: "Indirizzo",
      fieldCommand: "Comando",
      fieldFreq: "Frequenza (Hz)",
      fieldDuty: "Duty cycle",
      fieldData: "Tempi raw (µs)",
      intervals: "intervalli",
      bits: "bit",
      copied: "Blocco copiato",
      exported: "File .ir esportato",
      loadedFiles: "{n} segnale/i caricato/i",
      stripped: "{n} impulsi brevi rimossi",
      trimmed: "Pause iniziali/finali rimosse",
      converted: "Convertito in {p}",
      noMatches: "Nessun risultato",
      emptyRaw: "Inserisci tempi in microsecondi separati da spazi"
    },
    zh: {
      subtitle: ".ir 信号分析器",
      loadSample: "示例",
      openFiles: "打开 .ir",
      exportFile: "导出 .ir",
      signalsLabel: "信号",
      searchPlaceholder: "筛选信号",
      newSignal: "新建信号",
      clearAll: "清空",
      dropTitle: "拖入 .ir 文件",
      dropDesc: "查看脉冲时序、清理嘈杂的 raw 捕获、合并遥控器并导出干净的 .ir 文件。所有操作均在浏览器本地完成。",
      chooseFiles: "选择 .ir 文件",
      copy: "复制",
      delete: "删除",
      statDuration: "帧长度",
      statPulses: "间隔数",
      statCarrier: "载波",
      statDetected: "识别结果",
      waveformTitle: "波形图",
      fit: "适应",
      mark: "Mark (发射)",
      space: "Space (间隔)",
      cleanupTitle: "信号清理",
      autoClean: "自动清理",
      cleanAll: "全部清理",
      singleFrame: "保留单帧",
      copyPronto: "复制 Pronto",
      importPronto: "导入 Pronto",
      makeMacro: "合并为宏",
      moreTools: "更多工具",
      glitchLabel: "移除短于",
      apply: "应用",
      trimNoise: "裁剪空闲边缘",
      convertParsed: "转换为 parsed",
      fieldsTitle: "信号字段",
      fieldProtocol: "协议",
      fieldAddress: "地址",
      fieldCommand: "命令",
      fieldFreq: "频率 (Hz)",
      fieldDuty: "占空比",
      fieldData: "原始时序 (µs)",
      intervals: "个间隔",
      bits: "位",
      copied: "已复制信号块",
      exported: "已导出 .ir 文件",
      loadedFiles: "已加载 {n} 个信号",
      stripped: "已移除 {n} 个短脉冲",
      trimmed: "已裁剪边缘噪音",
      converted: "已转换为 {p}",
      noMatches: "无匹配信号",
      emptyRaw: "请输入以空格分隔的微秒时序"
    }
  };

  const SAMPLE_IR = `Filetype: IR signals file
Version: 1
#
name: Power
type: parsed
protocol: NEC
address: 04 00 00 00
command: 08 00 00 00
#
name: Vol_up
type: raw
frequency: 38000
duty_cycle: 0.33
data: 9020 4490 565 1685 562 560 568 1680 560 564 564 562 560 568 562 1682 565 560 562 560 564 1680 560 565 566 1680 562 1684 564 1682 560 562 565 1685 562 1682 564 560 560 1680 565 562 564 560 562 562 566 560 560 565 562 560 564 1685 560 562 565 1680 562 1682 564 1685 560 1682 562 1680 564
#
name: Mute_noisy
type: raw
frequency: 38000
duty_cycle: 0.33
data: 65 4200 4510 4490 520 1720 510 1730 530 1710 515 605 520 600 525 595 510 610 515 605 520 1720 525 1715 510 1730 530 590 520 600 515 605 510 610 520 600 515 1725 510 1730 520 1720 525 1715 510 610 515 605 520 600 515 605 520 600 515 605 510 610 525 595 520 1720 515 1725 510 1730 520 1720 525
`;

  const navLang = (navigator.language || "en").slice(0, 2).toLowerCase();
  const savedLang = localStorage.getItem("pulseir_lang");
  let lang = (savedLang && I18N[savedLang]) ? savedLang : (I18N[navLang] ? navLang : "en");
  let signals = [];
  let selectedId = null;
  let searchQuery = "";
  let zoom = 1;
  let viewOffsetUs = 0;
  let hoverIdx = -1;
  let nextId = 1;

  const $ = (id) => document.getElementById(id);
  const el = {
    signalList: $("signalList"),
    signalCount: $("signalCount"),
    searchInput: $("searchInput"),
    dropState: $("dropState"),
    dropZone: $("dropZone"),
    inspector: $("inspector"),
    btnExport: $("btnExport"),
    btnClearAll: $("btnClearAll"),
    btnSample: $("btnSample"),
    btnSampleEmpty: $("btnSampleEmpty"),
    btnAddRaw: $("btnAddRaw"),
    fileInput: $("fileInput"),
    sigNameInput: $("sigNameInput"),
    sigDot: $("sigDot"),
    sigProtoMeta: $("sigProtoMeta"),
    sigDetailMeta: $("sigDetailMeta"),
    sigTypeLabel: $("sigTypeLabel"),
    statDuration: $("statDuration"),
    statPulses: $("statPulses"),
    statCarrier: $("statCarrier"),
    statDetected: $("statDetected"),
    waveCanvas: $("waveCanvas"),
    waveWrap: $("waveWrap"),
    hoverReadout: $("hoverReadout"),
    waveRangeMeta: $("waveRangeMeta"),
    btnZoomOut: $("btnZoomOut"),
    btnZoomFit: $("btnZoomFit"),
    btnZoomIn: $("btnZoomIn"),
    btnMoveUp: $("btnMoveUp"),
    btnMoveDown: $("btnMoveDown"),
    btnCopySig: $("btnCopySig"),
    btnDeleteSig: $("btnDeleteSig"),
    rawToolsPanel: $("rawToolsPanel"),
    cleanupStatus: $("cleanupStatus"),
    glitchThreshold: $("glitchThreshold"),
    btnAutoClean: $("btnAutoClean"),
    btnCleanAll: $("btnCleanAll"),
    btnSingleFrame: $("btnSingleFrame"),
    btnCopyPronto: $("btnCopyPronto"),
    btnImportPronto: $("btnImportPronto"),
    btnCopyEsphome: $("btnCopyEsphome"),
    btnCopyArduino: $("btnCopyArduino"),
    btnCopyBroadlink: $("btnCopyBroadlink"),
    btnMakeMacro: $("btnMakeMacro"),
    btnStripGlitch: $("btnStripGlitch"),
    btnTrimNoise: $("btnTrimNoise"),
    btnConvertParsed: $("btnConvertParsed"),
    parsedFields: $("parsedFields"),
    rawFields: $("rawFields"),
    fieldProtocol: $("fieldProtocol"),
    fieldAddress: $("fieldAddress"),
    fieldCommand: $("fieldCommand"),
    fieldFreq: $("fieldFreq"),
    fieldDuty: $("fieldDuty"),
    fieldData: $("fieldData"),
    btnHelp: $("btnHelp"),
    btnCloseHelp: $("btnCloseHelp"),
    helpModal: $("helpModal"),
    toast: $("toast")
  };

  function t(key, vars = {}) {
    let str = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    for (const [k, v] of Object.entries(vars)) str = str.replace(`{${k}}`, v);
    return str;
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2200);
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    const langSelect = $("langSelect");
    if (langSelect) langSelect.value = lang;
    renderSidebar();
    renderInspector();
  }

  function reverseBits8(v) {
    let r = 0;
    for (let i = 0; i < 8; i++) {
      r = (r << 1) | ((v >> i) & 1);
    }
    return r & 0xff;
  }

  function toHex4Bytes(val) {
    const b0 = val & 0xff;
    const b1 = (val >> 8) & 0xff;
    const b2 = (val >> 16) & 0xff;
    const b3 = (val >> 24) & 0xff;
    return [b0, b1, b2, b3].map((b) => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");
  }

  function parseByteList(str) {
    return (str || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((x) => parseInt(x, 16))
      .filter((n) => Number.isFinite(n));
  }

  function synthesizeWaveform(sig) {
    if (sig.type === "raw") return sig.data.slice();
    const proto = (sig.protocol || "").toUpperCase();
    const addr = parseByteList(sig.address);
    const cmd = parseByteList(sig.command);
    const a0 = addr[0] ?? 0;
    const a1 = addr[1] ?? (proto === "NEC" ? a0 ^ 0xff : a0);
    const c0 = cmd[0] ?? 0;
    const c1 = cmd[1] ?? (c0 ^ 0xff);

    const out = [];
    const pushByte = (b, oneSpace, mark = 560, zeroSpace = 560) => {
      for (let i = 0; i < 8; i++) {
        out.push(mark, (b >> i) & 1 ? oneSpace : zeroSpace);
      }
    };

    if (proto === "NEC" || proto === "NECEXT") {
      out.push(9000, 4500);
      pushByte(a0, 1690, 560, 560);
      pushByte(a1, 1690, 560, 560);
      pushByte(c0, 1690, 560, 560);
      pushByte(c0 ^ 0xff, 1690, 560, 560);
      out.push(560);
      return out;
    }
    if (proto === "SAMSUNG32" || proto === "SAMSUNG") {
      out.push(4480, 4480);
      pushByte(a0, 1680, 560, 560);
      pushByte(a0, 1680, 560, 560);
      pushByte(c0, 1680, 560, 560);
      pushByte(c1, 1680, 560, 560);
      out.push(560);
      return out;
    }
    return [900, 900, 900, 900, 900];
  }

  function detectProtocolFromRaw(data) {
    if (!data || data.length < 66) return null;
    let endPairs = Math.floor(data.length / 2);
    for (let k = 32; k < endPairs; k++) {
      if (data[2 * k + 1] >= 6000) {
        endPairs = k;
        break;
      }
    }
    if (endPairs < 33) return null;
    const start = endPairs - 32;
    let hdrTotal = 0;
    for (let i = 0; i < 2 * start; i++) hdrTotal += data[i];

    const isSamsung = hdrTotal >= 7000 && hdrTotal <= 11400;
    const isNec = hdrTotal >= 11500 && hdrTotal <= 16000;
    if (!isSamsung && !isNec) return null;

    let value = 0;
    for (let b = 0; b < 32; b++) {
      const period = data[2 * (start + b)] + data[2 * (start + b) + 1];
      value = (value << 1) >>> 0;
      if (period >= 1900 && period <= 2600) value = (value | 1) >>> 0;
      else if (!(period >= 880 && period <= 1400)) return null;
    }
    const b0 = (value >>> 24) & 0xff;
    const b1 = (value >>> 16) & 0xff;
    const b2 = (value >>> 8) & 0xff;
    const b3 = value & 0xff;

    if (isSamsung && b0 === b1 && b2 === (b3 ^ 0xff)) {
      return {
        protocol: "Samsung32",
        address: toHex4Bytes(reverseBits8(b0)),
        command: toHex4Bytes(reverseBits8(b2)),
        bits: 32
      };
    }
    if (isNec && b2 === (b3 ^ 0xff)) {
      const ext = b0 !== (b1 ^ 0xff);
      const addrVal = ext ? (reverseBits8(b1) << 8) | reverseBits8(b0) : reverseBits8(b0);
      return {
        protocol: ext ? "NECext" : "NEC",
        address: toHex4Bytes(addrVal),
        command: toHex4Bytes(reverseBits8(b2)),
        bits: 32
      };
    }
    return null;
  }

  function parseIrFile(text) {
    const out = [];
    const lines = text.replace(/\r/g, "").split("\n");
    let cur = null;

    const flush = () => {
      if (!cur || !cur.name) return;
      if (cur.type === "raw") {
        cur.frequency = Number(cur.frequency) || 38000;
        cur.duty_cycle = Number(cur.duty_cycle) || 0.33;
        cur.data = Array.isArray(cur.data) ? cur.data : [];
      } else {
        cur.type = "parsed";
        cur.protocol = cur.protocol || "NEC";
        cur.address = cur.address || "00 00 00 00";
        cur.command = cur.command || "00 00 00 00";
      }
      cur.id = nextId++;
      out.push(cur);
      cur = null;
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) {
        if (cur && cur.name && line.startsWith("#")) flush();
        continue;
      }
      const sep = line.indexOf(":");
      if (sep < 0) continue;
      const key = line.slice(0, sep).trim().toLowerCase();
      const val = line.slice(sep + 1).trim();
      if (key === "filetype" || key === "version") continue;
      if (key === "name") {
        flush();
        cur = { name: val, type: "raw", data: [], frequency: 38000, duty_cycle: 0.33 };
        continue;
      }
      if (!cur) continue;
      if (key === "type") cur.type = val.toLowerCase();
      else if (key === "protocol") cur.protocol = val;
      else if (key === "address") cur.address = val;
      else if (key === "command") cur.command = val;
      else if (key === "frequency") cur.frequency = Number(val) || 38000;
      else if (key === "duty_cycle") cur.duty_cycle = Number(val) || 0.33;
      else if (key === "data") {
        cur.data = val
          .split(/\s+/)
          .map((n) => parseInt(n, 10))
          .filter((n) => Number.isFinite(n) && n > 0);
      }
    }
    flush();
    return out;
  }

  function serializeSignal(sig) {
    const lines = [`name: ${sig.name || "Button"}`, `type: ${sig.type}`];
    if (sig.type === "parsed") {
      lines.push(`protocol: ${sig.protocol || "NEC"}`);
      lines.push(`address: ${sig.address || "00 00 00 00"}`);
      lines.push(`command: ${sig.command || "00 00 00 00"}`);
    } else {
      lines.push(`frequency: ${sig.frequency || 38000}`);
      lines.push(`duty_cycle: ${sig.duty_cycle || 0.33}`);
      lines.push(`data: ${(sig.data || []).join(" ")}`);
    }
    return lines.join("\n");
  }

  function serializeAll(list) {
    const header = "Filetype: IR signals file\nVersion: 1\n#\n";
    return header + list.map(serializeSignal).join("\n#\n") + "\n";
  }

  function getSelected() {
    return signals.find((s) => s.id === selectedId) || null;
  }

  function renderSidebar() {
    el.signalCount.textContent = String(signals.length);
    el.btnExport.disabled = signals.length === 0;
    el.btnClearAll.disabled = signals.length === 0;

    const q = searchQuery.trim().toLowerCase();
    const filtered = q ? signals.filter((s) => s.name.toLowerCase().includes(q) || (s.protocol || "").toLowerCase().includes(q)) : signals;

    el.signalList.innerHTML = "";
    if (filtered.length === 0 && signals.length > 0) {
      const empty = document.createElement("div");
      empty.className = "muted";
      empty.style.padding = "12px 8px";
      empty.style.fontSize = "12px";
      empty.textContent = t("noMatches");
      el.signalList.appendChild(empty);
      return;
    }

    for (const sig of filtered) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "signal-row" + (sig.id === selectedId ? " active" : "");
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", String(sig.id === selectedId));

      const left = document.createElement("div");
      left.className = "signal-row-left";
      const dot = document.createElement("span");
      dot.className = "type-dot " + (sig.type === "parsed" ? "is-parsed" : "is-raw");
      const name = document.createElement("span");
      name.className = "signal-name";
      name.textContent = sig.name;
      left.append(dot, name);

      const tag = document.createElement("span");
      tag.className = "signal-tag";
      tag.textContent = sig.type === "parsed" ? sig.protocol : `${sig.data.length}`;

      row.append(left, tag);
      row.addEventListener("click", () => {
        selectedId = sig.id;
        zoom = 1;
        viewOffsetUs = 0;
        hoverIdx = -1;
        el.cleanupStatus.textContent = "";
        renderSidebar();
        renderInspector();
      });
      el.signalList.appendChild(row);
    }
  }

  function renderInspector() {
    const sig = getSelected();
    if (!sig) {
      el.dropState.classList.remove("hidden");
      el.inspector.classList.add("hidden");
      return;
    }
    el.dropState.classList.add("hidden");
    el.inspector.classList.remove("hidden");

    const timings = synthesizeWaveform(sig);
    const totalUs = timings.reduce((a, b) => a + b, 0);
    const detected = sig.type === "raw" ? detectProtocolFromRaw(sig.data) : null;

    el.sigNameInput.value = sig.name;
    el.sigDot.className = "type-dot " + (sig.type === "parsed" ? "is-parsed" : "is-raw");
    el.sigProtoMeta.textContent = sig.type === "parsed" ? sig.protocol : "RAW";
    el.sigDetailMeta.textContent =
      sig.type === "parsed"
        ? `${sig.address} / ${sig.command}`
        : `${sig.data.length} ${t("intervals")}`;
    el.sigTypeLabel.textContent = `type: ${sig.type}`;

    el.statDuration.textContent = totalUs >= 1000 ? `${(totalUs / 1000).toFixed(1)} ms` : `${totalUs} µs`;
    el.statPulses.textContent = String(timings.length);
    el.statCarrier.textContent = `${Math.round((sig.frequency || 38000) / 1000)} kHz`;
    el.statDetected.textContent = sig.type === "parsed" ? sig.protocol : detected ? detected.protocol : "—";

    const isRaw = sig.type === "raw";
    el.parsedFields.classList.toggle("hidden", isRaw);
    el.rawFields.classList.toggle("hidden", !isRaw);
    el.rawToolsPanel.classList.toggle("hidden", !isRaw);
    el.btnConvertParsed.classList.toggle("hidden", !detected);

    if (isRaw) {
      el.fieldFreq.value = sig.frequency || 38000;
      el.fieldDuty.value = sig.duty_cycle || 0.33;
      if (document.activeElement !== el.fieldData) {
        el.fieldData.value = (sig.data || []).join(" ");
      }
    } else {
      el.fieldProtocol.value = sig.protocol || "";
      el.fieldAddress.value = sig.address || "";
      el.fieldCommand.value = sig.command || "";
    }

    drawWaveform(timings);
  }

  let lastDrawSegments = [];

  function drawWaveform(timings) {
    const canvas = el.waveCanvas;
    const rect = el.waveWrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;
    const padL = 16;
    const padR = 16;
    const padT = 24;
    const padB = 34;
    const plotW = w - padL - padR;
    const yHigh = padT + 14;
    const yLow = h - padB - 14;

    ctx.clearRect(0, 0, w, h);

    const totalUs = timings.reduce((a, b) => a + b, 0) || 1;
    const visUs = totalUs / zoom;
    const maxOffset = Math.max(0, totalUs - visUs);
    viewOffsetUs = Math.min(Math.max(0, viewOffsetUs), maxOffset);
    const startUs = viewOffsetUs;
    const endUs = startUs + visUs;

    el.waveRangeMeta.textContent = `${Math.round(startUs).toLocaleString()} – ${Math.round(endUs).toLocaleString()} µs`;

    // Muted horizontal guides
    ctx.strokeStyle = "rgba(244, 244, 245, 0.06)";
    ctx.lineWidth = 1;
    for (const gy of [yHigh, yLow]) {
      ctx.beginPath();
      ctx.moveTo(padL, gy + 0.5);
      ctx.lineTo(w - padR, gy + 0.5);
      ctx.stroke();
    }

    // Time ticks
    const tickCount = 6;
    ctx.fillStyle = "#71717a";
    ctx.font = '11px "IBM Plex Mono", monospace';
    ctx.textAlign = "center";
    for (let i = 0; i <= tickCount; i++) {
      const tUs = startUs + (visUs * i) / tickCount;
      const x = padL + (plotW * i) / tickCount;
      ctx.strokeStyle = "rgba(244, 244, 245, 0.04)";
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, h - padB);
      ctx.stroke();
      ctx.textAlign = i === 0 ? "left" : i === tickCount ? "right" : "center";
      const label = tUs >= 1000 ? `${(tUs / 1000).toFixed(1)}ms` : `${Math.round(tUs)}µs`;
      ctx.fillText(label, x, h - 12);
    }

    // Build segment map
    lastDrawSegments = [];
    let cursor = 0;
    for (let i = 0; i < timings.length; i++) {
      const dur = timings[i];
      const isMark = i % 2 === 0;
      const s = cursor;
      const e = cursor + dur;
      cursor = e;
      lastDrawSegments.push({ idx: i, isMark, dur, start: s, end: e });
    }

    // Subtle fill under marks
    ctx.fillStyle = "rgba(217, 119, 6, 0.14)";
    for (const seg of lastDrawSegments) {
      if (!seg.isMark || seg.end < startUs || seg.start > endUs) continue;
      const x1 = padL + ((Math.max(seg.start, startUs) - startUs) / visUs) * plotW;
      const x2 = padL + ((Math.min(seg.end, endUs) - startUs) / visUs) * plotW;
      ctx.fillRect(x1, yHigh, Math.max(1, x2 - x1), yLow - yHigh);
    }

    // Highlight hovered interval
    if (hoverIdx >= 0 && lastDrawSegments[hoverIdx]) {
      const seg = lastDrawSegments[hoverIdx];
      if (seg.end >= startUs && seg.start <= endUs) {
        const x1 = padL + ((Math.max(seg.start, startUs) - startUs) / visUs) * plotW;
        const x2 = padL + ((Math.min(seg.end, endUs) - startUs) / visUs) * plotW;
        ctx.fillStyle = "rgba(244, 244, 245, 0.08)";
        ctx.fillRect(x1, padT, Math.max(2, x2 - x1), h - padT - padB);
      }
    }

    // Signal trace
    ctx.beginPath();
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 1.75;
    let started = false;
    let prevY = yLow;

    for (const seg of lastDrawSegments) {
      if (seg.end < startUs || seg.start > endUs) continue;
      const x1 = padL + ((Math.max(seg.start, startUs) - startUs) / visUs) * plotW;
      const x2 = padL + ((Math.min(seg.end, endUs) - startUs) / visUs) * plotW;
      const y = seg.isMark ? yHigh : yLow;
      if (!started) {
        ctx.moveTo(x1, y);
        started = true;
      } else if (prevY !== y) {
        ctx.lineTo(x1, y);
      }
      ctx.lineTo(x2, y);
      prevY = y;
    }
    ctx.stroke();

    // Update hover readout text
    if (hoverIdx >= 0 && lastDrawSegments[hoverIdx]) {
      const seg = lastDrawSegments[hoverIdx];
      const next = lastDrawSegments[hoverIdx + 1];
      const periodText = seg.isMark && next ? ` · T=${seg.dur + next.dur}µs` : "";
      el.hoverReadout.textContent = `#${seg.idx} ${seg.isMark ? "MARK" : "SPACE"} ${seg.dur}µs${periodText}`;
    } else {
      el.hoverReadout.textContent = "—";
    }
  }

  function loadIrText(text) {
    const parsed = parseIrFile(text);
    if (!parsed.length) return;
    signals.push(...parsed);
    if (selectedId == null) selectedId = signals[0].id;
    zoom = 1;
    viewOffsetUs = 0;
    renderSidebar();
    renderInspector();
    showToast(t("loadedFiles", { n: parsed.length }));
  }

  async function handleFiles(fileList) {
    let added = 0;
    for (const file of fileList) {
      const text = await file.text();
      const parsed = parseIrFile(text);
      if (parsed.length) {
        signals.push(...parsed);
        added += parsed.length;
      }
    }
    if (added > 0) {
      if (selectedId == null) selectedId = signals[0].id;
      zoom = 1;
      viewOffsetUs = 0;
      renderSidebar();
      renderInspector();
      showToast(t("loadedFiles", { n: added }));
    }
  }

  // Events
  $("langSelect").addEventListener("change", (e) => {
    lang = e.target.value;
    localStorage.setItem("pulseir_lang", lang);
    el.btnHelp.addEventListener("click", () => el.helpModal.classList.remove("hidden"));
  el.btnCloseHelp.addEventListener("click", () => el.helpModal.classList.add("hidden"));
  el.helpModal.addEventListener("click", (e) => {
    if (e.target === el.helpModal) el.helpModal.classList.add("hidden");
  });

  applyI18n();
  });

  el.fileInput.addEventListener("change", (e) => {
    if (e.target.files?.length) handleFiles(e.target.files);
    e.target.value = "";
  });

  el.btnSample.addEventListener("click", () => loadIrText(SAMPLE_IR));
  el.btnSampleEmpty.addEventListener("click", () => loadIrText(SAMPLE_IR));

  el.btnAddRaw.addEventListener("click", () => {
    const sig = {
      id: nextId++,
      name: `Btn_${signals.length + 1}`,
      type: "raw",
      frequency: 38000,
      duty_cycle: 0.33,
      data: [9000, 4500, 560, 560, 560, 1690, 560]
    };
    signals.push(sig);
    selectedId = sig.id;
    zoom = 1;
    viewOffsetUs = 0;
    renderSidebar();
    renderInspector();
  });

  el.btnClearAll.addEventListener("click", () => {
    signals = [];
    selectedId = null;
    renderSidebar();
    renderInspector();
  });

  el.btnExport.addEventListener("click", () => {
    if (!signals.length) return;
    const blob = new Blob([serializeAll(signals)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "remote.ir";
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("exported"));
  });

  el.searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSidebar();
  });

  el.sigNameInput.addEventListener("input", (e) => {
    const sig = getSelected();
    if (!sig) return;
    sig.name = e.target.value || "Button";
    renderSidebar();
  });

  el.btnCopySig.addEventListener("click", async () => {
    const sig = getSelected();
    if (!sig) return;
    await navigator.clipboard.writeText(serializeSignal(sig));
    showToast(t("copied"));
  });

  el.btnDeleteSig.addEventListener("click", () => {
    const idx = signals.findIndex((s) => s.id === selectedId);
    if (idx < 0) return;
    signals.splice(idx, 1);
    selectedId = signals[Math.min(idx, signals.length - 1)]?.id ?? null;
    renderSidebar();
    renderInspector();
  });

  el.btnMoveUp.addEventListener("click", () => {
    const idx = signals.findIndex((s) => s.id === selectedId);
    if (idx <= 0) return;
    [signals[idx - 1], signals[idx]] = [signals[idx], signals[idx - 1]];
    renderSidebar();
  });

  el.btnMoveDown.addEventListener("click", () => {
    const idx = signals.findIndex((s) => s.id === selectedId);
    if (idx < 0 || idx >= signals.length - 1) return;
    [signals[idx], signals[idx + 1]] = [signals[idx + 1], signals[idx]];
    renderSidebar();
  });

  el.btnZoomIn.addEventListener("click", () => {
    zoom = Math.min(20, zoom * 1.6);
    renderInspector();
  });
  el.btnZoomOut.addEventListener("click", () => {
    zoom = Math.max(1, zoom / 1.6);
    renderInspector();
  });
  el.btnZoomFit.addEventListener("click", () => {
    zoom = 1;
    viewOffsetUs = 0;
    renderInspector();
  });

  el.waveCanvas.addEventListener("mousemove", (e) => {
    const sig = getSelected();
    if (!sig || !lastDrawSegments.length) return;
    const rect = el.waveCanvas.getBoundingClientRect();
    const padL = 16;
    const padR = 16;
    const plotW = rect.width - padL - padR;
    const x = e.clientX - rect.left;
    const timings = synthesizeWaveform(sig);
    const totalUs = timings.reduce((a, b) => a + b, 0) || 1;
    const visUs = totalUs / zoom;
    const tUs = viewOffsetUs + ((x - padL) / plotW) * visUs;
    const found = lastDrawSegments.findIndex((s) => tUs >= s.start && tUs <= s.end);
    if (found !== hoverIdx) {
      hoverIdx = found;
      drawWaveform(timings);
    }
  });

  el.waveCanvas.addEventListener("mouseleave", () => {
    if (hoverIdx !== -1) {
      hoverIdx = -1;
      const sig = getSelected();
      if (sig) drawWaveform(synthesizeWaveform(sig));
    }
  });

  el.waveCanvas.addEventListener("wheel", (e) => {
    const sig = getSelected();
    if (!sig) return;
    e.preventDefault();
    const timings = synthesizeWaveform(sig);
    const totalUs = timings.reduce((a, b) => a + b, 0) || 1;
    if (e.ctrlKey || e.metaKey) {
      zoom = Math.min(20, Math.max(1, zoom * (e.deltaY < 0 ? 1.25 : 0.8)));
    } else {
      const visUs = totalUs / zoom;
      viewOffsetUs += (e.deltaY + e.deltaX) * (visUs / 600);
    }
    drawWaveform(timings);
  }, { passive: false });

  function normalizeClustered(values) {
    if (!values.length) return { result: [], changed: 0 };
    const sorted = values.slice().sort((a, b) => a - b);
    const clusters = [];
    for (const v of sorted) {
      const last = clusters[clusters.length - 1];
      if (!last) {
        clusters.push([v]);
      } else {
        const anchor = last[Math.floor(last.length / 2)];
        const tol = Math.max(40, anchor * 0.22);
        if (Math.abs(v - anchor) <= tol) last.push(v);
        else clusters.push([v]);
      }
    }
    const reps = clusters.map((c) => {
      const s = c.slice().sort((a, b) => a - b);
      return { min: s[0], max: s[s.length - 1], med: s[Math.floor(s.length / 2)] };
    });
    let changed = 0;
    const result = values.map((v) => {
      let best = reps[0];
      let bestDist = Math.abs(v - best.med);
      for (let i = 1; i < reps.length; i++) {
        const dist = Math.abs(v - reps[i].med);
        if (dist < bestDist) {
          best = reps[i];
          bestDist = dist;
        }
      }
      if (best.med !== v) changed++;
      return best.med;
    });
    return { result, changed };
  }

  function cleanRawSignal(sig) {
    let d = sig.data.slice();
    let removed = 0;

    for (let i = 0; i < d.length; ) {
      if (i % 2 === 0 && d[i] < 180) {
        if (i > 0 && i + 1 < d.length) {
          d[i - 1] += d[i] + d[i + 1];
          d.splice(i, 2);
        } else {
          d.splice(i, 1);
        }
        removed++;
        continue;
      }
      i++;
    }

    while (d.length > 4 && d[0] < 360 && d[1] >= 2500) d.splice(0, 2);
    while (d.length > 4 && d[d.length - 1] >= 10000) d.pop();

    const marks = d.filter((_, i) => i % 2 === 0);
    const spaces = d.filter((_, i) => i % 2 === 1);
    const normM = normalizeClustered(marks);
    const normS = normalizeClustered(spaces);
    const out = [];
    for (let i = 0; i < d.length; i++) {
      out.push(i % 2 === 0 ? normM.result[i >> 1] : normS.result[i >> 1]);
    }
    sig.data = out;
    return { removed, normalized: normM.changed + normS.changed };
  }

  function rawToProntoHex(data, freqHz = 38000) {
    const f = freqHz > 0 ? freqHz : 38000;
    const unitUs = 1e6 / f;
    const freqWord = Math.round(1000000 / (f * 0.241246));
    const vals = data.map((us) => Math.max(1, Math.round(us / unitUs)));
    if (vals.length % 2 === 1) vals.push(Math.round(40000 / unitUs));
    const pairs = vals.length / 2;
    const hex = (n) => n.toString(16).toUpperCase().padStart(4, "0");
    return [hex(0), hex(freqWord), hex(pairs), hex(0), ...vals.map(hex)].join(" ");
  }

  function prontoHexToRaw(text) {
    const parts = text.trim().split(/\s+/).map((x) => parseInt(x, 16));
    if (parts.length < 6 || parts[0] !== 0 || parts.some((n) => Number.isNaN(n))) return null;
    const freqCode = parts[1];
    const freqHz = Math.round(1000000 / (freqCode * 0.241246));
    const unitUs = 1e6 / freqHz;
    const seq1 = parts[2] * 2;
    const seq2 = parts[3] * 2;
    const count = seq1 > 0 ? seq1 : seq2;
    const body = parts.slice(4, 4 + count);
    if (!body.length) return null;
    return {
      frequency: Math.round(freqHz / 100) * 100,
      data: body.map((c) => Math.max(10, Math.round(c * unitUs)))
    };
  }

  el.btnAutoClean.addEventListener("click", () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw") return;
    const res = cleanRawSignal(sig);
    el.fieldData.value = sig.data.join(" ");
    const msg = t("autoCleaned", { g: res.removed, q: res.normalized });
    el.cleanupStatus.textContent = msg;
    showToast(msg);
    renderSidebar();
    renderInspector();
  });

  el.btnCleanAll.addEventListener("click", () => {
    let count = 0;
    let totalRemoved = 0;
    let totalNorm = 0;
    for (const sig of signals) {
      if (sig.type !== "raw") continue;
      const res = cleanRawSignal(sig);
      count++;
      totalRemoved += res.removed;
      totalNorm += res.normalized;
    }
    const sel = getSelected();
    if (sel && sel.type === "raw") el.fieldData.value = sel.data.join(" ");
    const msg = t("cleanedAll", { n: count, g: totalRemoved, q: totalNorm });
    el.cleanupStatus.textContent = msg;
    showToast(msg);
    renderSidebar();
    renderInspector();
  });

  el.btnSingleFrame.addEventListener("click", () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw" || sig.data.length < 6) return;
    let cut = sig.data.length;
    for (let i = 3; i < sig.data.length; i += 2) {
      if (sig.data[i] >= 6000) {
        cut = i;
        break;
      }
    }
    sig.data = sig.data.slice(0, cut);
    el.fieldData.value = sig.data.join(" ");
    const msg = t("frameKept", { n: sig.data.length });
    el.cleanupStatus.textContent = msg;
    showToast(msg);
    zoom = 1;
    viewOffsetUs = 0;
    renderSidebar();
    renderInspector();
  });

  function rawToBroadlinkBase64(data) {
    const body = [];
    for (const us of data) {
      const tick = Math.max(1, Math.round((us * 269) / 8192));
      if (tick <= 0xff) {
        body.push(tick);
      } else {
        body.push(0x00, (tick >> 8) & 0xff, tick & 0xff);
      }
    }
    const len = body.length;
    const packet = [0x26, 0x00, len & 0xff, (len >> 8) & 0xff, ...body, 0x0d, 0x05];
    while (packet.length % 16 !== 0) packet.push(0x00);
    return btoa(String.fromCharCode(...packet));
  }

  el.btnCopyEsphome.addEventListener("click", async () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw") return;
    const signed = sig.data.map((v, i) => (i % 2 === 0 ? v : -v));
    const yaml = `remote_transmitter:\n  - transmit_raw:\n      carrier_frequency: ${sig.frequency || 38000}Hz\n      code: [${signed.join(", ")}]`;
    await navigator.clipboard.writeText(yaml);
    showToast(t("esphomeCopied"));
  });

  el.btnCopyArduino.addEventListener("click", async () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw") return;
    const safeName = (sig.name || "signal").replace(/[^a-zA-Z0-9_]/g, "_");
    const cpp = `const uint16_t ${safeName}_raw[${sig.data.length}] = { ${sig.data.join(", ")} };`;
    await navigator.clipboard.writeText(cpp);
    showToast(t("arduinoCopied"));
  });

  el.btnCopyBroadlink.addEventListener("click", async () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw") return;
    await navigator.clipboard.writeText(rawToBroadlinkBase64(sig.data));
    showToast(t("broadlinkCopied"));
  });

  el.btnCopyPronto.addEventListener("click", async () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw") return;
    const pronto = rawToProntoHex(sig.data, sig.frequency);
    await navigator.clipboard.writeText(pronto);
    showToast(t("prontoCopied"));
  });

  el.btnImportPronto.addEventListener("click", () => {
    const input = window.prompt(t("prontoPrompt"));
    if (!input) return;
    const parsed = prontoHexToRaw(input);
    if (!parsed) {
      showToast(t("prontoInvalid"));
      return;
    }
    const sig = {
      id: nextId++,
      name: `Pronto_${signals.length + 1}`,
      type: "raw",
      frequency: parsed.frequency,
      duty_cycle: 0.33,
      data: parsed.data
    };
    signals.push(sig);
    selectedId = sig.id;
    zoom = 1;
    viewOffsetUs = 0;
    renderSidebar();
    renderInspector();
  });

  el.btnMakeMacro.addEventListener("click", () => {
    const rawSigs = signals.filter((s) => s.type === "raw" && s.data.length > 0);
    if (rawSigs.length < 2) {
      showToast(t("macroNeedTwo"));
      return;
    }
    const gapUs = 150000;
    const combined = [];
    for (let i = 0; i < rawSigs.length; i++) {
      const d = rawSigs[i].data;
      if (i > 0) {
        if (combined.length % 2 === 0) combined.push(560);
        combined.push(gapUs);
      }
      combined.push(...d);
    }
    const sig = {
      id: nextId++,
      name: `Macro_${signals.length + 1}`,
      type: "raw",
      frequency: rawSigs[0].frequency || 38000,
      duty_cycle: rawSigs[0].duty_cycle || 0.33,
      data: combined
    };
    signals.push(sig);
    selectedId = sig.id;
    zoom = 1;
    viewOffsetUs = 0;
    showToast(t("macroCreated", { n: rawSigs.length }));
    renderSidebar();
    renderInspector();
  });

  el.btnStripGlitch.addEventListener("click", () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw") return;
    const minUs = Number(el.glitchThreshold.value) || 100;
    const d = sig.data.slice();
    let removed = 0;
    for (let i = 0; i < d.length; ) {
      if (i % 2 === 0 && d[i] < minUs) {
        if (i > 0 && i + 1 < d.length) {
          d[i - 1] += d[i] + d[i + 1];
          d.splice(i, 2);
        } else {
          d.splice(i, 1);
        }
        removed++;
        continue;
      }
      i++;
    }
    sig.data = d;
    el.fieldData.value = d.join(" ");
    el.cleanupStatus.textContent = t("stripped", { n: removed });
    renderSidebar();
    renderInspector();
  });

  el.btnTrimNoise.addEventListener("click", () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw") return;
    const d = sig.data.slice();
    while (d.length > 4 && d[0] < 360 && d[1] >= 2500) {
      d.splice(0, 2);
    }
    while (d.length > 4 && d[d.length - 1] >= 10000) {
      d.pop();
    }
    sig.data = d;
    el.fieldData.value = d.join(" ");
    el.cleanupStatus.textContent = t("trimmed");
    renderSidebar();
    renderInspector();
  });

  el.btnConvertParsed.addEventListener("click", () => {
    const sig = getSelected();
    if (!sig || sig.type !== "raw") return;
    const det = detectProtocolFromRaw(sig.data);
    if (!det) return;
    sig.type = "parsed";
    sig.protocol = det.protocol;
    sig.address = det.address;
    sig.command = det.command;
    showToast(t("converted", { p: det.protocol }));
    renderSidebar();
    renderInspector();
  });

  el.fieldProtocol.addEventListener("input", (e) => {
    const sig = getSelected();
    if (!sig) return;
    sig.protocol = e.target.value;
    renderSidebar();
    drawWaveform(synthesizeWaveform(sig));
  });
  el.fieldAddress.addEventListener("input", (e) => {
    const sig = getSelected();
    if (!sig) return;
    sig.address = e.target.value;
    drawWaveform(synthesizeWaveform(sig));
  });
  el.fieldCommand.addEventListener("input", (e) => {
    const sig = getSelected();
    if (!sig) return;
    sig.command = e.target.value;
    drawWaveform(synthesizeWaveform(sig));
  });
  el.fieldFreq.addEventListener("input", (e) => {
    const sig = getSelected();
    if (!sig) return;
    sig.frequency = Number(e.target.value) || 38000;
    el.statCarrier.textContent = `${Math.round(sig.frequency / 1000)} kHz`;
  });
  el.fieldDuty.addEventListener("input", (e) => {
    const sig = getSelected();
    if (!sig) return;
    sig.duty_cycle = Number(e.target.value) || 0.33;
  });
  el.fieldData.addEventListener("input", (e) => {
    const sig = getSelected();
    if (!sig) return;
    const nums = e.target.value
      .trim()
      .split(/\s+/)
      .map((x) => parseInt(x, 10))
      .filter((n) => Number.isFinite(n) && n > 0);
    sig.data = nums;
    if (!nums.length) el.cleanupStatus.textContent = t("emptyRaw");
    else el.cleanupStatus.textContent = "";
    renderSidebar();
    renderInspector();
  });

  // Drag & drop across whole window
  ["dragenter", "dragover"].forEach((ev) => {
    window.addEventListener(ev, (e) => {
      e.preventDefault();
      el.dropZone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach((ev) => {
    window.addEventListener(ev, (e) => {
      e.preventDefault();
      el.dropZone.classList.remove("dragover");
    });
  });
  window.addEventListener("drop", (e) => {
    if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files);
  });

  window.addEventListener("resize", () => {
    const sig = getSelected();
    if (sig) drawWaveform(synthesizeWaveform(sig));
  });

  el.btnHelp.addEventListener("click", () => el.helpModal.classList.remove("hidden"));
  el.btnCloseHelp.addEventListener("click", () => el.helpModal.classList.add("hidden"));
  el.helpModal.addEventListener("click", (e) => {
    if (e.target === el.helpModal) el.helpModal.classList.add("hidden");
  });

  applyI18n();
})();
