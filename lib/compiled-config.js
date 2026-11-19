
const cache = {};

/**
 * A resolver that caches rules and configuration as part of the bundle,
 * making them accessible in the browser.
 *
 * @param {Object} cache
 */
function Resolver() {}

Resolver.prototype.resolveRule = function(pkg, ruleName) {

  const rule = cache[pkg + '/' + ruleName];

  if (!rule) {
    throw new Error('cannot resolve rule <' + pkg + '/' + ruleName + '>: not bundled');
  }

  return rule;
};

Resolver.prototype.resolveConfig = function(pkg, configName) {
  throw new Error(
    'cannot resolve config <' + configName + '> in <' + pkg +'>: not bundled'
  );
};

const resolver = new Resolver();

const rules = {
  "camunda-compat/ad-hoc-sub-process": "error",
  "camunda-compat/agent-fromai-contract": "error",
  "camunda-compat/agent-tool-documentation": "warn",
  "camunda-compat/agent-tool-output-key": "warn",
  "camunda-compat/before-all-execution-listener": "error",
  "camunda-compat/element-type": "error",
  "camunda-compat/cancel-execution-listener": "error",
  "camunda-compat/called-element": "error",
  "camunda-compat/collapsed-subprocess": "error",
  "camunda-compat/connector-properties": "warn",
  "camunda-compat/duplicate-execution-listener-headers": "error",
  "camunda-compat/duplicate-execution-listeners": "error",
  "camunda-compat/duplicate-task-headers": "error",
  "camunda-compat/error-reference": "error",
  "camunda-compat/escalation-boundary-event-attached-to-ref": "error",
  "camunda-compat/escalation-reference": "error",
  "camunda-compat/event-based-gateway-target": "error",
  "camunda-compat/executable-process": "error",
  "camunda-compat/execution-listener": "error",
  "camunda-compat/feel": "error",
  "camunda-compat/feel-compatibility": "error",
  "camunda-compat/history-time-to-live": "info",
  "camunda-compat/implementation": "error",
  "camunda-compat/inclusive-gateway": "error",
  "camunda-compat/link-event": "error",
  "camunda-compat/loop-characteristics": "error",
  "camunda-compat/io-mapping": "error",
  "camunda-compat/message-reference": "error",
  "camunda-compat/no-binding-type": "error",
  "camunda-compat/no-business-id": "error",
  "camunda-compat/no-before-all-execution-listener": "error",
  "camunda-compat/no-call-activity-in-case": "warn",
  "camunda-compat/no-candidate-users": "error",
  "camunda-compat/no-cancel-execution-listener": "error",
  "camunda-compat/no-case": "error",
  "camunda-compat/no-execution-listener-headers": "error",
  "camunda-compat/no-execution-listeners": "error",
  "camunda-compat/no-expression": "error",
  "camunda-compat/no-interrupting-event-subprocess": "error",
  "camunda-compat/no-job-priority-definition": "error",
  "camunda-compat/no-loop": "error",
  "camunda-compat/no-multiple-none-start-events": "error",
  "camunda-compat/no-priority-definition": "error",
  "camunda-compat/no-propagate-all-parent-variables": "error",
  "camunda-compat/no-signal-event-sub-process": "error",
  "camunda-compat/no-stage": "error",
  "camunda-compat/no-task-schedule": "error",
  "camunda-compat/no-task-listeners": "error",
  "camunda-compat/no-template": "error",
  "camunda-compat/no-version-tag": "error",
  "camunda-compat/no-zeebe-properties": "error",
  "camunda-compat/no-zeebe-user-task": "error",
  "camunda-compat/priority-definition": "error",
  "camunda-compat/zeebe-user-task": "warn",
  "camunda-compat/secrets": "warn",
  "camunda-compat/sequence-flow-condition": "error",
  "camunda-compat/signal-reference": "error",
  "camunda-compat/stage": "warn",
  "camunda-compat/start-event-form": "error",
  "camunda-compat/start-event-form-embedded": "warn",
  "camunda-compat/subscription": "error",
  "camunda-compat/task-listener": "error",
  "camunda-compat/task-schedule": "error",
  "camunda-compat/timer": "error",
  "camunda-compat/timer-past-date": "warn",
  "camunda-compat/unresolvable-secret-reference": "error",
  "camunda-compat/user-task-definition": "warn",
  "camunda-compat/user-task-form": "error",
  "camunda-compat/variable-name": "error",
  "camunda-compat/version-tag": "error",
  "camunda-compat/wait-for-completion": "error",
  "start-event-required": "error",
  "ad-hoc-sub-process": "error",
  "conditional-event": "error",
  "event-based-gateway": "error",
  "event-sub-process-typed-start-event": "error",
  "link-event": "error",
  "no-duplicate-sequence-flows": "warn",
  "sub-process-blank-start-event": "error",
  "single-blank-start-event": "error"
};

