---
layout: default
title: Project Name
parent: Projects
nav_order: 1
nav_exclude: true
viewer3d: true
permalink: /docs/projects/project_name
---


<!--
  HOW TO USE THIS TEMPLATE
  1. Copy this file into docs/projects/ and rename it, e.g. docs/projects/name.md
  2. Replace "Project Name" in the title above.
  3. Remove "nav_exclude: true" so the page shows up in the sidebar and in the
     auto-generated list on the Projects landing page.
  4. Set nav_order to control where it appears relative to other projects. i.e. if there are 4 currently published projects, nav_order = 5
  5. Update "project_name" in the permalink.
  6. Delete this comment block and fill in the sections below.
  7. Follow the instructions below to modify the template.
  8. Fell free to add any sections you think are needed that aren't included in the template.
  9. Change file name to include .md at the end.
  10. Delete all comments once done.
-->

<!-- 
TYPICAL JEKYLL/GITHUB SYNTAX
*example*   will italisize.
**example** will bold.
- example   will make a bullet point
- []        makes a checkbox, not actually interactable
- [x]       makes a checked checkbox.
`example`   will create inline code/text, easy to copy and paste, surrounded in faint box.

```bash
code        will encapsulate everything in a code block. 
``` 

```text
paragraph        will encapsulate everything in a text block that has copy button. 
``` 

--- will make a line.
[example](url){:target="_blank"} will make a link that opens in new tab.
# makes a header, every extra # makes the header smaller
{: .no_toc } excludes the above header from table of contents
|ex1|ex2| will make 1 row of a table, copy this over multiple lines for full table.

{: .note }
Message        will make a blue note text box with the message inside.

{: .warning }
Message        will make a yellow warning text box with the message inside.

{: .important }
Message        will make a red important text box with the message inside.

<details>
  <summary>Dropdown</summary>    will create a dropdown. Summary is the text that shows when closed, Message is what's inside. Almost any HTML works in here.
  Message
</details>

<br> makes a line break/newline using HTML, make sure all adjacent lines to it are empty.

<img src="{{ '/assets/images/image.png' | relative_url }}" alt="diagram" width="400"> will place an image that is in the images folder. width can be changed to adjust size.

Good luck soldier o7
-->

# Project Name
{: .no_toc }

One or two sentence summary of the project — what it is and what rocket/launch it supports.
{: .fs-5 .fw-300 }
<!-- delete this table of contents block in the <details> capsule if not needed -->
<details markdown="block">
  <summary>Contents</summary>
  {: .text-delta }
- TOC
{:toc}
</details>

---

## Overview

High-level description: mission goals, timeline, current status (in development / flown / retired).

<!-- put link to systems engineering google spreadsheet in the parentheses below -->
See [System Requirements](put link here){:target="_blank"} for more details.

<br>

## Repository Structure

<!-- 
Block diagram or written breakdown of how the avionics stack is organized for this project.

Update the folder and path names, copy and paste or delete lines with ├── , the lines with └── should be at bottom as displayed.

Make sure descriptions after # are updated and accurate
-->


```text
Folder/
├── Subfolder/           # Subfolder description
│   ├── Sub-subfolder/         # Sub-subfolder descriptions
│   └── Sub-subfolder/         # └─>
├── Subfolder/           # Subfolder description
│   ├── Sub-subfolder/         # Sub-subfolder descriptions
│   └─── Sub-subfolder/        # └─>
└── README.md
```

<br>

## Hardware

<br>

**Board Revision:** vX.X

**Model Year:** 20xx

**Dimensions:** `0.00mm` x `0.00mm`

**Layers:** 4 (Signal/GND/PWR/Signal)

**JLC Stackup:** `xxxxxx`

**Inner/Outer Copper Weight:** 1/1oz

<br>

**Components:**

<!-- 
Paste the appropriate microcontroller line below the comment 

