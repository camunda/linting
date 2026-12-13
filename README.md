# @camunda/linting

[![CI](https://github.com/camunda/linting/actions/workflows/CI.yml/badge.svg)](https://github.com/camunda/linting/actions/workflows/CI.yml)

The BPMN linter used by the Camunda Desktop and Web Modeler. Batteries included. 🔋

## Features

* bundles [bpmnlint](https://github.com/bpmn-io/bpmnlint) and [bpmnlint-plugin-camunda-compat](https://github.com/camunda/bpmnlint-plugin-camunda-compat/)
* configures linter based on `modeler:executionPlatform` and `modeler:executionPlatformVersion`
* creates error messages to be shown in desktop and web modeler
* provides lint reports as the `lint` source of [bpmn-js-diagnostics](https://github.com/bpmn-io/bpmn-js-diagnostics), shown on the canvas and in the properties panel

## Usage

```javascript
import Modeler from 'bpmn-js/lib/Modeler';

import { Linter } from '@camunda/linting';

import diagnosticsModule from 'bpmn-js-diagnostics';
import lintingModule from '@camunda/linting/modeler';

import 'bpmn-js-diagnostics/assets/bpmn-js-diagnostics.css';

const modeler = new Modeler({
  additionalModules: [
    diagnosticsModule,
    lintingModule
  ]
});

// configure to be used with desktop or web modeler
const linter = new Linter({
  modeler: 'web', // `desktop` or `web` modeler, defaults to `desktop`
  type: 'cloud' // `cloud` or `platform` diagrams, defaults to `cloud`
});

// lint by passing definitions
const reports = await linter.lint(definitions);

// or passing XML
const reports = await linter.lint(xml);

...

// set reports as `lint` diagnostics, shown on canvas and in the properties panel (requires bpmn-js-properties-panel >= 2.0.0)
modeler.get('linting').setErrors(reports);

// show error by selecting element and properties panel entry
modeler.get('linting').showError(report);

// show and hide markers on canvas (shown by default, cf. `config.diagnosticsCanvasMarkers.visible`)
modeler.get('diagnosticsCanvasMarkers').toggle(false);
modeler.get('diagnosticsCanvasMarkers').toggle(true);

// access lint reports alongside other diagnostics
modeler.get('diagnostics').get({ source: 'lint' });
```

Lint categories map to diagnostic severities (`warn` becomes `warning`). Statically derived properties-panel entry IDs and messages are fallbacks when runtime resolution is unavailable.

## Development

```sh
# install
npm i

# run tests
npm t

# run tests in watch mode
npm run test:watch

# run example
npm start
```

## License

MIT