const config = {
  rules: rules
};

const moddleExtensions = {};

const bundle = {
  resolver: resolver,
  config: config,
  moddleExtensions: moddleExtensions
};

export { resolver, config, moddleExtensions };

export default bundle;

import rule_0 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/ad-hoc-sub-process';

cache['bpmnlint-plugin-camunda-compat/ad-hoc-sub-process'] = rule_0;

import rule_1 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-fromai-contract';

cache['bpmnlint-plugin-camunda-compat/agent-fromai-contract'] = rule_1;

import rule_2 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-tool-documentation';

cache['bpmnlint-plugin-camunda-compat/agent-tool-documentation'] = rule_2;

import rule_3 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/agent-tool-output-key';

cache['bpmnlint-plugin-camunda-compat/agent-tool-output-key'] = rule_3;

import rule_4 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/before-all-execution-listener';

cache['bpmnlint-plugin-camunda-compat/before-all-execution-listener'] = rule_4;

import rule_5 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/element-type';

cache['bpmnlint-plugin-camunda-compat/element-type'] = rule_5;

import rule_6 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/cancel-execution-listener';

cache['bpmnlint-plugin-camunda-compat/cancel-execution-listener'] = rule_6;

import rule_7 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/called-element';

cache['bpmnlint-plugin-camunda-compat/called-element'] = rule_7;

import rule_8 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/collapsed-subprocess';

cache['bpmnlint-plugin-camunda-compat/collapsed-subprocess'] = rule_8;

import rule_9 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/connector-properties';

cache['bpmnlint-plugin-camunda-compat/connector-properties'] = rule_9;

import rule_10 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/duplicate-execution-listener-headers';

cache['bpmnlint-plugin-camunda-compat/duplicate-execution-listener-headers'] = rule_10;

import rule_11 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/duplicate-execution-listeners';

cache['bpmnlint-plugin-camunda-compat/duplicate-execution-listeners'] = rule_11;

import rule_12 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/duplicate-task-headers';

cache['bpmnlint-plugin-camunda-compat/duplicate-task-headers'] = rule_12;

import rule_13 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/error-reference';

cache['bpmnlint-plugin-camunda-compat/error-reference'] = rule_13;

import rule_14 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/escalation-boundary-event-attached-to-ref';

cache['bpmnlint-plugin-camunda-compat/escalation-boundary-event-attached-to-ref'] = rule_14;

import rule_15 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/escalation-reference';

cache['bpmnlint-plugin-camunda-compat/escalation-reference'] = rule_15;

import rule_16 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/event-based-gateway-target';

cache['bpmnlint-plugin-camunda-compat/event-based-gateway-target'] = rule_16;

import rule_17 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/executable-process';

cache['bpmnlint-plugin-camunda-compat/executable-process'] = rule_17;

import rule_18 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/execution-listener';

cache['bpmnlint-plugin-camunda-compat/execution-listener'] = rule_18;

import rule_19 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/feel';

cache['bpmnlint-plugin-camunda-compat/feel'] = rule_19;

import rule_20 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/feel-compatibility';

cache['bpmnlint-plugin-camunda-compat/feel-compatibility'] = rule_20;

