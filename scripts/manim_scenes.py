"""Manim chart scenes for Remotion-Videos (Community v0.22.x, Cairo renderer).

Invoked by scripts/manim_render.py — do not render this file by hand.
The runner sets two env vars and renders the single `ChartClip` scene once
per clip:

  TECHPROF_MANIM_SPEC  absolute path to the per-video spec.json
  TECHPROF_MANIM_CLIP  clip id to render from that spec

All text is Pango `Text` (no LaTeX/MathTex anywhere on this machine —
pdflatex is not installed) and all axis numbers are hand-placed `Text`
labels, so nothing here can shell out to a TeX compiler. Colours mirror
the House Style theme tokens in src/shared/theme.ts.
"""
import json
import os
from pathlib import Path

from manim import (
    DOWN,
    LEFT,
    ORIGIN,
    RIGHT,
    UP,
    Arc,
    Axes,
    Circle,
    Create,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    GrowFromEdge,
    LaggedStart,
    Line,
    Rectangle,
    Scene,
    Text,
    VGroup,
    ValueTracker,
    always_redraw,
    config,
    smooth,
)

INK = "#0D0F14"
SECONDARY = "#6B7280"
RUST = "#E8451C"
ACCENT = "#2F5BFF"
PASS = "#18B46B"
ERROR = "#EF4444"
AXIS = "#C9C2B2"
TRACK = "#E9E4D8"
FONT = "Arial"

COLORS = {
    "ink": INK,
    "secondary": SECONDARY,
    "rust": RUST,
    "accent": ACCENT,
    "pass": PASS,
    "error": ERROR,
    "grey": "#9AA3B2",
}


def _color(name: str | None, default: str) -> str:
    if not name:
        return default
    return COLORS.get(name, name)


def _text(body: str, size: float = 30, color: str = INK, bold: bool = False, mono: bool = False) -> Text:
    return Text(
        body,
        font="Consolas" if mono else FONT,
        font_size=size,
        color=color,
        weight="BOLD" if bold else "NORMAL",
    )


def _title(spec: dict) -> Text | None:
    title = spec.get("title")
    if not title:
        return None
    return _text(str(title), size=50, bold=True).to_edge(UP, buff=0.55)


def _fit_width(mob, max_width: float):
    """Scale a mobject down to max_width if it overflows (no-op otherwise)."""
    w = float(mob.width)
    if w > max_width and w > 0:
        mob.scale(max_width / w)
    return mob


def _load_clip() -> dict:
    spec_path = os.environ["TECHPROF_MANIM_SPEC"]
    clip_id = os.environ["TECHPROF_MANIM_CLIP"]
    doc = json.loads(Path(spec_path).read_text(encoding="utf-8"))
    for clip in doc["clips"]:
        if clip["id"] == clip_id:
            return clip
    raise SystemExit(f"clip {clip_id!r} not found in {spec_path}")


def _axes(spec: dict, xs, ys_all, *, x_length=6.4, y_length=7.2):
    ymin, ymax, ystep = spec["y_range"]
    axes = Axes(
        x_range=[min(xs) - 0.35, max(xs) + 0.35, 1],
        y_range=[ymin, ymax, ystep],
        x_length=x_length,
        y_length=y_length,
        tips=False,
        axis_config={
            "include_numbers": False,
            "include_ticks": True,
            "stroke_color": AXIS,
            "stroke_width": 3,
            "tick_size": 0.07,
        },
    )
    axes.move_to(ORIGIN + DOWN * 0.45)
    # Hand-placed tick labels (Text only — no Tex/DecimalNumber labels).
    labels = VGroup()
    n = int(round((ymax - ymin) / ystep))
    for i in range(n + 1):
        y = ymin + i * ystep
        lab = _text(f"{y:g}", size=30, color=SECONDARY, mono=True)
        lab.next_to(axes.c2p(min(xs) - 0.35, y), LEFT, buff=0.18)
        labels.add(lab)
    x_labels = spec.get("x_labels") or []
    for x, label in zip(xs, x_labels):
        lab = _text(str(label), size=30, color=SECONDARY)
        lab.next_to(axes.c2p(x, ymin), DOWN, buff=0.22)
        labels.add(lab)
    return axes, labels


