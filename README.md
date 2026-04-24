# PRUEBA TÉCNICA QA - AUTOMATIZACIÓN CON PLAYWRIGHT 
![enter image description here](https://repository-images.githubusercontent.com/403222057/5927bf3d-8b0d-46d8-9777-bc9c23531fd6)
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

### 3.1. Clonar el repositorio
    git clone https://github.com/kimberlySoler24/qa-prueba-tecnica.git

#### NOTA:
En caso de presentar error durante el proceso de clonación del repo, ingrese al siguiente link: [https://github.com/kimberlySoler24/qa-prueba-tecnica#](https://github.com/kimberlySoler24/qa-prueba-tecnica#) y descargue el proyecto como un Zip.

### 3.2. Instalar Dependencias de node
`npm install`
#### - NOTA:
Para la instalación de las dependencias, es importante recordar que se debe tener instalado Node js.), remitirse a la siguiente URL para realizar la instalación: [https://nodejs.org/es/download](https://nodejs.org/es/download)
### 3.3. Instalar playwright
`npx playwright install`
### 3.4. Ejecución de pruebas

 3.4.1 Abrir visual Studio code.
 3.4.2. Abrir folder donde se guardó el repositorio clonado.
 #### OPCIÓN 1: PRUEBA CON COMANDOS
3.4.3. abra la consola de comandos desde el menú de windows escribiendo cmd.
 3.4.4. Dirigirse a la ruta de la carpeta donde guardó el repositorio.
 3.4.5. Escriba el siguiente comando para ejecutar prueba smoke de login exitoso.
 
    npx playwright test tests/loginCorrectCredentials.spec.js --headed

3.4.6. Escriba el siguiente comando para ejecutar prueba funcional de procesos.

    npx playwright test tests/FlowProcess.spec.js --headed

3.4.7. **OPCIONAL:** Escriba el siguiente comando para ejecutar prueba de exportación de excel.

    npx playwright test tests/downloadExcelDocument.spec.js --project=chromium  --headed 


#### NOTA: 
 con "--headed", puede visualizar como se ejecuta el proceso de prueba automatizada en el navegador.  En caso de tener configurados varios navegadores para poder visualizar la prueba, puede adicionar "--project" para definir un navegador específico en caso de que lo requiera. guiarse con punto 3.4.7.

#### OPCIÓN 2: PRUEBA CON EXTENSIÓN VS CODE
 3.4.8. Instale la extensión "Playwright Test for VSCode".
 3.4.9. Si es la primera vez que implementa playwright realice los pasos descritos en el siguiente link 