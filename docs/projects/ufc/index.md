---
layout: default
title: Universal Flight Computer
parent: Projects
nav_order: 3
permalink: /docs/projects/ufc
---

# Universal Flight Computer
{: .no_toc }

A modular flight computer stack for the aquisition and processing of data, radio telemetry to and from the ground station, and flexible support for future projects maintainted through individual PCB cards that serve specific funcitons.
{: .fs-5 .fw-300 }

---

<br>

**History of the project:**

{% include timeline.html project="ufc" per_page=4 %}

<br>

---

## Purpose

The Universal Flight Computer, or UFC, is an electronic system designed to acquire, process, and communicate data during rocket flights to our ground station, Wings. The UFC is an SRAD (student researched and developed) project, entirely custom-designed and built by our team, and its purpose is to use the acquired data to aid in recovery of our rockets, to quantitatively analyze the flight performance of our launches, to support future simulations, and to use in experimental projects, such as active controls and air-brakes.

The UFC is usually positioned in the nose cone of the rocket, right below the Pitot Tube System. Under this configuration, we can use external cables to receive, store, process, and transmit the data collected in the Pitot Cards to other destinations, such as air-break modules and the Wings ground station.

The UFC was designed to be universal, both structurally and electronically. Structurally, it may fit into 4-inch body-tubes or larger, which allows us to use it in test rockets, IREC rockets, High-Altitude rockets, etc. Electronically, the UFC is a modular system, where all cards are interconnected through a Backplane. Depending on the particular conditions of each flight, we may easily swap the cards we fly, such that their functionalities accommodate the data we would like to collect for that particular flight.

<br>

## Design Philosophy:

The core priorities of the UFC are to make it versatile and user-focused. The versatility mainly applies to the hardware and structure configuration, we want to be able to put the UFC in multiple configurations to best suit the needs of the team's design of other systems. In terms of firmware, versatility means that any configuration of UFC cards, as well as placement inside the rocket, should be possible. No card requires any other card to properly function, but cards can still interact with each other to enhance their functionality. The second priority is to make the UFC user-focused. It should not require developers to properly integrate the UFC for flight. It should be as easy as possible to setup, fly, and extract the data from the UFC to enable it to be flown as often as possible and in unideal conditions.
