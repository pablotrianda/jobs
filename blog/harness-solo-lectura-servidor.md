---
title: "Le di a un agente de IA acceso a mi servidor. Solo para mirar."
description: "Cómo armé un harness de solo lectura para mantener mi servidor con un agente de IA: inventario generado, chequeo de salud y permisos que le impiden tocar nada."
date: "2026-12-08"
image: "/blog/img/harness-solo-lectura-servidor.jpg"
imageAlt: "Un ojo digital escanea un servidor con el cartel de solo lectura"
tags: "homelab, devops, ia, agentes, selfhosted"
---

Hace unos días conté [cómo está armado mi homelab](/blog/infra-home-lab). Lo que no conté es que el mapa de ese servidor vivía en mi cabeza.

Me di cuenta instalando una herramienta de prueba. Quedó publicada con un error 502 y la causa no estaba en ningún documento: el túnel le hablaba en HTTPS a un servicio que respondía en HTTP. Se encontró leyendo el log del túnel. La herramienta la saqué a los veinte minutos, pero el problema de fondo seguía ahí: para saber qué corre en mi servidor había que entrar a mirar.

Así que armé un harness. Es un repo con reglas y herramientas para que un agente de IA (en mi caso Claude Code) me ayude a mantener el servidor.

Con una condición: solo puede leer.

## Por qué solo lectura

En ese servidor corren sistemas con datos reales. Un agente que reinicia el contenedor equivocado o borra una carpeta de más me cuesta mucho más que el tiempo que me ahorra.

Leer, en cambio, es barato y es donde más tiempo se pierde: qué puerto está libre, qué ruta apunta a dónde, cuánto disco queda, qué quedó apagado.

Si una tarea necesita cambiar algo, el agente no lo hace. Me explica qué haría, con el comando exacto, y lo ejecuto yo.

## Las cuatro piezas

**1. Un archivo de reglas.** Texto plano que el agente lee al empezar: qué es el servidor, qué tiene prohibido y cómo tiene que trabajar. La regla más útil es corta: antes de responder algo sobre el servidor, regenerá el inventario. Nada de contestar de memoria.

**2. Permisos que niegan el acceso directo.** Escribir "no toques nada" en un documento no alcanza. La configuración del agente le niega `ssh`, `scp` y `rsync`. La única puerta de entrada son dos scripts.

**3. Un inventario que se genera solo.** Un script entra por SSH, ejecuta únicamente comandos de lectura y escribe el resultado en mi máquina, nunca en el servidor. Sale un Markdown con contenedores, proyectos de Compose, volúmenes, puertos, rutas del túnel y tareas programadas. Antes de guardarlo tapa tokens y claves.

**4. Un chequeo de salud.** Una línea por control y un código de salida que falla si algo está mal:

```text
OK    servicio    docker activo
OK    contenedor  app-backend (Up 2 weeks)
WARN  disco       76% usado (aviso desde 75%)
WARN  contenedor  app-vieja apagado a propósito
Resultado: sin FAIL
```

## Para qué lo uso

- **Saber qué hay sin entrar.** "¿Qué puerto libre tengo?" o "¿por dónde sale este subdominio?" se responden leyendo un archivo.
- **Preparar cambios.** Antes de publicar algo nuevo ya sé qué rutas y puertos existen. El cambio lo hago yo, con el contexto armado.
- **Ver la deriva.** El inventario está versionado en Git. Si algo cambió en el servidor, aparece en el diff.
- **Documentación que no envejece.** No se escribe a mano: se regenera.

## Lo que encontró el primer día

La primera corrida me devolvió una lista de pendientes que no tenía: el disco más lleno de lo que creía, servicios escuchando en más interfaces de las necesarias y un archivo con permisos más abiertos de lo que corresponde.

También marcó en rojo un contenedor apagado. Estaba apagado a propósito, así que lo anoté en una lista de excepciones. Un chequeo que está siempre en rojo se termina ignorando.

## Dos detalles que me llevo

**Un chequeo tiene que poder fallar.** Antes de confiar en el verde lo forcé a fallar: bajé el umbral de disco y le pasé un servidor que no existe. Si un chequeo no puede dar rojo, no está chequeando nada.

**Las guardas molestan, y está bien.** Durante la limpieza de la herramienta de prueba, una guarda frenó un `rm -rf` y hubo que borrar archivo por archivo, con rutas exactas. Molesta un minuto. Es exactamente para eso.

## Lo que todavía no hace

No cambia nada, no hace backups y no manda alertas. Lo corro a mano cuando lo necesito. Prefiero sumar permisos de a uno, cuando haya un motivo, antes que arrancar con un agente que puede todo.

¿Le darías acceso a tu servidor a un agente? ¿Con qué límites?
