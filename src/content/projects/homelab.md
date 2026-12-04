---
title: "Personal Homelab Infrastructure"
description: "The Proxmox setup I use to run this site and other services, with a separate reverse proxy, Docker host, and mirrored storage."
category: "Infrastructure"
status: "Selected"
context: "Self-hosted infrastructure"
date: "2026"
diagram: "homelab"
tags: ["Proxmox", "Debian", "Caddy", "Docker", "ZFS", "Firewalls"]
order: 7
---

I use this homelab to self-host projects, store data and documentation, and try out infrastructure changes. It runs on Proxmox with four dedicated containers and a virtual machine for Docker workloads. I keep public routing separate from the application host so I can work on each independently.

## How a request reaches an application

1. A visitor sends an HTTPS request to a configured public domain.
2. Caddy receives it in a dedicated reverse-proxy container and forwards it to the relevant service.
3. For containerized applications such as this portfolio, the request reaches the Docker VM.

All systems use the Proxmox firewall. I allow only the connections services need. The reverse proxy handles public access, while internal services are reachable only where firewall rules explicitly allow it.

## Storage

I use two SSDs for the main system, applications, and data that needs fast access. Two larger HDDs form a ZFS mirror for persistent data. Keeping these workloads on separate storage lets me reserve SSD space for the services that benefit from it.
