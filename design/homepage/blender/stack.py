"""Render della hero: tre livelli sovrapposti (interfaccia, API, dati).

blender -b --factory-startup -P stack.py -- --out DIR [--frames 40] [--start N] [--only N] [--size 1100] [--samples 96]
Ogni fotogramma e' un passo della rotazione, da sinistra a destra. Sfondo trasparente.
"""
import bpy, bmesh, math, sys, argparse, os
from mathutils import Vector

a = argparse.ArgumentParser()
a.add_argument('--out', required=True)
a.add_argument('--frames', type=int, default=40)
a.add_argument('--start', type=int, default=0)
a.add_argument('--only', type=int)
a.add_argument('--size', type=int, default=1100)
a.add_argument('--samples', type=int, default=96)
o = a.parse_args(sys.argv[sys.argv.index('--') + 1:])

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
HALF, RAD = 1.5, .36


def material(name, color, **kw):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*color, 1)
    for k, v in kw.items():
        b.inputs[k.replace('_', ' ')].default_value = v
    return m


def add(name, verts, faces, mat, bevel=0, parent=None, z=0):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    sc.collection.objects.link(ob)
    me.materials.append(mat)
    ob.location.z = z
    ob.parent = parent
    if bevel:
        md = ob.modifiers.new('b', 'BEVEL')
        md.width, md.segments, md.limit_method, md.angle_limit = bevel, 5, 'ANGLE', math.radians(50)
    for p in me.polygons:
        p.use_smooth = True
    if bevel:
        ob.modifiers.new('n', 'WEIGHTED_NORMAL').keep_sharp = True
    return ob


def slab(name, h, mat, half=HALF, rad=RAD, bevel=.035, parent=None, z=0):
    pts = []
    for cx, cy, s in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        for i in range(17):
            t = math.radians(s + i * 90 / 16)
            pts.append((cx * (half - rad) + rad * math.cos(t), cy * (half - rad) + rad * math.sin(t)))
    n = len(pts)
    v = [(x, y, 0) for x, y in pts] + [(x, y, h) for x, y in pts]
    f = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))]
    f += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    return add(name, v, f, mat, bevel, parent, z)


def fluted(name, h, r, count, mat, parent, z):
    """Lastra di vetro a canne: il profilo ondulato corre lungo y."""
    N, v, f = count * 20, [], []
    for i in range(N + 1):
        x = -HALF + 2 * HALF * i / N
        d = max(0, abs(x) - (HALF - RAD))
        y = HALF - RAD + math.sqrt(max(1e-5, RAD * RAD - d * d))
        t = h + r * abs(math.sin(math.pi * count * i / N)) ** .8
        v += [(x, -y, 0), (x, -y, t), (x, y, t), (x, y, 0)]
    for i in range(N):
        p, q = i * 4, i * 4 + 4
        f += [(p + k, p + (k + 1) % 4, q + (k + 1) % 4, q + k) for k in range(4)]
    f += [(3, 2, 1, 0), tuple(N * 4 + k for k in range(4))]
    ob = add(name, v, f, mat, 0, parent, z)
    ob.data.set_sharp_from_angle(angle=math.radians(40))
    return ob


glass = material('vetro', (.8, .89, 1), Roughness=.04, IOR=1.3, Transmission_Weight=1)
cobalt = material('cobalto', (.018, .13, .6), Roughness=.3, Metallic=.35, Coat_Weight=.6, Coat_Roughness=.12)
pin = material('pin', (.62, .76, 1), Roughness=.35, Metallic=.25)
dark = material('grafite', (.018, .026, .05), Roughness=.34, Metallic=.7, Coat_Weight=.3)
glow = material('luce', (.1, .25, 1), Emission_Color=(.13, .32, 1, 1), Emission_Strength=5)

root = bpy.data.objects.new('stack', None)
sc.collection.objects.link(root)
layers = []
for i in range(3):
    e = bpy.data.objects.new(f'livello{i}', None)
    sc.collection.objects.link(e)
    e.parent = root
    layers.append(e)

# dati: tre lastre sottili con una riga di luce
for i in range(3):
    slab(f'disco{i}', .13, dark, parent=layers[0], z=i * .175, bevel=.03)
    if i < 2:
        slab(f'luce{i}', .05, glow if i else dark, half=HALF - .05, rad=RAD - .05, parent=layers[0], z=i * .175 + .128, bevel=0)
# API: blocco cobalto con i pin
slab('api', .34, cobalt, parent=layers[1], bevel=.05)
for ix in range(6):
    for iy in range(6):
        n, R, H = 32, .085, .11
        v, f = [], []
        rings = [(R, 0), (R, H - .03), (R * .92, H - .008), (R * .75, H)]
        for rr, zz in rings:
            v += [(rr * math.cos(2 * math.pi * k / n), rr * math.sin(2 * math.pi * k / n), zz) for k in range(n)]
        for j in range(3):
            f += [(j * n + k, j * n + (k + 1) % n, (j + 1) * n + (k + 1) % n, (j + 1) * n + k) for k in range(n)]
        f.append(tuple(3 * n + k for k in range(n)))
        p = add('pin', v, f, pin, 0, layers[1], .335)
        p.location.x, p.location.y = (ix - 2.5) * .44, (iy - 2.5) * .44
# interfaccia: vetro a canne
fluted('ui', .16, .06, 14, glass, layers[2], 0)


def light(loc, size, power, color, target=(0, 0, .6)):
    l = bpy.data.lights.new('l', 'AREA')
    l.shape, l.size, l.size_y, l.energy, l.color = 'RECTANGLE', *size, power, color
    ob = bpy.data.objects.new('l', l)
    sc.collection.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()


light((-4.5, 1.5, 5), (1.6, 5), 420, (.78, .87, 1))
light((5, 2.5, 2.6), (1.2, 4), 380, (.25, .45, 1))
light((1, 6, 4), (6, 1.2), 130, (.6, .75, 1))
light((-2, -6, 1.2), (5, .8), 170, (.35, .5, 1))
w = bpy.data.worlds.new('w')
sc.world = w
w.use_nodes = True
bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
bg.inputs[0].default_value, bg.inputs[1].default_value = (.03, .07, .22, 1), .5

cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
sc.collection.objects.link(cam)
sc.camera = cam
cam.data.lens = 112
cam.location = (0, -12.6, 7.6)
cam.rotation_euler = (Vector((0, 0, .98)) - cam.location).to_track_quat('-Z', 'Y').to_euler()

r = sc.render
r.engine = 'CYCLES'
r.resolution_x = r.resolution_y = o.size
r.film_transparent = True
r.image_settings.file_format = 'PNG'
r.image_settings.color_mode = 'RGBA'
c = sc.cycles
c.samples, c.use_denoising, c.max_bounces, c.transmission_bounces = o.samples, True, 10, 8
c.film_transparent_glass = True
c.seed = 7
sc.render.use_persistent_data = True
sc.view_settings.view_transform = 'Khronos PBR Neutral'

for i in ([o.only] if o.only is not None else range(o.start, o.frames)):
    t = i / max(1, o.frames - 1)
    root.rotation_euler.z = math.radians(36 + 24 * t)
    s = 1 + .1 * math.sin(math.pi * t)
    for l, z in zip(layers, (0, .92, 1.78)):
        l.location.z = z * s - .05
    r.filepath = os.path.join(o.out, f'{i:03d}.png')
    bpy.ops.render.render(write_still=True)
