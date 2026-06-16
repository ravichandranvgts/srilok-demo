/* @ds-bundle: {"format":3,"namespace":"QAManagerDesignSystem_80437c","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"KPICard","sourcePath":"components/core/KPICard.jsx"},{"name":"Tabs","sourcePath":"components/core/Tabs.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"af4b824f2bd5","components/core/Button.jsx":"bba62f7006e2","components/core/Card.jsx":"456bb5905a14","components/core/KPICard.jsx":"6d33559272e7","components/core/Tabs.jsx":"6f8b133fb620","components/forms/Input.jsx":"24bb3d755a34","components/forms/Select.jsx":"cdb725f89efa","ui_kits/qa-dashboard/BugAnalyticsScreen.jsx":"f799c4f0db51","ui_kits/qa-dashboard/DashboardScreen.jsx":"ce211af75945","ui_kits/qa-dashboard/Icons.jsx":"d3f8c2d5c742","ui_kits/qa-dashboard/LoginScreen.jsx":"b967f0b4f073","ui_kits/qa-dashboard/Shell.jsx":"c4784feb79e7","ui_kits/qa-dashboard/TestCasesScreen.jsx":"d90db235e9c3","ui_kits/qa-dashboard/data.js":"2442f2b6eed4"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.QAManagerDesignSystem_80437c = window.QAManagerDesignSystem_80437c || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma-exact badge color pairs, keyed by status */
const STATUS = {
  pass: {
    bg: 'var(--badge-pass-bg)',
    fg: 'var(--badge-pass-fg)',
    label: 'Passed'
  },
  fail: {
    bg: 'var(--badge-fail-bg)',
    fg: 'var(--badge-fail-fg)',
    label: 'Failed'
  },
  warning: {
    bg: 'var(--badge-warn-bg)',
    fg: 'var(--badge-warn-fg)',
    label: 'Warning'
  },
  skipped: {
    bg: 'var(--badge-skip-bg)',
    fg: 'var(--badge-skip-fg)',
    label: 'Skipped'
  },
  running: {
    bg: 'var(--badge-run-bg)',
    fg: 'var(--badge-run-fg)',
    label: 'Running'
  }
};

/**
 * Badge — pill status indicator. Pass a `status` for Figma-exact colors,
 * or `dot` to prefix a small status dot.
 */
function Badge({
  status = 'pass',
  children,
  dot = false,
  style = {},
  ...rest
}) {
  const c = STATUS[status] || STATUS.skipped;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '5px 14px',
      borderRadius: 'var(--radius-pill)',
      background: c.bg,
      color: c.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      fontWeight: 600,
      lineHeight: 1.3,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: c.fg,
      flexShrink: 0
    }
  }), children || c.label);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    padding: '6px 12px',
    fontSize: 12,
    borderRadius: 6,
    gap: 5
  },
  md: {
    padding: '10px 20px',
    fontSize: 14,
    borderRadius: 8,
    gap: 6
  }
};

/**
 * Button — primary action control for the QA Manager UI.
 * Variants: primary (filled violet), secondary (outlined), danger, ghost.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  icon = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = SIZES[size] || SIZES.md;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    padding: s.padding,
    fontSize: s.fontSize,
    fontWeight: 600,
    fontFamily: 'var(--font-sans)',
    lineHeight: 1.2,
    letterSpacing: '-0.1px',
    borderRadius: s.borderRadius,
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transition: 'all 0.16s cubic-bezier(0.4,0,0.2,1)',
    transform: press && !disabled ? 'scale(0.97)' : 'translateY(0)',
    whiteSpace: 'nowrap'
  };
  const variants = {
    primary: {
      background: 'var(--primary)',
      color: '#fff',
      boxShadow: hover && !disabled ? '0 4px 16px rgba(var(--primary-rgb),0.38)' : '0 2px 8px rgba(var(--primary-rgb),0.28)',
      filter: hover && !disabled ? 'brightness(1.08)' : 'none',
      ...(hover && !disabled ? {
        transform: 'translateY(-1px)'
      } : {})
    },
    secondary: {
      background: hover && !disabled ? 'var(--bg-hover)' : 'var(--bg-card)',
      color: 'var(--ink)',
      borderColor: hover && !disabled ? 'rgba(var(--primary-rgb),0.35)' : '#B4B2A9',
      boxShadow: 'var(--shadow-sm)'
    },
    danger: {
      background: hover && !disabled ? 'rgba(var(--fail-rgb),0.18)' : 'var(--fail-soft)',
      color: 'var(--fail)',
      borderColor: 'rgba(var(--fail-rgb),0.20)'
    },
    ghost: {
      background: hover && !disabled ? 'var(--bg-hover)' : 'transparent',
      color: 'var(--ink-soft)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      ...base,
      ...(variants[variant] || variants.primary),
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center'
    }
  }, icon), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — base surface container. White on light surface, soft shadow,
 * 12px radius. Optional title/subtitle header and right-aligned action.
 */
function Card({
  title,
  subtitle,
  action,
  children,
  padding = 24,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--bg-card)',
      border: '1px solid var(--line)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-md)',
      padding,
      ...style
    }
  }, rest), (title || action) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: subtitle ? 16 : 14
    }
  }, /*#__PURE__*/React.createElement("div", null, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--ink)',
      lineHeight: 1.2
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--ink-soft)',
      marginTop: 3
    }
  }, subtitle)), action), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/KPICard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * KPICard — metric tile with uppercase label, large value, and a tinted
 * icon chip. Used across the QA dashboards.
 */
