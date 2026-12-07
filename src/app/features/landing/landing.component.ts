import { Component, computed, signal } from '@angular/core';
import { COPY, LANGUAGES, type Language, type TranslationKey } from '../../i18n';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowRight,
  lucideArrowUpRight,
  lucideBatteryFull,
  lucideEllipsisVertical,
  lucideMessageCircle,
  lucidePawPrint,
  lucidePlus,
  lucideSend,
  lucideSparkles,
  lucideWifi,
  lucideX,
} from '@ng-icons/lucide';

type CopyKey = TranslationKey;
type Question = { label: string; answer: string };

@Component({
  imports: [NgIcon],
  providers: [
    provideIcons({
      lucideArrowRight,
      lucideArrowUpRight,
      lucideBatteryFull,
      lucideEllipsisVertical,
      lucideMessageCircle,
      lucidePawPrint,
      lucidePlus,
      lucideSend,
      lucideSparkles,
      lucideWifi,
      lucideX,
    }),
  ],
  selector: 'app-landing',
  styleUrl: './landing.component.scss',
  templateUrl: './landing.component.html',
})
export class LandingComponent {
  protected readonly title = 'MichiVet';
  protected readonly isDemoOpen = signal(false);
  protected readonly selectedQuestion = signal<string | null>(null);

  protected readonly language = signal<Language>('es');
  protected readonly languageChanging = signal(false);
  protected isWhatsAppDialogOpen = false;
  protected readonly openInfoPanel = signal<string | null>('assistant');
  protected readonly questions = computed<Question[]>(() => {
    const copy = COPY[this.language()];
    return [
      { label: copy.questionHours, answer: copy.answerHours },
      { label: copy.questionServices, answer: copy.answerServices },
      { label: copy.questionLocation, answer: copy.answerLocation },
    ];
  });

  protected t(key: CopyKey): string {
    return COPY[this.language()][key];
  }

  protected nextLanguage(): Language {
    const languages = LANGUAGES;
    const currentIndex = languages.indexOf(this.language());
    return languages[(currentIndex + 1) % languages.length];
  }

  protected cycleLanguage(): void {
    if (this.languageChanging()) return;

    this.languageChanging.set(true);
    window.setTimeout(() => {
      this.language.set(this.nextLanguage());
      window.setTimeout(() => {
        this.languageChanging.set(false);
      }, 180);
    }, 220);
  }

  protected openDemo(): void {
    this.isDemoOpen.set(true);
  }

  protected openWhatsAppDialog(event: Event): void {
    event.preventDefault();
    this.isWhatsAppDialogOpen = true;
  }

  protected openWhatsApp(): void {
    window.open(this.contactUrl(), '_blank', 'noopener,noreferrer');
    this.isWhatsAppDialogOpen = false;
  }

  protected toggleInfoPanel(panel: string): void {
    this.openInfoPanel.update((current) => current === panel ? null : panel);
  }

  protected closeDemo(): void {
    this.isDemoOpen.set(false);
    this.selectedQuestion.set(null);
  }

  protected answerQuestion(question: Question): void {
    this.selectedQuestion.set(question.label);
  }

  protected contactUrl(): string {
    const message = encodeURIComponent(
      'Hola Leo, vi la demo de MichiVet y me gustaría conocer más sobre el proyecto.',
    );
    return `https://wa.me/51950759293?text=${message}`;
  }
}
