import React from 'react';

// dec 2026: one small electronics thing a day. live links, no fluff.
const daily = [
  { day: 'day 5', date: '28 dec', name: 'buck converter sim', note: '12v down to 5v. double the load, pi loop pulls it back.', live: 'https://omkarnisal.github.io/Embedded-Projects/day05-buck-converter-sim/' },
  { day: 'day 4', date: '27 dec', name: 'can error handling sim', note: 'a node keeps failing frames till the bus kicks it off. then it earns its way back.', live: 'https://omkarnisal.github.io/Embedded-Projects/day04-can-error-sim/' },
  { day: 'day 3', date: '26 dec', name: 'bldc foc sim', note: 'drop a load on the motor, watch it fight to hold 3000 rpm.', live: 'https://omkarnisal.github.io/Embedded-Projects/day03-bldc-foc-sim/' },
  { day: 'day 2', date: '25 dec', name: 'electronics lab', note: 'breadboard in the browser. add a component, wire it, code the mcu.', live: 'https://omkarnisal.github.io/Embedded-Projects/day02-electronics-lab/' },
  { day: 'day 1', date: '25 dec', name: 'can decoder sim', note: 'raw hex frames in, rpm / speed / temp / tyre pressure out. one tyre is low, it notices.', live: 'https://omkarnisal.github.io/Embedded-Projects/day01-can-decoder-sim/dashboard.html' },
];

const other = [
  { name: 'casual sunday ride', note: 'anime open-world bike game in the browser. town, beach, ghat, snow, moon. 2 player by room code.', live: 'https://omkarnisal.github.io/Embedded-Projects/casual-sunday-ride/', code: 'https://github.com/omkarnisal/Embedded-Projects/tree/main/casual-sunday-ride' },
  { name: 'shop floor digital twin', note: 'design a part, run it through cutting / welding / paint / assembly / qc. find the bottleneck.', live: '', code: 'https://github.com/omkarnisal/Manufacuring-Sim-Projects' },
  { name: 'embedded-projects (repo)', note: 'all the daily builds live here.', live: 'https://omkarnisal.github.io/Embedded-Projects/', code: 'https://github.com/omkarnisal/Embedded-Projects' },
];

interface Project {
  title: string;
  category: 'Research' | 'Professional' | 'Personal';
  overview: string;
  technologies: string[];
  status: string;
  github?: string;
}

const projects: Project[] = [
  {
    title: 'Automatic Traffic Violation Detection System',
    category: 'Research',
    overview: 'Vehicle detection and tracking with YOLO, OpenCV pipelines for lane and signal violations.',
    technologies: ['Python', 'YOLO', 'OpenCV'],
    status: 'Completed',
    github: 'https://github.com/omkarnisal/Custom-Real-time-object-detection',
  },
  {
    title: 'Control Systems & Simulation',
    category: 'Professional',
    overview: 'Simulation models and control algorithm checks, software-in-the-loop style validation.',
    technologies: ['C++', 'MATLAB', 'Embedded Systems'],
    status: 'Completed',
  },
  {
    title: 'B2B Lead Score Predictor',
    category: 'Professional',
    overview: 'Internship work at 8 Miles Solution. Lead datasets up to 50k records, scoring and funnel analysis.',
    technologies: ['Python', 'SQL', 'Scikit-learn', 'Tableau'],
    status: 'Completed',
  },
  {
    title: 'ESP32 Sensor Telemetry Node',
    category: 'Personal',
    overview: 'FreeRTOS on ESP32, sleep configs, sensor data over MQTT.',
    technologies: ['ESP32', 'FreeRTOS', 'Embedded C', 'MQTT'],
    status: 'Building',
  },
  {
    title: 'STM32 Bus Controller',
    category: 'Personal',
    overview: 'SPI / I2C / CAN driver modules on STM32, interrupt handlers, DMA.',
    technologies: ['STM32', 'Embedded C', 'CAN / SPI / I2C'],
    status: 'Testing',
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-8 py-4 max-w-xl">
      <section className="space-y-2">
        <h1 className="text-xl font-bold tracking-tight text-neutral-900 font-mono">Projects</h1>
        <p className="text-sm text-neutral-500 font-mono">
          stuff i built. most of it runs in the browser, just open it.
        </p>
      </section>

      <section className="space-y-3">
        <hr />
        <h2 className="text-sm font-bold font-mono text-neutral-900 uppercase tracking-wider">
          ## building in public, dec 2026
        </h2>
        <p className="text-sm text-neutral-500 font-mono">
          day 1 to day 100. one small electronics project a day, pushed to github.
        </p>
        <div className="font-mono text-sm space-y-3">
          {daily.map((p) => (
            <div key={p.day} className="border-b border-neutral-100 pb-2">
              <div className="flex flex-wrap gap-x-3 items-baseline">
                <span className="text-neutral-400 text-xs w-16 shrink-0">{p.date}</span>
                <a href={p.live} target="_blank" rel="noreferrer" className="font-bold text-neutral-800 underline hover:text-neutral-500">
                  {p.day}: {p.name}
                </a>
              </div>
              <p className="text-neutral-600 text-sm pl-16 pt-0.5">{p.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <hr />
        <h2 className="text-sm font-bold font-mono text-neutral-900 uppercase tracking-wider">## other stuff</h2>
        <div className="font-mono text-sm space-y-3">
          {other.map((p) => (
            <div key={p.name} className="border-b border-neutral-100 pb-2">
              <span className="font-bold text-neutral-800">{p.name}</span>
              <p className="text-neutral-600 text-sm pt-0.5">{p.note}</p>
              <div className="text-xs pt-1 flex gap-3">
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="underline hover:text-neutral-500">[open]</a>}
                {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="underline hover:text-neutral-500">[code]</a>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <hr />
        <h2 className="text-sm font-bold font-mono text-neutral-900 uppercase tracking-wider">## older work</h2>
        <div className="space-y-5 font-mono text-sm">
          {projects.map((project) => (
            <div key={project.title} className="space-y-1">
              <div className="flex flex-wrap justify-between items-baseline border-b border-neutral-100 pb-1">
                <span className="font-bold text-neutral-800">{project.title}</span>
                <span className="text-neutral-400 text-xs">{project.category.toLowerCase()} / {project.status.toLowerCase()}</span>
              </div>
              <p className="text-neutral-600 text-sm">{project.overview}</p>
              <p className="text-neutral-400 text-xs">{project.technologies.join(' // ')}</p>
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="text-xs underline hover:text-neutral-500">[github]</a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
