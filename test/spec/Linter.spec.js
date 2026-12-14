import { expect } from 'chai';
import sinon from 'sinon';

import StaticResolver from 'bpmnlint/lib/resolver/static-resolver';

import {
  createModdle,
  createModdleCamundaPlatform
} from '../helper';

import { Linter } from '../..';

import simpleXML from './simple.bpmn';
import missingDiXML from './simple-no-di.bpmn';
import correctnessXML from './correctness.bpmn';
import noExecutionPlatformXML from './no-execution-platform.bpmn';
import collaborationELXML from './linting-collaboration-el.bpmn';
import duplicateHeadersXML from './linting-duplicate-headers-cloud.bpmn';
import configuredXML from './linting-cloud-configured.bpmn';
import camundaCloud10XML from './camunda-cloud-1-0.bpmn';
import camundaCloud10ErrorsXML from './camunda-cloud-1-0-errors.bpmn';
import camundaCloud11XML from './camunda-cloud-1-1.bpmn';
import camundaCloud11ErrorsXML from './camunda-cloud-1-1-errors.bpmn';
import camundaCloud12XML from './camunda-cloud-1-2.bpmn';
import camundaCloud12ErrorsXML from './camunda-cloud-1-2-errors.bpmn';
import camundaCloud13XML from './camunda-cloud-1-3.bpmn';
import camundaCloud13ErrorsXML from './camunda-cloud-1-3-errors.bpmn';
import camundaCloud80XML from './camunda-cloud-8-0.bpmn';
import camundaCloud80ErrorsXML from './camunda-cloud-8-0-errors.bpmn';
import camundaCloud81XML from './camunda-cloud-8-1.bpmn';
import camundaCloud81ErrorsXML from './camunda-cloud-8-1-errors.bpmn';
import camundaCloud82XML from './camunda-cloud-8-2.bpmn';
import camundaCloud82ErrorsXML from './camunda-cloud-8-2-errors.bpmn';
import unresolvableSecretReference89XML from './unresolvable-secret-reference-8-9.bpmn';
import unresolvableSecretReference810XML from './unresolvable-secret-reference-8-10.bpmn';
import unresolvableSecretReference811XML from './unresolvable-secret-reference-8-11.bpmn';
import camundaPlatform717XML from './camunda-platform-7-17.bpmn';
import camundaPlatform719XML from './camunda-platform-7-19.bpmn';
import camundaPlatform719ErrorsXML from './camunda-platform-7-19-errors.bpmn';
import camundaPlatform720XML from './camunda-platform-7-20.bpmn';
import camundaPlatform720ErrorsXML from './camunda-platform-7-20-errors.bpmn';

