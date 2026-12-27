---
layout: default
title: Project Name
parent: Projects
nav_order: 1
nav_exclude: false
permalink: /docs/projects/project_name
---

<!--
  HOW TO USE THIS TEMPLATE
  1. Copy this file into docs/projects/ and rename it, e.g. docs/projects/name.md
  2. Replace "Project Name" in the title above.
  3. Remove `nav_exclude: true` so the page shows up in the sidebar and in the
     auto-generated list on the Projects landing page.
  4. Set nav_order to control where it appears relative to other projects. i.e. if there are 4 currently published projects, nav_order = 5
  5. Update "project_name" in the permalink.
  6. Delete this comment block and fill in the sections below.
  7. Follow the instructions below to modify the template.
  8. Fell free to add any sections you think are needed that aren't included in the template.
  9. Delete all comments once done.
-->

# "Project Name"
{: .no_toc }

_One or two sentence summary of the project — what it is and what rocket/launch it supports._
{: .fs-5 .fw-300 }

## Overview

High-level description: mission goals, timeline, current status (in development / flown / retired).

<!-- put link to systems engineering google spreadsheet in the parentheses below -->
See [System Requirements](put link here){:target="_blank"} for more details.

## Architecture

Block diagram or written breakdown of how the avionics stack is organized for this project.

## Hardware

**Board Revision:** vX.X

**Layers:** 4 (Signal/GND/PWR/Signal)

**Components:**
<!-- 
Paste the appropriate microcontroller line below the comment 

| MCU | [STM32H730VBT6](https://www.digikey.com/en/products/detail/stmicroelectronics/STM32H730VBT6/13171210){:target="_blank"} | UART, I2C, SPI, CAN | 100 pin, 550MHz, 128KB Flash, 6 SPI / 5 I2C / 5 UART |
| MCU | [STM32H723VGT6](https://www.digikey.com/en/products/detail/stmicroelectronics/STM32H723VGT6/13171212){:target="_blank"} | UART, I2C, SPI, CAN | 100 pin, 550MHz, 1MB Flash, 6 SPI / 5 I2C / 6 UART |
| MCU | [STM32G431KBT6](https://www.digikey.com/en/products/detail/stmicroelectronics/STM32G431KBT6/10231564){:target="_blank"} | UART, I2C, SPI, CAN | 32 pin, 170MHz, 128KB Flash, 3 SPI / 3 I2C / 3 UART |

after the microcontroller line, copy and past the table template below as many times as needed for all ICs. Don't include passives like resistors!
-->
| Part | Part no. | Bus | Notes |
|:--|:--|:--|:--|
_replace this line with MCU line_
| Part Type | [Part#](digikey url){:target="_blank"} | busses used | relavent description/specs |


**Connections and Functions**
| Name | Bus | Notable Info |
|:--|:--|:--|
| Pin Header | N/A | Jumper for function |
<!-- use and paste the template below, and label the connector in name, list the bus it connects to, and write down any notable info and functions of it -->


**Recommended and Maximum Ratings:**
<!-- detail the absolute maximums and recommended operational ratings for the hardware, such as min/max current draw, maximum allowable voltage, etc. -->


**Diagrams:**
<!-- add in images or mermaid diagrams of the high level architechture of the board, and optionally the power architechture. Label each in bolded headers--> 
<img src="{{ '/assets/images/diagram.png' | relative_url }}" alt="diagram" width="400">

**Board 3D View**
<script type="text/javascript" src="https://jsdelivr.net"></script>

<div class="online_3d_viewer"
     style="width: 100%; height: 450px;"
     model="{{ '/assets/models/GYROv1.step' | relative_url }}">
</div>

<script>
  window.addEventListener('load', () => {
    OV.Init3DViewerElements();
  });
</script>


**Board 2D Layer**
<img src="{{ '/assets/images/2d.png' | relative_url }}" alt="2D view" width="400">

<details>
  <summary><b>Click to view layers</b></summary>
  <br>
  <figure>
    <figcaption style="margin-bottom: 6px;">Layer 1 (Signal)</figcaption>
    <img src="{{ '/assets/images/logo.png' | relative_url }}" alt="Layer 1" width="400">
  </figure>

  <figure>
    <figcaption style="margin-bottom: 6px;">Layer 2 (GND)</figcaption>
    <img src="{{ '/assets/images/logo.png' | relative_url }}" alt="Layer 2" width="400">
  </figure>

  <figure>
    <figcaption style="margin-bottom: 6px;">Layer 3 (PWR)</figcaption>
    <img src="{{ '/assets/images/photo3.png' | relative_url }}" alt="Layer 3" width="400">
  </figure>

  <figure>
    <figcaption style="margin-bottom: 6px;">Layer 4 (Signal)</figcaption>
    <img src="{{ '/assets/images/photo4.png' | relative_url }}" alt="Layer 4" width="400">
  </figure>
</details>


## Firmware

- RTOS / bare-metal
- Key modules and drivers
- Data logging approach

## GNC

- Algorithms used (e.g. Kalman filtering, apogee prediction)
- Key assumptions and constraints

## Testing & Results

Ground testing, static fires, flight data, lessons learned, documented issues.

## Resources

- [ ] Link to schematics / PCB files
- [ ] Link to firmware repo
- [ ] Link to flight data / post-flight report
