import { toDiagnosticsReport } from '../utils/properties-panel';

export const LINT_SOURCE = 'lint';

/**
 * Provides lint reports as the `lint` source of `diagnostics`.
 */
export default class Linting {
  constructor(diagnostics) {
    this._diagnostics = diagnostics;
  }

  showError(report) {
    this._diagnostics.show(toDiagnosticsReport(report));
  }

  setErrors(reports) {
    this._diagnostics.set(
      LINT_SOURCE,
      reports.filter(report => report.category !== 'rule-error').map(toDiagnosticsReport)
    );
  }
}

Linting.$inject = [
  'diagnostics'
];
