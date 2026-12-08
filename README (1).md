# EcoShagym

**EcoShagym** (from Kazakh *shagym* – complaint) is a concept for a free, open mobile app that lets residents of Kazakhstan check air quality and send an anonymous, structured report about air pollution to the competent authority – in Kazakh, Russian or English. The first pilot city is Taraz.

The project supports **SDG 3, target 3.9** (fewer deaths and illnesses from air pollution) and **SDG 11, target 11.6** (better urban air quality).

> Status: concept and clickable prototype (course project, Ethical Digital Design, KBTU, 2026). The prototype uses demo air-quality values, not real measurements, and sends no data anywhere.

## What the app does

1. Shows air quality on a map of Kazakhstan and as a text list of cities.
2. Gives calm health advice when air quality is poor and offers optional alerts.
3. Lets a resident report pollution (smoke, burning waste, factory emissions) without an account; photo, exact location and comment are optional, the approximate area is the default.
4. Shows who receives the report (e.g. the Department of Ecology of Zhambyl Region); a moderator checks every report before it is forwarded.
5. Lets the user change consent and delete all their data from Settings.

## Prototype

- Live prototype (Figma Make): https://www.figma.com/make/oOzcvNsdFYY9O67VpFX5CB/EcoShagym-Air-Quality-App
- Source code: [`prototype/`](prototype) – React 19 + Vite + Tailwind CSS 4, 8 screens (S1 onboarding, S2 language, S3 consent, S4 air quality map, S5 health warning, S6 pollution report, S7 settings, S8 delete my data), in Kazakh, Russian and English.

Run it locally:

```bash
cd prototype
npm install
npm run dev
```

## Documentation

- Project report: sections 2.3 (user flow), 2.4 (accessibility, WCAG 2.1 AA check), 3.1 (AI), 3.2 (data map), 3.3 (DPG self-check), 3.4 (governance). The PDF will be added to [`docs/`](docs).
- Data map and retention periods: report, Table 3.2.
- DPG Standard self-check: report, Table 3.3.

## Licences

| Asset | Licence |
|---|---|
| Source code | [MIT](LICENSE) |
| Open (anonymised, aggregated) data | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Texts, icons, design | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Personal data (original reports, photos) are never published or licensed. Third-party data stay under their owners’ terms: Kazhydromet air-quality data and OpenStreetMap map data. The country outlines in the prototype map come from Natural Earth (public domain).

## Ownership

© 2026 EcoShagym contributors. During the Taraz pilot the project is hosted with Kazakh-British Technical University; afterwards ownership is planned to pass to an environmental NGO.

## Team

K. Imangali (coordinator) · A. Zhenishkhan · A. Satbay · B. Saparbek · B. Kalabay

## Contributing

Ideas, translations (Kazakh, Russian, English) and reviews are welcome through GitHub Issues. Please be respectful; harassment of any kind is not accepted.

## Reporting a security problem

Please do not describe a vulnerability in a public issue. Contact the maintainer through the GitHub profile [@kbexultan](https://github.com/kbexultan) so the problem can be fixed before it becomes public.
