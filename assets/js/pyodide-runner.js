/**
 * Interactive In-Browser Python Runner (Pyodide WebAssembly)
 * Lazy-loads Pyodide from jsDelivr CDN on first "Run" click.
 * Includes a full browser-side `kilojoule` compatibility layer (Quantity units,
 * idealgas, realfluid Water & R134a tables, state tables, and inline SVG diagrams)
 * so all 41 ME 200 chapters run live in the browser with zero backend server.
 */
(function () {
  "use strict";

  const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js";
  const PYODIDE_INDEX = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";

  let pyodidePromise = null;
  let iapwsPromise = null;

  const PYTHON_BOOTSTRAP = `
import sys, io, math, types, re

# 1. Minimal IPython.display shim
_ipy = types.ModuleType("IPython")
_ipy_disp = types.ModuleType("IPython.display")
class Image:
    def __init__(self, *args, **kwargs): pass
class Markdown:
    def __init__(self, data=""): self.data = data
def display(*args, **kwargs):
    for a in args:
        if hasattr(a, "data"): print(a.data)
_ipy_disp.Image = Image
_ipy_disp.Markdown = Markdown
_ipy_disp.display = display
_ipy.display = _ipy_disp
_ipy.get_ipython = lambda: None
sys.modules["IPython"] = _ipy
sys.modules["IPython.display"] = _ipy_disp

# 2. Pint-compatible Quantity & unit engine (SI + US Customary + parenthesized compounds)
_UNIT_DEFS = {
    "": (1.0, (0, 0, 0, 0)),
    "dimensionless": (1.0, (0, 0, 0, 0)),
    "rad": (1.0, (0, 0, 0, 0)),
    "m": (1.0, (1, 0, 0, 0)),
    "meter": (1.0, (1, 0, 0, 0)),
    "cm": (1e-2, (1, 0, 0, 0)),
    "mm": (1e-3, (1, 0, 0, 0)),
    "nm": (1e-9, (1, 0, 0, 0)),
    "km": (1e3, (1, 0, 0, 0)),
    "ft": (0.3048, (1, 0, 0, 0)),
    "in": (0.0254, (1, 0, 0, 0)),
    "m^2": (1.0, (2, 0, 0, 0)),
    "m^3": (1.0, (3, 0, 0, 0)),
    "L": (1e-3, (3, 0, 0, 0)),
    "kg": (1.0, (0, 1, 0, 0)),
    "kilogram_dry_air": (1.0, (0, 1, 0, 0)),
    "kilogram_water": (1.0, (0, 1, 0, 0)),
    "g": (1e-3, (0, 1, 0, 0)),
    "mg": (1e-6, (0, 1, 0, 0)),
    "mol": (1e-3, (0, 1, 0, 0)),
    "kmol": (1.0, (0, 1, 0, 0)),
    "pound": (0.45359237, (0, 1, 0, 0)),
    "lbm": (0.45359237, (0, 1, 0, 0)),
    "s": (1.0, (0, 0, 1, 0)),
    "min": (60.0, (0, 0, 1, 0)),
    "minute": (60.0, (0, 0, 1, 0)),
    "hr": (3600.0, (0, 0, 1, 0)),
    "hour": (3600.0, (0, 0, 1, 0)),
    "h": (3600.0, (0, 0, 1, 0)),
    "K": (1.0, (0, 0, 0, 1)),
    "degK": (1.0, (0, 0, 0, 1)),
    "degR": (5.0 / 9.0, (0, 0, 0, 1)),
    "delta_degC": (1.0, (0, 0, 0, 1)),
    "delta_degF": (5.0 / 9.0, (0, 0, 0, 1)),
    "N": (1.0, (1, 1, -2, 0)),
    "kN": (1e3, (1, 1, -2, 0)),
    "lbf": (4.4482216152605, (1, 1, -2, 0)),
    "Pa": (1.0, (-1, 1, -2, 0)),
    "pascal": (1.0, (-1, 1, -2, 0)),
    "kPa": (1e3, (-1, 1, -2, 0)),
    "MPa": (1e6, (-1, 1, -2, 0)),
    "bar": (1e5, (-1, 1, -2, 0)),
    "atm": (101325.0, (-1, 1, -2, 0)),
    "psi": (6894.757293168, (-1, 1, -2, 0)),
    "J": (1.0, (2, 1, -2, 0)),
    "joule": (1.0, (2, 1, -2, 0)),
    "kJ": (1e3, (2, 1, -2, 0)),
    "MJ": (1e6, (2, 1, -2, 0)),
    "Btu": (1055.05585262, (2, 1, -2, 0)),
    "BTU": (1055.05585262, (2, 1, -2, 0)),
    "W": (1.0, (2, 1, -3, 0)),
    "kW": (1e3, (2, 1, -3, 0)),
    "MW": (1e6, (2, 1, -3, 0)),
    "hp": (745.6998715822702, (2, 1, -3, 0)),
}

def _parse_unit(u_str):
    u = (u_str or "").strip()
    if u in ("degC", "°C", "C"):
        return (1.0, (0, 0, 0, 1), "degC")
    if u in ("degF", "°F", "F"):
        return (5.0 / 9.0, (0, 0, 0, 1), "degF")
    if u in _UNIT_DEFS:
        f, d = _UNIT_DEFS[u]
        return (f, d, u)
    norm = u.replace("**", "^").replace(" ", "").replace("(", "").replace(")", "")
    parts = norm.split("/")
    scale = 1.0
    dims = [0, 0, 0, 0]
    for idx, part in enumerate(parts):
        sign = 1 if idx == 0 else -1
        for tok in part.split("*"):
            if not tok:
                continue
            if "^" in tok:
                base, exp_s = tok.split("^", 1)
                exp = int(exp_s)
            else:
                base, exp = tok, 1
            if base not in _UNIT_DEFS:
                return (1.0, (0, 0, 0, 0), u)
            bf, bd = _UNIT_DEFS[base]
            scale *= (bf ** (sign * exp))
            for k in range(4):
                dims[k] += sign * exp * bd[k]
    return (scale, tuple(dims), u)

def _dim_label(dims):
    labels = {
        (0, 0, 0, 0): "",
        (1, 0, 0, 0): "m",
        (2, 0, 0, 0): "m^2",
        (3, 0, 0, 0): "m^3",
        (0, 1, 0, 0): "kg",
        (0, 0, 1, 0): "s",
        (0, 0, 0, 1): "K",
        (1, 0, -1, 0): "m/s",
        (-1, 1, -2, 0): "Pa",
        (2, 1, -2, 0): "J",
        (2, 1, -3, 0): "W",
        (3, -1, 0, 0): "m^3/kg",
        (-3, 1, 0, 0): "kg/m^3",
        (2, 0, -2, 0): "J/kg",
        (2, 0, -2, -1): "J/(kg*K)",
    }
    return labels.get(dims, "")

class Quantity:
    def __init__(self, value, unit=""):
        if isinstance(value, Quantity):
            self._si = value._si
            self._dims = value._dims
            self.unit = unit or value.unit
            self.magnitude = value.magnitude
            return
        scale, dims, norm_u = _parse_unit(unit)
        self._dims = dims
        self.unit = norm_u
        self.magnitude = float(value)
        if norm_u == "degC":
            self._si = float(value) + 273.15
        elif norm_u == "degF":
            self._si = (float(value) + 459.67) * 5.0 / 9.0
        else:
            self._si = float(value) * scale

    def to(self, target_unit):
        scale, dims, norm_u = _parse_unit(target_unit)
        q = Quantity.__new__(Quantity)
        q._si = self._si
        q._dims = self._dims
        q.unit = norm_u
        if norm_u == "degC":
            q.magnitude = self._si - 273.15
        elif norm_u == "degF":
            q.magnitude = self._si * 9.0 / 5.0 - 459.67
        else:
            q.magnitude = self._si / scale
        return q

    @property
    def units(self):
        return Quantity(1.0, self.unit)

    def to_base_units(self):
        return Quantity._from_si(self._si, self._dims)

    @staticmethod
    def _from_si(si_val, dims):
        q = Quantity.__new__(Quantity)
        q._si = float(si_val)
        q._dims = dims
        q.unit = _dim_label(dims)
        q.magnitude = float(si_val)
        return q

    def __neg__(self):
        return Quantity._from_si(-self._si, self._dims).to(self.unit) if self.unit else Quantity._from_si(-self._si, self._dims)
    def __pos__(self):
        return self
    def __abs__(self):
        return Quantity._from_si(abs(self._si), self._dims).to(self.unit) if self.unit else Quantity._from_si(abs(self._si), self._dims)

    def __mul__(self, other):
        if isinstance(other, Quantity):
            dims = tuple(a + b for a, b in zip(self._dims, other._dims))
            return Quantity._from_si(self._si * other._si, dims)
        return Quantity._from_si(self._si * float(other), self._dims)
    def __rmul__(self, other):
        return self.__mul__(other)

    def __truediv__(self, other):
        if isinstance(other, Quantity):
            dims = tuple(a - b for a, b in zip(self._dims, other._dims))
            return Quantity._from_si(self._si / other._si, dims)
        return Quantity._from_si(self._si / float(other), self._dims)
    def __rtruediv__(self, other):
        dims = tuple(-a for a in self._dims)
        return Quantity._from_si(float(other) / self._si, dims)

    def __pow__(self, p):
        dims = tuple(int(round(a * p)) for a in self._dims)
        return Quantity._from_si(self._si ** p, dims)

    def sqrt(self):
        return self ** 0.5

    def __add__(self, other):
        val = other._si if isinstance(other, Quantity) else float(other)
        res = Quantity._from_si(self._si + val, self._dims)
        return res.to(self.unit) if self.unit and self.unit not in ("degC", "degF") else res
    def __radd__(self, other):
        return self.__add__(other)

    def __sub__(self, other):
        val = other._si if isinstance(other, Quantity) else float(other)
        res = Quantity._from_si(self._si - val, self._dims)
        return res.to(self.unit) if self.unit and self.unit not in ("degC", "degF") else res
    def __rsub__(self, other):
        val = other._si if isinstance(other, Quantity) else float(other)
        return Quantity._from_si(val - self._si, self._dims)

    def __lt__(self, other): return self._si < (other._si if isinstance(other, Quantity) else float(other))
    def __le__(self, other): return self._si <= (other._si if isinstance(other, Quantity) else float(other))
    def __gt__(self, other): return self._si > (other._si if isinstance(other, Quantity) else float(other))
    def __ge__(self, other): return self._si >= (other._si if isinstance(other, Quantity) else float(other))
    def __float__(self): return float(self.magnitude)

    def __format__(self, spec):
        clean = spec.replace("~", "").replace("P", "")
        num = format(self.magnitude, clean) if clean else f"{self.magnitude:g}"
        u_disp = "°C" if self.unit == "degC" else self.unit.replace("^", " ** ").replace("/", " / ")
        return f"{num} {u_disp}".strip()

    def __repr__(self):
        return self.__format__(".4g")

def _to_si(val):
    return val._si if isinstance(val, Quantity) else float(val)

# 3. Inline SVG diagram renderer for pv / Ts / Tv / ph / hs diagrams
_ACTIVE_DIAGRAMS = []

class _DummyAx:
    def __init__(self):
        self.lines = []
        self.collections = []
        self.patches = []
    def __getattr__(self, name):
        return lambda *a, **kw: None

class _ThermoDiagram:
    _AXES = {
        "pv": ("v", "m^3/kg", "Specific Volume v (m³/kg)", "p", "kPa", "Pressure P (kPa)", "P–v Diagram"),
        "Ts": ("s", "kJ/(kg*K)", "Specific Entropy s (kJ/kg·K)", "T", "K", "Temperature T (K)", "T–s Diagram"),
        "Tv": ("v", "m^3/kg", "Specific Volume v (m³/kg)", "T", "K", "Temperature T (K)", "T–v Diagram"),
        "ph": ("h", "kJ/kg", "Specific Enthalpy h (kJ/kg)", "p", "kPa", "Pressure P (kPa)", "P–h Diagram"),
        "hs": ("s", "kJ/(kg*K)", "Specific Entropy s (kJ/kg·K)", "h", "kJ/kg", "Specific Enthalpy h (kJ/kg)", "h–s Diagram"),
    }
    def __init__(self, kind="pv", fluid="Air"):
        self.kind = kind
        self.fluid = fluid
        self.points = []
        self.processes = []
        self.ax = _DummyAx()
        _ACTIVE_DIAGRAMS.append(self)

    def _xy(self, st):
        xk, xu, _, yk, yu, _, _ = self._AXES.get(self.kind, self._AXES["pv"])
        if not st or xk not in st or yk not in st:
            return None
        xv = st[xk].to(xu).magnitude if isinstance(st[xk], Quantity) else float(st[xk])
        yv = st[yk].to(yu).magnitude if isinstance(st[yk], Quantity) else float(st[yk])
        return (xv, yv)

    def plot_state(self, st, label="", **kwargs):
        xy = self._xy(st)
        if xy:
            self.points.append((xy[0], xy[1], str(label)))

    def plot_process(self, s1, s2, path="straight", label="", linestyle="-", **kwargs):
        xy1, xy2 = self._xy(s1), self._xy(s2)
        if not (xy1 and xy2):
            return
        x1, y1 = xy1
        x2, y2 = xy2
        pts = []
        steps = 28
        p_norm = (path or "straight").lower()
        k_val = 1.4
        for i in range(steps + 1):
            t = i / steps
            xi = x1 + (x2 - x1) * t
            if self.kind == "pv" and "isotherm" in p_norm and x1 > 0 and xi > 0:
                yi = y1 * x1 / xi
            elif self.kind == "pv" and "isentrop" in p_norm and x1 > 0 and x2 > 0 and y1 > 0 and y2 > 0:
                n_eff = math.log(y2 / y1) / math.log(x1 / x2) if abs(x1 - x2) > 1e-9 else k_val
                yi = y1 * ((x1 / max(xi, 1e-9)) ** n_eff)
            elif self.kind in ("pv", "ph") and "isobar" in p_norm:
                yi = y1
            elif self.kind == "Ts" and ("isobar" in p_norm or "isochor" in p_norm) and y1 > 0 and y2 > 0:
                yi = y1 * ((y2 / y1) ** t)
            else:
                yi = y1 + (y2 - y1) * t
            pts.append((xi, yi))
        self.processes.append((pts, str(label), str(linestyle)))

    def plot_isobar(self, *args, **kwargs): pass
    def plot_isotherm(self, *args, **kwargs): pass
    def plot_isochor(self, *args, **kwargs): pass
    def plot_isentrope(self, *args, **kwargs): pass
    def __getattr__(self, name): return lambda *args, **kwargs: None

    def to_svg(self):
        _, _, xl, _, _, yl, title = self._AXES.get(self.kind, self._AXES["pv"])
        all_x = [pt[0] for pt in self.points] + [xy[0] for pr in self.processes for xy in pr[0]]
        all_y = [pt[1] for pt in self.points] + [xy[1] for pr in self.processes for xy in pr[0]]
        if not all_x or not all_y:
            return ""
        xmin, xmax = min(all_x), max(all_x)
        ymin, ymax = min(all_y), max(all_y)
        dx = max((xmax - xmin) * 0.15, abs(xmin) * 0.1 + 1e-4)
        dy = max((ymax - ymin) * 0.18, abs(ymin) * 0.1 + 1e-4)
        xmin -= dx; xmax += dx; ymin = max(0.0, ymin - dy) if self.kind in ("pv", "ph") else ymin - dy; ymax += dy
        W, H, ml, mr, mt, mb = 520, 270, 60, 24, 24, 42
        pw, ph = W - ml - mr, H - mt - mb
        sx = lambda val: ml + ((val - xmin) / max(xmax - xmin, 1e-9)) * pw
        sy = lambda val: mt + ph - ((val - ymin) / max(ymax - ymin, 1e-9)) * ph
        colors = ["#38bdf8", "#f97316", "#a855f7", "#22c55e", "#ec4899"]
        out = [f'<svg viewBox="0 0 {W} {H}" style="width:100%;max-width:540px;height:auto;background:#0f172a;border-radius:8px;margin-top:8px;display:block;">']
        out.append(f'<line x1="{ml}" y1="{mt}" x2="{ml}" y2="{mt+ph}" stroke="#64748b" stroke-width="1.2"/>')
        out.append(f'<line x1="{ml}" y1="{mt+ph}" x2="{ml+pw}" y2="{mt+ph}" stroke="#64748b" stroke-width="1.2"/>')
        out.append(f'<text x="{ml+pw/2}" y="{H-10}" fill="#cbd5e1" font-size="11" text-anchor="middle" font-family="Inter,sans-serif">{xl}</text>')
        out.append(f'<text x="16" y="{mt+ph/2}" fill="#cbd5e1" font-size="11" text-anchor="middle" font-family="Inter,sans-serif" transform="rotate(-90 16 {mt+ph/2})">{yl}</text>')
        out.append(f'<text x="{ml+pw/2}" y="15" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Live Pyodide {title} ({self.fluid})</text>')
        for idx, (pts, lbl, ls) in enumerate(self.processes):
            col = colors[idx % len(colors)]
            d = " ".join(f"{'M' if i==0 else 'L'}{sx(x):.1f},{sy(y):.1f}" for i,(x,y) in enumerate(pts))
            dash = ' stroke-dasharray="6,4"' if "--" in ls else ""
            out.append(f'<path d="{d}" fill="none" stroke="{col}" stroke-width="2.4"{dash}/>')
            mx, my = pts[len(pts)//2]
            if lbl:
                out.append(f'<text x="{sx(mx)+6:.1f}" y="{sy(my)-6:.1f}" fill="{col}" font-size="10" font-weight="600" font-family="Fira Code,monospace">{lbl}</text>')
        for vx, px, lbl in self.points:
            cx, cy = sx(vx), sy(px)
            out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="4.5" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"/>')
            if lbl:
                out.append(f'<text x="{cx+7:.1f}" y="{cy-5:.1f}" fill="#f8fafc" font-size="10.5" font-weight="700" font-family="Inter,sans-serif">{lbl}</text>')
        out.append("</svg>")
        return "".join(out)

# 4. Ideal Gas properties (Air, N2, O2, CO2, He, Ar, H2, CH4)
# (R [J/kg-K], cp [J/kg-K], s_ref [J/kg-K] at 298.15 K, 100 kPa, mm [kg/kmol])
_IDEAL_DATA = {
    "air": (287.058, 1004.5, 6863.0, 28.97),
    "n2": (296.80, 1039.0, 6839.0, 28.014),
    "nitrogen": (296.80, 1039.0, 6839.0, 28.014),
    "o2": (259.84, 918.0, 6410.0, 32.00),
    "oxygen": (259.84, 918.0, 6410.0, 32.00),
    "co2": (188.92, 846.0, 4858.0, 44.01),
    "co": (296.83, 1040.0, 7060.0, 28.01),
    "h2o": (461.52, 1872.0, 10480.0, 18.015),
    "water": (461.52, 1872.0, 10480.0, 18.015),
    "he": (2077.0, 5193.0, 31500.0, 4.003),
    "helium": (2077.0, 5193.0, 31500.0, 4.003),
    "ar": (208.13, 520.3, 3870.0, 39.948),
    "h2": (4124.2, 14307.0, 64800.0, 2.016),
    "ch4": (518.28, 2226.0, 11600.0, 16.043),
    "methane": (518.28, 2226.0, 11600.0, 16.043),
    "c3h8": (188.55, 1679.0, 6130.0, 44.096),
    "propane": (188.55, 1679.0, 6130.0, 44.096),
    "ammonia": (488.2, 2190.0, 11300.0, 17.031),
    "nh3": (488.2, 2190.0, 11300.0, 17.031),
}

class _IdealGasProps:
    def __init__(self, fluid="Air", unit_system=None):
        self.fluid = fluid
        self._R, self._cp, self._sref, self._mm = _IDEAL_DATA.get(fluid.lower(), _IDEAL_DATA["air"])
        self.R = Quantity(self._R / 1000.0, "kJ/(kg*K)")
        self.mm = Quantity(self._mm, "kg/kmol")
        self._cv = self._cp - self._R
        self.k = self._cp / self._cv

    def _resolve_Tp(self, **kw):
        p = kw.get("p") if kw.get("p") is not None else kw.get("P")
        T = kw.get("T")
        v = kw.get("v")
        h = kw.get("h")
        u = kw.get("u")
        s = kw.get("s")
        t_k = _to_si(T) if T is not None else None
        p_pa = _to_si(p) if p is not None else None
        v_si = _to_si(v) if v is not None else None
        if t_k is None and h is not None:
            t_k = _to_si(h) / self._cp
        if t_k is None and u is not None:
            t_k = _to_si(u) / self._cv
        if t_k is None and p_pa is not None and v_si is not None:
            t_k = (p_pa * v_si) / self._R
        if t_k is None and p_pa is not None and s is not None:
            s_si = _to_si(s)
            t_k = 298.15 * math.exp((s_si - self._sref + self._R * math.log(p_pa / 1e5)) / self._cp)
        if t_k is None and v_si is not None and s is not None:
            s_si = _to_si(s)
            v_ref = (self._R * 298.15) / 1e5
            t_k = 298.15 * math.exp((s_si - self._sref - self._R * math.log(max(v_si, 1e-9) / v_ref)) / self._cv)
            p_pa = (self._R * t_k) / max(v_si, 1e-9)
        if p_pa is None and t_k is not None and v_si is not None:
            p_pa = (self._R * t_k) / v_si
        if p_pa is None and t_k is not None and s is not None:
            s_si = _to_si(s)
            p_pa = 1e5 * math.exp((self._sref + self._cp * math.log(t_k / 298.15) - s_si) / self._R)
        return t_k or 300.0, p_pa or 1e5

    def _kw(self, args, kw, names):
        out = dict(kw)
        for a, n in zip(args, names):
            if n not in out:
                out[n] = a
        return out

    def v(self, *args, **kw):
        t_k, p_pa = self._resolve_Tp(**self._kw(args, kw, ("p", "T")))
        return Quantity((self._R * t_k) / p_pa, "m^3/kg")
    def rho(self, *args, **kw):
        vq = self.v(*args, **kw)
        return Quantity(1.0 / vq.magnitude, "kg/m^3")
    def p(self, *args, **kw):
        _, p_pa = self._resolve_Tp(**self._kw(args, kw, ("T", "v")))
        return Quantity(p_pa / 1000.0, "kPa")
    def T(self, *args, **kw):
        t_k, _ = self._resolve_Tp(**self._kw(args, kw, ("p", "v")))
        return Quantity(t_k, "K")
    def h(self, *args, **kw):
        t_k, _ = self._resolve_Tp(**self._kw(args, kw, ("T", "p")))
        return Quantity((self._cp * t_k) / 1000.0, "kJ/kg")
    def u(self, *args, **kw):
        t_k, _ = self._resolve_Tp(**self._kw(args, kw, ("T", "p")))
        return Quantity((self._cv * t_k) / 1000.0, "kJ/kg")
    def s(self, *args, **kw):
        t_k, p_pa = self._resolve_Tp(**self._kw(args, kw, ("T", "p")))
        s_si = self._sref + self._cp * math.log(max(t_k, 1.0) / 298.15) - self._R * math.log(max(p_pa, 1.0) / 1e5)
        return Quantity(s_si / 1000.0, "kJ/(kg*K)")
    def cp(self, T=None, **kw): return Quantity(self._cp / 1000.0, "kJ/(kg*K)")
    def cv(self, T=None, **kw): return Quantity(self._cv / 1000.0, "kJ/(kg*K)")
    def phase(self, **kw): return "Ideal Gas"
    def pv_diagram(self, **kw): return _ThermoDiagram("pv", self.fluid)
    def Ts_diagram(self, **kw): return _ThermoDiagram("Ts", self.fluid)
    def Tv_diagram(self, **kw): return _ThermoDiagram("Tv", self.fluid)
    def ph_diagram(self, **kw): return _ThermoDiagram("ph", self.fluid)
    def hs_diagram(self, **kw): return _ThermoDiagram("hs", self.fluid)

# 5. Real Fluid properties: Saturated + Subcooled + Superheated tables for Water & R134a
# Rows: (T_C, P_kPa, vf, vg, hf, hg, sf, sg)  [kJ/kg, kJ/kg-K, m^3/kg]
_WATER_SAT = [
    (0.01, 0.6117, 0.001000, 206.00, 0.0, 2500.9, 0.0000, 9.1556),
    (20.0, 2.3392, 0.001002, 57.762, 83.91, 2537.4, 0.2965, 8.6661),
    (45.81, 10.0, 0.001010, 14.670, 191.81, 2583.9, 0.6492, 8.1488),
    (60.06, 20.0, 0.001017, 7.6481, 251.42, 2608.9, 0.8320, 7.9073),
    (81.32, 50.0, 0.001030, 3.2403, 340.54, 2645.2, 1.0912, 7.5931),
    (99.61, 100.0, 0.001043, 1.6941, 417.51, 2675.0, 1.3028, 7.3589),
    (120.21, 200.0, 0.001061, 0.88578, 504.71, 2706.3, 1.5302, 7.1270),
    (151.83, 500.0, 0.001093, 0.37483, 640.09, 2748.1, 1.8604, 6.8207),
    (179.88, 1000.0, 0.001127, 0.19436, 762.51, 2777.1, 2.1381, 6.5850),
    (212.38, 2000.0, 0.001177, 0.09959, 908.47, 2798.3, 2.4467, 6.3390),
    (250.35, 4000.0, 0.001253, 0.04978, 1087.4, 2800.8, 2.7966, 6.0696),
    (295.01, 8000.0, 0.001384, 0.02353, 1317.1, 2758.7, 3.2077, 5.7450),
    (311.00, 10000.0, 0.001453, 0.01803, 1407.9, 2725.5, 3.3603, 5.6159),
    (342.16, 15000.0, 0.001657, 0.01034, 1610.3, 2610.7, 3.6846, 5.3106),
    (373.95, 22064.0, 0.003106, 0.00311, 2084.3, 2084.3, 4.4070, 4.4070),
]

_R134A_SAT = [
    (-40.0, 51.25, 0.0007054, 0.36081, 148.57, 374.00, 0.7962, 1.7630),
    (-26.07, 100.0, 0.0007259, 0.19254, 166.15, 382.89, 0.8693, 1.7465),
    (-10.09, 200.0, 0.0007533, 0.09987, 186.60, 392.64, 0.9488, 1.7315),
    (8.91, 400.0, 0.0007907, 0.05120, 212.08, 403.65, 1.0419, 1.7211),
    (21.55, 600.0, 0.0008199, 0.03430, 229.66, 410.50, 1.1023, 1.7166),
    (31.31, 800.0, 0.0008458, 0.02562, 243.65, 415.44, 1.1484, 1.7126),
    (39.37, 1000.0, 0.0008700, 0.02031, 255.50, 419.16, 1.1862, 1.7091),
    (52.40, 1400.0, 0.0009166, 0.01411, 275.34, 424.30, 1.2471, 1.7014),
    (67.48, 2000.0, 0.0009897, 0.00929, 300.06, 428.05, 1.3193, 1.6871),
    (86.20, 3000.0, 0.001146, 0.00528, 336.11, 425.25, 1.4193, 1.6531),
    (101.06, 4059.0, 0.001953, 0.00195, 389.64, 389.64, 1.5621, 1.5621),
]

def _interp_sat(tbl, col_idx, val, use_log=False):
    xs = [math.log(r[col_idx]) if use_log else r[col_idx] for r in tbl]
    qv = math.log(max(val, 1e-6)) if use_log else val
    if qv <= xs[0]: return tbl[0]
    if qv >= xs[-1]: return tbl[-1]
    for i in range(len(xs) - 1):
        if xs[i] <= qv <= xs[i + 1]:
            f = (qv - xs[i]) / max(xs[i + 1] - xs[i], 1e-12)
            return tuple(tbl[i][j] + f * (tbl[i + 1][j] - tbl[i][j]) for j in range(len(tbl[0])))
    return tbl[-1]

class _RealFluidProps:
    def __init__(self, fluid="Water", unit_system=None):
        self.fluid = fluid
        fl = fluid.lower().replace("-", "")
        self._is_r134a = ("134" in fl)
        self._tbl = _R134A_SAT if self._is_r134a else _WATER_SAT
        self._cp_v = 0.92 if self._is_r134a else 2.08   # kJ/(kg*K) vapor
        self._R_v = 0.0815 if self._is_r134a else 0.4615 # kJ/(kg*K) vapor
        _crit = {
            "water": (647.10, 22064.0, 18.015, 0.4615),
            "r134a": (374.21, 4059.3, 102.03, 0.0815),
            "methane": (190.56, 4599.2, 16.043, 0.5183),
            "ch4": (190.56, 4599.2, 16.043, 0.5183),
            "co2": (304.13, 7377.3, 44.01, 0.1889),
            "ammonia": (405.40, 11333.0, 17.031, 0.4882),
            "nh3": (405.40, 11333.0, 17.031, 0.4882),
        }
        tc, pc, mm, rv = _crit.get(fl, _crit["r134a"] if self._is_r134a else _crit["water"])
        self.T_critical = Quantity(tc, "K")
        self.p_critical = Quantity(pc, "kPa")
        self.mm = Quantity(mm, "kg/kmol")
        self.R = Quantity(rv, "kJ/(kg*K)")

    def _state_iapws(self, p_kpa, t_c, x_val, h, s, v):
        try:
            from iapws import IAPWS97
        except Exception:
            return None
        try:
            st = None
            p_mpa = p_kpa / 1000.0 if p_kpa is not None else None
            t_k = t_c + 273.15 if t_c is not None else None
            if p_mpa is not None and x_val is not None:
                st = IAPWS97(P=p_mpa, x=max(0.0, min(1.0, x_val)))
            elif t_k is not None and x_val is not None:
                st = IAPWS97(T=t_k, x=max(0.0, min(1.0, x_val)))
            elif p_mpa is not None and h is not None:
                st = IAPWS97(P=p_mpa, h=_to_si(h) / 1000.0)
            elif p_mpa is not None and s is not None:
                st = IAPWS97(P=p_mpa, s=_to_si(s) / 1000.0)
            elif p_mpa is not None and t_k is not None:
                st = IAPWS97(P=p_mpa, T=t_k)
            if st is None or st.h is None or st.v is None:
                return None
            return {
                "T": float(st.T),
                "p": float(st.P) * 1000.0,
                "v": float(st.v),
                "h": float(st.h),
                "u": float(st.u),
                "s": float(st.s),
                "x": float(st.x if st.x is not None else 0.0),
                "phase": str(st.phase or "Water"),
            }
        except Exception:
            return None

    def _state(self, **kw):
        p = kw.get("p") if kw.get("p") is not None else kw.get("P")
        T = kw.get("T")
        x = kw.get("x")
        h = kw.get("h")
        s = kw.get("s")
        v = kw.get("v")
        u = kw.get("u")

        p_kpa = _to_si(p) / 1000.0 if p is not None else None
        t_c = _to_si(T) - 273.15 if T is not None else None
        x_val = float(x.magnitude if isinstance(x, Quantity) else x) if x is not None else None

        if self.fluid.lower() == "water":
            exact = self._state_iapws(p_kpa, t_c, x_val, h, s, v)
            if exact is not None:
                return exact

        # Lookup saturation row by P or T
        if p_kpa is not None:
            sat = _interp_sat(self._tbl, 1, p_kpa, use_log=True)
            t_sat = sat[0]
        elif t_c is not None:
            sat = _interp_sat(self._tbl, 0, t_c, use_log=False)
            p_kpa = sat[1]
            t_sat = t_c
        else:
            sat = _interp_sat(self._tbl, 1, 101.325, use_log=True)
            p_kpa, t_sat = 101.325, sat[0]

        _, _, vf, vg, hf, hg, sf, sg = sat

        # Case 1: Quality x explicitly given
        if x_val is not None:
            xc = max(0.0, min(1.0, x_val))
            vv = vf + xc * (vg - vf)
            hh = hf + xc * (hg - hf)
            ss = sf + xc * (sg - sf)
            uu = hh - p_kpa * vv
            return {"T": t_sat + 273.15, "p": p_kpa, "v": vv, "h": hh, "u": uu, "s": ss, "x": xc, "phase": "Two-Phase"}

        # Case 2: (p, h) given
        if h is not None:
            hh = _to_si(h) / 1000.0
            if hh <= hf:
                t_est = t_sat - (hf - hh) / (1.4 if self._is_r134a else 4.184)
                return {"T": t_est + 273.15, "p": p_kpa, "v": vf, "h": hh, "u": hh - p_kpa*vf, "s": sf - (hf-hh)/max(t_sat+273.15, 200.0), "x": 0.0, "phase": "Subcooled Liquid"}
            if hh <= hg:
                xc = (hh - hf) / max(hg - hf, 1e-6)
                vv = vf + xc * (vg - vf)
                ss = sf + xc * (sg - sf)
                return {"T": t_sat + 273.15, "p": p_kpa, "v": vv, "h": hh, "u": hh - p_kpa*vv, "s": ss, "x": xc, "phase": "Two-Phase"}
            dt = (hh - hg) / self._cp_v
            t_k = t_sat + 273.15 + dt
            ss = sg + self._cp_v * math.log(t_k / (t_sat + 273.15))
            vv = vg * (t_k / (t_sat + 273.15))
            return {"T": t_k, "p": p_kpa, "v": vv, "h": hh, "u": hh - p_kpa*vv, "s": ss, "x": 1.0, "phase": "Superheated Vapor"}

        # Case 3: (p, s) given
        if s is not None:
            ss = _to_si(s) / 1000.0
            if ss <= sf:
                return {"T": t_sat + 273.15, "p": p_kpa, "v": vf, "h": hf, "u": hf - p_kpa*vf, "s": ss, "x": 0.0, "phase": "Subcooled Liquid"}
            if ss <= sg:
                xc = (ss - sf) / max(sg - sf, 1e-6)
                vv = vf + xc * (vg - vf)
                hh = hf + xc * (hg - hf)
                return {"T": t_sat + 273.15, "p": p_kpa, "v": vv, "h": hh, "u": hh - p_kpa*vv, "s": ss, "x": xc, "phase": "Two-Phase"}
            t_k = (t_sat + 273.15) * math.exp((ss - sg) / self._cp_v)
            hh = hg + self._cp_v * (t_k - (t_sat + 273.15))
            vv = vg * (t_k / (t_sat + 273.15))
            return {"T": t_k, "p": p_kpa, "v": vv, "h": hh, "u": hh - p_kpa*vv, "s": ss, "x": 1.0, "phase": "Superheated Vapor"}

        # Case 4: (p or T, v) given
        if v is not None:
            vv = _to_si(v)
            if vv <= vf:
                return {"T": t_sat + 273.15, "p": p_kpa, "v": vv, "h": hf, "u": hf - p_kpa*vv, "s": sf, "x": 0.0, "phase": "Subcooled Liquid"}
            if vv <= vg:
                xc = (vv - vf) / max(vg - vf, 1e-9)
                hh = hf + xc * (hg - hf)
                ss = sf + xc * (sg - sf)
                return {"T": t_sat + 273.15, "p": p_kpa, "v": vv, "h": hh, "u": hh - p_kpa*vv, "s": ss, "x": xc, "phase": "Two-Phase"}
            t_k = (t_sat + 273.15) * (vv / max(vg, 1e-6))
            hh = hg + self._cp_v * (t_k - (t_sat + 273.15))
            ss = sg + self._cp_v * math.log(max(t_k, 100.0) / (t_sat + 273.15))
            return {"T": t_k, "p": p_kpa, "v": vv, "h": hh, "u": hh - p_kpa*vv, "s": ss, "x": 1.0, "phase": "Superheated Vapor"}

        # Case 5: (p, T) given
        if t_c is None:
            t_c = t_sat
        if t_c < t_sat - 1e-3:
            # Subcooled liquid: evaluate sat at T
            satT = _interp_sat(self._tbl, 0, t_c, use_log=False)
            vv = satT[2]
            if not self._is_r134a and 0.0 <= t_c <= 100.0:
                rho0 = (999.83952 + 16.945176*t_c - 7.9870401e-3*t_c**2
                        - 46.170461e-6*t_c**3 + 105.56302e-9*t_c**4 - 280.54253e-12*t_c**5) / (1.0 + 16.879850e-3*t_c)
                vv = 1.0 / (rho0 * (1.0 + 4.52e-10 * (p_kpa * 1000.0 - 101325.0)))
            hh = satT[4] + vv * (p_kpa - satT[1])
            ss = satT[6]
            return {"T": t_c + 273.15, "p": p_kpa, "v": vv, "h": hh, "u": hh - p_kpa*vv, "s": ss, "x": 0.0, "phase": "Subcooled Liquid"}
        # Superheated vapor
        t_k = t_c + 273.15
        dt = max(0.0, t_c - t_sat)
        hh = hg + self._cp_v * dt
        ss = sg + self._cp_v * math.log(t_k / (t_sat + 273.15))
        vv = vg * (t_k / (t_sat + 273.15))
        return {"T": t_k, "p": p_kpa, "v": vv, "h": hh, "u": hh - p_kpa*vv, "s": ss, "x": 1.0, "phase": "Superheated Vapor"}

    def _kw(self, args, kw, names):
        out = dict(kw)
        for a, n in zip(args, names):
            if n not in out:
                out[n] = a
        return out

    def rho(self, *args, **kw):
        st = self._state(**self._kw(args, kw, ("p", "T")))
        return Quantity(1.0 / st["v"], "kg/m^3")
    def v(self, *args, **kw):
        st = self._state(**self._kw(args, kw, ("p", "T")))
        return Quantity(st["v"], "m^3/kg")
    def h(self, *args, **kw):
        st = self._state(**self._kw(args, kw, ("p", "T")))
        return Quantity(st["h"], "kJ/kg")
    def u(self, *args, **kw):
        st = self._state(**self._kw(args, kw, ("p", "T")))
        return Quantity(st["u"], "kJ/kg")
    def s(self, *args, **kw):
        st = self._state(**self._kw(args, kw, ("p", "T")))
        return Quantity(st["s"], "kJ/(kg*K)")
    def T(self, *args, **kw):
        st = self._state(**self._kw(args, kw, ("p", "x")))
        return Quantity(st["T"], "K")
    def p(self, *args, **kw):
        st = self._state(**self._kw(args, kw, ("T", "x")))
        return Quantity(st["p"], "kPa")
    def x(self, *args, **kw):
        st = self._state(**self._kw(args, kw, ("p", "h")))
        return Quantity(st["x"], "")
    def phase(self, *args, **kw):
        return self._state(**self._kw(args, kw, ("p", "T")))["phase"]
    def pv_diagram(self, **kw): return _ThermoDiagram("pv", self.fluid)
    def Ts_diagram(self, **kw): return _ThermoDiagram("Ts", self.fluid)
    def Tv_diagram(self, **kw): return _ThermoDiagram("Tv", self.fluid)
    def ph_diagram(self, **kw): return _ThermoDiagram("ph", self.fluid)
    def hs_diagram(self, **kw): return _ThermoDiagram("hs", self.fluid)

class _StateTable(dict):
    def __init__(self):
        super().__init__()
        self._props = {k: {} for k in ("p", "T", "v", "u", "h", "s", "x")}
    def fix(self, idx, fluid):
        kw = {}
        for k, d in self._props.items():
            if idx in d:
                kw[k] = d[idx]
        st = dict(kw)
        for prop_name in ("T", "p", "v", "h", "u", "s"):
            if prop_name not in st and hasattr(fluid, prop_name):
                try:
                    val = getattr(fluid, prop_name)(**kw)
                    st[prop_name] = val
                    self._props[prop_name][idx] = val
                except Exception:
                    pass
        self[idx] = st
        return st

_STATES = _StateTable()

class _HumidAirProps:
    def __init__(self, unit_system=None):
        self.unit_system = unit_system
    def _psat_kpa(self, t_c):
        # Tetens / Buck saturation vapor pressure of water (kPa)
        return 0.61078 * math.exp((17.27 * t_c) / (t_c + 237.3))
    def _resolve(self, **kw):
        p = kw.get("p") if kw.get("p") is not None else kw.get("P")
        p_kpa = _to_si(p) / 1000.0 if p is not None else 101.325
        T = kw.get("T")
        t_c = _to_si(T) - 273.15 if T is not None else 25.0
        psat = self._psat_kpa(t_c)
        rh = kw.get("rel_hum") if kw.get("rel_hum") is not None else kw.get("phi")
        w_in = kw.get("w")
        if w_in is not None:
            w_val = float(w_in.magnitude if isinstance(w_in, Quantity) else w_in)
            pv = (w_val * p_kpa) / (0.621945 + w_val)
            rh_val = min(1.0, max(0.0, pv / max(psat, 1e-6)))
        else:
            rh_raw = float(rh.magnitude if isinstance(rh, Quantity) else (rh if rh is not None else 0.5))
            rh_val = rh_raw / 100.0 if rh_raw > 1.0 else rh_raw
            pv = rh_val * psat
            w_val = 0.621945 * pv / max(p_kpa - pv, 1e-6)
        return t_c, p_kpa, rh_val, w_val
    def w(self, **kw):
        _, _, _, w_val = self._resolve(**kw)
        return Quantity(w_val, "kg/kg")
    def rel_hum(self, **kw):
        _, _, rh_val, _ = self._resolve(**kw)
        return Quantity(rh_val, "")
    def h(self, **kw):
        t_c, _, _, w_val = self._resolve(**kw)
        h_kj = 1.006 * t_c + w_val * (2501.0 + 1.86 * t_c)
        return Quantity(h_kj, "kJ/kg")
    def v(self, **kw):
        t_c, p_kpa, _, w_val = self._resolve(**kw)
        v_val = (0.287058 * (t_c + 273.15) / p_kpa) * (1.0 + 1.6078 * w_val)
        return Quantity(v_val, "m^3/kg")
    def T_wb(self, **kw):
        t_c, _, rh_val, _ = self._resolve(**kw)
        rh_pct = rh_val * 100.0
        # Stull (2011) wet-bulb formula
        tw = (t_c * math.atan(0.151977 * math.sqrt(rh_pct + 8.313659))
              + math.atan(t_c + rh_pct) - math.atan(rh_pct - 1.676331)
              + 0.00391838 * (rh_pct ** 1.5) * math.atan(0.023101 * rh_pct) - 4.686035)
        return Quantity(tw + 273.15, "K")
    def T_dp(self, **kw):
        t_c, _, rh_val, _ = self._resolve(**kw)
        gamma = math.log(max(rh_val, 1e-6)) + (17.27 * t_c) / (237.3 + t_c)
        tdp = (237.3 * gamma) / (17.27 - gamma)
        return Quantity(tdp + 273.15, "K")
    def T(self, **kw):
        t_c, _, _, _ = self._resolve(**kw)
        return Quantity(t_c + 273.15, "K")

_kj = types.ModuleType("kilojoule")
_kj_units = types.ModuleType("kilojoule.units")
_kj_units.Quantity = Quantity
_kj_ig = types.ModuleType("kilojoule.idealgas")
_kj_ig.Properties = _IdealGasProps
_kj_rf = types.ModuleType("kilojoule.realfluid")
_kj_rf.Properties = _RealFluidProps
_kj_ha = types.ModuleType("kilojoule.humidair")
_kj_ha.Properties = _HumidAirProps
_kj_tmpl = types.ModuleType("kilojoule.templates")
_kj_def = types.ModuleType("kilojoule.templates.default")
_kj_def.Quantity = Quantity
_kj_def.sqrt = math.sqrt
_kj_def.pi = math.pi
_kj_def.exp = math.exp
_kj_def.log = math.log
_kj_def.log10 = math.log10
_kj_def.sin = math.sin
_kj_def.cos = math.cos
_kj_def.tan = math.tan
_kj_def.idealgas = _kj_ig
_kj_def.realfluid = _kj_rf
def Summary(*args, **kwargs):
    if not _STATES:
        return
    print("--- State Table Summary ---")
    for k in sorted(_STATES.keys(), key=lambda x: str(x)):
        st = _STATES[k]
        parts = [f"{pn}={st[pn]:~.2f}" for pn in ("T", "p", "h", "s", "v") if pn in st]
        print(f"  State {k}: " + ", ".join(parts))

_kj_def.Summary = Summary
_kj_def.states = _STATES
for _pk in ("p", "T", "v", "u", "h", "s", "x"):
    setattr(_kj_def, _pk, _STATES._props[_pk])
_kj_def.__all__ = ["Quantity", "Summary", "sqrt", "pi", "exp", "log", "log10", "sin", "cos", "tan", "idealgas", "realfluid", "states", "p", "T", "v", "u", "h", "s", "x"]

_kj.units = _kj_units
_kj.idealgas = _kj_ig
_kj.realfluid = _kj_rf
_kj.humidair = _kj_ha
_kj.templates = _kj_tmpl
_kj_tmpl.default = _kj_def
_kj_tmpl.kSI = _kj_def

sys.modules["kilojoule"] = _kj
sys.modules["kilojoule.units"] = _kj_units
sys.modules["kilojoule.idealgas"] = _kj_ig
sys.modules["kilojoule.realfluid"] = _kj_rf
sys.modules["kilojoule.humidair"] = _kj_ha
sys.modules["kilojoule.templates"] = _kj_tmpl
sys.modules["kilojoule.templates.default"] = _kj_def
sys.modules["kilojoule.templates.kSI"] = _kj_def

_USER_NS = {"__name__": "__main__"}

_ACTIVE_IMAGES = []

def _capture_mpl():
    if "matplotlib.pyplot" not in sys.modules:
        return
    try:
        import base64, matplotlib.pyplot as plt
        for num in plt.get_fignums():
            fig = plt.figure(num)
            img_buf = io.BytesIO()
            fig.savefig(img_buf, format="png", dpi=110, bbox_inches="tight")
            b64 = base64.b64encode(img_buf.getvalue()).decode("ascii")
            _ACTIVE_IMAGES.append(f'<img src="data:image/png;base64,{b64}" alt="Matplotlib Figure" style="max-width:100%;height:auto;border-radius:8px;margin-top:8px;display:block;background:#ffffff;"/>')
        plt.close("all")
    except Exception:
        pass

def _run_cell(code_str):
    _ACTIVE_DIAGRAMS.clear()
    _ACTIVE_IMAGES.clear()
    lines = code_str.splitlines()
    is_showcalc = False
    if lines and lines[0].strip().startswith("%%showcalc"):
        is_showcalc = True
        lines = lines[1:]
    cleaned = "\\n".join(lines)
    before_keys = set(_USER_NS.keys())
    buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = buf
    try:
        if "matplotlib" in cleaned:
            try:
                import matplotlib
                matplotlib.use("Agg")
            except Exception:
                pass
        exec(compile(cleaned, "<cell>", "exec"), _USER_NS)
        if is_showcalc:
            for k, v in _USER_NS.items():
                if k.startswith("_") or k in before_keys:
                    continue
                if isinstance(v, (Quantity, int, float)):
                    print(f"{k} = {v}")
        _capture_mpl()
    except Exception:
        import traceback
        traceback.print_exc()
    finally:
        sys.stdout, sys.stderr = old_out, old_err
    svgs = "".join(d.to_svg() for d in _ACTIVE_DIAGRAMS) + "".join(_ACTIVE_IMAGES)
    return {"text": buf.getvalue(), "svg": svgs}
`;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (typeof window.loadPyodide === "function") return resolve();
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Failed to load Pyodide from CDN."));
      document.head.appendChild(s);
    });
  }

  async function getPyodide(statusCb) {
    if (!pyodidePromise) {
      pyodidePromise = (async () => {
        if (statusCb) statusCb("Loading Python (Pyodide WebAssembly)...");
        await loadScript(PYODIDE_CDN);
        const py = await window.loadPyodide({ indexURL: PYODIDE_INDEX });
        await py.runPythonAsync(PYTHON_BOOTSTRAP);
        return py;
      })();
    }
    return pyodidePromise;
  }

  function injectStyles() {
    if (document.getElementById("pyodide-runner-styles")) return;
    const style = document.createElement("style");
    style.id = "pyodide-runner-styles";
    style.textContent = `
      .py-cell-wrap { margin: 1.25rem 0; border: 1px solid var(--border-color, #cbd5e1); border-radius: 10px; overflow: hidden; background: var(--bg-subtle, #f8fafc); }
      .py-cell-bar { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; padding: 0.45rem 0.75rem; background: var(--bg-card, #ffffff); border-bottom: 1px solid var(--border-color, #e2e8f0); font-size: 0.8rem; }
      .py-cell-badge { font-weight: 700; color: var(--primary, #2563eb); display: inline-flex; align-items: center; gap: 0.35rem; }
      .py-cell-actions { display: flex; gap: 0.4rem; flex-wrap: wrap; }
      .py-btn { cursor: pointer; border: 1px solid var(--border-color, #cbd5e1); background: var(--bg-subtle, #f1f5f9); color: var(--text-main, #0f172a); border-radius: 6px; padding: 0.25rem 0.65rem; font-size: 0.78rem; font-weight: 600; transition: all 0.15s ease; }
      .py-btn:hover { border-color: var(--primary, #2563eb); color: var(--primary, #2563eb); }
      .py-btn-run { background: var(--primary, #2563eb); color: #ffffff; border-color: var(--primary, #2563eb); }
      .py-btn-run:hover { opacity: 0.92; color: #ffffff; }
      .py-btn:disabled { opacity: 0.6; cursor: wait; }
      .py-cell-wrap .sourceCode { margin: 0 !important; border: none !important; border-radius: 0 !important; }
      .py-editor { width: 100%; min-height: 120px; padding: 0.85rem 1rem; font-family: 'Fira Code', monospace; font-size: 0.86rem; line-height: 1.5; border: none; outline: none; resize: vertical; background: #0f172a; color: #e2e8f0; display: none; box-sizing: border-box; }
      .py-output { display: none; margin: 0; padding: 0.75rem 1rem; font-family: 'Fira Code', monospace; font-size: 0.83rem; line-height: 1.45; background: #0b1220; color: #86efac; border-top: 1px solid #1e293b; white-space: pre-wrap; overflow-x: auto; }
      .py-output.is-visible { display: block; }
      .py-output.is-error { color: #fca5a5; }
    `;
    document.head.appendChild(style);
  }

  function enhanceCodeBlocks() {
    const blocks = Array.from(document.querySelectorAll("div.sourceCode > pre.sourceCode.python"));
    if (!blocks.length) return;
    injectStyles();

    const runners = [];

    blocks.forEach((pre, idx) => {
      const srcDiv = pre.parentElement;
      const codeEl = pre.querySelector("code");
      if (!srcDiv || !codeEl) return;

      const originalCode = codeEl.innerText.replace(/\r\n/g, "\n").trim();

      const wrap = document.createElement("div");
      wrap.className = "py-cell-wrap";

      const bar = document.createElement("div");
      bar.className = "py-cell-bar";
      bar.innerHTML = `
        <span class="py-cell-badge">🐍 Live Python · Cell ${idx + 1}</span>
        <div class="py-cell-actions">
          <button type="button" class="py-btn py-btn-run">▶ Run</button>
          <button type="button" class="py-btn py-btn-edit">✎ Edit</button>
          <button type="button" class="py-btn py-btn-reset" style="display:none;">↺ Reset</button>
        </div>
      `;

      const editor = document.createElement("textarea");
      editor.className = "py-editor";
      editor.value = originalCode;
      editor.spellcheck = false;
      editor.rows = Math.max(4, Math.min(20, originalCode.split("\n").length + 1));

      const output = document.createElement("pre");
      output.className = "py-output";

      srcDiv.parentNode.insertBefore(wrap, srcDiv);
      wrap.appendChild(bar);
      wrap.appendChild(srcDiv);
      wrap.appendChild(editor);
      wrap.appendChild(output);

      const runBtn = bar.querySelector(".py-btn-run");
      const editBtn = bar.querySelector(".py-btn-edit");
      const resetBtn = bar.querySelector(".py-btn-reset");
      let isEditing = false;

      editBtn.addEventListener("click", () => {
        isEditing = !isEditing;
        srcDiv.style.display = isEditing ? "none" : "";
        editor.style.display = isEditing ? "block" : "none";
        resetBtn.style.display = isEditing ? "inline-block" : "none";
        editBtn.textContent = isEditing ? "👁 View" : "✎ Edit";
        if (isEditing) editor.focus();
      });

      resetBtn.addEventListener("click", () => {
        editor.value = originalCode;
      });

      async function executeCell() {
        runBtn.disabled = true;
        output.classList.add("is-visible");
        output.classList.remove("is-error");
        output.textContent = "⏳ Running in browser (Pyodide)...";
        try {
          const py = await getPyodide((msg) => {
            output.textContent = "⏳ " + msg;
          });
          const codeToRun = isEditing ? editor.value : originalCode;
          // Auto-mount referenced .csv datasets into Pyodide virtual FS
          const csvMatches = [...codeToRun.matchAll(/['"]([^'"]+\.csv)['"]/gi)].map((m) => m[1]);
          for (const csvPath of new Set(csvMatches)) {
            if (/^https?:\/\//i.test(csvPath)) continue;
            const norm = csvPath.replace(/^\.\//, "");
            try {
              const resp = await fetch(norm);
              if (resp.ok) {
                const txt = await resp.text();
                const parts = norm.split("/");
                let cur = "";
                for (let i = 0; i < parts.length - 1; i++) {
                  cur = cur ? cur + "/" + parts[i] : parts[i];
                  try { py.FS.mkdir(cur); } catch (_) {}
                }
                py.FS.writeFile(norm, txt, { encoding: "utf8" });
              }
            } catch (_) {}
          }
          if (/\b(?:import|from)\s+(numpy|scipy|matplotlib|pandas|sympy)\b/.test(codeToRun)) {
            output.textContent = "⏳ Loading scientific Python packages...";
            await py.loadPackagesFromImports(codeToRun);
          }
          if (/realfluid/.test(codeToRun) && /['"]water['"]/i.test(codeToRun)) {
            if (!iapwsPromise) {
              iapwsPromise = (async () => {
                output.textContent = "⏳ Loading exact IAPWS-IF97 steam tables (iapws)...";
                await py.loadPackage("micropip");
                await py.runPythonAsync("import micropip; await micropip.install('iapws')");
              })().catch(() => null);
            }
            await iapwsPromise;
          }
          py.globals.set("_cell_code", codeToRun);
          const pyRes = await py.runPythonAsync("_run_cell(_cell_code)");
          const resObj = pyRes && typeof pyRes.toJs === "function" ? Object.fromEntries(pyRes.toJs()) : { text: String(pyRes || ""), svg: "" };
          const trimmed = (resObj.text || "").trim();
          output.textContent = trimmed || (resObj.svg ? "" : "✓ Executed cleanly (no printed output).");
          if (resObj.svg) {
            const figDiv = document.createElement("div");
            figDiv.innerHTML = resObj.svg;
            output.appendChild(figDiv);
          }
          if (trimmed.includes("Traceback (most recent call last):")) {
            output.classList.add("is-error");
          }
        } catch (err) {
          output.classList.add("is-error");
          output.textContent = "Error: " + (err && err.message ? err.message : String(err));
        } finally {
          runBtn.disabled = false;
        }
      }

      runBtn.addEventListener("click", executeCell);
      runners.push(executeCell);
    });

    const nbBar = document.querySelector(".chapter-notebook-bar > div:last-child");
    if (nbBar && runners.length > 0) {
      const runAllBtn = document.createElement("button");
      runAllBtn.type = "button";
      runAllBtn.className = "ipynb-dl-btn";
      runAllBtn.style.cursor = "pointer";
      runAllBtn.style.border = "none";
      runAllBtn.textContent = "▶ Run All Python Cells (Pyodide)";
      runAllBtn.addEventListener("click", async () => {
        runAllBtn.disabled = true;
        const prevText = runAllBtn.textContent;
        runAllBtn.textContent = "⏳ Running Cells...";
        for (const fn of runners) {
          await fn();
        }
        runAllBtn.textContent = "✓ All Cells Executed";
        setTimeout(() => {
          runAllBtn.textContent = prevText;
          runAllBtn.disabled = false;
        }, 2000);
      });
      nbBar.prepend(runAllBtn);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enhanceCodeBlocks);
  } else {
    enhanceCodeBlocks();
  }
})();
