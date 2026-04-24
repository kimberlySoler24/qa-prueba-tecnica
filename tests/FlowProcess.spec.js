// @ts-check
import { test, expect } from '@playwright/test';

test('Escenario Funcional sobre procesos', async ({ page }) => {
  await page.goto('https://dev2.psicoalianza.com/login');


  await page.fill('#email', 'qa.candidato1@psicoalianza.test');
  await page.fill('#password', 'QaChallenge2026!');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/vacantes/, {timeout: 10000});


  await page.click('a[href="https://dev2.psicoalianza.com/procesos"]');
  await expect(page.locator('text=Pruebas psicométricas')).toBeVisible();

  await page.fill('input[type="search"]', 'Agendamiento principal');
  await page.keyboard.press('Enter');

  await page.click('a[href="/procesos/1318"]');
  await expect(page.locator('text=ID 5673 - Agenda Futura')).toBeVisible();

});