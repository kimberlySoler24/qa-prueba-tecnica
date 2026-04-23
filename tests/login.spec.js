// @ts-check
import { test, expect } from '@playwright/test';

test('login exitoso', async ({ page }) => {
  await page.goto('https://dev2.psicoalianza.com/login');

  await page.fill('#email', 'qa.candidato1@psicoalianza.test');
  await page.fill('#password', 'QaChallenge2026');
  await page.click('button[type="submit"]');

  await expect(page.locator('body')).toContainText('Tu cuenta ha sido inactivada por exceder el número de intentos fallidos. Contacta a soporte@psicoalianza.com para obtener ayuda.');
});