function KPICard({
  label,
  value,
  icon = null,
  color = 'var(--primary)',
  sub,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: 'var(--bg-card)',
      border: '1px solid var(--line)',
      borderColor: hover ? 'rgba(var(--primary-rgb),0.22)' : 'var(--line)',
      borderRadius: 16,
      boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-md)',
      padding: '16px 18px 14px',
      transition: 'box-shadow 0.2s, border-color 0.2s',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      textTransform: 'uppercase',
      letterSpacing: '0.11em',
      fontWeight: 700,
      color: 'var(--ink-soft)'
    }
  }, label), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 7,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      color,
      background: `color-mix(in srgb, ${color} 14%, transparent)`
    }
  }, icon)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: 'var(--ink)',
      lineHeight: 1
    }
  }, value), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: 'var(--ink-mute)',
      marginTop: 8,
      fontFamily: 'var(--font-mono)'
    }
  }, sub));
}
Object.assign(__ds_scope, { KPICard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/KPICard.jsx", error: String((e && e.message) || e) }); }

// components/core/Tabs.jsx
try { (() => {
/**
 * Tabs — pill-style segmented control. `items` is an array of
 * { value, label }; `value` is the active value.
 */
function Tabs({
  items = [],
  value,
  onChange,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      gap: 2,
      padding: 3,
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--line)',
      background: 'rgba(0,0,0,0.03)',
      width: 'fit-content',
      ...style
    }
  }, items.map(it => {
    const active = it.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      type: "button",
      onClick: () => onChange && onChange(it.value),
      style: {
        border: 'none',
        padding: '7px 16px',
        borderRadius: 'var(--radius-pill)',
        fontSize: 12,
        fontWeight: 600,
        fontFamily: 'var(--font-sans)',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        transition: 'all 0.16s ease',
        background: active ? 'var(--primary)' : 'transparent',
        color: active ? '#fff' : 'var(--ink-soft)',
        boxShadow: active ? '0 2px 8px rgba(var(--primary-rgb),0.25)' : 'none'
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — labelled text field with focus ring matching the brand primary.
 */
function Input({
  label,
  hint,
  error,
  style = {},
  wrapStyle = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrapStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--ink-soft)',
      marginBottom: 5,
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      width: '100%',
      padding: '9px 12px',
      border: '1px solid',
      borderColor: error ? 'var(--fail)' : focus ? 'var(--primary)' : 'var(--line)',
      borderRadius: 8,
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      background: 'var(--bg-card)',
      color: 'var(--ink)',
      outline: 'none',
      boxShadow: focus ? `0 0 0 3px ${error ? 'rgba(var(--fail-rgb),0.12)' : 'rgba(var(--primary-rgb),0.12)'}` : 'none',
      transition: 'border-color 0.14s, box-shadow 0.14s',
      ...style
    }
  }, rest)), (hint || error) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: error ? 'var(--fail)' : 'var(--ink-mute)',
      marginTop: 5
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Select — labelled dropdown matching Input styling. `options` is an
 * array of strings or { value, label } objects.
 */
function Select({
  label,
  options = [],
  style = {},
  wrapStyle = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const norm = options.map(o => typeof o === 'string' ? {
    value: o,
    label: o
  } : o);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrapStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--ink-soft)',
      marginBottom: 5,
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      width: '100%',
      padding: '9px 32px 9px 12px',
      border: '1px solid',
      borderColor: focus ? 'var(--primary)' : 'var(--line)',
      borderRadius: 8,
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      background: 'var(--bg-card)',
      color: 'var(--ink)',
      outline: 'none',
      cursor: 'pointer',
      appearance: 'none',
      WebkitAppearance: 'none',
      boxShadow: focus ? '0 0 0 3px rgba(var(--primary-rgb),0.12)' : 'none',
      transition: 'border-color 0.14s, box-shadow 0.14s',
      ...style
    }
  }, rest), norm.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 11,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: 'var(--ink-soft)',
      fontSize: 11
    }
  }, "\u25BE")));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// ui_kits/qa-dashboard/BugAnalyticsScreen.jsx
