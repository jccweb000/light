'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var tslib = require('tslib');
var jsxRuntime = require('@emotion/react/jsx-runtime');
var styled = require('@emotion/styled');
var react = require('@emotion/react');

// 旋转动画
var rotate = react.keyframes(templateObject_1 || (templateObject_1 = tslib.__makeTemplateObject(["\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n"], ["\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n"])));
var StyledSvg = styled.svg(templateObject_2 || (templateObject_2 = tslib.__makeTemplateObject(["\n  animation: ", " 1s linear infinite;\n"], ["\n  animation: ", " 1s linear infinite;\n"])), rotate);
/**
 * Loading 组件用于显示加载状态
 * @component
 */
var LoadingIcon = function (_a) {
    // const theme = useTheme();
    var _b = _a.size, size = _b === void 0 ? 24 : _b, customColor = _a.color, className = _a.className, style = _a.style, children = _a.children;
    // const { primary } = theme.self.colors;
    // 生成唯一的 id
    var id = Math.random().toString(36).substring(2, 15);
    var color = customColor;
    return (jsxRuntime.jsx(StyledSvg, { className: className, style: style, width: size, height: size, viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', children: children ? (children) : (jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [jsxRuntime.jsx("mask", { id: "mask0_".concat(id), style: { maskType: 'alpha' }, maskUnits: 'userSpaceOnUse', x: '0', y: '0', width: '24', height: '24', children: jsxRuntime.jsx("rect", { width: '24', height: '24', fill: '#D9D9D9' }) }), jsxRuntime.jsxs("g", { mask: "url(#mask0_".concat(id, ")"), children: [jsxRuntime.jsx("g", { clipPath: "url(#paint0_angular_".concat(id, "_clip_path)"), "data-figma-skip-parse": 'true', children: jsxRuntime.jsx("g", { transform: 'matrix(-0.00629904 -0.00791025 0.00766348 -0.00610253 11.9999 11.9999)', children: jsxRuntime.jsx("foreignObject", { x: '-1163.81', y: '-1163.81', width: '2327.63', height: '2327.63', children: jsxRuntime.jsx("div", { style: {
                                            background: "conic-gradient(from 90deg,rgba(6, 100, 222, 0) 0deg,".concat(color, " 283.223deg,rgba(6, 100, 222, 0) 360deg)"),
                                            height: '100%',
                                            width: '100%',
                                            opacity: 1,
                                        } }) }) }) }), jsxRuntime.jsx("path", { d: 'M20.6601 6.9999C21.3434 8.18347 21.7619 9.43334 21.9156 10.7495C22.0693 12.0657 21.9799 13.3441 21.6474 14.585C21.3149 15.8258 20.7531 16.9777 19.962 18.0407C19.1708 19.1037 18.1834 19.9768 16.9999 20.6602C15.8019 21.3518 14.5484 21.7724 13.2394 21.9219C11.9305 22.0714 10.6556 21.9799 9.4148 21.6475C8.17399 21.315 7.02209 20.7532 5.95909 19.962C4.8961 19.1708 4.02293 18.1835 3.3396 16.9999C3.19793 16.7545 3.16218 16.5009 3.23233 16.2391C3.30249 15.9773 3.46025 15.7755 3.70562 15.6339C3.951 15.4922 4.2046 15.4565 4.46642 15.5266C4.72824 15.5968 4.92998 15.7545 5.07165 15.9999C6.17998 17.9196 7.79851 19.1646 9.92723 19.735C12.056 20.3054 14.0802 20.0364 15.9999 18.9281C17.9195 17.8198 19.1646 16.2012 19.735 14.0725C20.3054 11.9438 20.0364 9.91959 18.9281 7.9999C17.8197 6.08021 16.2012 4.83517 14.0725 4.26478C11.9437 3.69439 9.91954 3.96336 7.99985 5.0717C7.75448 5.21337 7.50088 5.24912 7.23906 5.17897C6.97724 5.10881 6.77549 4.95105 6.63383 4.70567C6.49216 4.4603 6.45641 4.2067 6.52656 3.94488C6.59671 3.68306 6.75448 3.48131 6.99985 3.33965C8.18342 2.65631 9.43329 2.23781 10.7495 2.08414C12.0656 1.93047 13.3441 2.01987 14.5849 2.35235C15.8257 2.68482 16.9755 3.24303 18.0344 4.02698C19.0932 4.81093 19.9684 5.8019 20.6601 6.9999Z', "data-figma-gradient-fill": '{"type":"GRADIENT_ANGULAR","stops":[{"color":{"r":0.025513010099530220,"g":0.39258059859275818,"b":0.87259203195571899,"a":0.0},"position":0.0},{"color":{"r":0.31372550129890442,"g":0.46666666865348816,"b":0.84313726425170898,"a":1.0},"position":0.78672921657562256}],"stopsVar":[{"color":{"r":0.025513010099530220,"g":0.39258059859275818,"b":0.87259203195571899,"a":0.0},"position":0.0},{"color":{"r":0.31372550129890442,"g":0.46666666865348816,"b":0.84313726425170898,"a":1.0},"position":0.78672921657562256}],"transform":{"m00":-12.598076820373535,"m01":15.326966285705566,"m02":10.635407447814941,"m10":-15.820507049560547,"m11":-12.205063819885254,"m12":26.012685775756836},"opacity":1.0,"blendMode":"NORMAL","visible":true}' })] }), jsxRuntime.jsx("defs", { children: jsxRuntime.jsx("clipPath", { id: "paint0_angular_".concat(id, "_clip_path"), children: jsxRuntime.jsx("path", { d: 'M20.6601 6.9999C21.3434 8.18347 21.7619 9.43334 21.9156 10.7495C22.0693 12.0657 21.9799 13.3441 21.6474 14.585C21.3149 15.8258 20.7531 16.9777 19.962 18.0407C19.1708 19.1037 18.1834 19.9768 16.9999 20.6602C15.8019 21.3518 14.5484 21.7724 13.2394 21.9219C11.9305 22.0714 10.6556 21.9799 9.4148 21.6475C8.17399 21.315 7.02209 20.7532 5.95909 19.962C4.8961 19.1708 4.02293 18.1835 3.3396 16.9999C3.19793 16.7545 3.16218 16.5009 3.23233 16.2391C3.30249 15.9773 3.46025 15.7755 3.70562 15.6339C3.951 15.4922 4.2046 15.4565 4.46642 15.5266C4.72824 15.5968 4.92998 15.7545 5.07165 15.9999C6.17998 17.9196 7.79851 19.1646 9.92723 19.735C12.056 20.3054 14.0802 20.0364 15.9999 18.9281C17.9195 17.8198 19.1646 16.2012 19.735 14.0725C20.3054 11.9438 20.0364 9.91959 18.9281 7.9999C17.8197 6.08021 16.2012 4.83517 14.0725 4.26478C11.9437 3.69439 9.91954 3.96336 7.99985 5.0717C7.75448 5.21337 7.50088 5.24912 7.23906 5.17897C6.97724 5.10881 6.77549 4.95105 6.63383 4.70567C6.49216 4.4603 6.45641 4.2067 6.52656 3.94488C6.59671 3.68306 6.75448 3.48131 6.99985 3.33965C8.18342 2.65631 9.43329 2.23781 10.7495 2.08414C12.0656 1.93047 13.3441 2.01987 14.5849 2.35235C15.8257 2.68482 16.9755 3.24303 18.0344 4.02698C19.0932 4.81093 19.9684 5.8019 20.6601 6.9999Z' }) }) })] })) }));
};
/**
 * Loading 组件
 * 用于显示加载中状态的动画组件
 */
var Loading = function (_a) {
    var restProps = tslib.__rest(_a, []);
    return jsxRuntime.jsx(LoadingIcon, tslib.__assign({}, restProps));
};
var templateObject_1, templateObject_2;

exports.Loading = Loading;
exports.default = Loading;
//# sourceMappingURL=index.js.map
