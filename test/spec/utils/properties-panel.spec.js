import { expect } from 'chai';

import { Linter } from '../../..';

import {
  getEntryIds,
  getErrorMessage,
  getDiagnostics
} from '../../../lib/utils/properties-panel';

import {
  createElement,
  createModdle
} from '../../helper';

import {
  getLintError,
  getLintErrors
} from './lint-helper';

import propertiesPanelXML from './properties-panel.bpmn';
import propertiesPanelInfoXML from './properties-panel-info.bpmn';
import propertiesPanelPlatformXML from './properties-panel-platform.bpmn';
import collaborationELXML from '../modeler/linting-collaboration-el.bpmn';

describe('utils/properties-panel', function() {

  describe('Camunda Cloud (Camunda 8)', function() {

    describe('#getEntryId and #getErrorMessage', function() {

      it('should keep original entryIds', async function() {

        // given
        const node = createElement('bpmn:Process');

        const rule = () => ({
          check: (node, reporter) => {
            reporter.report(
              node.id,
              'My Custom Message',
              {
                propertiesPanel: {
                  entryIds: [ 'myCustomEntry' ]
                }
              }
            );
          }
        });

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'myCustomEntry' ]);
      });


      it('executable-process - Executable (process)', async function() {

        // given
        const node = createElement('bpmn:Definitions', {
          rootElements: [
            createElement('bpmn:Process', {
              isExecutable: false
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/executable-process');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'isExecutable' ]);

        expectErrorMessage(entryIds[ 0 ], 'Process must be executable.', report);
      });


      it('executable-process - Executable (collaboration)', async function() {

        // given
        const process1 = createElement('bpmn:Process', {
          isExecutable: false
        });

        const process2 = createElement('bpmn:Process', {
          isExecutable: false
        });

        const node = createElement('bpmn:Definitions', {
          rootElements: [
            createElement('bpmn:Collaboration', {
              participants: [
                createElement('bpmn:Participant', {
                  processRef: process1
                }),
                createElement('bpmn:Participant', {
                  processRef: process2
                })
              ]
            }),
            process1,
            process2
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/executable-process');

        const reports = await getLintErrors(node, rule);

        // when
        reports.forEach(report => {
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'isExecutable' ]);

          expectErrorMessage(entryIds[ 0 ], 'One process must be executable.', report);
        });
      });


      it('implementation (Business Rule Task) - Implementation', async function() {

        // given
        const node = createElement('bpmn:BusinessRuleTask');

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

        const report = await getLintError(node, rule, { version: '1.3' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'businessRuleImplementation' ]);

        expectErrorMessage(entryIds[ 0 ], 'Implementation must be defined.', report);
      });


      it('implementation (Script Task) - Implementation', async function() {

        // given
        const node = createElement('bpmn:ScriptTask');

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

        const report = await getLintError(node, rule, { version: '8.2' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'scriptImplementation' ]);

        expectErrorMessage(entryIds[ 0 ], 'Implementation must be defined.', report);
      });


      it('error-reference - Global error reference', async function() {

        // given
        const node = createElement('bpmn:EndEvent', {
          eventDefinitions: [
            createElement('bpmn:ErrorEventDefinition')
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/error-reference');

        const report = await getLintError(node, rule, { version: '8.1' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'errorRef' ]);

        expectErrorMessage(entryIds[ 0 ], 'Global error reference must be defined.', report);
      });


      it('escalation-reference - Global escalation reference', async function() {

        // given
        const node = createElement('bpmn:EndEvent', {
          eventDefinitions: [
            createElement('bpmn:EscalationEventDefinition')
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/escalation-reference');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'escalationRef' ]);

        expectErrorMessage(entryIds[ 0 ], 'Global escalation reference must be defined.', report);
      });


      it('message-reference - Global message reference', async function() {

        // given
        const node = createElement('bpmn:IntermediateCatchEvent', {
          eventDefinitions: [
            createElement('bpmn:MessageEventDefinition')
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/message-reference');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'messageRef' ]);

        expectErrorMessage(entryIds[ 0 ], 'Global message reference must be defined.', report);
      });


      it('signal-reference - Global signal reference', async function() {

        // given
        const node = createElement('bpmn:StartEvent', {
          eventDefinitions: [
            createElement('bpmn:SignalEventDefinition')
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/signal-reference');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'signalRef' ]);

        expectErrorMessage(entryIds[ 0 ], 'Global signal reference must be defined.', report);
      });


      it('implementation (DMN decision) - Decision ID', async function() {

        // given
        const node = createElement('bpmn:BusinessRuleTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:CalledDecision', {
                resultVariable: 'foo'
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

        const report = await getLintError(node, rule, { version: '1.3' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'decisionId' ]);

        expectErrorMessage(entryIds[ 0 ], 'Decision ID must be defined.', report);
      });


      it('implementation (DMN decision) - Result variable', async function() {

        // given
        const node = createElement('bpmn:BusinessRuleTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:CalledDecision', {
                decisionId: 'foo'
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

        const report = await getLintError(node, rule, { version: '1.3' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'resultVariable' ]);

        expectErrorMessage(entryIds[ 0 ], 'Result variable must be defined.', report);
      });


      it('implementation (FEEL expression) - FEEL expression', async function() {

        // given
        const node = createElement('bpmn:ScriptTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:Script', {
                resultVariable: 'foo'
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

        const report = await getLintError(node, rule, { version: '8.2' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'scriptExpression' ]);

        expectErrorMessage(entryIds[ 0 ], 'FEEL expression must be defined.', report);
      });


      it('implementation (FEEL expression) - Result variable', async function() {

        // given
        const node = createElement('bpmn:ScriptTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:Script', {
                expression: 'foo'
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

        const report = await getLintError(node, rule, { version: '8.2' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'resultVariable' ]);

        expectErrorMessage(entryIds[ 0 ], 'Result variable must be defined.', report);
      });


      it('error-reference - Code', async function() {

        // given
        const node = createElement('bpmn:EndEvent', {
          eventDefinitions: [
            createElement('bpmn:ErrorEventDefinition', {
              errorRef: createElement('bpmn:Error')
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/error-reference');

        const report = await getLintError(node, rule, { version: '8.1' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'errorCode' ]);

        expectErrorMessage(entryIds[ 0 ], 'Code must be defined.', report);
      });


      it('error-reference - Code as expression (throw event)', async function() {

        // given
        const node = createElement('bpmn:EndEvent', {
          eventDefinitions: [
            createElement('bpmn:ErrorEventDefinition', {
              errorRef: createElement('bpmn:Error', { errorCode: '=expression' })
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-expression');

        const report = await getLintError(node, rule, { version: '8.1' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'errorCode' ]);

        expectErrorMessage(entryIds[ 0 ], 'Cannot be an expression.', report);
      });


      it('error-reference - Code as expression (catch event)', async function() {

        // given
        const node = createElement('bpmn:BoundaryEvent', {
          eventDefinitions: [
            createElement('bpmn:ErrorEventDefinition', {
              errorRef: createElement('bpmn:Error', { errorCode: '=expression' })
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-expression');

        const report = await getLintError(node, rule, { version: '8.2' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'errorCode' ]);

        expectErrorMessage(entryIds[ 0 ], 'Cannot be an expression.', report);
      });


      it('escalation-reference - Code', async function() {

        // given
        const node = createElement('bpmn:EndEvent', {
          eventDefinitions: [
            createElement('bpmn:EscalationEventDefinition', {
              escalationRef: createElement('bpmn:Escalation')
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/escalation-reference');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'escalationCode' ]);

        expectErrorMessage(entryIds[ 0 ], 'Code must be defined.', report);
      });


      it('escalation-reference - Code as expression in a catch event', async function() {

        // given
        const node = createElement('bpmn:BoundaryEvent', {
          eventDefinitions: [
            createElement('bpmn:EscalationEventDefinition', {
              escalationRef: createElement('bpmn:Escalation', { escalationCode: '=expression' })
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-expression');

        const report = await getLintError(node, rule, { version: '8.2' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'escalationCode' ]);

        expectErrorMessage(entryIds[ 0 ], 'Cannot be an expression.', report);
      });


      it('message-reference - Name', async function() {

        // given
        const node = createElement('bpmn:IntermediateCatchEvent', {
          eventDefinitions: [
            createElement('bpmn:MessageEventDefinition', {
              messageRef: createElement('bpmn:Message')
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/message-reference');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'messageName' ]);

        expectErrorMessage(entryIds[ 0 ], 'Name must be defined.', report);
      });


      describe('loop-characteristics', function() {

        it('Input collection (no loop characteristics)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics')
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/loop-characteristics');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'multiInstance-inputCollection' ]);

          expectErrorMessage(entryIds[ 0 ], 'Input collection must be defined.', report);
        });


        it('Input collection (no input collection)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:LoopCharacteristics')
                ]
              })
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/loop-characteristics');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'multiInstance-inputCollection' ]);

          expectErrorMessage(entryIds[ 0 ], 'Input collection must be defined.', report);
        });

      });


      it('loop-characteristics - Output collection', async function() {

        // given
        const node = createElement('bpmn:ServiceTask', {
          loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:LoopCharacteristics', {
                  inputCollection: 'foo',
                  outputElement: 'bar'
                })
              ]
            })
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/loop-characteristics');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'multiInstance-outputCollection' ]);

        expectErrorMessage(entryIds[ 0 ], 'Output collection must be defined.', report);
      });


      it('loop-characteristics - Output element', async function() {

        // given
        const node = createElement('bpmn:ServiceTask', {
          loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:LoopCharacteristics', {
                  inputCollection: 'foo',
                  outputCollection: 'bar'
                })
              ]
            })
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/loop-characteristics');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'multiInstance-outputElement' ]);

        expectErrorMessage(entryIds[ 0 ], 'Output element must be defined.', report);
      });

      describe('ad-hoc-subprocess', function() {

        it('Completion condition (Camunda 8.7 and older)', async function() {

          // given
          const node = createElement('bpmn:AdHocSubProcess', {
            completionCondition: createElement('bpmn:FormalExpression', {
              body: '=true'
            }),
            flowElements: [
              createElement('bpmn:Task')
            ],
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/ad-hoc-sub-process');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'completionCondition' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.8 or newer.', report);
        });


        it('Cancel remaining instances (Camunda 8.7 and older)', async function() {

          // given
          const node = createElement('bpmn:AdHocSubProcess', {
            cancelRemainingInstances: false,
            flowElements: [
              createElement('bpmn:Task')
            ],
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/ad-hoc-sub-process');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'cancelRemainingInstances' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be checked.', report);
        });
      });

      describe('called-element', function() {

        it('Process ID (no called element)', async function() {

          // given
          const node = createElement('bpmn:CallActivity');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/called-element');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'targetProcessId' ]);

          expectErrorMessage(entryIds[ 0 ], 'Process ID must be defined.', report);
        });


        it('Process ID (no process ID)', async function() {

          // given
          const node = createElement('bpmn:CallActivity', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledElement')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/called-element');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'targetProcessId' ]);

          expectErrorMessage(entryIds[ 0 ], 'Process ID must be defined.', report);
        });

      });


      describe('implementation', function() {

        it('Type (no task definition)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'taskDefinitionType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Type must be defined.', report);
        });


        it('Type (no type)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskDefinition')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'taskDefinitionType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Type must be defined.', report);
        });


        it('Type (unsupported FEEL function)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskDefinition', {
                  type: '=from json(100)'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/feel-compatibility');

          const report = await getLintError(node, rule, { version: '8.5' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'taskDefinitionType' ]);

          expectErrorMessage(entryIds[ 0 ], report.message, report);
          expect(report.message).to.match(/^FEEL function <.*> requires Camunda/);
        });

      });


      describe('subscription', function() {

        it('Subscription correlation key (no subscription)', async function() {

          // given
          const node = createElement('bpmn:ReceiveTask', {
            messageRef: createElement('bpmn:Message')
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/subscription');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'messageSubscriptionCorrelationKey' ]);

          expectErrorMessage(entryIds[ 0 ], 'Subscription correlation key must be defined.', report);
        });


        it('Subscription correlation key (no correlation key)', async function() {

          // given
          const node = createElement('bpmn:ReceiveTask', {
            messageRef: createElement('bpmn:Message', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:Subscription')
                ]
              })
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/subscription');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'messageSubscriptionCorrelationKey' ]);

          expectErrorMessage(entryIds[ 0 ], 'Subscription correlation key must be defined.', report);
        });

      });


      it('start-event-form - Form', async function() {

        // given
        const node = createElement('bpmn:StartEvent', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:FormDefinition')
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/start-event-form');

        const report = await getLintError(node, rule, { version: '1.0' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'formType' ]);

        expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.3 or newer.', report);
      });


      it('start-event-form-embedded - Form', async function() {

        // given
        const node = createElement('bpmn:StartEvent', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:FormDefinition', {
                formKey: 'camunda-forms:bpmn:UserTaskForm_1'
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/start-event-form-embedded');

        const report = await getLintError(node, rule, { version: '8.9' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'formType' ]);
      });


      it('user-task-form - Form key (Camunda 8.3 and older)', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:FormDefinition')
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

        const report = await getLintError(node, rule, { version: '8.3' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'customFormKey' ]);

        expectErrorMessage(entryIds[ 0 ], 'Form key must be defined.', report);
      });


      it('user-task-form - Form key (Camunda 8.4 and newer)', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:FormDefinition', {
                formKey: ''
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

        const report = await getLintError(node, rule, { version: '8.4' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'customFormKey' ]);

        expectErrorMessage(entryIds[ 0 ], 'Form key must be defined.', report);
      });


      it('user-task-form - Form ID (Camunda 8.3 and older)', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:FormDefinition', {
                formId: ''
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

        const report = await getLintError(node, rule, { version: '8.3' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'formId' ]);

        expectErrorMessage(entryIds[ 0 ], 'Form ID is only supported by Camunda 8.4 or newer.', report);
      });


      it('user-task-form - Form ID (Camunda 8.4 and newer)', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:FormDefinition', {
                formId: ''
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

        const report = await getLintError(node, rule, { version: '8.4' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'formId' ]);

        expectErrorMessage(entryIds[ 0 ], 'Form ID must be defined.', report);
      });


      it('user-task-form (Camunda User Task) - Form ID (Camunda 8.5 and newer)', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:UserTask'),
              createElement('zeebe:FormDefinition', {
                formId: ''
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

        const report = await getLintError(node, rule, { version: '8.5' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'formId' ]);

        expectErrorMessage(entryIds[ 0 ], 'Form ID must be defined.', report);
      });


      it('user-task-form (Camunda User Task) - External reference (Camunda 8.5 and newer)', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:UserTask'),
              createElement('zeebe:FormDefinition', {
                externalReference: ''
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

        const report = await getLintError(node, rule, { version: '8.5' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'externalReference' ]);

        expectErrorMessage(entryIds[ 0 ], 'External reference must be defined.', report);
      });


      it('user-task-form - Form JSON configuration', async function() {

        // given
        const process = createElement('bpmn:Process', {
          flowElements: [
            createElement('bpmn:UserTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:FormDefinition', {
                    formKey: 'camunda-forms:bpmn:userTaskForm_1'
                  })
                ]
              })
            })
          ],
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:UserTaskForm', {
                id: 'userTaskForm_1'
              })
            ]
          })
        });

        const node = process.get('flowElements')[ 0 ];

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

        const report = await getLintError(node, rule, { version: '8.2' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'formConfiguration' ]);

        expectErrorMessage(entryIds[ 0 ], 'Form JSON configuration must be defined.', report);
      });


      it('duplicate-task-headers - Key', async function() {

        // given
        const node = createElement('bpmn:ServiceTask', {
          id: 'ServiceTask_1',
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:TaskHeaders', {
                values: [
                  createElement('zeebe:Header', { key: 'foo' }),
                  createElement('zeebe:Header', { key: 'foo' })
                ]
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/duplicate-task-headers');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([
          'ServiceTask_1-header-0-key',
          'ServiceTask_1-header-1-key'
        ]);

        expectErrorMessage(entryIds[ 0 ], 'Must be unique.', report);
      });


      it('duplicate-execution-listener-headers - Key', async function() {

        // given
        const node = createElement('bpmn:ServiceTask', {
          id: 'ServiceTask_1',
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:ExecutionListeners', {
                listeners: [
                  createElement('zeebe:ExecutionListener', {
                    eventType: 'start',
                    headers: createElement('zeebe:TaskHeaders', {
                      values: [
                        createElement('zeebe:Header', { key: 'foo' }),
                        createElement('zeebe:Header', { key: 'foo' })
                      ]
                    })
                  })
                ]
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/duplicate-execution-listener-headers');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([
          'ServiceTask_1-executionListener-0-headers-header-0-key',
          'ServiceTask_1-executionListener-0-headers-header-1-key'
        ]);

        expectErrorMessage(entryIds[ 0 ], 'Must be unique.', report);
      });


      it('no-zeebe-properties - Name', async function() {

        // given
        const node = createElement('bpmn:ServiceTask', {
          id: 'ServiceTask_1',
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:Properties', {
                properties: [
                  createElement('zeebe:Property'),
                  createElement('zeebe:Property')
                ]
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-zeebe-properties');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([
          'ServiceTask_1-extensionProperty-0-name',
          'ServiceTask_1-extensionProperty-1-name'
        ]);

        expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.1 or newer.', report);
      });


      it('no-zeebe-user-task', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          id: 'UserTask_1',
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:UserTask')
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-zeebe-user-task');

        const report = await getLintError(node, rule, { version: '8.4' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'userTaskImplementation' ]);

        expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.5 or newer.', report);
      });


      it('inclusive-gateway (no condition expression)', async function() {

        // given
        const node = createElement('bpmn:InclusiveGateway', {
          outgoing: [
            createElement('bpmn:SequenceFlow', {
              id: 'SequenceFlow_1'
            }),
            createElement('bpmn:SequenceFlow', {
              id: 'SequenceFlow_2'
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/sequence-flow-condition');

        const reports = await getLintErrors(node, rule);

        // when
        reports.forEach(report => {
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'conditionExpression' ]);

          expectErrorMessage(entryIds[ 0 ], 'Condition expression must be defined.', report);
        });
      });


      it('does not show "must be defined" when a condition is present but not allowed', async function() {

        // given
        const node = createElement('bpmn:SequenceFlow', {
          sourceRef: createElement('bpmn:Task'),
          conditionExpression: createElement('bpmn:FormalExpression', { body: '=true' })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/sequence-flow-condition');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'conditionExpression' ]);
        expectErrorMessage(entryIds[ 0 ], 'Condition expression is not supported.', report);
      });


      describe('timer', function() {

        it('no type', async function() {

          // given
          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:Task'),
            cancelActivity: false,
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'timerEventDefinitionType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Type must be defined.', report);
        });


        it('type not allowed', async function() {

          // given
          const node = createElement('bpmn:IntermediateCatchEvent', {
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeDate: createElement('bpmn:FormalExpression')
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'timerEventDefinitionType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Type is only supported by Camunda 8.3 or newer.', report);
        });


        it('no time cycle value', async function() {

          // given
          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:Task'),
            cancelActivity: false,
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeCycle: createElement('bpmn:FormalExpression')
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'timerEventDefinitionValue' ]);

          expectErrorMessage(entryIds[ 0 ], 'Value must be defined.', report);
        });


        it('no time date value', async function() {

          // given
          const node = createElement('bpmn:StartEvent', {
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeDate: createElement('bpmn:FormalExpression')
              })
            ]
          });

          createElement('bpmn:Process', { flowElements: [ node ] });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'timerEventDefinitionValue' ]);

          expectErrorMessage(entryIds[ 0 ], 'Value must be defined.', report);
        });


        it('no time duration value', async function() {

          // given
          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:Task'),
            cancelActivity: false,
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeDuration: createElement('bpmn:FormalExpression')
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'timerEventDefinitionValue' ]);

          expectErrorMessage(entryIds[ 0 ], 'Value must be defined.', report);
        });


        describe('invalid time cycle value', function() {

          it('< Camunda 8.1', async function() {

            // given
            const node = createElement('bpmn:BoundaryEvent', {
              attachedToRef: createElement('bpmn:Task'),
              cancelActivity: false,
              eventDefinitions: [
                createElement('bpmn:TimerEventDefinition', {
                  timeCycle: createElement('bpmn:FormalExpression', {
                    body: 'invalid'
                  })
                })
              ]
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

            const report = await getLintError(node, rule, { version: '1.0' });

            // when
            const entryIds = getEntryIds(report);

            // then
            expect(entryIds).to.eql([ 'timerEventDefinitionValue' ]);

            expectErrorMessage(entryIds[ 0 ], 'Must be an expression, an ISO 8601 repeating interval, or a cron expression (cron only supported by Camunda 8.1 or newer).', report);
          });


          it('=> Camunda 8.1', async function() {

            // given
            const node = createElement('bpmn:BoundaryEvent', {
              attachedToRef: createElement('bpmn:Task'),
              cancelActivity: false,
              eventDefinitions: [
                createElement('bpmn:TimerEventDefinition', {
                  timeCycle: createElement('bpmn:FormalExpression', {
                    body: 'invalid'
                  })
                })
              ]
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

            const report = await getLintError(node, rule, { version: '8.1' });

            // when
            const entryIds = getEntryIds(report);

            // then
            expect(entryIds).to.eql([ 'timerEventDefinitionValue' ]);

            expectErrorMessage(entryIds[ 0 ], 'Must be an expression, an ISO 8601 repeating interval, or a cron expression.', report);
          });

        });


        it('invalid time date value', async function() {

          // given
          const node = createElement('bpmn:StartEvent', {
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeDate: createElement('bpmn:FormalExpression', {
                  body: 'INVALID'
                })
              })
            ]
          });

          createElement('bpmn:Process', { flowElements: [ node ] });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'timerEventDefinitionValue' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be an expression, or an ISO 8601 date.', report);
        });


        describe('time date in the past', function() {

          [
            [ 'timeDate', '2020-01-01T00:00:00Z' ],
            [ 'timeCycle', 'R/2020-01-01T00:00:00Z/P1D' ]
          ].forEach(function([ property, body ]) {

            it(property, async function() {

              // given
              const node = createElement('bpmn:StartEvent', {
                eventDefinitions: [
                  createElement('bpmn:TimerEventDefinition', {
                    [ property ]: createElement('bpmn:FormalExpression', { body })
                  })
                ]
              });

              createElement('bpmn:Process', { flowElements: [ node ] });

              const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer-past-date');

              const report = await getLintError(node, rule, { version: '8.6' });

              // then
              const message = property === 'timeCycle'
                ? 'Should start in the future.'
                : 'Should be in the future.';

              expectErrorMessage('timerEventDefinitionValue', message, report);
            });


            it(`${ property } diagnostics via resolved entry id`, async function() {

              // given
              const node = createElement('bpmn:StartEvent', {
                id: 'StartEvent_1',
                eventDefinitions: [
                  createElement('bpmn:TimerEventDefinition', {
                    [ property ]: createElement('bpmn:FormalExpression', { body })
                  })
                ]
              });

              createElement('bpmn:Process', { flowElements: [ node ] });

              const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer-past-date');

              const report = await getLintError(node, rule, { version: '8.6' });

              // when
              const diagnostics = getDiagnostics([ report ], { businessObject: node }, () => 'timerEventDefinitionValue');

              // then
              expect(diagnostics.timerEventDefinitionValue).to.have.length(1);
              expect(diagnostics.timerEventDefinitionValue[ 0 ].message).to.equal(
                property === 'timeCycle' ? 'Should start in the future.' : 'Should be in the future.'
              );
            });

          });

        });


        it('invalid time duration value', async function() {

          // given
          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:Task'),
            cancelActivity: false,
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeDuration: createElement('bpmn:FormalExpression', {
                  body: 'INVALID'
                })
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'timerEventDefinitionValue' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be an expression, or an ISO 8601 interval.', report);
        });

      });


      describe('FEEL', function() {

        let rule;
        const INVALID_FEEL = '===';

        before(async function() {
          ({ default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/feel'));
        });


        it('should adjust error message', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {
                      source: INVALID_FEEL
                    })
                  ]
                })
              ]
            })
          });

          // when
          const report = await getLintError(node, rule);
          const entryIds = getEntryIds(report);

          // then
          expectErrorMessage(entryIds[ 0 ], 'Unparsable FEEL expression.', report);
        });


        it('should return error for input mapping', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {
                      source: INVALID_FEEL
                    })
                  ]
                })
              ]
            })
          });

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-input-0-source' ]);
        });


        it('should return error for output mapping', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  outputParameters: [
                    createElement('zeebe:Output', {
                      source: INVALID_FEEL
                    })
                  ]
                })
              ]
            })
          });

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-output-0-source' ]);
        });


        it('should return error for multi-instance properties', async function() {
          const node = createElement('bpmn:ServiceTask', {
            loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:LoopCharacteristics', {
                    inputCollection: INVALID_FEEL
                  })
                ]
              })
            })
          });

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'multiInstance-inputCollection' ]);

        });


        it('should return error for multi-instance completion condition', async function() {
          const node = createElement('bpmn:ServiceTask', {
            loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
              completionCondition: createElement('bpmn:FormalExpression', {
                body: INVALID_FEEL
              })
            })
          });

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'multiInstance-completionCondition' ]);
        });


        it('should return error for ad-hoc subprocess completion condition', async function() {
          const node = createElement('bpmn:AdHocSubProcess', {
            completionCondition: createElement('bpmn:FormalExpression', {
              body: INVALID_FEEL
            })
          });

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'completionCondition' ]);
        });


        it('should return error for conditional flow', async function() {
          const node = createElement('bpmn:SequenceFlow', {
            conditionExpression: createElement('bpmn:FormalExpression', {
              body: INVALID_FEEL
            })
          });

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'conditionExpression' ]);
        });

      });


      it('user task - Candidate users', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:AssignmentDefinition', {
                candidateUsers: 'foo'
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-candidate-users');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'assignmentDefinitionCandidateUsers' ]);

        expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.2 or newer.', report);
      });


      describe('user task - Due date and Follow up date', function() {

        it('user task - Due date', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskSchedule', {
                  dueDate: 'foo'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/task-schedule');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'taskScheduleDueDate' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be an ISO 8601 date.', report);
        });


        it('user task - Follow up date', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskSchedule', {
                  followUpDate: 'foo'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/task-schedule');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'taskScheduleFollowUpDate' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be an ISO 8601 date.', report);
        });


        it('user task - Due date not supported', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskSchedule', {
                  dueDate: 'foo'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-task-schedule');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'taskScheduleDueDate' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.2 or newer.', report);
        });


        it('user task - Follow up date not supported', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskSchedule', {
                  followUpDate: 'foo'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-task-schedule');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'taskScheduleFollowUpDate' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.2 or newer.', report);
        });

      });


      it('user task - Priority not supported', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:PriorityDefinition')
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-priority-definition');

        const report = await getLintError(node, rule, { version: '8.5' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'priorityDefinitionPriority' ]);

        expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.6 or newer.', report);
      });


      it('user task - Priority value not supported', async function() {

        // given
        const node = createElement('bpmn:UserTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:PriorityDefinition', {
                priority: 'foo'
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/priority-definition');

        const report = await getLintError(node, rule, { version: '8.6' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'priorityDefinitionPriority' ]);

        expectErrorMessage(entryIds[ 0 ], 'Must be an expression, or an integer between 0 and 100.', report);
      });


      it('service task - Job Priority not supported', async function() {

        // given
        const node = createElement('bpmn:ServiceTask', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:JobPriorityDefinition')
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-job-priority-definition');

        const report = await getLintError(node, rule, { version: '8.9' });

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'jobPriorityDefinitionPriority' ]);

        expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.10 or newer.', report);
      });


      it('call activity - Propagate all variables', async function() {

        // given
        const node = createElement('bpmn:CallActivity', {
          extensionElements: createElement('bpmn:ExtensionElements', {
            values: [
              createElement('zeebe:CalledElement', {
                propagateAllParentVariables: false
              })
            ]
          })
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-propagate-all-parent-variables');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'propagateAllParentVariables' ]);

        expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.2 or newer.', report);
      });


      describe('secret expression format deprecated', function() {

        it('Subscription correlation key', async function() {

          // given
          const node = createElement('bpmn:ReceiveTask', {
            messageRef: createElement('bpmn:Message', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:Subscription', {
                    correlationKey: 'secrets.'
                  })
                ]
              })
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/secrets');

          const report = await getLintError(node, rule, { version: '8.9' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'messageSubscriptionCorrelationKey' ]);

          expectNoErrorMessage(entryIds[ 0 ], report);
        });


        it('Input variable assignment value', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {
                      source: 'secrets.'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/secrets');

          const report = await getLintError(node, rule, { version: '8.9' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-input-0-source' ]);

          expectNoErrorMessage(entryIds[ 0 ], report);
        });


        it('Extension property value', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Properties', {
                  properties: [
                    createElement('zeebe:Property', {
                      value: 'secrets.'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/secrets');

          const report = await getLintError(node, rule, { version: '8.9' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-extensionProperty-0-value' ]);

          expectNoErrorMessage(entryIds[ 0 ], report);
        });

      });


      describe('unresolvable secret reference', function() {

        it('input source as string literal', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {
                      source: '="camunda.secrets.API_TOKEN"'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/unresolvable-secret-reference');

          const report = await getLintError(node, rule, { version: '8.10' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-input-0-source' ]);

          expectErrorMessage(entryIds[ 0 ], 'Secret reference must be an expression, not a string literal.', report);
        });


        it('property value as string literal', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Properties', {
                  properties: [
                    createElement('zeebe:Property', {
                      value: '="camunda.secrets.API_TOKEN"'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/unresolvable-secret-reference');

          const report = await getLintError(node, rule, { version: '8.10' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-extensionProperty-0-value' ]);

          expectErrorMessage(entryIds[ 0 ], 'Secret reference must be an expression, not a string literal.', report);
        });


        it('input source with reference nested in a list', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {
                      source: '=[camunda.secrets.API_TOKEN]'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/unresolvable-secret-reference');

          const report = await getLintError(node, rule, { version: '8.10' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-input-0-source' ]);

          expectErrorMessage(entryIds[ 0 ], 'Secret reference must not be nested in a list.', report);
        });


        it('input source with reference nested in an if-branch context', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {
                      source: '=if true then {x: camunda.secrets.API_TOKEN} else null'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/unresolvable-secret-reference');

          const report = await getLintError(node, rule, { version: '8.10' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-input-0-source' ]);

          expectErrorMessage(entryIds[ 0 ], 'Secret reference must not be nested in an if branch.', report);
        });

      });


      describe('io mapping',function() {

        it('missing input source (<=8.7)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {
                      target: 'target'
                    })
                  ],
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-input-0-source' ]);

          expectErrorMessage(entryIds[ 0 ], 'Empty variable assignment is only supported by Camunda 8.8 or newer.', report);
        });


        it('missing input target', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {})
                  ],
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping');

          const report = await getLintError(node, rule, { version: '8.8' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-input-0-target' ]);

          expectErrorMessage(entryIds[ 0 ], 'Variable name must be defined.', report);
        });


        it('missing output source', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  outputParameters: [
                    createElement('zeebe:Output', {
                      target: 'target'
                    })
                  ],
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-output-0-source' ]);

          expectErrorMessage(entryIds[ 0 ], 'Variable assignment must be defined.', report);
        });


        it('missing output target', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  outputParameters: [
                    createElement('zeebe:Output', {
                      source: 'source'
                    })
                  ],
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-output-0-target' ]);

          expectErrorMessage(entryIds[ 0 ], 'Variable name must be defined.', report);
        });

      });


      describe('variable-name', function() {

        it('input target with invalid variable name', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  inputParameters: [
                    createElement('zeebe:Input', {
                      target: 'invalid-name',
                      source: '=value'
                    })
                  ],
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-input-0-target' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be a valid variable name.', report);
        });


        it('output target with invalid variable name', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:IoMapping', {
                  outputParameters: [
                    createElement('zeebe:Output', {
                      target: 'invalid-name',
                      source: '=result'
                    })
                  ],
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-output-0-target' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be a valid variable name.', report);
        });


        it('script task result variable with invalid variable name', async function() {

          // given
          const node = createElement('bpmn:ScriptTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Script', {
                  expression: '=someExpression',
                  resultVariable: 'invalid-result'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'resultVariable' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be a valid variable name.', report);
        });


        it('business rule task result variable with invalid variable name', async function() {

          // given
          const node = createElement('bpmn:BusinessRuleTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledDecision', {
                  decisionId: 'decision',
                  resultVariable: 'invalid-result'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'resultVariable' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be a valid variable name.', report);
        });


        it('multi-instance input element with invalid variable name', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:LoopCharacteristics', {
                    inputCollection: '=items',
                    inputElement: 'invalid-item'
                  })
                ]
              })
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'multiInstance-inputElement' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be a valid variable name.', report);
        });


        it('multi-instance output collection with invalid variable name', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:LoopCharacteristics', {
                    outputCollection: 'invalid-output',
                    outputElement: '=items'
                  })
                ]
              })
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

          const report = await getLintError(node, rule, { version: '8.7' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'multiInstance-outputCollection' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be a valid variable name.', report);
        });


        it('ad-hoc subprocess output collection with invalid variable name', async function() {

          // given
          const node = createElement('bpmn:AdHocSubProcess', {
            flowElements: [
              createElement('bpmn:Task')
            ],
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:AdHoc', {
                  outputCollection: 'invalid-results',
                  outputElement: '=item'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

          const report = await getLintError(node, rule, { version: '8.8' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'adHocOutputCollection' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be a valid variable name.', report);
        });

      });


      describe('link event - Name', function() {

        it('required', async function() {

          // given
          const node = createElement('bpmn:IntermediateCatchEvent', {
            eventDefinitions: [
              createElement('bpmn:LinkEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/link-event');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'linkName' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be defined.', report);
        });


        it('duplicated', async function() {

          // given
          const node = createElement('bpmn:Process', {
            flowElements: [
              createElement('bpmn:IntermediateCatchEvent', {
                eventDefinitions: [
                  createElement('bpmn:LinkEventDefinition', {
                    name: 'foo'
                  })
                ]
              }),
              createElement('bpmn:IntermediateCatchEvent', {
                eventDefinitions: [
                  createElement('bpmn:LinkEventDefinition', {
                    name: 'foo'
                  })
                ]
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/link-event');

          const reports = await getLintErrors(node, rule);

          // when
          reports.forEach(report => {
            const entryIds = getEntryIds(report);

            // then
            expect(entryIds).to.eql([ 'linkName' ]);

            expectErrorMessage(entryIds[ 0 ], 'Must be unique.', report);
          });
        });

      });


      it('intermediate throw event - Wait for completion', async function() {

        // given
        const node = createElement('bpmn:IntermediateThrowEvent', {
          eventDefinitions: [
            createElement('bpmn:CompensateEventDefinition', {
              waitForCompletion: false
            })
          ]
        });

        const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/wait-for-completion');

        const report = await getLintError(node, rule);

        // when
        const entryIds = getEntryIds(report);

        // then
        expect(entryIds).to.eql([ 'waitForCompletion' ]);

        expectErrorMessage(entryIds[ 0 ], 'Must wait for completion.', report);
      });


      describe('Execution listeners', function() {

        it('should mark type as required', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:ExecutionListeners', {
                  listeners: [
                    createElement('zeebe:ExecutionListener', {
                      eventType: 'start'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/execution-listener');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-executionListener-0-listenerType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be defined.', report);
        });


        it('duplicated', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:ExecutionListeners', {
                  listeners: [
                    createElement('zeebe:ExecutionListener', {
                      eventType: 'start',
                      type: 'foo'
                    }),
                    createElement('zeebe:ExecutionListener', {
                      eventType: 'start',
                      type: 'foo'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/duplicate-execution-listeners');

          const reports = await getLintErrors(node, rule);

          // when
          reports.forEach(report => {
            const entryIds = getEntryIds(report);

            // then
            expect(entryIds).to.eql([
              'ServiceTask_1-executionListener-0-listenerType',
              'ServiceTask_1-executionListener-1-listenerType'
            ]);

            expectErrorMessage(entryIds[ 0 ], 'Must be unique.', report);
          });
        });


        it('should mark `beforeAll` event type as not supported on Camunda < 8.10', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            id: 'ServiceTask_1',
            loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics'),
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:ExecutionListeners', {
                  listeners: [
                    createElement('zeebe:ExecutionListener', {
                      eventType: 'beforeAll',
                      type: 'mi-body-init'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-before-all-execution-listener');

          const report = await getLintError(node, rule, { version: '8.9' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'ServiceTask_1-executionListener-0-eventType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.10 or newer.', report);
        });


        it('should mark `cancel` event type as not supported on Camunda < 8.10', async function() {

          // given
          const node = createElement('bpmn:Process', {
            id: 'Process_1',
            isExecutable: true,
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:ExecutionListeners', {
                  listeners: [
                    createElement('zeebe:ExecutionListener', {
                      eventType: 'cancel',
                      type: 'process-cancelled'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-cancel-execution-listener');

          const report = await getLintError(node, rule, { version: '8.9' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'Process_1-executionListener-0-eventType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.10 or newer.', report);
        });

      });


      describe('Task listeners', function() {

        it('should mark type as required', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            id: 'UserTask_1',
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskListeners', {
                  listeners: [
                    createElement('zeebe:TaskListener', {
                      eventType: 'start'
                    })
                  ]
                }),
                createElement('zeebe:UserTask')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/task-listener');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'UserTask_1-taskListener-0-listenerType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Must be defined.', report);
        });

      });


      describe('Binding', function() {

        it('business rule task', async function() {

          // given
          const node = createElement('bpmn:BusinessRuleTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledDecision', {
                  bindingType: 'deployment'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-binding-type');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'bindingType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.6 or newer.', report);
        });


        it('call activity', async function() {

          // given
          const node = createElement('bpmn:CallActivity', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledElement', {
                  bindingType: 'deployment'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-binding-type');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'bindingType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.6 or newer.', report);
        });


        it('user task', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:FormDefinition', {
                  bindingType: 'deployment'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-binding-type');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'bindingType' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only supported by Camunda 8.6 or newer.', report);
        });

      });


      describe('Business ID', function() {

        it('call activity (expression)', async function() {

          // given
          const node = createElement('bpmn:CallActivity', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledElement', {
                  businessId: '=order.customerId'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-business-id');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'businessId' ]);

          expectErrorMessage(entryIds[ 0 ], 'Business ID is only supported by Camunda 8.10 or newer.', report);
        });


        it('call activity (empty null override)', async function() {

          // given
          const node = createElement('bpmn:CallActivity', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledElement', {
                  businessId: ''
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-business-id');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'businessId' ]);

          expectErrorMessage(entryIds[ 0 ], 'Business ID is only supported by Camunda 8.10 or newer.', report);
        });


        it('call activity (literal too long)', async function() {

          // given
          const node = createElement('bpmn:CallActivity', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledElement', {
                  processId: 'foo',
                  businessId: 'a'.repeat(256)
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/called-element');

          const report = await getLintError(node, rule, { version: '8.10' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'businessId' ]);

          expectErrorMessage(entryIds[ 0 ], 'Business ID must be shorter than 256 characters.', report);
        });

      });


      describe('Case management', function() {

        function createCase(flowElements, caseMarker = true) {
          return createElement('bpmn:Process', {
            isExecutable: true,
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: caseMarker ? [ createElement('zeebe:Case') ] : []
            }),
            flowElements
          });
        }

        function createStage(type = 'bpmn:SubProcess', properties = {}) {
          return createElement(type, {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [ createElement('zeebe:Stage') ]
            }),
            ...properties
          });
        }


        it('case (<8.11)', async function() {

          // given
          const node = createCase([]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-case');

          const report = await getLintError(node, rule, { version: '8.10' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'isCase' ]);

          expectErrorMessage(entryIds[ 0 ], 'Case is only supported by Camunda 8.11 or newer.', report);
        });


        it('stage (<8.11)', async function() {

          // given
          const node = createStage();

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-stage');

          const report = await getLintError(node, rule, { version: '8.10' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'isStage' ]);

          expectErrorMessage(entryIds[ 0 ], 'Stage is only supported by Camunda 8.11 or newer.', report);
        });


        it('stage (nested)', async function() {

          // given
          const node = createCase([
            createElement('bpmn:SubProcess', {
              flowElements: [ createStage() ]
            })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/stage');

          const report = await getLintError(node, rule, { version: '8.11' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'isStage' ]);

          expectErrorMessage(entryIds[ 0 ], 'Only a sub-process directly in the process can be a stage.', report);
        });


        it('stage (non-interrupting event sub-process)', async function() {

          // given
          const node = createCase([
            createStage('bpmn:SubProcess', {
              triggeredByEvent: true,
              flowElements: [
                createElement('bpmn:StartEvent', {
                  isInterrupting: false,
                  eventDefinitions: [ createElement('bpmn:MessageEventDefinition') ]
                })
              ]
            })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/stage');

          const report = await getLintError(node, rule, { version: '8.11' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'isStage' ]);

          expectErrorMessage(entryIds[ 0 ], 'A non-interrupting event sub-process cannot be a stage.', report);
        });


        it('stage (no case)', async function() {

          // given
          const node = createCase([ createStage() ], false);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/stage');

          const report = await getLintError(node, rule, { version: '8.11' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'isStage' ]);

          expectErrorMessage(entryIds[ 0 ], 'Mark the process as a case to use stages.', report);
        });

      });


      describe('Version tag', function() {

        it('business rule task', async function() {

          // given
          const node = createElement('bpmn:BusinessRuleTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledDecision', {
                  bindingType: 'versionTag',
                  versionTag: ''
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/version-tag');

          const report = await getLintError(node, rule, { version: '8.6' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'versionTag' ]);

          expectErrorMessage(entryIds[ 0 ], 'Version tag must be defined.', report);
        });


        it('business rule task (expression, <8.10)', async function() {

          // given
          const node = createElement('bpmn:BusinessRuleTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledDecision', {
                  bindingType: 'versionTag',
                  versionTag: '=foo'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/version-tag');

          const report = await getLintError(node, rule, { version: '8.6' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'versionTag' ]);

          expectErrorMessage(entryIds[ 0 ], 'Version tag expression is only supported by Camunda 8.10 or newer.', report);
        });


        it('call activity', async function() {

          // given
          const node = createElement('bpmn:CallActivity', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledElement', {
                  bindingType: 'versionTag',
                  versionTag: ''
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/version-tag');

          const report = await getLintError(node, rule, { version: '8.6' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'versionTag' ]);

          expectErrorMessage(entryIds[ 0 ], 'Version tag must be defined.', report);
        });


        it('user task', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:FormDefinition', {
                  bindingType: 'versionTag',
                  versionTag: ''
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/version-tag');

          const report = await getLintError(node, rule, { version: '8.6' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'versionTag' ]);

          expectErrorMessage(entryIds[ 0 ], 'Version tag must be defined.', report);
        });


        describe('zeebe:AdHoc', function() {

          it('output collection dependent required', async function() {

            // given
            const node = createElement('bpmn:AdHocSubProcess', {
              flowElements: [
                createElement('bpmn:Task')
              ],
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:AdHoc', {
                    outputElement: '=bar'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/ad-hoc-sub-process');

            const report = await getLintError(node, rule, { version: '8.8' });

            // when
            const entryIds = getEntryIds(report);

            // then
            expect(entryIds).to.eql([ 'adHocOutputCollection' ]);

            expectErrorMessage(entryIds[ 0 ], 'Output collection must be defined.', report);
          });


          it('output element dependent required', async function() {

            // given
            const node = createElement('bpmn:AdHocSubProcess', {
              flowElements: [
                createElement('bpmn:Task')
              ],
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:AdHoc', {
                    outputCollection: 'foo'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/ad-hoc-sub-process');

            const report = await getLintError(node, rule, { version: '8.8' });

            // when
            const entryIds = getEntryIds(report);

            // then
            expect(entryIds).to.eql([ 'adHocOutputElement' ]);

            expectErrorMessage(entryIds[ 0 ], 'Output element must be defined.', report);
          });


          it('output collection not supported', async function() {

            // given
            const node = createElement('bpmn:AdHocSubProcess', {
              flowElements: [
                createElement('bpmn:Task')
              ],
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:AdHoc', {
                    outputCollection: 'foo'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/ad-hoc-sub-process');

            const report = await getLintError(node, rule, { version: '8.7' });

            // when
            const entryIds = getEntryIds(report);

            // then
            expect(entryIds).to.eql([ 'adHocOutputCollection' ]);

            expectErrorMessage(entryIds[ 0 ], 'Output collection is only supported by Camunda 8.8 or newer.', report);
          });


          it('output element not supported', async function() {

            // given
            const node = createElement('bpmn:AdHocSubProcess', {
              flowElements: [
                createElement('bpmn:Task')
              ],
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:AdHoc', {
                    outputElement: '=bar'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/ad-hoc-sub-process');

            const report = await getLintError(node, rule, { version: '8.7' });

            // when
            const entryIds = getEntryIds(report);

            // then
            expect(entryIds).to.eql([ 'adHocOutputElement' ]);

            expectErrorMessage(entryIds[ 0 ], 'Output element is only supported by Camunda 8.8 or newer.', report);
          });

        });

      });


      describe('conditional-event', function() {

        it('missing condition (bpmnlint rule)', async function() {

          // given
          const node = createElement('bpmn:StartEvent', {
            eventDefinitions: [
              createElement('bpmn:ConditionalEventDefinition', {
                condition: createElement('bpmn:FormalExpression', {
                  body: ''
                })
              })
            ]
          });

          createElement('bpmn:Process', {
            isExecutable: true,
            flowElements: [ node ]
          });

          const { default: rule } = await import('bpmnlint/rules/conditional-event');

          const report = await getLintError(node, rule);

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.eql([ 'condition' ]);

          expectErrorMessage(entryIds[0], 'Condition expression must be defined.', report);
        });

      });


      describe('agent tool contracts', function() {

        function createAgenticSubProcess(flowElements) {
          const adHocSubProcess = createElement('bpmn:AdHocSubProcess', {
            id: 'AdHocSubProcess_1',
            flowElements,
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Properties', {
                  properties: [
                    createElement('zeebe:Property', {
                      name: 'io.camunda.agenticai.toolContainer',
                      value: 'true'
                    })
                  ]
                })
              ]
            })
          });

          createElement('bpmn:Process', {
            isExecutable: true,
            flowElements: [ adHocSubProcess ]
          });

          return adHocSubProcess;
        }


        it('agent-fromai-contract - fromAi() in input source', async function() {

          // given
          const node = createAgenticSubProcess([
            createElement('bpmn:ServiceTask', {
              id: 'ServiceTask_1',
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    inputParameters: [
                      createElement('zeebe:Input', { source: '=fromAi("foo")', target: 'foo' })
                    ]
                  })
                ]
              })
            })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-fromai-contract');

          const report = await getLintError(node, rule, { version: '8.8' });

          // when
          const entryIds = getEntryIds(report);

          // then
          // fromAi findings resolve render-agnostically via the properties panel
          // (propertiesPanel.getEntryId); linting derives no static entry id and
          // carries the moddle path the provider resolves instead
          expect(entryIds).to.be.empty;

          expect(report.path).to.eql([
            'extensionElements', 'values', 0, 'inputParameters', 0, 'source'
          ]);
        });


        it('agent-fromai-contract - fromAi() in output source', async function() {

          // given
          const node = createAgenticSubProcess([
            createElement('bpmn:ServiceTask', {
              id: 'ServiceTask_1',
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    outputParameters: [
                      createElement('zeebe:Output', { source: '=fromAi(toolCall.foo)', target: 'foo' })
                    ]
                  })
                ]
              })
            })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-fromai-contract');

          const report = await getLintError(node, rule, { version: '8.8' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.be.empty;

          expect(report.path).to.eql([
            'extensionElements', 'values', 0, 'outputParameters', 0, 'source'
          ]);
        });


        it('agent-fromai-contract - duplicate fromAi() key', async function() {

          // given
          const node = createAgenticSubProcess([
            createElement('bpmn:ServiceTask', {
              id: 'ServiceTask_1',
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    inputParameters: [
                      createElement('zeebe:Input', { source: '=fromAi(toolCall.foo)', target: 'a' }),
                      createElement('zeebe:Input', { source: '=fromAi(toolCall.foo)', target: 'b' })
                    ]
                  })
                ]
              })
            })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-fromai-contract');

          const report = await getLintError(node, rule, { version: '8.8' });

          // when
          const entryIds = getEntryIds(report);

          // then
          expect(entryIds).to.be.empty;

          expect(report.paths).to.eql([
            [ 'extensionElements', 'values', 0, 'inputParameters', 0, 'source' ],
            [ 'extensionElements', 'values', 0, 'inputParameters', 1, 'source' ]
          ]);
        });


        it('agent-fromai-contract - fromAi() in sequence flow condition', async function() {

          // given
          const node = createAgenticSubProcess([
            createElement('bpmn:SequenceFlow', {
              id: 'SequenceFlow_1',
              conditionExpression: createElement('bpmn:FormalExpression', {
                body: '=fromAi(toolCall.foo)'
              })
            })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-fromai-contract');

          const report = await getLintError(node, rule, { version: '8.8' });

          // when
          const entryIds = getEntryIds(report);

          // then
          // fromAi in a sequence flow condition resolves to the condition entry
          // via the properties panel; linting derives no static entry id
          expect(entryIds).to.be.empty;

          expect(report.path).to.eql([ 'conditionExpression' ]);
        });


        it('agent-tool-documentation - missing documentation', async function() {

          // given
          const node = createAgenticSubProcess([
            createElement('bpmn:ServiceTask', { id: 'ServiceTask_1' })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-tool-documentation');

          const report = await getLintError(node, rule, { version: '8.8' });

          // when
          const entryIds = getEntryIds(report);

          // then
          // missing documentation resolves to the documentation entry via the
          // properties panel (standard bpmn provider); linting derives no static
          // entry id
          expect(entryIds).to.be.empty;

          expect(report.path).to.eql([ 'documentation' ]);
        });


        it('agent-tool-output-key - missing result', async function() {

          // given
          const node = createAgenticSubProcess([
            createElement('bpmn:ServiceTask', { id: 'ServiceTask_1' })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-tool-output-key');

          const report = await getLintError(node, rule, { version: '8.8' });

          // when
          const entryIds = getEntryIds(report);

          // then
          // linting derives no static entry id; with no output mapping to point
          // at, the finding carries no path and degrades to element selection
          expect(entryIds).to.be.empty;

          expect(report.path).not.to.exist;
        });

      });

    });


    describe('#getDiagnostics', function() {

      it('should return diagnostics', async function() {

        // given
        const linter = new Linter();

        const { root } = await createModdle(propertiesPanelXML);

        const reports = await linter.lint(root);

        // when
        let element = root.rootElements[ 0 ].flowElements.find(({ id }) => id === 'ServiceTask_1');

        let diagnostics = getDiagnostics(reports, element);

        // then
        expect(diagnostics).to.eql({
          taskDefinitionType: [ { severity: 'error', message: 'Type must be defined.' } ]
        });

        // when
        element = root.rootElements[ 0 ].flowElements.find(({ id }) => id === 'CallActivity_1');

        diagnostics = getDiagnostics(reports, element);

        // then
        expect(diagnostics).to.eql({
          targetProcessId: [ { severity: 'error', message: 'Process ID must be defined.' } ]
        });
      });


      it('should key the message off the finding, not the resolved entry id', async function() {

        // given
        // a finding as baked by the headless linter: a moddle `path` plus the
        // statically derived (render-agnostic) logical id
        const report = {
          id: 'BusinessRuleTask_1',
          category: 'error',
          message: 'A raw diagram message.',
          path: [ 'extensionElements', 'values', 0, 'decisionId' ],
          propertiesPanel: {
            entryIds: [ 'decisionId' ]
          }
        };

        const element = createElement('bpmn:BusinessRuleTask', { id: 'BusinessRuleTask_1' });

        // a template-bound field: the panel resolves the finding's location to a
        // custom element-template entry rather than the standard `decisionId`
        const resolveEntryId = () => 'custom-entry-my.template-1';

        // when
        const diagnostics = getDiagnostics([ report ], element, resolveEntryId);

        // then
        // the corrected message travels to the template entry unchanged — it is
        // derived from the finding, not from the (render-specific) entry id
        expect(diagnostics).to.eql({
          'custom-entry-my.template-1': [ { severity: 'error', message: 'Decision ID must be defined.' } ]
        });
      });


      it('should return diagnostics for participant (expanded participant)', async function() {

        // given
        const linter = new Linter();

        const { root } = await createModdle(collaborationELXML);

        const reports = await linter.lint(root);

        // when
        const collaboration = root.rootElements.find(({ $type }) => $type === 'bpmn:Collaboration');

        const participant = collaboration.participants.find(({ id }) => id === 'Participant_1');

        const diagnostics = getDiagnostics(reports, participant);

        // then
        expect(diagnostics).to.eql({
          'Participant_1-executionListener-0-listenerType': [ { severity: 'error', message: 'Must be defined.' } ]
        });
      });


      it('should map category warn to severity warning', async function() {

        // given
        const linter = new Linter({
          plugins: [
            {
              config: {
                rules: {
                  'camunda-compat/secrets': [ 'warn', { version: '8.9' } ]
                }
              }
            }
          ]
        });

        const { root } = await createModdle(propertiesPanelInfoXML);

        const reports = await linter.lint(root);

        // when
        const element = root.rootElements[ 0 ].flowElements.find(({ id }) => id === 'Task_1');

        const diagnostics = getDiagnostics(reports, element);

        // then
        expect(diagnostics).to.eql({
          'Task_1-extensionProperty-0-value': [ {
            severity: 'warning',
            message: 'Property <value> uses deprecated secret expression format secrets.SECRET, use {{secrets.SECRET}} instead'
          } ]
        });
      });


      it('should not return diagnostics for category rule-error', function() {

        // given
        const report = {
          id: 'Task_1',
          category: 'rule-error',
          message: 'Rule crashed.',
          path: [ 'condition' ]
        };

        const element = createElement('bpmn:Task', { id: 'Task_1' });

        // when
        const diagnostics = getDiagnostics([ report ], element);

        // then
        expect(diagnostics).to.be.empty;
      });


      it('should collect every matching report per entry', function() {

        // given
        const reports = [
          {
            id: 'Task_1',
            category: 'error',
            message: 'A first problem.',
            propertiesPanel: {
              entryIds: [ 'custom-entry-1' ]
            }
          },
          {
            id: 'Task_1',
            category: 'warn',
            message: 'A second problem.',
            propertiesPanel: {
              entryIds: [ 'custom-entry-1' ]
            }
          }
        ];

        const element = createElement('bpmn:Task', { id: 'Task_1' });

        // when
        const diagnostics = getDiagnostics(reports, element);

        // then
        expect(diagnostics).to.eql({
          'custom-entry-1': [
            { severity: 'error', message: 'A first problem.' },
            { severity: 'warning', message: 'A second problem.' }
          ]
        });
      });

    });

  });


  describe('Camunda Platform (Camunda 7)', function() {

    describe('#getDiagnostics', function() {

      it('should resolve historyTimeToLive to an entry id', async function() {

        // given
        const linter = new Linter();

        const { root } = await createModdle(propertiesPanelPlatformXML, 'camunda-platform');

        const reports = await linter.lint(root);

        // when
        const element = root.rootElements[ 0 ];

        const diagnostics = getDiagnostics(reports, element);

        // then
        expect(diagnostics).to.eql({
          historyTimeToLive: [ {
            severity: 'info',
            message: 'Should be set locally or at engine level.'
          } ]
        });
      });

    });

  });

});


function expectErrorMessage(id, expectedErrorMessage, report) {

  // when
  const errorMessage = getErrorMessage(id, report);

  // then
  expect(errorMessage).to.equal(expectedErrorMessage);
}

function expectNoErrorMessage(id, report) {
  expectErrorMessage(id, undefined, report);
}