// @ts-check
import { test, expect } from '@playwright/test';

test('Escenario Funcional sobre procesos', async ({ page }) => {
  await page.goto('https://dev2.psicoalianza.com/login');


  await page.goto('https://dev2.psicoalianza.com/login');
  await page.fill('#email', 'qa.candidato1@psicoalianza.test');
  await page.fill('#password', 'QaChallenge2026!');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/vacantes/);


  await page.goto('https://dev2.psicoalianza.com/procesos');
  await expect(page.locator('text=Pruebas psicométricas')).toBeVisible();

  await page.fill('input[type="search"]', '1318');
  await page.keyboard.press('Enter');

  await page.goto('https://dev2.psicoalianza.com/procesos/1318');
  await expect(page.locator('text=ID 5673 - Agenda Futura')).toBeVisible();

});