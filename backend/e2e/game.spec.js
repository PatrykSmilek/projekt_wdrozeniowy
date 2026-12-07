const { test, expect } = require('@playwright/test');

function normalizeSpaces(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

async function clickMatchingDecisionOption(page, expectedOptionText) {
  const normalizedTarget = normalizeSpaces(expectedOptionText);
  const btnAText = normalizeSpaces(await page.locator('#btn-a').textContent());
  if (btnAText.includes(normalizedTarget)) {
    await page.locator('#btn-a').click();
  } else {
    const btnBText = normalizeSpaces(await page.locator('#btn-b').textContent());
    expect(btnBText).toContain(normalizedTarget);
    await page.locator('#btn-b').click();
  }
}

test.describe('Shadow Access - Browser End-to-End Suite', () => {
  test('logged-in player flow: wrong answer knowledge box, retry, correct answer, and PostgreSQL state restore after F5 reload', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    const username = `e2e_anna_${Date.now()}`;
    await page.goto('/');

    await expect(page.locator('#login-modal')).toBeVisible();
    await page.locator('#login-name').fill(username);
    await page.locator('#login-start').click();

    await expect(page.locator('#login-modal')).toBeHidden();
    await expect(page.locator('#user-info')).toHaveText(username);

    // Wybór ścieżki non-IT i wejście do Poziomu 01
    await page.locator('[data-action="choose-track"][data-track="nonIT"]').click();
    await expect(page.locator('#screen-modules')).toBeVisible();
    await page.locator('#module-list .module-choice-active').click();
    await expect(page.locator('#screen-scenario')).toBeVisible();
    await expect(page.locator('#question-counter')).toHaveText('Pytanie 1 / 5');

    // Błędna odpowiedź -> ekran naruszenia i pigułka wiedzy o Tailgatingu
    await clickMatchingDecisionOption(page, 'Wpuść osobę bez karty');
    await expect(page.locator('#screen-bad')).toBeVisible();
    await expect(page.locator('#bad-header')).toContainText('NARUSZENIE BEZPIECZEŃSTWA');
    await expect(page.locator('#knowledge-title')).toContainText('TAILGATING');

    // Powrót do pytania i poprawna odpowiedź -> +10 pkt
    await page.locator('[data-action="retry"]').click();
    await expect(page.locator('#screen-scenario')).toBeVisible();
    await clickMatchingDecisionOption(page, 'Odmów i poproś o kartę');

    await expect(page.locator('#screen-good')).toBeVisible();
    await expect(page.locator('#score-value')).toHaveText('10 / 260');
    await page.locator('#good-next-button').click();
    await expect(page.locator('#question-counter')).toHaveText('Pytanie 2 / 5');

    // Odświeżenie strony (F5) -> postęp i wynik odtwarzają się z bazy PostgreSQL
    await page.reload();
    await expect(page.locator('#login-modal')).toBeHidden();
    await expect(page.locator('#user-info')).toHaveText(username);
    await expect(page.locator('#score-value')).toHaveText('10 / 260');
    await expect(page.locator('#screen-scenario')).toBeVisible();
    await expect(page.locator('#question-counter')).toHaveText('Pytanie 2 / 5');
    expect(pageErrors).toEqual([]);
  });

  test('completes full 4-level non-IT track (including multi-step cases), verifies trophy analytics, and restarts track', async ({ page }) => {
    const { NON_IT_LEVELS } = await import('../../frontend/js/data/levels-nonit.js');
    const username = `e2e_full_${Date.now()}`;

    await page.goto('/');
    await page.locator('#login-name').fill(username);
    await page.locator('#login-start').click();
    await page.locator('[data-action="choose-track"][data-track="nonIT"]').click();
    await page.locator('#module-list .module-choice-active').click();

    // Celowo popełnij 1 błąd w całej ścieżce na samym początku (25/26 trafień za 1. razem = 96%)
    const firstQ = NON_IT_LEVELS[0].questions[0];
    const firstWrongText = firstQ.correctBtn === 'A' ? firstQ.btnB : firstQ.btnA;
    await clickMatchingDecisionOption(page, firstWrongText);
    await expect(page.locator('#screen-bad')).toBeVisible();
    await page.locator('[data-action="retry"]').click();

    for (let lIdx = 0; lIdx < NON_IT_LEVELS.length; lIdx++) {
      const level = NON_IT_LEVELS[lIdx];
      for (let qIdx = 0; qIdx < level.questions.length; qIdx++) {
        const question = level.questions[qIdx];
        const isLastQuestion = qIdx === level.questions.length - 1;

        if (question.steps) {
          for (let sIdx = 0; sIdx < question.steps.length; sIdx++) {
            const step = question.steps[sIdx];
            const rightText = step.correctBtn === 'A' ? step.btnA : step.btnB;
            await clickMatchingDecisionOption(page, rightText);
            await expect(page.locator('#screen-good')).toBeVisible();
            await page.locator('#good-next-button').click();
          }
          // Po ostatnim kroku widoczne jest PODSUMOWANIE SPRAWY
          await expect(page.locator('#multi-step-summary-section')).toBeVisible();
          await page.locator('[data-action="continue-case"]').click();
        } else {
          const rightText = question.correctBtn === 'A' ? question.btnA : question.btnB;
          await clickMatchingDecisionOption(page, rightText);
          await expect(page.locator('#screen-good')).toBeVisible();
          if (!isLastQuestion) {
            await page.locator('#good-next-button').click();
          }
        }
      }

      // Koniec poziomu
      await expect(page.locator('#good-final-section')).toBeVisible();
      if (lIdx < NON_IT_LEVELS.length - 1) {
        await page.locator('#btn-next-level').click();
      } else {
        await page.locator('#btn-game-complete').click();
      }
    }

    // Ekran końcowy z trofeum i analityką z PostgreSQL
    await expect(page.locator('#screen-complete')).toBeVisible();
    await expect(page.locator('#complete-stat-score')).toHaveText('260 / 260 pkt');
    await expect(page.locator('#complete-stat-accuracy')).toHaveText('25 / 26 (96%)');
    await expect(page.locator('#complete-stat-mistakes')).toHaveText('1');
    await expect(page.locator('#complete-title')).toHaveText('STRAŻNIK INFRASTRUKTURY!');

    // Powtórzenie ścieżki od nowa zeruje wynik i otwiera wybór etapów
    await page.locator('#screen-complete [data-action="restart-track"]').click();
    await expect(page.locator('#screen-modules')).toBeVisible();
    await expect(page.locator('#score-value')).toHaveText('0 / 260');
  });

  test('blocked Phaser CDN & guest mode: activates CSS dungeon fallback without console errors and persists guest progress in localStorage', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    // Symulacja blokady zewnętrznego CDN Phasera (np. odizolowana sieć firmowa)
    await page.route('**/*phaser*', route => route.abort());

    await page.goto('/');
    await expect(page.locator('#phaser-bg')).toHaveClass(/bg-fallback/);
    await expect(page.locator('#phaser-bg .bg-fallback-fill')).toBeAttached();

    // Gra jako Gość na ścieżce IT
    await page.locator('#login-guest').click();
    await expect(page.locator('#login-modal')).toBeHidden();
    await expect(page.locator('#user-info')).toHaveText('Gość');

    await page.locator('[data-action="choose-track"][data-track="it"]').click();
    await page.locator('#module-list .module-choice-active').click();
    await expect(page.locator('#question-counter')).toContainText('Sprawa 1 / 3 · Krok 1 / 3');

    await clickMatchingDecisionOption(
      page,
      'Ustalasz właściciela systemu i weryfikujesz cel oraz zakres dostępu'
    );
    await expect(page.locator('#score-value')).toHaveText('10 / 270');

    // Po odświeżeniu strony sesja gościa i wynik wczytują się z localStorage
    await page.reload();
    await expect(page.locator('#login-modal')).toBeHidden();
    await expect(page.locator('#score-value')).toHaveText('10 / 270');
    expect(pageErrors).toEqual([]);
  });

  test('renders HTML/script characters in player nickname safely as plain text (XSS protection)', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    const xssNick = '<img src=x onerror=window.__xss=1>';
    await page.goto('/');
    await page.locator('#login-name').fill(xssNick);
    await page.locator('#login-start').click();

    await expect(page.locator('#user-info')).toHaveText(xssNick);
    expect(await page.locator('#user-info img').count()).toBe(0);
    const xssTriggered = await page.evaluate(() => Boolean(window.__xss));
    expect(xssTriggered).toBe(false);

    // Zmiana rozmiaru okna nie powoduje wyjątków w warstwie tła
    await page.setViewportSize({ width: 900, height: 550 });
    expect(pageErrors).toEqual([]);
  });
});
