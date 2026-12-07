---
title: "2026 en números: dos sistemas de salud en producción"
description: "Un consultorio de enfermería y un centro de neurología infantil empezaron a trabajar este año con software hecho a medida. Quiénes lo usan, cuánto lo usan y qué aprendí."
date: "2026-12-06"
image: "/blog/img/resumen-2026.png"
imageAlt: "Resumen 2026: 3.845 procedimientos de enfermería y 243 consultas médicas registradas en dos sistemas a medida"
tags: "resumen, salud, software a medida, go, react, postgresql"
---

Este año dos sistemas que desarrollé pasaron de ser un proyecto a ser la herramienta de trabajo diaria de gente que no es de sistemas: enfermeros, médicos y personal administrativo.

Los dos son del rubro salud. No voy a nombrar a los clientes. Sí voy a contar quiénes los usan y con qué números, porque un sistema a medida se mide por el uso que le dan y no por la cantidad de pantallas que tiene.

Una aclaración sobre los datos: las cifras de uso son una foto de mediados de mayo de 2026, el último corte que tengo procesado. Las de código cubren todo el año.

## Un consultorio de enfermería

Es un consultorio que hace inyecciones, curaciones, extracciones y otros procedimientos, con mucho movimiento de pacientes por día.

### Quiénes lo usan

Los usuarios principales son **8 enfermeros** que trabajan con una tablet, entre un paciente y el siguiente. Eso definió el diseño más que cualquier otra cosa:

- Botones grandes, pensados para el dedo y no para el mouse.
- Nada de iniciar sesión al empezar. El enfermero busca al paciente, carga el procedimiento y recién al confirmar ingresa su código personal.
- Búsqueda de pacientes por DNI o por nombre, con resultados mientras se escribe.

El otro usuario es quien administra el consultorio, que necesita saber qué se hizo, cuánto se cobró y cuánto material queda.

### Los números

El sistema empezó a usarse a fines de febrero. En los primeros dos meses y medio:

- **3.845 procedimientos** registrados: 1.374 en marzo, 1.688 en abril y 780 en la primera mitad de mayo.
- En abril eso fue un promedio de **56 procedimientos por día**.
- **4.400 pacientes** en la base, de los cuales 2.483 ya tenían al menos un procedimiento cargado.
- **48 servicios** en el catálogo y **60 descartables** con control de stock.
- **3.469 descuentos de stock** automáticos: cada jeringa o gasa usada se resta sola al registrar el procedimiento.
- El **73 %** de los procedimientos se cobró en efectivo y el **27 %** con Mercado Pago.

Ese último dato sale del propio sistema, sin que nadie tenga que armar una planilla aparte.

## Un centro de neurología infantil

Es un centro donde varios profesionales de la salud atienden a los mismos chicos. El problema acá no es el volumen, es la continuidad: que cada profesional vea la historia completa del paciente.

### Quiénes lo usan

Hay **29 usuarios activos**: 27 profesionales de la salud y 2 administradores.

Los profesionales cargan consultas, ven el historial clínico, generan recetas y se escriben entre ellos por la mensajería interna. Los administradores manejan pacientes, agenda, obras sociales y certificados de discapacidad.

### Los números

- **142 pacientes** con historia clínica digital.
- **243 consultas** registradas por 9 profesionales. El uso fue creciendo: 15 en febrero, 32 en marzo y 119 en abril.
- **12.106 turnos** en la agenda. La gran mayoría son turnos recurrentes: las terapias semanales de cada chico se cargan una vez y quedan agendadas para todo el año.
- **45 certificados de discapacidad** con seguimiento.
- **26 obras sociales** configuradas.
- **352 accesos a historias clínicas** registrados en el log de auditoría.

El log de auditoría no lo ve casi nadie, pero es de lo más importante del sistema: en datos de salud de menores hay que poder responder quién vio qué y cuándo.

## Del lado del código

Los dos sistemas comparten la misma base: backend en Go con Gin, PostgreSQL y frontend en React.

- **198 commits** en el año entre los dos proyectos: 162 en el centro de neurología y 36 en el consultorio de enfermería.
- El backend del centro de neurología se reescribió en Go.
- El sistema de enfermería pasó del primer commit a producción en menos de un mes.

La diferencia de commits no refleja la diferencia de tamaño. El de enfermería hace pocas cosas y las hace siempre igual. El de neurología tiene más módulos y más roles, y cada profesional lo usa de una manera distinta.

## Qué me llevo

**El usuario define el diseño.** Un enfermero con una tablet y un neurólogo en un escritorio necesitan cosas opuestas. Para el primero, cada toque de más es una molestia. Para el segundo, lo que importa es tener toda la información del paciente en una pantalla.

**El login puede ir al final.** En enfermería, pedir el código recién al confirmar sacó la fricción del principio sin perder el registro de quién hizo cada procedimiento.

**La adopción no es inmediata.** En el centro de neurología las consultas cargadas se multiplicaron casi por ocho entre febrero y abril. El sistema era el mismo; lo que cambió fue que más profesionales empezaron a usarlo.

**Los datos aparecen solos.** Los números de este post no salieron de un reporte armado a mano. Existen porque el trabajo diario quedó registrado.

## Lo que sigue

Para 2027 la idea es seguir con estos dos sistemas y completar el panel administrativo de enfermería: métricas, gestión de enfermeros y alertas de stock.

Si tenés un consultorio o una clínica y seguís trabajando con planillas, [escribime](mailto:pablotrianda@gmail.com).
