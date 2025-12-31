import { PDFViewer } from '@embedpdf/react-pdf-viewer';
import React, { useState, useLayoutEffect } from 'react';
import {Modal} from 'antd';




const PolishTranslations =  {
    code: 'pl',
    name: 'Polski',
    translations: {
        search: {
            placeholder: 'Szukaj',
            caseSensitive: 'Rozróżniaj wielkość liter',
            wholeWord: 'Całe słowo',
            resultsFound: 'Znaleziono {count} wyników',
            page: 'Strona {page}',
        },
        zoom: {
            in: 'Powiększ',
            out: 'Pomniejsz',
            fitWidth: 'Dopasuj do szerokości',
            fitPage: 'Dopasuj do strony',
            marquee: 'Powiększenie zaznaczenia',
            menu: 'Menu powiększenia',
            level: 'Poziom powiększenia ({level}%)',
        },
        pan: {
            toggle: 'Przełącz tryb przesuwania',
        },
        pointer: {
            toggle: 'Przełącz tryb wskaźnika',
        },
        capture: {
            screenshot: 'Zrzut ekranu',
        },
        document: {
            menu: 'Menu dokumentu',
            open: 'Otwórz',
            close: 'Zamknij',
            print: 'Drukuj',
            export: 'Eksportuj',
            fullscreen: 'Pełny ekran',
            loading: 'Ładowanie dokumentu...',
        },
        emptyState: {
            title: 'Brak otwartych dokumentów',
            description: 'Otwórz dokument PDF, aby rozpocząć.',
            descriptionMulti: 'Możesz przeglądać wiele dokumentów za pomocą zakładek.',
            openButton: 'Otwórz dokument',
            supportedFormats: 'Obsługiwany format: PDF',
        },
        passwordPrompt: {
            title: 'Wymagane hasło',
            required: 'Ten dokument jest chroniony hasłem. Proszę wprowadzić hasło, aby go otworzyć.',
            incorrect: 'Wprowadzone hasło jest nieprawidłowe. Spróbuj ponownie.',
            incorrectWarning: 'Nieprawidłowe hasło. Sprawdź i spróbuj ponownie.',
            label: 'Hasło',
            placeholder: 'Wprowadź hasło do dokumentu',
            open: 'Otwórz',
            opening: 'Otwieranie...',
            cancel: 'Anuluj',
            close: 'Zamknij',
        },
        documentError: {
            title: 'Błąd ładowania dokumentu',
            unknown: 'Wystąpił nieznany błąd',
            errorCode: 'Kod błędu: {code}',
            close: 'Zamknij dokument',
        },
        panel: {
            sidebar: 'Panel boczny',
            search: 'Wyszukiwanie',
            comment: 'Komentarz',
            thumbnails: 'Miniatury',
            outline: 'Konspekt',
            annotationStyle: 'Styl adnotacji',
        },
        menu: {
            viewControls: 'Kontrolki widoku',
            zoomControls: 'Kontrolki powiększenia',
            moreOptions: 'Więcej opcji',
        },
        outline: {
            title: 'Konspekt',
            loading: 'Ładowanie konspektu...',
            noOutline: 'Brak dostępnego konspektu',
            noBookmarks: 'Ten dokument nie zawiera zakładek',
        },
        page: {
            settings: 'Ustawienia strony',
            single: 'Pojedyncza strona',
            twoOdd: 'Dwie strony (nieparzyste)',
            twoEven: 'Dwie strony (parzyste)',
            vertical: 'Pionowo',
            horizontal: 'Poziomo',
            spreadMode: 'Tryb rozkładówki',
            scrollLayout: 'Układ przewijania',
            rotation: 'Obrót strony',
            next: 'Następna strona',
            previous: 'Poprzednia strona',
        },
        rotate: {
            clockwise: 'Obróć w prawo',
            counterClockwise: 'Obróć w lewo',
        },
        selection: {
            copy: 'Kopiuj zaznaczenie',
        },
        mode: {
            view: 'Widok',
            annotate: 'Adnotacje',
            shapes: 'Kształty',
            redact: 'Redaguj',
        },
        annotation: {
            text: 'Tekst',
            highlight: 'Podświetlenie',
            strikeout: 'Przekreślenie',
            underline: 'Podkreślenie',
            squiggly: 'Falista linia',
            rectangle: 'Prostokąt',
            circle: 'Okrąg',
            line: 'Linia',
            arrow: 'Strzałka',
            polygon: 'Wielokąt',
            polyline: 'Linia łamana',
            ink: 'Pióro',
            stamp: 'Stempel',
            freeText: 'Dowolny tekst',
            square: 'Kwadrat',
            styles: 'Style {type}',
            defaults: 'Domyślne {type}',
            // Sidebar labels
            color: 'Kolor',
            opacity: 'Przezroczystość',
            blendMode: 'Tryb mieszania',
            strokeWidth: 'Szerokość obrysu',
            strokeColor: 'Kolor obrysu',
            borderStyle: 'Styl obramowania',
            fillColor: 'Kolor wypełnienia',
            fontSize: 'Rozmiar czcionki',
            fontFamily: 'Czcionka',
            textAlign: 'Wyrównanie tekstu',
            verticalAlign: 'Wyrównanie pionowe',
            lineEnding: 'Zakończenie linii',
            lineStart: 'Początek linii',
            lineEnd: 'Koniec linii',
            font: 'Czcionka',
            fontColor: 'Kolor czcionki',
            backgroundColor: 'Kolor tła',
            noStyles: 'Brak stylów dla tej adnotacji.',
            noStylesStamp: 'Brak stylów dla stempli.',
            selectAnnotation: 'Wybierz adnotację, aby zobaczyć style',
            deleteSelected: 'Usuń wybraną adnotację',
            moreTools: 'Więcej narzędzi',
        },
        redaction: {
            area: 'Obszar redakcji',
            text: 'Tekst redakcji',
            applyAll: 'Zastosuj wszystkie',
            clearAll: 'Wyczyść wszystkie',
        },
        history: {
            undo: 'Cofnij',
            redo: 'Ponów',
        },
        comments: {
            page: 'Strona {page}',
            commentCount: '{count} komentarz',
            commentCountPlural: '{count} komentarzy',
            addComment: 'Dodaj komentarz...',
            addReply: 'Dodaj odpowiedź...',
            save: 'Zapisz',
            cancel: 'Anuluj',
            edit: 'Edytuj',
            delete: 'Usuń',
            showMore: 'więcej',
            showLess: 'mniej',
            emptyState: 'Dodaj adnotacje, aby móc je komentować.',
        },
        blendMode: {
            normal: 'Normalny',
            multiply: 'Mnożenie',
            screen: 'Ekran',
            overlay: 'Nakładka',
            darken: 'Przyciemnienie',
            lighten: 'Rozjaśnienie',
            colorDodge: 'Rozjaśnianie koloru',
            colorBurn: 'Przyciemnianie koloru',
            hardLight: 'Twarde światło',
            softLight: 'Miękkie światło',
            difference: 'Różnica',
            exclusion: 'Wykluczenie',
            hue: 'Barwa',
            saturation: 'Nasycenie',
            color: 'Kolor',
            luminosity: 'Jasność',
        },
    },
};

