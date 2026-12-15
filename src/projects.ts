export type Figure = [string, string]
export type Story = [string, string, Figure[]?]
export type Project = {
  slug: string
  title: string
  client: 'Toyota' | 'Cargill' | 'Guelph'
  discipline: string
  cover: Figure
  kind?:
    | 'Concept'
    | 'Reconstruction'
    | 'Product reference'
    | 'Material reference'
    | 'Drawing'
  summary: string
  role: string
  tools: string[]
  stat: [string, string]
  sections: Story[]
  report?: string
  video?: Figure[]
}
export const org = {
  Toyota: 'Toyota Motor Manufacturing Canada',
  Cargill: 'Cargill',
  Guelph: 'University of Guelph',
}
export const projects: Project[] = [
  {
    slug: 'split-detection-camera',
    title: 'In-press split detection',
    client: 'Toyota',
    discipline: 'Machine vision',
    cover: [
      'panel',
      'The formed panel with two areas of damage circled. The detail views enlarge the same photograph.',
    ],
    summary:
      'Two sheet-metal tear-offs cost 35+ hours of die repair and three missed production runs. I designed a vision system to detect splits in stamped panels before the next press stroke.',
    role: 'I designed the system and planned the installation. I also trained the vision model and validated it on 30 test panels. Toyota’s maintenance team integrated the system with the press.',
    tools: ['Cognex IS8912', 'Edge Learning', 'TOYOPUC PLC', 'HMI'],
    stat: ['30/30', 'test panels classified correctly'],
    sections: [
      [
        'A narrow window for inspection',
        'A torn piece of sheet metal can stay in the die. On the next stroke, the press can force a second sheet onto it. We needed a clear view of the formed panel after the die opened and before the next stroke.',
        [
          [
            'insight',
            'I used the IS8912 from the Cognex In-Sight 8900 series shown here. The homepage shows a Moritex SR lens and BKT-IS8K-01 mounting plate as examples of compatible accessories.',
          ],
        ],
      ],
      [
        'Keeping the view consistent',
        'I chose a ram-mounted Cognex IS8912 and timed image capture to robot cup alignment, when the open die gives the camera a clear view of the panel. Early trials missed splits under ambient light, so I specified two dedicated LEDs for consistent illumination.',
        [
          [
            'press',
            'Reconstructed mounting layout showing the camera, lights and sight line into the die.',
          ],
        ],
      ],
      [
        'A separate test set',
        'I trained the model on 20 good and 20 defective images. On a separate set of 15 good and 15 defective panels it identified every tested split, with no false positives.',
      ],
      [
        'Installation on the press',
        'I designed the inspection sequence and planned the hardware layout. Toyota’s maintenance team installed the camera and lights and integrated the system with the press controls. The TOYOPUC PLC triggers image capture. Operators can adjust the lighting from the HMI, and the camera is accessible remotely.',
      ],
    ],
  },
  {
    slug: 'product-transfer-conveyor',
    title: 'Product transfer conveyor',
    client: 'Cargill',
    discipline: 'Mechanical design',
    cover: [
      'conveyor',
      'An inclined belt with retaining flaps and a gravity chute.',
    ],
    kind: 'Concept',
    summary:
      'Line 3 kept backing up while Line 4 had spare packaging capacity. I designed a transfer that could move 500+ pieces per hour over the equipment between them.',
    role: 'I created the AutoCAD layout, reviewed it with operators and contractors, compared proposals and coordinated fabrication and installation with my supervisor.',
    tools: [
      'AutoCAD',
      'Material handling',
      'Design reviews',
      'Contractor coordination',
    ],
    stat: ['~95%', 'less daily backup time during installation week'],
    sections: [
      [
        'Two lines at the same height',
        'The straight path to Line 4 was already occupied. Raising the transfer over that equipment preserved the original production route. A gravity chute brought product back down to the receiving line.',
      ],
      [
        'Keeping product on the belt',
        'On the incline, I compared the downhill load, mg sin θ, with the friction available from the belt, μmg cos θ. At a steady speed, the product can slip if tan θ exceeds μ. The UHMW belt uses retaining flaps to support product when friction alone is insufficient. A plant-standard drive made the new section easier for maintenance to support.',
      ],
      [
        'From drawing to the floor',
        'Reviews with maintenance and line supervisors changed the frame layout to preserve access and make cleaning and service easier. I worked through quotes, the bid review and installation coordination, then presented the project to Cargill Protein North America leadership in Wichita.',
        [
          [
            'wichita',
            'Presenting the transfer project in Wichita. Plant details are redacted.',
          ],
          ['poster', 'The project station at Cargill headquarters.'],
        ],
      ],
      [
        'What changed after installation',
        'I compared backup time during the installation week with an eight-hour daily baseline. The estimated 95% reduction is equivalent to about 24 minutes per day. This was an early operating comparison, with longer-term performance still to be established.',
      ],
    ],
  },
  {
    slug: 'robot-teaching-fixture',
    title: 'Offline robot teaching fixture',
    client: 'Toyota',
    discipline: 'Tooling & prototyping',
    cover: [
      'render-fixture',
      'Red and green PLA holders reconstructed from prototype photos. Dimensions are approximate.',
    ],
    kind: 'Reconstruction',
    summary:
      'Two plants needed different robot teaching setups. I designed a single fixture with interchangeable guides so new parts could be taught off the production line.',
    role: 'I laid out the table in SolidWorks, designed the guide holders and mounts, reviewed changes with maintenance and tested three printed revisions.',
    tools: ['SolidWorks', 'PLA printing', 'Fit testing', 'Fixture design'],
    stat: ['32', 'holders across two plant configurations'],
    sections: [
      [
        'What had to stay fixed',
        'Cambridge needed references for conveyor fronts, sides and guides. Woodstock needed both sides of its part table. I kept the mounting locations fixed and changed the guides that located each part. An upright metal boss slides into the printed holder and carries the guide on a four-hole mounting plate.',
        [
          [
            'teaching-boss',
            'Reconstruction of the metal boss seated in the green PLA holder and the empty holder. Dimensions are approximate.',
          ],
        ],
      ],
      [
        'A sliding fit took three prints',
        'The boss was hard to remove from the first holder. I widened the bore and slot, then reduced both clearances after the second print allowed too much side-to-side movement. On the third print the boss slid into place without binding.',
        [
          ['tight', 'First print, red PLA. The guide was hard to remove.'],
          [
            'loose',
            'Second print, green PLA. Extra clearance let the guide move too much.',
          ],
        ],
      ],
      [
        'Where printing made sense',
        'The quoted metal holders would have cost $9,600 for 32. Because these ran on a training fixture, we could evaluate printed holders against the fit and changeover requirements away from production. We installed the accepted design. The 32 printed holders used about $250 in filament. That figure excludes labour and printer time, so the comparison is a material estimate against an outside quote.',
      ],
    ],
  },
  {
    slug: 'robotic-systems',
    title: 'Robotic systems & automation',
    client: 'Guelph',
    discipline: 'Robot programming',
    cover: [
      'robotics',
      'Baxter carrying a jar and a FANUC arm holding a pen in the robotics lab.',
    ],
    summary:
      'I programmed Baxter, FANUC and KUKA robots for four tasks in my Robotic Systems course at the University of Guelph.',
    role: 'Robot programming and testing',
    tools: ['Python', 'Baxter', 'FANUC', 'KUKA'],
    stat: ['3 robots', 'programmed for sensing and motion control'],
    sections: [],
  },
  {
    slug: 'mechanical-special-effects-highway-chase',
    title: 'One motor, two moving belts',
    client: 'Guelph',
    discipline: 'Machine design',
    cover: [
      'rig',
      'Our finished mechanism moves the road and the skyline behind stationary cars.',
    ],
    summary:
      'How do you film a highway chase when the cars have to stay still? Our team built a road and a skyline that move together from a single 12 V motor.',
    role: 'I shared the SolidWorks modelling work with a teammate and wrote sections of our machine design report. Other team members led the kinematics, stress and motor analysis.',
    tools: ['SolidWorks', 'Chain drive', 'Bevel gears', 'Prototype testing'],
    stat: ['5.625:1', 'chain reduction from motor to roller shaft'],
    report: 'rig',
    video: [
      ['rig', 'Finished mechanism in slow motion'],
      ['test', 'Initial belt test after assembly'],
    ],
    sections: [
      [
        'Making the background move',
        'A moving skyline alone left the road looking static. We added a lower belt under the cars and used bevel gears to turn the drive through 90° for the background. The assembly model let us check roller spacing and shaft alignment.',
        [
          ['cad', 'SolidWorks assembly with both roller systems.'],
          ['rear', 'Rear elevation showing the chain drive.'],
        ],
      ],
      [
        'Choosing the transmission',
        'A small drive pulley risked slipping under load. Our team used a chain with an 8-tooth motor sprocket and a 45-tooth driven sprocket. At an assumed 5,000 rpm input, that gives roughly 889 rpm at the roller before further speed adjustments.',
        [
          ['build', 'Fitting the chain to the road-belt frame.'],
          ['test', 'Testing the belts under load with a model car.'],
        ],
      ],
      [
        'The first run was too fast',
        'Both belts moved, but the skyline was a blur. Friction pads on the driven shafts roughly halved the speed, making the scenery readable. With a second build I would add adjustable tensioners and tune the ratio mechanically to reduce the energy lost to friction.',
      ],
    ],
  },
  {
    slug: 'nachi-valve-failure-investigation',
    title: 'Nachi robot valve failures',
    client: 'Toyota',
    discipline: 'Reliability',
    cover: [
      'smc-vex',
      'SMC VEX series with the pilot assembly at right. The VEX3322 shown here is a catalogue example.',
    ],
    kind: 'Product reference',
    summary:
      'A Nachi transfer robot lost 1.6 hours a month to recurring valve failures. I traced the problem to the pilot circuit on a three-position SMC VEX valve and helped apply the fix across ten robots.',
    role: 'I led the root-cause investigation, traced the transfer sequence and worked with maintenance on changes to filtration and lubrication.',
    tools: [
      'SMC VEX valves',
      'Pneumatics',
      '5 Whys',
      'Failure analysis',
      'Validation',
    ],
    stat: ['10', 'robots received countermeasures'],
    sections: [
      [
        'Tracing a failed transfer',
        'The robot needs vacuum to hold a panel and blow-off to release it at the next die. I mapped the point in the transfer sequence where the valve had to switch. The pilot spool that controls the valve was particularly sensitive to contamination.',
        [
          [
            'pilot',
            'SMC VEX3321 and VEX3322. The drawing shows the pilot solenoids above the main valve body and identifies the pilot air and exhaust ports.',
          ],
        ],
      ],
      [
        'Two clues in the air supply',
        'Fibre from an upstream filter was reaching the valve. We also found that the original lubrication was washing out. A replacement valve would still have been exposed to both conditions.',
      ],
      [
        'The first fix created a new problem',
        'A fine filter restricted flow enough to affect the vacuum system. We removed it and validated a coarser filter. We changed the upstream filtration, added a filter on the pilot line and restored lubrication. We saw no repeat failures over the following two months.',
      ],
    ],
  },
  {
    slug: 'automated-wheelchair',
    title: 'Single-motor competition robot',
    client: 'Guelph',
    discipline: 'Mechatronics',
    cover: [
      'robot-build',
      'Our three-wheel chassis during assembly, before we fitted the body.',
    ],
    summary:
      'Our robot had to navigate a ramp and complete a ball challenge with a teddy bear on board. We had one motor and a 1,200 g mass limit.',
    role: 'I worked on the chassis architecture, component packaging and integration of the mechanical linkage with the drivetrain.',
    tools: ['Chassis design', 'Arduino', 'Prototyping', 'Competition testing'],
    stat: ['1,138 g', 'competition mass, 62 g below the limit'],
    report: 'robot',
    video: [['robot', 'Competition run']],
    sections: [
      [
        'Removing a wheel',
        'The four-wheel chassis added drag and weight. Switching to a three-wheel layout freed up mass for the body and left space to package the battery and motor. We checked stability with the bear in place.',
        [
          [
            'robot-side',
            'Side view of the competition chassis on the workbench.',
          ],
          ['robot-top', 'Top view of the drivetrain and component layout.'],
        ],
      ],
      [
        'What worked on competition day',
        'We recorded ramp runs of 8.43 and 8.58 seconds. Both were under nine seconds, and the robot passed the tipping checks. The mechanical linkage came loose on the second ball attempt. That failure made repeatability the first thing I would address on another build.',
        [
          [
            'robot-body',
            'The Netherlands-themed body over the finished chassis.',
          ],
        ],
      ],
    ],
  },
  {
    slug: 'rav4-hood-cowl-trim-analysis',
    title: 'RAV4 trim-edge inspection',
    client: 'Toyota',
    discipline: 'Quality engineering',
    cover: [
      'rav',
      'The hood cowl inspection region, marked near the windshield.',
    ],
    summary:
      'A trimmed edge can show warning signs before a visible split develops. I worked with Quality Control to turn those signs into a repeatable microscope check.',
    role: 'I adapted an inspection method used at a Toyota plant in Japan for the Woodstock press shop and helped define the acceptance and escalation criteria.',
    tools: ['Microscopy', 'Sheet metal', 'Quality control', 'Standard work'],
    stat: ['600×', 'display setting on the inspection microscope'],
    sections: [
      [
        'Reading the edge',
        'I compared the line between the smooth burnished area and the fractured area. A relatively straight transition was our reference. Cavities and uneven sections called for a closer look.',
      ],
      [
        'Making a judgement repeatable',
        'The most useful training aid was a pair of examples from the same inspection. We built the last-off check around those visual differences so an inspector could decide when to escalate a questionable edge.',
      ],
      [
        'Keeping the inspection practical',
        'This gave Quality Control an upstream check for trim instability and supported the removal of blanket offline panel inspection. An irregular edge is a risk indicator. It does not prove a split will form.',
      ],
    ],
  },
  {
    slug: 'electronic-data-collection',
    title: 'Press line condition monitoring',
    client: 'Toyota',
    discipline: 'Automation',
    cover: [
      'banner',
      'Banner’s example of a QM30VT1 sensor mounted on a motor to measure vibration and temperature.',
    ],
    kind: 'Product reference',
    summary:
      'I connected equipment readings across an automated press line so maintenance could narrow down a fault without checking each machine in turn.',
    role: 'I integrated sensor readings through the PLCs, configured equipment alarms and supported deployment and tuning of the predictive maintenance model.',
    tools: ['Banner sensors', 'TOYOPUC', 'Allen-Bradley', 'EDC & Andon'],
    stat: ['100+', 'sensors integrated across the line'],
    sections: [
      [
        'From a signal to a machine',
        'Vibration, temperature and current readings only helped if the team could tell which asset they came from. I mapped sensor data through the control infrastructure to a central equipment record.',
      ],
      [
        'Why thresholds differed',
        'A press and a transfer robot see different loads and operate on different cycles. I set equipment-specific thresholds in the data collection system and linked abnormal readings to the Andon display.',
      ],
      [
        'Narrowing the fault search',
        'I supported tuning the model that suggested likely causes for maintenance to investigate. The deployment team reported a 70% reduction in fault diagnostic time. That measure covers the time spent identifying a fault.',
      ],
    ],
  },
  {
    slug: 'gate-restraining-system',
    title: 'Sliding gate extension',
    client: 'Cargill',
    discipline: 'Mechanical design',
    cover: [
      'render-gate',
      'The roll-out section shown in orange against the existing gate.',
    ],
    kind: 'Concept',
    summary:
      'Operators needed a reliable way to keep a livestock gate open during loading. I redesigned the mechanism after the first supplier quote came back too high.',
    role: 'I developed the layouts and part designs in AutoCAD, reviewed the concept with operators and supervisors and revised the fabrication package.',
    tools: ['AutoCAD', 'Design for fabrication', 'Operator feedback'],
    stat: ['Roll-out', 'extension on the existing gate'],
    sections: [
      [
        'Keeping the original gate',
        'Replacing the gate would have added fabrication work. I kept the existing frame and worked around the movement operators already made during loading.',
        [
          [
            'gate',
            'Original and proposed configurations. This simplified drawing shows the extension and guide arrangement.',
          ],
        ],
      ],
      [
        'What changed after quoting',
        'The first solution could hold the gate, but its part count made it expensive to build. I simplified the extension and used horizontal guides and rollers to let the operator move it laterally.',
      ],
      [
        'Checking the revised concept',
        'I reviewed reach, ease of movement and durability with the people using the gate. The revised layouts supported approval and fabrication planning for a lower-cost mechanism.',
      ],
    ],
  },
  {
    slug: 'f1-kinder-toy-product-design',
    title: 'Wind-up race car',
    client: 'Guelph',
    discipline: 'Product design',
    cover: [
      'racer',
      'Our printed wind-up car with the exposed gear train. Photo from the team report.',
    ],
    summary:
      'Our team designed a wind-up car that packed into a 10 cm egg, snapped together without tools and travelled over 2.5 metres.',
    role: 'I evaluated the design against the brief, developed the assembly instructions and tracked the team’s schedule and budget.',
    tools: ['SolidWorks', 'PLA printing', 'Snap fits', 'Design evaluation'],
    stat: ['7', 'tool-free assembly steps'],
    report: 'f1',
    video: [['f1', 'Prototype travel test']],
    sections: [
      [
        'Packaging set the scale',
        'Our first prints were too large for the egg. We reduced the size by nearly half, then had to recover enough stored energy to meet the distance target.',
      ],
      [
        'Finding traction',
        'The intermediate prototype fell short. The team enlarged the spiral spring and added elastic bands at the rear wheels. After both revisions the car consistently cleared the 2.5 m target.',
        [
          ['f1', 'Team CAD view of the spring and gear train.'],
          ['spring', 'Team drawing of the spiral spring.'],
        ],
      ],
      [
        'Simplifying the build',
        'I documented the assembly order so the body and wheels could snap together without glue or tools. The prototype used about 70 g of PLA. Materials for one car came to roughly $2.30.',
        [['guide', 'The seven-step assembly sheet for the final design.']],
      ],
    ],
  },
  {
    slug: 'scrap-detection-vision-system',
    title: 'Scrap build-up detection',
    client: 'Toyota',
    discipline: 'Machine vision',
    cover: [
      'raspberry-pi',
      'The classifier ran on a Raspberry Pi. This product photo shows a Model B from the Pi 4 series as a hardware reference.',
    ],
    kind: 'Product reference',
    summary:
      'Offcuts look different on every press cycle. I developed a camera application that classified whether scrap was clearing or accumulating.',
    role: 'I planned the image collection, trained the classifier and tested how it handled changing production conditions.',
    tools: ['VIKS camera', 'Raspberry Pi', 'Image classification'],
    stat: ['~500', 'production images used for training'],
    sections: [
      [
        'The problem with a fixed scene',
        'Individual offcuts can change position and reflect light differently even when everything is running normally. A single reference image would make harmless variation difficult to distinguish from a blockage.',
      ],
      [
        'Collecting useful variation',
        'I gathered examples of normal flow and build-up across different operating conditions. That gave the classifier examples where the appearance changed but the correct decision stayed the same.',
      ],
      [
        'What the application did',
        'The VIKS camera and Raspberry Pi platform classified the scene as acceptable or abnormal. The project established an inspection method. A longer production trial would be needed to quantify the nuisance-alarm rate.',
      ],
    ],
  },
  {
    slug: 'blank-line-stencil-vision-system',
    title: 'Automatic stencil inspection',
    client: 'Toyota',
    discipline: 'PLC controls',
    cover: [
      'coil',
      'Aluminium coil stock before blanking. This reference photo comes from the Novelis plant in Kingston, Ontario.',
    ],
    kind: 'Material reference',
    summary:
      'Different suppliers marked aluminium coils differently. I used the incoming part number to select the correct inspection program before the camera checked the material.',
    role: 'I investigated missed markings, built supplier-specific inspection programs and integrated automatic program selection into the PLC sequence.',
    tools: ['PLC logic', 'Industrial vision', 'Process control'],
    stat: ['Part number', 'input for automatic program selection'],
    sections: [
      [
        'Why the shared program struggled',
        'A stencil that passed through unnoticed required a line stop and manual removal. Tuning a single set of parameters for one marking style could make a different style harder to detect.',
      ],
      [
        'Using information already on the line',
        'The controller already knew the part number. I used that value to select the appropriate inspection program before image capture. The original pass and scrap sequence could stay in place.',
      ],
      [
        'The operator change',
        'Operators no longer needed to choose a program manually. Each supplier’s settings could be tuned independently, so an adjustment for one marking style left the others intact.',
      ],
    ],
  },
]
