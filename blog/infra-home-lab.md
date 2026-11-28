---
title: "Tres servidores, un mini PC y cero puertos abiertos: así armé mi homelab"
description: "Cómo armé mi homelab sobre Proxmox con AdGuard, Vaultwarden, Uptime Kuma, n8n y Frigate, y cómo accedo desde afuera con Cloudflare Tunnel y Tailscale sin abrir puertos en el router."
date: "2026-11-28"
image: "/blog/img/infra-home-lab.jpg"
imageAlt: "Mini PC con servidores seguros"
tags: "homelab, selfhosted, proxmox, devops, cloudflare"
---

Tres servidores en producción. Un mini PC. Cero puertos abiertos en el router.

Así está armado mi homelab 👇

Todo corre sobre un Ryzen 5 3400G con 16 GB de RAM, utilizando Proxmox como hypervisor.

Sobre ese único equipo tengo tres máquinas virtuales, cada una con una responsabilidad bien definida:

## Infraestructura

- **AdGuard Home**: DNS con filtrado para toda la red.
- **Vaultwarden**: gestor de contraseñas.
- **Uptime Kuma**: monitoreo de servicios.
- **n8n**: automatizaciones.

## Aplicaciones

- Backends y frontends de mis proyectos.
- Bases de datos.
- Docker + Compose.
- Todo versionado en Git usando Forgejo.

## Video / NVR

- **Frigate** para videovigilancia.
- Detección de objetos.
- Grabación 24/7.

## ¿Cómo accedo desde afuera sin abrir puertos?

La arquitectura tiene dos vías de acceso:

- **Cloudflare Tunnel**: para publicar aplicaciones. El servidor establece una conexión saliente y el tráfico llega a través del túnel. Sin port forwarding ni servicios escuchando directamente desde Internet.
- **Tailscale**: para administración. Una red privada entre mis dispositivos, incluyendo acceso SSH, sin exponer servicios de administración públicamente.

Además, algunos servicios críticos permanecen restringidos a la red local.

Y por delante de todo, el WAF de Cloudflare protegiendo los servicios productivos: reglas de firewall, rate limiting y bloqueo de bots, gestionadas desde el dashboard.

## Lo que aprendés operándolo

Pero lo más interesante no es el hardware ni el ahorro. Es lo que aprendés operándolo:

- **Operación real**: actualizaciones, monitoreo, backups e incidentes a las 2 AM.
- Entender la infraestructura desde adentro, sin depender de una consola cloud que abstrae todo.
- **Seguridad por diseño**: reducir la superficie de exposición y mantener el control de dónde se almacenan los datos.
- **Optimización de costos**: servicios que, en alternativas SaaS equivalentes, representarían aproximadamente USD 60/mes.

Y hay algo que para mí vale más que todo lo anterior: cuando algo se rompe, no abro un ticket. Lo diagnostico y lo arreglo. Ese es uno de los mayores aprendizajes de tener un homelab.

¿Tenés homelab? ¿Qué servicio no podrías dejar de correr?

#homelab #selfhosted #proxmox #devops #cloudflare
