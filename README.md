# PRUEBA TÉCNICA QA - AUTOMATIZACIÓN CON PLAYWRIGHT 
![PLAYWIRGHT](https://repository-images.githubusercontent.com/403222057/5927bf3d-8b0d-46d8-9777-bc9c23531fd6)
## DESCRIPCIÓN

A continuación, encontrará los entregables solicitados en la prueba técnica, para evaluar si cumplo con las competencias técnicas requeridas para el cargo al que me estoy postulando. 

## 1. REPORTE DE HALLAZGOS
Para poder acceder al reporte, por favor ingrese a la siguiente URL: 
[Reporte de Hallazgos](https://www.notion.so/34b50251227a80b0ade5d2a6579e94ba?v=34b50251227a803782c9000c43a9ac76)

## 2. ESTRATEGIA DE PRUEBA 
Se prioriza la validación del flujo de autenticación, debido a que este es el punto de entrada al sistema y, en caso de ocurrirse cualquier limitación funcional o falla, impide el acceso al resto de los módulos.

Como segundo nivel de prioridad se válida el módulo de procesos, enfocándose en funcionalidades críticas como el listado de procesos, aplicación de filtros, apertura de detalles de los procesos, apertura de detalles de los participantes y consistencia en el estado visible del flujo de pruebas.

Finalmente, se deja como menor prioridad, pero no menos importante, la validación de aspectos visuales o de interfaz que no afectan la funcionalidad del sistema, de los que se alcanzaron a evaluar.

## 3. MUESTRA DE AUTOMATIZACIÓN EJECUTABLE 

Para este punto, se implementa la herramienta de automatización de pruebas sugerida en la prueba técnica "PlayWright".

## Tecnologías Utilizadas
- Node.js
- PlayWright
- Javascript

#### NOTA:
Se adiciona la prueba de descarga de Excel relacionada con el botón de "Exportar Todo", en la sección de procesos, entendiendo que no está como requisito hacerla, pero se realiza para interactuar y conocer más sobre esta herramienta. 

## Instalación y ejecución.
Seguir los pasos descritos para poder ejecutar las pruebas automatizadas realizadas:
3.1. abra la consola de comandos desde el menú de windows escribiendo cmd.
<img width="1053" height="847" alt="image" src="https://github.com/user-attachments/assets/f44e4513-43ce-4a69-9557-06f6789e31d0" />
<img width="1133" height="647" alt="image" src="https://github.com/user-attachments/assets/e04d9987-cd88-4855-b788-62456cb64d20" />

 3.2. Dirigirse a la ruta de la carpeta donde va a guardar el repositorio.
 <img width="1162" height="691" alt="image" src="https://github.com/user-attachments/assets/4b673244-9020-460f-b807-bfdc34106aff" />

 3.3. Clonar el repositorio
    git clone https://github.com/kimberlySoler24/qa-prueba-tecnica.git
   <img width="798" height="325" alt="image" src="https://github.com/user-attachments/assets/bc76f800-1c71-4900-bc1e-76d749240f1d" />

#### NOTA:
En caso de presentar error durante el proceso de clonación del repo, ingrese al siguiente link: [https://github.com/kimberlySoler24/qa-prueba-tecnica#](https://github.com/kimberlySoler24/qa-prueba-tecnica#) y descargue el proyecto como Zip.

 3.4. Instalar Dependencias de node
`npm install`
<img width="765" height="472" alt="image" src="https://github.com/user-attachments/assets/b25e027e-5fbd-4d7e-8bab-6638b25cb1b9" />

#### - NOTA:
Para la instalación de las dependencias, es importante recordar que se debe tener instalado Node js.), remitirse a la siguiente URL para realizar la instalación: [https://nodejs.org/es/download](https://nodejs.org/es/download)
 3.5. Instalar playwright
`npx playwright install`
<img width="791" height="202" alt="image" src="https://github.com/user-attachments/assets/817a0d26-9a73-4209-8158-346b13db6cfd" />
 3.6. Ejecución de pruebas
 3.6.1. Abrir folder donde se guardó el repositorio clonado en visual Studio Code, para poder visualizar el código.
 <img width="951" height="601" alt="image" src="https://github.com/user-attachments/assets/855d6d1b-5529-445e-a84c-337382552384" />
<img width="1762" height="813" alt="image" src="https://github.com/user-attachments/assets/adff7abf-7e11-415c-97aa-25f399cbfae6" />

 #### OPCIÓN 1: PRUEBA CON COMANDOS
 3.6.1. Escriba el siguiente comando para ejecutar prueba smoke de login exitoso.
 
    npx playwright test tests/loginCorrectCredentials.spec.js --headed
<img width="1087" height="635" alt="image" src="https://github.com/user-attachments/assets/13700892-5cf6-4725-ad80-30f0c8881da6" />

3.6.2. Escriba el siguiente comando para ejecutar prueba funcional de procesos.

    npx playwright test tests/FlowProcess.spec.js --headed
<img width="1138" height="666" alt="image" src="https://github.com/user-attachments/assets/43298bf1-793f-47bd-8d3e-562804ab475e" />

3.6.3. **OPCIONAL:** Escriba el siguiente comando para ejecutar prueba de exportación de excel.

    npx playwright test tests/downloadExcelDocument.spec.js --headed 
<img width="1157" height="212" alt="image" src="https://github.com/user-attachments/assets/4983f915-fd17-48ee-8e00-25c5e0a0d7e9" />


#### NOTA: 
 con "--headed", puede visualizar como se ejecuta el proceso de prueba automatizada en el navegador.

#### OPCIÓN 2: PRUEBA CON EXTENSIÓN VS CODE
 3.6.4. Se recomienda seguir los pasos definidos en la página oficial de Playwright Test for VSCode, para poder instalar y usar extensión en visual studio code. Visite el siguiente link [Playwright Test for VSCode](https://playwright.dev/docs/getting-started-vscode).
 
