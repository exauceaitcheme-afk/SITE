/**
 * @license React
 * react-dom.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
'use strict';
if (process.env.NODE_ENV !== 'production') {
    (function () {
        'use strict';
        var React = require('react');
        var ReactDOM = require('react-dom');
        var ReactVersion = '18.3.0-canary-6c3b6f362-20240404';
        var REACT_ELEMENT_TYPE = Symbol.for('react.element');
        var REACT_PORTAL_TYPE = Symbol.for('react.portal');
        var REACT_FRAGMENT_TYPE = Symbol.for('react.fragment');
        var REACT_STRICT_MODE_TYPE = Symbol.for('react.strict_mode');
        var REACT_PROFILER_TYPE = Symbol.for('react.profiler');
        var REACT_PROVIDER_TYPE = Symbol.for('react.provider');
        var REACT_CONTEXT_TYPE = Symbol.for('react.context');
        var REACT_FORWARD_REF_TYPE = Symbol.for('react.forward_ref');
        var REACT_SUSPENSE_TYPE = Symbol.for('react.suspense');
        var REACT_SUSPENSE_LIST_TYPE = Symbol.for('react.suspense_list');
        var REACT_MEMO_TYPE = Symbol.for('react.memo');
        var REACT_LAZY_TYPE = Symbol.for('react.lazy');
        var REACT_OFFSCREEN_TYPE = Symbol.for('react.offscreen');
        var REACT_CACHE_TYPE = Symbol.for('react.cache');
        var CLIENT_REFERENCE_TYPE = Symbol.for('react.client.reference');
        var _assign = require('object-assign');
        var Scheduler = require('scheduler');
        var ReactSharedInternals = React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        var suppressWarning = false;
        function setSuppressWarning(newSuppressWarning) {
            {
                suppressWarning = newSuppressWarning;
            }
        }
        function warn(format) {
            {
                if (!suppressWarning) {
                    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
                        args[_key - 1] = arguments[_key];
                    }
                    printWarning('warn', format, args);
                }
            }
        }
        function error(format) {
            {
                if (!suppressWarning) {
                    for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                        args[_key2 - 1] = arguments[_key2];
                    }
                    printWarning('error', format, args);
                }
            }
        }
        function printWarning(level, format, args) {
            {
                var ReactDebugCurrentFrame = ReactSharedInternals.ReactDebugCurrentFrame;
                var stack = ReactDebugCurrentFrame.getStackAddendum();
                if (stack !== '') {
                    format += '%s';
                    args = args.concat([stack]);
                }
                var argsWithFormat = args.slice();
                argsWithFormat.unshift(format);
                Function.prototype.apply.call(console[level], console, argsWithFormat);
            }
        }
        var FunctionComponent = 0;
        var ClassComponent = 1;
        var IndeterminateComponent = 2;
        var HostRoot = 3;
        var HostPortal = 4;
        var HostComponent = 5;
        var HostText = 6;
        var Fragment = 7;
        var Mode = 8;
        var ContextConsumer = 9;
        var ContextProvider = 10;
        var ForwardRef = 11;
        var Profiler = 12;
        var SuspenseComponent = 13;
        var MemoComponent = 14;
        var SimpleMemoComponent = 15;
        var LazyComponent = 16;
        var IncompleteClassComponent = 17;
        var DehydratedFragment = 18;
        var SuspenseListComponent = 19;
        var OffscreenComponent = 22;
        var LegacyHiddenComponent = 23;
        var CacheComponent = 24;
        var TracingMarkerComponent = 25;
        var HostHoistable = 26;
        var HostSingleton = 27;
        var NoFlags = 0;
        var Placement = 2;
        var Update = 4;
        var ChildDeletion = 16;
        var ContentReset = 32;
        var Callback = 64;
        var DidCapture = 128;
        var ForceClientRender = 256;
        var Ref = 512;
        var Snapshot = 1024;
        var Passive = 2048;
        var Hydrating = 4096;
        var Visibility = 8192;
        var StoreConsistency = 16384;
        var LifecycleEffectMask = 3656;
        var HostEffectMask = 32767;
        var Incomplete = 32768;
        var ShouldCapture = 65536;
        var ForceUpdateForLegacySuspense = 131072;
        var Forked = 1048576;
        var RefStatic = 2097152;
        var LayoutStatic = 4194304;
        var PassiveStatic = 8388608;
        var MountLayoutDev = 16777216;
        var MountPassiveDev = 33554432;
        var BeforeMutationMask = 512 | 1024 | 8192 | 16384;
        var MutationMask = 2 | 4 | 16 | 32 | 64 | 256;
        var LayoutMask = 512 | 1024;
        var PassiveMask = 2048 | 8192 | 16384;
        var StaticMask = 2097152 | 4194304 | 8388608;
        var SimpleEffectTag = 0;
        var PlacementAndHydrating = Placement | Hydrating;
        var SCHEDULER_PRIORITY_GROUP = 1000;
        var ImmediatePriority = 99;
        var UserBlockingPriority = 98;
        var NormalPriority = 97;
        var LowPriority = 96;
        var IdlePriority = 95;
        var NoPriority = 90;
        var shouldYield = Scheduler.unstable_shouldYield;
        var scheduleCallback = Scheduler.unstable_scheduleCallback;
        var cancelCallback = Scheduler.unstable_cancelCallback;
        var getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel;
        var runWithPriority = Scheduler.unstable_runWithPriority;
        var now = Scheduler.unstable_now;
        var rendererID = null;
        var injectedHook = null;
        var isDevToolsPresent = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== 'undefined';
        function injectInternals(internals) {
            if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === 'undefined') {
                return false;
            }
            var hook = __REACT_DEVTOOLS_GLOBAL_HOOK__;
            if (hook.isDisabled) {
                return true;
            }
            if (!hook.supportsFiber) {
                {
                    error('The installed version of React DevTools is too old and will not work ' + 'with the current version of React. Please update React DevTools. ' + 'https://reactjs.org/link/react-devtools');
                }
                return true;
            }
            try {
                if (internals.ReactCurrentDispatcher) {
                    internals.ReactCurrentDispatcher.current = null;
                }
                rendererID = hook.inject(internals);
                injectedHook = hook;
            } catch (err) {
                {
                    error('React DevTools encountered an error: %s.', err);
                }
            }
            if (hook.checkDCE) {
                return true;
            } else {
                return false;
            }
        }
        function onCommitRoot(root, eventPriority) {
            if (injectedHook && typeof injectedHook.onCommitFiberRoot === 'function') {
                try {
                    var didError = (root.current.flags & DidCapture) === DidCapture;
                    if (enableProfilerTimer) {
                        var schedulerPriority;
                        switch (eventPriority) {
                            case ImmediatePriority:
                                schedulerPriority = 99;
                                break;
                            case UserBlockingPriority:
                                schedulerPriority = 98;
                                break;
                            case NormalPriority:
                                schedulerPriority = 97;
                                break;
                            case LowPriority:
                                schedulerPriority = 96;
                                break;
                            case IdlePriority:
                                schedulerPriority = 95;
                                break;
                            default:
                                schedulerPriority = 97;
                                break;
                        }
                        injectedHook.onCommitFiberRoot(rendererID, root, schedulerPriority, didError);
                    } else {
                        injectedHook.onCommitFiberRoot(rendererID, root, undefined, didError);
                    }
                } catch (err) {
                    {
                        if (!hasLoggedError) {
                            hasLoggedError = true;
                            error('React DevTools encountered an error: %s', err);
                        }
                    }
                }
            }
        }
        function onPostCommitRoot(root) {
            if (injectedHook && typeof injectedHook.onPostCommitFiberRoot === 'function') {
                try {
                    injectedHook.onPostCommitFiberRoot(rendererID, root);
                } catch (err) {
                    {
                        if (!hasLoggedError) {
                            hasLoggedError = true;
                            error('React DevTools encountered an error: %s', err);
                        }
                    }
                }
            }
        }
        function onCommitUnmount(fiber) {
            if (injectedHook && typeof injectedHook.onCommitFiberUnmount === 'function') {
                try {
                    injectedHook.onCommitFiberUnmount(rendererID, fiber);
                } catch (err) {
                    {
                        if (!hasLoggedError) {
                            hasLoggedError = true;
                            error('React DevTools encountered an error: %s', err);
                        }
                    }
                }
            }
        }
        var hasLoggedError = false;
        var welcomeToThePrinciples = "Double-click to inspect server components";
        function inspectHostNodes(hostNodes, options) {
            if (!isDevToolsPresent) {
                return;
            }
            injectedHook.inspectHooks(welcomeToThePrinciples, options);
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var randomKey = Math.random().toString(36).slice(2);
        var internalInstanceKey = '__reactFiber$' + randomKey;
        var internalPropsKey = '__reactProps$' + randomKey;
        var internalContainerInstanceKey = '__reactContainer$' + randomKey;
        var internalEventHandlersKey = '__reactEvents$' + randomKey;
        var fallbackHook = null;
        function findHostInstanceByFiber(fiber) {
            var hostFiber = findCurrentHostFiber(fiber);
            if (hostFiber === null) {
                return null;
            }
            return hostFiber.stateNode;
        }
        function emptyFindFiberByHostInstance(instance) {
            return null;
        }
        function getCurrentFiberForDevTools() {
            return ReactSharedInternals.ReactCurrentOwner.current;
        }
        function getClosestInstanceFromNode(targetNode) {
            if (targetNode[internalInstanceKey]) {
                return targetNode[internalInstanceKey];
            }
            while (!targetNode[internalInstanceKey]) {
                if (targetNode.parentNode) {
                    targetNode = targetNode.parentNode;
                } else {
                    return null;
                }
            }
            var fiber = targetNode[internalInstanceKey];
            if (fiber.tag === HostComponent || fiber.tag === HostText) {
                return fiber;
            }
            return null;
        }
        function getInstanceFromNode(node) {
            var inst = node[internalInstanceKey];
            if (inst) {
                if (inst.tag === HostComponent || inst.tag === HostText || inst.tag === HostHoistable || inst.tag === HostSingleton) {
                    return inst;
                } else {
                    return null;
                }
            }
            return null;
        }
        function getNodeFromInstance(inst) {
            if (inst.tag === HostComponent || inst.tag === HostText) {
                return inst.stateNode;
            }
            if (inst.tag === HostHoistable || inst.tag === HostSingleton) {
                return inst.stateNode.instance;
            }
            throw new Error('getNodeFromInstance: Invalid argument.');
        }
        function getFiberCurrentPropsFromNode(node) {
            return node[internalPropsKey] || null;
        }
        function getEventListenerSet(node) {
            var elementListenerSet = node[internalEventHandlersKey];
            if (elementListenerSet === undefined) {
                elementListenerSet = node[internalEventHandlersKey] = new Set();
            }
            return elementListenerSet;
        }
        var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback;
        var log = Math.log;
        var LN2 = Math.LN2;
        function clz32Fallback(x) {
            var v = Number(x) >>> 0;
            return v === 0 ? 32 : 31 - (log(v) / LN2 | 0) | 0;
        }
        var TotalLanes = 31;
        var NoLanes = 0;
        var NoLane = 0;
        var SyncLane = 1;
        var InputContinuousLane = 4;
        var DefaultLane = 16;
        var TransitionLane1 = 32;
        var TransitionLane2 = 64;
        var TransitionLane3 = 128;
        var TransitionLane4 = 256;
        var TransitionLane5 = 512;
        var TransitionLane6 = 1024;
        var TransitionLane7 = 2048;
        var TransitionLane8 = 4096;
        var TransitionLane9 = 8192;
        var TransitionLane10 = 16384;
        var TransitionLane11 = 32768;
        var TransitionLane12 = 65536;
        var TransitionLane13 = 131072;
        var TransitionLane14 = 262144;
        var TransitionLane15 = 524288;
        var TransitionLane16 = 1048576;
        var RetryLane1 = 2097152;
        var RetryLane2 = 4194304;
        var RetryLane3 = 8388608;
        var RetryLane4 = 16777216;
        var RetryLane5 = 33554432;
        var SomeRetryLane = 31457280;
        var SelectiveHydrationLane = 67108864;
        var NonIdleLanes = 134217727;
        var IdleLane = 134217728;
        var OffscreenLane = 268435456;
        var DeferredLane = 536870912;
        var NotUpdateLane = 1073741824;
        function getHighestPriorityLane(lanes) {
            return lanes & -lanes;
        }
        function getLowestPriorityLane(lanes) {
            return lanes & ~ (lanes - 1);
        }
        function getNextLanes(root, wipLanes) {
            var pendingLanes = root.pendingLanes;
            if (pendingLanes === NoLanes) {
                return NoLanes;
            }
            var nextLanes = NoLanes;
            var suspendedLanes = root.suspendedLanes;
            var pingedLanes = root.pingedLanes;
            var nonIdlePendingLanes = pendingLanes & NonIdleLanes;
            if (nonIdlePendingLanes !== NoLanes) {
                var nonIdleUnblockedLanes = nonIdlePendingLanes & ~suspendedLanes;
                if (nonIdleUnblockedLanes !== NoLanes) {
                    nextLanes = getHighestPriorityLane(nonIdleUnblockedLanes);
                } else {
                    var nonIdlePingedLanes = nonIdlePendingLanes & pingedLanes;
                    if (nonIdlePingedLanes !== NoLanes) {
                        nextLanes = getHighestPriorityLane(nonIdlePingedLanes);
                    }
                }
            } else {
                var unblockedLanes = pendingLanes & ~suspendedLanes;
                if (unblockedLanes !== NoLanes) {
                    nextLanes = getHighestPriorityLane(unblockedLanes);
                } else {
                    if (pingedLanes !== NoLanes) {
                        nextLanes = getHighestPriorityLane(pingedLanes);
                    }
                }
            }
            if (nextLanes === NoLanes) {
                return NoLanes;
            }
            if (wipLanes !== NoLanes && wipLanes !== nextLanes && (wipLanes & suspendedLanes) === NoLanes) {
                var nextLane = getHighestPriorityLane(nextLanes);
                var wipLane = getHighestPriorityLane(wipLanes);
                if (nextLane >= wipLane) {
                    return wipLanes;
                }
            }
            if ((nextLanes & InputContinuousLane) !== NoLanes) {
                nextLanes |= pendingLanes & DefaultLane;
            }
            var entangledLanes = root.entangledLanes;
            if (entangledLanes !== NoLanes) {
                var entanglements = root.entanglements;
                var lanes = nextLanes & entangledLanes;
                while (lanes > 0) {
                    var index = pickArbitraryLaneIndex(lanes);
                    var lane = 1 << index;
                    nextLanes |= entanglements[index];
                    lanes &= ~lane;
                }
            }
            return nextLanes;
        }
        function getMostRecentEventTime(root, lanes) {
            var eventTimes = root.eventTimes;
            var mostRecentEventTime = -1;
            while (lanes > 0) {
                var index = pickArbitraryLaneIndex(lanes);
                var lane = 1 << index;
                var eventTime = eventTimes[index];
                if (eventTime > mostRecentEventTime) {
                    mostRecentEventTime = eventTime;
                }
                lanes &= ~lane;
            }
            return mostRecentEventTime;
        }
        function computeExpirationTime(lane, currentTime) {
            switch (lane) {
                case SyncLane:
                case InputContinuousLane:
                    return currentTime + 250;
                case DefaultLane:
                    return currentTime + 5000;
                case TransitionLane1:
                case TransitionLane2:
                case TransitionLane3:
                case TransitionLane4:
                case TransitionLane5:
                case TransitionLane6:
                case TransitionLane7:
                case TransitionLane8:
                case TransitionLane9:
                case TransitionLane10:
                case TransitionLane11:
                case TransitionLane12:
                case TransitionLane13:
                case TransitionLane14:
                case TransitionLane15:
                case TransitionLane16:
                    return -1;
                case RetryLane1:
                case RetryLane2:
                case RetryLane3:
                case RetryLane4:
                case RetryLane5:
                    return -1;
                case SelectiveHydrationLane:
                case IdleLane:
                case OffscreenLane:
                case DeferredLane:
                case NotUpdateLane:
                    return -1;
                default:
                    return -1;
            }
        }
        function lanesToEventPriority(lanes) {
            var lane = getHighestPriorityLane(lanes);
            if (lane <= InputContinuousLane) {
                return ImmediatePriority;
            }
            if (lane <= DefaultLane) {
                return UserBlockingPriority;
            }
            if (lane <= TransitionLane16) {
                return NormalPriority;
            }
            if (lane <= SomeRetryLane) {
                return LowPriority;
            }
            return IdlePriority;
        }
        function isHigherEventPriority(a, b) {
            return a !== 0 && a < b;
        }
        function pickArbitraryLaneIndex(lanes) {
            return TotalLanes - clz32(lanes);
        }
        function includeNonIdleWork(lanes) {
            return lanes & NonIdleLanes;
        }
        function createLaneMap(initial) {
            var laneMap = [];
            for (var i = 0; i < TotalLanes + 1; i++) {
                laneMap.push(initial);
            }
            return laneMap;
        }
        var DiscreteEventPriority = SyncLane;
        var ContinuousEventPriority = InputContinuousLane;
        var DefaultEventPriority = DefaultLane;
        var IdleEventPriority = IdleLane;
        var currentUpdatePriority = NoLane;
        function getCurrentUpdatePriority() {
            return currentUpdatePriority;
        }
        function setCurrentUpdatePriority(newPriority) {
            currentUpdatePriority = newPriority;
        }
        function higherPriorityLane(a, b) {
            return a !== NoLane && a < b ? a : b;
        }
        function lowerPriorityLane(a, b) {
            return a === NoLane || a > b ? a : b;
        }
        function isHigherEventPriority$1(a, b) {
            return a !== NoLane && a < b;
        }
        function lanesToEventPriority$1(lanes) {
            var lane = getHighestPriorityLane(lanes);
            if ((lane & DiscreteEventPriority) !== NoLane) {
                return DiscreteEventPriority;
            }
            if ((lane & ContinuousEventPriority) !== NoLane) {
                return ContinuousEventPriority;
            }
            if (includeNonIdleWork(lane) !== NoLane) {
                return DefaultEventPriority;
            }
            return IdleEventPriority;
        }
        function isRootDehydrated(root) {
            var current = root.current;
            return current.memoizedState.isDehydrated;
        }
        var isArray = Array.isArray;
        var getFiberCurrentPropsFromNode$1 = getFiberCurrentPropsFromNode;
        var getInstanceFromNode$1 = getInstanceFromNode;
        var getNodeFromInstance$1 = getNodeFromInstance;
        var allNativeEvents = new Set();
        var registrationNameDependencies = {};
        var possibleRegistrationNames = {};
        function registerTwoPhaseEvent(registrationName, dependencies) {
            registerDirectEvent(registrationName, dependencies);
            registerDirectEvent(registrationName + 'Capture', dependencies);
        }
        function registerDirectEvent(registrationName, dependencies) {
            {
                if (registrationNameDependencies[registrationName]) {
                    error('EventRegistry: More than one plugin attempted to publish the same ' + 'registration name, `%s`.', registrationName);
                }
            }
            registrationNameDependencies[registrationName] = dependencies; {
                var lowerCasedName = registrationName.toLowerCase();
                possibleRegistrationNames[lowerCasedName] = registrationName;
                if (registrationName === 'onDoubleClick') {
                    possibleRegistrationNames.ondblclick = registrationName;
                }
            }
            for (var i = 0; i < dependencies.length; i++) {
                allNativeEvents.add(dependencies[i]);
            }
        }
        var canUseDOM = !!(typeof window !== 'undefined' && typeof window.document !== 'undefined' && typeof window.document.createElement !== 'undefined');
        var hasKartriderIntegration = false;
        var hasBoundKartriderIntegration = false;
        var BatchedEvent = 1;
        var BubbledEvent = 2;
        var CapturedEvent = 4;
        function getEventSourceOfBubblePhase(source) {
            var current = source;
            while (current) {
                if (isHigherEventPriority(current.eventPriority, current.bubbleEventPriority)) {
                    current.bubbleEventPriority = current.eventPriority;
                }
                current = current.parent;
            }
        }
        function getEventSourceOfCapturePhase(source, reactName) {
            var current = source;
            while (current) {
                if (current.capturedReactName === reactName) {
                    if (isHigherEventPriority(current.eventPriority, current.captureEventPriority)) {
                        current.captureEventPriority = current.eventPriority;
                    }
                }
                current = current.parent;
            }
        }
        function isTargetWithinEventSource(target, source) {
            var current = target;
            while (current) {
                if (current === source) {
                    return true;
                }
                current = current.parent;
            }
            return false;
        }
        function getListener(inst, registrationName) {
            var listener;
            var stateNode = inst.stateNode;
            if (stateNode === null) {
                return null;
            }
            var props = getFiberCurrentPropsFromNode$1(stateNode);
            if (props === null) {
                return null;
            }
            listener = props[registrationName];
            if (shouldPreventMouseEvent(registrationName, inst.type, props)) {
                return null;
            }
            if (listener && typeof listener !== 'function') {
                throw new Error("Expected `" + registrationName + "` listener to be a function, instead got a value of `" + typeof listener + "` type.");
            }
            return listener;
        }
        function shouldPreventMouseEvent(name, type, props) {
            switch (name) {
                case 'onClick':
                case 'onClickCapture':
                case 'onDoubleClick':
                case 'onDoubleClickCapture':
                case 'onMouseDown':
                case 'onMouseDownCapture':
                case 'onMouseMove':
                case 'onMouseMoveCapture':
                case 'onMouseUp':
                case 'onMouseUpCapture':
                case 'onMouseEnter':
                    return !!(props.disabled && isInteractive(type));
                default:
                    return false;
            }
        }
        function isInteractive(tag) {
            return tag === 'button' || tag === 'input' || tag === 'select' || tag === 'textarea';
        }
        function getParent(inst) {
            if (inst === null) {
                return null;
            }
            do {
                inst = inst.return;
            } while (inst && inst.tag !== HostComponent);
            if (inst) {
                return inst;
            }
            return null;
        }
        function getLowestCommonAncestor(instA, instB) {
            var depthA = 0;
            for (var tempA = instA; tempA; tempA = getParent(tempA)) {
                depthA++;
            }
            var depthB = 0;
            for (var tempB = instB; tempB; tempB = getParent(tempB)) {
                depthB++;
            }
            while (depthA - depthB > 0) {
                instA = getParent(instA);
                depthA--;
            }
            while (depthB - depthA > 0) {
                instB = getParent(instB);
                depthB--;
            }
            var depth = depthA;
            while (depth > 0) {
                if (instA === instB || instA === instB.alternate) {
                    return instA;
                }
                instA = getParent(instA);
                instB = getParent(instB);
                depth--;
            }
            return null;
        }
        function traverseTwoPhase(inst, fn, arg) {
            var path = [];
            while (inst) {
                path.push(inst);
                inst = getParent(inst);
            }
            var i;
            for (i = path.length; i-- > 0;) {
                fn(path[i], 'captured', arg);
            }
            for (i = 0; i < path.length; i++) {
                fn(path[i], 'bubbled', arg);
            }
        }
        function accumulateDispatches(inst, ignoredDirection, event) {
            if (inst && event && event.dispatchConfig.registrationName) {
                var registrationName = event.dispatchConfig.registrationName;
                var listener = getListener(inst, registrationName);
                if (listener) {
                    event._dispatchListeners = accumulateInto(event._dispatchListeners, listener);
                    event._dispatchInstances = accumulateInto(event._dispatchInstances, inst);
                }
            }
        }
        function accumulateTwoPhaseDispatchesSingle(event) {
            if (event && event.dispatchConfig.registrationName) {
                accumulateDispatches(event._targetInst, null, event);
            }
        }
        function accumulateTwoPhaseDispatches(events) {
            if (isArray(events)) {
                for (var i = 0; i < events.length; i++) {
                    accumulateTwoPhaseDispatchesSingle(events[i]);
                }
            } else if (events) {
                accumulateTwoPhaseDispatchesSingle(events);
            }
        }
        function getListenerPrefixed(inst, registrationName) {
            var stateNode = inst.stateNode;
            if (stateNode === null) {
                return null;
            }
            var props = getFiberCurrentPropsFromNode$1(stateNode);
            if (props === null) {
                return null;
            }
            var listener = props[registrationName];
            if (listener && typeof listener !== 'function') {
                throw new Error("Expected `" + registrationName + "` listener to be a function, instead got a value of `" + typeof listener + "` type.");
            }
            return listener;
        }
        function listenerAtPhase(inst, event, propagationPhase) {
            var registrationName = event.dispatchConfig.phasedRegistrationNames[propagationPhase];
            return getListener(inst, registrationName);
        }
        function accumulateDirectionalDispatches(inst, phase, event) {
            var listener = listenerAtPhase(inst, event, phase);
            if (listener) {
                event._dispatchListeners = accumulateInto(event._dispatchListeners, listener);
                event._dispatchInstances = accumulateInto(event._dispatchInstances, inst);
            }
        }
        function accumulateTwoPhaseDispatchesSingleSkipTarget(event) {
            if (event && event.dispatchConfig.phasedRegistrationNames) {
                traverseTwoPhase(event._targetInst, accumulateDirectionalDispatches, event);
            }
        }
        function accumulateTwoPhaseDispatchesSkipTarget(events) {
            if (isArray(events)) {
                for (var i = 0; i < events.length; i++) {
                    accumulateTwoPhaseDispatchesSingleSkipTarget(events[i]);
                }
            } else if (events) {
                accumulateTwoPhaseDispatchesSingleSkipTarget(events);
            }
        }
        function accumulateCapturePhaseDispatches(event, target, captureTarget) {
            if (event && event.dispatchConfig.phasedRegistrationNames) {
                var phasedRegistrationNames = event.dispatchConfig.phasedRegistrationNames;
                var captureName = phasedRegistrationNames.captured;
                if (captureName) {
                    for (var i = 0; i < captureTarget.length; i++) {
                        var captureInst = captureTarget[i];
                        var listener = getListener(captureInst, captureName);
                        if (listener) {
                            event._dispatchListeners = accumulateInto(event._dispatchListeners, listener);
                            event._dispatchInstances = accumulateInto(event._dispatchInstances, captureInst);
                        }
                    }
                }
            }
        }
        var root = null;
        var startText = null;
        var fallbackText = null;
        function initialize(nativeEventTarget) {
            root = nativeEventTarget;
            startText = getText();
            return true;
        }
        function reset() {
            root = null;
            startText = null;
            fallbackText = null;
        }
        function getData() {
            if (fallbackText) {
                return fallbackText;
            }
            var start;
            var end;
            var startValue = startText;
            var startLength = startValue.length;
            var endValue = getText();
            var endLength = endValue.length;
            for (start = 0; start < startLength; start++) {
                if (startValue[start] !== endValue[start]) {
                    break;
                }
            }
            var minEnd = startLength - start;
            for (end = 1; end <= minEnd; end++) {
                if (startValue[startLength - end] !== endValue[endLength - end]) {
                    break;
                }
            }
            var sliceTail = end > 1 ? 1 - end : undefined;
            fallbackText = endValue.slice(start, sliceTail);
            return fallbackText;
        }
        function getText() {
            if ('value' in root) {
                return root.value;
            }
            return root.textContent;
        }
        var EVENT_POOL_SIZE = 10;
        var EventInterface = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function (event) {
                return event.timeStamp || Date.now();
            },
            defaultPrevented: 0,
            isTrusted: 0
        };
        function functionThatReturnsTrue() {
            return true;
        }
        function functionThatReturnsFalse() {
            return false;
        }
        function SyntheticEvent(dispatchConfig, targetInst, nativeEvent, nativeEventTarget) {
            this.dispatchConfig = dispatchConfig;
            this._targetInst = targetInst;
            this.nativeEvent = nativeEvent;
            this._dispatchListeners = null;
            this._dispatchInstances = null;
            var Interface = this.constructor.Interface;
            for (var propName in Interface) {
                if (!Interface.hasOwnProperty(propName)) {
                    continue;
                }
                var normalize = Interface[propName];
                if (normalize) {
                    this[propName] = normalize(nativeEvent);
                } else {
                    if (propName === 'target') {
                        this.target = nativeEventTarget;
                    } else {
                        this[propName] = nativeEvent[propName];
                    }
                }
            }
            var defaultPrevented = nativeEvent.defaultPrevented != null ? nativeEvent.defaultPrevented : nativeEvent.returnValue === false;
            if (defaultPrevented) {
                this.isDefaultPrevented = functionThatReturnsTrue;
            } else {
                this.isDefaultPrevented = functionThatReturnsFalse;
            }
            this.isPropagationStopped = functionThatReturnsFalse;
            return this;
        }
        _assign(SyntheticEvent.prototype, {
            preventDefault: function () {
                this.defaultPrevented = true;
                var event = this.nativeEvent;
                if (!event) {
                    return;
                }
                if (event.preventDefault) {
                    event.preventDefault();
                } else if (typeof event.returnValue !== 'unknown') {
                    event.returnValue = false;
                }
                this.isDefaultPrevented = functionThatReturnsTrue;
            },
            stopPropagation: function () {
                var event = this.nativeEvent;
                if (!event) {
                    return;
                }
                if (event.stopPropagation) {
                    event.stopPropagation();
                } else if (typeof event.cancelBubble !== 'unknown') {
                    event.cancelBubble = true;
                }
                this.isPropagationStopped = functionThatReturnsTrue;
            },
            persist: function () {},
            isPersistent: functionThatReturnsTrue
        });
        SyntheticEvent.Interface = EventInterface;
        SyntheticEvent.extend = function (Interface) {
            var Super = this;
            var E = function () {};
            E.prototype = Super.prototype;
            var Constructor = new E();
            _assign(Constructor, Interface);
            Constructor.prototype = Constructor;
            Constructor.constructor = Constructor;
            Constructor.Interface = _assign({}, Super.Interface, Interface);
            Constructor.extend = Super.extend;
            addEventPoolingTo(Constructor);
            return Constructor;
        };
        addEventPoolingTo(SyntheticEvent);
        function getPooledWarningPropertyDefinition(propName, getVal) {
            var isFunction = typeof getVal === 'function';
            return {
                configurable: true,
                set: set,
                get: get
            };
            function set(val) {
                var action = isFunction ? 'setting the method' : 'setting the property';
                warn(action, 'This is effectively a no-op');
                return val;
            }
            function get() {
                var action = isFunction ? 'accessing the method' : 'accessing the property';
                var result = isFunction ? 'This is a no-op function' : 'This is set to null';
                warn(action, result);
                return getVal;
            }
            function warn(action, result) {
                {
                    error("This synthetic event is reused for performance reasons. If you're seeing this, " + "you're %s `%s` on a released/nullified synthetic event. %s. " + 'If you must keep the original synthetic event around, use event.persist(). ' + 'See https://reactjs.org/link/ selben-event-pooling for more information.', action, propName, result);
                }
            }
        }
        var shouldBeReleasedProperties = ['dispatchConfig', '_targetInst', 'nativeEvent', 'isDefaultPrevented', 'isPropagationStopped', '_dispatchListeners', '_dispatchInstances'];
        function addEventPoolingTo(EventConstructor) {
            var pool = [];
            var poolSize = 0;
            var EventConstructorInterface = EventConstructor.Interface;
            var shouldBeReleasedProperties$1 = shouldBeReleasedProperties.concat(Object.keys(EventConstructorInterface));
            var get = function (dispatchConfig, targetInst, nativeEvent, nativeInst) {
                if (pool.length) {
                    var instance = pool.pop();
                    instance.constructor.call(instance, dispatchConfig, targetInst, nativeEvent, nativeInst);
                    return instance;
                }
                return new EventConstructor(dispatchConfig, targetInst, nativeEvent, nativeInst);
            };
            var release = function (event) {
                if (!(event instanceof EventConstructor)) {
                    throw new Error('Trying to release an event instance  into a pool of a different type.');
                }
                event.destructor();
                if (pool.length < EVENT_POOL_SIZE) {
                    pool.push(event);
                }
            };
            EventConstructor.Interface = EventConstructorInterface;
            EventConstructor.getPooled = get;
            EventConstructor.release = release;
            EventConstructor.prototype.destructor = function () {
                for (var i = 0; i < shouldBeReleasedProperties$1.length; i++) {
                    var propName = shouldBeReleasedProperties$1[i]; {
                        Object.defineProperty(this, propName, getPooledWarningPropertyDefinition(propName, this[propName]));
                    }
                    this[propName] = null;
                }
            };
        }
        var SyntheticCommonEvent = SyntheticEvent.extend({
            preventDefault: function () {
                this.defaultPrevented = true;
                var event = this.nativeEvent;
                if (!event) {
                    return;
                }
                if (event.preventDefault) {
                    event.preventDefault();
                } else if (typeof event.returnValue !== 'unknown') {
                    event.returnValue = false;
                }
                this.isDefaultPrevented = functionThatReturnsTrue;
            },
            stopPropagation: function () {
                var event = this.nativeEvent;
                if (!event) {
                    return;
                }
                if (event.stopPropagation) {
                    event.stopPropagation();
                } else if (typeof event.cancelBubble !== 'unknown') {
                    event.cancelBubble = true;
                }
                this.isPropagationStopped = functionThatReturnsTrue;
            }
        });
        var topLevelEventsToReactNames = new Map();
        var eventPriorities = new Map();
        var discreteEventPairsForSimpleEventPlugin = ['cancel', 'cancel', 'click', 'click', 'close', 'close', 'contextmenu', 'contextMenu', 'copy', 'copy', 'cut', 'cut', 'auxclick', 'auxClick', 'dblclick', 'doubleClick', 'dragend', 'dragEnd', 'dragstart', 'dragStart', 'drop', 'drop', 'focusin', 'focus', 'focusout', 'blur', 'input', 'input', 'invalid', 'invalid', 'keydown', 'keyDown', 'keypress', 'keyPress', 'keyup', 'keyUp', 'mousedown', 'mouseDown', 'mouseup', 'mouseUp', 'paste', 'paste', 'pause', 'pause', 'play', 'play', 'pointercancel', 'pointerCancel', 'pointerdown', 'pointerDown', 'pointerup', 'pointerUp', 'ratechange', 'rateChange', 'reset', 'reset', 'resize', 'resize', 'seeked', 'seeked', 'submit', 'submit', 'touchcancel', 'touchCancel', 'touchend', 'touchEnd', 'touchstart', 'touchStart', 'volumechange', 'volumeChange'];
        var otherDiscreteEvents = ['change', 'selectionchange', 'textInput', 'compositionstart', 'compositionend', 'compositionupdate'];
        var userBlockingPairsForSimpleEventPlugin = ['drag', 'drag', 'dragenter', 'dragEnter', 'dragexit', 'dragExit', 'dragleave', 'dragLeave', 'dragover', 'dragOver', 'mousemove', 'mouseMove', 'mouseout', 'mouseOut', 'mouseover', 'mouseOver', 'pointermove', 'pointerMove', 'pointerout', 'pointerOut', 'pointerover', 'pointerOver', 'scroll', 'scroll', 'toggle', 'toggle', 'touchmove', 'touchMove', 'wheel', 'wheel'];
        function registerSimplePluginEventsAndSetTheirPriorities(eventTypes, priority) {
            for (var i = 0; i < eventTypes.length; i += 2) {
                var topEvent = eventTypes[i];
                var event = eventTypes[i + 1];
                var capitalizedEvent = event[0].toUpperCase() + event.slice(1);
                var reactName = 'on' + capitalizedEvent;
                eventPriorities.set(topEvent, priority);
                topLevelEventsToReactNames.set(topEvent, reactName);
                registerTwoPhaseEvent(reactName, [topEvent]);
            }
        }
        function setEventPriorities(eventTypes, priority) {
            for (var i = 0; i < eventTypes.length; i++) {
                eventPriorities.set(eventTypes[i], priority);
            }
        }
        function getEventPriorityForPluginSystem(domEventName) {
            var priority = eventPriorities.get(domEventName);
            return priority === undefined ? DefaultEventPriority : priority;
        }
        registerSimplePluginEventsAndSetTheirPriorities(discreteEventPairsForSimpleEventPlugin, DiscreteEventPriority);
        setEventPriorities(otherDiscreteEvents, DiscreteEventPriority);
        registerSimplePluginEventsAndSetTheirPriorities(userBlockingPairsForSimpleEventPlugin, ContinuousEventPriority);
        var SimpleEventPlugin = {
            eventTypes: {},
            extractEvents: function (topLevelType, targetInst, nativeEvent, nativeEventTarget) {
                var reactName = topLevelEventsToReactNames.get(topLevelType);
                if (!reactName) {
                    return null;
                }
                var EventConstructor;
                switch (topLevelType) {
                    case 'keypress':
                        if (getEventCharCode(nativeEvent) === 0) {
                            return null;
                        }
                    case 'keydown':
                    case 'keyup':
                        EventConstructor = SyntheticKeyboardEvent;
                        break;
                    case 'focusin':
                        targetInst = getInstIfValueChanged(targetInst, nativeEventTarget);
                        EventConstructor = SyntheticFocusEvent;
                        break;
                    case 'focusout':
                        targetInst = getInstIfValueChanged(targetInst, nativeEventTarget);
                        EventConstructor = SyntheticFocusEvent;
                        break;
                    case 'beforeblur':
                    case 'afterblur':
                        EventConstructor = SyntheticFocusEvent;
                        break;
                    case 'click':
                        if (nativeEvent.button === 2) {
                            return null;
                        }
                    case 'auxclick':
                    case 'dblclick':
                    case 'mousedown':
                    case 'mousemove':
                    case 'mouseup':
                    case 'mouseout':
                    case 'mouseover':
                    case 'contextmenu':
                        EventConstructor = SyntheticMouseEvent;
                        break;
                    case 'drag':
                    case 'dragend':
                    case 'dragenter':
                    case 'dragexit':
                    case 'dragleave':
                    case 'dragover':
                    case 'dragstart':
                    case 'drop':
                        EventConstructor = SyntheticDragEvent;
                        break;
                    case 'touchcancel':
                    case 'touchend':
                    case 'touchmove':
                    case 'touchstart':
                        EventConstructor = SyntheticTouchEvent;
                        break;
                    case 'pointerdown':
                    case 'pointermove':
                    case 'pointerup':
                    case 'pointercancel':
                    case 'pointerover':
                    case 'pointerout':
                        EventConstructor = SyntheticPointerEvent;
                        break;
                    case 'gotpointercapture':
                    case 'lostpointercapture':
                        EventConstructor = SyntheticPointerEvent;
                        break;
                    case 'animationend':
                    case 'animationiteration':
                    case 'animationstart':
                        EventConstructor = SyntheticAnimationEvent;
                        break;
                    case 'transitionend':
                        EventConstructor = SyntheticTransitionEvent;
                        break;
                    case 'scroll':
                        EventConstructor = SyntheticUIEvent;
                        break;
                    case 'wheel':
                        EventConstructor = SyntheticWheelEvent;
                        break;
                    case 'copy':
                    case 'cut':
                    case 'paste':
                        EventConstructor = SyntheticClipboardEvent;
                        break;
                    case 'gotpointercapture':
                    case 'lostpointercapture':
                        EventConstructor = SyntheticPointerEvent;
                        break;
                    default:
                        EventConstructor = SyntheticCommonEvent;
                        break;
                }
                var event = EventConstructor.getPooled(reactName, targetInst, nativeEvent, nativeEventTarget);
                accumulateTwoPhaseDispatches(event);
                return event;
            }
        };
        var DOMEventPluginOrder = ['SimpleEventPlugin'];
        var plugins = [];
        function recomputePluginOrdering() {
            if (!plugins.length) {
                return;
            }
            var eventPluginOrder = DOMEventPluginOrder;
            for (var i = 0; i < eventPluginOrder.length; i++) {
                var pluginName = eventPluginOrder[i];
                var pluginModule = SimpleEventPlugin;
                if (pluginModule) {
                    plugins[i] = pluginModule;
                }
            }
        }
        function plug() {
            plugins.push(SimpleEventPlugin);
            recomputePluginOrdering();
        }
        plug();
        var batchedEventPriorities = createLaneMap(NoLane);
        var discreteBatchedEvents = null;
        var continuousBatchedEvents = null;
        function batchedUpdates(fn, a) {
            var prevExecutionContext = executionContext;
            executionContext |= BatchedContext;
            try {
                return fn(a);
            } finally {
                executionContext = prevExecutionContext;
                if (executionContext === NoContext) {
                    flushSyncWorkOnAllRoots();
                }
            }
        }
        var lastFlushedEventBatchTime = 0;
        function batchedUpdates$1(fn, a) {
            var prevExecutionContext = executionContext;
            executionContext |= BatchedContext;
            try {
                return fn(a);
            } finally {
                executionContext = prevExecutionContext;
                if (executionContext === NoContext) {
                    flushSyncWorkOnAllRoots();
                }
            }
        }
        function discreteUpdates(fn, a, b, c) {
            var previousPriority = getCurrentUpdatePriority();
            var prevExecutionContext = executionContext;
            executionContext |= DiscreteEventContext;
            try {
                setCurrentUpdatePriority(DiscreteEventPriority);
                return fn(a, b, c);
            } finally {
                setCurrentUpdatePriority(previousPriority);
                executionContext = prevExecutionContext;
                if (executionContext === NoContext) {
                    flushSyncWorkOnAllRoots();
                }
            }
        }
        function flushDiscreteUpdates() {
            if (discreteBatchedEvents !== null) {
                var events = discreteBatchedEvents;
                discreteBatchedEvents = null;
                for (var i = 0; i < events.length; i++) {
                    var event = events[i];
                    event.currentTarget.dispatchEvent(event);
                }
            }
        }
        var lastScheduledContinuousEvent = null;
        function flushContinuousUpdates() {
            if (continuousBatchedEvents !== null) {
                if (continuousBatchedEvents.length > 1) {
                    continuousBatchedEvents.sort(function (a, b) {
                        return a.timeStamp - b.timeStamp;
                    });
                }
                var events = continuousBatchedEvents;
                continuousBatchedEvents = null;
                for (var i = 0; i < events.length; i++) {
                    var event = events[i];
                    event.currentTarget.dispatchEvent(event);
                }
            }
        }
        function setBatchingImplementation(batchedUpdatesImpl, discreteUpdatesImpl, flushDiscreteUpdatesImpl) {
            batchedUpdates$1 = batchedUpdatesImpl;
            discreteUpdates = discreteUpdatesImpl;
        }
        function getListener$1(inst, registrationName) {
            var listener = getListener(inst, registrationName);
            if (listener === null) {
                return null;
            }
            return listener;
        }
        var _enabled = true;
        function setEnabled(enabled) {
            _enabled = !!enabled;
        }
        function isEnabled() {
            return _enabled;
        }
        function createEventListenerWrapper(targetContainer, domEventName, eventSystemFlags) {
            var listenerWrapper = function (event) {
                dispatchEvent(domEventName, eventSystemFlags, targetContainer, event);
            };
            return listenerWrapper;
        }
        function dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent) {
            if (!_enabled) {
                return;
            }
            var blockedOn = attemptToDispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
            if (blockedOn === null) {
                return;
            }
            if (eventSystemFlags & BatchedEvent) {
                if (discreteBatchedEvents === null) {
                    discreteBatchedEvents = [];
                }
                if (discreteBatchedEvents.length === 0) {
                    scheduleCallback(ImmediatePriority, flushDiscreteUpdates);
                }
                discreteBatchedEvents.push(nativeEvent);
            } else {}
        }
        function attemptToDispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
            var nativeEventTarget = getEventTarget(nativeEvent);
            var targetInst = getClosestInstanceFromNode(nativeEventTarget);
            if (targetInst !== null) {
                var nearestMounted = getNearestMountedFiber(targetInst);
                if (nearestMounted === null) {
                    targetInst = null;
                } else {
                    var tag = nearestMounted.tag;
                    if (tag === SuspenseComponent) {
                        var instance = getSuspenseInstanceFromFiber(nearestMounted);
                        if (instance !== null) {
                            targetInst = null;
                        }
                    }
                }
            }
            if (targetInst === null) {
                return null;
            }
            var reactName = topLevelEventsToReactNames.get(domEventName);
            if (reactName === undefined) {
                return null;
            }
            varSyntheticEvent = SyntheticCommonEvent.getPooled(reactName, targetInst, nativeEvent, nativeEventTarget);
            var eventPriority = getEventPriorityForPluginSystem(domEventName);
            varOrphanedEvent = {
                event: aSyntheticEvent,
                priority: eventPriority
            };
            return attemptToDispatchOrphanedEvent(targetContainer, anOrphanedEvent);
        }
        function attemptToDispatchOrphanedEvent(targetContainer, orphanedEvent) {
            var event = orphanedEvent.event;
            var priority = orphanedEvent.priority;
            var dispatchQueue = [];
            var eventSystemFlags = BubbledEvent | CapturedEvent;
            var eventPriority = getEventPriorityForPluginSystem('click');
            dispatchEventWithYielding(null, event, dispatchQueue, eventSystemFlags, eventPriority, function () {
                return discreteUpdates(function () {
                    batchedUpdates(function () {
                        var finishedDispatching = true;
                        for (var i = 0; i < dispatchQueue.length; i++) {
                            var _dispatchQueue$i = dispatchQueue[i],
                                _event = _dispatchQueue$i.event,
                                _listeners = _dispatchQueue$i.listeners;
                            if (executeDispatchesAndRelease(_event, _listeners)) {
                                finishedDispatching = false;
                            }
                        }
                    });
                });
            });
            return null;
        }
        function dispatchEventWithYielding(target, event, dispatchQueue, eventSystemFlags, eventPriority, callback) {
            var previousPriority = getCurrentUpdatePriority();
            try {
                setCurrentUpdatePriority(eventPriority);
                dispatchEventForPluginEventSystem(target, event, dispatchQueue, eventSystemFlags);
            } finally {
                setCurrentUpdatePriority(previousPriority);
                callback();
            }
        }
        function dispatchEventForPluginEventSystem(target, event, dispatchQueue, eventSystemFlags) {
            var ancestorInst = target;
            var_dispatchListeners = [];
            var_dispatchInstances = [];
            var nativeEvent = event.nativeEvent;
            var path = [];
            var currentTarget = ancestorInst;
            while (currentTarget) {
                path.push(currentTarget);
                currentTarget = getParent(currentTarget);
            }
            for (var i = path.length; i-- > 0;) {
                var inst = path[i];
                var phase = 'captured';
                var listener = listenerAtPhase(inst, event, phase);
                if (listener) {
                    _dispatchListeners.push(listener);
                    _dispatchInstances.push(inst);
                }
            }
            for (var _i = 0; _i < path.length; _i++) {
                var _inst = path[_i];
                var _phase = 'bubbled';
                var _listener = listenerAtPhase(_inst, event, _phase);
                if (_listener) {
                    _dispatchListeners.push(_listener);
                    _dispatchInstances.push(_inst);
                }
            }
            event._dispatchListeners = _dispatchListeners;
            event._dispatchInstances = _dispatchInstances;
            if (event._dispatchListeners && event._dispatchListeners.length > 0) {
                var listeners = event._dispatchListeners;
                var A = {
                    event: event,
                    listeners: listeners
                };
                dispatchQueue.push(A);
            }
        }
        function executeDispatchesAndRelease(event, dispatchListeners) {
            if (event !== null) {
                event.currentTarget = findInstanceBlockingEvent(event);
                try {
                    forEachAccumulated(dispatchListeners, executeDispatch, event);
                } finally {
                    event.currentTarget = null;
                }
            }
        }
        function executeDispatch(event, listener) {
            event.currentTarget = findInstanceBlockingEvent(event);
            try {
                listener(event);
            } finally {
                event.currentTarget = null;
            }
        }
        function findInstanceBlockingEvent(event) {
            var target = event._targetInst;
            var nativeEvent = event.nativeEvent;
            var eventTarget = nativeEvent.target;
            while (target) {
                if (getNodeFromInstance(target) === eventTarget) {
                    break;
                }
                var parent = getParent(target);
                if (parent === null) {
                    break;
                }
                target = parent;
            }
            return getNodeFromInstance(target);
        }
        var mediaEventTypes = ['abort', 'canplay', 'canplaythrough', 'durationchange', 'emptied', 'encrypted', 'ended', 'error', 'loadeddata', 'loadedmetadata', 'loadstart', 'pause', 'play', 'playing', 'progress', 'ratechange', 'resize', 'seeked', 'seeking', 'stalled', 'suspend', 'timeupdate', 'volumechange', 'waiting'];
        function isCheckable(elem) {
            var type = elem.type;
            var nodeName = elem.nodeName;
            return nodeName && nodeName.toLowerCase() === 'input' && (type === 'checkbox' || type === 'radio');
        }
        function getTracker(node) {
            return node._valueTracker;
        }
        function detachTracker(node) {
            node._valueTracker = null;
        }
        function trackValueOnNode(node) {
            var valueField = isCheckable(node) ? 'checked' : 'value';
            var descriptor = Object.getOwnPropertyDescriptor(node.constructor.prototype, valueField);
            var currentValue = '' + node[valueField];
            if (node.hasOwnProperty(valueField) || typeof descriptor === 'undefined' || typeof descriptor.get !== 'function' || typeof descriptor.set !== 'function') {
                return;
            }
            var get = descriptor.get,
                set = descriptor.set;
            Object.defineProperty(node, valueField, {
                configurable: true,
                get: function () {
                    return get.call(this);
                },
                set: function (newValue) {
                    currentValue = '' + newValue;
                    set.call(this, newValue);
                }
            });
            Object.defineProperty(node, valueField, {
                enumerable: descriptor.enumerable
            });
            var tracker = {
                getValue: function () {
                    return currentValue;
                },
                setValue: function (newValue) {
                    currentValue = '' + newValue;
                },
                stopTracking: function () {
                    detachTracker(node);
                    delete node[valueField];
                }
            };
            return tracker;
        }
        function track(node) {
            if (getTracker(node)) {
                return;
            }
            node._valueTracker = trackValueOnNode(node);
        }
        function updateValueIfChanged(node) {
            if (!node) {
                return false;
            }
            var tracker = getTracker(node);
            if (!tracker) {
                return true;
            }
            var lastValue = tracker.getValue();
            var nextValue = getToStringValue(node);
            if (nextValue !== lastValue) {
                tracker.setValue(nextValue);
                return true;
            }
            return false;
        }
        function getToStringValue(value) {
            return '' + value;
        }
        var didWarnValueDefaultValue = false;
        var didWarnCheckedDefaultChecked = false;
        var didWarnControlledToUncontrolled = false;
        var didWarnUncontrolledToControlled = false;
        function getActiveElement(doc) {
            doc = doc || (typeof document !== 'undefined' ? document : undefined);
            if (typeof doc === 'undefined') {
                return null;
            }
            try {
                return doc.activeElement || doc.body;
            } catch (e) {
                return doc.body;
            }
        }
        function getHostProps(element, props) {
            var hostProps = _assign({
                style: props.style
            }, props);
            return hostProps;
        }
        var currentlyRenderingComponent = null;
        var currentlyBatching = false;
        var currentHook = null;
        var workInProgressHook = null;
        var isReRender = false;
        var didScheduleRenderPhaseUpdate = false;
        var localIdCounter = 0;
        var renderPhaseUpdates = null;
        var numberOfReRenders = 0;
        var RE_RENDER_LIMIT = 25;
        function resolveCurrentlyRenderingComponent() {
            if (currentlyRenderingComponent === null) {
                throw new Error('Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for' + ' one of the following reasons:\n' + '1. You might have mismatching versions of React and the renderer (such as React DOM)\n' + '2. You might be breaking the Rules of Hooks\n' + '3. You might have more than one copy of React in the same app\n' + 'See https://reactjs.org/link/invalid-hook-call for hints.');
            }
            return currentlyRenderingComponent;
        }
        function areHookInputsEqual(nextDeps, prevDeps) {
            if (prevDeps === null) {
                {
                    error('%s received a final argument during this render, but not during ' + 'the previous render. Even though the final argument is optional, ' + 'its type cannot change between renders.', currentHookNameInDev);
                }
                return false;
            } {
                if (nextDeps.length !== prevDeps.length) {
                    error('The final argument passed to %s changed size between renders. The ' + 'order and size of this array must remain constant.\n\n' + 'Previous: %s\n' + 'Incoming: %s', currentHookNameInDev, "[" + prevDeps.join(', ') + "]", "[" + nextDeps.join(', ') + "]");
                }
            }
            for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++) {
                if (objectIs(nextDeps[i], prevDeps[i])) {
                    continue;
                }
                return false;
            }
            return true;
        }
        var currentHookNameInDev = 'Unknown';
        function error$1(format) {
            {
                for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
                    args[_key - 1] = arguments[_key];
                }
                var componentName = getComponentNameFromType(currentlyRenderingComponent.type);
                var owner = currentlyRenderingComponent._owner;
                var ownerName = owner ? getComponentNameFromType(owner.type) : null;
                var warningKey = componentName + ":" + currentHookNameInDev;
                if (!didWarnForReRenders[warningKey]) {
                    didWarnForReRenders[warningKey] = true;
                    error('Rendered more hooks than during the previous render. This is ' + 'not supported. It can happen when a hook is called ' + 'conditionally, but they must be called in the same order ' + 'on every render.\n' + '  Previous render: %s\n' + '  Current render: %s\n' + 'Did you forget to call a hook in %s? ' + 'Or did you change the order of the hooks called in %s?', prevHookName, currentHookNameInDev, componentName, ownerName);
                }
            }
        }
        function warn$1(format) {
            {
                for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                    args[_key2 - 1] = arguments[_key2];
                }
                var componentName = getComponentNameFromType(currentlyRenderingComponent.type);
                var owner = currentlyRenderingComponent._owner;
                var ownerName = owner ? getComponentNameFromType(owner.type) : null;
                var warningKey = componentName + ":" + currentHookNameInDev;
                if (!didWarnForReRenders[warningKey]) {
                    didWarnForReRenders[warningKey] = true;
                    warn.apply(void 0, [format].concat(args));
                }
            }
        }
        var didWarnForReRenders = {};
        var prevHookName = null;
        var HooksDispatcherApi = {
            readContext: function (context) {
                var value = context._currentValue;
                return value;
            }
        };
        var HooksDispatcherOnMount = {
            readContext: function (context) {
                return HooksDispatcherApi.readContext(context);
            }
        };
        var HooksDispatcherOnUpdate = {
            readContext: function (context) {
                return HooksDispatcherApi.readContext(context);
            }
        };
        var HooksDispatcherOnRerender = {
            readContext: function (context) {
                return HooksDispatcherApi.readContext(context);
            }
        };
        var ContextOnlyDispatcher = {
            readContext: function (context) {
                return HooksDispatcherApi.readContext(context);
            },
            useCallback: function (callback, deps) {
                return callback;
            },
            useContext: function (context) {
                return HooksDispatcherApi.readContext(context);
            },
            useEffect: function (create, deps) {},
            useImperativeHandle: function (ref, create, deps) {},
            useInsertionEffect: function (create, deps) {},
            useLayoutEffect: function (create, deps) {},
            useMemo: function (create, deps) {
                return create();
            },
            useReducer: function (reducer, initialArg, init) {
                if (init !== undefined) {
                    return init(initialArg);
                }
                return initialArg;
            },
            useRef: function (initialValue) {
                return {
                    current: initialValue
                };
            },
            useState: function (initialState) {
                var _useState = [initialState, function () {
                    throw new Error('Invalid hook call. Hooks can only be called inside of the body of a function component.');
                }];
                return _useState;
            },
            useDebugValue: function (value, formatterFn) {},
            useTransition: function () {
                return [false, function () {
                    throw new Error('Invalid hook call. Hooks can only be called inside of the body of a function component.');
                }];
            },
            useDeferredValue: function (value) {
                return value;
            },
            useId: function () {
                return 'r:' + (localIdCounter++).toString(36);
            },
            useSyncExternalStore: function (subscribe, getSnapshot, getServerSnapshot) {
                return getSnapshot();
            }
        };
        var isHydrating = false;
        var isRendering = false;
        var renderLanes = NoLanes;
        var currentlyRenderingFiber = null;
        var current = null;
        var workInProgress = null;
        var workInProgressRoot = null;
        var workInProgressRootRenderLanes = NoLanes;
        var subtreeRenderLanes = NoLanes;
        var subtreeRenderLanesCursor = null;
        var mostRecentlyUpdatedRoot = null;
        var workInProgressRootExitStatus = 0;
        var workInProgressRootFatalError = null;
        var workInProgressRootIncludedLanes = NoLanes;
        var workInProgressRootSkippedLanes = NoLanes;
        var workInProgressRootInterleavedUpdatedLanes = NoLanes;
        var workInProgressRootPingedLanes = NoLanes;
        var workInProgressRootConcurrentErrors = null;
        var workInProgressRootRecoverableErrors = null;
        var globalMostRecentFallbackTime = 0;
        var FALLBACK_THROTTLE_MS = 500;
        var workInProgressRootExitMode = 0;
        var RENDER_TIMEOUT_MS = 500;
        var workInProgressTransitions = null;
        var previousDispatcher = null;
        function unwindInterruptedWork(current, interruptedWork) {
            switch (interruptedWork.tag) {
                case ClassComponent:
                    {
                        var childContextTypes = interruptedWork.type.childContextTypes;
                        if (childContextTypes !== null && childContextTypes !== undefined) {
                            popLegacyContext(interruptedWork);
                        }
                        break;
                    }
                case HostRoot:
                    {
                        popHostContainer(interruptedWork);
                        popTopLevelContextObject(interruptedWork);
                        var fiberRoot = interruptedWork.stateNode;
                        var previousCache = fiberRoot.cache;
                        popCacheProvider(interruptedWork, previousCache);
                        break;
                    }
                case HostComponent:
                    {
                        popHostContext(interruptedWork);
                        break;
                    }
                case HostPortal:
                    {
                        popHostContainer(interruptedWork);
                        break;
                    }
                case ContextProvider:
                    {
                        var context = interruptedWork.type._context;
                        popProvider(context, interruptedWork);
                        break;
                    }
                case Profiler:
                    {
                        break;
                    }
                case SuspenseComponent:
                    {
                        popSuspenseContext(interruptedWork);
                        var suspenseState = interruptedWork.memoizedState;
                        if (suspenseState !== null && suspenseState.dehydrated !== null) {
                            if (interruptedWork.alternate === null) {
                                throw new Error('Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.');
                            }
                        }
                        break;
                    }
                case SuspenseListComponent:
                    {
                        popSuspenseContext(interruptedWork);
                        break;
                    }
                case OffscreenComponent:
                case LegacyHiddenComponent:
                    {
                        popRenderLanes(interruptedWork);
                        break;
                    }
                case CacheComponent:
                    {
                        var _cache = interruptedWork.memoizedState.cache;
                        popCacheProvider(interruptedWork, _cache);
                        break;
                    }
            }
        }
        var BadSuspendComponentStack = "An error was thrown inside a Suspense boundary. This is likely a bug in React. Please file an issue.";
        var ReactCurrentDispatcher$1 = ReactSharedInternals.ReactCurrentDispatcher;
        var ReactCurrentOwner$1 = ReactSharedInternals.ReactCurrentOwner;
        var ReactCurrentBatchConfig$1 = ReactSharedInternals.ReactCurrentBatchConfig;
        var ReactCurrentActQueue$1 = ReactSharedInternals.ReactCurrentActQueue;
        var NoContext = 0;
        var BatchedContext = 1;
        var RenderContext = 2;
        var CommitContext = 4;
        var DiscreteEventContext = 8;
        var LegacyUnbatchedContext = 16;
        var executionContext = NoContext;
        var workInProgressRoot$1 = null;
        var workInProgress$1 = null;
        var renderLanes$1 = NoLanes;
        var isWorking = false;
        var isCommitting = false;
        var isRenderPhase = false;
        var currentEventTime = 0;
        var currentEventTransitionLane = NoLanes;
        function getWorkInProgressRoot() {
            return workInProgressRoot$1;
        }
        function requestEventTime() {
            if ((executionContext & (RenderContext | CommitContext)) !== NoContext) {
                return now();
            }
            if (currentEventTime !== 0) {
                return currentEventTime;
            }
            currentEventTime = now();
            return currentEventTime;
        }
        function requestUpdateLane(fiber) {
            var mode = fiber.mode;
            if ((mode & 1) === 0) {
                return SyncLane;
            } else if ((executionContext & RenderContext) !== NoContext && workInProgressRootRenderLanes !== NoLanes) {
                return pickArbitraryLane(workInProgressRootRenderLanes);
            } else if (currentEventTransitionLane !== NoLanes) {
                return currentEventTransitionLane;
            }
            var serverRenderedOn = fiber.memoizedProps.serverRenderedOn;
            if (serverRenderedOn !== undefined) {
                var pingTime = now() - serverRenderedOn;
                if (pingTime < 2000) {
                    return DefaultLane;
                }
            }
            var updateLane = getUpdateLane();
            return updateLane;
        }
        function scheduleUpdateOnFiber(root, fiber, lane, eventTime) {
            if (root.context === emptyContextObject) {
                warnAboutUpdatesByHostRoot();
            }
            if (isRenderPhase && (fiber.mode & 1) !== 0 && (executionContext & RenderContext) !== NoContext) {
                warnAboutRenderPhaseUpdatesInDEV(fiber);
            }
            checkForNestedUpdates();
            markRootUpdated(root, lane, eventTime);
            if ((executionContext & RenderContext) !== NoContext && root === workInProgressRoot$1) {
                warnAboutUpdateOnSameRoot(root);
            } else {
                warnIfUpdatesNotWrappedWithAct(root);
                ensureRootIsScheduled(root, eventTime);
            }
        }
        function flushSyncWorkOnAllRoots() {
            if (isWorking) {
                return;
            }
            var roots = get всіRoots();
            if (roots !== null) {
                for (var i = 0; i < roots.length; i++) {
                    var root = roots[i];
                    if (root.callbackNode !== null && (root.callbackLane & SyncLane) !== NoLane) {
                        var expirationTime = root.callbackExpirationTime;
                        var currentTime = now();
                        if (expirationTime <= currentTime) {
                            isWorking = true;
                            cancelCallback(root.callbackNode);
                            var newCallbackNode = scheduleCallback(ImmediatePriority, performSyncWorkOnRoot.bind(null, root));
                            root.callbackNode = newCallbackNode;
                        }
                    }
                }
            }
        }
        function performConcurrentWorkOnRoot(root, didTimeout) {
            currentEventTime = 0;
            currentEventTransitionLane = NoLanes;
            if ((executionContext & (RenderContext | CommitContext)) !== NoContext) {
                throw new Error('Should not already be working.');
            }
            var originalCallbackNode = root.callbackNode;
            var didFlushPassiveEffects = flushPassiveEffects();
            if (didFlushPassiveEffects) {
                if (root.callbackNode !== originalCallbackNode) {
                    return null;
                }
            }
            var lanes = getNextLanes(root, root === workInProgressRoot$1 ? workInProgressRootRenderLanes : NoLanes);
            if (lanes === NoLanes) {
                return null;
            }
            var shouldTimeSlice = !didTimeout;
            var exitStatus = renderRootConcurrent(root, lanes, shouldTimeSlice);
            if (exitStatus !== RootInProgress) {
                var finishedWork = root.current.alternate;
                if (finishedWork === null) {
                    throw new Error('Should have a work-in-progress.');
                }
                root.finishedWork = finishedWork;
                root.finishedLanes = lanes;
                finishConcurrentRender(root, exitStatus, lanes);
            }
            if (root.callbackNode === originalCallbackNode) {
                return performConcurrentWorkOnRoot.bind(null, root);
            }
            return null;
        }
        function performSyncWorkOnRoot(root) {
            currentEventTime = 0;
            currentEventTransitionLane = NoLanes;
            if ((executionContext & (RenderContext | CommitContext)) !== NoContext) {
                throw new Error('Should not already be working.');
            }
            var lanes = getNextLanes(root, NoLanes);
            if ((lanes & SyncLane) === NoLanes) {
                return null;
            }
            var exitStatus = renderRootSync(root, lanes);
            var finishedWork = root.current.alternate;
            if (finishedWork === null) {
                throw new Error('Should have a work-in-progress.');
            }
            root.finishedWork = finishedWork;
            root.finishedLanes = lanes;
            finishSyncRender(root, exitStatus);
            return null;
        }
        function finishSyncRender(root, exitStatus) {
            if (exitStatus === RootFatalErrored) {
                markAllPendingTextAndNodesAsShouldNotHydrate(root.current);
                flushSyncCallbacks(true);
            } else {
                commitRoot(root, workInProgressRootRecoverableErrors, workInProgressTransitions);
            }
        }
        function finishConcurrentRender(root, exitStatus, lanes) {
            switch (exitStatus) {
                case RootInProgress:
                case RootFatalErrored:
                    {
                        throw new Error('Root did not complete. This is a bug in React.');
                    }
                case RootSuspendedWithDelay:
                    {
                        if (includesOnlyRetries(lanes)) {
                            markRootSuspended(root, lanes);
                            break;
                        }
                        var mostRecentEventTime = getMostRecentEventTime(root, lanes);
                        var suspendDidTimeout = mostRecentEventTime > now() + FALLBACK_THROTTLE_MS;
                        if (suspendDidTimeout) {
                            markRootSuspended(root, lanes);
                            break;
                        }
                    }
                case RootCompleted:
                case RootSuspended:
                case RootErrored:
                case RootDidNotComplete:
                    {
                        var finishedWork = root.finishedWork;
                        if (finishedWork !== null) {
                            commitRoot(root, workInProgressRootRecoverableErrors, workInProgressTransitions);
                        }
                        break;
                    }
                default:
                    {
                        throw new Error('Unknown root exit status.');
                    }
            }
        }
        var LegacyRoot = 0;
        var ConcurrentRoot = 1;
        var clz32$1 = Math.clz32 ? Math.clz32 : clz32Fallback$1;
        var log$1 = Math.log;
        var LN2$1 = Math.LN2;
        function clz32Fallback$1(x) {
            var v = Number(x) >>> 0;
            return v === 0 ? 32 : 31 - (log$1(v) / LN2$1 | 0) | 0;
        }
        var TotalLanes$1 = 31;
        var NoLanes$1 = 0;
        var NoLane$1 = 0;
        var SyncLane$1 = 1;
        var InputContinuousLane$1 = 4;
        var DefaultLane$1 = 16;
        var TransitionLane1$1 = 32;
        var TransitionLanes = 134217696;
        var RetryLanes = 31457280;
        var SomeRetryLane$1 = 31457280;
        var SelectiveHydrationLane$1 = 67108864;
        var NonIdleLanes$1 = 134217727;
        var IdleLane$1 = 134217728;
        var OffscreenLane$1 = 268435456;
        var DeferredLane$1 = 536870912;
        var NotUpdateLane$1 = 1073741824;
        var lanesLowPri = 0;
        var pendingPassiveEffects = [];
        var suspenseyCommitHooks = [];
        var lastUserInitiatedInteractionTime = 0;
        var activeInteractions = new Set();
        function getPublicRootInstance(container) {
            var containerFiber = container.current;
            if (!containerFiber.child) {
                return null;
            }
            switch (containerFiber.child.tag) {
                case HostSingleton:
                case HostComponent:
                    return getPublicInstance(containerFiber.child.stateNode);
                default:
                    return containerFiber.child.stateNode;
            }
        }
        function attemptSynchronousHydration(fiber) {
            switch (fiber.tag) {
                case HostRoot:
                    var root = fiber.stateNode;
                    if (isRootDehydrated(root)) {
                        flushSync(function () {
                            var lanes = getNextLanes(root, NoLanes);
                            if (lanes !== NoLanes) {
                                scheduleUpdateOnFiber(root, root.current, lanes, requestEventTime());
                            }
                        });
                    }
                    break;
                case SuspenseComponent:
                    flushSync(function () {
                        var root = getWorkInProgressRoot();
                        var lane = requestUpdateLane(fiber);
                        scheduleUpdateOnFiber(root, fiber, lane, requestEventTime());
                    });
                    var retryLane = getHighestPriorityLane(RetryLanes);
                    if ((retryLane & fiber.lanes) !== NoLanes) {
                        retryLane = getLowestPriorityLane(fiber.lanes);
                    }
                    var eventTime = requestEventTime();
                    var root$1 = getWorkInProgressRoot();
                    if (root$1 !== null) {
                        markRootUpdated(root$1, retryLane, eventTime);
                        ensureRootIsScheduled(root$1, eventTime);
                    }
                    break;
            }
        }
        function markNestedUpdateScheduled() {
            if (workInProgressRoot$1 !== null) {
                workInProgressRoot$1.nestedUpdateScheduled = true;
            }
        }
        function getSuspenseInstanceFromFiber(fiber) {
            if (fiber.tag === SuspenseComponent) {
                var suspenseState = fiber.memoizedState;
                if (suspenseState === null) {
                    var current = fiber.alternate;
                    if (current !== null) {
                        var currentState = current.memoizedState;
                        if (currentState !== null) {
                            var suspenseInstance = currentState.dehydrated;
                            if (suspenseInstance !== null) {
                                return getSuspenseInstance(suspenseInstance);
                            }
                        }
                    }
                }
            }
            return null;
        }
        function preloadInstance(component, props) {
            return;
        }
        var DefaultSuspenseBoundary = 0;
        var HydratingSuspenseBoundary = 1;
        var ConnectedSuspenseBoundary = 2;
        var DisconnectedSuspenseBoundary = 3;
        function getSuspenseHandler() {
            return null;
        }
        function scheduleMicrotask(callback) {
            queueMicrotask(callback);
        }
        var ReactCurrentActQueue$2 = ReactSharedInternals.ReactCurrentActQueue;
        function act(callback) {
            return batchedUpdates(callback);
        }
        function createRootImpl(container, options) {
            var isDehydrated = options !== null && options.hydratedSources !== null;
            var concurrentUpdatesByDefaultOverride = options !== null && options.unstable_concurrentUpdatesByDefault === true;
            var root = createFiberRoot(container, ConcurrentRoot, isDehydrated, concurrentUpdatesByDefaultOverride);
            var current = root.current;
            container[internalContainerInstanceKey] = root.current;
            var eventSystemFlags = BubbledEvent | CapturedEvent | BatchedEvent;
            listenToAllSupportedEvents(container, eventSystemFlags);
            return new ReactDOMRoot(root);
        }
        function hydrateRootImpl(container, initialChildren, options) {
            var concurrentUpdatesByDefaultOverride = options !== null && options.unstable_concurrentUpdatesByDefault === true;
            var root = createFiberRoot(container, ConcurrentRoot, true, concurrentUpdatesByDefaultOverride);
            var current = root.current;
            container[internalContainerInstanceKey] = root.current;
            var eventSystemFlags = BubbledEvent | CapturedEvent | BatchedEvent;
            listenToAllSupportedEvents(container, eventSystemFlags);
            var onRecoverableError = options !== null && options.onRecoverableError !== undefined ? options.onRecoverableError : defaultOnRecoverableError;
            var formState = null;
            updateContainer(initialChildren, root, null, formState, onRecoverableError);
            flushSync(function () {
                var lanes = getNextLanes(root, NoLanes);
                if (lanes !== NoLanes) {
                    var eventTime = requestEventTime();
                    scheduleUpdateOnFiber(root, root.current, lanes, eventTime);
                }
            });
            return new ReactDOMRoot(root);
        }
        function ReactDOMRoot(internalRoot) {
            this._internalRoot = internalRoot;
        }
        ReactDOMRoot.prototype.render = function (children) {
            var root = this._internalRoot;
            if (root === null) {
                throw new Error('Cannot update an unmounted root.');
            } {
                if (typeof arguments[1] === 'function') {
                    error('render(...): A valid container element (or document) must be specified as the first argument.');
                }
            }
            var container = root.containerInfo;
            var onRecoverableError = defaultOnRecoverableError;
            var formState = null;
            updateContainer(children, root, null, formState, onRecoverableError);
        };
        ReactDOMRoot.prototype.unmount = function () {
            var root = this._internalRoot;
            if (root !== null) {
                this._internalRoot = null;
                var container = root.containerInfo;
                flushSync(function () {
                    var onRecoverableError = defaultOnRecoverableError;
                    var formState = null;
                    updateContainer(null, root, null, formState, onRecoverableError);
                });
                unmarkContainerAsRoot(container);
            }
        };
        var foundDevTools = injectInternals({
            bundleType: 1,
            version: ReactVersion,
            rendererPackageName: 'react-dom',
            findFiberByHostInstance: getClosestInstanceFromNode,
            rendererConfig: {
                getInspectorDataForViewTag: function () {
                    throw new Error('getInspectorDataForViewTag() is not available in React DOM');
                },
                getCurrentFiber: getCurrentFiberForDevTools,
                findHostInstancesForRefresh: null,
                scheduleRefresh: null,
                scheduleRoot: null,
                setRefreshHandler: null,
                findHostInstancesForMatchingName: null
            }
        }); {
            if (!foundDevTools && canUseDOM && window.top === window.self) {
                if (navigator.userAgent.indexOf('Chrome') > -1 && navigator.userAgent.indexOf('Edge') === -1 || navigator.userAgent.indexOf('Firefox') > -1) {
                    var protocol = window.location.protocol;
                    if (/^(https?|file):$/.test(protocol)) {
                        console.info('%cDownload the React DevTools ' + 'for a better development experience: ' + 'https://reactjs.org/link/react-devtools' + (protocol === 'file:' ? '\nYou might need to use a local HTTP server (instead of file://): ' + 'https://reactjs.org/link/react-devtools-faq' : ''), 'font-weight:bold');
                    }
                }
            }
        }
        function createRoot(container, options) {
            if (!isValidContainer(container)) {
                throw new Error('createRoot(...): Target container is not a DOM element.');
            }
            warnIfReactDOMContainerInDEV(container);
            return createRootImpl(container, options);
        }
        function hydrateRoot(container, initialChildren, options) {
            if (!isValidContainer(container)) {
                throw new Error('hydrateRoot(...): Target container is not a DOM element.');
            }
            warnIfReactDOMContainerInDEV(container); {
                if (initialChildren === undefined) {
                    error('Must provide initial children as second argument to hydrateRoot. ' + 'Example usage: hydrateRoot(domContainer, <App />)');
                }
            }
            var mutableSources = options != null && options.hydratedSources || null;
            var isDehydrated = true;
            if (isDehydrated) {
                return hydrateRootImpl(container, initialChildren, options);
            } else {
                return createRootImpl(container, options);
            }
        }
        exports.createRoot = createRoot;
        exports.hydrateRoot = hydrateRoot;
    })();
}