| MCU | [STM32H730VBT6](https://www.digikey.com/en/products/detail/stmicroelectronics/STM32H730VBT6/13171210){:target="_blank"} | UART, I2C, SPI, CAN | 100 pin, 550MHz, 128KB Flash, 6 SPI / 5 I2C / 5 UART |
| MCU | [STM32H723VGT6](https://www.digikey.com/en/products/detail/stmicroelectronics/STM32H723VGT6/13171212){:target="_blank"} | UART, I2C, SPI, CAN | 100 pin, 550MHz, 1MB Flash, 6 SPI / 5 I2C / 6 UART |
| MCU | [STM32G431KBT6](https://www.digikey.com/en/products/detail/stmicroelectronics/STM32G431KBT6/10231564){:target="_blank"} | UART, I2C, SPI, CAN | 32 pin, 170MHz, 128KB Flash, 3 SPI / 3 I2C / 3 UART |

after the microcontroller line, copy and past the table template below as many times as needed for all ICs. Don't include passives like resistors!
-->

| Part | Part no. | Bus | Notes |
|:---|:---|:---|:---|
| MCU | Part# | | REPLACE THIS LINE WITH MCU LINE ABOVE |
| Part Type | [Part#](digikey url){:target="_blank"} | busses used | relavent description/specs |

<br>

<!-- use and paste the template below, and label the connector in name, list the bus it connects to, and write down any notable info and functions of it -->
**Connections and Functions:**

| Name | Bus | Notable Info |
|:---|:---|:---|
| Pin Header | N/A | Jumper for function |

<br>

**Recommended and Maximum Ratings:**
<!-- detail the absolute maximums and recommended operational ratings for the hardware, such as min/max current draw, maximum allowable voltage, etc. -->

| Name | Min | Nominal | Max |
|:---|:---|:---|:---|
| Header | 2.5v | 3.3v | 3.6v |

<br>

**Schematic:**

<!-- Update the pdf image in the figure capsule, and add url for altium schematic. -->

<details>
  <summary>Expand schematic PDF</summary>
  <br>
  <figure>
    <img src="{{ 'assets/images/schematic.png' | relative_url }}" alt="Schematic" width="1500">
  </figure>
</details>

View on [Altium365](url here){:target="_blank"}

<br>

**Diagrams:**
<!-- add in images or mermaid diagrams of the high level architechture of the board, and optionally the power architechture. Label each in bolded headers--> 
<!-- to replace image, upload to /assets/images/ and in the img src update the file name in the path. To adjust size, change width field. -->
<img src="{{ '/assets/images/diagram.png' | relative_url }}" alt="diagram" width="400">

<br>

**Board 3D View:**

<!-- 
HOW TO SET UP 3D VIEWER
1. To export the 3D model, open the PcbDoc in Altium Designer, and click File → Export → PDF3D, change the Save As type to .obj, and use the following settings:
Every checkbox except "Selected Only", "Merge meshes", and "Exclude outside" should be unchecked. Leave everything else default and click Export.
2. Go to /assets/models and upload the .obj AND .mtl files. They should have the same name, and be named accordingly to their PCB.
3. Once uploaded, replace the file names in the code below.
4. If not using this function, set the viewer3d field at the top of this file to false.
-->

{% include step-viewer.html file="/assets/models/model.obj" extra="model.mtl" %}

<br>

<!-- to replace image, upload to /assets/images and in the img src update the file name in the path. To adjust size, change width field. -->
**Board 2D View:**
<img src="{{ '/assets/images/2d.png' | relative_url }}" alt="2D view" width="400">
<!--
To replace image, upload to /assets/images and in the img src update the file name in the path. To adjust size, change width field. 
Below is a dropdown with images for each board layer. Within each <figure> capsule is the img src you changed earlier. 
If your board has a different amount of layers than the default 4, copy or delete each <figure></figure> capsule and update the figcaption and alt parameters accordingly.
-->

<br>

<details>
  <summary><b>Click to view layers</b></summary>
  <br>
  <figure>
    <figcaption style="margin-bottom: 6px;">Layer 1 (Signal)</figcaption>
    <img src="{{ '/assets/images/photo1.png' | relative_url }}" alt="Layer 1" width="400">
  </figure>
  <br>
  <figure>
    <figcaption style="margin-bottom: 6px;">Layer 2 (GND)</figcaption>
    <img src="{{ '/assets/images/photo2.png' | relative_url }}" alt="Layer 2" width="400">
  </figure>
  <br>
  <figure>
    <figcaption style="margin-bottom: 6px;">Layer 3 (PWR)</figcaption>
    <img src="{{ '/assets/images/photo3.png' | relative_url }}" alt="Layer 3" width="400">
  </figure>
  <br>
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

<!-- To check status of webpage update, click Actions at top of Github. If there is yellow dots, it is queued, if all green, page is updated. -->
