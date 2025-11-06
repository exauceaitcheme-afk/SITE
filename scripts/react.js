/**
 * @license React
 * react.development.js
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
        var _assign = require('object-assign');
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
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        var FAUX_ITERATOR_SYMBOL = '@@iterator';
        function getIteratorFn(maybeIterable) {
            if (maybeIterable === null || typeof maybeIterable !== 'object') {
                return null;
            }
            var maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
            if (typeof maybeIterator === 'function') {
                return maybeIterator;
            }
            return null;
        }
        var ReactCurrentDispatcher = {
            current: null
        };
        var ReactCurrentOwner = {
            current: null
        };
        var ReactCurrentBatchConfig = {
            transition: null
        };
        var ReactCurrentActQueue = {
            current: null,
            isBatchingLegacy: false,
            didScheduleLegacyUpdate: false
        };
        var ReactDebugCurrentFrame = {};
        var currentExtraToolStackFrame = null;
        function setExtraStackFrame(stack) {
            {
                currentExtraToolStackFrame = stack;
            }
        } {
            ReactDebugCurrentFrame.setExtraStackFrame = function (stack) {
                {
                    currentExtraToolStackFrame = stack;
                }
            };
            ReactDebugCurrentFrame.getCurrentStack = null;
            ReactDebugCurrentFrame.getStackAddendum = function () {
                var stack = '';
                if (currentExtraToolStackFrame) {
                    stack += currentExtraToolStackFrame;
                }
                var impl = ReactDebugCurrentFrame.getCurrentStack;
                if (impl) {
                    stack += impl() || '';
                }
                return stack;
            };
        }
        var IsSomeRendererActing = {
            current: false
        };
        var ReactSharedInternals = {
            ReactCurrentDispatcher: ReactCurrentDispatcher,
            ReactCurrentOwner: ReactCurrentOwner,
            ReactCurrentBatchConfig: ReactCurrentBatchConfig,
            ReactCurrentActQueue: ReactCurrentActQueue,
            IsSomeRendererActing: IsSomeRendererActing
        }; {
            ReactSharedInternals.ReactDebugCurrentFrame = ReactDebugCurrentFrame;
        }
        function warn(format) {
            {
                {
                    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
                        args[_key - 1] = arguments[_key];
                    }
                    printWarning('warn', format, args);
                }
            }
        }
        function error(format) {
            {
                {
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
        var didWarnStateUpdateForUnmountedComponent = {};
        function warnNoop(publicInstance, callerName) {
            {
                var _constructor = publicInstance.constructor;
                var componentName = _constructor && (_constructor.displayName || _constructor.name) || 'ReactClass';
                var warningKey = componentName + "." + callerName;
                if (didWarnStateUpdateForUnmountedComponent[warningKey]) {
                    return;
                }
                error("Can't call %s on a component that is not yet mounted. " + 'This is a no-op, but it might indicate a bug in your application. ' + 'Instead, assign to `this.state` directly or define a `state = {};` ' + 'class property with the desired state in the %s component.', callerName, componentName);
                didWarnStateUpdateForUnmountedComponent[warningKey] = true;
            }
        }
        var React_Component = function (props, context, updater) {
            this.props = props;
            this.context = context;
            this.refs = {};
            this.updater = updater || {
                isMounted: function (internalInstance) {
                    return false;
                },
                enqueueForceUpdate: function (internalInstance, callback, callerName) {
                    warnNoop(internalInstance, 'forceUpdate');
                },
                enqueueReplaceState: function (internalInstance, completeState, callback, callerName) {
                    warnNoop(internalInstance, 'replaceState');
                },
                enqueueSetState: function (internalInstance, partialState, callback, callerName) {
                    warnNoop(internalInstance, 'setState');
                }
            };
        };
        React_Component.prototype.isReactComponent = {};
        React_Component.prototype.setState = function (partialState, callback) {
            if (typeof partialState !== 'object' && typeof partialState !== 'function' && partialState != null) {
                throw new Error('setState(...): takes an object of state variables to update or a ' + 'function which returns an object of state variables.');
            }
            this.updater.enqueueSetState(this, partialState, callback, 'setState');
        };
        React_Component.prototype.forceUpdate = function (callback) {
            this.updater.enqueueForceUpdate(this, callback, 'forceUpdate');
        }; {
            var deprecatedAPIs = {
                isMounted: ['isMounted', 'Instead, make sure to clean up subscriptions and pending requests in ' + 'componentWillUnmount to prevent memory leaks.'],
                replaceState: ['replaceState', 'Refactor your code to use setState instead (see ' + 'https://github.com/facebook/react/issues/3236).']
            };
            var defineDeprecationWarning = function (methodName, info) {
                Object.defineProperty(React_Component.prototype, methodName, {
                    get: function () {
                        warn('%s(...) is deprecated in plain JavaScript React classes. %s', info[0], info[1]);
                        return undefined;
                    }
                });
            };
            for (var fnName in deprecatedAPIs) {
                if (deprecatedAPIs.hasOwnProperty(fnName)) {
                    defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
                }
            }
        }
        function Component(props, context, updater) {
            return new React_Component(props, context, updater);
        }
        function PureComponent(props, context, updater) {
            var _this = new React_Component(props, context, updater);
            _this.isPureReactComponent = true;
            return _this;
        }
        function createRef() {
            var refObject = {
                current: null
            }; {
                Object.seal(refObject);
            }
            return refObject;
        }
        function getWrappedName(outerType, innerType, wrapperName) {
            var displayName = outerType.displayName;
            if (displayName) {
                return displayName;
            }
            var functionName = innerType.displayName || innerType.name || '';
            return functionName !== '' ? wrapperName + "(" + functionName + ")" : wrapperName;
        }
        function getContextName(type) {
            return type.displayName || 'Context';
        }
        function getComponentNameFromType(type) {
            if (type == null) {
                return null;
            } {
                if (typeof type.tag === 'number') {
                    error('Received an unexpected object in getComponentNameFromType(). ' + 'This is likely a bug in React. Please file an issue.');
                }
            }
            if (typeof type === 'function') {
                return type.displayName || type.name || null;
            }
            if (typeof type === 'string') {
                return type;
            }
            switch (type) {
                case REACT_FRAGMENT_TYPE:
                    return 'Fragment';
                case REACT_PORTAL_TYPE:
                    return 'Portal';
                case REACT_PROFILER_TYPE:
                    return 'Profiler';
                case REACT_STRICT_MODE_TYPE:
                    return 'StrictMode';
                case REACT_SUSPENSE_TYPE:
                    return 'Suspense';
                case REACT_SUSPENSE_LIST_TYPE:
                    return 'SuspenseList';
                case REACT_CACHE_TYPE:
                    return 'Cache';
            }
            if (typeof type === 'object') {
                switch (type.$$typeof) {
                    case REACT_CONTEXT_TYPE:
                        var context = type;
                        return getContextName(context) + '.Consumer';
                    case REACT_PROVIDER_TYPE:
                        var provider = type;
                        return getContextName(provider._context) + '.Provider';
                    case REACT_FORWARD_REF_TYPE:
                        return getWrappedName(type, type.render, 'ForwardRef');
                    case REACT_MEMO_TYPE:
                        var outerName = type.displayName || null;
                        if (outerName !== null) {
                            return outerName;
                        }
                        return getComponentNameFromType(type.type);
                    case REACT_LAZY_TYPE:
                        {
                            var lazyComponent = type;
                            var payload = lazyComponent._payload;
                            var init = lazyComponent._init;
                            try {
                                return getComponentNameFromType(init(payload));
                            } catch (x) {
                                return null;
                            }
                        }
                }
            }
            return null;
        }
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        var RESERVED_PROPS = {
            key: true,
            ref: true,
            __self: true,
            __source: true
        };
        var specialPropKeyWarningShown, specialPropRefWarningShown, didWarnAboutStringRefs; {
            didWarnAboutStringRefs = {};
        }
        function hasValidRef(config) {
            {
                if (hasOwnProperty.call(config, 'ref')) {
                    var ref = config.ref;
                    if (ref !== null && typeof ref !== 'function' && typeof ref !== 'object') {
                        if (!specialPropRefWarningShown) {
                            specialPropRefWarningShown = true;
                            error('Special props (`ref`) should not be passed to regular components. ' + 'Instead, wrap the component in React.forwardRef() or use a different prop name.');
                        }
                    }
                }
            }
            return config.ref !== undefined;
        }
        function hasValidKey(config) {
            {
                if (hasOwnProperty.call(config, 'key')) {
                    var key = config.key;
                    if (key !== undefined && key !== null) {
                        var keyString = '' + key;
                        if (keyString !== key) {
                            if (!specialPropKeyWarningShown) {
                                specialPropKeyWarningShown = true;
                                error('The `key` prop must be a string, number, or bigint, but received %s. ' + 'This will be treated as a string coalescence warning in a future version of React.', typeof key);
                            }
                        }
                    }
                }
            }
            return config.key !== undefined;
        }
        function defineKeyPropWarningGetter(props, displayName) {
            var warnAboutAccessingKey = function () {
                {
                    if (!specialPropKeyWarningShown) {
                        specialPropKeyWarningShown = true;
                        error('%s: `key` is not a prop. Trying to access it will result ' + 'in `undefined` being returned. If you need to access the same ' + 'value within the child component, you should pass it as a different ' + 'prop. (https://reactjs.org/link/special-props)', displayName);
                    }
                }
            };
            warnAboutAccessingKey.isReactWarning = true;
            Object.defineProperty(props, 'key', {
                get: warnAboutAccessingKey,
                configurable: true
            });
        }
        function defineRefPropWarningGetter(props, displayName) {
            var warnAboutAccessingRef = function () {
                {
                    if (!specialPropRefWarningShown) {
                        specialPropRefWarningShown = true;
                        error('%s: `ref` is not a prop. Trying to access it will result ' + 'in `undefined` being returned. If you need to access the same ' + 'value within the child component, you should pass it as a different ' + 'prop. (https://reactjs.org/link/special-props)', displayName);
                    }
                }
            };
            warnAboutAccessingRef.isReactWarning = true;
            Object.defineProperty(props, 'ref', {
                get: warnAboutAccessingRef,
                configurable: true
            });
        }
        function warnIfStringRefCannotBeAutoConverted(config) {
            {
                if (typeof config.ref === 'string' && ReactCurrentOwner.current && config.__self && ReactCurrentOwner.current.stateNode !== config.__self) {
                    var componentName = getComponentNameFromType(ReactCurrentOwner.current.type);
                    if (!didWarnAboutStringRefs[componentName]) {
                        error('Component "%s" contains the string ref "%s". ' + 'Support for string refs will be removed in a future major release. ' + 'This case cannot be automatically converted to an arrow function. ' + 'We ask you to manually fix this case by using useRef() or createRef() instead. ' + '(https://reactjs.org/link/ selben-string-refs)', componentName, config.ref);
                        didWarnAboutStringRefs[componentName] = true;
                    }
                }
            }
        }
        var ReactElement = function (type, key, ref, self, source, owner, props) {
            var element = {
                $$typeof: REACT_ELEMENT_TYPE,
                type: type,
                key: key,
                ref: ref,
                props: props,
                _owner: owner
            }; {
                element._store = {};
                Object.defineProperty(element._store, 'validated', {
                    configurable: false,
                    enumerable: false,
                    writable: true,
                    value: false
                });
                Object.defineProperty(element, '_self', {
                    configurable: false,
                    enumerable: false,
                    writable: false,
                    value: self
                });
                Object.defineProperty(element, '_source', {
                    configurable: false,
                    enumerable: false,
                    writable: false,
                    value: source
                });
                if (Object.freeze) {
                    Object.freeze(element.props);
                    Object.freeze(element);
                }
            }
            return element;
        };
        function createElement(type, config, children) {
            var propName;
            var props = {};
            var key = null;
            var ref = null;
            var self = null;
            var source = null;
            if (config != null) {
                if (hasValidRef(config)) {
                    ref = config.ref; {
                        warnIfStringRefCannotBeAutoConverted(config);
                    }
                }
                if (hasValidKey(config)) {
                    key = '' + config.key;
                }
                self = config.__self === undefined ? null : config.__self;
                source = config.__source === undefined ? null : config.__source;
                for (propName in config) {
                    if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                        props[propName] = config[propName];
                    }
                }
            }
            var childrenLength = arguments.length - 2;
            if (childrenLength === 1) {
                props.children = children;
            } else if (childrenLength > 1) {
                var childArray = Array(childrenLength);
                for (var i = 0; i < childrenLength; i++) {
                    childArray[i] = arguments[i + 2];
                } {
                    if (Object.freeze) {
                        Object.freeze(childArray);
                    }
                }
                props.children = childArray;
            }
            if (type && type.defaultProps) {
                var defaultProps = type.defaultProps;
                for (propName in defaultProps) {
                    if (props[propName] === undefined) {
                        props[propName] = defaultProps[propName];
                    }
                }
            } {
                if (key || ref) {
                    var displayName = typeof type === 'function' ? type.displayName || type.name || 'Unknown' : type;
                    if (key) {
                        defineKeyPropWarningGetter(props, displayName);
                    }
                    if (ref) {
                        defineRefPropWarningGetter(props, displayName);
                    }
                }
            }
            return ReactElement(type, key, ref, self, source, ReactCurrentOwner.current, props);
        }
        function cloneAndReplaceKey(oldElement, newKey) {
            var newElement = ReactElement(oldElement.type, newKey, oldElement.ref, oldElement._self, oldElement._source, oldElement._owner, oldElement.props);
            return newElement;
        }
        function cloneElement(element, config, children) {
            if (element === null || element === undefined) {
                throw new Error("React.cloneElement(...): The argument must be a React element, but you passed " + element + ".");
            }
            var propName;
            var props = _assign({}, element.props);
            var key = element.key;
            var ref = element.ref;
            var self = element._self;
            var source = element._source;
            var owner = element._owner;
            if (config != null) {
                if (hasValidRef(config)) {
                    ref = config.ref;
                    owner = ReactCurrentOwner.current;
                }
                if (hasValidKey(config)) {
                    key = '' + config.key;
                }
                var defaultProps;
                if (element.type && element.type.defaultProps) {
                    defaultProps = element.type.defaultProps;
                }
                for (propName in config) {
                    if (hasOwnProperty.call(config, propName) && !RESERVED_PROPS.hasOwnProperty(propName)) {
                        if (config[propName] === undefined && defaultProps !== undefined) {
                            props[propName] = defaultProps[propName];
                        } else {
                            props[propName] = config[propName];
                        }
                    }
                }
            }
            var childrenLength = arguments.length - 2;
            if (childrenLength === 1) {
                props.children = children;
            } else if (childrenLength > 1) {
                var childArray = Array(childrenLength);
                for (var i = 0; i < childrenLength; i++) {
                    childArray[i] = arguments[i + 2];
                }
                props.children = childArray;
            }
            return ReactElement(element.type, key, ref, self, source, owner, props);
        }
        function isValidElement(object) {
            return typeof object === 'object' && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        var SEPARATOR = '.';
        var SUBSEPARATOR = ':';
        function escape(key) {
            var escapeRegex = /[=:]/g;
            var escaperLookup = {
                '=': '=0',
                ':': '=2'
            };
            var escapedString = key.replace(escapeRegex, function (match) {
                return escaperLookup[match];
            });
            return '$' + escapedString;
        }
        var didWarnAboutMaps = false;
        var userProvidedKeySoFar = false;
        var prefix;
        function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
            var type = typeof children;
            if (type === 'undefined' || type === 'boolean') {
                children = null;
            }
            var invokeCallback = false;
            if (children === null) {
                invokeCallback = true;
            } else {
                switch (type) {
                    case 'string':
                    case 'number':
                    case 'bigint':
                        invokeCallback = true;
                        break;
                    case 'object':
                        switch (children.$$typeof) {
                            case REACT_ELEMENT_TYPE:
                            case REACT_PORTAL_TYPE:
                                invokeCallback = true;
                                break;
                        }
                }
            }
            if (invokeCallback) {
                var _child = children;
                var mappedChild = callback(_child);
                var childKey = nameSoFar === '' ? SEPARATOR + getElementKey(_child, 0) : nameSoFar;
                if (Array.isArray(mappedChild)) {
                    var escapedChildKey = '';
                    if (childKey != null) {
                        escapedChildKey = escape(childKey) + '/';
                    }
                    mapIntoArray(mappedChild, array, escapedChildKey, '', function (c) {
                        return c;
                    });
                } else if (mappedChild != null) {
                    if (isValidElement(mappedChild)) {
                        {
                            if (mappedChild.key && (!_child || _child.key !== mappedChild.key)) {
                                checkKeyStringCoercion(mappedChild.key);
                            }
                        }
                        mappedChild = cloneAndReplaceKey(mappedChild, escapedPrefix + (mappedChild.key && (!_child || _child.key !== mappedChild.key) ? escape( '' + mappedChild.key) + '/' : '') + childKey);
                    }
                    array.push(mappedChild);
                }
                return 1;
            }
            var child;
            var nextName;
            var subtreeCount = 0;
            var nextNamePrefix = nameSoFar === '' ? SEPARATOR : nameSoFar + SUBSEPARATOR;
            if (Array.isArray(children)) {
                for (var i = 0; i < children.length; i++) {
                    child = children[i];
                    nextName = nextNamePrefix + getElementKey(child, i);
                    subtreeCount += mapIntoArray(child, array, escapedPrefix, nextName, callback);
                }
            } else {
                var iteratorFn = getIteratorFn(children);
                if (typeof iteratorFn === 'function') {
                    var iterableChildren = children; {
                        if (iteratorFn === iterableChildren.entries) {
                            if (!didWarnAboutMaps) {
                                warn('Using Maps as children is not supported. ' + 'Use an array of keyed ReactElements instead.');
                            }
                            didWarnAboutMaps = true;
                        }
                    }
                    var iterator = iteratorFn.call(iterableChildren);
                    var step;
                    var ii = 0;
                    while (!(step = iterator.next()).done) {
                        child = step.value;
                        nextName = nextNamePrefix + getElementKey(child, ii++);
                        subtreeCount += mapIntoArray(child, array, escapedPrefix, nextName, callback);
                    }
                } else if (type === 'object') {
                    var childrenString = String(children);
                    throw new Error("Objects are not valid as a React child (found: " + (childrenString === '[object Object]' ? 'object with keys {' + Object.keys(children).join(', ') + '}' : childrenString) + "). " + 'If you meant to render a collection of children, use an array ' + 'instead.');
                }
            }
            return subtreeCount;
        }
        function mapChildren(children, func, context) {
            if (children == null) {
                return children;
            }
            var result = [];
            var count = 0;
            mapIntoArray(children, result, '', '', function (child) {
                return func.call(context, child, count++);
            });
            return result;
        }
        function countChildren(children) {
            var n = 0;
            mapChildren(children, function () {
                n++;
            });
            return n;
        }
        function forEachChildren(children, func, context) {
            mapChildren(children, function () {
                func.apply(this, arguments);
            }, context);
        }
        function toArray(children) {
            return mapChildren(children, function (child) {
                return child;
            }) || [];
        }
        function onlyChild(children) {
            if (!isValidElement(children)) {
                throw new Error('React.Children.only expected to receive a single React element child.');
            }
            return children;
        }
        function createContext(defaultValue) {
            var context = {
                $$typeof: REACT_CONTEXT_TYPE,
                _currentValue: defaultValue,
                _currentValue2: defaultValue,
                _threadCount: 0,
                Provider: null,
                Consumer: null,
                _defaultValue: null,
                _globalName: null
            };
            context.Provider = {
                $$typeof: REACT_PROVIDER_TYPE,
                _context: context
            };
            var hasWarnedAboutUsingNestedContextConsumers = false;
            var hasWarnedAboutUsingConsumerProvider = false;
            var hasWarnedAboutDisplayNameOnConsumer = false; {
                context.Consumer = context;
            } {
                Object.defineProperties(context, {
                    displayName: {
                        enumerable: true,
                        get: function () {
                            return context._globalName;
                        },
                        set: function (name) {
                            if (!context._globalName) {
                                context._globalName = name;
                            } else if (context._globalName !== name) {
                                error('React.createContext input must not be mutated.' + ' React uses the object identity of this put to determine if a context has changed.');
                            }
                        }
                    }
                });
            }
            return context;
        }
        var Uninitialized = -1;
        var Pending = 0;
        var Resolved = 1;
        var Rejected = 2;
        function lazyInitializer(payload) {
            if (payload._status === Uninitialized) {
                var ctor = payload._result;
                var thenable = ctor();
                thenable.then(function (moduleObject) {
                    if (payload._status === Pending || payload._status === Uninitialized) {
                        var resolved = payload;
                        resolved._status = Resolved;
                        resolved._result = moduleObject;
                    }
                }, function (error) {
                    if (payload._status === Pending || payload._status === Uninitialized) {
                        var rejected = payload;
                        rejected._status = Rejected;
                        rejected._result = error;
                    }
                });
                if (payload._status === Uninitialized) {
                    var pending = payload;
                    pending._status = Pending;
                    pending._result = thenable;
                }
            }
            if (payload._status === Resolved) {
                var moduleObject = payload._result;
                if (moduleObject === undefined) {
                    error('lazy: Expected the result of a dynamic import() call. ' + 'Instead received: %s\n\nYour code should look like: \n  ' + "const MyComponent = lazy(() => import('./MyComponent'))", moduleObject);
                }
                return moduleObject.default;
            } else {
                throw payload._result;
            }
        }
        function lazy(ctor) {
            var payload = {
                _status: Uninitialized,
                _result: ctor
            };
            var lazyType = {
                $$typeof: REACT_LAZY_TYPE,
                _payload: payload,
                _init: lazyInitializer
            };
            var defaultProps;
            var propTypes; {
                Object.defineProperties(lazyType, {
                    defaultProps: {
                        configurable: true,
                        get: function () {
                            return defaultProps;
                        },
                        set: function (newDefaultProps) {
                            error('React.lazy(...): It is not supported to assign `defaultProps` to ' + 'a lazy component import. Either specify them where the component ' + 'is defined, or create a wrapping component around it.');
                            defaultProps = newDefaultProps;
                            Object.defineProperty(lazyType, 'defaultProps', {
                                enumerable: true
                            });
                        }
                    },
                    propTypes: {
                        configurable: true,
                        get: function () {
                            return propTypes;
                        },
                        set: function (newPropTypes) {
                            error('React.lazy(...): It is not supported to assign `propTypes` to ' + 'a lazy component import. Either specify them where the component ' + 'is defined, or create a wrapping component around it.');
                            propTypes = newPropTypes;
                            Object.defineProperty(lazyType, 'propTypes', {
                                enumerable: true
                            });
                        }
                    }
                });
            }
            return lazyType;
        }
        function forwardRef(render) {
            {
                if (render != null && render.$$typeof === REACT_MEMO_TYPE) {
                    error('forwardRef requires a render function but received a `memo` ' + 'component. Instead of forwardRef(memo(...)), use ' + 'memo(forwardRef(...)).');
                } else if (typeof render !== 'function') {
                    error('forwardRef requires a render function but was given %s.', render === null ? 'null' : typeof render);
                } else {
                    if (render.length !== 0 && render.length !== 2) {
                        error('forwardRef render functions accept either zero or two parameters, ' + 'but the provided render function accepts %s parameters.', render.length);
                    }
                }
            }
            var forwardRefType = {
                $$typeof: REACT_FORWARD_REF_TYPE,
                render: render
            };
            var fanoutObject; {
                Object.defineProperties(forwardRefType, {
                    displayName: {
                        enumerable: true,
                        configurable: true,
                        get: function () {
                            if (fanoutObject) {
                                return fanoutObject.displayName;
                            }
                            return undefined;
                        },
                        set: function (name) {
                            if (name) {
                                if (!fanoutObject) {
                                    fanoutObject = {};
                                }
                                fanoutObject.displayName = name;
                            }
                        }
                    }
                });
            }
            return forwardRefType;
        }
        function memo(type, compare) {
            {
                if (type != null && type.$$typeof === REACT_FORWARD_REF_TYPE) {
                    error('memo requires a component but received a `forwardRef` ' + 'component. Instead of memo(forwardRef(...)), use ' + 'forwardRef(memo(...)).');
                }
            }
            var memoType = {
                $$typeof: REACT_MEMO_TYPE,
                type: type,
                compare: compare === undefined ? null : compare
            }; {
                var fanoutObject;
                Object.defineProperties(memoType, {
                    displayName: {
                        enumerable: true,
                        configurable: true,
                        get: function () {
                            if (fanoutObject) {
                                return fanoutObject.displayName;
                            }
                            return undefined;
                        },
                        set: function (name) {
                            if (name) {
                                if (!fanoutObject) {
                                    fanoutObject = {};
                                }
                                fanoutObject.displayName = name;
                            }
                        }
                    }
                });
            }
            return memoType;
        }
        function cache(fn) {
            {
                if (typeof fn !== 'function') {
                    error('cache requires a function argument.');
                }
            }
            return fn;
        }
        var Children = {
            map: mapChildren,
            forEach: forEachChildren,
            count: countChildren,
            toArray: toArray,
            only: onlyChild
        };
        exports.Children = Children;
        exports.Component = Component;
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.Profiler = REACT_PROFILER_TYPE;
        exports.PureComponent = PureComponent;
        exports.StrictMode = REACT_STRICT_MODE_TYPE;
        exports.Suspense = REACT_SUSPENSE_TYPE;
        exports.cache = cache;
        exports.cloneElement = cloneElement;
        exports.createContext = createContext;
        exports.createElement = createElement;
        exports.createRef = createRef;
        exports.forwardRef = forwardRef;
        exports.isValidElement = isValidElement;
        exports.lazy = lazy;
        exports.memo = memo;
        exports.startTransition = function startTransition(scope, options) {
            var prevTransition = ReactCurrentBatchConfig.transition;
            ReactCurrentBatchConfig.transition = {};
            var currentTransition = ReactCurrentBatchConfig.transition; {
                ReactCurrentBatchConfig.transition._callbacks = new Set();
            }
            try {
                scope();
            } finally {
                ReactCurrentBatchConfig.transition = prevTransition; {
                    if (prevTransition === null && currentTransition._callbacks.size > 0) {
                        currentTransition._callbacks.forEach(function (callback) {
                            callback();
                        });
                    }
                }
            }
        };
        exports.unstable_act = function act(callback) {
            var prevIsBatchingLegacy = ReactCurrentActQueue.isBatchingLegacy;
            var didScheduleLegacyUpdate = ReactCurrentActQueue.didScheduleLegacyUpdate;
            ReactCurrentActQueue.isBatchingLegacy = true;
            ReactCurrentActQueue.didScheduleLegacyUpdate = false;
            var result;
            var error;
            try {
                result = callback();
            } catch (e) {
                error = e;
            }
            if (result !== null && typeof result === 'object' && typeof result.then === 'function') {
                return {
                    then: function (resolve, reject) {
                        result.then(function (resultValue) {
                            ReactCurrentActQueue.isBatchingLegacy = prevIsBatchingLegacy;
                            if (ReactCurrentActQueue.didScheduleLegacyUpdate) {
                                var fakeCallback = function () {};
                                flushActQueue(fakeCallback);
                            }
                            ReactCurrentActQueue.didScheduleLegacyUpdate = didScheduleLegacyUpdate;
                            resolve(resultValue);
                        }, function (resultError) {
                            ReactCurrentActQueue.isBatchingLegacy = prevIsBatchingLegacy;
                            if (ReactCurrentActQueue.didScheduleLegacyUpdate) {
                                var fakeCallback = function () {};
                                flushActQueue(fakeCallback);
                            }
                            ReactCurrentActQueue.didScheduleLegacyUpdate = didScheduleLegacyUpdate;
                            reject(resultError);
                        });
                    }
                };
            }
            ReactCurrentActQueue.isBatchingLegacy = prevIsBatchingLegacy;
            if (ReactCurrentActQueue.didScheduleLegacyUpdate) {
                var fakeCallback = function () {};
                flushActQueue(fakeCallback);
            }
            ReactCurrentActQueue.didScheduleLegacyUpdate = didScheduleLegacyUpdate;
            if (error) {
                throw error;
            }
            return result;
        };
        exports.useCallback = function useCallback(callback, deps) {
            return ReactCurrentDispatcher.current.useCallback(callback, deps);
        };
        exports.useContext = function useContext(Context) {
            return ReactCurrentDispatcher.current.useContext(Context);
        };
        exports.useDebugValue = function useDebugValue(value, formatterFn) {
            return ReactCurrentDispatcher.current.useDebugValue(value, formatterFn);
        };
        exports.useDeferredValue = function useDeferredValue(value) {
            return ReactCurrentDispatcher.current.useDeferredValue(value);
        };
        exports.useEffect = function useEffect(create, deps) {
            return ReactCurrentDispatcher.current.useEffect(create, deps);
        };
        exports.useId = function useId() {
            return ReactCurrentDispatcher.current.useId();
        };
        exports.useImperativeHandle = function useImperativeHandle(ref, create, deps) {
            return ReactCurrentDispatcher.current.useImperativeHandle(ref, create, deps);
        };
        exports.useInsertionEffect = function useInsertionEffect(create, deps) {
            return ReactCurrentDispatcher.current.useInsertionEffect(create, deps);
        };
        exports.useLayoutEffect = function useLayoutEffect(create, deps) {
            return ReactCurrentDispatcher.current.useLayoutEffect(create, deps);
        };
        exports.useMemo = function useMemo(create, deps) {
            return ReactCurrentDispatcher.current.useMemo(create, deps);
        };
        exports.useReducer = function useReducer(reducer, initialArg, init) {
            return ReactCurrentDispatcher.current.useReducer(reducer, initialArg, init);
        };
        exports.useRef = function useRef(initialValue) {
            return ReactCurrentDispatcher.current.useRef(initialValue);
        };
        exports.useState = function useState(initialState) {
            return ReactCurrentDispatcher.current.useState(initialState);
        };
        exports.useSyncExternalStore = function useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
            return ReactCurrentDispatcher.current.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
        };
        exports.useTransition = function useTransition() {
            return ReactCurrentDispatcher.current.useTransition();
        };
        exports.version = ReactVersion;
    })();
}