export const NewPdfPreviewDialog = (props:{previewUrl:string, onClose: ()=> void}) =>
{
    const [state, setState] = useState({
        mountViewer: false
    });
    useLayoutEffect(() => {
        setState({ mountViewer: true });
    }, [props.previewUrl]);

    return (
        <Modal
            title="Podgląd dokumentu"
            open={true}
            onCancel={props.onClose}
            footer={null}
            width="80vw"
            height={"80vh"}
            destroyOnHidden={true}
            styles={{
                body: {
                    height: '80vh',
                }
            }}
        >
            {state.mountViewer && props.previewUrl && (
                <PDFViewer
                    style={{
                        width: "100%",
                        height: "100%",
                    }}
                    config={{
                        theme: { preference: 'light' },
                        i18n: {
                            defaultLocale: 'pl',
                            fallbackLocale: 'en',
                            locales: [PolishTranslations]
                        },
                        disabledCategories:[
                            'annotation',
                            'redaction',
                            'document-print',
                            'document-export'
                        ],
                        documentManager: {
                            initialDocuments: [
                                {
                                    url: props.previewUrl,
                                    name: 'Podgląd dokumentu',
                                    documentId: props.previewUrl,
                                    requestOptions: {
                                        credentials: "include"
                                    }
                                },
                            ],
                        }
                    }}
                />
            )}
         </Modal>
    );
};