import rule_21 from 'bpmnlint-plugin-camunda-compat/rules/camunda-platform/history-time-to-live';

cache['bpmnlint-plugin-camunda-compat/history-time-to-live'] = rule_21;

import rule_22 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/implementation';

cache['bpmnlint-plugin-camunda-compat/implementation'] = rule_22;

import rule_23 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/inclusive-gateway';

cache['bpmnlint-plugin-camunda-compat/inclusive-gateway'] = rule_23;

import rule_24 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/link-event';

cache['bpmnlint-plugin-camunda-compat/link-event'] = rule_24;

import rule_25 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/loop-characteristics';

cache['bpmnlint-plugin-camunda-compat/loop-characteristics'] = rule_25;

import rule_26 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/io-mapping';

cache['bpmnlint-plugin-camunda-compat/io-mapping'] = rule_26;

import rule_27 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/message-reference';

cache['bpmnlint-plugin-camunda-compat/message-reference'] = rule_27;

import rule_28 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-binding-type';

cache['bpmnlint-plugin-camunda-compat/no-binding-type'] = rule_28;

import rule_29 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-business-id';

cache['bpmnlint-plugin-camunda-compat/no-business-id'] = rule_29;

import rule_30 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-before-all-execution-listener';

cache['bpmnlint-plugin-camunda-compat/no-before-all-execution-listener'] = rule_30;

import rule_31 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-call-activity-in-case';

cache['bpmnlint-plugin-camunda-compat/no-call-activity-in-case'] = rule_31;

import rule_32 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-candidate-users';

cache['bpmnlint-plugin-camunda-compat/no-candidate-users'] = rule_32;

import rule_33 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-cancel-execution-listener';

cache['bpmnlint-plugin-camunda-compat/no-cancel-execution-listener'] = rule_33;

import rule_34 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-case';

cache['bpmnlint-plugin-camunda-compat/no-case'] = rule_34;

import rule_35 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-execution-listener-headers';

cache['bpmnlint-plugin-camunda-compat/no-execution-listener-headers'] = rule_35;

import rule_36 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-execution-listeners';

cache['bpmnlint-plugin-camunda-compat/no-execution-listeners'] = rule_36;

import rule_37 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-expression';

cache['bpmnlint-plugin-camunda-compat/no-expression'] = rule_37;

import rule_38 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-interrupting-event-subprocess';

cache['bpmnlint-plugin-camunda-compat/no-interrupting-event-subprocess'] = rule_38;

import rule_39 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-job-priority-definition';

cache['bpmnlint-plugin-camunda-compat/no-job-priority-definition'] = rule_39;

import rule_40 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-loop';

cache['bpmnlint-plugin-camunda-compat/no-loop'] = rule_40;

import rule_41 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-multiple-none-start-events';

cache['bpmnlint-plugin-camunda-compat/no-multiple-none-start-events'] = rule_41;

import rule_42 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-priority-definition';

cache['bpmnlint-plugin-camunda-compat/no-priority-definition'] = rule_42;

import rule_43 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-propagate-all-parent-variables';

cache['bpmnlint-plugin-camunda-compat/no-propagate-all-parent-variables'] = rule_43;

import rule_44 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-signal-event-sub-process';

cache['bpmnlint-plugin-camunda-compat/no-signal-event-sub-process'] = rule_44;

import rule_45 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-stage';

cache['bpmnlint-plugin-camunda-compat/no-stage'] = rule_45;

import rule_46 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-task-schedule';

cache['bpmnlint-plugin-camunda-compat/no-task-schedule'] = rule_46;

import rule_47 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-task-listeners';

cache['bpmnlint-plugin-camunda-compat/no-task-listeners'] = rule_47;

import rule_48 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-template';

cache['bpmnlint-plugin-camunda-compat/no-template'] = rule_48;

import rule_49 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-version-tag';

cache['bpmnlint-plugin-camunda-compat/no-version-tag'] = rule_49;

import rule_50 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-zeebe-properties';

