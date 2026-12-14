# @camunda/linting

[![CI](https://github.com/camunda/linting/actions/workflows/CI.yml/badge.svg)](https://github.com/camunda/linting/actions/workflows/CI.yml)

The BPMN linter used by the Camunda Desktop and Web Modeler. Batteries included. 🔋

## Features

* bundles [bpmnlint](https://github.com/bpmn-io/bpmnlint) and [bpmnlint-plugin-camunda-compat](https://github.com/camunda/bpmnlint-plugin-camunda-compat/)
* configures linter based on `modeler:executionPlatform` and `modeler:executionPlatformVersion`
* creates error messages to be shown in desktop and web modeler
* returns diagnostics with Camunda-specific messages and properties-panel entry hints

## Usage

```javascript
import { Linter } from '@camunda/linting';

const linter = new Linter({
  modeler: 'web', // `desktop` (default) or `web`
  type: 'cloud' // `cloud` (default) or `platform`
});

const { reports, ruleErrors } = await linter.lint(xml); // or moddle definitions
```

`reports` contain `id`, `severity` (`error`, `warning`, `info`), `message`, `rule`, optional `documentation: { url }`, paths and rule data. `propertiesPanel` contains static `entryIds` and a field-specific `message`. Reports have no `source`; the diagnostics service adds it.

`ruleErrors` holds rules that failed to execute, as diagram-wide `{ rule, message, severity: 'warning' }` reports without `id`. Without an execution platform, both lists are empty.

### Diagram integration

Install and configure [bpmn-js-diagnostics](https://github.com/bpmn-io/bpmn-js-diagnostics) in the host, then pass both lists as separate sources:

```javascript
const diagnostics = modeler.get('diagnostics');
diagnostics.set({ lint: reports, 'lint-rule-errors': ruleErrors });
diagnostics.show(report);
```

### Migrating to 5.0.0

`lint()` returns `{ reports, ruleErrors }` instead of an array. `severity` replaces `category` (`warn` becomes `warning`); `documentation` replaces `meta.documentation`. Rule failures are `warning` reports without `id`.

The `@camunda/linting/modeler` module, its services, events, UI exports and `assets/linting.css` are removed. Replace `linting.setErrors(reports)` and `linting.showError(report)` with the diagnostics calls above. Replace activation and `linting.active` configuration with:

```javascript
modeler.get('diagnosticsCanvasMarkers').toggle(false); // true to show
```

For initial visibility, use `config.diagnosticsCanvasMarkers.visible`.

## Development

```sh
# install
npm i

# run tests
npm t

# run tests in watch mode
npm run test:watch
```

## License

MIT
