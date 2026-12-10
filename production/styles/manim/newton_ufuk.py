"""SIRADAN ADAM · style sample 9: GEOMETRIC VECTOR EXPLAINER (Manim Community).
Woolsthorpe, 1666, as a maths channel would draw it: a dark plane with a faint grid, a tree made of
circles, Ufuk built from primitives (circle head, a big circle nose, a mustache arc, a rounded-
rectangle jacket). He draws his own prediction, a dashed arrow curving UP ("ben olsam..."); the
apple ignores him, falls straight down with its g vector, and lands on his head.
manim -qh --fps 24 newton_ufuk.py NewtonUfuk
"""
from manim import *

MUST = "#D9A23A"; SKIN = "#F0C8A0"; INKC = "#1B1B1F"; APPLE = "#E2463C"; LEAF = "#5CB85C"


class NewtonUfuk(MovingCameraScene):
    def construct(self):
        self.camera.background_color = "#0F1220"
        self.camera.frame.scale(0.75).move_to([-1.0, -0.15, 0])
        plane = NumberPlane(x_range=[-8, 8, 1], y_range=[-5, 5, 1],
                            background_line_style={"stroke_color": "#2A3A66", "stroke_width": 1, "stroke_opacity": 0.6}, axis_config={"stroke_opacity": 0.25, "stroke_width": 1.5})
        ground = Line([-7.5, -2.6, 0], [7.5, -2.6, 0], color="#8BA3D9", stroke_width=3)
        # the tree: trunk and a crown of overlapping circles
        trunk = Rectangle(width=0.5, height=2.6, color="#B07A4A", fill_opacity=0.6).move_to([-2.9, -1.3, 0])
        crown = VGroup(*[Circle(radius=r, color=LEAF, fill_opacity=0.18, stroke_width=3).move_to([-2.9 + x, 1.0 + y, 0])
                         for x, y, r in [(0, 0.4, 1.3), (-1.0, 0, 0.9), (1.0, 0.1, 0.95), (-0.5, 1.2, 0.8), (0.6, 1.1, 0.85), (1.8, 0.5, 0.8)]])
        apple = Circle(radius=0.18, color=APPLE, fill_opacity=1).move_to([-1.0, 1.3, 0])
        stem = Line(apple.get_top(), apple.get_top() + [0.05, 0.15, 0], color="#B07A4A", stroke_width=3)
        appleg = VGroup(apple, stem)
        # Ufuk from primitives
        ux = -1.0
        body = RoundedRectangle(corner_radius=0.35, width=1.2, height=1.5, color=MUST, fill_opacity=0.85, stroke_width=3).move_to([ux, -1.6, 0])
        shirt = Line([ux, -0.9, 0], [ux, -2.3, 0], color=WHITE, stroke_width=6)
        legs = VGroup(Line([ux - 0.25, -2.3, 0], [ux - 0.3, -2.6, 0], stroke_width=8, color="#5A6B9A"),
                      Line([ux + 0.25, -2.3, 0], [ux + 0.3, -2.6, 0], stroke_width=8, color="#5A6B9A"))
        head = Circle(radius=0.48, color=SKIN, fill_opacity=0.9, stroke_width=3).move_to([ux, -0.42, 0])
        nose = Circle(radius=0.17, color="#E9A47E", fill_opacity=1, stroke_width=2).move_to([ux + 0.42, -0.45, 0])
        eye = Dot([ux + 0.18, -0.28, 0], radius=0.06, color=INKC)
        mus = ArcBetweenPoints([ux - 0.05, -0.68, 0], [ux + 0.55, -0.66, 0], angle=-PI / 2, color=INKC, stroke_width=10)
        tuft = VGroup(*[Line([ux + dx, 0.05, 0], [ux + dx * 1.8, 0.38, 0], color=WHITE, stroke_width=3) for dx in (-0.12, 0.0, 0.12)])
        glass = Polygon([ux + 0.95, -1.05, 0], [ux + 1.2, -1.05, 0], [ux + 1.15, -1.5, 0], [ux + 1.0, -1.5, 0],
                        color=WHITE, fill_color=APPLE, fill_opacity=0.7, stroke_width=2)
        arm = Line([ux + 0.55, -1.3, 0], [ux + 0.95, -1.4, 0], color=MUST, stroke_width=10)
        ufuk = VGroup(legs, body, shirt, arm, glass, head, nose, eye, mus, tuft)
        title = Text("SIRADAN ADAM", font="DejaVu Sans", weight=BOLD, color=MUST).scale(0.5).move_to([-4.6, -2.95, 0])
        year = Text("1666", font="DejaVu Sans Mono", color="#8BA3D9").scale(0.5).next_to(title, RIGHT, buff=0.3)

        self.play(Create(plane), Create(ground), run_time=0.6)
        self.play(DrawBorderThenFill(trunk), LaggedStart(*[Create(c) for c in crown], lag_ratio=0.15),
                  FadeIn(title, shift=RIGHT * 0.3), FadeIn(year), run_time=0.7)
        self.play(FadeIn(appleg, scale=0.5), LaggedStart(Create(legs), DrawBorderThenFill(body), Create(shirt), Create(arm),
                  DrawBorderThenFill(head), FadeIn(nose), FadeIn(eye), Create(mus), Create(tuft), FadeIn(glass), lag_ratio=0.08), run_time=0.8)
        # his prediction: a dashed curve going UP, with a label
        pred = DashedVMobject(ArcBetweenPoints(apple.get_center() + UP * 0.25, [1.7, 1.5, 0], angle=-PI / 2.2, color=MUST, stroke_width=4), num_dashes=18)
        tip = Dot([1.7, 1.5, 0], radius=0.07, color=MUST)
        say = Text("ben olsam...", font="DejaVu Sans", slant=ITALIC, color=MUST).scale(0.5).move_to([2.35, 1.95, 0])
        self.play(Create(pred), FadeIn(tip), FadeIn(say, shift=UP * 0.2), run_time=0.8)
        # reality: g points down, the apple falls, distance shrinks, bonk
        g = Arrow(apple.get_center(), apple.get_center() + DOWN * 1.0, color="#7FD1FF", buff=0, stroke_width=6, max_tip_length_to_length_ratio=0.25)
        gl = Text("g = 9,81 m/s²", font="DejaVu Sans Mono", color="#7FD1FF").scale(0.45).next_to(g, LEFT, buff=0.15)
        self.play(GrowArrow(g), FadeIn(gl), run_time=0.35)
        fall = ValueTracker(0)
        target = head.get_top()[1] + 0.18
        appleg.add_updater(lambda m: m.move_to([ux, 1.3 - (1.3 - target) * fall.get_value() ** 2, 0]))
        g.add_updater(lambda m: m.put_start_and_end_on(appleg[0].get_center(), appleg[0].get_center() + DOWN * 0.9))
        self.play(fall.animate.set_value(1), FadeOut(gl), run_time=0.45, rate_func=linear)
        appleg.clear_updaters(); g.clear_updaters()
        star = VGroup(*[Line(head.get_top() + [0.0, 0.25, 0], head.get_top() + [0.55 * np.cos(a), 0.25 + 0.45 * np.sin(a), 0], color=YELLOW, stroke_width=4)
                        for a in np.linspace(0.2, PI - 0.2, 6)])
        self.play(FadeOut(g), Create(star), Wiggle(VGroup(head, nose, eye, mus, tuft)), pred.animate.set_opacity(0.25), tip.animate.set_opacity(0.25),
                  appleg.animate.shift(RIGHT * 0.9 + DOWN * 0.3), run_time=0.6)
        self.play(FadeOut(star), say.animate.set_color(GREY_B), Indicate(gl.copy().set_opacity(0)), run_time=0.75)