try { (() => {
/* BugAnalyticsScreen — defect intelligence: severity stats, table, AI insight. */
function BugAnalyticsScreen() {
  const QADS = window.QAManagerDesignSystem_80437c;
  const d = window.QAData;
  const sevClr = {
    Critical: 'var(--fail)',
    High: 'var(--warning)',
    Medium: 'var(--primary)',
    Low: 'var(--skipped)'
  };
  const stats = [{
    label: 'Open',
    val: 17,
    clr: 'var(--fail)'
  }, {
    label: 'Resolved (30d)',
    val: 142,
    clr: 'var(--pass)'
  }, {
    label: 'Avg MTTR',
    val: '1.8d',
    clr: 'var(--primary)'
  }, {
    label: 'Prod Leaks',
    val: 4,
    clr: 'var(--warning)'
  }];
  const sevBars = [{
    sev: 'Critical',
    open: 3,
    closed: 21
  }, {
    sev: 'High',
    open: 6,
    closed: 48
  }, {
    sev: 'Medium',
    open: 5,
    closed: 52
  }, {
    sev: 'Low',
    open: 3,
    closed: 21
  }];
  const maxBar = Math.max(...sevBars.flatMap(b => [b.open, b.closed]));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 40px 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      font: '700 28px var(--font-sans)',
      letterSpacing: '-0.8px',
      color: 'var(--ink)'
    }
  }, "Bug Analytics"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '5px 0 0',
      font: '13px var(--font-sans)',
      color: 'var(--ink-soft)'
    }
  }, "AI defect intelligence across all projects")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 14,
      marginBottom: 16
    }
  }, stats.map(s => /*#__PURE__*/React.createElement(QADS.Card, {
    key: s.label,
    padding: 18
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 28px var(--font-sans)',
      letterSpacing: '-0.02em',
      color: s.clr,
      lineHeight: 1
    }
  }, s.val), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 10px var(--font-sans)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--ink-soft)',
      marginTop: 8
    }
  }, s.label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(QADS.Card, {
    title: "Defects by Severity",
    subtitle: "Open vs resolved"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      marginTop: 4
    }
  }, sevBars.map(b => /*#__PURE__*/React.createElement("div", {
    key: b.sev
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: '11px var(--font-sans)',
      marginBottom: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: sevClr[b.sev]
    }
  }, b.sev), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-mute)'
    }
  }, b.open, " open \xB7 ", b.closed, " resolved")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      height: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${b.open / maxBar * 100}%`,
      background: sevClr[b.sev],
      borderRadius: 3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${b.closed / maxBar * 100}%`,
      background: 'color-mix(in srgb, var(--pass) 45%, transparent)',
      borderRadius: 3
    }
  })))))), /*#__PURE__*/React.createElement(QADS.Card, {
    title: "AI Insight",
    subtitle: "Generated from defect history",
    action: /*#__PURE__*/React.createElement(QADS.Badge, {
      status: "running",
      dot: true
    }, "Beta")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      padding: '12px 14px',
      borderRadius: 10,
      background: 'var(--primary-50)',
      border: '1px solid rgba(83,74,183,0.15)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--primary)',
      flexShrink: 0,
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "brain",
    size: 16,
    sw: 2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '13px var(--font-sans)',
      color: 'var(--primary-900)',
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("b", null, "Checkout"), " accounts for 41% of critical defects this sprint. Multi-currency tax logic is the top recurring root cause \u2014 consider a focused regression suite.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      padding: '12px 14px',
      borderRadius: 10,
      background: 'var(--warning-soft)',
      border: '1px solid rgba(186,117,23,0.18)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--warning)',
      flexShrink: 0,
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "clock",
    size: 16,
    sw: 2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '13px var(--font-sans)',
      color: 'var(--ink)',
      lineHeight: 1.5
    }
  }, "MTTR rose 22% week-over-week. 3 high-severity defects have been open longer than 5 days."))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg-card)',
      border: '1px solid var(--line)',
      borderRadius: 12,
      boxShadow: 'var(--shadow-md)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['ID', 'Defect', 'Module', 'Severity', 'Owner', 'Status'].map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: baTh
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, d.defects.map(b => /*#__PURE__*/React.createElement("tr", {
    key: b.id
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...baTd,
      font: '600 11px var(--font-mono)',
      color: 'var(--primary)'
    }
  }, b.id), /*#__PURE__*/React.createElement("td", {
    style: {
      ...baTd,
      fontWeight: 500
    }
  }, b.title), /*#__PURE__*/React.createElement("td", {
    style: baTd
  }, b.module), /*#__PURE__*/React.createElement("td", {
    style: baTd
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      font: '700 11px var(--font-sans)',
      color: sevClr[b.severity]
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: sevClr[b.severity]
    }
  }), b.severity)), /*#__PURE__*/React.createElement("td", {
    style: {
      ...baTd,
      color: 'var(--ink-soft)'
    }
  }, b.owner), /*#__PURE__*/React.createElement("td", {
    style: baTd
  }, /*#__PURE__*/React.createElement(QADS.Badge, {
    status: b.status
  }))))))));
}
window.BugAnalyticsScreen = BugAnalyticsScreen;
const baTh = {
  textAlign: 'left',
  padding: '11px 16px',
  font: '700 10px var(--font-sans)',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'var(--ink-soft)',
  borderBottom: '1px solid var(--line)',
  whiteSpace: 'nowrap',
  background: 'rgba(244,243,238,0.7)'
};
const baTd = {
  padding: '12px 16px',
  borderBottom: '1px solid var(--line-soft)',
  font: '13px var(--font-sans)',
  color: 'var(--ink)'
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/qa-dashboard/BugAnalyticsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/qa-dashboard/DashboardScreen.jsx
try { (() => {
/* DashboardScreen — KPIs, execution donut, trend, projects, sources, activity. */
const QADS = window.QAManagerDesignSystem_80437c;
function Donut({
  data,
  size = 168
}) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let acc = 0;
  const stops = data.map(d => {
    const start = acc / total * 360;
    acc += d.value;
    const end = acc / total * 360;
    return `${d.color} ${start}deg ${end}deg`;
  }).join(', ');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: `conic-gradient(${stops})`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 26,
      borderRadius: '50%',
      background: 'var(--bg-card)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 24px var(--font-sans)',
      letterSpacing: '-0.02em',
      color: 'var(--ink)',
      lineHeight: 1
    }
  }, total.toLocaleString()), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '9px var(--font-sans)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      color: 'var(--ink-soft)',
      marginTop: 3
    }
  }, "total")));
}
function TrendBars({
  values,
  days
}) {
  const max = Math.max(...values);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 8,
      height: 120,
      paddingTop: 8
    }
  }, values.map((v, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      height: '100%',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 9px var(--font-mono)',
      color: 'var(--ink-mute)'
    }
  }, v, "%"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 26,
      height: `${v / max * 100}%`,
      borderRadius: '4px 4px 0 0',
      background: v >= 90 ? 'var(--pass)' : v >= 70 ? 'var(--warning)' : 'var(--fail)',
      opacity: 0.85
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '9px var(--font-sans)',
      color: 'var(--ink-soft)'
    }
  }, days[i]))));
}
function rateColor(r) {
  return r >= 90 ? 'var(--pass)' : r >= 70 ? 'var(--warning)' : 'var(--fail)';
}
function DashboardScreen() {
  const d = window.QAData;
  const total = d.donut.reduce((s, x) => s + x.value, 0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 40px 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 24,
      flexWrap: 'wrap',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      font: '700 28px var(--font-sans)',
      letterSpacing: '-0.8px',
      color: 'var(--ink)'
    }
  }, "QA Dashboard"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '5px 0 0',
      font: '13px var(--font-sans)',
      color: 'var(--ink-soft)'
    }
  }, "Thursday, Jun 12 \xB7 12 projects \xB7 8 members")), /*#__PURE__*/React.createElement(QADS.Button, {
    icon: /*#__PURE__*/React.createElement(window.Icon, {
      name: "plus",
      size: 15
    })
  }, "New Project")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 14,
      marginBottom: 16
    }
  }, d.kpis.map(k => /*#__PURE__*/React.createElement(QADS.KPICard, {
    key: k.id,
    label: k.label,
    value: k.value,
    sub: k.sub,
    color: k.color,
    icon: /*#__PURE__*/React.createElement(window.Icon, {
      name: k.icon,
      size: 14,
      sw: 2
    })
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: 16,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(QADS.Card, {
    title: "Test Execution",
    subtitle: `${total.toLocaleString()} results across all projects`,
    action: /*#__PURE__*/React.createElement(QADS.Badge, {
      status: "pass",
      dot: true
    }, "Live")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Donut, {
    data: d.donut
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 5,
      width: '100%'
    }
  }, d.donut.map(x => /*#__PURE__*/React.createElement("div", {
    key: x.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      font: '11px var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: x.color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      color: 'var(--ink-soft)'
    }
  }, x.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: 'var(--ink)'
    }
  }, x.value))))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 10px var(--font-sans)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--ink-soft)',
      marginBottom: 4
    }
  }, "7-Day Pass Rate"), /*#__PURE__*/React.createElement(TrendBars, {
    values: d.trend,
    days: d.trendDays
  })))), /*#__PURE__*/React.createElement(QADS.Card, {
    title: "Projects",
    subtitle: `${d.projects.length} active`,
    action: /*#__PURE__*/React.createElement("a", {
      style: linkStyle
    }, "View all \u203A")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, d.projects.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 8px',
      borderRadius: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: rateColor(p.rate),
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      font: '500 12px var(--font-sans)',
      color: 'var(--ink)'
    }
  }, p.name), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 12px var(--font-sans)',
      color: rateColor(p.rate)
    }
  }, p.rate, "%"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '10px var(--font-sans)',
      color: 'var(--ink-mute)'
    }
  }, p.tcs, " TCs")))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(QADS.Card, {
    title: "Execution Sources",
    subtitle: "Pass rate by test runner"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13
    }
  }, d.sources.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.name
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      marginBottom: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      font: '600 12px var(--font-sans)',
      color: 'var(--ink)'
    }
  }, s.name), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '10px var(--font-sans)',
      color: 'var(--ink-mute)'
    }
  }, s.total, " results"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 12px var(--font-sans)',
      color: rateColor(s.rate)
    }
  }, s.rate, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 5,
      background: 'var(--line)',
      borderRadius: 3,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${s.rate}%`,
      height: '100%',
      background: s.color,
      borderRadius: 3
    }
  })))))), /*#__PURE__*/React.createElement(QADS.Card, {
    title: "Recent Activity",
    subtitle: "Latest defects & runs"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 11
    }
  }, d.activity.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: a.color,
      background: `color-mix(in srgb, ${a.color} 14%, transparent)`
    }
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: a.icon,
    size: 13,
    sw: 2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 12px var(--font-sans)',
      color: 'var(--ink)',
      lineHeight: 1.35,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, a.msg), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '10px var(--font-sans)',
      color: 'var(--ink-soft)',
      marginTop: 2
    }
  }, a.sub)), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '9px var(--font-mono)',
      color: 'var(--ink-mute)',
      flexShrink: 0
    }
  }, a.time)))))));
}
const linkStyle = {
  font: '10px var(--font-sans)',
  color: 'var(--ink-soft)',
  textDecoration: 'none',
  cursor: 'pointer'
};
window.DashboardScreen = DashboardScreen;
window.rateColor = rateColor;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/qa-dashboard/DashboardScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/qa-dashboard/Icons.jsx
try { (() => {
/* Lucide-derived icons (MIT) as small React components.
   Stroke style matches the QA Manager app: 1.8 default / 2.2 active. */
const ic = (paths, {
  size = 16,
  sw = 1.8,
  ...rest
} = {}) => React.createElement('svg', {
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: sw,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  ...rest
}, paths.map((d, i) => React.createElement('path', {
  key: i,
  d
})));
const circle = (cx, cy, r) => React.createElement('circle', {
  cx,
  cy,
  r,
  key: cx + '' + cy + r
});
function Icon({
  name,
  size = 16,
  sw = 1.8,
  style
}) {
  const P = {
    dashboard: ['M3 3h7v9H3z', 'M14 3h7v5h-7z', 'M14 12h7v9h-7z', 'M3 16h7v5H3z'],
    layers: ['m12 2 9 5-9 5-9-5 9-5Z', 'm3 12 9 5 9-5', 'm3 17 9 5 9-5'],
    gauge: ['m12 14 4-4', 'M3.34 19a10 10 0 1 1 17.32 0'],
    shield: ['M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z', 'M12 8v4', 'M12 16h.01'],
    brain: ['M12 5a3 3 0 1 0-5.997.142', 'M12 5a3 3 0 1 1 5.997.142', 'M6 18a4 4 0 0 1-1.967-.516', 'M12 13a4 4 0 0 1 4 4', 'M12 5v8'],
    book: ['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'],
    check: ['M21.801 10A10 10 0 1 1 17 3.335', 'm9 11 3 3L22 4'],
    x: ['m15 9-6 6', 'm9 9 6 6'],
    bug: ['m8 2 1.88 1.88', 'M14.12 3.88 16 2', 'M9 7.13v-1a3.003 3.003 0 1 1 6 0v1', 'M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6', 'M12 20v-9', 'M6.53 9C4.6 8.8 3 7.1 3 5', 'M6 13H2', 'M3 21c0-2.1 1.7-3.9 3.8-4', 'M20.97 5c0 2.1-1.6 3.8-3.5 4', 'M22 13h-4', 'M17.2 17c2.1.1 3.8 1.9 3.8 4'],
    zap: ['M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z'],
    users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
    activity: ['M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2'],
    target: ['M22 12h-4', 'M6 12H2', 'M12 6V2', 'M12 22v-4'],
    play: ['m6 3 14 9-14 9V3z'],
    chevronRight: ['m9 18 6-6-6-6'],
    chevronLeft: ['m15 18-6-6 6-6'],
    search: ['m21 21-4.34-4.34'],
    bell: ['M10.268 21a2 2 0 0 0 3.464 0', 'M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326'],
    plus: ['M5 12h14', 'M12 5v14'],
    sun: ['M12 3v1', 'M12 20v1', 'M3 12h1', 'M20 12h1', 'm5.6 5.6.7.7', 'm18.4 5.6-.7.7', 'm17.7 17.7.7.7', 'm6.3 17.7-.7.7'],
    filter: ['M3 6h18', 'M7 12h10', 'M10 18h4'],
    edit: ['M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7', 'm18.5 2.5 3 3L12 15l-4 1 1-4Z'],
    trash: ['M3 6h18', 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6', 'M8 6V4h6v2', 'M10 11v6', 'M14 11v6'],
    eye: ['M2.06 12.34a1 1 0 0 1 0-.68A10.94 10.94 0 0 1 12 5c4.4 0 8.2 2.6 9.94 6.66a1 1 0 0 1 0 .68A10.94 10.94 0 0 1 12 19c-4.4 0-8.2-2.6-9.94-6.66Z'],
    upload: ['M12 3v12', 'm17 8-5-5-5 5', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'],
    clock: ['M12 6v6l4 2'],
    arrowUp: ['m5 12 7-7 7 7', 'M12 19V5']
  };
  const extra = {
    check: [circle(12, 12, 0)],
    // none
    eye: [circle(12, 12, 3)],
    sun: [circle(12, 12, 4)],
    search: [circle(11, 11, 8)],
    target: [circle(12, 12, 10), circle(12, 12, 6)],
    clock: [circle(12, 12, 10)],
    x: [circle(12, 12, 10)]
  };
  const svgPaths = P[name] || [];
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: sw,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    style
  }, [...svgPaths.map((d, i) => React.createElement('path', {
    key: 'p' + i,
    d
  })), ...(extra[name] || [])]);
}
window.Icon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/qa-dashboard/Icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/qa-dashboard/LoginScreen.jsx
try { (() => {
/* LoginScreen — JWT-style auth entry, split panel. */
function LoginScreen({
  onLogin
}) {
  const QADS = window.QAManagerDesignSystem_80437c;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: '100%',
      background: 'var(--surface)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: 'var(--surface-dark)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '48px 52px',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -80,
      right: -80,
      width: 320,
      height: 320,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(83,74,183,0.35), transparent 70%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    width: "40",
    height: "28",
    alt: ""
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 16px var(--font-sans)',
      color: '#fff'
    }
  }, "QA Manager"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 9px var(--font-sans)',
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      color: '#7B72D4',
      marginTop: 2
    }
  }, "Test Management"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '800 44px var(--font-sans)',
      letterSpacing: '-1.2px',
      lineHeight: '48px',
      color: '#fff',
      maxWidth: 420
    }
  }, "Track every test run across all suites."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '16px var(--font-sans)',
      color: 'rgba(255,255,255,0.55)',
      marginTop: 16,
      maxWidth: 380,
      lineHeight: 1.5
    }
  }, "Projects, test cases, defects, analytics and one-click reports \u2014 from a single dashboard."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(QADS.Badge, {
    status: "pass",
    dot: true
  }, "94% pass"), /*#__PURE__*/React.createElement(QADS.Badge, {
    status: "running",
    dot: true
  }, "12 projects"))), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '12px var(--font-sans)',
      color: 'rgba(255,255,255,0.35)',
      position: 'relative'
    }
  }, "\xA9 2026 Vishgyana \xB7 QA Manager")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      onLogin();
    },
    style: {
      width: 340,
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 24px var(--font-sans)',
      letterSpacing: '-0.4px',
      color: 'var(--ink)'
    }
  }, "Welcome back"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '14px var(--font-sans)',
      color: 'var(--ink-soft)',
      marginTop: 4
    }
  }, "Sign in to your QA workspace.")), /*#__PURE__*/React.createElement(QADS.Input, {
    label: "Email",
    type: "email",
    defaultValue: "priya@vishgyana.com"
  }), /*#__PURE__*/React.createElement(QADS.Input, {
    label: "Password",
    type: "password",
    defaultValue: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      font: '12px var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      color: 'var(--ink-soft)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    defaultChecked: true,
    style: {
      accentColor: 'var(--primary)'
    }
  }), " Remember me"), /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--primary)',
      textDecoration: 'none',
      fontWeight: 600
    }
  }, "Forgot password?")), /*#__PURE__*/React.createElement(QADS.Button, {
    type: "submit",
    style: {
      width: '100%',
      justifyContent: 'center',
      padding: '12px 20px'
    }
  }, "Sign in"))));
}
window.LoginScreen = LoginScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/qa-dashboard/LoginScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/qa-dashboard/Shell.jsx
try { (() => {
/* Shell — sidebar + topbar layout for the QA Manager kit. */
const NAV = [{
  id: 'dashboard',
  label: 'Dashboard',
  icon: 'dashboard'
}, {
  id: 'projects',
  label: 'Projects',
  icon: 'layers'
}, {
  id: 'coverage',
  label: 'TC Coverage',
  icon: 'gauge'
}, {
  id: 'bug-analytics',
  label: 'Bug Analytics',
  icon: 'shield'
}, {
  id: 'ai-convert',
  label: 'AI Converter',
  icon: 'brain'
}];
const ADMIN_NAV = [{
  id: 'team',
  label: 'Team Members',
  icon: 'users'
}, {
  id: 'knowledge',
  label: 'Knowledge Base',
  icon: 'book'
}];
function SidebarLink({
  item,
  active,
  onClick
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      width: '100%',
      padding: '9px 12px',
      borderRadius: 10,
      border: 'none',
      borderLeft: `2px solid ${active ? 'var(--primary)' : 'transparent'}`,
      background: active ? 'var(--bg-hover)' : hover ? 'rgba(0,0,0,0.03)' : 'transparent',
      color: active ? 'var(--primary)' : hover ? '#1F2937' : 'rgba(0,0,0,0.45)',
      font: '500 12px var(--font-sans)',
      cursor: 'pointer',
      textAlign: 'left',
      transition: 'all 0.14s',
      marginBottom: 2
    }
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: item.icon,
    size: 16,
    sw: active ? 2.2 : 1.6
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: active ? 600 : 500
    }
  }, item.label));
}
function Shell({
  screen,
  setScreen,
  onLogout,
  children
}) {
  const d = window.QAData;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: '100%',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 248,
      minWidth: 248,
      background: 'var(--bg-card)',
      borderRight: '1px solid var(--line)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 16px 18px',
      borderBottom: '1px solid var(--line)',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.svg",
    width: "34",
    height: "24",
    alt: ""
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '0.02em',
      color: 'var(--ink)'
    }
  }, "QA Manager"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: 'rgba(83,74,183,0.6)',
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      marginTop: 2,
      fontWeight: 700
    }
  }, "Test Management"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      padding: '14px 10px',
      flex: 1,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      color: 'rgba(83,74,183,0.45)',
      fontWeight: 700,
      padding: '0 6px',
      margin: '6px 0 6px'
    }
  }, "Navigation"), NAV.map(n => /*#__PURE__*/React.createElement(SidebarLink, {
    key: n.id,
    item: n,
    active: screen === n.id,
    onClick: () => setScreen(n.id)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      color: 'rgba(83,74,183,0.45)',
      fontWeight: 700,
      padding: '0 6px',
      margin: '16px 0 6px'
    }
  }, "Admin"), ADMIN_NAV.map(n => /*#__PURE__*/React.createElement(SidebarLink, {
    key: n.id,
    item: n,
    active: screen === n.id,
    onClick: () => setScreen(n.id)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '6px 10px 12px',
      borderRadius: 14,
      background: 'rgba(83,74,183,0.04)',
      border: '1px solid rgba(83,74,183,0.14)',
      padding: '10px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("dotlottie-player", {
    src: "../../assets/Robot.lottie",
    autoplay: true,
    loop: true,
    style: {
      width: 46,
      height: 46
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--ink)'
    }
  }, "Hi, ", d.user.name.split(' ')[0], "! \uD83D\uDC4B"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      fontWeight: 600,
      color: 'var(--primary)',
      marginTop: 2
    }
  }, "Find one more bug! \uD83D\uDD25")))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      height: 56,
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      background: 'var(--bg-elevated)',
      borderBottom: '1px solid var(--line)',
      boxShadow: '0 1px 0 rgba(0,0,0,0.06)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: 'rgba(0,0,0,0.03)',
      border: '1px solid var(--line)',
      borderRadius: 10,
      padding: '8px 14px',
      width: 280
    }
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "search",
    size: 14,
    style: {
      color: 'var(--ink-soft)'
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search test cases, defects\u2026",
    style: {
      flex: 1,
      border: 'none',
      background: 'none',
      outline: 'none',
      font: '12px var(--font-sans)',
      color: 'var(--ink)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '10px var(--font-mono)',
      color: 'var(--ink-mute)',
      border: '1px solid var(--line)',
      borderRadius: 4,
      padding: '1px 5px'
    }
  }, "\u2318K")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: iconBtn
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "sun",
    size: 16,
    style: {
      color: 'var(--ink-soft)'
    }
  })), /*#__PURE__*/React.createElement("button", {
    style: iconBtn
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "bell",
    size: 16,
    style: {
      color: 'var(--ink-soft)'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onLogout,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '5px 12px 5px 6px',
      borderRadius: 10,
      border: '1px solid var(--line)',
      background: 'rgba(0,0,0,0.02)',
      cursor: 'pointer'
    },
    title: "Log out"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: '50%',
      background: 'rgba(83,74,183,0.14)',
      border: '1px solid rgba(83,74,183,0.22)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: '700 11px var(--font-sans)',
      color: 'var(--primary)'
    }
  }, d.user.initials), /*#__PURE__*/React.createElement("span", {
    style: {
      lineHeight: 1.25
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: '600 11px var(--font-sans)',
      color: 'var(--ink)'
    }
  }, d.user.name), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: '9px var(--font-sans)',
      color: 'var(--ink-soft)'
    }
  }, d.user.role))))), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      overflowY: 'auto',
      background: 'var(--surface)'
    }
  }, children)));
}
const iconBtn = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 34,
  height: 34,
  borderRadius: 10,
  background: 'rgba(0,0,0,0.03)',
  border: '1px solid var(--line)',
  cursor: 'pointer'
};
window.Shell = Shell;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/qa-dashboard/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/qa-dashboard/TestCasesScreen.jsx
try { (() => {
/* TestCasesScreen — filterable test case table. */
function TestCasesScreen() {
  const QADS = window.QAManagerDesignSystem_80437c;
  const d = window.QAData;
  const [tab, setTab] = React.useState('all');
  const [priority, setPriority] = React.useState('All');
  const [q, setQ] = React.useState('');
  const rows = d.testCases.filter(t => (tab === 'all' || t.type.toLowerCase() === tab) && (priority === 'All' || t.priority === priority) && (q === '' || (t.title + t.id).toLowerCase().includes(q.toLowerCase())));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 40px 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 20,
      gap: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      font: '700 28px var(--font-sans)',
      letterSpacing: '-0.8px',
      color: 'var(--ink)'
    }
  }, "Test Cases"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '5px 0 0',
      font: '13px var(--font-sans)',
      color: 'var(--ink-soft)'
    }
  }, "Atlas Checkout \xB7 ", d.testCases.length, " cases \xB7 68% automated")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(QADS.Button, {
    variant: "secondary",
    icon: /*#__PURE__*/React.createElement(window.Icon, {
      name: "upload",
      size: 15
    })
  }, "Import Excel"), /*#__PURE__*/React.createElement(QADS.Button, {
    icon: /*#__PURE__*/React.createElement(window.Icon, {
      name: "plus",
      size: 15
    })
  }, "Add Case"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginBottom: 16,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(QADS.Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      value: 'all',
      label: 'All'
    }, {
      value: 'ui',
      label: 'UI'
    }, {
      value: 'mobile',
      label: 'Mobile'
    }, {
      value: 'backend',
      label: 'Backend'
    }, {
      value: 'load',
      label: 'Load'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 150
    }
  }, /*#__PURE__*/React.createElement(QADS.Select, {
    options: ['All', 'P1', 'P2', 'P3'],
    value: priority,
    onChange: e => setPriority(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 180,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      color: 'var(--ink-soft)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "search",
    size: 14
  })), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Search cases\u2026",
    style: {
      width: '100%',
      padding: '9px 12px 9px 34px',
      border: '1px solid var(--line)',
      borderRadius: 8,
      font: '13px var(--font-sans)',
      background: 'var(--bg-card)',
      color: 'var(--ink)',
      outline: 'none'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--bg-card)',
      border: '1px solid var(--line)',
      borderRadius: 12,
      boxShadow: 'var(--shadow-md)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['ID', 'Title', 'Module', 'Type', 'Priority', 'Auto', 'Status', ''].map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: thStyle
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map(t => /*#__PURE__*/React.createElement(Row, {
    key: t.id,
    t: t
  })), rows.length === 0 && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 8,
    style: {
      textAlign: 'center',
      padding: 40,
      color: 'var(--ink-mute)',
      font: '13px var(--font-sans)'
    }
  }, "No test cases match these filters."))))));
}
function Row({
  t
}) {
  const QADS = window.QAManagerDesignSystem_80437c;
  const [hover, setHover] = React.useState(false);
  const prClr = t.priority === 'P1' ? 'var(--fail)' : t.priority === 'P2' ? 'var(--warning)' : 'var(--skipped)';
  return /*#__PURE__*/React.createElement("tr", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: hover ? 'var(--bg-hover)' : 'transparent'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      font: '600 11px var(--font-mono)',
      color: 'var(--primary)'
    }
  }, t.id), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      fontWeight: 500
    }
  }, t.title), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, t.module), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '600 11px var(--font-sans)',
      color: 'var(--ink-soft)'
    }
  }, t.type)), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 11px var(--font-sans)',
      color: prClr
    }
  }, t.priority)), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, t.automated ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--pass)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "zap",
    size: 14,
    sw: 2
  })) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-mute)'
    }
  }, "\u2014")), /*#__PURE__*/React.createElement("td", {
    style: tdStyle
  }, /*#__PURE__*/React.createElement(QADS.Badge, {
    status: t.status
  })), /*#__PURE__*/React.createElement("td", {
    style: {
      ...tdStyle,
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 6,
      opacity: hover ? 1 : 0.35,
      transition: 'opacity 0.15s'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: actBtn
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "eye",
    size: 14,
    style: {
      color: 'var(--ink-soft)'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: actBtn
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "edit",
    size: 14,
    style: {
      color: 'var(--ink-soft)'
    }
  })))));
}
const thStyle = {
  textAlign: 'left',
  padding: '11px 16px',
  font: '700 10px var(--font-sans)',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'var(--ink-soft)',
  borderBottom: '1px solid var(--line)',
  whiteSpace: 'nowrap',
  background: 'rgba(244,243,238,0.7)'
};
const tdStyle = {
  padding: '12px 16px',
  borderBottom: '1px solid var(--line-soft)',
  font: '13px var(--font-sans)',
  color: 'var(--ink)'
};
const actBtn = {
  display: 'inline-flex',
  padding: 4,
  borderRadius: 5,
  cursor: 'pointer'
};
window.TestCasesScreen = TestCasesScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/qa-dashboard/TestCasesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/qa-dashboard/data.js
try { (() => {
/* Mock data for the QA Manager dashboard kit. */
window.QAData = {
  user: {
    name: 'Priya Menon',
    email: 'priya@vishgyana.com',
    role: 'admin',
    initials: 'PM'
  },
  kpis: [{
    id: 'tc',
    label: 'Total Test Cases',
    value: '1,284',
    sub: 'across 12 projects',
    icon: 'dashboard',
    color: 'var(--primary)'
  }, {
    id: 'auto',
    label: 'Automation Coverage',
    value: '68.4%',
    sub: '879 automated',
    icon: 'zap',
    color: 'var(--warning)'
  }, {
    id: 'pass',
    label: 'Avg Pass Rate',
    value: '94.2%',
    sub: 'last 7 days',
    icon: 'check',
    color: 'var(--pass)'
  }, {
    id: 'bugs',
    label: 'Open Defects',
    value: '17',
    sub: '3 critical',
    icon: 'bug',
    color: 'var(--fail)'
  }],
  donut: [{
    name: 'Pass',
    value: 1043,
    color: 'var(--pass)'
  }, {
    name: 'Fail',
    value: 64,
    color: 'var(--fail)'
  }, {
    name: 'Warning',
    value: 51,
    color: 'var(--warning)'
  }, {
    name: 'Skipped',
    value: 46,
    color: 'var(--skipped)'
  }],
  trend: [62, 78, 71, 88, 94, 83, 96],
  // pass % per day
  trendDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  projects: [{
    name: 'Atlas Checkout',
    rate: 96,
    tcs: 312
  }, {
    name: 'Helios Mobile',
    rate: 88,
    tcs: 204
  }, {
    name: 'Orbit API',
    rate: 91,
    tcs: 176
  }, {
    name: 'Nimbus Web',
    rate: 64,
    tcs: 142
  }, {
    name: 'Vega Payments',
    rate: 99,
    tcs: 98
  }],
  sources: [{
    name: 'Playwright',
    total: 642,
    rate: 95,
    color: 'var(--pass)'
  }, {
    name: 'JMeter',
    total: 318,
    rate: 88,
    color: 'var(--primary)'
  }, {
    name: 'Excel',
    total: 204,
    rate: 91,
    color: 'var(--warning)'
  }, {
    name: 'Manual',
    total: 120,
    rate: 79,
    color: 'var(--skipped)'
  }],
  activity: [{
    icon: 'bug',
    color: 'var(--fail)',
    msg: 'Checkout total miscalculates tax on multi-currency carts',
    sub: 'BUG-204 · Critical · Atlas Checkout',
    time: '4m'
  }, {
    icon: 'play',
    color: 'var(--pass)',
    msg: 'Regression — Atlas Checkout v3.2',
    sub: '312 results · 301 pass · 11 fail',
    time: '22m'
  }, {
    icon: 'bug',
    color: 'var(--warning)',
    msg: 'Push notification delayed on Android 14',
    sub: 'BUG-201 · High · Helios Mobile',
    time: '1h'
  }, {
    icon: 'play',
    color: 'var(--pass)',
    msg: 'Smoke — Orbit API nightly',
    sub: '176 results · 160 pass · 16 fail',
    time: '3h'
  }, {
    icon: 'bug',
    color: 'var(--skipped)',
    msg: 'Tooltip overflow on narrow viewports',
    sub: 'BUG-198 · Low · Nimbus Web',
    time: '5h'
  }],
  testCases: [{
    id: 'TC-001',
    title: 'Guest checkout completes with valid card',
    module: 'Checkout',
    type: 'UI',
    priority: 'P1',
    status: 'pass',
    automated: true
  }, {
    id: 'TC-014',
    title: 'Tax recalculates on currency switch',
    module: 'Checkout',
    type: 'UI',
    priority: 'P1',
    status: 'fail',
    automated: true
  }, {
    id: 'TC-022',
    title: 'Cart persists across session timeout',
    module: 'Cart',
    type: 'Backend',
    priority: 'P2',
    status: 'pass',
    automated: true
  }, {
    id: 'TC-031',
    title: 'Apple Pay sheet opens on supported device',
    module: 'Payments',
    type: 'Mobile',
    priority: 'P2',
    status: 'warning',
    automated: false
  }, {
    id: 'TC-045',
    title: 'Order API handles 5k concurrent requests',
    module: 'Orders',
    type: 'Load',
    priority: 'P1',
    status: 'pass',
    automated: true
  }, {
    id: 'TC-052',
    title: 'Refund webhook idempotency',
    module: 'Payments',
    type: 'Backend',
    priority: 'P2',
    status: 'skipped',
    automated: false
  }, {
    id: 'TC-061',
    title: 'Address autocomplete suggests valid ZIPs',
    module: 'Checkout',
    type: 'UI',
    priority: 'P3',
    status: 'pass',
    automated: true
  }, {
    id: 'TC-070',
    title: 'Inventory sync after partial fulfillment',
    module: 'Orders',
    type: 'DB',
    priority: 'P2',
    status: 'running',
    automated: true
  }],
  defects: [{
    id: 'BUG-204',
    title: 'Checkout total miscalculates tax on multi-currency carts',
    severity: 'Critical',
    status: 'fail',
    module: 'Checkout',
    owner: 'A. Rao'
  }, {
    id: 'BUG-201',
    title: 'Push notification delayed on Android 14',
    severity: 'High',
    status: 'running',
    module: 'Mobile',
    owner: 'J. Kim'
  }, {
    id: 'BUG-198',
    title: 'Tooltip overflow on narrow viewports',
    severity: 'Low',
    status: 'skipped',
    module: 'Nimbus',
    owner: 'S. Patel'
  }, {
    id: 'BUG-192',
    title: 'Refund webhook retries on 200 response',
    severity: 'High',
    status: 'fail',
    module: 'Payments',
    owner: 'A. Rao'
  }, {
    id: 'BUG-187',
    title: 'Session token not cleared on logout',
    severity: 'Medium',
    status: 'pass',
    module: 'Auth',
    owner: 'M. Oni'
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/qa-dashboard/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.KPICard = __ds_scope.KPICard;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

})();