class ChartClip(Scene):
    """One numbered chart clip; dispatches on spec['kind']."""

    def construct(self):
        config.frame_rate = 30
        # Opaque cream background matching the House Style card (#FFFFFF):
        # transparent MOV (qtrle/argb) has no decoder in Remotion's
        # compositor, and VP9 alpha does not survive this ffmpeg build, so
        # clips render opaque on the card color instead of alpha.
        self.camera.background_color = "#FFFFFF"
        spec = _load_clip()
        kind = spec["kind"]
        hold = float(spec.get("hold_seconds", 1.0))
        if kind == "line-drop":
            self._line_drop(spec, hold)
        elif kind == "bars":
            self._bars(spec, hold)
        elif kind == "share-arc":
            self._share_arc(spec, hold)
        elif kind == "counter":
            self._counter(spec, hold)
        else:
            raise SystemExit(f"unknown clip kind {kind!r}")  # noqa: E501

    # ------------------------------------------------------------------
    def _line_drop(self, spec: dict, hold: float):
        series = spec["series"]
        xs = list(range(len(series["values"])))
        ys_all = list(series["values"])
        compare = spec.get("compare")
        if compare:
            ys_all += list(compare["values"])
        if "y_range" not in spec:
            top = max(ys_all) * 1.15 or 1
            spec = {**spec, "y_range": [0, round(top, 6), round(top / 4, 6)]}
        axes, tick_labels = _axes(spec, xs, ys_all)

        self.play(Create(axes), FadeIn(tick_labels, shift=UP * 0.1), run_time=0.7)
        title = _title(spec)
        if title:
            self.play(FadeIn(title, shift=DOWN * 0.2), run_time=0.5)

        if compare:
            cline = axes.plot_line_graph(
                xs,
                list(compare["values"]),
                line_color=_color(compare.get("color"), COLORS["grey"]),
                stroke_width=7,
                add_vertex_dots=True,
                vertex_dot_radius=0.09,
            )
            self.play(Create(cline), run_time=0.9)
            clab = _text(str(compare.get("label", "")), size=34, color=_color(compare.get("color"), COLORS["grey"]), bold=True)
            clab.next_to(axes.c2p(xs[-1], list(compare["values"])[-1]), DOWN, buff=0.35)
            self.play(FadeIn(clab), run_time=0.4)

        sline = axes.plot_line_graph(
            xs,
            list(series["values"]),
            line_color=_color(spec.get("color", "rust"), RUST),
            stroke_width=9,
            add_vertex_dots=True,
            vertex_dot_radius=0.12,
        )
        self.play(Create(sline), run_time=1.2)

        slab = _text(str(series.get("label", "")), size=34, color=_color(spec.get("color", "rust"), RUST), bold=True)
        second = axes.c2p(xs[1], list(series["values"])[1]) if len(xs) > 1 else axes.c2p(xs[0], list(series["values"])[0])
        slab.next_to(second, UP, buff=0.35)
        self.play(FadeIn(slab), run_time=0.4)

        for ann in spec.get("annotations", []):
            idx = int(ann["index"])
            point = axes.c2p(xs[idx], list(series["values"])[idx])
            ring = Circle(radius=0.3, stroke_color=_color(ann.get("color"), RUST), stroke_width=6)
            ring.move_to(point)
            label = _text(str(ann["text"]), size=36, color=_color(ann.get("color"), INK), bold=True)
            label.next_to(point, UP, buff=0.42)
            self.play(GrowFromCenter(ring), FadeIn(label, shift=UP * 0.15), run_time=0.55)

        self.wait(hold)

    # ------------------------------------------------------------------
    def _bars(self, spec: dict, hold: float):
        bars = spec["bars"]
        xs = list(range(len(bars)))
        if "y_range" not in spec:
            top = max(float(b["value"]) for b in bars) * 1.2 or 1
            spec = {**spec, "y_range": [0, round(top, 6), round(top / 4, 6)]}
        axes, tick_labels = _axes({**spec, "x_labels": [str(b.get("label", "")) for b in bars]}, xs, [float(b["value"]) for b in bars])

        self.play(Create(axes), FadeIn(tick_labels, shift=UP * 0.1), run_time=0.7)
        title = _title(spec)
        if title:
            self.play(FadeIn(title, shift=DOWN * 0.2), run_time=0.5)

        ymin = float(spec["y_range"][0])
        rects = VGroup()
        value_labels = VGroup()
        unit = str(spec.get("unit", ""))
        for x, bar in zip(xs, bars):
            top_point = axes.c2p(x, float(bar["value"]))
            base_point = axes.c2p(x, ymin)
            height = max(0.12, abs(top_point[1] - base_point[1]))
            rect = (
                Rectangle(width=0.95, height=height, fill_opacity=0.95, stroke_width=0)
                .set_fill(_color(bar.get("color"), INK))
                .move_to([top_point[0], (top_point[1] + base_point[1]) / 2, 0])
            )
            rects.add(rect)
            vlab = _text(f"{float(bar['value']):g}{unit}", size=30, color=_color(bar.get("color"), INK), bold=True, mono=True)
            vlab.next_to(top_point, UP, buff=0.18)
            value_labels.add(vlab)

        self.play(LaggedStart(*[GrowFromEdge(r, DOWN) for r in rects], lag_ratio=0.18), run_time=1.1)
        self.play(FadeIn(value_labels, shift=UP * 0.12), run_time=0.5)
        self.wait(hold)

    # ------------------------------------------------------------------
    def _share_arc(self, spec: dict, hold: float):
        value = float(spec["value"])
        color = _color(spec.get("color", "rust"), RUST)
        title = _title(spec)
        tracker = ValueTracker(0.0)

        track = Circle(radius=1.55, stroke_color=TRACK, stroke_width=17)
        track.move_to(ORIGIN + DOWN * 0.2)

        def make_arc():
            return (
                Arc(
                    start_angle=90 * 3.141592653589793 / 180,
                    angle=-2 * 3.141592653589793 * tracker.get_value(),
                    radius=1.55,
                    arc_center=track.get_center(),
                    stroke_width=17,
                    stroke_color=color,
                )
            )

        def make_value():
            return _text(f"{tracker.get_value():.0%}", size=64, color=color, bold=True, mono=True).move_to(
                track.get_center() + UP * 0.28
            )

        label = _text(str(spec.get("label", "")), size=28, color=INK, bold=True)
        label.next_to(track, DOWN, buff=0.42)

        dyn_arc = always_redraw(make_arc)
        dyn_value = always_redraw(make_value)
        if title:
            self.play(FadeIn(title, shift=DOWN * 0.2), run_time=0.5)
        self.play(Create(track), FadeIn(label), run_time=0.7)
        self.add(dyn_arc, dyn_value)
        self.play(tracker.animate.set_value(value), run_time=1.3, rate_func=smooth)
        dyn_arc.clear_updaters()
        dyn_value.clear_updaters()
        self.wait(hold)

    # ------------------------------------------------------------------
    def _counter(self, spec: dict, hold: float):
        start = float(spec.get("from", 0))
        end = float(spec["to"])
        decimals = int(spec.get("decimals", 0))
        suffix = str(spec.get("suffix", ""))
        prefix = str(spec.get("prefix", ""))
        color = _color(spec.get("color", "rust"), RUST)
        title = _title(spec)
        tracker = ValueTracker(start)

        def make_number():
            return _text(f"{prefix}{tracker.get_value():,.{decimals}f}{suffix}", size=220, color=color, bold=True, mono=True).move_to(
                ORIGIN + UP * 0.4
            )

        label = _text(str(spec.get("label", "")), size=52, color=INK, bold=True)
        label.next_to(ORIGIN + UP * 0.4, DOWN, buff=1.9)

        dyn = always_redraw(make_number)
        if title:
            self.play(FadeIn(title, shift=DOWN * 0.2), run_time=0.5)
        self.play(FadeIn(label), run_time=0.4)
        self.add(dyn)
        self.play(tracker.animate.set_value(end), run_time=1.3, rate_func=smooth)
        dyn.clear_updaters()
        self.wait(hold)
