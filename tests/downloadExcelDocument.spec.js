// @ts-check
import { test, expect } from '@playwright/test';

test('descarga excel exitosamente', async ({ page }) => {
  await page.goto('https://dev2.psicoalianza.com/login');


  await page.goto('https://dev2.psicoalianza.com/login');
  await page.fill('#email', 'qa.candidato1@psicoalianza.test');
  await page.fill('#password', 'QaChallenge2026!');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/vacantes/);


  await page.goto('https://dev2.psicoalianza.com/procesos');
  await page.waitForSelector('#boton-descargar-tabla-consumos-unidades-pruebas');
  const [ download ] = await Promise.all([
    page.waitForEvent('download'),
    page.click('button[id="boton-descargar-tabla-consumos-unidades-pruebas"]')
  ]);
  const fileName = download.suggestedFilename();
  console.log(fileName);
  expect(fileName).toContain('.xlsx');
  await download.saveAs(`./downloads/${fileName}`);
  const path = await download.path();
  const fs = require('fs');
  const size = fs.statSync(path).size;
  expect(size).toBeGreaterThanOrEqual(3);

});