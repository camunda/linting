import { expect } from 'chai';

import { ERROR_TYPES } from 'bpmnlint-plugin-camunda-compat/rules/utils/element';

import {
  getErrorMessage,
  getExecutionPlatformLabel
} from '../../../lib/utils/error-messages';

import {
  createElement
} from '../../helper';

import {
  getLintError,
  getLintErrors
} from './lint-helper';

describe('utils/error-messages', function() {

  describe('#getErrorMessage', function() {

    it('should return original error messsage', async function() {

      // given
      const report = {
        id: 'Task_1',
        message: 'foo'
      };

      // when
      const errorMessage = getErrorMessage(report);

      // then
      expect(errorMessage).to.equal('foo');
    });


    describe('Camunda Cloud (Camunda 8)', function() {

      describe('child element type not allowed', function() {

        it('should adjust (signal event sub process)', async function() {

          // given
          const executionPlatformVersion = '8.2';

          const node = createElement('bpmn:SubProcess', {
            flowElements: [
              createElement('bpmn:StartEvent', {
                eventDefinitions: [
                  createElement('bpmn:SignalEventDefinition')
                ]
              })
            ],
            triggeredByEvent: true
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-signal-event-sub-process');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Signal Start Event> in a <Sub Process> is only supported by Camunda 8.3 or newer');
        });

      });


      describe('element type not allowed', function() {

        it('should adjust (undefined task)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:Task');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Undefined Task> is only supported by Camunda 8.2 or newer');
        });


        it('should adjust (complex gateway)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:ComplexGateway');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Complex Gateway> is not supported by Camunda 8 (Zeebe 1.0)');
        });


        it('should adjust (undefined intermediate catch event)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:IntermediateCatchEvent');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Undefined Intermediate Catch Event> is not supported by Camunda 8 (Zeebe 1.0)');
        });


        it('should adjust (undefined intermediate throw event)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:IntermediateThrowEvent');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Undefined Intermediate Throw Event> is only supported by Camunda 8 (Zeebe 1.1) or newer');
        });


        it('should adjust (message intermediate throw event)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:IntermediateThrowEvent', {
            eventDefinitions: [
              createElement('bpmn:MessageEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Message Intermediate Throw Event> is only supported by Camunda 8 (Zeebe 1.2) or newer');
        });


        it('should adjust (business rule task)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:BusinessRuleTask');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Business Rule Task> is only supported by Camunda 8 (Zeebe 1.1) or newer');
        });


        it('should adjust (terminate end event)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:EndEvent', {
            eventDefinitions: [
              createElement('bpmn:TerminateEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Terminate End Event> is only supported by Camunda 8.1 or newer');
        });


        it('should adjust (conditional start event)', async function() {

          // given
          const executionPlatformVersion = '8.8';

          const node = createElement('bpmn:StartEvent', {
            eventDefinitions: [
              createElement('bpmn:ConditionalEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Conditional Start Event> is only supported by Camunda 8.9 or newer');
        });

      });


      describe('element collapsed not allowed', function() {

        it('should adjust (subprocess)', async function() {

          // given
          const di = createElement('bpmndi:BPMNShape', {
            bpmnElement: createElement('bpmn:SubProcess'),
            isExpanded: false
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/collapsed-subprocess');

          const report = await getLintError(di, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.3');

          // then
          expect(errorMessage).to.equal('A collapsed <Sub Process> is only supported by Camunda 8.4 or newer');
        });


        it('should adjust (ad-hoc subprocess)', async function() {

          // given
          const di = createElement('bpmndi:BPMNShape', {
            bpmnElement: createElement('bpmn:AdHocSubProcess'),
            isExpanded: false
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/collapsed-subprocess');

          const report = await getLintError(di, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.3');

          // then
          expect(errorMessage).to.equal('A collapsed <Ad Hoc Sub Process> is only supported by Camunda 8.4 or newer');
        });

      });


      describe('element property value duplicated', function() {

        it('should adjust (link name)', async function() {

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
            const errorMessage = getErrorMessage(report);

            // then
            expect(errorMessage).to
              .equal('A <Link Intermediate Catch Event> must have a unique <Name>');
          });
        });

      });


      describe('case management', function() {

        function createCase(flowElements, caseMarker = true) {
          return createElement('bpmn:Process', {
            isExecutable: true,
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: caseMarker ? [ createElement('zeebe:Case') ] : []
            }),
            flowElements
          });
        }

        function createStage(properties = {}) {
          return createElement('bpmn:SubProcess', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [ createElement('zeebe:Stage') ]
            }),
            ...properties
          });
        }


        it('should adjust (nested stage)', async function() {

          // given
          const node = createCase([
            createElement('bpmn:SubProcess', {
              flowElements: [ createStage() ]
            })
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/stage');

          const report = await getLintError(node, rule, { version: '8.11' });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.11');

          // then
          expect(errorMessage).to.equal('A <Sub Process> marked as <Stage> must be a direct child of the process; nested stages are ignored');
        });


        it('should adjust (stage on non-interrupting event sub-process)', async function() {

          // given
          const node = createCase([
            createStage({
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
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.11');

          // then
          expect(errorMessage).to.equal('A non-interrupting <Event Sub Process> cannot be a stage; the stage marker is ignored');
        });


        it('should adjust (stage outside of case)', async function() {

          // given
          const node = createCase([ createStage() ], false);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/stage');

          const report = await getLintError(node, rule, { version: '8.11' });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.11');

          // then
          expect(errorMessage).to.equal('A <Sub Process> marked as <Stage> must be part of a process marked as <Case>');
        });


        it('should adjust (call activity in case)', async function() {

          // given
          const node = createCase([
            createElement('bpmn:CallActivity')
          ]);

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-call-activity-in-case');

          const report = await getLintError(node, rule, { version: '8.11' });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.11');

          // then
          expect(errorMessage).to.equal('A <Call Activity> is not supported in a case; the case shows only a simplified view');
        });

      });


      describe('extension element not allowed', function() {

        it('should adjust (business rule task with called decision)', async function() {

          // given
          const executionPlatformVersion = '1.1';

          const node = createElement('bpmn:BusinessRuleTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:CalledDecision')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Business Rule Task> with <Implementation: DMN decision> is only supported by Camunda 8 (Zeebe 1.3) or newer');
        });


        it('should adjust (zeebe:Properties)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Properties')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-zeebe-properties');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Service Task> with <Extension properties> is only supported by Camunda 8.1 or newer');
        });


        it('should adjust (zeebe:UserTask)', async function() {

          // given
          const executionPlatformVersion = '8.5';

          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:UserTask')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-zeebe-user-task');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Implementation: Camunda user task> is only supported by Camunda 8.5 or newer');
        });


        it('should adjust (script task with zeebe:Script)', async function() {

          // given
          const executionPlatformVersion = '1.1';

          const node = createElement('bpmn:ScriptTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Script')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Script Task> with <Implementation: FEEL expression> is only supported by Camunda 8.2 or newer');
        });


        it('should adjust (user task with zeebe:TaskSchedule)', async function() {

          // given
          const executionPlatformVersion = '8.1';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Due date> or <Follow up date> is only supported by Camunda 8.2 or newer');
        });


        it('should adjust (user task with zeebe:PriorityDefinition)', async function() {

          // given
          const executionPlatformVersion = '8.5';

          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:PriorityDefinition', {
                  priority: '40'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-priority-definition');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Priority> is only supported by Camunda 8.6 or newer');
        });


        it('should adjust (service task with zeebe:JobPriorityDefinition)', async function() {

          // given
          const executionPlatformVersion = '8.9';

          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:JobPriorityDefinition')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-job-priority-definition');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Service Task> with <Job Priority> is only supported by Camunda 8.10 or newer');
        });


        it('should adjust (start event with zeebe:FormDefinition)', async function() {

          // given
          const executionPlatformVersion = '8.2';

          const node = createElement('bpmn:StartEvent', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:FormDefinition')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/start-event-form');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Start Event> with <User Task Form> is only supported by Camunda 8.3 or newer');
        });


        it('should adjust (zeebe:ExecutionListeners)', async function() {

          // given
          const executionPlatformVersion = '8.2';

          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:ExecutionListeners')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-execution-listeners');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Service Task> with <Execution listeners> is only supported by Camunda 8.6 or newer');
        });


        it('should adjust (zeebe:TaskListeners)', async function() {

          // given
          const executionPlatformVersion = '8.2';

          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskListeners')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-task-listeners');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Task listeners> is only supported by Camunda 8.8 or newer');
        });


        it('should adjust (zeebe:ExecutionListener with headers)', async function() {

          // given
          const executionPlatformVersion = '8.9';

          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:ExecutionListeners', {
                  listeners: [
                    createElement('zeebe:ExecutionListener', {
                      eventType: 'start',
                      type: 'foo',
                      headers: createElement('zeebe:TaskHeaders')
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-execution-listener-headers');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Execution listener> with <Headers> is only supported by Camunda 8.10 or newer');
        });


        it('should adjust (zeebe:ExecutionListener with `beforeAll` event type)', async function() {

          // given
          const executionPlatformVersion = '8.9';

          const node = createElement('bpmn:ServiceTask', {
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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Execution listener> with <Before all> event type is only supported by Camunda 8.10 or newer');
        });


        it('should adjust (zeebe:ExecutionListener with `beforeAll` event type on non-multi-instance element)', async function() {

          // given
          const executionPlatformVersion = '8.10';

          const node = createElement('bpmn:Task', {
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

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/before-all-execution-listener');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Execution listener> with <Before all> event type is only allowed on multi-instance elements');
        });


        it('should adjust (zeebe:ExecutionListener with `cancel` event type)', async function() {

          // given
          const executionPlatformVersion = '8.9';

          const node = createElement('bpmn:Process', {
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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Execution listener> with <Cancel> event type is only supported by Camunda 8.10 or newer');
        });


        it('should adjust (zeebe:VersionTag)', async function() {

          // given
          const executionPlatformVersion = '8.5';

          const node = createElement('bpmn:Process', {
            isExecutable: true,
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:VersionTag')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-version-tag');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Process> with <Version tag> is only supported by Camunda 8.6 or newer');
        });


        it('should adjust (zeebe:Case)', async function() {

          // given
          const executionPlatformVersion = '8.10';

          const node = createElement('bpmn:Process', {
            isExecutable: true,
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Case')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-case');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Process> marked as <Case> is only supported by Camunda 8.11 or newer');
        });


        it('should adjust (zeebe:Stage)', async function() {

          // given
          const executionPlatformVersion = '8.10';

          const node = createElement('bpmn:AdHocSubProcess', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Stage')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-stage');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Ad Hoc Sub Process> marked as <Stage> is only supported by Camunda 8.11 or newer');
        });


        it('should adjust (bpmn:AdHocSubProcess with zeebe:TaskDefinition)', async function() {

          // given
          const executionPlatformVersion = '8.7';

          const node = createElement('bpmn:AdHocSubProcess', {
            flowElements: [
              createElement('bpmn:Task')
            ],
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskDefinition')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Ad Hoc Sub Process> with <Implementation: Job worker> is only supported by Camunda 8.8 or newer');
        });

      });


      describe('extension element required', function() {

        it('should adjust (called element)', async function() {

          // given
          const node = createElement('bpmn:CallActivity');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/called-element');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Call Activity> must have a defined <Called element>');
        });


        it('should adjust (loop characteristics)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics')
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/loop-characteristics');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Service Task> with <Multi-instance marker> must have a defined <Input collection>');
        });


        it('should adjust (subscription)', async function() {

          // given
          const node = createElement('bpmn:ReceiveTask', {
            messageRef: createElement('bpmn:Message')
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/subscription');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Receive Task> with <Message Reference> must have a defined <Subscription correlation key>');
        });


        it('should adjust (task definition)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: '1.0' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Service Task> must have a <Task definition type>');
        });


        it('should adjust (called decision and task definition)', async function() {

          // given
          const node = createElement('bpmn:BusinessRuleTask');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: '1.3' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Business Rule Task> must have a defined <Implementation>');
        });


        it('should adjust (script and task definition)', async function() {

          // given
          const node = createElement('bpmn:ScriptTask');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: '8.2' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Script Task> must have a defined <Implementation>');
        });


        it('should adjust (user task and form)', async function() {

          // given
          const node = createElement('bpmn:UserTask');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-definition');

          const report = await getLintError(node, rule, { version: '8.2' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <User Task> should have a defined <Form>');
        });


        it('should adjust (zeebe:UserTask, Camunda 8.9)', async function() {

          // given
          const executionPlatformVersion = '8.9';

          const node = createElement('bpmn:UserTask');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/zeebe-user-task');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Implementation: Job worker> managed by Camunda is deprecated. Consider migrating to <Implementation: Camunda user task>.');
        });


        it('should adjust (zeebe:UserTask, Camunda 8.10)', async function() {

          // given
          const executionPlatformVersion = '8.10';

          const node = createElement('bpmn:UserTask');

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/zeebe-user-task');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Implementation: Job worker> managed by Camunda is not supported. Migrate to <Implementation: Camunda user task>.');
        });

      });


      describe('property dependent required', function() {

        it('should adjust (output collection)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Service Task> with <Multi-instance marker> and defined <Output element> must have a defined <Output collection>');
        });


        it('should adjust (output element)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Service Task> with <Multi-instance marker> and defined <Output collection> must have a defined <Output element>');
        });


        it('should adjust (zeebe:AdHoc output collection)', async function() {

          // given
          const executionPlatformVersion = '8.8';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Ad Hoc Sub Process> with defined <Output collection> must have a defined <Output element>');
        });


        it('should adjust (zeebe:AdHoc output element)', async function() {

          // given
          const executionPlatformVersion = '8.8';

          const node = createElement('bpmn:AdHocSubProcess', {
            flowElements: [
              createElement('bpmn:Task')
            ],
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:AdHoc', {
                  outputElement: '=foo'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/ad-hoc-sub-process');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Ad Hoc Sub Process> with defined <Output element> must have a defined <Output collection>');
        });

      });


      describe('property not allowed', function() {

        describe('modeler template', function() {

          it('should adjust (desktop modeler)', async function() {

            // given
            const node = createElement('bpmn:ServiceTask', {
              modelerTemplate: 'foo'
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-template');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0', 'desktop');

            // then
            expect(errorMessage).to.equal('A <Template Service Task> is only supported by Camunda 8.0 or newer');
          });


          it('should adjust (web modeler)', async function() {

            // given
            const node = createElement('bpmn:ServiceTask', {
              modelerTemplate: 'foo'
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-template');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0', 'web');

            // then
            expect(errorMessage).to.equal('A <Connector Service Task> is only supported by Camunda 8.0 or newer');
          });

        });


        it('inclusive gateway (incoming)', async function() {

          // given
          const node = createElement('bpmn:InclusiveGateway', {
            incoming: [
              createElement('bpmn:SequenceFlow'),
              createElement('bpmn:SequenceFlow')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/inclusive-gateway');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

          // then
          expect(errorMessage).to.equal('An <Inclusive Gateway> with more than one incoming <Sequence Flow> is not supported by Camunda 8 (Zeebe 1.0)');
        });


        it('should adjust (candidate users)', async function() {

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
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

          // then
          expect(errorMessage).to.equal('A <User Task> with <Candidate users> is only supported by Camunda 8.2 or newer');
        });


        it('sequence flow condition', async function() {

          // given
          const task = createElement('bpmn:Task', {});

          const endEvent = createElement('bpmn:EndEvent', {});

          const sequenceFlow = createElement('bpmn:SequenceFlow', {
            sourceRef: task,
            targetRef: endEvent,
            conditionExpression: createElement('bpmn:FormalExpression', {})
          });

          task.outgoing = [ sequenceFlow ];

          endEvent.incoming = [ sequenceFlow ];

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/sequence-flow-condition');

          const report = await getLintError(sequenceFlow, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

          // then
          expect(errorMessage).to.equal('A <Sequence Flow> with <Condition expression> is only supported if the source is an <Exclusive Gateway> or <Inclusive Gateway>');
        });


        it('should adjust (time date)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:IntermediateCatchEvent', {
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeDate: createElement('bpmn:FormalExpression')
              })
            ]
          });

          createElement('bpmn:Process', { flowElements: [ node ] });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <Timer Intermediate Catch Event> with <Date> is only supported by Camunda 8.3 or newer');
        });


        it('should adjust (zeebe:AdHoc output collection)', async function() {

          // given
          const executionPlatformVersion = '8.7';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Ad Hoc Sub Process> with <Output collection> is only supported by Camunda 8.8 or newer');
        });


        it('should adjust (zeebe:AdHoc output element)', async function() {

          // given
          const executionPlatformVersion = '8.7';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Ad Hoc Sub Process> with <Output element> is only supported by Camunda 8.8 or newer');
        });

      });


      describe('property required', function() {

        it('should adjust (decision ID)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Business Rule Task> with <Implementation: DMN decision> must have a defined <Called decision ID>');
        });


        it('should adjust (result variable, Business Rule Task)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Business Rule Task> with <Implementation: DMN decision> must have a defined <Result variable>');
        });


        it('should adjust (task definition type, Business Rule Task)', async function() {

          // given
          const node = createElement('bpmn:BusinessRuleTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskDefinition')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: '1.3' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Business Rule Task> with <Implementation: Job worker> must have a defined <Task definition type>');
        });


        it('should adjust (process ID)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Call Activity> must have a defined <Called element>');
        });


        it('should adjust (error code, catch event)', async function() {

          // given
          const executionPlatformVersion = '8.2';

          const node = createElement('bpmn:BoundaryEvent', {
            eventDefinitions: [
              createElement('bpmn:ErrorEventDefinition', {
                errorRef: createElement('bpmn:Error')
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/error-reference');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Error Boundary Event> with <Error Reference> must have a defined <Error code>');
        });


        it('should adjust (error code, throw event)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('An <Error End Event> with <Error Reference> must have a defined <Error code>');
        });


        it('should adjust (escalation code)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('An <Escalation End Event> with <Escalation Reference> must have a defined <Escalation code>');
        });


        it('should adjust (input collection)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Service Task> with <Multi-instance marker> must have a defined <Input collection>');
        });


        describe('input output mapping', function() {

          it('should adjust (input source, <=8.7)', async function() {
            const executionPlatformVersion = '8.7';
            const node = createElement('bpmn:ServiceTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    inputParameters: [
                      createElement('zeebe:Input', {
                        target: 'target'
                      })
                    ]
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping');

            const report = await getLintError(node, rule, { version: executionPlatformVersion });

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

            // then
            expect(errorMessage).to.equal('An <Input> must have a defined <Variable assignment value>. Empty variable assignments are only supported by Camunda 8.8 or newer');
          });


          it('should adjust (input target)', async function() {
            const executionPlatformVersion = '8.8';
            const node = createElement('bpmn:ServiceTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    inputParameters: [
                      createElement('zeebe:Input')
                    ]
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping');

            const report = await getLintError(node, rule, { version: executionPlatformVersion });

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

            // then
            expect(errorMessage).to.equal('An <Input> must have a defined <Local variable name>');
          });


          it('should adjust (output source)', async function() {
            const executionPlatformVersion = '8.7';
            const node = createElement('bpmn:ServiceTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    inputParameters: [
                      createElement('zeebe:Output',{
                        target: 'target'
                      })
                    ]
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping');

            const report = await getLintError(node, rule, { version: executionPlatformVersion });

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

            // then
            expect(errorMessage).to.equal('An <Output> must have a defined <Variable assignment value>');
          });


          it('should adjust (output target)', async function() {
            const executionPlatformVersion = '8.7';
            const node = createElement('bpmn:ServiceTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    inputParameters: [
                      createElement('zeebe:Output',{
                        source: 'source'
                      })
                    ]
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping');

            const report = await getLintError(node, rule, { version: executionPlatformVersion });

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

            // then
            expect(errorMessage).to.equal('An <Output> must have a defined <Process variable name>');
          });

        });


        it('should adjust (message name)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Message Intermediate Catch Event> with <Message Reference> must have a defined <Name>');
        });


        it('should adjust (signal name)', async function() {

          // given
          const node = createElement('bpmn:StartEvent', {
            eventDefinitions: [
              createElement('bpmn:SignalEventDefinition', {
                signalRef: createElement('bpmn:Signal')
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/signal-reference');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Signal Start Event> with <Signal Reference> must have a defined <Name>');
        });


        it('should adjust (correlation key)', async function() {

          // given
          const node = createElement('bpmn:IntermediateCatchEvent', {
            eventDefinitions: [
              createElement('bpmn:MessageEventDefinition', {
                messageRef: createElement('bpmn:Message', {
                  name: 'foo',
                  extensionElements: createElement('bpmn:ExtensionElements', {
                    values: [
                      createElement('zeebe:Subscription')
                    ]
                  })
                })
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/subscription');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Message Intermediate Catch Event> with <Message Reference> must have a defined <Subscription correlation key>');
        });


        it('should adjust (task definition type, Service Task)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Service Task> with <Implementation: Job worker> must have a defined <Task definition type>');
        });


        it('should adjust (error ref, catch event)', async function() {

          // given
          const executionPlatformVersion = '8.1';

          const node = createElement('bpmn:BoundaryEvent', {
            eventDefinitions: [
              createElement('bpmn:ErrorEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/error-reference');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('An <Error Boundary Event> without defined <Error Reference> is only supported by Camunda 8.2 or newer');
        });


        it('should adjust (error ref, throw event)', async function() {

          // given
          const node = createElement('bpmn:EndEvent', {
            eventDefinitions: [
              createElement('bpmn:ErrorEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/error-reference');

          const report = await getLintError(node, rule, { version: '8.1' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('An <Error End Event> must have a defined <Error Reference>');
        });


        it('should adjust (message ref)', async function() {

          // given
          const node = createElement('bpmn:IntermediateCatchEvent', {
            eventDefinitions: [
              createElement('bpmn:MessageEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/message-reference');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Message Intermediate Catch Event> must have a defined <Message Reference>');
        });


        it('should adjust (signal ref)', async function() {

          // given
          const node = createElement('bpmn:StartEvent', {
            eventDefinitions: [
              createElement('bpmn:SignalEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/signal-reference');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Signal Start Event> must have a defined <Signal Reference>');
        });


        it('should adjust (form key) (Camunda 8.3 and older)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Form type: Custom form key> must have a defined <Form key>');
        });


        it('should adjust (form key) (Camunda 8.4 and newer)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Form type: Custom form key> must have a defined <Form key>');
        });


        it('should adjust (form ID) (Camunda 8.3 and older)', async function() {

          // given
          const executionPlatformVersion = '8.3';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Form type: Camunda form (linked)> is only supported by Camunda 8.4 or newer');
        });


        it('should adjust (form ID) (Camunda 8.4 and newer)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Form type: Camunda form (linked)> must have a defined <Form ID>');
        });


        it('should adjust (Camunda User Task) (form ID) (Camunda 8.5 and newer)', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:UserTask', {}),
                createElement('zeebe:FormDefinition', {
                  formId: ''
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

          const report = await getLintError(node, rule, { version: '8.5' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Form type: Camunda Form> must have a defined <Form ID>');
        });


        it('should adjust (versionTag) (Camunda 8.6 and newer)', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:FormDefinition', {
                  formId: 'set',
                  bindingType: 'versionTag',
                  versionTag:''
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/version-tag');

          const report = await getLintError(node, rule, { version: '8.6' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Binding: version tag> must have a defined <Version tag>');
        });


        it('should adjust (body)', async function() {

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

          const report = await getLintError(node, rule, { version: '8.3' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Form type: Camunda form (embedded)> must have a defined <Form JSON configuration>');
        });


        it('should adjust (Camunda User Task) (external reference) (Camunda 8.5 and newer)', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:UserTask', {}),
                createElement('zeebe:FormDefinition', {
                  externalReference: ''
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form');

          const report = await getLintError(node, rule, { version: '8.5' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <User Task> with <Form type: External reference> must have a defined <External reference>');
        });


        it('should adjust (condition expression)', async function() {

          // given
          const node = createElement('bpmn:InclusiveGateway', {
            outgoing: [
              createElement('bpmn:SequenceFlow'),
              createElement('bpmn:SequenceFlow')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/sequence-flow-condition');

          const reports = await getLintErrors(node, rule);

          // assume
          expect(reports).to.have.length(2);

          // when
          const errorMessages = reports.map(getErrorMessage);

          // then
          errorMessages.forEach(errorMessage => {
            expect(errorMessage).to.equal('A <Sequence Flow> must have a defined <Condition expression> or be the default <Sequence Flow>');
          });
        });


        it('should adjust (timer type)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:Task'),
            cancelActivity: false,
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Timer Boundary Event> must have a defined <Timer type>');
        });


        it('should adjust (time cycle)', async function() {

          // given
          const executionPlatformVersion = '1.0';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Timer Boundary Event> must have a defined <Timer value>');
        });


        it('should adjust (script expression)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Script Task> with <Implementation: FEEL expression> must have a defined <FEEL expression>');
        });


        it('should adjust (result variable, Script Task)', async function() {

          // given
          const node = createElement('bpmn:ScriptTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Script', {
                  expression: '=foo'
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: '8.2' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Script Task> with <Implementation: FEEL expression> must have a defined <Result variable>');
        });


        it('should adjust (task definition type, Script Task)', async function() {

          // given
          const node = createElement('bpmn:ScriptTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskDefinition')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation');

          const report = await getLintError(node, rule, { version: '8.2' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Script Task> with <Implementation: Job worker> must have a defined <Task definition type>');
        });


        it('should adjust (link name)', async function() {

          // given
          const node = createElement('bpmn:IntermediateCatchEvent', {
            eventDefinitions: [
              createElement('bpmn:LinkEventDefinition')
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/link-event');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Link Intermediate Catch Event> must have a defined <Name>');
        });


        it('should adjust (execution listener type)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:ExecutionListeners', {
                  listeners: [
                    createElement('zeebe:ExecutionListener', { eventType: 'start', type: '' }),
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/execution-listener');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('An <Execution Listener> must have a defined <Type>');
        });


        it('should adjust (task listener type)', async function() {

          // given
          const node = createElement('bpmn:UserTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:TaskListeners', {
                  listeners: [
                    createElement('zeebe:TaskListener', { eventType: 'start', type: '' }),
                  ]
                }),
                createElement('zeebe:UserTask')
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/task-listener');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Task Listener> must have a defined <Type>');
        });


        describe('version tag', function() {

          it('should adjust (business rule task)', async function() {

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
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.6', 'desktop');

            // then
            expect(errorMessage).to.equal('A <Business Rule Task> with <Binding: version tag> must have a defined <Version tag>');
          });


          it('should adjust (call activity)', async function() {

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
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.6', 'desktop');

            // then
            expect(errorMessage).to.equal('A <Call Activity> with <Binding: version tag> must have a defined <Version tag>');
          });


          it('should adjust (user task)', async function() {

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
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.6', 'desktop');

            // then
            expect(errorMessage).to.equal('A <User Task> with <Binding: version tag> must have a defined <Version tag>');
          });

        });

      });


      describe('expression value not allowed', function() {

        describe('should adjust (time cycle)', function() {

          it('< Camunda 8.1', async function() {

            // given
            const executionPlatformVersion = '1.0';

            const node = createElement('bpmn:BoundaryEvent', {
              attachedToRef: createElement('bpmn:Task'),
              cancelActivity: false,
              eventDefinitions: [
                createElement('bpmn:TimerEventDefinition', {
                  timeCycle: createElement('bpmn:FormalExpression', { body: 'invalid' })
                })
              ]
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

            const report = await getLintError(node, rule, { version: executionPlatformVersion });

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

            // then
            expect(errorMessage).to.equal('A <Timer Boundary Event> <Time cycle> must be an expression, an ISO 8601 repeating interval, or a cron expression (cron only supported by Camunda 8.1 or newer)');
          });


          it('=> Camunda 8.1', async function() {

            // given
            const executionPlatformVersion = '8.1';

            const node = createElement('bpmn:BoundaryEvent', {
              attachedToRef: createElement('bpmn:Task'),
              cancelActivity: false,
              eventDefinitions: [
                createElement('bpmn:TimerEventDefinition', {
                  timeCycle: createElement('bpmn:FormalExpression', { body: 'invalid' })
                })
              ]
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

            const report = await getLintError(node, rule, { version: executionPlatformVersion });

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

            // then
            expect(errorMessage).to.equal('A <Timer Boundary Event> <Time cycle> must be an expression, an ISO 8601 repeating interval, or a cron expression');
          });

        });


        it('should adjust (time date)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:StartEvent', {
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeDate: createElement('bpmn:FormalExpression', { body: 'invalid' })
              })
            ]
          });

          createElement('bpmn:Process', { flowElements: [ node ] });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Timer Start Event> <Time date> must be an expression, or an ISO 8601 date');
        });


        it('should adjust (time duration)', async function() {

          // given
          const executionPlatformVersion = '1.0';

          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:Task'),
            cancelActivity: false,
            eventDefinitions: [
              createElement('bpmn:TimerEventDefinition', {
                timeDuration: createElement('bpmn:FormalExpression', { body: 'invalid' })
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Timer Boundary Event> <Time duration> must be an expression, or an ISO 8601 interval');
        });


        it('should adjust (due date)', async function() {

          // given
          const executionPlatformVersion = '8.2';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> <Due date> must be an ISO 8601 date');
        });


        it('should adjust (follow up date)', async function() {

          // given
          const executionPlatformVersion = '8.2';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> <Follow up date> must be an ISO 8601 date');
        });


        it('should adjust (priority)', async function() {

          // given
          const executionPlatformVersion = '8.6';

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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('A <User Task> <Priority> must be an expression, or an integer between 0 and 100');
        });

      });


      describe('property value duplicated', function() {

        it('should adjust (two headers with same key)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Service Task> with two or more <Headers> with the same <Key> (foo) is not supported');

        });


        it('should adjust (two execution listeners with same event type and type)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:ExecutionListeners', {
                  listeners: [
                    createElement('zeebe:ExecutionListener', { eventType: 'start', type: 'foo' }),
                    createElement('zeebe:ExecutionListener', { eventType: 'start', type: 'foo' })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/duplicate-execution-listeners');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Service Task> with two or more <Execution Listeners> with the same <Event Type> (start) and <Type> (foo) is not supported');

        });


        it('should adjust (two execution listener headers with same key)', async function() {

          // given
          const node = createElement('bpmn:ServiceTask', {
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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('An <Execution Listener> with two or more <Headers> with the same <Key> (foo) is not supported');

        });

      });


      describe('property value not allowed', function() {

        it('should adjust (propagate all parent variables set to false)', async function() {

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
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

          // then
          expect(errorMessage).to.equal('A <Call Activity> with <Propagate all variables> disabled is only supported by Camunda 8.2 or newer');
        });


        it('should adjust wait for completion', async function() {

          // given
          const node = createElement('bpmn:EndEvent', {
            eventDefinitions: [
              createElement('bpmn:CompensateEventDefinition', { waitForCompletion: false })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/wait-for-completion');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

          // then
          expect(errorMessage).to.equal('A <Compensate End Event> with <Wait for completion> disabled is not supported by Camunda 8 (Zeebe 1.0)');
        });


        it('should adjust (binding type set to deployment)', async function() {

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
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

          // then
          expect(errorMessage).to.equal('A <Call Activity> with <Binding: deployment> is only supported by Camunda 8.6 or newer');
        });


        it('should adjust (business ID set)', async function() {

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
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

          // then
          expect(errorMessage).to.equal('A <Call Activity> with <Business ID> is only supported by Camunda 8.10 or newer');
        });


        it('should adjust (business ID too long)', async function() {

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
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.10');

          // then
          expect(errorMessage).to.equal('A <Call Activity> with a <Business ID> longer than 255 characters is not supported');
        });


        describe('binding type set to version tag', function() {

          it('should adjust (business rule task)', async function() {

            // given
            const node = createElement('bpmn:BusinessRuleTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:CalledDecision', {
                    bindingType: 'versionTag'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-binding-type');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

            // then
            expect(errorMessage).to.equal('A <Business Rule Task> with <Binding: version tag> is only supported by Camunda 8.6 or newer');
          });


          it('should adjust (call activity)', async function() {

            // given
            const node = createElement('bpmn:CallActivity', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:CalledElement', {
                    bindingType: 'versionTag'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-binding-type');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

            // then
            expect(errorMessage).to.equal('A <Call Activity> with <Binding: version tag> is only supported by Camunda 8.6 or newer');
          });


          it('should adjust (user task)', async function() {

            // given
            const node = createElement('bpmn:UserTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:FormDefinition', {
                    bindingType: 'versionTag'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-binding-type');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

            // then
            expect(errorMessage).to.equal('A <User Task> with <Binding: version tag> is only supported by Camunda 8.6 or newer');
          });

        });


        it('should adjust (interrupting event subprocess in ad-hoc subprocess)', async function() {

          // given
          const node = createElement('bpmn:AdHocSubProcess', {
            flowElements: [
              createElement('bpmn:SubProcess', {
                triggeredByEvent: true,
                flowElements: [
                  createElement('bpmn:StartEvent', {
                    eventDefinitions: [
                      createElement('bpmn:TimerEventDefinition')
                    ]
                  })
                ]
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-interrupting-event-subprocess');

          const report = await getLintError(node, rule);

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.7');

          // then
          expect(errorMessage).to.equal('An interrupting <Timer Start Event> in an <Event Sub Process> placed in an <Ad Hoc Sub Process> is not supported by Camunda 8.7');
        });


        describe('variable name invalid', function() {

          it('should adjust (input variable)', async function() {

            // given
            const node = createElement('bpmn:ServiceTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    inputParameters: [
                      createElement('zeebe:Input', {
                        source: 'foo',
                        target: '1invalid'
                      })
                    ]
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

            // then
            expect(errorMessage).to.equal('Variable name must start with a letter or an underscore, and may contain only letters, digits, underscores, and dots.');
          });


          it('should adjust (output variable)', async function() {

            // given
            const node = createElement('bpmn:ServiceTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:IoMapping', {
                    outputParameters: [
                      createElement('zeebe:Output', {
                        source: 'foo',
                        target: '1invalid'
                      })
                    ]
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

            // then
            expect(errorMessage).to.equal('Variable name must start with a letter or an underscore, and may contain only letters, digits, underscores, and dots.');
          });


          it('should adjust (script task result variable)', async function() {

            // given
            const node = createElement('bpmn:ScriptTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:Script', {
                    expression: '=foo',
                    resultVariable: '1invalid'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.2');

            // then
            expect(errorMessage).to.equal('Variable name must start with a letter or an underscore, and may contain only letters, digits, underscores, and dots.');
          });


          it('should adjust (business rule task result variable)', async function() {

            // given
            const node = createElement('bpmn:BusinessRuleTask', {
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:CalledDecision', {
                    decisionId: 'decision',
                    resultVariable: '1invalid'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.3');

            // then
            expect(errorMessage).to.equal('Variable name must start with a letter or an underscore, and may contain only letters, digits, underscores, and dots.');
          });


          it('should adjust (ad-hoc subprocess output collection)', async function() {

            // given
            const node = createElement('bpmn:AdHocSubProcess', {
              flowElements: [
                createElement('bpmn:Task')
              ],
              extensionElements: createElement('bpmn:ExtensionElements', {
                values: [
                  createElement('zeebe:AdHoc', {
                    outputCollection: '1invalid',
                    outputElement: 'item'
                  })
                ]
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.8');

            // then
            expect(errorMessage).to.equal('Variable name must start with a letter or an underscore, and may contain only letters, digits, underscores, and dots.');
          });


          it('should adjust (multi-instance input element)', async function() {

            // given
            const node = createElement('bpmn:ServiceTask', {
              loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
                extensionElements: createElement('bpmn:ExtensionElements', {
                  values: [
                    createElement('zeebe:LoopCharacteristics', {
                      inputCollection: '=items',
                      inputElement: '1invalid'
                    })
                  ]
                })
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

            // then
            expect(errorMessage).to.equal('Variable name must start with a letter or an underscore, and may contain only letters, digits, underscores, and dots.');
          });


          it('should adjust (multi-instance output collection)', async function() {

            // given
            const node = createElement('bpmn:ServiceTask', {
              loopCharacteristics: createElement('bpmn:MultiInstanceLoopCharacteristics', {
                extensionElements: createElement('bpmn:ExtensionElements', {
                  values: [
                    createElement('zeebe:LoopCharacteristics', {
                      inputCollection: '=items',
                      outputCollection: '1invalid',
                      outputElement: 'item'
                    })
                  ]
                })
              })
            });

            const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name');

            const report = await getLintError(node, rule);

            // when
            const errorMessage = getErrorMessage(report, 'Camunda Cloud', '1.0');

            // then
            expect(errorMessage).to.equal('Variable name must start with a letter or an underscore, and may contain only letters, digits, underscores, and dots.');
          });
        });
      });


      describe('property value required', function() {

        it('should adjust (is executable, process)', async function() {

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
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Process> must be <Executable>');
        });


        it('should adjust (is executable, collaboration)', async function() {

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
          const errorMessages = reports.map(getErrorMessage);

          // then
          errorMessages.forEach(errorMessage => {
            expect(errorMessage).to.equal('One <Process> must be <Executable>');
          });
        });

      });


      describe('expression not allowed', function() {

        it('should adjust (error code, catch event)', async function() {

          // given
          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:Task'),
            eventDefinitions: [
              createElement('bpmn:ErrorEventDefinition', {
                errorRef: createElement('bpmn:Error', {
                  errorCode: '=code'
                })
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-expression');

          const report = await getLintError(node, rule, { version: '8.2' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('Error code used in a catch event must be a static value');
        });


        it('should NOT adjust (error code, throw event)', async function() {

          // given
          const node = createElement('bpmn:EndEvent', {
            eventDefinitions: [
              createElement('bpmn:ErrorEventDefinition', {
                errorRef: createElement('bpmn:Error', {
                  errorCode: '=code'
                })
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-expression');

          const report = await getLintError(node, rule, { version: '8.1' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.eql(report.message);
        });


        it('should adjust (escalation code, catch event)', async function() {

          // given
          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:Task'),
            eventDefinitions: [
              createElement('bpmn:EscalationEventDefinition', {
                escalationRef: createElement('bpmn:Escalation', {
                  escalationCode: '=code'
                })
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-expression');

          const report = await getLintError(node, rule, { version: '8.2' });

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('Escalation code used in a catch event must be a static value');
        });


        it('should adjust (version tag, business rule task)', async function() {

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
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.6', 'desktop');

          // then
          expect(errorMessage).to.equal('A <Business Rule Task> with an expression as <Version tag> is only supported by Camunda 8.10 or newer');
        });
      });


      describe('event-based gateway target not allowed', function() {

        it('should adjust (receive task)', async function() {

          // given
          const eventBasedGateway = createElement('bpmn:EventBasedGateway', {});

          const receiveTask = createElement('bpmn:ReceiveTask', {});

          const sequenceFlow = createElement('bpmn:SequenceFlow', {
            sourceRef: eventBasedGateway,
            targetRef: receiveTask
          });

          eventBasedGateway.outgoing = [ sequenceFlow ];

          receiveTask.incoming = [ sequenceFlow ];

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/event-based-gateway-target');

          const report = await getLintError(receiveTask, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Receive Task> cannot be the target of an <Event-Based Gateway>');
        });

      });


      describe('secret expression format deprecated', function() {

        it('should adjust (correlation key)', async function() {

          // given
          const executionPlatformVersion = '8.9';

          const node = createElement('bpmn:IntermediateCatchEvent', {
            eventDefinitions: [
              createElement('bpmn:MessageEventDefinition', {
                messageRef: createElement('bpmn:Message', {
                  name: 'foo',
                  extensionElements: createElement('bpmn:ExtensionElements', {
                    values: [
                      createElement('zeebe:Subscription', {
                        correlationKey: 'secrets.'
                      })
                    ]
                  })
                })
              })
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/secrets');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('Property <correlationKey> uses deprecated secret expression format secrets.SECRET, use {{secrets.SECRET}} instead');
        });


        it('should adjust (input source)', async function() {

          // given
          const executionPlatformVersion = '8.9';

          const node = createElement('bpmn:ServiceTask', {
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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('Property <source> uses deprecated secret expression format secrets.SECRET, use {{secrets.SECRET}} instead');
        });


        it('should adjust (property value)', async function() {

          // given
          const executionPlatformVersion = '8.9';

          const node = createElement('bpmn:ServiceTask', {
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

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('Property <value> uses deprecated secret expression format secrets.SECRET, use {{secrets.SECRET}} instead');
        });


        it('should recommend camunda.secrets.SECRET from Camunda 8.10', function() {

          // given
          const report = {
            data: {
              type: ERROR_TYPES.SECRET_EXPRESSION_FORMAT_DEPRECATED,
              property: 'value',
              allowedVersion: '8.10'
            }
          };

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.10');

          // then
          expect(errorMessage).to.equal('Property <value> uses deprecated secret expression format secrets.SECRET, migrate to camunda.secrets format');
        });


        it('should not recommend camunda.secrets.SECRET below Camunda 8.10', function() {

          // given
          const report = {
            data: {
              type: ERROR_TYPES.SECRET_EXPRESSION_FORMAT_DEPRECATED,
              property: 'value',
              allowedVersion: '8.10'
            }
          };

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.9');

          // then
          expect(errorMessage).to.equal('Property <value> uses deprecated secret expression format secrets.SECRET, use {{secrets.SECRET}} instead');
        });


        it('should not throw when execution platform version is missing', function() {

          // given
          const report = {
            data: {
              type: ERROR_TYPES.SECRET_EXPRESSION_FORMAT_DEPRECATED,
              property: 'value',
              allowedVersion: '8.10'
            }
          };

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('Property <value> uses deprecated secret expression format secrets.SECRET, use {{secrets.SECRET}} instead');
        });

      });


      describe('secret expression format legacy', function() {

        it('should adjust (property value)', async function() {

          // given
          const executionPlatformVersion = '8.10';

          const node = createElement('bpmn:ServiceTask', {
            extensionElements: createElement('bpmn:ExtensionElements', {
              values: [
                createElement('zeebe:Properties', {
                  properties: [
                    createElement('zeebe:Property', {
                      value: '{{secrets.FOO}}'
                    })
                  ]
                })
              ]
            })
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/secrets');

          const report = await getLintError(node, rule, { version: executionPlatformVersion });

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', executionPlatformVersion);

          // then
          expect(errorMessage).to.equal('Property <value> uses legacy secret expression format {{secrets.SECRET}}, migrate to camunda.secrets format');
        });


        it('should adjust (report only)', function() {

          // given
          const report = {
            data: {
              type: ERROR_TYPES.SECRET_EXPRESSION_FORMAT_LEGACY,
              property: 'value'
            }
          };

          // when
          const errorMessage = getErrorMessage(report, 'Camunda Cloud', '8.10');

          // then
          expect(errorMessage).to.equal('Property <value> uses legacy secret expression format {{secrets.SECRET}}, migrate to camunda.secrets format');
        });

      });


      describe('attached to ref element type not allowed', function() {

        it('should adjust', async function() {

          const node = createElement('bpmn:BoundaryEvent', {
            attachedToRef: createElement('bpmn:UserTask'),
            cancelActivity: false,
            eventDefinitions: [
              createElement('bpmn:EscalationEventDefinition')
            ]
          });

          // when
          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/escalation-boundary-event-attached-to-ref');
          const report = await getLintError(node, rule);
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('An <Escalation Boundary Event> is not allowed on a <User Task>');
        });

      });


      describe('loop not allowed', function() {

        it('should adjust', async function() {

          // given
          const task = createElement('bpmn:Task', {
            id: 'Task_1'
          });

          const manualTask = createElement('bpmn:ManualTask', {
            id: 'ManualTask_1'
          });

          const sequenceFlow1 = createElement('bpmn:SequenceFlow', {
            id: 'SequenceFlow_1',
            sourceRef: task,
            targetRef: manualTask
          });

          const sequenceFlow2 = createElement('bpmn:SequenceFlow', {
            id: 'SequenceFlow_2',
            sourceRef: manualTask,
            targetRef: task
          });

          task.set('incoming', [ sequenceFlow2 ]);
          task.set('outgoing', [ sequenceFlow1 ]);

          manualTask.set('incoming', [ sequenceFlow1 ]);
          manualTask.set('outgoing', [ sequenceFlow2 ]);

          const process = createElement('bpmn:Process', {
            id: 'Process_1',
            isExecutable: true,
            flowElements: [
              task,
              manualTask,
              sequenceFlow1,
              sequenceFlow2
            ]
          });

          const { default: rule } = await import('bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-loop');

          const report = await getLintError(process, rule);

          // when
          const errorMessage = getErrorMessage(report);

          // then
          expect(errorMessage).to.equal('A <Process> is not allowed to contain a straight-through processing loop: <Task_1>, <ManualTask_1>');
        });

      });

    });

  });

  describe('#getExecutionPlatformLabel', function() {

    // given
    // [ executionPlatform, executionPlatformVersion, expectedLabel ]
    const labelCombinations = [
      [ 'Camunda Cloud', '1.0', 'Camunda 8 (Zeebe 1.0)' ],
      [ 'Camunda Cloud', '1.0.0', 'Camunda 8 (Zeebe 1.0)' ],
      [ 'Camunda Cloud', '1.1', 'Camunda 8 (Zeebe 1.1)' ],
      [ 'Camunda Cloud', '1.2', 'Camunda 8 (Zeebe 1.2)' ],
      [ 'Camunda Cloud', '1.3', 'Camunda 8 (Zeebe 1.3)' ],
      [ 'Camunda Cloud', '8.0', 'Camunda 8.0' ],
      [ 'Camunda Cloud', '8.1', 'Camunda 8.1' ],
      [ 'Camunda Cloud', '8.15', 'Camunda 8.15' ],
      [ 'Camunda Platform', '7.15', 'Camunda Platform 7.15' ],
      [ 'Camunda Fox', 'Foobar', 'Camunda Fox Foobar' ]
    ];

    labelCombinations.forEach(([ executionPlatform, executionPlatformVersion, expectedLabel ]) => {

      it(`should return label for ${expectedLabel}`, function() {

        // when
        const label = getExecutionPlatformLabel(executionPlatform, executionPlatformVersion);

        // then
        expect(label).to.equal(expectedLabel);

      });

    });

  });

});