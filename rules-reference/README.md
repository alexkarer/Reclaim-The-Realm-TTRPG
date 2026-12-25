# ReclaimTheRealm

This is My Taple-Top RPG it is a d20 ruleset that focues primarily on Combat and Exploration.
It is set in a Fantasy world that has a technological and culural development that
can be compared to the renaissance era. In this system each player controls a character
that can perform various abilities depending on the chosen class and selected abilities. This
character gets stronger as they adventure at which point they unlock more abilities, improve
existing ones and get more powerful in general.

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.1.4.

## Icons

Icons are not checked in under `public/assets`. Copy them once after cloning:

1. Create `/foundry-vtt/reclaim-the-realm/foundry-config.yaml` pointing to your local Foundry VTT install (this file is git-ignored and also used by the Foundry module):
   - Linux: `installPath: '/home/you/Applications/foundryvtt'`
   - Windows: `installPath: 'C:\Program Files\Foundry Virtual Tabletop'`
2. Run `npm run copy:assets`

Without the config file only the icons from `common_resources` are copied.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Deployment

This application is deployed using Github Pages, which is currently done manually, to deploy run the following command:
`ng deploy`