cache['bpmnlint-plugin-camunda-compat/no-zeebe-properties'] = rule_50;

import rule_51 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/no-zeebe-user-task';

cache['bpmnlint-plugin-camunda-compat/no-zeebe-user-task'] = rule_51;

import rule_52 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/priority-definition';

cache['bpmnlint-plugin-camunda-compat/priority-definition'] = rule_52;

import rule_53 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/zeebe-user-task';

cache['bpmnlint-plugin-camunda-compat/zeebe-user-task'] = rule_53;

import rule_54 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/secrets';

cache['bpmnlint-plugin-camunda-compat/secrets'] = rule_54;

import rule_55 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/sequence-flow-condition';

cache['bpmnlint-plugin-camunda-compat/sequence-flow-condition'] = rule_55;

import rule_56 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/signal-reference';

cache['bpmnlint-plugin-camunda-compat/signal-reference'] = rule_56;

import rule_57 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/stage';

cache['bpmnlint-plugin-camunda-compat/stage'] = rule_57;

import rule_58 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/start-event-form';

cache['bpmnlint-plugin-camunda-compat/start-event-form'] = rule_58;

import rule_59 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/start-event-form-embedded';

cache['bpmnlint-plugin-camunda-compat/start-event-form-embedded'] = rule_59;

import rule_60 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/subscription';

cache['bpmnlint-plugin-camunda-compat/subscription'] = rule_60;

import rule_61 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/task-listener';

cache['bpmnlint-plugin-camunda-compat/task-listener'] = rule_61;

import rule_62 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/task-schedule';

cache['bpmnlint-plugin-camunda-compat/task-schedule'] = rule_62;

import rule_63 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer';

cache['bpmnlint-plugin-camunda-compat/timer'] = rule_63;

import rule_64 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/timer-past-date';

cache['bpmnlint-plugin-camunda-compat/timer-past-date'] = rule_64;

import rule_65 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/unresolvable-secret-reference';

cache['bpmnlint-plugin-camunda-compat/unresolvable-secret-reference'] = rule_65;

import rule_66 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-definition';

cache['bpmnlint-plugin-camunda-compat/user-task-definition'] = rule_66;

import rule_67 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/user-task-form';

cache['bpmnlint-plugin-camunda-compat/user-task-form'] = rule_67;

import rule_68 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/variable-name';

cache['bpmnlint-plugin-camunda-compat/variable-name'] = rule_68;

import rule_69 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/version-tag';

cache['bpmnlint-plugin-camunda-compat/version-tag'] = rule_69;

import rule_70 from 'bpmnlint-plugin-camunda-compat/rules/camunda-cloud/wait-for-completion';

cache['bpmnlint-plugin-camunda-compat/wait-for-completion'] = rule_70;

import rule_71 from 'bpmnlint/rules/start-event-required';

cache['bpmnlint/start-event-required'] = rule_71;

import rule_72 from 'bpmnlint/rules/ad-hoc-sub-process';

cache['bpmnlint/ad-hoc-sub-process'] = rule_72;

import rule_73 from 'bpmnlint/rules/conditional-event';

cache['bpmnlint/conditional-event'] = rule_73;

import rule_74 from 'bpmnlint/rules/event-based-gateway';

cache['bpmnlint/event-based-gateway'] = rule_74;

import rule_75 from 'bpmnlint/rules/event-sub-process-typed-start-event';

cache['bpmnlint/event-sub-process-typed-start-event'] = rule_75;

import rule_76 from 'bpmnlint/rules/link-event';

cache['bpmnlint/link-event'] = rule_76;

import rule_77 from 'bpmnlint/rules/no-duplicate-sequence-flows';

cache['bpmnlint/no-duplicate-sequence-flows'] = rule_77;

import rule_78 from 'bpmnlint/rules/sub-process-blank-start-event';

cache['bpmnlint/sub-process-blank-start-event'] = rule_78;

import rule_79 from 'bpmnlint/rules/single-blank-start-event';

cache['bpmnlint/single-blank-start-event'] = rule_79;