describe('Linter', function() {

  describe('configuration', function() {

    it('should configure for desktop modeler by default', function() {

      // when
      const linter = new Linter();

      // then
      expect(linter._modeler).to.equal('desktop');
    });


    it('should configure for web modeler', function() {

      // when
      const linter = new Linter({ modeler: 'web' });

      // then
      expect(linter._modeler).to.equal('web');
    });


    it('should add modeler configuration to rule configurations', async function() {

      // given
      const spy = sinon.spy(() => {
        return {
          check: () => {}
        };
      });

      const linter = new Linter({
        modeler: 'web',
        plugins: [
          {
            resolver: new StaticResolver({
              'rule:bpmnlint-plugin-camunda-compat/element-type': spy
            })
          }
        ]
      });

      const { root } = await createModdle(simpleXML);

      // when
      await linter.lint(root);

      // then
      expect(spy).to.have.been.calledWithMatch({
        modeler: 'web',
        version: '8.0'
      });
    });

  });


  describe('#lint', function() {

    let linter;

    beforeEach(function() {
      linter = new Linter();
    });


    it('should not lint (no execution platform)', async function() {

      // given
      const { root } = await createModdle(noExecutionPlatformXML);

      // when
      const result = await linter.lint(root);

      // then
      expect(result).to.eql({ reports: [], ruleErrors: [] });
    });


    it('should add name of rule to each report', async function() {

      // given
      const { root } = await createModdle(camundaCloud10ErrorsXML);

      // when
      const { reports } = await linter.lint(root);

      // then
      reports.forEach(report => {
        expect(report.rule).to.exist;
      });
    });


    it('should ship documentations with reports', async function() {

      // given
      const { root } = await createModdle(camundaCloud10ErrorsXML);

      // when
      const { reports } = await linter.lint(root);

      // then
      reports.forEach(report => {
        expect(report.documentation.url).to.exist;
      });
    });


    for (const [ category, severity ] of [ [ 'error', 'error' ], [ 'warn', 'warning' ], [ 'info', 'info' ] ]) {

      it(`should return ${ severity } diagnostics with entry hints`, async function() {

        // given
        const path = [ 'extensionElements', 'values', 0, 'decisionId' ];
        const paths = [ path, [ 'extensionElements', 'values', 0, 'bindingType' ] ];
        const rule = () => ({
          meta: { documentation: { url: 'https://example.com/rule' } },
          check(node, reporter) {
            if (node.id === 'ServiceTask_1') {
              reporter.report(node.id, 'A raw diagram message.', {
                path,
                paths,
                data: { custom: true },
                name: 'Task name',
                propertiesPanel: { entryIds: [ 'decisionId' ] }
              });
            }
          }
        });

        const linter = new Linter({
          plugins: [ {
            config: { rules: { 'foo/test': category } },
            resolver: new StaticResolver({ 'rule:bpmnlint-plugin-foo/test': rule })
          } ]
        });

        // when
        const { reports, ruleErrors } = await linter.lint(simpleXML);

        // then
        expect(ruleErrors).to.be.empty;
        expect(reports.find(report => report.rule === 'foo/test')).to.eql({
          id: 'ServiceTask_1',
          name: 'Task name',
          path,
          paths,
          data: { custom: true },
          severity,
          message: 'A raw diagram message.',
          documentation: { url: 'https://example.com/rule' },
          executionPlatform: 'Camunda Cloud',
          executionPlatformVersion: '8.0.0',
          rule: 'foo/test',
          propertiesPanel: {
            entryIds: [ 'decisionId' ],
            message: 'Decision ID must be defined.'
          }
        });
      });

    }


    it('should retain paths and entry hints for duplicate headers', async function() {

      // when
      const { reports, ruleErrors } = await linter.lint(duplicateHeadersXML);

      // then
      expect(ruleErrors).to.be.empty;
      const report = reports.find(report => report.rule === 'camunda-compat/duplicate-task-headers');

      expect(report).to.include({ id: 'ServiceTask_1', severity: 'error' });
      expect(report.paths).to.have.length(2);
      expect(report.propertiesPanel.entryIds).to.eql([
        'ServiceTask_1-header-0-key',
        'ServiceTask_1-header-1-key'
      ]);
    });


    it('should retain configured Camunda entry mappings', async function() {

      // when
      const { reports, ruleErrors } = await linter.lint(configuredXML);

      // then
      expect(ruleErrors).to.be.empty;
      expect(reports).not.to.be.empty;
      const entries = [
        [ 'ServiceTask_1', [ 'extensionElements', 'values', 0, 'retries' ], 'taskDefinitionRetries' ],
        [ 'CallActivity_1', [ 'extensionElements', 'values', 0, 'processId' ], 'targetProcessId' ],
        [ 'MessageEvent_1', [ 'eventDefinitions', 0, 'messageRef', 'extensionElements', 'values', 0, 'correlationKey' ], 'messageSubscriptionCorrelationKey' ]
      ];

      for (const [ id, path, entryId ] of entries) {
        const report = reports.find(report => report.id === id && JSON.stringify(report.path) === JSON.stringify(path));

        expect(report, `finding on ${ id }`).to.exist;
        expect(report.propertiesPanel.entryIds).to.eql([ entryId ]);
      }

      const documentationReport = reports.find(report => report.id === 'Tool_Bedrock'
        && report.rule === 'camunda-compat/agent-tool-documentation');

      expect(documentationReport.path).to.eql([ 'documentation' ]);
      expect(documentationReport.severity).to.equal('warning');
    });


    it('should prefix entry ids with participant id (expanded participant)', async function() {

      // given
      const { root } = await createModdle(collaborationELXML);

      // when
      const { reports } = await linter.lint(root);

      // then
      const report = reports.find(report => report.rule === 'camunda-compat/execution-listener');

      expect(report).to.exist;
      expect(report.propertiesPanel.entryIds).to.eql([ 'Participant_1-executionListener-0-listenerType' ]);
    });


    it('should return rule error separately as diagram-wide warning', async function() {

      // given
      const FooPlugin = {
        config: {
          rules: {
            'foo/rule-error': 'error'
          }
        },
        resolver: new StaticResolver({
          'rule:bpmnlint-plugin-foo/rule-error': () => {
            return {
              check() {
                throw new Error('Rule error');
              }
            };
          }
        })
      };

      const linter = new Linter({
        plugins: [
          FooPlugin
        ]
      });

      const { root } = await createModdle(simpleXML);

      // when
      const { reports, ruleErrors } = await linter.lint(root);

      // then
      expect(reports).to.have.length(1);
      expect(ruleErrors).to.eql([ {
        rule: 'foo/rule-error',
        message: 'Rule error',
        severity: 'warning'
      } ]);
    });


    describe('camunda-cloud', function() {

      beforeEach(function() {
        linter = new Linter({ type: 'cloud' });
      });

      const versions = [
        [ '1.0', camundaCloud10XML, camundaCloud10ErrorsXML ],
        [ '1.1', camundaCloud11XML, camundaCloud11ErrorsXML ],
        [ '1.2', camundaCloud12XML, camundaCloud12ErrorsXML ],
        [ '1.3', camundaCloud13XML, camundaCloud13ErrorsXML ],
        [ '8.0', camundaCloud80XML, camundaCloud80ErrorsXML ],
        [ '8.1', camundaCloud81XML, camundaCloud81ErrorsXML ],
        [ '8.2', camundaCloud82XML, camundaCloud82ErrorsXML ]
      ];

      versions.forEach(function([ version, xml, errorsXML ]) {

        describe(`Camunda Cloud ${ version }`, function() {

          describe('from moddle', function() {

            it('should not have errors', async function() {

              // given
              const { root } = await createModdle(xml);

              // when
              const { reports } = await linter.lint(root);

              // then
              expect(reports).to.be.empty;
            });


            it('should have errors', async function() {

              // given
              const { root } = await createModdle(errorsXML);

              // when
              const { reports } = await linter.lint(root);

              // then
              expect(reports).not.to.be.empty;
            });

          });


          describe('from XML', function() {

            it('should not have errors', async function() {

              // when
              const { reports } = await linter.lint(xml);

              // then
              expect(reports).to.be.empty;
            });


            it('should have errors', async function() {

              // when
              const { reports } = await linter.lint(errorsXML);

              // then
              expect(reports).not.to.be.empty;
            });

          });

        });

      });

    });


    describe('camunda-platform', function() {

      beforeEach(function() {
        linter = new Linter({ type: 'platform' });
      });

      const versions = [
        [ '7.19', camundaPlatform719XML, camundaPlatform719ErrorsXML ],
        [ '7.20', camundaPlatform720XML, camundaPlatform720ErrorsXML ]
      ];

      it('should not lint Camunda Platform 7.17', async function() {

        // given
        const { root } = await createModdleCamundaPlatform(camundaPlatform717XML);

        // when
        const { reports } = await linter.lint(root);

        // then
        expect(reports).to.be.empty;
      });


      versions.forEach(function([ version, xml, errorsXML ]) {

        describe(`Camunda ${ version }`, function() {

          describe('from moddle', function() {

            it('should not have errors', async function() {

              // given
              const { root } = await createModdleCamundaPlatform(xml);

              // when
              const { reports } = await linter.lint(root);

              // then
              expect(reports).to.be.empty;
            });


            it('should have errors', async function() {

              // given
              const { root } = await createModdleCamundaPlatform(errorsXML);

              // when
              const { reports } = await linter.lint(root);

              // then
              expect(reports).not.to.be.empty;
            });

          });


          describe('from xml', function() {

            it('should not have errors', async function() {

              // when
              const { reports } = await linter.lint(xml);

              // then
              expect(reports).to.be.empty;
            });


            it('should have errors', async function() {

              // when
              const { reports } = await linter.lint(errorsXML);

              // then
              expect(reports).not.to.be.empty;
            });

          });

        });

      });

    });


    describe('rule versioning', function() {

      let linter;

      beforeEach(function() {
        linter = new Linter({ type: 'cloud' });
      });


      it('should flag unresolvable secret reference from Camunda 8.10', async function() {

        // when
        const { reports } = await linter.lint(unresolvableSecretReference810XML);

        // then
        const report = reports.find(report => report.rule === 'camunda-compat/unresolvable-secret-reference');

        expect(report).to.exist;
      });


      it('should flag unresolvable secret reference in Camunda 8.11', async function() {

        // when
        const { reports } = await linter.lint(unresolvableSecretReference811XML);

        // then
        const report = reports.find(report => report.rule === 'camunda-compat/unresolvable-secret-reference');

        expect(report).to.exist;
      });


      it('should not flag unresolvable secret reference before Camunda 8.10', async function() {

        // when
        const { reports } = await linter.lint(unresolvableSecretReference89XML);

        // then
        const report = reports.find(report => report.rule === 'camunda-compat/unresolvable-secret-reference');

        expect(report).not.to.exist;
      });

    });

  });


  describe('plugins', function() {

    const FooPlugin = {
      config: {
        rules: {
          'foo/superfluous-gateway': 'error'
        }
      },
      resolver: new StaticResolver({
        'rule:bpmnlint-plugin-foo/superfluous-gateway': require('bpmnlint/rules/superfluous-gateway')
      })
    };

    const BarPlugin = {
      config: {
        extends: 'plugin:foo/recommended',
        rules: {
          'bar/no-implicit-end': 'error'
        }
      },
      resolver: new StaticResolver({
        'config:bpmnlint-plugin-foo/recommended': {
          rules: {
            'foo/superfluous-gateway': 'error'
          }
        },
        'rule:bpmnlint-plugin-foo/superfluous-gateway': require('bpmnlint/rules/superfluous-gateway'),
        'rule:bpmnlint-plugin-bar/no-implicit-end': require('bpmnlint/rules/no-implicit-end')
      })
    };

    const BazPlugin = {
      config: {
        rules: {
          'foo/superfluous-gateway': 'off',
          'bpmnlint/no-bpmndi': 'off'
        }
      },
      resolver: new StaticResolver({})
    };


    it('should add rules (rules)', async function() {

      // given
      const linter = new Linter({
        plugins: [
          FooPlugin
        ]
      });

      const { root } = await createModdle(simpleXML);

      // when
      const { reports } = await linter.lint(root);

      // then
      expect(reports).to.have.length(2);

      expect(reports.find(({ message }) => message === 'Gateway is superfluous. It only has one source and target.')).to.exist;
    });


    it('should add rules (extends)', async function() {

      // given
      const linter = new Linter({
        plugins: [
          BarPlugin
        ]
      });

      const { root } = await createModdle(simpleXML);

      // when
      const { reports } = await linter.lint(root);

      // then
      expect(reports).to.have.length(3);

      expect(reports.find(({ message }) => message === 'Gateway is superfluous. It only has one source and target.')).to.exist;
      expect(reports.find(({ message }) => message === 'Element is an implicit end')).to.exist;
    });


    it('should disable rules', async function() {

      // given
      const linter = new Linter({
        plugins: [
          FooPlugin,
          BarPlugin,
          BazPlugin
        ]
      });

      const { root } = await createModdle(missingDiXML);

      // when
      const { reports } = await linter.lint(root);

      // then
      expect(reports).to.have.length(2);

      expect(reports.find(({ message }) => message === 'Gateway is superfluous. It only has one source and target.')).not.to.exist;
      expect(reports.find(({ message }) => message === 'Element is missing bpmndi')).not.to.exist;
      expect(reports.find(({ message }) => message === 'Element is an implicit end')).to.exist;
    });

  });


  describe('general validation', function() {

    it('should test for <no-bpmndi>', async function() {

      // given
      const linter = new Linter();

      const { root } = await createModdle(missingDiXML);

      // when
      const { reports } = await linter.lint(root);

      // then
      expect(reports).to.have.length(2);

      expect(reports.find(({ message }) => message === 'Element is missing bpmndi')).to.exist;
    });


    it('should test for BPMN correctness', async function() {

      // given
      const linter = new Linter();

      const { root } = await createModdle(correctnessXML);

      // when
      const { reports } = await linter.lint(root);

      // then
      expect(reports).to.have.length(7);

      expect(reports.find(({ message }) => message === 'Start event must be blank')).to.exist;
      expect(reports.find(({ message }) => message === 'Start event is missing event definition')).to.exist;
      expect(reports.find(({ message }) => message === 'SequenceFlow is a duplicate')).to.exist;
    });

  });

});